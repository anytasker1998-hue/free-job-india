# Free Job India

A GitHub Pages job-information website backed by Firebase Authentication and Realtime Database.

## Main files
- `index.html` — website UI, job listing, public job submission, admin login/approval, archive, quiz resources and SEO metadata.
- `robots.txt` and `sitemap.xml` — crawler guidance and the generated sitemap.
- `scripts/generate-job-pages.mjs` — creates crawlable `/jobs/JOB_ID/` pages from publicly readable `approvedJobs`.
- `.github/workflows/generate-job-pages.yml` — refreshes job pages and sitemap hourly, or manually from GitHub Actions.

## Firebase data flow
- Public visitors can read `approvedJobs`.
- Public job submissions are written to `pendingJobs` with `status: "pending"`.
- The admin signs in with Firebase Email/Password Authentication.
- The website checks the signed-in user's UID for admin-only UI. **This is only a UI check; Firebase Realtime Database Rules must enforce authorization.**
- Admin approval copies a pending record to `approvedJobs` and removes it from `pendingJobs` in one multi-location database update.

## Security notes
- The Firebase web API key in the client configuration identifies the Firebase project; it is not a server-side secret.
- Never put passwords, service-account keys, or private credentials in this repository.
- Keep Realtime Database Rules restrictive. Public users should only be able to create valid new pending records; only the admin should read/manage pending records and write approved records.
- Review and test the live Firebase Rules in the Firebase Console before changing them. Website code changes do not update Firebase Rules.
- Consider enabling Firebase App Check and monitoring Firebase Authentication / Database usage.

## Important behavior
- Motivation messages rotate while the page is open.
- The festival banner includes a small set of fixed-date observances; it is not an authoritative complete holiday calendar. Movable festival dates should be maintained separately each year.
- Expired approved jobs are hidden from the live list and shown in the month/year archive. Records remain in `approvedJobs`; this page does not automatically delete or move database records.
- Some navigation categories are informational placeholders until verified notices and category-specific data are added.
- Live job cards link to pre-generated `/jobs/JOB_ID/` HTML pages. The GitHub Actions workflow reads the public Firebase `approvedJobs` node, writes one static page per approved job, and refreshes `sitemap.xml` hourly. Expired pages are marked `noindex` and excluded from the sitemap. JobPosting JSON-LD is included only when the job has a title, organization, location, a recorded posting timestamp, and is not expired. Verify pages and structured data with Search Console and Google's Rich Results Test; indexing and rich-result display are not guaranteed.

## Deployment
GitHub Pages publishes the default branch. After a commit, allow a few minutes for the site to update, then test the homepage, posting form, admin login, approval flow, mobile layout and job detail links.

## Static job page automation
- The workflow requires Firebase Realtime Database public read access for `approvedJobs` (as configured in the database rules). It does not need a Firebase password or service-account key.
- If Firebase returns an error or no valid job records, generation fails safely before replacing the sitemap.
- GitHub Actions refreshes pages hourly. A newly approved job may take up to about an hour to receive its static page. You can also run **Actions → Generate SEO job pages → Run workflow** manually.
- Generated pages are committed under `jobs/` on the default branch and published by GitHub Pages. Existing query-style job links remain supported for compatibility.
