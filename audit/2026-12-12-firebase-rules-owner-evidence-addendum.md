# Firebase Rules — Live configuration review addendum

**Date:** 12 December 2026  
**Evidence:** Rules text pasted by the site owner in this conversation and current main-branch `cloudflare/worker.js`.  
**Audit branch:** `audit-question-banks-mocktests-2026-12-12`.

## Rules review

The supplied rules have the following access boundaries:

- `approvedJobs`: public read; write restricted to the configured administrator UID; `createdAt` indexed.
- `pendingJobs`: read and write restricted to the configured administrator UID; `createdAt` indexed.
- `pendingJobs/$jobId`: required children include title, org, location, qualification, category, lastDate, details, applyUrl, status and createdAt; status is constrained to `pending`; listed fields have type/length validation; `$other` is rejected.
- `submissionRateLimits`: client read and write denied.

No public write permission is present in the supplied rules. No change to Firebase rules is recommended from this text review.

## Worker payload compatibility

The current main-branch Worker writes these fields to `pendingJobs`:
`title`, `org`, `location`, `salary`, `qualification`, `category`, `titleHi`, `orgHi`, `locationHi`, `salaryHi`, `detailsHi`, `apply`, `applyUrl`, `lastDate`, `details`, `status`, `createdAt`.

All required fields are present in the Worker record. Optional fields are represented as cleaned strings, including empty strings, which are accepted by the supplied optional-field validations. The `apply` alias is explicitly allowed by the rules. Worker field limits are no greater than the corresponding rules limits. Worker `details` and `detailsHi` are capped at 10,000 characters while the rules permit up to 12,000.

The Worker additionally validates that `lastDate` is a real calendar date in YYYY-MM-DD format and is not earlier than the current India date; the Firebase rules enforce the date-string format only. The stricter date/future check is therefore enforced at the Worker boundary, not by the database rules themselves.

## Important interpretation

- The administrator UID in the rules is an access-control identifier, not a password or secret. It is not repeated in this report.
- The Worker uses a Google service-account OAuth access token for Realtime Database REST calls. Successful server-side writes depend on that service account retaining the required Firebase database privileges. Client rules set to false for `submissionRateLimits` do not, by themselves, prove that the Worker service account has the correct role.
- Admin approval should publish a record into `approvedJobs` and remove it from `pendingJobs`; the supplied pending-job validation intentionally only accepts `status: "pending"`.
- This is a review of the rules text the owner pasted, not an independent authenticated read-back from Firebase Console. It cannot prove that the pasted text is exactly what is currently deployed.

## Remaining live checks

1. Confirm the pasted rules are saved/published in the live Firebase Console (owner supplied text is current evidence, but no console session was independently accessed).
2. Submit one legitimate test job through the live site with the owner supervising.
3. Verify the new record appears in `pendingJobs` with `status: "pending"`, is not publicly present in `approvedJobs`, and can be approved through the existing admin workflow.
4. If the live submission fails, inspect the Worker response and Firebase service-account permissions before changing rules.
5. Run safe live negative tests only when the owner can supervise; mocked CI tests are not live deployment proof.

## Status

**Rules text review: passed; Worker payload compatibility: passed; live end-to-end security verification: still pending.** No rules, secrets, source code, or deployment were changed.
