# Mock-test static review and CT pattern risk register — 2026-12-12

Branch: `audit-question-banks-mocktests-2026-12-12`

## Scope and safety
- Read-only review of `assets/js/main.js`, `assets/js/question-banks.js`, `scripts/test-question-bank.mjs`, and the question-bank GitHub Actions workflow on `main`.
- No production files changed and nothing deployed.
- This is a static code review, not a browser/device test. Timer expiry, resume, touch interaction, and actual rendering still require controlled browser testing.

## Mock-test code paths found
The current implementation contains:
- Dedicated pools for SSC, Railway, Banking, Odisha state exams, CT/D.El.Ed, and General Practice.
- Fisher–Yates shuffling of question order and option order.
- Local draft persistence of paper, answers, review flags, current index, and absolute deadline.
- Resume validation against the selected bank and remaining deadline.
- Countdown and auto-submit path.
- Manual submit confirmation and result calculation.
- Negative-marking calculation: wrong answers multiplied by the selected exam's penalty.
- Result review with explanations and filtering of incorrect/unanswered questions.
- Per-exam/subject history intended to prefer unseen questions.

These are code-presence findings only. They do not prove that every path works in Chrome Android, desktop browsers, or under reload/expiry conditions.

## Confirmed CT/D.El.Ed pattern mismatch risk
- The code's CT pattern object declares 90 questions, 90 minutes, 1 mark per question and 0.25 negative marking.
- The CT selector currently offers 25, 50, 90 and 102 questions.
- `getTotal()` currently caps CT at 102 rather than the official 90-question paper size.
- The CT balancing weights are based on a 90-question distribution: English 10, Education & General Awareness 5, Reasoning 5, Teaching Aptitude 10, Odia 15, Mathematics 15, Social Science 15, Science 15. The code's internal buckets merge Education & General Awareness with Social Science and teaching aptitude with pedagogy, and use the weighted values [10, 15, 10, 15, 15, 20, 5].
- When a 102-question CT mock is selected, those 90-question weights are scaled to 102. This should be labelled as an extended practice set, not the official-length mock. Do not silently delete the extra bank questions: the 217 CT question records remain useful for the practice pool.
- The code comments cite the 2026–28 SCERT/SAMS brochure, but the official brochure itself must be checked and linked in the site before final sign-off.

Reference leads:
- SCERT Odisha states that it conducts the online D.El.Ed entrance test: https://scert.odisha.gov.in/departments/pre-service-education/
- SCERT Odisha notice board lists D.El.Ed Admission 2026–2028: https://scert.odisha.gov.in/notice-board/
- SAMS/SCERT D.El.Ed portal FAQ says the entrance syllabus is in the Information Brochure: https://scert.samsodisha.gov.in/Bedfaq.aspx
- The publicly accessible older brochure describes the 90-mark, 90-question, 90-minute scheme and the subject split; use it only as a cross-check, not as a substitute for the 2026–28 brochure: https://scert.samsodisha.gov.in/PDF/DElEd_Syllabus.pdf

## Test coverage gap
`scripts/test-question-bank.mjs` validates object shape, four non-empty options, answer-index range, non-empty explanation, and exact question+option duplicates. It does not:
- verify answer correctness against official references;
- validate the explanation's factual correctness or consistency with the keyed answer;
- calculate arithmetic questions independently;
- detect semantic duplicates with changed wording/options;
- validate exam-pattern counts, subject quotas, scoring, timer, resume, auto-submit, or mobile UI.

## Required next steps before any production deployment
1. Obtain and inspect the actual 2026–28 SCERT/SAMS Information Brochure and pin the exact official scheme.
2. Decide whether 102 remains an explicitly labelled extended practice option while 90 remains the official-length mock.
3. Add automated tests for scoring, penalty, unanswered questions, draft restore/expiry, and CT quota distribution.
4. Run real Chrome Android and desktop end-to-end tests for each of the 17 selectable mock categories.
5. Continue the item-by-item answer/explanation verification register; never mark a question verified without a source.

## Official-source verification update (12 Dec 2026)
- The official SAMS D.El.Ed FAQ explicitly directs applicants to the Information Brochure for the entrance syllabus: https://scert.samsodisha.gov.in/Bedfaq.aspx
- The official Prospectus page exposes the D.El.Ed Information Brochure and syllabus download section: https://scert.samsodisha.gov.in/Prospectus.aspx
- SCERT's 2026–28 admission notice confirms the admission session and directs applicants to the brochure: https://scert.odisha.gov.in/notice-board/
- A 2026–28 official admission notice exists, but the web-readable source located in this pass did not expose the entrance-pattern pages of the brochure itself. Therefore, the 90-question split and 0.25 penalty are still cross-checked against older official SCERT brochure copies and current secondary summaries, not yet marked as verified against the exact 2026–28 brochure.
- Older official SCERT/SAMS brochure PDF with the full 90-question split and 0.25 penalty: https://scert.samsodisha.gov.in/PDF/Information%20Brochure%20D.El.Ed.%202023-25.pdf
- The public 2026–28 notice is not a replacement for the information brochure. Do not mark CT pattern source verification complete until the exact 2026–28 brochure PDF is retrieved and inspected.
