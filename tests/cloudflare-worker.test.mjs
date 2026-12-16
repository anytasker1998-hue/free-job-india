import test, { beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import worker from "../cloudflare/worker.js";

const SITE = "https://anytasker1998-hue.github.io";
const DB = "https://free-job-india-e8971-default-rtdb.firebaseio.com";
const { privateKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  privateKeyEncoding: { type: "pkcs8", format: "pem" },
  publicKeyEncoding: { type: "spki", format: "pem" }
});

let originalFetch;
let rateRecords;
let pendingWrites;
let failNextPendingWrite;

function makeEnv() {
  return {
    FIREBASE_SERVICE_ACCOUNT_JSON: JSON.stringify({
      client_email: "worker-test@example.invalid",
      private_key: privateKey
    }),
    TURNSTILE_SECRET: "unit-test-secret"
  };
}

function makeRequest(ip, changes = {}) {
  const payload = {
    title: "Assistant Engineer",
    org: "Example Public Board",
    location: "Bhubaneswar",
    qualification: "Graduate",
    details: "Recruitment notification for testing only.",
    lastDate: "2099-12-31",
    applyUrl: "https://example.invalid/apply",
    formOpenedAt: Date.now() - 5000,
    turnstileToken: "test-turnstile-token",
    ...changes
  };
  return new Request("https://worker.test/submit-job", {
    method: "POST",
    headers: {
      Origin: SITE,
      "Content-Type": "application/json",
      "CF-Connecting-IP": ip
    },
    body: JSON.stringify(payload)
  });
}

beforeEach(() => {
  originalFetch = globalThis.fetch;
  rateRecords = new Map();
  pendingWrites = [];
  failNextPendingWrite = false;

  globalThis.fetch = async (input, init = {}) => {
    const url = String(input);

    if (url === "https://oauth2.googleapis.com/token") {
      return Response.json({ access_token: "unit-test-access-token", expires_in: 3600 });
    }

    if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
      return Response.json({
        success: true,
        action: "job_submission",
        hostname: "anytasker1998-hue.github.io"
      });
    }

    if (url.startsWith(DB + "/submissionRateLimits/")) {
      const key = url.slice((DB + "/submissionRateLimits/").length).replace(/\.json$/, "");
      if ((init.method || "GET") === "GET") {
        return new Response(JSON.stringify(rateRecords.get(key) ?? null), {
          status: 200,
          headers: { ETag: rateRecords.has(key) ? '"v1"' : '"v0"' }
        });
      }
      if (init.method === "PUT") {
        rateRecords.set(key, JSON.parse(init.body));
        return new Response(null, { status: 200 });
      }
    }

    if (url === DB + "/pendingJobs.json" && init.method === "POST") {
      pendingWrites.push(JSON.parse(init.body));
      if (failNextPendingWrite) {
        failNextPendingWrite = false;
        return new Response("simulated Firebase write failure", { status: 500 });
      }
      return Response.json({ name: "test-pending-" + pendingWrites.length });
    }

    throw new Error("Unexpected test fetch: " + url);
  };
});

afterEach(() => {
  globalThis.fetch = originalFetch;
});

test("characterization: same job from two IP addresses currently creates two pending records", async () => {
  const env = makeEnv();
  const first = await worker.fetch(makeRequest("192.0.2.10"), env);
  const second = await worker.fetch(makeRequest("198.51.100.20"), env);

  assert.equal(first.status, 201);
  assert.equal(second.status, 201);
  assert.equal(pendingWrites.length, 2);
});

test("regression proof: failed pending save leaves the fingerprint reservation and blocks retry", async () => {
  const env = makeEnv();
  failNextPendingWrite = true;

  const first = await worker.fetch(makeRequest("192.0.2.30"), env);
  const retry = await worker.fetch(makeRequest("192.0.2.30"), env);

  assert.equal(first.status, 502);
  assert.equal(retry.status, 409);
  assert.equal(pendingWrites.length, 1);
});

test("control: invalid Turnstile verification is rejected before Firebase rate-limit writes", async () => {
  const env = makeEnv();
  const savedFetch = globalThis.fetch;
  globalThis.fetch = async (input, init = {}) => {
    if (String(input) === "https://oauth2.googleapis.com/token") {
      return Response.json({ access_token: "unit-test-access-token", expires_in: 3600 });
    }
    if (String(input) === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
      return Response.json({ success: false, action: "job_submission", hostname: "anytasker1998-hue.github.io" });
    }
    throw new Error("Firebase should not be reached for invalid Turnstile");
  };

  const response = await worker.fetch(makeRequest("192.0.2.40"), env);
  assert.equal(response.status, 403);
  assert.equal(rateRecords.size, 0);
  assert.equal(pendingWrites.length, 0);
  globalThis.fetch = savedFetch;
});
