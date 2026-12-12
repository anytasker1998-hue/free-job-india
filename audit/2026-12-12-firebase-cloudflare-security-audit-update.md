# Firebase + Cloudflare security audit update — 12 Dec 2026

## Scope
Read-only review of `cloudflare/worker.js`, frontend App Check and Turnstile integration in `index.html`, Worker guard/rate-limit test scripts, and available GitHub Actions history. No secrets were read or printed. No Firebase rules, Cloudflare settings, production code, or deployments were changed.

## Cloudflare Worker source review
Confirmed in the current audit-branch source:
- Job submission is restricted to the exact GitHub Pages site origin and POST `/submit-job`; other origins are rejected.
- CORS response allows the configured site origin only.
- Request payload is size-limited and must be valid JSON/object data.
- Honeypot, required fields, future closing date, minimum form-fill time, and application URL validation are present.
- Server-side Turnstile verification is performed before rate-limit reservation or Firebase write. It checks success, action `job_submission`, and the expected GitHub Pages hostname.
- IP rate limits use hashed identifiers and a rolling 60-minute window, with a three-submission cap.
- Duplicate fingerprint protection blocks same-IP identical submissions for two minutes.
- Firebase writes use the Worker service credential held in environment secrets; secret values were not accessed.
- Approved-job export is read-only; submission writes go to pending jobs.

## Frontend integration review
- Frontend obtains a Firebase App Check token before Worker GET requests for approved jobs.
- Post Job form requires a Turnstile token and passes it to the Worker.
- Frontend resets the Turnstile widget after submission.
- This source review does not verify Firebase Console enforcement state, live token validity, or real user submission success.

## Automated test evidence
Latest available successful main-branch runs found:
- Worker security guard tests: [run 48945200912](https://github.com/anytasker1998-hue/free-job-india/actions/runs/48945200912) — completed/success.
- Cloudflare Security and Rate Limit Tests: [run 48945200864](https://github.com/anytasker1998-hue/free-job-india/actions/runs/48945200864) — completed/success.
These runs cover static integration guards and mocked helper tests. They are not proof of a live production submission or Firebase rule enforcement.

## Findings / residual risks
1. Firebase Realtime Database rules are not stored in this repository tree. The last available rules are the user's 9 Dec pasted configuration: approvedJobs public read/admin-only write; pendingJobs admin-only read/write; required-field validation and createdAt indexes. This is historical user-provided evidence, not a current live-console read. A current Firebase Console rules screenshot or exported rules file is required to finish this part.
2. The live Cloudflare negative-only smoke workflow's latest run could not be verified from the available Actions listing. Do not treat it as passed.
3. A real legitimate Post Job submission has not been executed as part of this audit; that must be supervised by the owner to ensure it creates only one pending record.
4. Rate-limit reservation happens before the Firebase pending-job write. If the later Firebase write fails, a rate-limit slot may remain consumed until it ages out.
5. CORS is not authentication. Firebase rules and App Check remain essential independent controls.

## Next verification required
- Owner: share current Firebase RTDB Rules screen (Rules tab) or export the exact current rules JSON. Do not change rules during this audit.
- Owner: when ready, perform one supervised legitimate Post Job test and verify exactly one pending record appears, then verify invalid Turnstile/wrong-origin requests are rejected without creating records.
- After current rules evidence is reviewed, mark Batch 4 complete only when live smoke and supervised submission evidence are available.

**Status:** Cloudflare Worker source review and available automated test evidence reviewed. Firebase live rules and live end-to-end smoke remain unverified. No production changes made.
