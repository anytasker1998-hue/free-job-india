# Free Job India — Custom Domain Migration Runbook

Current production base URL: `https://anytasker1998-hue.github.io/free-job-india/`

The production website is published by **GitHub Pages**. Firebase is used for the Realtime Database and related authentication/App Check services; this site is not currently served from Firebase Hosting. A custom domain therefore belongs on GitHub Pages. Do not create a Firebase Hosting custom domain unless hosting is intentionally moved there.

## Before purchasing / pre-domain state

- Job-page generation and validation accept the optional `SITE_BASE_URL` environment variable.
- If it is not set, both scripts use the current GitHub Pages base URL.
- The manual GitHub Actions workflow `Switch site to custom domain` runs `scripts/switch-site-base-url.mjs`, updates canonical/internal/social/sitemap references, writes a root `CNAME` file and validates metadata plus generated job SEO.
- Do not run that workflow until the domain is purchased and the DNS/GitHub Pages setup is ready.

## After buying the domain

1. **Choose one canonical hostname** (apex such as `example.com`, or `www.example.com`). Decide whether the other hostname should redirect to it. Do not mix both in canonical URLs.
2. **Verify domain ownership with GitHub** before DNS setup, as GitHub recommends.
3. In the repository, open **Settings → Pages → Custom domain**, enter the chosen hostname and save it. This is required even though the repository workflow writes a `CNAME` file; for a custom GitHub Actions publishing source, GitHub documents that the CNAME file itself does not configure the domain.
4. Configure DNS:
   - Apex domain: add GitHub Pages A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` at host `@`. Add GitHub's documented AAAA records only if IPv6 is desired.
   - `www` hostname: add a CNAME to `anytasker1998-hue.github.io` (do not include the repository path).
   - Remove conflicting apex A/AAAA or hostname CNAME records. Wait for DNS propagation.
5. After GitHub reports the domain configured and HTTPS is available, open **Actions → Switch site to custom domain → Run workflow** on `main`. Set `site_base_url` to the exact canonical root, for example `https://example.com/`. Do not include a path, query or hash.
6. Add/update these repository Actions variables to the same canonical HTTPS root URL (for example `https://freejobindia.online/`):
   - `SITE_BASE_URL` — used by job-page generation and metadata validation.
   - `GOOGLE_SEARCH_CONSOLE_SITE_URL` — used by the sitemap submission workflow. If this remains set to the old GitHub Pages URL, the submitter will continue targeting the old Search Console property.
   If `SITE_BASE_URL` is unset, the migration workflow rewrites the source-code fallback, but set both variables explicitly to avoid mixed-host deployments.
7. Verify the migration commit and successful Pages deployment. Check:
   - Homepage, a state page, a district page and a job detail page.
   - One canonical URL per page, all canonical URLs on the chosen hostname.
   - `/robots.txt`, `/sitemap.xml`, `/jobs-sitemap.xml`, `/main-pages-sitemap.xml` return successfully and contain only the chosen canonical host.
   - JobPosting JSON-LD URLs match each job page canonical.
   - The old GitHub Pages URLs redirect to the new hostname. Test the actual redirect status and destination; if GitHub does not provide a suitable redirect for a project-site URL, plan a separate redirect solution before removing or abandoning the old URL.
8. **Google Search Console**:
   - Add and verify a Domain property for the purchased domain using the DNS TXT record.
   - Keep the old GitHub Pages URL-prefix property for migration monitoring.
   - Submit the new `https://example.com/sitemap.xml` (the sitemap index includes child sitemaps).
   - Use URL Inspection on the homepage and representative state, district and job URLs. Monitor Page indexing; sitemap submission is not an indexing guarantee.
9. **Firebase domain allowlists** (not Firebase Hosting):
   - Add the new hostname under Firebase Authentication → Settings → Authorized domains if Firebase Auth flows use it.
   - Add the new hostname to the reCAPTCHA Enterprise / Firebase App Check approved web domains as applicable.
   - Do not change Realtime Database Security Rules.
10. **Cloudflare form protection**:
    - Add the chosen hostname(s) to the existing Turnstile widget's Hostname Management.
    - The migration script updates the Worker source's origin allowlist in the repository. Deploy the updated Worker only after explicit owner approval; do not assume the GitHub Pages workflow deploys Cloudflare Worker code.
    - Add the chosen hostname(s) to the existing Turnstile widget's Hostname Management.
    - Re-test Post Job → Turnstile → pending submission → Admin approval on the new hostname.
11. **GA4 and AdSense**:
    - Keep the existing GA4 measurement ID; verify page_view, `job_apply_click` and `job_post_submission_success` on the new hostname.
    - Connect the new domain to AdSense only when the owner is ready. Re-check the publisher-specific `ads.txt` record once AdSense supplies the publisher ID. Do not request approval automatically.

## Safety checks

- Do not delete old job pages or archived/expired records as part of migration.
- Do not change Free Resources content, Firebase Security Rules or the Cloudflare Worker without explicit permission.
- Do not resubmit old sitemaps as if they belong to the new domain; submit the new-host sitemap after it is live.
- Google may take days or weeks to recrawl; no ranking, indexing or AdSense approval is guaranteed.

## Official references

- GitHub Pages custom domains: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- GitHub Pages HTTPS: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
- Firebase Authentication authorized domains: https://firebase.google.com/docs/auth/faq-and-troubleshooting
- Cloudflare Turnstile hostname management: https://developers.cloudflare.com/turnstile/additional-configuration/hostname-management/
- Google Search Console sitemaps: https://support.google.com/webmasters/answer/7451001
