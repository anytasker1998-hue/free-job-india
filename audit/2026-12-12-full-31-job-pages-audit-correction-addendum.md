# Correction Addendum — Full 31 Job Page Audit
Date: 12 December 2026
Branch: audit-question-banks-mocktests-2026-12-12

This addendum corrects the counts in `2026-12-12-full-31-job-pages-canonical-schema-audit.md`. The initial summary incorrectly reported 26 schema blocks. Reconciliation of all 31 page files shows:

- Title present: 31/31.
- Canonical link present: 31/31.
- JSON-LD present and valid: 21/31.
- No JSON-LD: 10/31.
- Malformed JSON-LD: 0.

## Ten pages without JSON-LD

### Duplicate pages marked noindex,follow (5)
- SBI Rajbhasha duplicate `-P7gPNnVcfOA2aJd0_Fs` → canonical primary `-P8E-BlMU4RbGrcWn6qI`.
- RBI Grade A duplicate `-P7v9O_R1IUnPL5rwq6j` → canonical primary `-P7v95WgCjD0T0OVzyz0`.
- Bank of Baroda WMS duplicate `-P7zzfOW8YA5d71Nsvtq` → canonical primary `-P7vBAH3PanEAljIMLhj`.
- VDU duplicate `-P8Yh4tP54uMGXKHjz83` → canonical primary `-P8YaV4Oh92ji51sKAFC`.
- Northern Railway duplicate `-P7gQqNG7qnM1iOK5Vmt` → canonical primary `-P7W6AfWr_5bNxfPYU9b`.

### Indexable pages marked APPLICATION CLOSED (5)
- AIIMS Bhubaneswar `-P7pxbDUmG4K_u2ZHZ_1` — left untouched per owner's instruction.
- Bank of Baroda WMS primary `-P7vBAH3PanEAljIMLhj` — application closed.
- CDM&PHO Keonjhar `-P7ql-a_zkxLw1J4WSn9` — application closed; last date 2026-12-03.
- Orissa High Court Typist/DEO `-P7v7ypu9EE9VV1tASjI` — application closed; last date 2026-12-07.
- DSSSB MTS & Junior Engineer `-P8--A-7Nt-G_v6lIv2n` — application closed; last date 2026-12-11.

Expired pages are intentionally not given active JobPosting structured data by the generator's archive policy. No schema insertion is recommended. The five duplicate pages are correctly noindex and canonicalized to their primary records.

## Disposition
No production issue requiring immediate code change was established by this reconciliation. Preserve expired archives and duplicate handling. AIIMS remains untouched. No production code/data/configuration or deployments were changed.
