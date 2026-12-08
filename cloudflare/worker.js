const SITE_ORIGIN = "https://anytasker1998-hue.github.io";
const DB_URL = "https://free-job-india-e8971-default-rtdb.firebaseio.com";
let cachedAccessToken = null;
let cachedAccessTokenExpiry = 0;

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin === SITE_ORIGIN ? SITE_ORIGIN : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...corsHeaders(origin) }
  });
}
function b64url(bytesOrText) {
  const bytes = typeof bytesOrText === "string" ? new TextEncoder().encode(bytesOrText) : bytesOrText;
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
async function googleAccessToken(env) {
  const now = Math.floor(Date.now() / 1000);
  if (cachedAccessToken && cachedAccessTokenExpiry > now + 60) return cachedAccessToken;
  const sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT_JSON);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(JSON.stringify({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600
  }));
  const unsigned = header + "." + claims;
  const pem = sa.private_key.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g, "");
  const binary = Uint8Array.from(atob(pem), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", binary, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned));
  const assertion = unsigned + "." + b64url(new Uint8Array(signature));
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion })
  });
  if (!response.ok) throw new Error("Firebase service authentication failed");
  const token = await response.json();
  cachedAccessToken = token.access_token;
  cachedAccessTokenExpiry = now + Number(token.expires_in || 3600);
  return cachedAccessToken;
}
async function verifyTurnstile(token, ip, secret) {
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  if (!response.ok) return false;
  const result = await response.json();
  return result.success === true && (!result.hostname || result.hostname === "anytasker1998-hue.github.io");
}
async function hash(value) {
  const data = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(data)].map(x => x.toString(16).padStart(2, "0")).join("");
}
function clean(value, max) { return String(value ?? "").trim().slice(0, max); }

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
    if (origin !== SITE_ORIGIN) return json({ ok: false, error: "Origin not allowed" }, 403, origin);
    const url = new URL(request.url);
    if (request.method !== "POST" || url.pathname !== "/submit-job") return json({ ok: false, error: "Not found" }, 404, origin);
    if (!env.RATE_LIMITS || !env.TURNSTILE_SECRET || !env.FIREBASE_SERVICE_ACCOUNT_JSON) {
      return json({ ok: false, error: "Worker setup incomplete" }, 503, origin);
    }
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    try {
      const payload = await request.json();
      const token = clean(payload.turnstileToken, 4096);
      if (!token || !(await verifyTurnstile(token, ip, env.TURNSTILE_SECRET))) {
        return json({ ok: false, error: "Human verification failed. Refresh and try again." }, 400, origin);
      }
      const key = "post:" + await hash(ip);
      const current = Number(await env.RATE_LIMITS.get(key) || "0");
      if (current >= 3) return json({ ok: false, error: "Posting limit reached. Please try again later." }, 429, origin);
      await env.RATE_LIMITS.put(key, String(current + 1), { expirationTtl: 3600 });

      const title = clean(payload.title, 180);
      const org = clean(payload.org, 180);
      const location = clean(payload.location, 180);
      const qualification = clean(payload.qualification, 500);
      const details = clean(payload.details, 10000);
      const lastDate = clean(payload.lastDate, 10);
      const applyUrl = clean(payload.applyUrl || payload.apply, 1000);
      if (!title || !org || !location || !qualification || !details || !/^\d{4}-\d{2}-\d{2}$/.test(lastDate)) {
        return json({ ok: false, error: "Please complete all required job fields." }, 400, origin);
      }
      if (applyUrl) {
        let parsed;
        try { parsed = new URL(applyUrl); } catch { return json({ ok: false, error: "Invalid application URL." }, 400, origin); }
        if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) {
          return json({ ok: false, error: "Only a valid official http/https link is allowed." }, 400, origin);
        }
      }
      const record = {
        title, org, location, qualification, details, lastDate,
        salary: clean(payload.salary, 100),
        category: clean(payload.category, 80),
        titleHi: clean(payload.titleHi, 180),
        orgHi: clean(payload.orgHi, 180),
        locationHi: clean(payload.locationHi, 180),
        salaryHi: clean(payload.salaryHi, 100),
        detailsHi: clean(payload.detailsHi, 10000),
        apply: applyUrl, applyUrl, status: "pending", createdAt: Date.now()
      };
      const accessToken = await googleAccessToken(env);
      const response = await fetch(DB_URL + "/pendingJobs.json?auth=" + encodeURIComponent(accessToken), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });
      if (!response.ok) {
        cachedAccessToken = null; cachedAccessTokenExpiry = 0;
        return json({ ok: false, error: "Could not save the job. Please try again later." }, 502, origin);
      }
      const saved = await response.json();
      return json({ ok: true, id: saved.name, message: "Job submitted for admin review." }, 201, origin);
    } catch (error) {
      return json({ ok: false, error: "Submission could not be processed." }, 400, origin);
    }
  }
};