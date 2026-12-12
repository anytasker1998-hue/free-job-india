# Live Security Verification — Workflow Evidence
Date: 12 December 2026
Branch: audit-question-banks-mocktests-2026-12-12
Scope: Read-only inspection of the production Worker source and GitHub Actions workflow history.

## What the automated smoke test is designed to check
The repository workflow `.github/workflows/cloudflare-spam-smoke-test.yml` performs four negative-only requests to the deployed Worker:
1. Wrong Origin must return HTTP 403.
2. Filled honeypot must return HTTP 400.
3. Missing form-open timestamp must return HTTP 400.
4. Invalid Turnstile token must return HTTP 403.

The test payloads are intentionally invalid and should not create pending job records.

## Latest available workflow evidence
GitHub Actions history returned one run for this workflow:
- Run ID: 48943304729
- Event: push
- Created: 2026-12-12T06:45:53Z
- Conclusion: success

This is evidence that the negative-only smoke workflow passed at that time. It is not a new live test executed in this audit session. The workflow file also defines a daily schedule, but no newer scheduled run appeared in the latest 100-run list checked.

## Current live deployment evidence
Cloudflare's read-only Worker architecture inspection confirms a 100%-weighted deployment created 2026-12-11T07:38:51Z, with workers.dev enabled. This verifies deployment presence, not successful form submission.

## Not tested in this audit
- No valid Turnstile token was submitted.
- No real pending job was created.
- No Firebase record was written or changed.
- No rate-limit quota was consumed.
- No secrets were read or changed.
- No workflow was manually dispatched.

## Result
- Existing negative-only security smoke test: PASS (latest historical run).
- Current Worker deployment presence: PASS.
- Fresh live end-to-end security test: NOT RUN.
- Valid submission to pendingJobs and approval-to-live: previously user-confirmed, not independently re-tested here.

No production code, data, rules, Worker settings, secrets, or deployment was changed.
