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
const { rejectRecentDuplicate, duplicateJobKeys } = new Function("DB_URL", helpers + "\nreturn { rejectRecentDuplicate, duplicateJobKeys };")(DB_URL);

const noticeA = {
  title: "Junior Engineer Recruitment",
  org: "Example Board",
  location: "India",
  details: "Advertisement No. EXB/JE/2026. Total vacancies: 25.",
  applyUrl: "https://example.gov.in/apply"
};
const noticeAUpdated = {
  ...noticeA,
  title: "Junior Engineer Recruitment (Last Date Extended)",
  details: "Advertisement No. EXB/JE/2026. Total vacancies: 25. Last date extended."
};
const noticeB = {
  ...noticeA,
  details: "Advertisement No. EXB/JE/2027. Total vacancies: 25."
};
assert.deepEqual(duplicateJobKeys(noticeAUpdated), duplicateJobKeys(noticeA),
  "A last-date/title update with the same advertisement number must retain the same identity");
assert.notDeepEqual(duplicateJobKeys(noticeB), duplicateJobKeys(noticeA),
  "A different advertisement number must not be blocked just because title, employer and location match");
const noAdA = { title: "Office Assistant", org: "Example Board", location: "India", applyUrl: "https://example.gov.in/careers" };
const noAdB = { ...noAdA, details: "Updated notice" };
assert.deepEqual(duplicateJobKeys(noAdA), duplicateJobKeys(noAdB),
  "Without an advertisement number, an exact title/employer/location/application destination match must be treated as duplicate");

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
  assert.equal(await rejectRecentDuplicate(env, token, "ip-a", "job-a"), false);
  assert.equal(await rejectRecentDuplicate(env, token, "ip-a", "job-a"), true, "same IP and fingerprint must be blocked");
  assert.equal(await rejectRecentDuplicate(env, token, "ip-a", "job-b"), false, "different job must pass");
  assert.equal(await rejectRecentDuplicate(env, token, "ip-a", "job-a"), true,
    "A then B then A must still block the repeated A fingerprint");
  assert.equal(await rejectRecentDuplicate(env, token, "ip-b", "job-a"), false, "another IP must not be blocked by this visitor fingerprint");
  now += 2 * 60 * 1000 + 1;
  assert.equal(await rejectRecentDuplicate(env, token, "ip-a", "job-a"), false, "fingerprint must be reusable after two minutes");

  db.clear();
  now += 1;
  for (let i = 0; i < 200; i++) {
    assert.equal(await rejectRecentDuplicate(env, token, "daily-limit-ip", "daily-job-" + i), false);
  }
  assert.equal(await rejectRecentDuplicate(env, token, "daily-limit-ip", "daily-job-200"), "limit",
    "the 201st distinct submission from one IP on the same India day must be rejected");
  now += 24 * 60 * 60 * 1000;
  assert.equal(await rejectRecentDuplicate(env, token, "daily-limit-ip", "next-day-job"), false,
    "daily quota must reset on the next India calendar day");

  db.clear();
  now += 1;
  const race = await Promise.all(Array.from({ length: 5 }, () => rejectRecentDuplicate(env, token, "same-ip", "same-job")));
  assert.equal(race.filter(value => value === false).length, 1, "only one simultaneous identical request may reserve the fingerprint");
  assert.equal(race.filter(value => value === true).length, 4);

  db.clear();
  now += 1;
  const distinctRace = await Promise.all(
    Array.from({ length: 20 }, (_, i) => rejectRecentDuplicate(env, token, "same-ip", "parallel-job-" + i))
  );
  assert.equal(distinctRace.filter(value => value === false).length, 20,
    "all 20 simultaneous distinct jobs must be accepted despite ETag conflicts");

  db.clear();
  now += 1;
  for (let i = 0; i < 100; i++) {
    assert.equal(await rejectRecentDuplicate(env, token, "rate-ip", "unique-job-" + i), false,
      "distinct submissions must remain allowed without a count quota");
  }

  console.log("PASS: 200 distinct submissions per IP per India calendar day; 201st rejected");
  console.log("PASS: daily quota resets on the next India calendar day");
  console.log("PASS: identical submissions from the same IP blocked for two minutes");
  console.log("PASS: different jobs and different visitors remain allowed");
  console.log("PASS: A-B-A repeated submissions are detected within the two-minute window");
  console.log("PASS: expired fingerprints can be reused");
  console.log("PASS: concurrent identical requests allow only one reservation");
  console.log("PASS: 20 simultaneous distinct jobs from one IP all remain eligible");
  console.log("PASS: 100 distinct jobs from one IP remain eligible without a posting-count quota");
} finally {
  globalThis.fetch = realFetch;
  Date.now = realNow;
}
