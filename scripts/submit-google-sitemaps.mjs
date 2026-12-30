import { createSign } from "node:crypto";

const SITE_URL = process.env.GOOGLE_SEARCH_CONSOLE_SITE_URL || "https://freejobindia.online/";

export function normalizeSiteUrl(siteUrl = SITE_URL) {
  const parsed = new URL(String(siteUrl));
  if (!["https:", "http:"].includes(parsed.protocol)) {
    throw new Error("Search Console site URL must use HTTP or HTTPS.");
  }
  parsed.search = "";
  parsed.hash = "";
  if (!parsed.pathname.endsWith("/")) parsed.pathname += "/";
  return parsed.href;
}

export function sitemapUrlsForSite(siteUrl = SITE_URL) {
  const base = normalizeSiteUrl(siteUrl);
  return ["sitemap.xml", "main-pages-sitemap.xml", "jobs-sitemap.xml"]
    .map(name => new URL(name, base).href);
}
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API_ROOT = "https://www.googleapis.com/webmasters/v3";

function b64url(value) { return Buffer.from(value).toString("base64url"); }

export function sitemapApiUrl(siteUrl, sitemapUrl) {
  return API_ROOT + "/sites/" + encodeURIComponent(siteUrl) + "/sitemaps/" + encodeURIComponent(sitemapUrl);
}

export function isSitemapXml(value) {
  return /<(?:urlset|sitemapindex)(?:\s|>)/i.test(String(value || ""));
}

export async function createAccessToken(serviceAccount, fetchImpl = fetch) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: "https://www.googleapis.com/auth/webmasters",
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600
  }));
  const unsigned = header + "." + claims;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const assertion = unsigned + "." + signer.sign(serviceAccount.private_key, "base64url");
  const response = await fetchImpl(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion
    })
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || !body.access_token) {
    throw new Error("Google OAuth token request failed (HTTP " + response.status + "): " + JSON.stringify(body).slice(0, 1000));
  }
  return body.access_token;
}

export async function submitSitemap({ siteUrl, sitemapUrl, accessToken, fetchImpl = fetch }) {
  const response = await fetchImpl(sitemapApiUrl(siteUrl, sitemapUrl), {
    method: "PUT",
    headers: { authorization: "Bearer " + accessToken }
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error("Search Console sitemap submission failed for " + sitemapUrl +
      " (HTTP " + response.status + "): " + detail.slice(0, 1200) +
      (response.status === 403 ? " — confirm Search Console API is enabled and this service account is an owner of the exact property." : ""));
  }
  return true;
}

async function readSitemapStatus({ siteUrl, sitemapUrl, accessToken, fetchImpl = fetch }) {
  const response = await fetchImpl(sitemapApiUrl(siteUrl, sitemapUrl), {
    headers: { authorization: "Bearer " + accessToken }
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error("Could not read sitemap status for " + sitemapUrl + " (HTTP " + response.status + "): " + detail.slice(0, 800));
  }
  return response.json();
}

export async function runSitemapSubmitter({
  serviceAccountJson = process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON,
  siteUrl = SITE_URL,
  sitemaps = sitemapUrlsForSite(siteUrl),
  fetchImpl = fetch
} = {}) {
  siteUrl = normalizeSiteUrl(siteUrl);
  if (!serviceAccountJson) throw new Error("Missing GitHub Actions secret GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON.");
  let serviceAccount;
  try { serviceAccount = JSON.parse(serviceAccountJson); }
  catch { throw new Error("GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON is not valid JSON."); }
  if (!serviceAccount.client_email || !serviceAccount.private_key) {
    throw new Error("Service-account JSON must contain client_email and private_key.");
  }
  console.log("Search Console service account to add as an Owner:", serviceAccount.client_email);

  for (const sitemapUrl of sitemaps) {
    const check = await fetchImpl(sitemapUrl, { headers: { accept: "application/xml,text/xml" } });
    if (!check.ok) throw new Error("Public sitemap is not reachable: " + sitemapUrl + " (HTTP " + check.status + ").");
    const xml = await check.text();
    if (!isSitemapXml(xml)) throw new Error("Public sitemap is not valid sitemap XML: " + sitemapUrl);
  }

  const accessToken = await createAccessToken(serviceAccount, fetchImpl);
  for (const sitemapUrl of sitemaps) {
    await submitSitemap({ siteUrl, sitemapUrl, accessToken, fetchImpl });
    const status = await readSitemapStatus({ siteUrl, sitemapUrl, accessToken, fetchImpl });
    console.log(JSON.stringify({
      sitemap: sitemapUrl,
      submitted: true,
      pending: status.isPending ?? null,
      lastDownloaded: status.lastDownloaded ?? null,
      errors: Number(status.errors || 0),
      warnings: Number(status.warnings || 0)
    }));
  }
  return { submitted: sitemaps.length };
}

if (import.meta.url === new URL(process.argv[1], "file:").href) {
  runSitemapSubmitter().then(result => {
    console.log("Submitted " + result.submitted + " Google Search Console sitemaps.");
  }).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
