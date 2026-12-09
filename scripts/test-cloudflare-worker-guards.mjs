import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(resolve(root, "cloudflare/worker.js"), "utf8");
assert.match(source, /export default\s*\{/, "Worker default handler must exist");
const workerFactory = new Function(source.replace("export default {", "return {"));
const worker = workerFactory();

const SITE_ORIGIN = "https://anytasker1998-hue.github.io";
const WORKER_URL = "https://worker.example.workers.dev";
const originalFetch = globalThis.fetch;
let outboundFetches = 0;
globalThis.fetch = async () => {
  outboundFetches++;
  throw new Error("Unexpected outbound request in guard test");
};

function makeRequest({ method = "POST", origin = SITE_ORIGIN, payload = {} } = {}) {
  return new Request(WORKER_URL + "/submit-job", {
    method,
    headers: {
      Origin: origin,
      "Content-Type": "application/json"
    },
    body: method === "POST" ? JSON.stringify(payload) : undefined
  });
}

function validPayload(overrides = {}) {
  const future = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  return {
    title: "Test Job",
    org: "Test Organization",
    location: "Bhubaneswar, Odisha",
    qualification: "Graduate",
    details: "Automated guard test only; must not be saved.",
    lastDate: future.toISOString().slice(0, 10),
    formOpenedAt: Date.now() - 5000,
    ...overrides
  };
}

try {
  // Preflight is answered without contacting external services.
  const preflight = await worker.fetch(
    new Request(WORKER_URL + "/submit-job", {
      method: "OPTIONS",
      headers: { Origin: SITE_ORIGIN }
    }),
    {}
  );
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("Access-Control-Allow-Origin"), SITE_ORIGIN);

  // A foreign origin is rejected before any Firebase or Turnstile request.
  const foreignOrigin = await worker.fetch(
    makeRequest({ origin: "https://attacker.example", payload: validPayload() }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(foreignOrigin.status, 403);

  // A filled honeypot is rejected before CAPTCHA verification or database writes.
  const honeypot = await worker.fetch(
    makeRequest({ payload: validPayload({ companyWebsite: "spam.example" }) }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(honeypot.status, 400);

  // Missing Turnstile secret fails closed before any external call.
  const missingSecret = await worker.fetch(
    makeRequest({ payload: validPayload() }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used" }
  );
  assert.equal(missingSecret.status, 503);

  // Missing CAPTCHA token is rejected before Firebase authentication/rate-limit/write.
  const missingToken = await worker.fetch(
    makeRequest({ payload: validPayload() }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(missingToken.status, 403);

  // Invalid future-shaped calendar date and too-fast form submissions are rejected before external calls.
  const invalidDate = await worker.fetch(
    makeRequest({ payload: validPayload({ lastDate: "2027-02-31" }) }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(invalidDate.status, 400);

  const tooFast = await worker.fetch(
    makeRequest({ payload: validPayload({ formOpenedAt: Date.now() - 100 }) }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(tooFast.status, 400);

  assert.equal(outboundFetches, 0, "guard failures must not call external services");
  console.log("PASS: CORS preflight for official site");
  console.log("PASS: foreign origin rejected");
  console.log("PASS: honeypot rejected before external calls");
  console.log("PASS: missing Turnstile secret fails closed");
  console.log("PASS: missing Turnstile token rejected before Firebase");
  console.log("PASS: invalid calendar date rejected");
  console.log("PASS: form submitted too quickly rejected");
  console.log("PASS: no external requests or Firebase writes on rejected requests");
} finally {
  globalThis.fetch = originalFetch;
}
