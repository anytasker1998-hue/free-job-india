# Batch 1 — Consolidated Question Bank Audit

**Date:** 12 December 2026  
**Repository:** `anytasker1998-hue/free-job-india`  
**Audit branch:** `audit-question-banks-mocktests-2026-12-12`  
**Scope:** Read-only review of question-bank content and classification. No production source, question data, Firebase rules, Cloudflare configuration, or deployment was changed.

## Executive summary

- **18 question banks / 1,089 records** were structurally reviewed.
- All reviewed records had a non-empty stem, four options, a valid answer index, and a non-empty explanation.
- **583 explanation records** received a factual/calculation review; no definite factual or calculation error was identified in that review.
- **102 additional quantitative questions** were recalculated; no incorrect key was found in that subset. This is not additive to earlier checks where overlap may exist.
- The answer-key review found no definite incorrect key in static review. It is **not** a claim that every item was checked against an official final recruitment-exam answer key.
- Exact normalized duplicate scan found **0 exact duplicates** in the audited snapshot. Human review identified repeated concepts/stems that should be considered for editorial cleanup; no questions were deleted.
- CT/D.El.Ed subject-tagging and syllabus-balance issues remain recommendations for a separately approved correction.

## 1. Inventory and structural validation

The 18 banks contain 1,089 records in total:

| Bank | Records |
|---|---:|
| General practice (`questions`) | 10 |
| OPSC Prelims | 50 |
| OSSC CGL | 50 |
| Odisha Police | 50 |
| CT/D.El.Ed | 217 |
| SSC CGL | 100 |
| SSC CHSL | 50 |
| SSC MTS | 50 |
| SSC GD | 50 |
| Railway NTPC | 50 |
| Railway Group D | 50 |
| Railway ALP | 50 |
| Railway Technician | 50 |
| IBPS PO | 56 |
| IBPS Clerk | 50 |
| SBI PO | 50 |
| SBI Clerk | 51 |
| Shared practice | 55 |
| **Total** | **1,089** |

Structural checks found:
- 0 blank stems
- 0 missing explanations
- 0 malformed four-option arrays
- 0 invalid answer indices

The repository's question-bank audit script and workflow validate structure and exact duplicates; they do not establish factual correctness by themselves. The latest recorded successful workflow run is [48951585553](https://github.com/anytasker1998-hue/free-job-india/actions/runs/48951585553).

## 2. Answer-key and explanation review

### Answer keys
All 1,089 records were reviewed for consistency between the question stem, options, and stored answer index. No definite incorrect key was identified in this static review.

**Limit:** this does not equal official answer-key verification for every recruitment exam. Questions that depend on a particular exam notification, year, jurisdiction, or official provisional/final key may need a separate primary-source check.

### Explanations
583 unique explanation records were reviewed for factual and calculation consistency. No definite factual/calculation error was identified in the completed review.

Editorial caveats recorded:
- SSC MTS contains repeated calculation/sequence concepts (including 15% of 200 and a doubling sequence).
- SSC GD repeats a coastline question also present in SSC CGL.
- Use the precise term **“Scheduled Languages”** when referring to the Constitution's Eighth Schedule.
- Blood-group donor explanations should state the relevant compatibility context and avoid an unconditional O-negative universal-donor claim.

### Quantitative questions
An additional 102 arithmetic/numerical questions were recalculated, with no incorrect key found in that subset. Earlier numerical checks may overlap; do not add their counts as unique questions.

## 3. Duplicate and repeated-content review

- Normalized exact duplicate scan (normalized stem plus sorted four options): **0 exact duplicates**.
- A normalized repeated-stem review produced 27 groups.
- Human review classified 21 groups as repeated factual/conceptual/numerical content and 6 as generic task templates with different underlying content (for example, spelling, grammar, or punctuation exercises).
- Similar concepts across banks are not automatically exact duplicates. Each record's options and answer index must be considered independently.
- No content was deleted or rewritten. Any cleanup requires explicit approval.

## 4. CT/D.El.Ed special review

The current CT/D.El.Ed bank contains **217 questions**. Its source-level subject distribution is imbalanced against the expected paper blueprint. The working manual map is:

