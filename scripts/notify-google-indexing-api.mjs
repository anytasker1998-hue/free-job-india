import { createSign } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import {
  extractJobEntries, selectUrlsToNotify, inspectJobPage, normalizeQueue, normalizeSentHistory, updateRetryQueue,
  removeFromRetryQueue, isTransientStatus, isDailyQuotaExceeded, recordProcessedUrl, MAX_DAILY_NOTIFICATIONS, getDueRetryUrls
} from "./indexing-retry-queue.mjs";

const SITE_PREFIX = "https://anytasker1998-hue.github.io/free-job-india/";
const SITEMAP_URL = new URL("jobs-sitemap.xml", SITE_PREFIX).href;
const PUBLISH_URL = "https://indexing.googleapis.com/v3/urlNotifications:publish";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/indexing";
const QUEUE_PATH = "scripts/data/indexing-retry-queue.json";
const HISTORY_PATH = "scripts/data/indexing-sent-history.json";

function b64url(value) { return Buffer.from(value).toString("base64url"); }

export async function createAccessToken(serviceAccount, fetchImpl = fetch) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(JSON.stringify({
    iss: serviceAccount.client_email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600
  }));
  const unsigned = header + "." + claims;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned); signer.end();
  const assertion = unsigned + "." + signer.sign(serviceAccount.private_key, "base64url");
  const response = await fetchImpl(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion })
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || !body.access_token) throw new Error("Google OAuth token request failed (HTTP " + response.status + "): " + JSON.stringify(body).slice(0, 1000));
  return body.access_token;
}

async function readQueue() {
  try { return normalizeQueue(JSON.parse(await readFile(QUEUE_PATH, "utf8"))); }
  catch (error) { if (error.code === "ENOENT") return []; throw new Error("Could not read retry queue: " + error.message); }
}
async function saveQueue(queue) {
  await writeFile(QUEUE_PATH, JSON.stringify(normalizeQueue(queue), null, 2) + "\n");
}

async function readHistory() {
  try { return normalizeSentHistory(JSON.parse(await readFile(HISTORY_PATH, "utf8"))); }
  catch (error) { if (error.code === "ENOENT") return {}; throw new Error("Could not read notification history: " + error.message); }
}
async function saveHistory(history) {
  await writeFile(HISTORY_PATH, JSON.stringify(normalizeSentHistory(history), null, 2) + "\n");
}

export async function runNotifier({ fetchImpl = fetch, serviceAccountJson = process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON } = {}) {
  if (!serviceAccountJson) throw new Error("Missing GitHub Actions secret GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON.");
  let serviceAccount;
  try { serviceAccount = JSON.parse(serviceAccountJson); }
  catch { throw new Error("GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON is not valid JSON."); }
  if (!serviceAccount.client_email || !serviceAccount.private_key) throw new Error("Service-account JSON must contain client_email and private_key.");

  const sitemapResponse = await fetchImpl(SITEMAP_URL, { headers: { accept: "application/xml,text/xml" } });
  if (!sitemapResponse.ok) throw new Error("Job sitemap fetch failed: HTTP " + sitemapResponse.status);
  const entries = extractJobEntries(await sitemapResponse.text(), SITE_PREFIX);
  if (!entries.length) throw new Error("No job URLs found in jobs-sitemap.xml; refusing to send notifications.");

  let queue = await readQueue();
  const history = await readHistory();
  const queuedUrls = queue.map(item => item.url);
  const newOnly = process.env.INDEXING_NEW_ONLY === "true";
  const dueRetries = new Set(getDueRetryUrls(queue));
  const selected = selectUrlsToNotify(entries, history, queuedUrls, newOnly);
  const urls = (newOnly ? selected : selected.filter(url => !queuedUrls.includes(url) || dueRetries.has(url))).slice(0, MAX_DAILY_NOTIFICATIONS);
  console.log("Found " + entries.length + " sitemap URLs, " + queuedUrls.length + " queued retries (" + dueRetries.size + " due); mode=" + (newOnly ? "new-only" : "retry-and-changes") + ", processing " + urls.length + ".");
  if (!urls.length) return { sent: 0, skipped: 0, failed: 0, queued: queue.length };
  const token = await createAccessToken(serviceAccount, fetchImpl);
  let sent = 0, skipped = 0, failed = 0;

  for (let urlIndex = 0; urlIndex < urls.length; urlIndex++) {
    const url = urls[urlIndex];
    const sitemapEntry = entries.find(entry => entry.url === url);
    try {
      const pageResponse = await fetchImpl(url, { headers: { accept: "text/html" } });
      if (!pageResponse.ok) {
        if (isTransientStatus(pageResponse.status)) {
          queue = updateRetryQueue(queue, url, { status: pageResponse.status, error: "Job page returned HTTP " + pageResponse.status });
          failed++;
          console.error("RETRY HTTP " + pageResponse.status + " " + url);
        } else {
          queue = removeFromRetryQueue(queue, url);
          history[url] = sitemapEntry?.lastmod || "";
          skipped++;
          console.log("SKIP HTTP " + pageResponse.status + " " + url);
        }
        continue;
      }
      const verdict = inspectJobPage(await pageResponse.text(), url);
      if (verdict !== "eligible") {
        queue = removeFromRetryQueue(queue, url);
        Object.assign(history, recordProcessedUrl(history, url, sitemapEntry?.lastmod || ""));
        skipped++;
        console.log("SKIP " + verdict + " " + url);
        continue;
      }
      const response = await fetchImpl(PUBLISH_URL, {
        method: "POST",
        headers: { authorization: "Bearer " + token, "content-type": "application/json" },
        body: JSON.stringify({ url, type: "URL_UPDATED" })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (isDailyQuotaExceeded(response.status, result)) {
          queue = updateRetryQueue(queue, url, { status: response.status, error: JSON.stringify(result) });
          const alreadyQueued = new Set(queue.map(item => item.url));
          for (const deferredUrl of urls.slice(urlIndex + 1)) {
            if (!alreadyQueued.has(deferredUrl)) {
              queue.push({
                url: deferredUrl,
                attempts: 0,
                lastStatus: 429,
                lastError: "Deferred because the daily Google Indexing API quota was exhausted before this URL was attempted."
              });
            }
          }
          failed++;
          console.error("QUOTA EXHAUSTED; deferred remaining URLs without sending more API requests.");
          break;
        }
        if (isTransientStatus(response.status)) {
          queue = updateRetryQueue(queue, url, { status: response.status, error: JSON.stringify(result) });
          failed++;
          console.error("RETRY API HTTP " + response.status + " " + url);
        } else {
          queue = removeFromRetryQueue(queue, url);
          skipped++;
          console.error("SKIP permanent API HTTP " + response.status + " " + url);
        }
      } else {
        queue = removeFromRetryQueue(queue, url);
        history[url] = sitemapEntry?.lastmod || "";
        sent++;
        console.log("NOTIFIED " + url);
      }
      await new Promise(resolve => setTimeout(resolve, 350));
    } catch (error) {
      queue = updateRetryQueue(queue, url, { error: error.message });
      failed++;
      console.error("RETRY " + url + ": " + error.message);
    }
  }
  await saveQueue(queue);
  await saveHistory(history);
  console.log("Summary: notified=" + sent + ", skipped=" + skipped + ", failed=" + failed + ", queued_for_retry=" + queue.length + ".");
  if (failed > 0) process.exitCode = 1;
  return { sent, skipped, failed, queued: queue.length };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await runNotifier();
