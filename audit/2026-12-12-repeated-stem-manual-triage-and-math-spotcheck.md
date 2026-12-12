# Repeated-stem manual triage and arithmetic spot-check — 12 Dec 2026

## Scope
Follow-up to the automated scan of all 1,089 records in 18 arrays in `assets/js/question-banks.js`. The 27 normalized repeated-stem groups (63 records) were triaged by comparing the actual question intent, options, and selected answer text. This was a manual content-level screen, not an official recruitment answer-key certification.

## Repeated-stem triage
- 27 repeated-stem groups screened.
- 12 groups have the same normalized selected-answer text across all records.
- 15 groups have differing selected-answer text; this often reflects generic prompt templates (spelling, grammar, punctuation) with different words/sentences and is not evidence of a wrong key.
- No group has an identical option set across all records (order-insensitive comparison).
- The repeated-stem detector therefore flags content-review candidates, not 27 confirmed duplicate records.

## Numeric repeated-stem checks
- `odishaPoliceQuestions[6]` and `ctQuestions[181]`: 25% of 360. Recalculation: 360 ÷ 4 = 90. Both selected 90; answer is consistent.
- `ctQuestions[27]` and `sscChslQuestions[40]`: ratio 3:5, sum 64. Total parts = 8; one part = 8; smaller part = 24. Both selected 24; answer is consistent.
- `ctQuestions[7]` and `sscChslQuestions[38]`: 25% of 240. 240 ÷ 4 = 60. Both selected 60; answer is consistent.
- `ctQuestions[7]` is not the same record as the separate 25%-of-360 pair above.

## Other repeated factual concepts
The scan includes recurring basic facts (e.g. Odisha capital, largest planet, oxygen for respiration, SI unit of force, unit of capacitance, largest state by area). In the reviewed examples, the selected answer text is consistent despite option ordering or bilingual formatting. Repetition across separate exams is not automatically an error, but the question bank may benefit from variety.

## Separate known content-quality issue
- `ctQuestions[122]`: the stem asks for the odd one out in 9, 16, 25, 36, 48, but the options omit 25. The intended answer 48 is still distinguishable, but the option set is incomplete. No production edit made.

## Math audit scope clarification
A broad keyword scan finds 239 numeric-option/question candidates, but this includes non-math factual questions and sequence/reasoning items. It is not valid to label all 239 as arithmetic without classifying them individually. This report verifies the repeated numeric examples above only; the full quantitative-bank recalculation remains open.

## Production safety
No question, option, answer index, explanation, source file, Firebase data/rules, workflow, or deployment was changed. Findings are on the audit branch only.
