# Duplicate review triage — 2026-12-12

Source: `audit/2026-12-12-duplicate-question-candidates.md` (42 repeated-stem groups, 89 records).

## Triage outcome
- These are repeated-stem candidates, not 42 confirmed invalid duplicates.
- Cross-bank overlap is not automatically an error: a basic GK fact may legitimately appear in different exam pools, but it reduces practice variety.
- The 42 groups need a second-stage check of all four options, explanation, and bank context before replacement.
- No question has been deleted or changed in this pass.

## Same-bank repeated-stem groups requiring priority review
1. `sscMtsQuestions[31]` and `sscMtsQuestions[42]`: same number-series stem (5, 10, 20, 40).
2. `railGroupDQuestions[38]` and `railGroupDQuestions[42]`: same copper-conductor stem.
3. `railAlpQuestions[16]` and `railAlpQuestions[30]`: same generator energy-conversion stem.

These three pairs are priority redundancy candidates because both records occur inside the same selectable exam bank. Confirm whether options and explanations are also duplicated before replacing one record in each pair. If confirmed, replace with a syllabus-matched new question and preserve the bank count.

## Other notable repeated-stem groups
- Odisha capital appears in the shared/general, OPSC, Odisha Police and CT pools.
- Barometer, Jupiter, Vitamin C, Vitamin D, heart chambers, oxygen respiration and other basic GK/science questions repeat across multiple exam pools.
- Banking terms such as NEFT, NPA, current account and IRDAI repeat across banking pools.
- Repeated arithmetic patterns appear in SSC, Railway and CT pools.

## Required controls
- Preserve each bank's current record count and total count.
- Do not alter the answer key or explanation unless verified against a reliable source.
- Keep bilingual meaning equivalent in English and Hindi/Odia.
- Keep a source URL or textbook/chapter reference for every replacement.
- Re-run `node scripts/test-question-bank.mjs` and compare counts before/after.
