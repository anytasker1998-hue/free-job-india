import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(resolve(root, "cloudflare/worker.js"), "utf8");
const start = source.indexOf("async function sha256(value) {");
const end = source.indexOf("\nexport default", start);
assert.ok(start >= 0 && end > start, "hash and duplicate-guard helpers must exist");
const helpers = source.slice(start, end);
const DB_URL = "https://unit-test.firebaseio.com";
const { reserveDuplicateSubmission } = new Function("DB_URL", helpers + "\nreturn { reserveDuplicateSubmission };")(DB_URL);

const db = new Map();
let etagNumber = 0;
let now = 1_800_000_000_000;
const realFetch = globalThis.fetch;
const realNow = Date.now;
globalThis.fetch = async (url, options = {}) => {
  const key = String(url);
  const current = db.get(key);
  if (options.method === "PUT") {
    if ((options.headers?.["If-Match"] || "null_etag") !== (current?.etag || "null_etag")) {
      return new Response("", { status: 412 });
    }
    db.set(key, { value: JSON.parse(options.body), etag: "v" + (++etagNumber) });
    return new Response("", { status: 200 });
  }
  const snapshot = current ? { ...current } : { value: null, etag: "null_etag" };
  await new Promise(resolve => setTimeout(resolve, 5));
  return new Response(JSON.stringify(snapshot.value), { status: 200, headers: { ETag: snapshot.etag } });
};
Date.now = () => now;

try {
  const env = {};
  const token = "unit-test";
  assert.equal(await reserveDuplicateSubmission(env, token, "job-a"), true);
  assert.equal(await reserveDuplicateSubmission(env, token, "job-a"), false, "same fingerprint must be blocked");
  assert.equal(await reserveDuplicateSubmission(env, token, "job-b"), true, "different job must pass");
  now += 2 * 60 * 1000 + 1;
  assert.equal(await reserveDuplicateSubmission(env, token, "job-a"), true, "fingerprint must be reusable after two minutes");

  db.clear();
  now += 1;
  const race = await Promise.all(Array.from({ length: 5 }, () => reserveDuplicateSubmission(env, token, "same-job")));
  assert.equal(race.filter(Boolean).length, 1, "only one simultaneous identical request may reserve the fingerprint");
  assert.equal(race.filter(value => value === false).length, 4);
  console.log("PASS: identical submissions blocked for two minutes");
  console.log("PASS: different job fingerprints remain allowed");
  console.log("PASS: expired fingerprints can be reused");
  console.log("PASS: concurrent identical requests allow only one reservation");
} finally {
  globalThis.fetch = realFetch;
  Date.now = realNow;
}
