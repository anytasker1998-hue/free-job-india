# Isolated Firebase Test Environment — Setup Checklist

Status: preparation only. No Firebase project, database, service account, Cloudflare Worker, secret, or production setting has been created or changed by this document.

## Non-negotiable isolation

- Create a brand-new Firebase project dedicated to duplicate-protection testing. Do not reuse `free-job-india-e8971`.
- Create a Realtime Database inside that test project and record its database URL privately.
- Use a test-only service account and test-only credentials. Never copy the production `FIREBASE_SERVICE_ACCOUNT_JSON` or `TURNSTILE_SECRET`.
- Use a separate Cloudflare Worker (or a dedicated non-production Worker environment) with a test-only hostname and Turnstile widget.
- The test Worker must require an explicit `FIREBASE_DATABASE_URL` environment value and fail closed if it is absent. It must not contain a production URL fallback.
- Do not point a staging Worker at production data, even for a read-only smoke test.

## Firebase Console setup

1. In Firebase Console, create a new project with a clear name such as `free-job-india-duplicate-test`.
2. Create a Realtime Database in the test project. Keep the database private; do not enable public reads or writes.
3. Register a separate Web App only if the browser-based form/App Check flow will be tested. Do not reuse production app configuration.
4. If testing App Check, register the test app with the configured reCAPTCHA Enterprise provider and configure the test hostname separately.
5. Create a test-only service account with only the database access needed for this isolated project. Store its JSON key outside the repository and outside chat.
6. Start with default-deny database rules. The Worker service account accesses the database server-side; do not weaken client rules to make tests pass.

## Cloudflare staging setup

1. Create a separate test Turnstile widget and allow only the staging/test hostname.
2. Create a separate staging Worker; do not edit or deploy the production Worker during test preparation.
3. Configure these staging-only values in the Worker secret/variable settings:
   - `FIREBASE_DATABASE_URL`: the test database URL.
   - `FIREBASE_SERVICE_ACCOUNT_JSON`: the test-project service-account JSON.
   - `TURNSTILE_SECRET`: the test widget's secret.
4. Keep all secret values in Cloudflare's secret store. Never commit them, add them to workflow logs, or paste them into chat.
5. Verify the staging Worker reports a configuration error when the test database URL or test credentials are absent. It must never silently fall back to production.

## Required test data and cases

Use synthetic job records only; do not copy live applicants' or users' personal information.

- First valid submission creates exactly one pending record and one fingerprint registry record.
- Same normalized job from a different IP is rejected as duplicate.
- Harmless whitespace/case changes and description edits do not bypass duplicate detection.
- A materially different application URL is treated according to the approved fingerprint policy.
- Concurrent identical submissions produce one winner.
- A failed pending write releases only its own reservation; a retry can then succeed.
- A lost response after a successful pending write is reconciled without creating a second job.
- Expired reservations can be reclaimed; an old request cannot remove a newer reservation.
- Invalid Turnstile, wrong action/hostname, and rate-limit rejection create no registry or pending record.
- Exercise pending → approved and pending → rejected/archive lifecycle, then verify the chosen fingerprint retention policy.

## Data safety and teardown

- Before testing, verify the database URL's project ID in the Firebase Console and in the staging Worker configuration.
- Add a conspicuous `TEST ONLY` label to the staging Worker and test project.
- Export a test-only database backup before destructive lifecycle tests.
- After the test, remove synthetic records and revoke/delete test-only credentials and the staging Worker when no longer needed.
- Record the exact test project ID, database URL hostname, Worker name, and test results in the PR. Do not record secrets.

## Gate before implementation

The duplicate registry implementation is not ready for production deployment until the fingerprint policy (including location and missing application URL behavior) and the rejected/expired/archived retention policy are approved, isolated Firebase integration tests pass, and a separate production change is explicitly reviewed and approved.
