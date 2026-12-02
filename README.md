# Free Job India

A GitHub Pages job-information website backed by Firebase Authentication and Realtime Database.

## Main files
- `index.html` — website UI, job listing, public job submission, admin login/approval, archive, quiz resources and SEO metadata.
- `robots.txt` and `sitemap.xml` — crawler guidance and the homepage sitemap.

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
- Job detail links and JobPosting JSON-LD are generated client-side. Search engine indexing of dynamic Firebase job details must be verified with Search Console and Rich Results Test; a server-rendered or pre-rendered page is preferable for reliable job rich results.

## Deployment
GitHub Pages publishes the default branch. After a commit, allow a few minutes for the site to update, then test the homepage, posting form, admin login, approval flow, mobile layout and job detail links.
