# Duplicate Protection & Failed-Save Recovery — Safe Test Plan

Status: proposal only. This branch does not change the production Worker, Firebase rules, database records, or deployed website.

## Current behavior verified by read-only review

- The Worker verifies Turnstile before attempting a Firebase write.
- It applies a rolling per-IP submission limit.
- Duplicate fingerprints currently live inside the per-IP rate-limit record, so the same job submitted from another IP can bypass that duplicate check.
- The Worker reserves the rate-limit/fingerprint slot before writing `pendingJobs`. If the Firebase write fails, the reservation can remain and temporarily block a legitimate retry.
- The current fingerprint includes title, organization, location, application URL, and details. Small edits to details can therefore change the fingerprint.

## Proposed durable duplicate lifecycle

Use a separate `jobFingerprints` registry, written only by the Worker service account. Keep ordinary client access denied by the existing default-deny database rules.

Fingerprint input:
- Normalize and case-fold the job title.
- Normalize and case-fold the organization.
- Normalize the canonical application URL (remove harmless tracking parameters; preserve meaningful path/query data).
- Include location only if the product owner confirms that same-title roles at different locations should be treated as separate jobs.
- Do not include long description/details: cosmetic edits should not defeat duplicate detection.

Registry states:
- `reserved`: short-lived claim with an unguessable reservation token and expiry.
- `pending`: pendingJobs record was successfully created; retain the fingerprint while the job is pending.
- `approved`: approved job owns the fingerprint.
- `released`: reservation expired or a failed write was safely rolled back.

Important lifecycle decisions still requiring product confirmation:
- Whether rejected jobs release the fingerprint immediately or retain a short cooldown.
- Whether expired/archived jobs retain the fingerprint, and for how long.
- How to handle jobs with no valid application URL.
- Whether different locations should permit otherwise-identical jobs.

## Required write sequence

1. Validate request fields, origin, Turnstile action/hostname, and per-IP limit.
2. Compute a stable fingerprint.
3. Atomically claim the fingerprint as `reserved`; if an active `pending` or `approved` record exists, return a clear duplicate response.
4. Create the `pendingJobs` record.
5. Change the registry entry from `reserved` to `pending`, but only if its reservation token still matches.
6. If step 4 fails, release only the matching reservation token. Never release another request's claim.
7. If the registry finalization fails after the pending job was created, return a recoverable/ambiguous result and reconcile by checking the pending record before allowing a retry. Do not blindly release the fingerprint.

Concurrency must use Firebase ETags/If-Match or a transaction-capable atomic operation. A read-then-write without a concurrency guard is not sufficient.

## Test matrix (use an isolated Firebase test project/database)

| Test | Expected result |
|---|---|
| First valid submission | One pending job; fingerprint becomes pending |
| Same job, same IP, within duplicate window | Duplicate response; no second job |
| Same job, different IP | Duplicate response; no second job |
| Same job, harmless detail edits | Duplicate response |
| Same title/org, different canonical apply URL | Follow the agreed product policy; do not silently block |
| Two simultaneous identical requests | Exactly one reservation and one pending job |
| Firebase pendingJobs write fails | Reservation released only by its owner; retry succeeds |
| Request loses response after successful write | Reconciliation detects existing pending job; retry does not create another |
| Reservation expires before job write | Expired claim can be safely replaced |
| Old request attempts rollback after a newer claim | Newer claim remains untouched |
| Missing/invalid Turnstile | Rejected before registry or pendingJobs writes |
| Rate limit exceeded | Rejected without creating a pending job |

## Release gates

- Implement against an isolated test database only.
- Add structured logs with request correlation ID and outcome; never log secrets, raw IPs, Turnstile tokens, or full job details.
- Run automated unit/concurrency/failure-injection tests.
- Run an end-to-end test using a real human Turnstile challenge in the test environment.
- Verify pending job, duplicate retry, admin approval, and rejection/archive lifecycle.
- Review the diff and obtain explicit approval before any production Worker deployment or Firebase rule/data change.

## Scope boundary

This document is a design and test checklist, not an implementation or deployment. No production configuration or data was changed.
