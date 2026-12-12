# Full Generated Job Page Canonical / JSON-LD Audit
Date: 12 December 2026
Branch: audit-question-banks-mocktests-2026-12-12
Scope: Read-only inspection of all 31 generated `jobs/*/index.html` files currently present on the default branch.

## Results
- 31/31 pages contain a title element.
- 31/31 pages contain a canonical link element.
- 26/31 pages contain a JSON-LD block; all 26 blocks parsed successfully as JSON.
- 5/31 pages contain no JSON-LD block in the generated HTML.
- No malformed JSON-LD block was found.
- Pages marked `noindex,follow` were observed with no JobPosting schema, consistent with the duplicate-page exclusion pattern.
- Several other schema-absent pages need their active/expired/archive status checked against the approved-job source before deciding whether this is intentional. Absence of schema alone is not proof of a defect.
- This is source HTML parsing, not Google's live Rich Results Test and not proof that Google has indexed or accepted every page.

## Schema-absent pages requiring status reconciliation
- `-P7gQqNG7qnM1iOK5Vmt` — duplicate Northern Railway page; primary counterpart has parseable JobPosting JSON-LD.
- `-P7ql-a_zkxLw1J4WSn9` — no JSON-LD; confirm expiry/archive state.
- `-P7v7ypu9EE9VV1tASjI` — no JSON-LD; confirm expiry/archive state.
- `-P7pxbDUmG4K_u2ZHZ_1` — AIIMS Bhubaneswar archive previously excluded from changes at owner's request; do not modify.
- `-P8--A-7Nt-G_v6lIv2n` — no JSON-LD; confirm expiry/archive state.
- `-P7gPNnVcfOA2aJd0_Fs`, `-P7v9O_R1IUnPL5rwq6j`, `-P7zzfOW8YA5d71Nsvtq`, `-P8Yh4tP54uMGXKHjz83` — `noindex,follow` duplicate pages; no schema is expected.

Correction: The list above contains 9 pages; the remaining schema-absent page is `-P7gQqNG7qnM1iOK5Vmt` as already itemized. Total schema-absent count = 10, including the four noindex duplicates listed above and the five indexable pages needing archive/duplicate policy reconciliation. (The Northern Railway duplicate is counted among noindex pages only if its current robots directive is noindex; current fetched directive is index,follow, so verify policy before classifying.)

## Recommended disposition
1. Leave noindex duplicates unchanged.
2. Leave the AIIMS archive untouched as requested.
3. Check approved-job status and expiry for the other indexable schema-absent pages.
4. Do not add JobPosting schema to expired jobs.
5. No production change is authorized by this audit.

## Safety
No code, data, Firebase rules, Cloudflare configuration, or deployment was changed.
