const SITE_ORIGIN = "https://anytasker1998-hue.github.io";
const DB_URL = "https://free-job-india-e8971-default-rtdb.firebaseio.com";

let cachedAccessToken = null;
let cachedAccessTokenExpiry = 0;

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin === SITE_ORIGIN ? SITE_ORIGIN : "null",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(origin)
    }
  });
}

function b64url(bytesOrText) {
  const bytes = typeof bytesOrText === "string"
    ? new TextEncoder().encode(bytesOrText)
    : bytesOrText;
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

async function googleAccessToken(env) {
  const now = Math.floor(Date.now() / 1000);
  if (cachedAccessToken && cachedAccessTokenExpiry > now + 60) {
    return cachedAccessToken;
  }

  const serviceAccount = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT_JSON);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: "https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600
  }));
  const unsigned = header + "." + claims;
  const pem = serviceAccount.private_key.replace(
    /-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g,
    ""
  );
  const keyBytes = Uint8Array.from(atob(pem), c => c.charCodeAt(0));
  const privateKey = await crypto.subtle.importKey(
    "pkcs8",
    keyBytes,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    privateKey,
    new TextEncoder().encode(unsigned)
  );
  const assertion = unsigned + "." + b64url(new Uint8Array(signature));

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion
    })
  });
  if (!response.ok) throw new Error("Firebase service authentication failed");

  const token = await response.json();
  cachedAccessToken = token.access_token;
  cachedAccessTokenExpiry = now + Number(token.expires_in || 3600);
  return cachedAccessToken;
}

async function sha256(value) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value)
  );
  return [...new Uint8Array(digest)]
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

function clean(value, max) {
  return String(value ?? "").trim().slice(0, max);
}

// Enforce the request-size limit on the actual streamed body, not only the
// optional Content-Length header (which may be absent for chunked requests).
async function readJsonLimited(request, maxBytes) {
  if (!request.body) throw new Error("Missing request body");
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return { tooLarge: true };
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return {
    tooLarge: false,
    payload: JSON.parse(new TextDecoder().decode(bytes))
  };
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value;
}

// Return timestamps still inside the previous 60 minutes.
function recentSubmissionTimes(previous, now) {
  const hour = 60 * 60 * 1000;
  if (previous && Array.isArray(previous.timestamps)) {
    return previous.timestamps
      .map(Number)
      .filter(time => Number.isFinite(time) && time > now - hour && time <= now)
      .sort((a, b) => a - b);
  }

  // One-time, conservative migration from the older fixed-window record.
  // Its individual timestamps are unknown, so count them as recent now.
  const start = Number(previous && previous.windowStart);
  const rawCount = Number(previous && previous.count || 0);
  const count = Number.isFinite(rawCount)
    ? Math.min(3, Math.max(0, Math.floor(rawCount)))
    : 0;
  if (count && Number.isFinite(start) && now >= start && now - start < hour) {
    return Array.from({ length: count }, () => now);
  }
  return [];
}

// Enforce a maximum of three accepted submissions per IP in any rolling 60-minute period.
async function reserveIpSlot(env, accessToken, ip) {
  // Store only a one-way hash of the visitor IP, never the raw address.
  const key = await sha256(ip);
  const endpoint = DB_URL + "/submissionRateLimits/" + key + ".json";
  const now = Date.now();

  // ETag + If-Match makes increments safe against simultaneous submissions.
  for (let attempt = 0; attempt < 4; attempt++) {
    const read = await fetch(endpoint, {
      headers: {
        "Authorization": "Bearer " + accessToken,
        "X-Firebase-ETag": "true"
      }
    });
    if (!read.ok) throw new Error("Could not read submission rate limit");

    const etag = read.headers.get("ETag") || "null_etag";
    const previous = await read.json();
    const recent = recentSubmissionTimes(previous, now);

    if (recent.length >= 3) return false;

    const timestamps = [...recent, now];
    const next = {
      count: timestamps.length,
      windowStart: timestamps[0],
      timestamps,
      updatedAt: now
    };
    const write = await fetch(endpoint, {
      method: "PUT",
      headers: {
        "Authorization": "Bearer " + accessToken,
        "Content-Type": "application/json",
        "If-Match": etag
      },
      body: JSON.stringify(next)
    });

    if (write.status === 412) continue;
    if (!write.ok) throw new Error("Could not update submission rate limit");
    return true;
  }
  throw new Error("Submission rate limit was busy; retry");
}

