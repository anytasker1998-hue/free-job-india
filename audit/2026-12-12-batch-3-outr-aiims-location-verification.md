# Batch 3 — OUTR and AIIMS Location Verification Addendum
**Date:** 2026-12-12  
**Scope:** Read-only check of generated static pages and SEO generator source on main.

## Verified current output
- OUTR page: jobs/-P8_GJmlwwzeJDEVk9XQ/index.html
  - Page title identifies OUTR and Bhubaneswar, but visible Location is `6`.
  - JobPosting JSON-LD addressLocality is also `6`.
  - Canonical points to this page itself.
- AIIMS Bhubaneswar archive: jobs/-P7pxbDUmG4K_u2ZHZ_1/index.html
  - Visible Location is `AIIMS/BBSR/GE/ACT Trial-2026`, an advertisement/reference code rather than a reader-friendly location.
  - It is expired; JobPosting schema is omitted, as expected.
  - Canonical points to this page itself.

## Generator behavior
- scripts/generate-job-pages.mjs reads approvedJobs from the Cloudflare Worker endpoint.
- Visible location is generated from job.location.
- JobPosting schema address locality is generated from job.districtName || job.district || location; state comes from job.stateName || job.state.
- The current OUTR output means the approved record still appears to expose location `6`, or the generated page has not yet been refreshed after the owner's correction. Static HTML alone cannot distinguish these cases.
- AIIMS visible location is also sourced from job.location.

## Scheduled workflow
- .github/workflows/generate-job-pages.yml runs every 15 minutes on main and commits regenerated jobs pages and jobs-sitemap.xml only when generated files differ.
- Latest run previously confirmed for the inspected main commit was 48960093005, successful, but it predates the reported OUTR correction.
- No manual dispatch or production workflow trigger was performed.

## Safe next actions
1. In Admin Job editor, confirm OUTR Location is exactly `Bhubaneswar, Odisha`, save, and ensure the approved record is updated.
2. For AIIMS, change Location from the advertisement reference to `Bhubaneswar, Odisha` only after verifying the official notification's actual job location.
3. Allow the scheduled generator to run, then verify visible Location and structured-data address. Do not manually dispatch without explicit owner approval.
4. If OUTR still shows `6` after a successful post-correction run, inspect approvedJobs feed/admin save path before proposing code changes.

## Safety
No production records, source files, Firebase rules, Cloudflare settings, or workflows were modified. No deployment was triggered.
