# Free Job India — Batch 3 Sitemap and Job URL Audit
**Audit date:** 2026-12-12  
**Scope:** Read-only inspection of the current `main` branch sitemap files and previously inspected static Job Pages.  
**Production changes:** None. No workflow was manually dispatched and no deployment was triggered.

## Results

### Sitemap index and child files
- Root `sitemap.xml` is a sitemap index with **39 child sitemap references**.
- All 39 referenced child sitemap files were present in the repository and fetched successfully through GitHub.
- Across those child files there are **864 URL entries** in total. This is a raw entry count, not a deduplicated count across all child files.
- `jobs-sitemap.xml`: **26 URLs**, with **0 duplicates inside that file**.
- `main-pages-sitemap.xml`: **7 URLs**, with **0 duplicates inside that file**.
- `odisha-sitemap.xml`: **32 URLs**, with **0 duplicates inside that file**.
- `india-sitemap.xml`: **1 URL**.
- Other state/UT sitemaps were individually parsed; no duplicate URL was found within any individual child sitemap.
- Cross-file overlap exists: the homepage URL appears in both `main-pages-sitemap.xml` and `odisha-sitemap.xml`. This is a low-priority sitemap hygiene issue, not evidence that the homepage is unavailable.
- `robots.txt` points to the root sitemap index URL on the current GitHub Pages host.

### Job page matching
- 31 static Job Page files were previously enumerated and inspected.
- 26 job URLs are included in `jobs-sitemap.xml`; 5 duplicate pages are intentionally excluded.
- Duplicate pages inspected use `noindex,follow` and canonicalize to their primary page.
- Four expired job pages remain in the job sitemap and use `index,follow` while omitting JobPosting structured data. This may be intentional if expired jobs are retained as useful archives. Confirm archive/indexing policy before changing it.
- The job sitemap has no repeated URLs internally.

### Known data-quality items (not changed)
1. OUTR Vice-Chancellor page `jobs/-P8_GJmlwwzeJDEVk9XQ/`: earlier generated HTML showed Location `6`. The user reported correcting the source location to Bhubaneswar, Odisha, but a later scheduled generator run and regenerated output still need confirmation.
2. AIIMS Bhubaneswar archived page `jobs/-P7pxbDUmG4K_u2ZHZ_1/`: visible location and description contain the advertisement reference `AIIMS/BBSR/GE/ACT Trial-2026` rather than a reader-friendly city/location. Source record correction would be needed.
3. Sitemap homepage overlap: remove the homepage from one child sitemap only after checking the location sitemap generator's intended rules. Do not edit production files as part of this audit.

## Recommended order
1. Confirm a scheduled SEO generator run occurred after the OUTR source correction, then inspect the generated HTML and JobPosting address.
2. Correct the AIIMS source location through the authorized admin workflow, if the owner approves.
3. Decide whether expired job archives should remain indexable and in the sitemap; keep useful archives if they provide meaningful information, and do not restore JobPosting schema to expired listings.
4. Consider removing the homepage duplicate from the Odisha child sitemap in a future approved generator change.
5. Defer Google Search Console sitemap resubmission until the custom domain is purchased/connected, per the owner's instruction.

## Limitations
- This is a repository/source audit, not a live Googlebot crawl or a Search Console fetch test.
- GitHub repository presence does not prove every URL returns HTTP 200 from the deployed site.
- The earlier Search Console status for `/sitemap.xml` was “Couldn't fetch”; this report does not claim that Google has accepted or processed the sitemap.
- No production code, job records, Firebase rules, Cloudflare secrets, or deployments were modified.
