# Google Indexing API setup for Free Job India

This workflow notifies Google about eligible **JobPosting pages only**. It does not submit the homepage, category pages, mock tests, or other URLs. The XML sitemap remains necessary for general site discovery.

## One-time Google setup

1. In Google Cloud project `free-job-india-e8971`, enable **Web Search Indexing API** and **Google Site Verification API**.
2. Use the existing service account:
   `google-indexing-api@free-job-india-e8971.iam.gserviceaccount.com`
   (Always confirm the exact `client_email` in the downloaded JSON key; never guess or edit it.)
3. Keep the JSON key outside the repository. Do not paste it into chat, commit it, or upload it as a public file.
4. If Search Console's **Add user** form says **Email not found**, use the HTML-file verification helper below. Google documents Site Verification API file tokens for URL-prefix properties. This registers the authenticated service-account identity as a verified owner when Google accepts the verification.
5. Only after the service account appears as an owner, add the JSON key to GitHub Actions as repository secret `GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON`.

## Verify the service account as an owner (HTML-file method)

These instructions become available from `main` only after PR #99 and then PR #100 have been reviewed and merged (in that order). Do not merge them until you have reviewed and approved the changes. After both are merged, run these commands on a computer with **Node.js 24 or newer** and Git installed. Replace the key path with the location of your downloaded JSON key. The key stays on your own computer.

```bash
git clone https://github.com/anytasker1998-hue/free-job-india.git
cd free-job-india
node --version
export GOOGLE_SERVICE_ACCOUNT_KEY_FILE="/absolute/path/to/service-account.json"
node scripts/verify-google-search-console-owner.mjs create-file
```

**Windows PowerShell:** use these commands instead (edit the JSON key path):

```powershell
git clone https://github.com/anytasker1998-hue/free-job-india.git
Set-Location free-job-india
node --version
$env:GOOGLE_SERVICE_ACCOUNT_KEY_FILE = "C:/Users/YOUR-USER/Downloads/free-job-india-e8971-6b8840bf37ec.json"
node scripts/verify-google-search-console-owner.mjs create-file
```

The command asks Google's Site Verification API for a FILE token and creates the matching `.html` file in the repository root. Commit and push **only that generated HTML verification file** to the `main` branch so GitHub Pages publishes it at the top level of this URL-prefix property:

`https://anytasker1998-hue.github.io/free-job-india/`

Wait until the exact file URL opens publicly and shows the verification text. Then run the verification command in the same terminal session.

```bash
export GOOGLE_SITE_VERIFICATION_TOKEN_FILE="the-exact-filename-printed-by-create-file.html"
node scripts/verify-google-search-console-owner.mjs verify
```

In **Windows PowerShell**, use:

```powershell
$env:GOOGLE_SITE_VERIFICATION_TOKEN_FILE = "the-exact-filename-printed-by-create-file.html"
node scripts/verify-google-search-console-owner.mjs verify
```

The helper first fetches the public file and checks its contents. It sends the verification request only if the exact token file is publicly reachable and matches. On success, the service account should be listed as a verified owner for the URL-prefix property. Keep the verification file in the repository permanently; removing it can cause ownership verification to be lost.

If Google rejects FILE verification, stop and share only the error message (never the JSON key). Do not switch to DNS verification: this site is currently on a GitHub Pages URL-prefix property and no custom domain is configured.

## GitHub Actions secret

After ownership is confirmed:

1. Open GitHub repository **Settings → Secrets and variables → Actions → New repository secret**.
2. Name: `GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON`.
3. Value: paste the complete JSON key locally into the secret field. Never commit the JSON key or paste it into a chat.

## Run and verify

- The workflow runs once daily (02:23 UTC) and can also be started manually from **Actions → Notify Google Indexing API (JobPosting only) → Run workflow**.
- It reads `jobs-sitemap.xml`, fetches each page, and submits only pages that return HTTP 200, have a self-canonical URL, are not marked noindex, and contain JSON-LD with `@type: JobPosting`.
- It stops before submitting if the sitemap contains more than 200 URLs, matching the default daily publish quota.
- A successful HTTP 200 means Google accepted the notification and may recrawl the URL. It does **not** mean the page is indexed or guaranteed to appear in search.
- Google documents the Indexing API for pages containing `JobPosting` or eligible livestream structured data. Do not use it for ordinary pages.

## Security

The verification helper reads the key only from a local file path supplied through `GOOGLE_SERVICE_ACCOUNT_KEY_FILE`. It never prints the private key or OAuth token. The Indexing API workflow reads its key from the GitHub Actions secret and has read-only repository permissions. Neither script changes Firebase rules or application data.
