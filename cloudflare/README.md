# Free Job India – Cloudflare Worker deployment

This Worker is the server-side job-submission endpoint. It verifies Cloudflare Turnstile and writes pending jobs to Firebase using a Firebase service account. **Do not switch the website form to this endpoint or tighten Firebase rules until the Worker is deployed and tested.**

## 1. Cloudflare resources and secrets

Create a Turnstile widget for the exact hostname:
`anytasker1998-hue.github.io`

In the Worker named `steep-brook-6285free-job-india-spam-protection`:
- Replace the Hello World code with `worker.js`.
- Add a Workers KV namespace and bind it as `RATE_LIMITS`.
- Add secret `TURNSTILE_SECRET` with the Turnstile **secret key**.
- Add secret `FIREBASE_SERVICE_ACCOUNT_JSON` with the full JSON key for a service account from Firebase project `free-job-india-e8971`. Never paste this key into GitHub or a chat.
- The service account must be allowed to write to Realtime Database. Keep the private key only in Cloudflare Worker secrets.
- Deploy and test `/submit-job` using a real Turnstile token before changing Firebase rules.

The KV rate limiter is a best-effort per-IP limit (3 submissions/hour). KV is eventually consistent; Turnstile and strict field validation are additional controls.

## 2. Firebase rules cutover (only after Worker test passes)

Remove public write permission under `pendingJobs/$jobId`. Allow writes there only for the admin UID. The Worker uses a Google service-account OAuth token and the Firebase Admin privilege path, so it can create pending records while public browser clients cannot bypass the Worker. Keep public read on `approvedJobs` and admin-only writes there.

Do not lock down the current public submission rule until a successful Worker submission is visible in `pendingJobs`, otherwise job posting will stop working.

## 3. Frontend cutover (after Worker and rules are verified)

Add the Turnstile **site key** (not secret) to the job form, obtain its response token, and POST the form fields plus `turnstileToken` to:
`https://steep-brook-6285free-job-india-spam-protection.anytasker1998.workers.dev/submit-job`

Remove the direct client-side `push(ref(db,'pendingJobs'))` write only after the Worker endpoint is proven. Keep the client-side honeypot, dwell-time and duplicate/cooldown checks as extra friction, not as security boundaries.

## 4. Required test

1. Submit one valid test job; confirm a new `pendingJobs` record appears.
2. Submit without a Turnstile token; expect HTTP 400 and no database record.
3. Submit more than three times from the same IP within an hour; expect HTTP 429.
4. Try a direct unauthenticated write to `pendingJobs`; it must be denied after the Firebase rules cutover.
5. Confirm admin approval and public Live Jobs still work.

Never share the service-account JSON, private key or Turnstile secret.