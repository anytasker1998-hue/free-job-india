# Cloudflare security test coverage review — 12 Dec 2026

## What was inspected
Reviewed the test scripts and workflow definitions on the audit branch:
- `scripts/test-cloudflare-duplicate-guard.mjs`
- `scripts/test-cloudflare-rate-limit.mjs`
- `scripts/test-cloudflare-worker-guards.mjs`
- `.github/workflows/worker-security-tests.yml`
- `.github/workflows/cloudflare-spam-smoke-test.yml`

## Test coverage present
### Duplicate and rate-limit helper tests
- Same IP + same fingerprint is blocked for two minutes.
- Same visitor can submit a different job; another IP is not blocked by the visitor's fingerprint.
- Fingerprint can be reused after the two-minute window.
- Concurrent identical submissions allow one reservation only.
- Three submissions per IP in a rolling hour are allowed; the fourth is rejected.
- Oldest timestamp expires independently.
- IP buckets are isolated by hashed IP.
- Legacy fixed-window records are migrated conservatively.
- Concurrent reservations cannot exceed the three-per-hour cap.

### Static Worker/frontend guard tests
- JavaScript parse checks.
- Lazy question-bank loading and resource-to-exam routing.
- Sitemap child paths, job-page canonical URLs, and exclusion of noindex pages.
- SEO generator rejects credential-bearing or hostless application URLs.
- These checks are source assertions, not browser tests or live Cloudflare requests.

### Negative-only live smoke workflow
The workflow is configured for daily scheduled checks and includes:
- Wrong Origin → expected HTTP 403.
- Honeypot filled → expected HTTP 400.
- Missing form timestamp → expected HTTP 400.
- Invalid Turnstile token → expected HTTP 403.
It does not send a valid submission and is designed not to create a job record. No latest run for this specific workflow was confirmed in the Actions evidence available for this review.

## Test quality caveats
- The duplicate and rate-limit tests extract Worker helper functions and replace fetch/Date.now with an in-memory mock. They validate helper logic, not Firebase's real ETag behaviour or deployed Worker secrets/configuration.
- The static guard workflow does not validate a live browser form submission.
- The smoke workflow validates negative responses only; it does not prove a legitimate user can submit successfully.
- The workflow's asynchronous sequence is awaited indirectly through pending network promises; explicit awaiting the IIFE would make completion/error handling clearer, but this is a maintenance suggestion, not a demonstrated production failure.

## Status
Coverage review complete. Existing test definitions are useful and the latest confirmed main-branch Worker guard and rate-limit Actions runs were successful (run IDs 48945200912 and 48945200864). No test was executed manually in this audit pass; no live Worker call, Firebase read/write, secret access, production edit, or deployment was performed.

## Remaining owner evidence
- Current Firebase RTDB Rules tab/export is needed because no rules file is present in the repository tree.
- Owner-supervised legitimate Post Job submission and pendingJobs verification are still needed.
