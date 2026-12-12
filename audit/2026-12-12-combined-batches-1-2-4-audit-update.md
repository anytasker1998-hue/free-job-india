# Read-only combined audit update — 12 Dec 2026

## Scope
Read-only inspection of `assets/js/question-banks.js`, `assets/js/main.js`, and `scripts/test-question-bank.mjs` on branch `audit-question-banks-mocktests-2026-12-12`. No production code, question data, Firebase rules, or deployment was changed.

## Question-bank duplicate scan
- 18 banks, 1,089 records.
- Exact normalized duplicates using question stem + sorted four-option set: **0** in this current branch snapshot.
- Same normalized question-stem repeats across banks or within banks: **36 pairs**. These are candidates for human review, not 36 confirmed duplicates; some are legitimate repeated exam concepts or wording variants (e.g. spelling questions, capital of Odisha, simple arithmetic).
- CT/D.El.Ed near-stem candidates include:
  - CT[86]/[87]/[88]: Odisha state flower / animal / bird (parallel GK items, not duplicates).
  - CT[125]/[181]: 15% and 25% of 360 (distinct calculations).
  - CT[12]/[129]: HCF and LCM of 12 and 18 (related but distinct).
  - CT[26]/[188]: Kalinga War date (same fact asked with similar wording; verify whether one should be removed).
  - CT[139]/[175] and CT[64]/[176]: rectangle perimeter/area items (different question targets; not duplicates).
- The prior note about CT[31]/[42] should be reconciled with this current snapshot; the exact-key scan did not flag them. No question has been deleted.

## CT/D.El.Ed subject classification
- Current source classifier assigns `odia` whenever any Odia Unicode character occurs in the stem, before checking English, Math, Pedagogy, Science/EVS, Social Science, or Reasoning keywords.
- This causes bilingual Odia-translated stems in other subjects to be routed to the Odia Language pool. Previously identified 25 cases at CT[192–216] remain a confirmed source-level issue.
- The current 7 runtime buckets are pedagogy, odia, english, math, evs, social, reasoning. The official syllabus split of Education & General Awareness (5) and Social Science (15) is merged into a single social bucket with quota 20; the current runtime buckets therefore cannot guarantee the separate 5+15 split.
- The code's balanced-selection fallback fills under-sized buckets from other buckets; exact subject quotas are not guaranteed when source bucket sizes are insufficient.
- Recommendation: create a reviewed per-question subject map for all 217 items and add assertions for the official eight-part distribution before any production edit.

## Mock-test source review
- The source contains separate exam question pools, question/option shuffling with answer-index remapping, per-exam unseen-question history, local draft persistence and resume validation, timer deadline, auto-submit, manual confirmation, scoring and negative-marking calculation, result review, and explanations.
- This is source inspection only. No browser, live Android, or desktop end-to-end test was performed in this audit.
- CT settings and the user's earlier reported mobile pass remain recorded separately; other exam mock tests still need real-device/browser regression.

## Security audit boundary
- Firebase rules and live Cloudflare/Turnstile configuration were not read or changed in this pass. Those require their respective approved account views/configuration evidence; no claim of live security verification is made.

## Next actions
1. Complete manual subject mapping for all 217 CT questions.
2. Human-review the 36 repeated-stem candidates and the previously identified CT near-duplicate pairs.
3. Run mock-test browser/device regression tests.
4. Review Firebase rules and Cloudflare/Turnstile live configuration read-only.
5. Keep SEO/Sitemap batch deferred until batches 1, 2, and 4 are complete, as requested.

**Status:** Audit-only. No production modifications.