| Subject | Current mapped questions |
|---|---:|
| English | 23 |
| Education & General Awareness | 41 |
| Reasoning | 8 |
| Teaching Aptitude | 42 |
| Odia | 36 |
| Mathematics | 37 |
| Science | 26 |
| Social Science | 4 |
| **Total** | **217** |

The expected 90-question paper split used for comparison is English 10, Education & General Awareness 5, Reasoning 5, Teaching Aptitude 10, Odia 15, Mathematics 15, Social Science 15, and Science 15. The current classifier checks for Odia Unicode in the stem before other categories, which can misclassify bilingual maths/science/social-science/pedagogy questions as Odia. The code also merges Education & General Awareness with Social Science, preventing a clean separate quota.

The map is a manual audit aid, **not an official SCERT-endorsed classification**. Do not relabel unrelated questions merely to force the quotas. The intended correction should use the current official prospectus/syllabus and be reviewed before any data or code changes.

Additional editorial notes:
- CT question 122 has an option-set defect: the stem's odd-one-out set includes 9, 16, 25, 36, 48, but option 25 is missing.
- CT question 133's Vitamin D explanation can be strengthened by mentioning UVB exposure.
- Subject-tagging candidates include geography/history/civics/science/math/reasoning items currently classified into other sections; see the detailed reports below.

### CT answer-source batches
The CT/D.El.Ed answer/source audit covers indices 0–216 in the following reports:
- [0–29](2026-12-12-ct-answer-source-check-batch-01-30.md)
- [30–59](2026-12-12-ct-answer-source-check-batch-30-59.md)
- [60–89](2026-12-12-ct-answer-source-check-batch-60-89.md)
- [90–119](2026-12-12-ct-answer-source-check-batch-90-119.md)
- [90–119 source addendum](2026-12-12-ct-answer-source-check-batch-90-119-source-addendum.md)
- [120–149](2026-12-12-ct-answer-source-check-batch-120-149.md)
- [150–179](2026-12-12-ct-answer-source-check-batch-150-179-reviewed.md)
- [180–216](2026-12-12-ct-answer-source-check-batch-180-216.md)

For indices 180–216, all 37 stored answers were consistent with the reviewed stems/options; arithmetic checks included percentage, HCF/LCM, profit, square root, compound interest, set intersection, triangle angles, and circumference. Selected authoritative references consulted include India Code for Fundamental Rights, the Legislative Department for Article 324, Government of Odisha material for the Kalinga War, and NCERT material on formative assessment. This remains a focused source review, not an official final-key certification of all CT/D.El.Ed questions.

## 5. Supporting audit reports

- [Human review of repeated question groups](2026-12-12-human-review-repeated-question-groups.md)
- [Full math verification](2026-12-12-full-math-verification.md)
- [CT/D.El.Ed 217-question manual subject map](2026-12-12-ct-217-question-manual-subject-map.md)
- [CT syllabus balance and mock regression audit](2026-12-12-ct-syllabus-balance-and-mock-regression-audit.md)
- [CT reclassification candidates and device-test matrix](2026-12-12-ct-reclassification-candidates-and-mock-device-test-matrix.md)
- [CT official section split follow-up](2026-12-12-ct-official-section-split-follow-up-audit.md)
- [CT subject-tagging defect audit](2026-12-12-ct-question-subject-tagging-defect-audit.md)

## 6. Recommended next steps (approval required before edits)

1. Treat Batch 1 content review as substantially complete; retain the identified editorial/duplicate candidates as a correction queue.
2. Do not change question content, answer keys, tags, or production code until the owner approves a specific correction set.
3. Proceed to Batch 2 Mock Test regression review, distinguishing automated source guards from real browser/device end-to-end tests.
4. After Batch 2, complete Batch 4 security checks. Live Firebase Rules confirmation and a supervised legitimate Post Job submission are still required.
5. Only after Batches 1, 2, and 4 are complete, start Batch 3 Website/SEO as one combined batch, as requested.

## Safety and change log

This report is an audit artifact only. It does not change the main branch or live website. No production code, question-bank records, Firebase rules, Cloudflare settings/secrets, or deployed resources were modified.