// Atomically reject an identical job payload submitted again within two minutes.
// Only a one-way fingerprint is stored; job text and visitor IP are not persisted here.
async function reserveDuplicateSubmission(env, accessToken, fingerprint) {
  const key = await sha256(fingerprint);
  const endpoint = DB_URL + "/submissionDedup/" + key + ".json";
  const now = Date.now();
  const windowMs = 2 * 60 * 1000;

  for (let attempt = 0; attempt < 4; attempt++) {
    const read = await fetch(endpoint, {
      headers: {
        "Authorization": "Bearer " + accessToken,
        "X-Firebase-ETag": "true"
      }
    });
    if (!read.ok) throw new Error("Could not read duplicate submission guard");

    const etag = read.headers.get("ETag") || "null_etag";
    const previous = await read.json();
    const previousAt = Number(previous && previous.createdAt);
    if (Number.isFinite(previousAt) && previousAt > now - windowMs && previousAt <= now) {
      return false;
    }

    const write = await fetch(endpoint, {
      method: "PUT",
      headers: {
        "Authorization": "Bearer " + accessToken,
        "Content-Type": "application/json",
        "If-Match": etag
      },
      body: JSON.stringify({ createdAt: now })
    });
    if (write.status === 412) continue;
    if (!write.ok) throw new Error("Could not reserve duplicate submission guard");
    return true;
  }
  throw new Error("Duplicate submission guard was busy; retry");
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(origin)
      });
    }
    const url = new URL(request.url);

    // Public SEO export: return only approved jobs, using the server-side
    // service account so GitHub Actions never needs Firebase credentials.
    // Requests from browsers are restricted by CORS to the official site.
    if (request.method === "GET" && url.pathname === "/approved-jobs") {
      if (origin && origin !== SITE_ORIGIN) {
        return json({ ok: false, error: "Origin not allowed" }, 403, origin);
      }
      if (!env.FIREBASE_SERVICE_ACCOUNT_JSON) {
        return json({ ok: false, error: "Firebase service secret is missing" }, 503, origin);
      }
      try {
        const accessToken = await googleAccessToken(env);
        const response = await fetch(DB_URL + "/approvedJobs.json", {
          headers: { "Authorization": "Bearer " + accessToken }
        });
        if (!response.ok) {
          cachedAccessToken = null;
          cachedAccessTokenExpiry = 0;
          return json({ ok: false, error: "Could not load approved jobs" }, 502, origin);
        }
        const jobs = await response.json();
        return json(jobs && typeof jobs === "object" ? jobs : {}, 200, origin);
      } catch {
        return json({ ok: false, error: "Approved jobs could not be loaded" }, 502, origin);
      }
    }

    if (origin !== SITE_ORIGIN) {
      return json({ ok: false, error: "Origin not allowed" }, 403, origin);
    }
    if (request.method !== "POST" || url.pathname !== "/submit-job") {
      return json({ ok: false, error: "Not found" }, 404, origin);
    }
    if (!env.FIREBASE_SERVICE_ACCOUNT_JSON) {
      return json({ ok: false, error: "Firebase service secret is missing" }, 503, origin);
    }

    const contentLength = Number(request.headers.get("Content-Length") || 0);
    if (contentLength > 30000) {
      return json({ ok: false, error: "Submission is too large" }, 413, origin);
    }

    try {
      const body = await readJsonLimited(request, 30000);
      if (body.tooLarge) {
        return json({ ok: false, error: "Submission is too large" }, 413, origin);
      }
      const payload = body.payload;
      if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
        return json({ ok: false, error: "Invalid submission data" }, 400, origin);
      }

      // Server-side honeypot. Real visitors must leave this field empty.
      if (clean(payload.companyWebsite || payload.website, 200)) {
        return json({ ok: false, error: "Submission rejected" }, 400, origin);
      }

      const title = clean(payload.title, 120);
      const org = clean(payload.org, 160);
      const location = clean(payload.location, 120);
      const qualification = clean(payload.qualification, 500);
      const details = clean(payload.details, 10000);
      const lastDate = clean(payload.lastDate, 10);
      const applyUrl = clean(payload.applyUrl || payload.apply, 1000);
      const formOpenedAt = Number(payload.formOpenedAt || 0);

      const todayIndia = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(new Date());

      if (!title || !org || !location || !qualification ||
          !details || !validDate(lastDate) || lastDate < todayIndia) {
        return json({ ok: false, error: "Please complete all required fields and enter a valid future last date." }, 400, origin);
      }
      if (!Number.isFinite(formOpenedAt) || formOpenedAt <= 0 ||
          Date.now() - formOpenedAt < 3000 ||
          Date.now() - formOpenedAt > 24 * 60 * 60 * 1000) {
        return json({ ok: false, error: "Please review the form and try again." }, 400, origin);
      }

      if (applyUrl) {
        let parsed;
        try {
          parsed = new URL(applyUrl);
        } catch {
          return json({ ok: false, error: "Invalid application URL." }, 400, origin);
        }
        if (!["http:", "https:"].includes(parsed.protocol) ||
            parsed.username || parsed.password) {
          return json({ ok: false, error: "Only a valid official http/https link is allowed." }, 400, origin);
        }
      }

      // Verify Turnstile before rate-limit reservation or any Firebase write.
      if (!env.TURNSTILE_SECRET) {
        return json({ ok: false, error: "Security verification is temporarily unavailable. Please try again later." }, 503, origin);
      }
      const turnstileToken = clean(payload.turnstileToken, 2048);
      if (!turnstileToken) {
        return json({ ok: false, error: "Please complete the security verification." }, 403, origin);
      }
      let turnstileResult;
      try {
        const verifyResponse = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          signal: AbortSignal.timeout(10000),
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET,
            response: turnstileToken,
            remoteip: request.headers.get("CF-Connecting-IP") || ""
          })
        });
        if (!verifyResponse.ok) throw new Error("Turnstile verification unavailable");
        turnstileResult = await verifyResponse.json();
      } catch {
        return json({ ok: false, error: "Security verification failed. Please try again." }, 403, origin);
      }
      if (
        turnstileResult.success !== true ||
        turnstileResult.action !== "job_submission" ||
        turnstileResult.hostname !== "anytasker1998-hue.github.io"
      ) {
        return json({ ok: false, error: "Security verification failed. Please try again." }, 403, origin);
      }

      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const accessToken = await googleAccessToken(env);
      // Include the normalized job fields in the fingerprint so unrelated jobs
      // from the same employer are not treated as duplicates.
      const duplicateFingerprint = [
        title.toLowerCase().replace(/\\s+/g, " "),
        org.toLowerCase().replace(/\\s+/g, " "),
        location.toLowerCase().replace(/\\s+/g, " "),
        applyUrl.toLowerCase(),
        details.toLowerCase().replace(/\\s+/g, " ")
      ].join("|");
      const isNewSubmission = await reserveDuplicateSubmission(env, accessToken, duplicateFingerprint);
      if (!isNewSubmission) {
        return json({ ok: false, error: "This same job was just submitted. Please wait two minutes before trying again." }, 409, origin);
      }
      const allowed = await reserveIpSlot(env, accessToken, ip);
      if (!allowed) {
        return json({ ok: false, error: "Posting limit reached. Please wait until an earlier submission is more than one hour old." }, 429, origin);
      }

      const record = {
        title,
        org,
        location,
        salary: clean(payload.salary, 100),
        qualification,
        category: clean(payload.category, 80),
        titleHi: clean(payload.titleHi, 120),
        orgHi: clean(payload.orgHi, 160),
        locationHi: clean(payload.locationHi, 120),
        salaryHi: clean(payload.salaryHi, 100),
        detailsHi: clean(payload.detailsHi, 10000),
        apply: applyUrl,
        applyUrl,
        lastDate,
        details,
        status: "pending",
        createdAt: Date.now()
      };

      const savedResponse = await fetch(DB_URL + "/pendingJobs.json", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + accessToken,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(record)
      });
      if (!savedResponse.ok) {
        cachedAccessToken = null;
        cachedAccessTokenExpiry = 0;
        return json({ ok: false, error: "Could not save the job. Please try again later." }, 502, origin);
      }

      const saved = await savedResponse.json();
      return json({
        ok: true,
        id: saved.name,
        message: "Job submitted for admin review."
      }, 201, origin);
    } catch (error) {
      return json({ ok: false, error: "Submission could not be processed." }, 400, origin);
    }
  }
};
