# Combined Audit Addendum — Evidence Reconciliation and CT Balance
Date: 12 December 2026
Branch: audit-question-banks-mocktests-2026-12-12
Scope: Read-only reconciliation of existing answer-key audit reports, CT subject-map reports, and publicly available SCERT/SAMS source pages. No production code, question data, Firebase rules, Cloudflare settings, generated pages, or deployment was changed.

## 1. Answer-key verification status — corrected wording
The staged answer-key reports cover 1,089/1,089 records and document structural checks, consistency between marked answers and explanations, and recalculation of numerical/reasoning items. However, the batch reports themselves explicitly limit their scope: they do not match every record to a specific recruitment exam's official final answer key. Batch 1 records selected official-source corroboration for named constitutional/Odisha/RBI facts; batches 10 and 11 explicitly state they are static reviews, not item-by-item official final-answer-key matching.

Therefore:
- 1,089/1,089 = reviewed for internal answer/explanation consistency and structural validity.
- 1,089/1,089 = NOT certified against official recruitment answer keys.
- Do not describe all 1,089 as "officially verified".
- No answer key was changed.

## 2. CT/D.El.Ed scope correction
Current source inventory is 217 CT questions. The earlier project note of 136 questions is stale and should not be used as the current total. Existing manual subject map covers all 217 records.

The map counts are:
- English 23
- Education & General Awareness 41
- Reasoning 8
- Teaching Aptitude 42
- Odia 36
- Mathematics 37
- Science 26
- Social Science 4
Total 217.

The proposed 90-question subject allocation (10/5/5/10/15/15/15/15) cannot be fulfilled from the present map without adding suitable questions or changing the bank. Reasoning has 8 available (5 quota) and Social Science has only 4 (15 quota); other categories exceed their quota. At least 11 more Social Science questions are needed if no existing records can be validly reclassified. Classification boundaries EGA vs Social Science require careful review against the current brochure.

## 3. Confirmed classifier defect
The runtime classifier routes any stem containing Odia Unicode characters into the Odia pool before checking its actual subject. At least CT indexes 192–216 contain 25 non-language items (maths, social science, science, teaching aptitude) misrouted this way. Additional keyword-order false positives are documented in the CT subject-tagging defect report. Do not fix by changing only the 25 rows; review all 217 tags and split EGA from Social Science first.

## 4. Official syllabus source caveat
The official SAMS/SCERT prospectus page lists a D.El.Ed brochure and syllabus. The currently exposed official syllabus PDF is titled "Copy of Information Brochure, 2019-2021"; it shows the 90-question, 90-mark pattern with Section I: English 10, EGA 5, Reasoning 5, Teaching Aptitude 10; Section II: language 15, Maths 15, Social Science 15, Science 15.
A 2026–28 admission notice exists on SCERT/SAMS, and a 2026–28 brochure copy found via third-party mirrors also shows the same 90-question allocation and -0.25 negative marking. However, the direct current brochure linked from the official portal was not retrievable in this audit session. Treat the 2026–28 detailed syllabus as corroborated but not fully independently verified from a directly readable official brochure PDF. Do not alter the bank or quotas on this evidence alone.

References:
- Official SAMS/SCERT prospectus: https://scert.samsodisha.gov.in/Prospectus.aspx
- Official syllabus PDF currently exposed there (2019–2021): https://scert.samsodisha.gov.in/PDF/DElEd_Syllabus.pdf
- Official 2026–28 admission notice (SCERT/SAMS search result): https://scert.samsodisha.gov.in/notice-board/
- 2026–28 brochure copy (third-party mirror; not an official-hosted source): https://www.readkong.com/page/information-brochure-directorate-of-teacher-education-and-5793942

## 5. Next safe steps
1. Obtain and read the exact 2026–28 brochure PDF linked from the official prospectus, then lock the syllabus interpretation.
2. Review the 217 manual tags with separate EGA and Social Science categories; identify genuinely misclassified existing questions.
3. If the Social Science pool remains short, draft new question candidates only after sourcing and fact-checking; no insertion without owner approval.
4. For the 1,089 bank records, keep "internal consistency reviewed" separate from "official exam final-key matched". Prioritize official answer-key matching only for questions tied to a named recruitment/exam cycle; generic practice questions need primary factual sources, not a non-existent generic final key.
5. Continue remaining canonical/schema and live-security checks as separate read-only work.

## Safety
Audit-only addendum. No production or live system changes.
