# Batch 2 — Mock Test Regression Audit (follow-up)

**Date:** 12 December 2026  
**Repository:** `anytasker1998-hue/free-job-india`  
**Audit branch:** `audit-question-banks-mocktests-2026-12-12`  
**Production baseline inspected:** main commit `1e43fcf72322e557dc3b1ab4bfcd1bbd23d36c57`.

## Scope and safety

Read-only source review of the current main-branch mock-test implementation and automated guard coverage. No production code, question-bank records, Firebase rules, Cloudflare configuration/secrets, or deployment was changed.

## Current implementation verified in source

- Exam/category pools cover general practice, CT/D.El.Ed, Odisha exams, SSC, Railway and banking categories.
- Resource-page practice routing maps supported category IDs to the relevant sector and dispatches the sector change before the exam-category change; Odisha routing sets the Odisha state filter.
- Exam question selection uses per-exam/per-subject history in localStorage, prefers unseen questions, resets only after exhaustion, and tops up from seen questions when the remaining unseen pool is too small for a full paper.
- Question order and option order are independently shuffled. The answer index is remapped to the shuffled option order.
- Drafts use a versioned per-exam key and store the paper, answers, review flags, current question index and absolute deadline. Restore validation checks paper membership, question shape, answer values, flags, index and future deadline.
- Drafts save on answer selection, palette navigation, next/previous navigation and review marking.
- Manual submit requires confirmation; cancelling keeps the attempt. A completion guard prevents timer/manual-submit double completion.
- Timer calculation uses an absolute deadline and checks it every 250 ms; when remaining time reaches zero it auto-submits.
- Result calculation separates correct, wrong and blank answers, applies negative marking only to wrong answers, and provides explanations and an incorrect/unanswered-only review filter.
- CT full mock uses a 90-minute allocation when at least 90 questions are selected. The current code includes weighted subject-bucket allocation.

## Latest-main change reviewed

Between the previously tested main commit `52a0a1c966af38440ce65dea16f2a61c458a1d21` and current main commit `1e43fcf72322e557dc3b1ab4bfcd1bbd23d36c57`, the mock-related `assets/js/main.js` change adds a largest-remainder weighted quota allocator for CT full mocks. It assigns weights across Teaching Aptitude, Odia, English, Maths, Science/EVS, the combined EGA+Social pool, and Reasoning. When a bucket lacks enough questions, remaining places are filled from other available buckets.

This improves distribution, but the combined Education & General Awareness + Social Science pool still cannot guarantee their separate official quotas. The current CT question classification imbalance remains a content issue; this code change does not resolve misclassified questions.

## Automated evidence

The existing current-main guard workflow run [48945200912](https://github.com/anytasker1998-hue/free-job-india/actions/runs/48945200912) passed its `guard-tests` job and “Run Worker security guard tests” step. Its source assertions cover:
- Draft restore validation and persistence across navigation.
- Manual-submit cancellation and one-time completion.
- Absolute-deadline auto-submit and draft cleanup.
- Result/negative-marking/review behaviour after option shuffle.
- Per-exam unseen history and reset-on-exhaustion.
- Mobile layout/touch-target source requirements, keyboard skip link and visible focus.
- Resource practice routing and lazy question-bank loading.

**Freshness caveat:** that successful guard run was against the earlier main commit `52a0a1c...`. Current main is `1e43fcf...`; the intervening mock-related frontend change is the CT weighted allocator described above. No newer guard run for the latest main commit was found in the Actions run list inspected. Therefore the old passing run is not represented as a fresh test of the latest commit.

The question-bank structural workflow [48951585553](https://github.com/anytasker1998-hue/free-job-india/actions/runs/48951585553) passed, but it validates question-bank structure and is not a mock-test browser test.

## Source-level observations / follow-up candidates

1. **CT quota limitation:** EGA and Social Science remain combined in one pool; a separate 5/15 split cannot be guaranteed until the source bank and tags are corrected using the current official syllabus.
2. **Language toggle after result:** the current result-refresh handler calls the completion renderer again after changing language. This appears to re-render the result, but also repeats completion-side effects such as the completion analytics event and history write. Treat as a low-priority telemetry/idempotency candidate; no edit made.
3. **Real browser behaviour remains unverified:** source assertions do not prove localStorage behaviour on Android storage pressure, actual browser-tab suspension, real timer auto-submit, back/refresh resume, audio, screen-reader or keyboard usability.
4. **Device coverage:** the user's earlier CT/D.El.Ed Android pass (timer, resume, submit and result) is retained as user-reported evidence only; it was not independently repeated here.

## Regression checklist still open

- [ ] Android Chrome: start, answer, next/previous, palette, mark for review, manual submit, result and explanation for each non-CT exam family.
- [ ] Desktop browser: same core lifecycle for representative SSC, Railway, banking and Odisha exams.
- [ ] Timer expiry and automatic submission; verify after backgrounding/suspending the tab.
- [ ] Back, refresh and reopen: resume saved answers before deadline; reject expired/corrupt drafts.
- [ ] Repeated attempts: unseen-question preference, exhaustion reset and full-length fallback.
- [ ] Hindi/English question, option and result rendering; test language toggle before and after submission.
- [ ] Small-bank / selected-length boundaries and displayed marks/time.
- [ ] Keyboard focus, touch targets and screen-reader semantics on actual devices.

## Status

**Batch 2 source audit: completed. Mock Test regression: not yet fully passed.** Automated source guards have passed on an earlier main snapshot; real browser/device E2E and a fresh guard run against the latest main commit remain outstanding. The user-reported CT mobile pass is not an independently verified test.

No production changes or deployment performed.
