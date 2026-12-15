import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const workerSource = readFileSync(resolve(root, "cloudflare/worker.js"), "utf8");
const helperStart = workerSource.indexOf("async function sha256(value) {");
const helperEnd = workerSource.indexOf("\nexport default", helperStart);
assert.ok(helperStart >= 0 && helperEnd > helperStart, "duplicate-guard helpers must exist in worker.js");

const helperSource = workerSource.slice(helperStart, helperEnd);
const DB_URL = "https://unit-test.firebaseio.com";
const { rejectRecentDuplicate } = new Function("DB_URL", helperSource + "\nreturn { rejectRecentDuplicate };")(DB_URL);

const database = new Map();
let etagCounter = 0;
let fakeNow = 1_800_000_000_000;
const originalFetch = globalThis.fetch;
const originalNow = Date.now;

globalThis.fetch = async (url, options = {}) => {
  const current = database.get(String(url));
  if (options.method === "PUT") {
    const expected = options.headers?.["If-Match"];
    if (expected !== (current?.etag || "null_etag")) return new Response("", { status: 412 });
    database.set(String(url), { value: JSON.parse(options.body), etag: "v" + (++etagCounter) });
    return new Response("", { status: 200 });
  }
  const snapshot = current ? { ...current } : { value: null, etag: "null_etag" };
  await new Promise(resolve => setTimeout(resolve, 5));
  return new Response(JSON.stringify(snapshot.value), { status: 200, headers: { ETag: snapshot.etag } });
};
Date.now = () => fakeNow;

try {
  const env = {};
  const token = "unit-test-token";
  const ip = "203.0.113.10";

  // Many distinct jobs from one IP remain allowed: there is no posting-count quota.
  for (let i = 0; i < 100; i++) {
    assert.equal(await rejectRecentDuplicate(env, token, ip, "distinct-job-" + i), false);
  }

  // Only an identical job from the same IP is blocked during the short duplicate window.
  assert.equal(await rejectRecentDuplicate(env, token, ip, "same-job"), false);
  assert.equal(await rejectRecentDuplicate(env, token, ip, "same-job"), true);
  assert.equal(await rejectRecentDuplicate(env, token, ip, "job-b"), false);
  assert.equal(await rejectRecentDuplicate(env, token, ip, "same-job"), true,
    "A-B-A must not bypass the duplicate window");

  // Different visitors are isolated by hashed IP keys.
  assert.equal(await rejectRecentDuplicate(env, token, "203.0.113.11", "same-job"), false);

  // The same fingerprint becomes eligible after two minutes.
  fakeNow += 2 * 60 * 1000 + 1;
  assert.equal(await rejectRecentDuplicate(env, token, ip, "same-job"), false);

  // Concurrent identical submissions allow only one request to pass.
  database.clear();
  const results = await Promise.all(
    Array.from({ length: 5 }, () => rejectRecentDuplicate(env, token, "203.0.113.12", "race-job"))
  );
  assert.equal(results.filter(value => value === false).length, 1);
  assert.equal(results.filter(value => value === true).length, 4);

  // A visitor may submit up to 200 distinct jobs per India calendar day.
  database.clear();
  for (let i = 0; i < 200; i++) {
    assert.equal(await rejectRecentDuplicate(env, token, "daily-limit-ip", "daily-job-" + i), false);
  }
  assert.equal(await rejectRecentDuplicate(env, token, "daily-limit-ip", "daily-job-200"), "limit",
    "the 201st distinct submission from one IP on the same day must be rejected");
  fakeNow += 24 * 60 * 60 * 1000;
  assert.equal(await rejectRecentDuplicate(env, token, "daily-limit-ip", "next-day-job"), false,
    "the daily quota must reset on the next India calendar day");

  // Concurrent distinct jobs from one IP must all pass despite ETag conflicts.
  database.clear();
  const distinctRace = await Promise.all(
    Array.from({ length: 20 }, (_, i) => rejectRecentDuplicate(env, token, "203.0.113.13", "parallel-job-" + i))
  );
  assert.equal(distinctRace.filter(value => value === false).length, 20,
    "all 20 simultaneous distinct jobs must be accepted without a posting-count cap");

  console.log("PASS: 200 distinct jobs per IP per India calendar day are accepted; the 201st is rejected");
  console.log("PASS: the per-IP daily quota resets on the next India calendar day");
  console.log("PASS: 100 distinct jobs from one IP are accepted by the duplicate guard");
  console.log("PASS: identical rapid repeats, including A-B-A, are blocked for two minutes");
  console.log("PASS: different IPs are isolated by one-way hashes");
  console.log("PASS: expired fingerprints can be reused");
  console.log("PASS: concurrent identical submissions allow only one reservation");
  console.log("PASS: 20 simultaneous distinct jobs from one IP all remain eligible");
} finally {
  globalThis.fetch = originalFetch;
  Date.now = originalNow;
}
