# CT / D.El.Ed Syllabus Balance and Mock-Test Regression Audit

**Date:** 12 December 2026  
**Branch:** `audit-question-banks-mocktests-2026-12-12`  
**Files reviewed:** `assets/js/question-banks.js`, `assets/js/main.js`, `scripts/test-question-bank.mjs`, `scripts/test-cloudflare-worker-guards.mjs`

## 1. Official syllabus reference

The 2026–28 Odisha D.El.Ed information brochure identifies a 90-question, 90-mark, 90-minute CBT and a 0.25-mark deduction for each incorrect response. Its entrance syllabus specifies:

| Section / subject | Official questions |
|---|---:|
| English | 10 |
| Education & General Awareness | 5 |
| Reasoning | 5 |
| Teaching Aptitude | 10 |
| Odia / Telugu / Urdu / Santali | 15 |
| Mathematics | 15 |
| Social Science | 15 |
| Science | 15 |
| **Total** | **90** |

The current implementation combines Education & General Awareness with Social Science for its seven-pool selector, making a combined 20-question target for that pool. This is an implementation convenience, not a separate official subject.

**Source note:** The SAMS/SCERT Prospectus page links the current D.El.Ed brochure and syllabus. The official 2026–28 brochure is also reproduced in a 44-page copy; the syllabus and pattern are on its pages 10–11. The direct official brochure download linked by the portal could not be opened by the audit retrieval client, so the mirrored brochure copy was cross-checked against the official portal's syllabus link. The older official syllabus PDF is explicitly labelled 2019–2021 and is not treated as the controlling 2026–28 source.

References:
- SAMS/SCERT Prospectus: https://scert.samsodisha.gov.in/Prospectus.aspx
- Official brochure file linked from that page: https://scert.samsodisha.gov.in/PDF/Brochure_DElEd.pdf
- 2026–28 brochure copy, syllabus pages 10–11: https://www.scribd.com/document/1054634219/3091-Merged
- SCERT notice for 2026–28 admission: https://scert.samsodisha.gov.in/notice-board/

## 2. Current CT question-bank inventory

The current audit-branch source contains **217 CT/D.El.Ed questions**, not 136 or 170. All 217 records have a non-empty stem, four non-empty options, a valid answer index and a non-empty explanation. No exact duplicate stem-and-options set was found within the current 1,089-record question-bank data.

The runtime classifier in `main.js` assigns the 217 questions to these seven pools:

| Runtime subject pool | Available questions |
|---|---:|
| Pedagogy / Education | 43 |
| Odia | 53 |
| English | 17 |
| Mathematics | 30 |
| Science & EVS | 35 |
| Social Science / General Awareness | 18 |
| Reasoning | 21 |
| **Total** | **217** |

These are the current code's runtime classifications, based on question-stem keyword rules; they are not a manual content-tagging result. The current source comments describe a previous 170-question bank, while the current question-bank asset has grown to 217. The earlier project note of 136 questions therefore does not match the present file's total; no subset was silently assumed.

## 3. CT full-mock distribution finding

The code's intended 90-question quotas are:

| Runtime pool | Intended 90-paper quota | Available | Selected by current algorithm |
|---|---:|---:|---:|
| Pedagogy / Education | 10 | 43 | 11 |
| Odia | 15 | 53 | 16 |
| English | 10 | 17 | 10 |
| Mathematics | 15 | 30 | 15 |
| Science & EVS | 15 | 35 | 15 |
| Social Science / General Awareness | 20 | 18 | 18 |
| Reasoning | 5 | 21 | 5 |
| **Total** | **90** | | **90** |

**Finding:** The social/general-awareness pool is short by 2 questions. The current fallback top-up loop fills those two slots from the first two available pools, producing 11 Pedagogy and 16 Odia questions instead of the intended 10 and 15. The paper still has 90 questions, but the subject balance differs from the target.

For the optional 102-question practice paper, the current deterministic top-up produces: Pedagogy 12, Odia 18, English 12, Mathematics 18, Science/EVS 18, Social/General Awareness 18, Reasoning 6. This is an extended practice paper, not the official 90-question pattern.

## 4. Recommended syllabus correction — not applied

1. Add and verify at least **2 suitable Social Science / Education & General Awareness questions** to bring the combined pool to 20, or manually reclassify two existing questions only if their actual content belongs in that pool.
2. Review keyword-based classifications for borderline Odisha geography/environment items; do not move questions based only on a keyword match.
3. Preserve the official 90-question allocation. Keep 102-question mode clearly labelled as extended practice.
4. Verify every newly added or reclassified question's answer and explanation before changing the production bank.

No question text, option, answer, explanation, category tag, or test configuration was changed.

## 5. Mock-test regression source review

**Source-level checks reviewed:**

| Area | Result |
|---|---|
| Dedicated pools for SSC, Railway, Banking, CT, Odisha exams and General Practice | PASS |
| Four-option structure / valid answer indexes / explanations across 1,089 records | PASS |
| Question shuffle and independent option shuffle with answer-index remapping | PASS |
| CT subject filter uses its classified subject pool | PASS |
| Per-exam/per-subject seen-question history | PASS |
| Top-up with previously seen questions when unseen pool is too small | PASS |
| Versioned local draft, validation and explicit resume prompt | PASS |
| Saved answers, review marks, question position and absolute deadline | PASS |
| Manual submit confirmation and single-completion guard | PASS |
| Auto-submit at deadline | PASS |
| Correct / incorrect / unanswered counts and negative-marking score formula | PASS |
| Correct-answer and explanation review after submission | PASS |
| Daily Quiz has no negative marking | PASS |
| CT practice configuration: 90 official-pattern questions, 90 minutes, 1 mark, -0.25 wrong | PASS |
| CT 102-question extension | PASS, but it remains an extended practice paper rather than the official pattern |

The existing regression script contains static assertions for timer, resume, scoring, auto-submit, CT marking, state/sector selection and the emergency fallback. The question-bank test script validates all 18 data banks. These scripts were inspected, but **were not executed in a browser or CI run during this audit**.

## 6. Test scope and remaining verification

- User previously reported that the CT/D.El.Ed mobile mock test passed Timer, Resume, Submit and Result.
- This audit did not run a real Android Chrome or desktop browser session.
- Real-device regression of the other mock-test categories remains pending.
- The static source review is not evidence of a successful live UI test.

## 7. Disposition

**Audit result:** Question-bank structure is valid; the CT full-paper subject balance has a specific 2-question shortfall in the combined Social Science / General Awareness pool. Mock-test core logic is present and passed source-level inspection, but other-exam real-device regression remains unverified.

**Next safe step:** Prepare a proposed two-question Social/General Awareness addition and a test matrix for the other exam categories. Ask for approval before editing question-bank data, changing production code, or deploying.

**No production question-bank data, main-branch files, Firebase rules, or deployments were changed.**
