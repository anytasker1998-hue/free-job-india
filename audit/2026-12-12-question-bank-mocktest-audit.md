# Free Job India — Combined Question Bank & Mock Test Audit

Audit date: 2026-12-12  
Base branch: main  
Working branch: audit-question-banks-mocktests-2026-12-12

## Scope and safety

This is a preliminary static audit of the current `main` branch. It does not change published question content or the live site. Do not treat static checks as factual/source verification or as a browser-based regression test.

## Confirmed inventory

- 18 exported question-bank arrays are present.
- Total question records: 1,089.
- CT/D.El.Ed array currently contains 217 records. This does not match the earlier reported figure of 136; reconcile whether 136 referred to a subset, a previous version, or a requested syllabus target before editing.
- All 1,089 records have non-empty question text, four non-empty options, an in-range integer answer index, and a non-empty explanation in the current static parse.
- The current code has a static exact-duplicate validator, but it does not detect semantically repeated stems with changed options or wording.

## Duplicate findings (candidate list; human review required)

Normalization: lowercase, Unicode normalization, punctuation/whitespace normalization; English stem portion before the bilingual separator was used.

- 52 repeated English question-stem groups were detected across banks.
- 42 groups remain after excluding common generic templates such as “choose the synonym”, “correctly spelt”, and “fill in the blank”.
- 9 groups have the same normalized stem and same normalized option set in more than one record.
- These are candidates, not automatic deletion instructions. Review bank-specific exam relevance and ensure each replacement is unique and correct before changing anything.

## Explanation findings

- No blank explanations were detected in the 1,089 records.
- 345 explanations are shorter than 120 characters; short length alone is not proof of an error.
- The requested 583 explanation fact-check scope remains open. Each item needs concept/answer verification and an appropriate authoritative reference; no source verification is claimed by this static audit.

## CT/D.El.Ed classification signal

The current JavaScript classifies the 217 CT records using keyword heuristics. A preliminary pass yielded:
- Odia: 53
- English: 17
- Mathematics: 30
- Pedagogy: 43
- EVS: 35
- Social studies: 18
- Reasoning: 21

These are heuristic counts only. Subject allocation must be checked against the current SCERT Odisha syllabus / admission brochure and the intended exam blueprint before changes.

## Mock Test code inspection

The current `assets/js/main.js` contains implementations for:
- Per-exam question pools and exam patterns.
- Question and option shuffling.
- Saved drafts in localStorage, including answers, marked questions, current index, and deadline.
- Resume prompt for an unexpired saved attempt.
- Timer countdown and automatic submission.
- Manual submission and score calculation.
- Negative-marking calculation in the final score.

This confirms code paths exist, not that they pass real-device tests. Browser/device regression tests remain outstanding for every exam category, including reload/resume, expiry, auto-submit, manual submit, randomization, negative marking, and result review.

## Required next steps before any live merge

1. Build a reviewed duplicate register and replace only confirmed duplicates with syllabus-relevant unique questions.
2. Reconcile the CT count (217 current vs 136 previously reported) and validate all subject tags against the official syllabus.
3. Verify all 1,089 answer keys, with special attention to the 583 requested explanations and all calculation-based questions.
4. Attach authoritative references for changeable/current-affairs and recruitment-specific facts; do not rely on generic explanations as evidence.
5. Run automated structural tests and browser-based regression tests for all mock-test banks.
6. Preserve the 1,089 total and all 18 banks unless a user-approved, explicitly documented reason requires otherwise.
7. Open a PR only after the combined corrections and tests are ready. Do not merge/deploy until all checks pass.

## Current result

Preliminary static audit complete. Content fact-check, duplicate replacement, syllabus verification, and real browser/device testing are not yet complete. No live content or production code has been changed by this audit.
