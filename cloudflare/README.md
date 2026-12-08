# Free Job India — Cloudflare Worker

This Worker is a server-side endpoint for public job submissions. It uses the Firebase service-account secret already created in Cloudflare and stores per-IP rate-limit counters in a private Realtime Database path.

## Required Cloudflare setup

Worker name:
`steep-brook-6285free-job-india-spam-protection`

Required secret:
- Name: `FIREBASE_SERVICE_ACCOUNT_JSON`
- Value: the complete Firebase Admin SDK service-account JSON file for project `free-job-india-e8971`.

This version deliberately does **not** require Turnstile or a Workers KV binding, so the mobile-dashboard setup steps for those features can be skipped.

Do not create a `TURNSTILE_SECRET` or `RATE_LIMITS` binding for this version.

## Endpoint

`POST https://steep-brook-6285free-job-india-spam-protection.anytasker1998.workers.dev/submit-job`

The browser must send the following fields as JSON:
- `title`, `org`, `location`, `qualification`, `lastDate` (YYYY-MM-DD), `details`
- optional: `salary`, `category`, `apply` or `applyUrl`, `titleHi`, `orgHi`, `locationHi`, `salaryHi`, `detailsHi`
- `companyWebsite`: honeypot field; must remain empty
- `formOpenedAt`: form-open timestamp in milliseconds

The Worker validates fields and URLs, rejects filled honeypots, and allows at most three accepted submissions per IP in a rolling one-hour window. It stores only a SHA-256 hash of the IP in `submissionRateLimits`, not the raw IP address.

## Safe rollout — do not skip

1. Replace the Worker code with `worker.js` and save/deploy it.
2. Test a valid submission and verify one new record appears in Firebase `pendingJobs`.
3. Test an invalid/missing required field and verify it is rejected.
4. Test the IP limit in a controlled way and verify HTTP 429 after three accepted submissions in one hour.
5. Only after these tests pass, change the website form to POST to this Worker.
6. Only after the website successfully submits through the Worker, remove public unauthenticated write access from Firebase `pendingJobs`. Keep admin access and public read access to `approvedJobs` as currently designed.

Never lock public writes before the Worker and website cutover are confirmed, or public job posting will stop working.

## Important limitations and maintenance

- The IP limit is server-side, but without Turnstile it is not a full bot challenge. It is a meaningful improvement over browser-only limits, not a guarantee against distributed bots or proxy rotation.
- Firebase Realtime Database has no automatic TTL for these rate-limit records. The `submissionRateLimits` path may need periodic cleanup of records whose `updatedAt` is older than a day.
- The service account must have permission to write to the project's Realtime Database. Keep its JSON only in Cloudflare Worker Secrets; never commit it to GitHub or send it in chat.
