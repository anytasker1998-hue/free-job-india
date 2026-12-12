# Batch 4 — Firebase + Cloudflare Security Source Audit

**Date:** 12 December 2026  
**Repository:** `anytasker1998-hue/free-job-india`  
**Audit branch:** `audit-question-banks-mocktests-2026-12-12`  
**Production source inspected:** current main branch, including `cloudflare/worker.js`.

## Scope and safety

Read-only review of Worker request handling, security helper tests and workflow definitions. No Firebase rules, Cloudflare secrets/settings, production code, or deployment were changed. Secret values were not accessed or reproduced.

## Cloudflare Worker source findings

The current Worker source includes:
- Exact allowed site origin for submission requests and restrictive CORS response headers.
- POST-only `/submit-job` handling; unrelated routes/methods are rejected.
- 30,000-byte request limit, JSON-object validation and a server-side honeypot.
- Required title, organization, location, qualification, details and valid future last date checks.
- Minimum form-open time of 3 seconds and a maximum accepted form age of 24 hours.
- Application URL protocol checks limited to HTTP/HTTPS and rejection of embedded username/password.
- Server-side Turnstile verification before rate-limit reservation or Firebase write, including success, action `job_submission`, and expected hostname checks.
- Per-IP rate limiting using a one-way IP hash and an atomic ETag/If-Match update; maximum three accepted attempts per rolling 60-minute window.
- Duplicate payload fingerprint rejection for two minutes; stored IP/fingerprint values are one-way hashes.
- Pending job writes use `status: "pending"`; the Worker does not directly publish a submitted job to approved jobs.
- Approved-job export is a read-only GET path.

## Automated test evidence

The following runs were successful in the available evidence:
- [Worker security guard tests — run 48945200912](https://github.com/anytasker1998-hue/free-job-india/actions/runs/48945200912)
- [Cloudflare Security and Rate Limit Tests — run 48945200864](https://github.com/anytasker1998-hue/free-job-india/actions/runs/48945200864)

The test scripts use source assertions and isolated mocked Firebase/ETag storage. They cover request guard conditions, rolling rate-limit logic, concurrency/ETag retry and duplicate reservations. These tests do **not** prove the currently deployed Worker, live Turnstile configuration, or live Firebase permissions work end to end.

## Remaining risks / limitations

1. **Rate-limit reservation can be consumed by a failed pending write.** The Worker reserves the per-IP slot before POSTing to `pendingJobs`. If the subsequent Firebase write fails, the slot remains reserved until it ages out of the rolling window. This is a usability/reliability concern, not evidence of unauthorized publication.
2. **Live Firebase Rules are not present in the repository snapshot.** The latest user-provided rules evidence was from 9 Dec 2026: approvedJobs public read/admin-only write; pendingJobs admin-only read/write; createdAt indexes and required-field/status validation. That is not a fresh confirmation of the current live Console rules.
3. **No live legitimate submission has been verified in this audit.** A supervised real Post Job submission and confirmation that the record appears only in `pendingJobs` is still required.
4. **No current live negative smoke-test result was confirmed.** Automated mocked tests do not replace checking deployed origin rejection, missing/invalid Turnstile, honeypot, duplicate and rate-limit behaviour.
5. **App Check enforcement/metrics are historical user-reported Console observations**, not re-read from the Firebase Console in this session.

## Evidence required to close Batch 4

- Current Firebase Console → Realtime Database → Rules screenshot (or copied rules text), with any private identifiers/secrets obscured.
- Owner-supervised legitimate Post Job test on the live site, then confirm in Firebase that the new record is in `pendingJobs` with `status: "pending"` and has not appeared in `approvedJobs`.
- Live negative smoke test evidence, where safe and available.

## Status

**Source-level security review: completed. Batch 4 live verification: pending.** Do not change Firebase rules or Cloudflare secrets/settings without explicit owner approval. The known rules state above is historical user-provided evidence only.

No production changes or deployment performed.
