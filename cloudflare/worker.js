const SITE_ORIGIN = "https://freejobindia.online";
const ALLOWED_SITE_ORIGINS = new Set([
  SITE_ORIGIN,
  "https://freejobindia.online",
  "https://www.freejobindia.online"
]);
function isAllowedOrigin(origin) {
  return ALLOWED_SITE_ORIGINS.has(origin);
}
const DB_URL = "https://free-job-india-e8971-default-rtdb.firebaseio.com";
const FIREBASE_WEB_API_KEY = "AIzaSyAy4xmG4l3A-6Scmb2HplUtuDpNOjN0_PM";
const ADMIN_UID = "uMG9e7MljNauuHN7Ue9OeuVJgPJ3";

let cachedAccessToken = null;
let cachedAccessTokenExpiry = 0;

function corsHeaders(origin) {
  return {
    ...(ALLOWED_SITE_ORIGINS.has(origin) ? { "Access-Control-Allow-Origin": origin } : {}),
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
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

function publicApprovedJobs(jobs) {
  if (!jobs || typeof jobs !== "object" || Array.isArray(jobs)) return {};
  const publicJobs = {};
  for (const [id, job] of Object.entries(jobs)) {
    if (!job || typeof job !== "object" || Array.isArray(job)) {
      publicJobs[id] = job;
      continue;
    }
    const publicJob = { ...job };
    // Search candidates are internal Admin review material, never public job data.
    delete publicJob.officialLinkSuggestions;
    publicJobs[id] = publicJob;
  }
  return publicJobs;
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

// Enforce a maximum of 200 accepted submissions per IP per India calendar day,
// while also blocking an identical job from the same IP for two minutes.
// Only one-way IP and job hashes are stored.
function normalizeDuplicateText(value) {
  return String(value || "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
function duplicateJobKeys(job) {
  const details = [job.details, job.detailsHi].filter(Boolean).join(" ");
  const ad = details.match(/(?:advertisement\s*(?:number|no\.?)?|advt\.?\s*no\.?)\s*[:#-]?\s*([A-Z0-9][A-Z0-9/_-]{2,})/i)?.[1]?.toUpperCase();
  const total = details.match(/total\s+(?:vacancies|posts)\s*[:(]?\s*(\d{1,5})/i)?.[1];
  let host = "";
  let application = "";
  try {
    const parsed = new URL(String(job.applyUrl || job.apply || "").trim());
    if (["http:", "https:"].includes(parsed.protocol) && !parsed.username && !parsed.password) {
      host = parsed.hostname.toLowerCase().replace(/^www\./, "");
      application = (parsed.origin + parsed.pathname.replace(/\/+$/, "")).toLowerCase();
    }
  } catch {}
  if (ad && total && host) return ["ad|" + ad + "|" + host + "|" + total];
  const title = normalizeDuplicateText(job.title);
  const org = normalizeDuplicateText(job.org);
  const location = normalizeDuplicateText(job.location);
  return title && org && location
    ? ["basic|" + [title, org, location, application || "-"].join("|")]
    : [];
}
async function reserveGlobalJobKey(accessToken, key) {
  const hash = await sha256(key);
  const endpoint = DB_URL + "/submissionRateLimits/jobKeys/" + hash + ".json";
  const now = Date.now();
  const lockMs = 2 * 60 * 1000;
  for (let attempt = 0; attempt < 12; attempt++) {
    const read = await fetch(endpoint, {
      headers: { "Authorization": "Bearer " + accessToken, "X-Firebase-ETag": "true" }
    });
    if (!read.ok) throw new Error("Could not read global duplicate lock");
    const etag = read.headers.get("ETag") || "null_etag";
    const previous = await read.json();
    if (previous && Number(previous.reservedAt) > now - lockMs && Number(previous.reservedAt) <= now) return null;
    const reservationId = crypto.randomUUID();
    const write = await fetch(endpoint, {
      method: "PUT",
      headers: { "Authorization": "Bearer " + accessToken, "Content-Type": "application/json", "If-Match": etag },
      body: JSON.stringify({ reservedAt: now, reservationId })
    });
    if (write.status === 412) continue;
    if (!write.ok) throw new Error("Could not reserve global duplicate lock");
    return { endpoint, reservationId };
  }
  throw new Error("Global duplicate check was busy; retry");
}
async function releaseGlobalJobKey(accessToken, reservation) {
  if (!reservation) return;
  const read = await fetch(reservation.endpoint, {
    headers: { "Authorization": "Bearer " + accessToken, "X-Firebase-ETag": "true" }
  });
  if (!read.ok) return;
  const etag = read.headers.get("ETag") || "null_etag";
  const current = await read.json();
  if (!current || current.reservationId !== reservation.reservationId) return;
  await fetch(reservation.endpoint, {
    method: "PUT",
    headers: { "Authorization": "Bearer " + accessToken, "Content-Type": "application/json", "If-Match": etag },
    body: "null"
  });
}
async function findExistingJobDuplicate(accessToken, candidate) {
  const [approvedResponse, pendingResponse] = await Promise.all([
    fetch(DB_URL + "/approvedJobs.json", { headers: { "Authorization": "Bearer " + accessToken } }),
    fetch(DB_URL + "/pendingJobs.json", { headers: { "Authorization": "Bearer " + accessToken } })
  ]);
  if (!approvedResponse.ok || !pendingResponse.ok) throw new Error("Could not verify existing Pending and Approved jobs");
  const approved = await approvedResponse.json() || {};
  const pending = await pendingResponse.json() || {};
  const candidateKeys = new Set(duplicateJobKeys(candidate));
  for (const [status, records] of [["approved", approved], ["pending", pending]]) {
    for (const [id, job] of Object.entries(records)) {
      if (!job || typeof job !== "object") continue;
      if (duplicateJobKeys(job).some(key => candidateKeys.has(key))) {
        return { id, status, title: String(job.title || "Existing job").slice(0, 120) };
      }
    }
  }
  return null;
}

async function rejectRecentDuplicate(env, accessToken, ip, fingerprint) {
  const key = await sha256(ip);
  const fingerprintHash = await sha256(fingerprint);
  const endpoint = DB_URL + "/submissionRateLimits/" + key + ".json";
  const now = Date.now();
  const duplicateWindowMs = 2 * 60 * 1000;
  const dayKey = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date(now));

  // Allow several distinct simultaneous posts from one IP to serialize through ETag retries.
  for (let attempt = 0; attempt < 20; attempt++) {
    const read = await fetch(endpoint, {
      headers: {
        "Authorization": "Bearer " + accessToken,
        "X-Firebase-ETag": "true"
      }
    });
    if (!read.ok) throw new Error("Could not read duplicate-submission record");

    const etag = read.headers.get("ETag") || "null_etag";
    const previous = await read.json();
    const recentFingerprints = {};
    if (previous && previous.recentFingerprints &&
        typeof previous.recentFingerprints === "object") {
      for (const [hash, timestamp] of Object.entries(previous.recentFingerprints)) {
        const submittedAt = Number(timestamp);
        if (submittedAt > now - duplicateWindowMs && submittedAt <= now) {
          recentFingerprints[hash] = submittedAt;
        }
      }
    }
    // Migrate records written by the earlier single-fingerprint guard.
    if (previous && previous.lastFingerprint &&
        Number(previous.lastFingerprintAt) > now - duplicateWindowMs &&
        Number(previous.lastFingerprintAt) <= now) {
      recentFingerprints[previous.lastFingerprint] = Number(previous.lastFingerprintAt);
    }
    if (recentFingerprints[fingerprintHash]) return true;

    const dailyCount = previous && previous.dayKey === dayKey
      ? Math.max(0, Number(previous.dailyCount) || 0)
      : 0;
    if (dailyCount >= 200) return "limit";

    recentFingerprints[fingerprintHash] = now;

    const write = await fetch(endpoint, {
      method: "PUT",
      headers: {
        "Authorization": "Bearer " + accessToken,
        "Content-Type": "application/json",
        "If-Match": etag
      },
      body: JSON.stringify({
        recentFingerprints,
        dayKey,
        dailyCount: dailyCount + 1,
        updatedAt: now
      })
    });
    if (write.status === 412) continue;
    if (!write.ok) throw new Error("Could not update duplicate-submission record");
    return false;
  }
  throw new Error("Duplicate check was busy; retry");
}

// Atomically reject an identical job payload submitted again within two minutes.
// Only a one-way fingerprint is stored; job text and visitor IP are not persisted here.


// Save suggestions on whichever record currently owns this job. A job may be
// approved while the background search is running; never recreate an orphan pending node.
const OFFICIAL_LINK_CORRECTIONS = Object.freeze({
  // Firecrawl matched the shared SLPRB acronym but returned the Assam board for
  // an Andhra Pradesh recruitment. Correct only this exact known bad value.
  "-P8-1gyrpvVzrdLbXHov": {
    field: "officialWebsiteUrl",
    from: "https://www.slprbassam.in/",
    to: "https://slprb.ap.gov.in/"
  }
});

async function saveOfficialLinkSuggestions(env, jobId, suggestions, verifiedLinks = {}, context = null) {
  const accessToken = context?.accessToken || await googleAccessToken(env);
  const encodedId = encodeURIComponent(jobId);
  let target = "";
  let record = null;
  if (context?.collection && context?.accessToken) {
    // Backfill already knows the collection, so read only this record instead
    // of probing both collections for every job.
    target = context.collection;
    if (!["approvedJobs", "pendingJobs"].includes(target)) throw new Error("Invalid known job collection");
    const currentResponse = await fetch(DB_URL + "/" + target + "/" + encodedId + ".json", {
      headers: { "Authorization": "Bearer " + accessToken }
    });
    if (!currentResponse.ok) throw new Error("Could not load the job record");
    record = await currentResponse.json();
  } else {
    const [pendingResponse, approvedResponse] = await Promise.all([
      fetch(DB_URL + "/pendingJobs/" + encodedId + ".json", { headers: { "Authorization": "Bearer " + accessToken } }),
      fetch(DB_URL + "/approvedJobs/" + encodedId + ".json", { headers: { "Authorization": "Bearer " + accessToken } })
    ]);
    if (!pendingResponse.ok || !approvedResponse.ok) throw new Error("Could not locate the job record");
    const pending = await pendingResponse.json();
    const approved = await approvedResponse.json();
    target = approved && typeof approved === "object" ? "approvedJobs" :
      pending && typeof pending === "object" ? "pendingJobs" : "";
    record = target === "approvedJobs" ? approved : pending;
  }
  if (!target || !record || typeof record !== "object") throw new Error("Job record no longer exists");
  const patch = { officialLinkSuggestions: suggestions };
  const knownCorrection = OFFICIAL_LINK_CORRECTIONS[jobId];
  if (knownCorrection && record[knownCorrection.field] === knownCorrection.from) {
    patch[knownCorrection.field] = knownCorrection.to;
  }
  // Existing career/notice URLs are trusted anchors when a recruiting body uses
  // an acronym domain; never use the apply URL as an official-domain anchor.
  const trustedOfficialUrls = [record.officialWebsiteUrl, record.officialJobUrl, record.careerPageUrl].filter(Boolean);
  const verifiedAssignments = suggestions && Array.isArray(suggestions.candidates)
    ? verifiedOfficialLinkAssignments(suggestions.candidates, record.title, record.org, trustedOfficialUrls)
    : verifiedLinks;
  // Never replace a URL that an Admin has already entered.
  const linkFields = ["applyUrl", "officialWebsiteUrl", "officialJobUrl", "careerPageUrl", "notificationPdfUrl"];
  for (const field of linkFields) {
    if (!record[field] && verifiedAssignments[field]) patch[field] = verifiedAssignments[field];
  }
  const publishedFields = linkFields.filter(field => Object.prototype.hasOwnProperty.call(patch, field));
  // Sitemap lastmod follows Firebase updatedAt, so verified public link changes
  // must update the record timestamp. Suggestion-only saves do not change it.
  if (publishedFields.length) patch.updatedAt = Date.now();
  const write = await fetch(DB_URL + "/" + target + "/" + encodedId + ".json", {
    method: "PATCH",
    headers: { "Authorization": "Bearer " + accessToken, "Content-Type": "application/json" },
    body: JSON.stringify(patch)
  });
  if (!write.ok) throw new Error("Could not save official-link results");
  return { collection: target, publishedFields };
}

// A search result is eligible for automatic publication only when its hostname
// contains a meaningful part of the hiring organization's name (or is an Indian
// government/education domain) AND its indexed title/snippet matches the job title.
// Third-party job portals and generic search results remain Admin suggestions.
function verifiedOfficialLinkAssignments(candidates, title, org, trustedOfficialUrls = []) {
  const INDIAN_STATE_SLUGS = [
    "andhrapradesh", "arunachalpradesh", "assam", "bihar", "chhattisgarh", "goa",
    "gujarat", "haryana", "himachalpradesh", "jharkhand", "karnataka", "kerala",
    "madhyapradesh", "maharashtra", "manipur", "meghalaya", "mizoram", "nagaland",
    "odisha", "orissa", "punjab", "rajasthan", "sikkim", "tamilnadu", "telangana",
    "tripura", "uttarpradesh", "uttarakhand", "westbengal", "andamanandnicobar",
    "chandigarh", "delhi", "jammuandkashmir", "ladakh", "lakshadweep", "puducherry"
  ];
  const words = value => String(value || "").toLowerCase()
    .replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/)
    .filter(word => word.length >= 4 && !/^(limited|ltd|private|pvt|company|corporation|department|government|india|recruitment|notification|official|authority|board|commission|university|institute|national|state)$/.test(word));
  const orgWords = words(org);
  const titleWords = words(title);
  const isOfficialDomain = host => /\.(gov\.in|nic\.in|ac\.in|edu\.in)$/i.test(host);
  // An Admin-entered official URL is a trusted domain anchor for this same job.
  // Search results may use an acronym/short institutional domain, but must stay
  // on that exact hostname and still match the job title evidence below.
  const trustedHosts = new Set(trustedOfficialUrls.map(value => {
    try {
      const parsed = new URL(String(value || ""));
      return ["http:", "https:"].includes(parsed.protocol) && !parsed.username && !parsed.password
        ? parsed.hostname.toLowerCase().replace(/^www\./, "") : "";
    } catch { return ""; }
  }).filter(Boolean));
  const verified = candidates.filter(candidate => {
    let host = "";
    try { host = new URL(candidate.url).hostname.toLowerCase().replace(/^www\./, ""); } catch { return false; }
    const hostCompact = host.replace(/[^a-z0-9]/g, "");
    const contextCompact = (String(org || "") + " " + String(title || "")).toLowerCase().replace(/[^a-z0-9]/g, "");
    const conflictingHostState = INDIAN_STATE_SLUGS.find(state => hostCompact.includes(state) && !contextCompact.includes(state));
    if (conflictingHostState) return false;
    const hostMatchesOrg = orgWords.some(word => host.includes(word));
    if (!hostMatchesOrg && !isOfficialDomain(host) && !trustedHosts.has(host)) return false;
    const evidence = (candidate.title + " " + candidate.description).toLowerCase();
    const titleMatches = titleWords.filter(word => evidence.includes(word)).length;
    return titleMatches >= Math.min(2, Math.max(1, titleWords.length));
  });
  const assignments = {};
  const choose = kind => verified.find(candidate => candidate.kind === kind);
  const apply = choose("apply");
  const website = choose("website");
  const career = choose("career");
  const notice = choose("notice");
  const pdf = choose("pdf");
  if (apply) assignments.applyUrl = apply.url;
  if (website) assignments.officialWebsiteUrl = website.url;
  if (career) assignments.officialJobUrl = career.url;
  if (notice) assignments.careerPageUrl = notice.url;
  if (pdf) assignments.notificationPdfUrl = pdf.url;
  return assignments;
}

// Search results are retained for Admin review; only candidates that pass the
// strict organization-domain and job-title checks are copied into Official fields.
async function discoverOfficialLinks(env, jobId, title, org, context = null) {
  const searchedAt = Date.now();
  try {
    const searchQueries = [
      '"' + title + '" "' + org + '" official recruitment notification career page PDF India',
      title + ' ' + org + ' official recruitment notice career page notification PDF India'
    ];
    let rows = [];
    for (const query of searchQueries) {
      const response = await fetch("https://api.firecrawl.dev/v2/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          query,
          limit: 8,
          lang: "en",
          country: "in"
        })
      });
      if (!response.ok) throw new Error("Search provider returned HTTP " + response.status);
      const result = await response.json();
      const foundRows = Array.isArray(result.data?.web) ? result.data.web : Array.isArray(result.data) ? result.data : [];
      rows = rows.concat(foundRows);
      if (rows.length >= 8) break;
    }
    const blockedHosts = /(^|\.)(google|bing|yahoo|duckduckgo|facebook|instagram|youtube|x|twitter|linkedin|wikipedia|indeed|naukri|shiksha)\./i;
    const candidates = [];
    const seen = new Set();
    for (const row of rows) {
      let parsed;
      try { parsed = new URL(String(row.url || "")); } catch { continue; }
      if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password ||
          blockedHosts.test(parsed.hostname) || seen.has(parsed.href)) continue;
      seen.add(parsed.href);
      const path = (parsed.pathname + parsed.search).toLowerCase();
      const titleText = clean(row.title, 180);
      const description = clean(row.description || row.snippet, 360);
      // A notification title or notice-listing URL is not proof of a PDF.
      // Only a real .pdf pathname may populate the optional PDF field.
      const isPdf = /\.pdf$/i.test(parsed.pathname);
      const isApply = /apply|application|online.?form|registration|register/i.test(path + " " + titleText);
      const isNotice = /notification|advertisement|detailed notice|notice/i.test(path + " " + titleText);
      const isCareer = /career|recruit|vacanc|jobs?|opportunit/i.test(path + " " + titleText);
      const isWebsite = /^\/(?:$|(?:index|home)(?:\.html?)?\/?$)/i.test(parsed.pathname);
      const kind = isPdf ? "pdf" : isApply ? "apply" : isNotice ? "notice" : isCareer ? "career" : isWebsite ? "website" : "notice";

      if (candidates.length >= 8) break;
    }
    const status = candidates.length ? "found" : "no_results";
    const verifiedLinks = verifiedOfficialLinkAssignments(candidates, title, org);
    const saved = await saveOfficialLinkSuggestions(env, jobId, {
      status,
      searchedAt,
      provider: "firecrawl_v2",
      candidates
    }, verifiedLinks, context);
    console.log("Official link search saved:", JSON.stringify({
      collection: saved.collection,
      status,
      candidateCount: candidates.length,
      verifiedPublishedCount: saved.publishedFields.length,
      publishedFields: saved.publishedFields,
      noticeCount: candidates.filter(item => item.kind === "notice").length,
      careerCount: candidates.filter(item => item.kind === "career").length,
      pdfCount: candidates.filter(item => item.kind === "pdf").length
    }));
  } catch (error) {
    console.error("Official link discovery failed:", error?.message || "unknown error");
    try {
      const savedTo = await saveOfficialLinkSuggestions(env, jobId, {
        status: "unavailable",
        searchedAt,
        provider: "firecrawl_v2",
        candidates: []
      }, {}, context);
      console.log("Official link search status saved:", JSON.stringify({
        collection: savedTo,
        status: "unavailable",
        candidateCount: 0
      }));
    } catch (saveError) {
      console.error("Could not save link discovery status:", saveError?.message || "unknown error");
    }
  }
}


async function backfillOfficialLinkSearch(env) {
  if (!env.FIREBASE_SERVICE_ACCOUNT_JSON) return;
  const accessToken = await googleAccessToken(env);
  const [pendingResponse, approvedResponse] = await Promise.all([
    fetch(DB_URL + "/pendingJobs.json", { headers: { "Authorization": "Bearer " + accessToken } }),
    fetch(DB_URL + "/approvedJobs.json", { headers: { "Authorization": "Bearer " + accessToken } })
  ]);
  if (!pendingResponse.ok || !approvedResponse.ok) {
    throw new Error("Could not load jobs for automatic official-link backfill");
  }
  const pending = await pendingResponse.json() || {};
  const approved = await approvedResponse.json() || {};
  const now = Date.now();
  const jobs = [
    ...Object.entries(pending).map(([id, job]) => ({ id, job, collection: "pendingJobs" })),
    ...Object.entries(approved).map(([id, job]) => ({ id, job, collection: "approvedJobs" }))
  ].filter(({ id, job }) => {
    if (!job || typeof job !== "object" || !clean(job.title, 120) || !clean(job.org, 160)) return false;
    const missingLinks = !job.applyUrl || !job.officialWebsiteUrl || !job.officialJobUrl || !job.careerPageUrl;
    const correction = OFFICIAL_LINK_CORRECTIONS[id];
    const correctionNeeded = !!correction && job[correction.field] === correction.from;
    if (correctionNeeded) return true;
    if (!missingLinks) return false;
    const suggestions = job.officialLinkSuggestions || {};
    const searchedAt = Number(suggestions.searchedAt || 0);
    if (suggestions.status === "found" && Array.isArray(suggestions.candidates) && suggestions.candidates.length) {
      const verified = verifiedOfficialLinkAssignments(suggestions.candidates, job.title, job.org, [job.officialWebsiteUrl, job.officialJobUrl, job.careerPageUrl]);
      // Retry incomplete searches after six hours so one weak result set cannot
      // permanently block the remaining jobs from the oldest-first queue.
      return Object.keys(verified).some(field => !job[field]) || searchedAt < now - 6 * 60 * 60 * 1000;
    }
    if (suggestions.status === "no_results" && suggestions.provider === "firecrawl_v2" && searchedAt > now - 6 * 60 * 60 * 1000) return false;
    if (suggestions.status === "unavailable" && searchedAt > now - 6 * 60 * 60 * 1000) return false;
    if (suggestions.status === "searching" && searchedAt > now - 30 * 60 * 1000) return false;
    return true;
  }).sort((a, b) => {
    const correctionNeeded = item => {
      const correction = OFFICIAL_LINK_CORRECTIONS[item.id];
      return !!correction && item.job[correction.field] === correction.from;
    };
    return Number(correctionNeeded(b)) - Number(correctionNeeded(a)) ||
      Number(b.collection === "approvedJobs") - Number(a.collection === "approvedJobs") ||
      Number(a.job.createdAt || 0) - Number(b.job.createdAt || 0);
  });

  const batch = jobs.slice(0, 10);
  console.log("Automatic official-link backfill queue:", JSON.stringify({
    eligibleJobs: jobs.length,
    batchSize: batch.length
  }));
  for (let index = 0; index < batch.length; index++) {
    const item = batch[index];
    const correction = OFFICIAL_LINK_CORRECTIONS[item.id];
    if (correction && item.job[correction.field] === correction.from) {
      const saved = await saveOfficialLinkSuggestions(
        env,
        item.id,
        item.job.officialLinkSuggestions || { status: "manual_correction", searchedAt: now, provider: "manual_override", candidates: [] },
        {},
        { accessToken, collection: item.collection }
      );
      console.log("Applied verified official-link correction:", JSON.stringify({
        collection: saved.collection,
        jobId: item.id,
        correctedField: correction.field
      }));
      continue;
    }
    console.log("Automatic official-link backfill:", item.collection, item.id);
    const suggestions = item.job.officialLinkSuggestions || {};
    if (suggestions.status === "found" && Array.isArray(suggestions.candidates) && suggestions.candidates.length) {
      const verifiedLinks = verifiedOfficialLinkAssignments(
        suggestions.candidates,
        item.job.title,
        item.job.org,
        [item.job.officialWebsiteUrl, item.job.officialJobUrl, item.job.careerPageUrl]
      );
      const hasUnfilledVerifiedField = Object.keys(verifiedLinks).some(field => !item.job[field]);
      if (hasUnfilledVerifiedField) {
        // Refresh the cooldown after applying saved suggestions. Otherwise an old
        // searchedAt timestamp would keep the same weak-result jobs at the queue head.
        const refreshedSuggestions = { ...suggestions, searchedAt: now };
        const saved = await saveOfficialLinkSuggestions(env, item.id, refreshedSuggestions, verifiedLinks, { accessToken, collection: item.collection });
        console.log("Verified saved suggestions applied:", JSON.stringify({
          collection: saved.collection,
          jobId: item.id,
          publishedFields: saved.publishedFields
        }));
      } else if (Number(suggestions.searchedAt || 0) < now - 6 * 60 * 60 * 1000) {
        // No verified URL was available from the saved result set: perform a fresh
        // search after the cooldown instead of re-processing the same suggestions.
        await discoverOfficialLinks(env, item.id, clean(item.job.title, 120), clean(item.job.org, 160), { accessToken, collection: item.collection });
        if (index < batch.length - 1) await new Promise(resolve => setTimeout(resolve, 12000));
      }
    } else {
      await discoverOfficialLinks(env, item.id, clean(item.job.title, 120), clean(item.job.org, 160), { accessToken, collection: item.collection });
      if (index < batch.length - 1) await new Promise(resolve => setTimeout(resolve, 12000));
    }
  }
  if (batch.length) console.log("Automatic official-link backfill completed:", batch.length);
}

async function dispatchSeoWorkflow(env) {
  if (!env.GITHUB_ACTIONS_TOKEN) throw new Error("GitHub Actions token secret is missing");
  const response = await fetch(
    "https://api.github.com/repos/anytasker1998-hue/free-job-india/actions/workflows/generate-job-pages.yml/dispatches",
    {
      method: "POST",
      headers: {
        "Accept": "application/vnd.github+json",
        "Authorization": "Bearer " + env.GITHUB_ACTIONS_TOKEN,
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json",
        "User-Agent": "Free-Job-India-SEO-Trigger"
      },
      body: JSON.stringify({ ref: "main" })
    }
  );
  if (response.status !== 204) {
    throw new Error("GitHub workflow dispatch returned HTTP " + response.status);
  }
}

export default {
  // Reliable server-side fallback: no browser or Firebase admin session is needed.
  // Cloudflare Cron triggers this every five minutes and GitHub rebuilds from approvedJobs.
  async scheduled(controller, env) {
    try {
      await backfillOfficialLinkSearch(env);
    } catch (error) {
      console.error("Automatic official-link backfill failed:", error?.message || "unknown error");
    }
    // Generate static pages only after this run's Firebase link updates are saved.
    try {
      await dispatchSeoWorkflow(env);
      console.log("Scheduled SEO workflow dispatched successfully.");
    } catch (error) {
      console.error("Scheduled SEO workflow dispatch failed:", error?.message || "unknown error");
    }
  },
  async fetch(request, env, ctx) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(origin)
      });
    }
    const url = new URL(request.url);

    // Authenticated admin-only trigger: run the SEO generator immediately after
    // an approved-job change. The GitHub token stays in a Worker secret, never in the browser.
    if (request.method === "POST" && url.pathname === "/trigger-seo") {
      if (!isAllowedOrigin(origin)) {
        return json({ ok: false, error: "Origin not allowed" }, 403, origin);
      }
      if (!env.GITHUB_ACTIONS_TOKEN) {
        return json({ ok: false, error: "GitHub Actions token secret is not configured" }, 503, origin);
      }
      const authorization = request.headers.get("Authorization") || "";
      const idToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
      if (!idToken) return json({ ok: false, error: "Admin sign-in required" }, 401, origin);
      try {
        const identityResponse = await fetch(
          "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + FIREBASE_WEB_API_KEY,
          {
            method: "POST",
            headers: { "Content-Type": "application/json", "Referer": origin + "/" },
            body: JSON.stringify({ idToken })
          }
        );
        if (!identityResponse.ok) {
          return json({ ok: false, error: "Admin session could not be verified" }, 401, origin);
        }
        const identity = await identityResponse.json();
        if (!Array.isArray(identity.users) || identity.users[0]?.localId !== ADMIN_UID) {
          return json({ ok: false, error: "Admin permission required" }, 403, origin);
        }
        await dispatchSeoWorkflow(env);
        return json({ ok: true, message: "SEO generation triggered" }, 202, origin);
      } catch {
        return json({ ok: false, error: "SEO trigger could not be completed" }, 502, origin);
      }
    }

    // Admin-only retry for jobs already in Pending or Approved. Search runs in the
    // background and saves to the record's current location.
    if (request.method === "POST" && url.pathname === "/discover-official-links") {
      if (!isAllowedOrigin(origin)) return json({ ok: false, error: "Origin not allowed" }, 403, origin);
      const authorization = request.headers.get("Authorization") || "";
      const idToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
      if (!idToken) return json({ ok: false, error: "Admin sign-in required" }, 401, origin);
      try {
        const identityResponse = await fetch(
          "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + FIREBASE_WEB_API_KEY,
          { method: "POST", headers: { "Content-Type": "application/json", "Referer": origin + "/" }, body: JSON.stringify({ idToken }) }
        );
        if (!identityResponse.ok) return json({ ok: false, error: "Admin session could not be verified" }, 401, origin);
        const identity = await identityResponse.json();
        if (!Array.isArray(identity.users) || identity.users[0]?.localId !== ADMIN_UID) {
          return json({ ok: false, error: "Admin permission required" }, 403, origin);
        }
        const body = await readJsonLimited(request, 4000);
        if (body.tooLarge) return json({ ok: false, error: "Request is too large" }, 413, origin);
        const jobId = clean(body.payload?.jobId, 128);
        if (!jobId || !/^[A-Za-z0-9_-]+$/.test(jobId)) return json({ ok: false, error: "Valid Job ID required" }, 400, origin);
        const accessToken = await googleAccessToken(env);
        const [pendingResponse, approvedResponse] = await Promise.all([
          fetch(DB_URL + "/pendingJobs/" + encodeURIComponent(jobId) + ".json", { headers: { "Authorization": "Bearer " + accessToken } }),
          fetch(DB_URL + "/approvedJobs/" + encodeURIComponent(jobId) + ".json", { headers: { "Authorization": "Bearer " + accessToken } })
        ]);
        if (!pendingResponse.ok || !approvedResponse.ok) return json({ ok: false, error: "Could not load job record" }, 502, origin);
        const pending = await pendingResponse.json();
        const approved = await approvedResponse.json();
        const job = approved || pending;
        if (!job || typeof job !== "object") return json({ ok: false, error: "Job not found" }, 404, origin);
        if (!ctx || typeof ctx.waitUntil !== "function") return json({ ok: false, error: "Background search unavailable" }, 503, origin);
        ctx.waitUntil(discoverOfficialLinks(env, jobId, clean(job.title, 120), clean(job.org, 160)));
        return json({ ok: true, message: "Official link search started", jobId }, 202, origin);
      } catch {
        return json({ ok: false, error: "Official link search could not be started" }, 502, origin);
      }
    }

    // Public SEO export: return only approved jobs, using the server-side
    // service account so GitHub Actions never needs Firebase credentials.
    // Requests from browsers are restricted by CORS to the official site.
    if (request.method === "GET" && url.pathname === "/approved-jobs") {
      if (origin && !isAllowedOrigin(origin)) {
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
        return json(publicApprovedJobs(jobs), 200, origin);
      } catch {
        return json({ ok: false, error: "Approved jobs could not be loaded" }, 502, origin);
      }
    }

    if (!isAllowedOrigin(origin)) {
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

    const globalReservations = [];
    let reservationAccessToken = "";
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
      const details = clean(payload.details, 15000);
      const dateAwaited = payload.lastDateStatus === 'awaited' && String(payload.lastDate || '').trim().toUpperCase() === 'TBA';
       const lastDate = dateAwaited ? 'TBA' : clean(payload.lastDate, 10);
       const applyUrl = clean(payload.applyUrl || payload.apply, 1000);
      const officialWebsiteUrl = clean(payload.officialWebsiteUrl, 1000);
      const officialJobUrl = clean(payload.officialJobUrl, 1000);
      const careerPageUrl = clean(payload.careerPageUrl, 1000);
      const notificationPdfUrl = clean(payload.notificationPdfUrl, 1000);
      const formOpenedAt = Number(payload.formOpenedAt || 0);

      const indiaDateParts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).formatToParts(new Date());
      const indiaDate = Object.fromEntries(indiaDateParts
        .filter(part => part.type !== "literal")
        .map(part => [part.type, part.value]));
      const todayIndia = indiaDate.year + "-" + indiaDate.month + "-" + indiaDate.day;

      if (!title || !org || !location ||
          !details || (!dateAwaited && (!validDate(lastDate) || lastDate < todayIndia))) {
        return json({ ok: false, error: "Please complete all required fields and enter a valid future last date." }, 400, origin);
      }
      if (!Number.isFinite(formOpenedAt) || formOpenedAt <= 0 ||
          Date.now() - formOpenedAt < 3000 ||
          Date.now() - formOpenedAt > 24 * 60 * 60 * 1000) {
        return json({ ok: false, error: "Please review the form and try again." }, 400, origin);
      }

      for (const [label, value] of [["application", applyUrl], ["official website", officialWebsiteUrl], ["official career page", officialJobUrl], ["official job notice", careerPageUrl], ["notification PDF", notificationPdfUrl]]) {
        if (!value) continue;
        let parsed;
        try { parsed = new URL(value); } catch {
          return json({ ok: false, error: "Invalid " + label + " URL." }, 400, origin);
        }
        if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) {
          return json({ ok: false, error: "Only valid official http/https links are allowed." }, 400, origin);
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
        // A network/API outage is not evidence that the visitor failed the challenge.
        // Return a retryable service error instead of misclassifying it as a bad token.
        return json({ ok: false, error: "Security verification is temporarily unavailable. Please try again later." }, 503, origin);
      }
      if (
        turnstileResult.success !== true ||
        turnstileResult.action !== "job_submission" ||
        !new Set(["freejobindia.online", "www.freejobindia.online", "anytasker1998-hue.github.io"]).has(turnstileResult.hostname)
      ) {
        return json({ ok: false, error: "Security verification failed. Please try again." }, 403, origin);
      }

      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const accessToken = await googleAccessToken(env);
      reservationAccessToken = accessToken;
      const candidate = { title, org, location, details, apply: applyUrl, applyUrl };
      // Reserve stable identity keys before checking Firebase, preventing concurrent
      // submissions from different IPs from racing past the same database snapshot.
      const identityKeys = duplicateJobKeys(candidate);
      if (!identityKeys.length) {
        return json({ ok: false, error: "Please provide enough job details to verify that this is a new vacancy." }, 400, origin);
      }
      for (const identityKey of identityKeys) {
        const reservation = await reserveGlobalJobKey(accessToken, identityKey);
        if (!reservation) {
          return json({ ok: false, error: "यह भर्ती पहले से पोस्ट की जा चुकी है या अभी जाँच में है। कृपया Pending और Live Jobs जाँचें।" }, 409, origin);
        }
        globalReservations.push(reservation);
      }
      const existingDuplicate = await findExistingJobDuplicate(accessToken, candidate);
      if (existingDuplicate) {
        return json({
          ok: false,
          error: "यह भर्ती पहले से " + (existingDuplicate.status === "approved" ? "Live" : "Pending") + " है: " + existingDuplicate.title,
          duplicateId: existingDuplicate.id
        }, 409, origin);
      }
      // Preserve the existing per-IP rapid-repeat and daily-abuse protection.
      const duplicateFingerprint = identityKeys.join("||");
      const submissionGuard = await rejectRecentDuplicate(env, accessToken, ip, duplicateFingerprint);
      if (submissionGuard === true) {
        return json({ ok: false, error: "This same job was just submitted. Please wait two minutes before trying again." }, 409, origin);
      }
      if (submissionGuard === "limit") {
        return json({ ok: false, error: "Daily limit reached: a maximum of 200 job posts per IP is allowed per day. Please try again tomorrow." }, 429, origin);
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
        officialWebsiteUrl,
        officialJobUrl,
        careerPageUrl,
        notificationPdfUrl,
        lastDate,
         lastDateStatus: dateAwaited ? 'awaited' : 'known',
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
      if (ctx && typeof ctx.waitUntil === "function" && saved.name) {
        ctx.waitUntil(discoverOfficialLinks(env, saved.name, title, org));
      }
      return json({
        ok: true,
        id: saved.name,
        message: "Job submitted for admin review. Official link search started."
      }, 201, origin);
    } catch (error) {
      return json({ ok: false, error: "Submission could not be processed." }, 400, origin);
    } finally {
      if (reservationAccessToken && globalReservations.length) {
        await Promise.allSettled(globalReservations.map(reservation =>
          releaseGlobalJobKey(reservationAccessToken, reservation)
        ));
      }
    }
  }
};
