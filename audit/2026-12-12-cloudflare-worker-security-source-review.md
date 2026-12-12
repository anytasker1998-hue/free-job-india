# Read-only Cloudflare Worker security source review — 12 Dec 2026

## Scope and boundary
Reviewed `cloudflare/worker.js`, the duplicate-guard and rate-limit test scripts, and the two related GitHub Actions workflow definitions on `audit-question-banks-mocktests-2026-12-12`. This is a static source review only. No live Worker request was sent, no secret was read, no Firebase rule was inspected, and no production configuration was changed.

## Positive controls present in source
- Submission endpoint accepts only POST `/submit-job` from the configured GitHub Pages origin.
- Public approved-jobs export is read-only and returns only `approvedJobs`; browser CORS is restricted to the official site origin.
- Request body is streamed with a 30 KB limit; JSON object shape is checked.
- Honeypot, required fields, valid future date, minimum form-fill time, and http/https application URL checks are present.
- Turnstile is verified server-side before the rate-limit reservation and Firebase write; result checks success, action `job_submission`, and expected hostname.
- IP address is hashed before storage; duplicate job fingerprint is hashed; rolling 60-minute limit is three submissions per IP.
- ETag / If-Match writes and retries are used to protect concurrent rate-limit updates.
- Firebase service account and Turnstile values are referenced through Worker environment secrets; no secret values were accessed.

## Test coverage present in repository
- `scripts/test-cloudflare-duplicate-guard.mjs`: same-IP duplicate blocking, two-minute expiry, concurrent duplicate race, and preservation of the three-per-hour limit.
- `scripts/test-cloudflare-rate-limit.mjs`: rolling-hour limit, expiry, IP isolation, legacy migration, and concurrent requests.
- `scripts/test-cloudflare-worker-guards.mjs`: static frontend/Worker integration guards, including syntax and sitemap assertions.
- `.github/workflows/cloudflare-spam-smoke-test.yml`: negative-only live checks for wrong Origin, honeypot, missing form timestamp, and invalid Turnstile token; expected not to create jobs.
- `.github/workflows/worker-security-tests.yml`: runs the Worker guard test script on relevant changes or manual dispatch.

## Remaining checks / cautions
1. Confirm the latest successful Actions runs for the two workflows; this review did not verify run results.
2. Run the negative-only live smoke workflow and confirm it passes without creating pending jobs.
3. Perform one controlled, legitimate submission with user supervision and verify it appears in pendingJobs for admin review; do not submit test spam or expose credentials.
4. Review Firebase Realtime Database rules separately in the Firebase console. Repository code alone cannot establish live rules.
5. Confirm live Worker secret names are configured (not values) and Turnstile widget hostname/action match the source.
6. A rate-limit slot is reserved before the Firebase pending-job write; a subsequent database write failure can consume a slot until expiry. This is conservative anti-abuse behaviour, but should be documented as such.

**Conclusion:** Source contains several meaningful server-side anti-spam controls and corresponding test coverage. This does not prove the deployed Worker or Firebase rules are currently correct; live checks remain outstanding.
