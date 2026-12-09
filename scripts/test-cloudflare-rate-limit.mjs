import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const workerSource = readFileSync(resolve(root, "cloudflare/worker.js"), "utf8");
const helperStart = workerSource.indexOf("async function sha256(value) {");
const helperEnd = workerSource.indexOf("\nasync function googleAccessToken", helperStart);
assert.ok(helperStart >= 0 && helperEnd > helperStart, "rate-limit helpers must exist in worker.js");

const helperSource = workerSource.slice(helperStart, helperEnd);
const DB_URL = "https://unit-test.firebaseio.com";
const createFunctions = new Function("DB_URL", helperSource + "\nreturn { sha256, reserveIpSlot };");
const { sha256, reserveIpSlot } = createFunctions(DB_URL);

const database = new Map();
let etagCounter = 0;
let fakeNow = 1_800_000_000_000;
const originalFetch = globalThis.fetch;
const originalNow = Date.now;

function currentEtag(record) {
  return record ? record.etag : "null_etag";
}

globalThis.fetch = async (url, options = {}) => {
  const current = database.get(String(url));
  if (options.method === "PUT") {
    const expected = options.headers?.["If-Match"];
    if (expected !== currentEtag(current)) {
      return new Response("", { status: 412 });
    }
    const value = JSON.parse(options.body);
    database.set(String(url), { value, etag: "v" + (++etagCounter) });
    return new Response("", { status: 200 });
  }

  // Snapshot before the delay so concurrent requests can race on the same ETag.
  const snapshot = current ? { ...current } : { value: null, etag: "null_etag" };
  await new Promise(resolve => setTimeout(resolve, 5));
  return new Response(JSON.stringify(snapshot.value), {
    status: 200,
    headers: { ETag: snapshot.etag }
  });
};
Date.now = () => fakeNow;

try {
  const env = {};
  const token = "unit-test-token";
  const ip = "203.0.113.10";

  // Three submissions in the same rolling hour are allowed; the fourth is blocked.
  assert.equal(await reserveIpSlot(env, token, ip), true);
  fakeNow += 10 * 60 * 1000;
  assert.equal(await reserveIpSlot(env, token, ip), true);
  fakeNow += 10 * 60 * 1000;
  assert.equal(await reserveIpSlot(env, token, ip), true);
  assert.equal(await reserveIpSlot(env, token, ip), false);

  const key = await sha256(ip);
  const stored = database.get(DB_URL + "/submissionRateLimits/" + key + ".json").value;
  assert.equal(stored.count, 3);
  assert.equal(stored.timestamps.length, 3);

  // The oldest timestamp expires after 60 minutes, while newer timestamps remain.
  fakeNow += 40 * 60 * 1000 + 1;
  assert.equal(await reserveIpSlot(env, token, ip), true);
  const afterExpiry = database.get(DB_URL + "/submissionRateLimits/" + key + ".json").value;
  assert.equal(afterExpiry.count, 3);
  assert.equal(afterExpiry.timestamps.length, 3);

  // Different IPs use different hashed rate-limit records.
  assert.equal(await reserveIpSlot(env, token, "203.0.113.11"), true);

  // Legacy fixed-window records migrate conservatively and remain rate-limited.
  const legacyIp = "203.0.113.12";
  const legacyKey = await sha256(legacyIp);
  database.set(DB_URL + "/submissionRateLimits/" + legacyKey + ".json", {
    value: { count: 2, windowStart: fakeNow - 5 * 60 * 1000, updatedAt: fakeNow },
    etag: "legacy-v1"
  });
  assert.equal(await reserveIpSlot(env, token, legacyIp), true);
  assert.equal(await reserveIpSlot(env, token, legacyIp), false);

  // Simultaneous submissions cannot exceed three accepted slots (ETag retry).
  database.clear();
  const concurrentIp = "203.0.113.13";
  const results = await Promise.all(
    Array.from({ length: 4 }, () => reserveIpSlot(env, token, concurrentIp))
  );
  assert.equal(results.filter(Boolean).length, 3);
  assert.equal(results.filter(value => value === false).length, 1);
  const concurrentKey = await sha256(concurrentIp);
  const concurrentStored = database.get(DB_URL + "/submissionRateLimits/" + concurrentKey + ".json").value;
  assert.equal(concurrentStored.count, 3);
  assert.equal(concurrentStored.timestamps.length, 3);

  console.log("PASS: three-per-IP rolling-hour limit");
  console.log("PASS: fourth submission blocked");
  console.log("PASS: oldest timestamp expires independently");
  console.log("PASS: IPs are isolated by hash");
  console.log("PASS: legacy rate-limit records migrate safely");
  console.log("PASS: concurrent requests remain capped at three");
} finally {
  globalThis.fetch = originalFetch;
  Date.now = originalNow;
}
