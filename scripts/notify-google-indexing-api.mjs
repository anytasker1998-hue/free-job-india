import { createSign } from "node:crypto";

const SITE_PREFIX = "https://anytasker1998-hue.github.io/free-job-india/";
const SITEMAP_URL = new URL("jobs-sitemap.xml", SITE_PREFIX).href;
const PUBLISH_URL = "https://indexing.googleapis.com/v3/urlNotifications:publish";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/indexing";

function b64url(value) {
  return Buffer.from(value).toString("base64url");
}

function createAccessToken(serviceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: SCOPE,
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600
  }));
  const unsigned = header + "." + claims;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const assertion = unsigned + "." + signer.sign(serviceAccount.private_key, "base64url");
  return fetch(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion
    })
  }).then(async response => {
    const body = await response.json().catch(() => ({}));
    if (!response.ok || !body.access_token) {
      throw new Error("Google OAuth token request failed (HTTP " + response.status + "): " +
        JSON.stringify(body).slice(0, 1000));
    }
    return body.access_token;
  });
}

function extractJobUrls(xml) {
  return [...xml.matchAll(/<loc>\s*(https:\/\/[^<]+)\s*<\/loc>/g)]
    .map(match => match[1].trim())
    .filter(url => url.startsWith(SITE_PREFIX + "jobs/"));
}

function hasJobPostingSchema(html) {
  const blocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const block of blocks) {
    try {
      const data = JSON.parse(block[1].trim());
      const nodes = Array.isArray(data) ? data : [data];
      const containsJobPosting = node => {
        if (!node || typeof node !== "object") return false;
        const type = node["@type"];
        if (type === "JobPosting" || (Array.isArray(type) && type.includes("JobPosting"))) return true;
        if (Array.isArray(node["@graph"])) return node["@graph"].some(containsJobPosting);
        return false;
      };
      if (nodes.some(containsJobPosting)) return true;
    } catch {
      // Ignore malformed JSON-LD blocks; another block may still be valid.
    }
  }
  return false;
}

const rawKey = process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON;
if (!rawKey) throw new Error("Missing GitHub Actions secret GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON.");
let serviceAccount;
try {
  serviceAccount = JSON.parse(rawKey);
} catch {
  throw new Error("GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON is not valid JSON.");
}
if (!serviceAccount.client_email || !serviceAccount.private_key) {
  throw new Error("Service-account JSON must contain client_email and private_key.");
}

const sitemapResponse = await fetch(SITEMAP_URL, { headers: { accept: "application/xml,text/xml" } });
if (!sitemapResponse.ok) throw new Error("Job sitemap fetch failed: HTTP " + sitemapResponse.status);
const urls = [...new Set(extractJobUrls(await sitemapResponse.text()))];
if (!urls.length) throw new Error("No job URLs found in jobs-sitemap.xml; refusing to send notifications.");
if (urls.length > 200) throw new Error("Job URL count (" + urls.length + ") exceeds the default 200/day API quota; no requests sent.");

console.log("Found " + urls.length + " job URLs in the job sitemap.");
const token = await createAccessToken(serviceAccount);
let sent = 0;
let skipped = 0;
let failed = 0;

for (const url of urls) {
  try {
    const pageResponse = await fetch(url, { headers: { accept: "text/html" } });
    if (!pageResponse.ok) {
      skipped++;
      console.log("SKIP HTTP " + pageResponse.status + " " + url);
      continue;
    }
    const html = await pageResponse.text();
    const canonical = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1]
      || html.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i)?.[1];
    if (!canonical || canonical.replace(/\/$/, "") !== url.replace(/\/$/, "")) {
      skipped++;
      console.log("SKIP canonical mismatch/missing " + url);
      continue;
    }
    if (/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
      skipped++;
      console.log("SKIP noindex " + url);
      continue;
    }
    if (!hasJobPostingSchema(html)) {
      skipped++;
      console.log("SKIP no JobPosting JSON-LD " + url);
      continue;
    }

    const response = await fetch(PUBLISH_URL, {
      method: "POST",
      headers: {
        authorization: "Bearer " + token,
        "content-type": "application/json"
      },
      body: JSON.stringify({ url, type: "URL_UPDATED" })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      failed++;
      console.error("FAILED HTTP " + response.status + " " + url + " " + JSON.stringify(result).slice(0, 500));
    } else {
      sent++;
      console.log("NOTIFIED " + url);
    }
    await new Promise(resolve => setTimeout(resolve, 350));
  } catch (error) {
    failed++;
    console.error("FAILED " + url + ": " + error.message);
  }
}

console.log("Summary: notified=" + sent + ", skipped=" + skipped + ", failed=" + failed + ".");
if (failed > 0) process.exitCode = 1;
