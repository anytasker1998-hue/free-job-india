import test from "node:test";
import assert from "node:assert/strict";
import {
  extractJobUrls, extractJobEntries, selectUrlsToNotify, hasJobPostingSchema, inspectJobPage, normalizeQueue,
  updateRetryQueue, removeFromRetryQueue, isTransientStatus, isDailyQuotaExceeded, recordProcessedUrl, getDueRetryUrls
} from "../indexing-retry-queue.mjs";

const prefix = "https://anytasker1998-hue.github.io/free-job-india/";
test("extracts only job URLs within the site", () => {
  const xml = "<loc>" + prefix + "jobs/a/</loc><loc>https://example.com/jobs/b</loc>";
  assert.deepEqual(extractJobUrls(xml, prefix), [prefix + "jobs/a/"]);
});
test("extracts job sitemap URLs with lastmod metadata", () => {
  const xml = '<urlset><url><loc>' + prefix + 'jobs/new/</loc><lastmod>2026-12-18</lastmod></url><url><loc>https://example.com/jobs/x/</loc></url></urlset>';
  assert.deepEqual(extractJobEntries(xml, prefix), [{ url: prefix + "jobs/new/", lastmod: "2026-12-18" }]);
});
test("selects only new or changed URLs and avoids duplicates", () => {
  const entries = [
    { url: prefix + "jobs/old/", lastmod: "2026-12-10" },
    { url: prefix + "jobs/changed/", lastmod: "2026-12-18" },
    { url: prefix + "jobs/new/", lastmod: "2026-12-18" }
  ];
  const history = { [prefix + "jobs/old/"]: "2026-12-10", [prefix + "jobs/changed/"]: "2026-12-11" };
  assert.deepEqual(selectUrlsToNotify(entries, history, [], true), [prefix + "jobs/changed/", prefix + "jobs/new/"]);
  assert.deepEqual(selectUrlsToNotify(entries, history, [prefix + "jobs/new/"], true), [prefix + "jobs/changed/"]);
});
test("recognizes direct JobPosting JSON-LD", () => {
  assert.equal(hasJobPostingSchema('<script type="application/ld+json">{"@type":"JobPosting"}</script>'), true);
});
test("recognizes JobPosting inside @graph", () => {
  assert.equal(hasJobPostingSchema('<script type="application/ld+json">{"@graph":[{"@type":"JobPosting"}]}</script>'), true);
});
test("ignores malformed JSON-LD", () => {
  assert.equal(hasJobPostingSchema('<script type="application/ld+json">{bad}</script>'), false);
});
test("accepts matching canonical and JobPosting", () => {
  const url = prefix + "jobs/a/";
  const html = '<link rel="canonical" href="' + url + '"><script type="application/ld+json">{"@type":"JobPosting"}</script>';
  assert.equal(inspectJobPage(html, url), "eligible");
});
test("rejects missing or mismatched canonical", () => {
  assert.equal(inspectJobPage('<script type="application/ld+json">{"@type":"JobPosting"}</script>', prefix + "jobs/a/"), "canonical-mismatch");
});
test("rejects noindex pages", () => {
  const url = prefix + "jobs/a/";
  const html = '<link rel="canonical" href="' + url + '"><meta name="robots" content="noindex"><script type="application/ld+json">{"@type":"JobPosting"}</script>';
  assert.equal(inspectJobPage(html, url), "noindex");
});
test("normalizes malformed queue entries and deduplicates URLs", () => {
  assert.deepEqual(normalizeQueue([{url:"https://x.test/a",attempts:1},{url:"https://x.test/a",attempts:2},{url:"bad"}]), [{url:"https://x.test/a",attempts:2,lastStatus:null,lastError:"",nextAttemptAt:null}]);
});
test("increments retry count and drops URLs at the retry limit", () => {
  let q = [];
  for (let i=0;i<4;i++) q = updateRetryQueue(q, "https://x.test/a", {status:503,error:"busy"});
  assert.equal(q[0].attempts, 4);
  q = updateRetryQueue(q, "https://x.test/a", {status:503,error:"busy"});
  assert.deepEqual(q, []);
});
test("removes resolved URLs and classifies temporary statuses", () => {
  const q = updateRetryQueue([], "https://x.test/a");
  assert.deepEqual(removeFromRetryQueue(q, "https://x.test/a"), []);
  assert.equal(isTransientStatus(429), true);
  assert.equal(isTransientStatus(503), true);
  assert.equal(isTransientStatus(404), false);
});

test("detects daily Google Indexing API quota exhaustion", () => {
  assert.equal(isDailyQuotaExceeded(429, { error: { message: "Quota exceeded for quota metric Publish requests per day" } }), true);
  assert.equal(isDailyQuotaExceeded(429, { error: { status: "RESOURCE_EXHAUSTED" } }), true);
  assert.equal(isDailyQuotaExceeded(429, { error: { message: "Invalid request" } }), false);
  assert.equal(isDailyQuotaExceeded(503, { error: { message: "Quota exceeded" } }), false);
});

test("records permanently skipped URLs until their sitemap lastmod changes", () => {
  const url = prefix + "jobs/expired/";
  const entries = [{ url, lastmod: "2026-12-21" }, { url: prefix + "jobs/active/", lastmod: "2026-12-21" }];
  const history = recordProcessedUrl({}, url, "2026-12-21");
  assert.deepEqual(selectUrlsToNotify(entries, history, [], true), [prefix + "jobs/active/"]);
  assert.deepEqual(selectUrlsToNotify([{ url, lastmod: "2026-12-22" }], history, [], true), [url]);
});

test("sets exponential retry delays and returns only due queued URLs", () => {
  const now = Date.parse("2026-12-24T00:00:00.000Z");
  let queue = updateRetryQueue([], "https://x.test/a", { status: 503, now });
  assert.equal(queue[0].nextAttemptAt, "2026-12-24T00:15:00.000Z");
  assert.deepEqual(getDueRetryUrls(queue, now), []);
  assert.deepEqual(getDueRetryUrls(queue, now + 15 * 60_000), ["https://x.test/a"]);
  queue = updateRetryQueue(queue, "https://x.test/a", { status: 503, now: now + 15 * 60_000 });
  assert.equal(queue[0].nextAttemptAt, "2026-12-24T01:15:00.000Z");
  assert.deepEqual(getDueRetryUrls(queue, now + 30 * 60_000), []);
});
