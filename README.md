# Free Job India

A GitHub Pages job-information website backed by Firebase Authentication and Realtime Database, with a Cloudflare Worker protecting public job submissions.

## Main files

- `index.html` — website UI, job listings, public job submission form, admin login/approval, archive, resources and SEO metadata.
- `cloudflare/worker.js` — server-side submission gateway, Turnstile verification, validation, rate limiting and Firebase writes.
- `cloudflare/README.md` — Worker secrets, endpoint contract and security verification checklist.
- `robots.txt`, `sitemap.xml` and the state/job sitemap files — crawler guidance and the sitemap index/child sitemaps.
- `scripts/generate-job-pages.mjs` — generates crawlable `/jobs/JOB_ID/` pages from public `approvedJobs`.
- `.github/workflows/generate-job-pages.yml` — scheduled every 10 minutes, and also runs on relevant script/workflow pushes or manual dispatch.

## Firebase data flow and permissions

- Public visitors can read `approvedJobs` to display published jobs.
- Public visitors submit jobs through the Cloudflare Worker endpoint; the browser does not write directly to Firebase `pendingJobs`.
- The Worker verifies the Cloudflare Turnstile token server-side, validates fields and applies a server-side per-IP rate limit before writing a new record with `status: "pending"` to Firebase `pendingJobs`.
- The admin signs in with Firebase Email/Password Authentication. The website checks the configured admin UID for admin-only UI; this is only a UI check, not the security boundary.
- Firebase Realtime Database Rules must enforce admin-only reads/writes for `pendingJobs`, public read/admin-only write for `approvedJobs`, and no client access to `submissionRateLimits`.
- Admin approval copies the pending record to `approvedJobs` and removes it from `pendingJobs` in one multi-location database update. Public submission never publishes a job directly.

## Security notes

- Cloudflare Worker secrets `FIREBASE_SERVICE_ACCOUNT_JSON` and `TURNSTILE_SECRET` must remain in Worker Secrets only. Never commit them to GitHub or send them in chat.
- The Firebase web API key and Turnstile site key in frontend code are public client-side identifiers; they are not substitutes for server-side authorization or secret keys.
- Turnstile must be verified by the Worker. A green client-side challenge alone does not prove that a job was accepted or saved.
- Keep Firebase Realtime Database Rules restrictive. Do not re-enable unauthenticated browser writes to `pendingJobs`.
- Firebase App Check is an additional layer for supported Firebase client requests; it does not replace Firebase Rules, Worker validation or Turnstile.
- Rate-limit records are stored in the private `submissionRateLimits` path. Realtime Database does not automatically expire these records, so old entries may need controlled cleanup.

## SEO pages and sitemaps

- The root `sitemap.xml` is a sitemap index referencing state/territory, India, job and main-page sitemap files.
- `robots.txt` allows public crawling and references the root sitemap index (`sitemap.xml`); it does not list child sitemaps individually.
- The SEO workflow fetches approved jobs through the Worker `/approved-jobs` endpoint, generates static job detail pages, refreshes `jobs-sitemap.xml`, and synchronizes the root sitemap index `lastmod` when the job sitemap content changes. It does not rewrite the state/main-page sitemap files.
- Expired job pages remain available as archive pages, but the generator omits their Apply button and JobPosting structured data. Duplicate job pages are marked noindex and excluded from the job sitemap.
- JobPosting JSON-LD is emitted only when the required job facts and dates are valid. Search indexing and rich-result display are controlled by Google and are not guaranteed.
- The workflow schedule is configured for every 10 minutes, but GitHub Actions scheduled runs can be delayed. Check the Actions run history rather than assuming every interval ran.

## Other website behavior

- Motivation messages rotate while the page is open.
- The festival banner includes a small set of fixed-date observances; it is not an authoritative complete holiday calendar. Movable festival dates should be maintained separately each year.
- Expired approved jobs are hidden from the live list and shown in the month/year archive. Records remain in `approvedJobs`; this site does not automatically delete or move database records.
- Some navigation categories may remain informational placeholders until verified notices and category-specific data are added.

## Deployment and verification

GitHub Pages publishes the default branch. After a commit, allow time for deployment and verify the homepage, public job listing, Worker submission flow, admin login/approval, mobile layout and job detail links.

The rate-limit unit tests use an isolated mock database. They do not replace a live end-to-end test of browser → Turnstile → Worker → Firebase `pendingJobs`. A test submission should be clearly labelled and removed if it is not intended for publication.
## Homepage job search

- The homepage search form supports button submission and Enter-key submission.
- Search terms are normalized for Unicode and punctuation, then matched across job title, organisation, qualification, location, and Job ID. Multi-word searches require every entered term to match the searchable job record.
- Search state is kept in the `q` URL parameter so a filtered result can be refreshed or shared.
