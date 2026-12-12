# CT / D.El.Ed Official Section Split — Follow-up Audit

**Date:** 12 December 2026  
**Branch:** `audit-question-banks-mocktests-2026-12-12`  
**Files inspected:** `assets/js/main.js`, `assets/js/question-banks.js`

## 1. Official 2026–28 exam structure cross-check

The SCERT/SAMS Prospectus page lists separate D.El.Ed Information Brochure and Syllabus links. The current brochure is linked as `Brochure_DElEd.pdf`, but the direct PDF download was not readable by the retrieval client. The 2026–28 syllabus and distribution are corroborated by the 2026–28 brochure copy linked from the AglaSem syllabus page.

The official pattern is:

| Official area | Questions |
|---|---:|
| English | 10 |
| Education & General Awareness | 5 |
| Reasoning | 5 |
| Teaching Aptitude | 10 |
| Chosen language (Odia / Telugu / Urdu / Santali) | 15 |
| Mathematics | 15 |
| Social Science | 15 |
| Science | 15 |
| **Total** | **90** |

The official syllabus distinguishes **Education & General Awareness (5)** from **Social Science (15)**. The combined total is 20, but these are two separate areas in the actual exam scheme.

Sources:
- SCERT/SAMS official Prospectus page: https://scert.samsodisha.gov.in/Prospectus.aspx
- SCERT/SAMS official brochure link: https://scert.samsodisha.gov.in/PDF/Brochure_DElEd.pdf
- 2026–28 brochure linked from the syllabus page: https://drive.google.com/file/d/1LO4HUdalt_axMnlrTu4iCh1TmqcJBi3c/view?usp=drivesdk
- Cross-check of 2026–28 subject split and detailed syllabus: https://admission.aglasem.com/odisha-d-el-ed-syllabus/

The old `DElEd_Syllabus.pdf` currently linked in the official portal is labelled 2019–2021, so it is not treated as the current 2026–28 authority. The 2026–28 brochure itself is the relevant session document.

## 2. Code-level finding: the 5 + 15 split is not enforced

The current `selectBalancedCtQuestions()` function uses seven runtime buckets:

`pedagogy, odia, english, math, evs, social, reasoning`

Its comments explicitly combine Education & General Awareness (5) and Social Science (15) into a single 20-question `social` bucket. The code therefore targets 20 questions from that combined pool, but it cannot guarantee that a paper contains exactly 5 EGA and 15 Social Science questions.

This is a separate syllabus-fidelity issue from the earlier two-question shortage. Even after the combined bucket reaches 20 questions, the official sub-section split remains unverified and unenforced.

## 3. Current contents of the combined social bucket

The current runtime classifier assigns 18 questions to `social`. Examples include Constitution, 1857, Odisha province formation, Kalinga War, Rath Yatra, Bali Jatra, Paika Rebellion, Utkal Gourav, Odisha Legislative Assembly, Utkal Dibasa, Ghumura, Constitution commencement, first President, Quit India Movement, Odisha capital, Chilika lagoon and Election Commission.

These are mixed history, polity, geography and Odisha general-awareness items. A reliable exact 5-question EGA / 15-question Social Science split cannot be inferred from the current single bucket without explicit human-reviewed tags.

The two previously identified candidates are still reasonable Social Science candidates:
- CT question index 85: Odisha's highest peak — physical geography.
- CT question index 95: mineral resources and Odisha's mining / steel industries — natural resources and economic geography.

However, reclassifying these two alone only raises the combined bucket from 18 to 20. It does **not** fix the missing explicit EGA-versus-Social-Science split.

## 4. Corrected recommendation — not applied

1. Introduce a separate `ega` classification only after manually reviewing all CT questions against the 2026–28 syllabus.
2. Keep separate 90-paper quotas: English 10, EGA 5, Reasoning 5, Teaching Aptitude 10, language 15, Maths 15, Social Science 15, Science 15.
3. Reclassify questions 85 and 95 to Social Science only after approval and manual content review; then add enough separately tagged EGA / Social Science questions to fill each quota without cross-filling between them.
4. Add a test assertion that a 90-question full CT paper contains the exact eight official quotas.
5. Keep 102-question mode labelled as extended practice, not the official CBT pattern.

No code or question data was changed. No production branch, Firebase rules, or deployment was touched.

## 5. Mock-test testing status

This follow-up was a read-only source audit. Real Android Chrome and desktop tests for the non-CT mock categories remain pending. The user previously reported the CT mobile test's timer, resume, submit and result flow passed; that report is not a substitute for a fresh automated browser test.

## 6. Disposition

**New finding:** The current combined 20-question bucket does not enforce the official EGA 5 + Social Science 15 composition.

**Next safe action:** Build a question-by-question, human-reviewed CT syllabus map for all 217 records and a separate EGA / Social Science quota proposal. Seek approval before implementing tags or changing production data/code.
