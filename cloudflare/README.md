# Free Job India — Cloudflare Worker

This Worker is the server-side gateway for public job submissions. It verifies Cloudflare Turnstile, validates submitted job fields, blocks identical repeat submissions for two minutes, and writes accepted submissions to Firebase Realtime Database `pendingJobs`. It does not publish jobs to `approvedJobs`.

## Worker and secrets

Worker name: `steep-brook-6285free-job-india-spam-protection`

Required Cloudflare Worker secrets:
- `FIREBASE_SERVICE_ACCOUNT_JSON`: Firebase Admin SDK service-account JSON for project `free-job-india-e8971`.
- `TURNSTILE_SECRET`: the secret for the existing Cloudflare Turnstile widget.
- `GITHUB_ACTIONS_TOKEN`: a GitHub fine-grained personal access token restricted to this repository with **Actions: Read and write** permission. It is used only by the authenticated admin trigger to dispatch the SEO workflow; never put it in the website or GitHub source.

Keep both values only in Cloudflare Worker Secrets. Never commit them to GitHub or send them in chat. Do not create a Workers KV binding; hashed duplicate-fingerprint records are stored in the private Firebase `submissionRateLimits` path.

The website uses the public Turnstile site key in its frontend. The Worker independently verifies the submitted token with Cloudflare Siteverify and requires action `job_submission` and one of these approved hostnames: `freejobindia.online`, `www.freejobindia.online`, or `anytasker1998-hue.github.io`. The Worker CORS allowlist also permits both custom-domain origins. Keep the Cloudflare Turnstile widget Hostname Management list aligned with these hostnames. A green browser challenge alone is not proof that the Worker accepted the submission.

## Endpoints

Public approved-job read:
`GET https://steep-brook-6285free-job-india-spam-protection.anytasker1998.workers.dev/approved-jobs`

Job submission:
`POST https://steep-brook-6285free-job-india-spam-protection.anytasker1998.workers.dev/submit-job`

Authenticated admin SEO refresh trigger:
`POST https://steep-brook-6285free-job-india-spam-protection.anytasker1998.workers.dev/trigger-seo`

The trigger verifies the Firebase ID token with Firebase Authentication and checks the configured admin UID before calling GitHub Actions. It returns HTTP 202 only when GitHub accepts the workflow dispatch. If the GitHub token secret is missing or invalid, the already-published job remains live and the five-minute scheduled generator remains the fallback.

The browser sends JSON fields:
- Required: `title`, `org`, `location`, `lastDate` (YYYY-MM-DD or `TBA` when the recruiting authority has not announced it), `details`, `formOpenedAt`, `turnstileToken`. For `TBA`, send `lastDateStatus: "awaited"`; never invent a date.
- Optional: `qualification` (leave blank when the official notice does not state it), `salary`, `category`, `apply` or `applyUrl`, `titleHi`, `orgHi`, `locationHi`, `salaryHi`, `detailsHi`.
- Honeypot: `companyWebsite` (or `website`); it must remain empty.

The Worker rejects invalid fields, unsafe apply URLs, filled honeypots, missing/failed Turnstile tokens, incorrect Turnstile action/hostname, malformed JSON, and forms opened less than three seconds or more than 24 hours earlier. It enforces a 30 KB request-body cap against the actual streamed bytes (even when `Content-Length` is absent), not only the optional header. Each IP address may submit up to 200 distinct valid jobs per India calendar day; the 201st is rejected until the next India calendar day. An identical job is checked globally against both `pendingJobs` and `approvedJobs`, regardless of visitor IP. A Firebase ETag reservation prevents simultaneous requests from racing through the check; the temporary reservation is conditionally released after the submission attempt. The existing same-IP two-minute repeat guard remains as an additional abuse-control layer. The Worker stores one-way hashes of the IP and job fingerprint, not the raw IP address or full job text in this guard record.

Accepted submissions are written with `status: "pending"` to `pendingJobs`. Only the admin approval flow should move a job into public `approvedJobs`.

## Automated tests

The GitHub Actions workflow `.github/workflows/test-cloudflare-rate-limit.yml` runs:
- `scripts/test-job-post-form-syntax.mjs`: parses the inline JavaScript blocks in the website, including the Job Post submit handler.
- `scripts/test-cloudflare-rate-limit.mjs`: confirms the 200-per-IP-per-India-day cap, next-day reset, 100 distinct job fingerprints remain eligible below the cap, and identical rapid repeats are blocked using an isolated mock database. It also tests 20 simultaneous distinct submissions from one IP.
- `scripts/test-cloudflare-duplicate-guard.mjs`: checks duplicate detection, expiry, IP isolation, and concurrent identical and distinct submissions.

The separate Worker security-guard workflow checks origin restrictions, honeypots, missing secrets/tokens, invalid dates, request size and other rejected-request paths. These are regression/unit tests. They do not prove that the live Turnstile service, deployed Worker secrets and Firebase database work together end-to-end.

## Safe live verification checklist

1. Confirm both required secrets exist in Worker Settings without exposing their values.
2. Submit a clearly labelled test job through the live website and verify the Worker returns HTTP 201 and exactly one corresponding record appears in Firebase `pendingJobs`.
3. Verify that the same test job does not appear in public Live Jobs before admin approval.
4. Verify a request with a missing required field or missing Turnstile token is rejected and creates no Firebase job record.
5. In a controlled test environment, verify several distinct jobs from the same IP are accepted for review without a posting-count quota, while an identical rapid repeat is rejected.
6. Approve the test record through the admin workflow only if you intentionally want it published; otherwise delete the test record from the admin interface.

Do not re-enable unauthenticated client writes to `pendingJobs`. The intended access model is admin-only client read/write for `pendingJobs`, public read and admin-only write for `approvedJobs`, and no client access to `submissionRateLimits`. The Worker uses its server-side service account.

## Operations and maintenance

- CORS is restricted to the GitHub Pages site origin.
- The Worker fails closed if the Turnstile secret or valid token is missing.
- Firebase Realtime Database does not automatically expire duplicate-guard records. Periodically review and clean old `submissionRateLimits` records using a controlled admin process.
