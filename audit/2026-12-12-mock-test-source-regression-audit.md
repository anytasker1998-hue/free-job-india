# Mock Test source regression audit — 12 Dec 2026

## Scope and method
Read-only review of `assets/js/main.js`, question-bank loader, question-bank data shape, and the repository's static guard scripts. This was source inspection, not a browser/device execution. No source files, question data, Firebase settings, or production deployment were changed.

## Exam routing and pools
- Dedicated exam pools exist for SSC CGL/CHSL/MTS/GD, Railway NTPC/Group D/ALP/Technician, IBPS PO/Clerk, SBI PO/Clerk, CT/D.El.Ed, Odisha Police, OPSC, OSSC, and general practice.
- Resource-guide “Practice this exam” routing maps the supported category IDs to their intended sectors and dispatches sector change before exam-category change. Odisha selection sets the Odisha state filter.
- Exam selector metadata calculates available question count and explains when a bank has fewer questions than the nominal paper size.
- SSC MTS is explicitly labelled a sample practice mode because official MTS has separately timed sessions and different marking rules. This is a useful limitation disclosure.

## Selection, randomization, and history
- Question selection uses per-exam/per-subject seen history in localStorage; unseen questions are preferred, with a cycle reset only when exhausted.
- If remaining unseen items are fewer than the selected paper length, previously seen items are added to fill the paper.
- CT full mocks use a weighted bucket allocator across pedagogy, Odia, English, maths, EVS, social and reasoning; current code combines EGA with Social Science into one 20-weight pool. This remains a known syllabus-balance limitation from the separate CT audit.
- Question order uses Fisher–Yates-style in-place shuffling. Option order is shuffled independently and the answer index is remapped using the shuffled original-index array.
- The exact duplicate key includes normalized question text and sorted options, so identical prompts with different options are not collapsed as duplicates. This can allow repeated factual prompts in different banks, as recorded in the duplicate audit.

## Draft, resume, and timing
- Drafts store version, usage key, paper, answer array, marked array, current question index, and absolute deadline.
- Restore validation checks bank membership, four options, answer-index range, array lengths, marked flags, current index, and future deadline before offering resume.
- Invalid or expired drafts are removed.
- Timer derives remaining time from the absolute deadline, so browser suspension/reload should not simply pause the exam clock.
- The code saves draft state as answers/navigation change and removes the draft after completion.
- **Not verified in this source slice:** actual timer tick cadence, auto-submit event under a real browser tab suspension, and Android back/refresh behaviour. These need E2E tests.

## Marking and result review
- Result calculation separately counts right, wrong and blank responses.
- Score is computed as correct × marks-per-question minus wrong × negative mark; blanks incur no penalty.
- Result view shows score, penalty, accuracy, answer review and explanations, with a wrong/unanswered-only filter.
- Manual submission confirmation, question navigation, palette, marked-for-review and answer persistence are present in the implementation; browser interaction has not been exercised in this audit.
- CT full mock uses 90 minutes when at least 90 questions are selected; CT bank total is capped at 102 by current code.

## Static test coverage and limitations
- `scripts/test-question-bank.mjs` checks all 18 bank names, non-empty stems, exactly four non-empty options, valid answer indices, non-empty explanations, and exact duplicate records.
- `scripts/test-cloudflare-worker-guards.mjs` contains source guards for JS parsing, on-demand bank loading, sector routing, sitemap structure, job pages, and frontend/Worker integration. It is not a browser test.
- Separate Worker helper scripts test rate-limit and duplicate-reservation logic using a mocked Firebase fetch/ETag store. They do not prove deployed Worker/Firebase behaviour.
- The relevant GitHub Actions workflow exists, but this audit did not obtain a current passing run for this audit branch. No CI pass is claimed.

## Outstanding regression tests
1. Run all non-CT exam categories on desktop browser and Android Chrome: start, answer, navigate, mark/review, manual submit, result and explanation.
2. Verify timer expiry and automatic submission; reload/back/close/resume against the absolute deadline.
3. Verify repeated-attempt unseen-question behaviour and full-length fallback when the unseen pool is small.
4. Verify each sector/category routing from resource pages, including Odisha state filter and CT subject filter.
5. Test small-bank and requested-length edge cases; confirm no empty paper and accurate time/mark labels.
6. Test Hindi/English question and option rendering in a real browser.
7. CT 90/102 paper subject quota remains a separate content-classification blocker; do not alter labels or quotas merely to force target counts.

## Conclusion
Source-level architecture is present for routing, question/option shuffling, local draft/resume, deadline-based timing, marking, negative marking, and result review. **Mock Test regression is not complete** until browser/device tests and CI evidence are available. The previously user-reported CT mobile pass (timer, resume, submit, result) is retained as user-reported evidence only; it is not represented as an independently repeated test.

**No production changes or deployment performed.**
