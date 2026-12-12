# Combined Question Bank + Mock Test Audit — 2026-12-12

## Scope and source
Read-only inspection of `assets/js/question-banks.js` on `main` (392,029 characters) and the mock-test implementation in `assets/js/main.js`. No production file was changed and nothing was deployed.

## Bank inventory
There are 18 arrays and 1,089 question records:
- questions: 10
- opscPrelimsQuestions: 50
- osscCglQuestions: 50
- odishaPoliceQuestions: 50
- ctQuestions: 217
- sscCglQuestions: 100
- sscChslQuestions: 50
- sscMtsQuestions: 50
- sscGdQuestions: 50
- railNtpcQuestions: 50
- railGroupDQuestions: 50
- railAlpQuestions: 50
- railTechnicianQuestions: 50
- ibpsPoQuestions: 56
- ibpsClerkQuestions: 50
- sbiPoQuestions: 50
- sbiClerkQuestions: 51
- sharedPracticeQuestions: 55

## Duplicate findings (strict exact match)
- Strict normalization of question stem plus the complete option set finds **1 exact duplicate group (2 records)** within a bank: `sscMtsQuestions[31]` and `sscMtsQuestions[42]`.
- Previously listed Railway Group D and ALP pairs remain repeated-stem review candidates, not strict exact duplicates. Compare full option sets, explanation and intended syllabus before replacement.
- Cross-bank repeated stems are not automatically errors; they can be valid shared GK content.
- No records were deleted or changed. Preserve each bank's record count.

## Mathematics screening
- A broad arithmetic-expression scan found **283 records** with explicit numeric/operator patterns. This is a screening pool, not 283 verified math questions and not a count of errors.
- A reliable full math audit must solve each stem independently, check the selected option, recompute the explanation, and separately validate units/rounding. The earlier informal estimate of 204 should not be treated as a final count.
- First checked examples in the current review include multiplication, percentage discount, simple interest, work-rate, speed conversion, averages, profit/discount, ratios and fraction-of-income questions. These examples' displayed answers and arithmetic explanations agree on recomputation; this is not a full-bank pass.

### Documented arithmetic batches (updated 12 Dec 2026)
- Batch 02: 41 records independently recomputed; all passed.
- Batch 03: 26 records independently recomputed; all passed.
- Batch 04: 28 records independently recomputed; all passed.
- Batch 05: 30 records independently recomputed from `ibpsClerkQuestions` and `sbiPoQuestions`; all passed. Report: `audit/2026-12-12-arithmetic-verification-batch-05.md`.
- Batch 06: 30 records independently recomputed from `sbiClerkQuestions`, `railAlpQuestions`, and `railTechnicianQuestions`; all passed. Report: `audit/2026-12-12-arithmetic-verification-batch-06.md`.
- Batch 07: 30 records independently recomputed from `osscCglQuestions`, `odishaPoliceQuestions`, and `sharedPracticeQuestions`; all passed. Report: `audit/2026-12-12-arithmetic-verification-batch-07.md`.
- **Cumulative documented arithmetic checks: 185 records; no mismatch found in these checked records.** This is not a full verification of all math candidates, all 1,089 answer keys, or all 583 explanations.

## Explanations and official-source verification
- The existing automated GitHub Action checks data shape (four options, valid answer index, non-empty explanation, exact duplicates). It does **not** prove factual correctness.
- The 583 explanations and 1,089 answer keys remain a source-by-source fact-checking scope. Do not mark them verified merely because fields are populated.
- Source verification must record an authoritative URL/document and the exact fact supported. For exam-specific facts, prefer the current official notification/brochure; for school-level concepts, use NCERT/SCERT; for banking, RBI/official bank material; for constitutional provisions, the Constitution/India Code or Supreme Court judgments.

## CT/D.El.Ed syllabus balance — important source correction
- The official SAMS prospectus page exposes a D.El.Ed brochure link and a syllabus link: https://scert.samsodisha.gov.in/Prospectus.aspx
- The linked syllabus PDF currently resolves to a document titled “Copy of Information Brochure, 2019-2021”, with a 90-question/90-mark split: English 10, Education & General Awareness 5, Reasoning 5, Teaching Aptitude 10, regional language 15, Mathematics 15, Social Science 15, Science 15. It also lists HCF/LCM, roots, percentages, profit/loss, interest, ratio/proportion, linear equations, sets and geometry.
- This is an older syllabus document, not sufficient proof of the 2026–28 entrance pattern. A 2026–28 admissions/spot-selection document was found, but it is not the entrance brochure. The current brochure URL surfaced from the official page was not readable by the web retrieval service. Therefore the 2026–28 exact pattern remains **unverified**.
- Keep the 102-question option labelled as extended practice, not as the official exam length, until the current brochure is inspected. Do not change bank counts or distribution based on an older brochure alone.

## Mock-test implementation review (static only)
The current code contains question and option shuffling, per-exam/subject unseen-question history, local draft save/resume with deadline, manual submit confirmation, timer-based auto-submit, scoring, negative marking, and result explanations/review.
These are code-path observations only. Real Android/desktop browser regression tests have **not** been executed. Required manual tests: start, answer, mark for review, reload/resume, deadline expiry/auto-submit, manual submit, negative marking, score/explanation review, question and option randomization, mobile layout, and every exam/subject selector.

## Status and guardrails
- Production `main`: unchanged.
- Live site: unchanged; no deployment.
- Firebase rules/data: untouched.
- No question count changed.
- Next combined batch: perform answer-key and explanation verification against authoritative sources, then log item-level pass/flag/source records; independently solve every math-screened item; inspect the inaccessible current brochure through a direct PDF/browser download if possible; run real device tests only when an actual browser/device session is available.
