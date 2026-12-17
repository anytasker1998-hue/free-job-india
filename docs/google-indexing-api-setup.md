# Google Indexing API setup for Free Job India

This workflow notifies Google about eligible **JobPosting pages only**. It does not submit the homepage, category pages, mock tests, or other URLs. The XML sitemap remains necessary for general site discovery.

## One-time Google setup

1. In Google Cloud Console, create or select a project.
2. Enable **Web Search Indexing API** for that project.
3. Create a service account and create/download its JSON key.
4. In Google Search Console, open the exact property:
   `https://anytasker1998-hue.github.io/free-job-india/`
5. Add the service account's `client_email` as an **Owner** of that Search Console property. Do not share the private key with anyone.
6. In the GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**.
7. Set the secret name to `GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON` and paste the complete service-account JSON file as its value. Never commit the JSON key into the repository or paste it into a chat.

## Run and verify

- The workflow runs once daily (02:23 UTC) and can also be started manually from **Actions → Notify Google Indexing API (JobPosting only) → Run workflow**.
- It reads `jobs-sitemap.xml`, fetches each page, and submits only pages that return HTTP 200, have a self-canonical URL, are not marked noindex, and contain validly parseable JSON-LD with `@type: JobPosting`.
- The workflow stops before submitting if the sitemap contains more than 200 URLs, matching Google's documented default daily publish quota.
- A successful HTTP 200 means Google accepted the notification and may recrawl the URL. It does **not** mean the page is indexed or guaranteed to appear in search.
- Google documents this API for pages containing `JobPosting` or eligible livestream structured data. Do not use it for ordinary pages.

## Security

The service-account JSON exists only in the GitHub Actions secret and the workflow process environment. The script never prints the key or access token. The workflow has read-only repository permissions and does not modify website files.
