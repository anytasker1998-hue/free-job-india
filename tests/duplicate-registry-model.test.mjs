import test from "node:test";
import assert from "node:assert/strict";

// Isolated reference model for the proposed registry lifecycle.
// This is NOT imported by or wired into the production Cloudflare Worker.
class FingerprintRegistry {
  #records = new Map();
  #nextToken = 0;

  claim(fingerprint, now, ttlMs = 5 * 60_000) {
    const current = this.#records.get(fingerprint);
    if (current && current.expiresAt > now && ["reserved", "pending", "approved"].includes(current.state)) {
      return { ok: false, reason: "duplicate" };
    }
    const token = `reservation-${++this.#nextToken}`;
    this.#records.set(fingerprint, { state: "reserved", token, expiresAt: now + ttlMs });
    return { ok: true, token };
  }

  markPending(fingerprint, token, jobId) {
    const current = this.#records.get(fingerprint);
    if (!current || current.state !== "reserved" || current.token !== token) return false;
    this.#records.set(fingerprint, { state: "pending", jobId, token, expiresAt: Infinity });
    return true;
  }

  rollback(fingerprint, token) {
    const current = this.#records.get(fingerprint);
    if (!current || current.state !== "reserved" || current.token !== token) return false;
    this.#records.delete(fingerprint);
    return true;
  }

  get(fingerprint) {
    return this.#records.get(fingerprint) ?? null;
  }
}

test("first claim succeeds and a second claim is blocked", () => {
  const registry = new FingerprintRegistry();
  assert.equal(registry.claim("fp-a", 1000).ok, true);
  assert.deepEqual(registry.claim("fp-a", 1001), { ok: false, reason: "duplicate" });
});

test("different visitor/IP still shares the same global fingerprint", () => {
  const registry = new FingerprintRegistry();
  const first = registry.claim("same-job", 1000);
  const second = registry.claim("same-job", 1001);
  assert.equal(first.ok, true);
  assert.equal(second.ok, false);
});

test("successful pending write finalizes the matching reservation", () => {
  const registry = new FingerprintRegistry();
  const claim = registry.claim("fp-a", 1000);
  assert.equal(registry.markPending("fp-a", claim.token, "job-1"), true);
  assert.equal(registry.get("fp-a").state, "pending");
  assert.equal(registry.claim("fp-a", 2000).ok, false);
});

test("failed pending write can release its own reservation so retry succeeds", () => {
  const registry = new FingerprintRegistry();
  const claim = registry.claim("fp-a", 1000);
  assert.equal(registry.rollback("fp-a", claim.token), true);
  assert.equal(registry.claim("fp-a", 1001).ok, true);
});

test("late rollback from an old request cannot erase a newer reservation", () => {
  const registry = new FingerprintRegistry();
  const old = registry.claim("fp-a", 1000, 10);
  const newer = registry.claim("fp-a", 1011, 1000);
  assert.equal(old.ok, true);
  assert.equal(newer.ok, true);
  assert.equal(registry.rollback("fp-a", old.token), false);
  assert.equal(registry.get("fp-a").token, newer.token);
});

test("expired reservation can be replaced", () => {
  const registry = new FingerprintRegistry();
  const first = registry.claim("fp-a", 1000, 10);
  const second = registry.claim("fp-a", 1010, 10);
  assert.equal(first.ok, true);
  assert.equal(second.ok, true);
  assert.notEqual(first.token, second.token);
});

test("two simultaneous claims produce exactly one winner in this atomic model", async () => {
  const registry = new FingerprintRegistry();
  const results = await Promise.all([
    Promise.resolve().then(() => registry.claim("fp-a", 1000)),
    Promise.resolve().then(() => registry.claim("fp-a", 1000))
  ]);
  assert.equal(results.filter(result => result.ok).length, 1);
});

test("a pending fingerprint is not released by a failed-reservation rollback", () => {
  const registry = new FingerprintRegistry();
  const claim = registry.claim("fp-a", 1000);
  assert.equal(registry.markPending("fp-a", claim.token, "job-1"), true);
  assert.equal(registry.rollback("fp-a", claim.token), false);
  assert.equal(registry.get("fp-a").state, "pending");
});
