# Manual duplicate-candidate review — Batch 43

Date: 12 Dec 2026
Branch: audit-question-banks-mocktests-2026-12-12
Source inspected: `assets/js/question-banks.js` on `main`
Method: manually compared 10 repeated-stem groups from the 1,089-record scan, including selected option text and option ordering. This is a content-duplication review, not a certification against recruitment-board final answer keys.

## Results

| Candidate group | Records | Finding |
|---|---|---|
| Odisha capital | `questions[1]`, `opscPrelimsQuestions[0]` | Same fact and same answer (Bhubaneswar); option order/language differs. Duplicate content; both keys agree. |
| CPU full form | `questions[6]`, `sscMtsQuestions[44]` | Same question and same selected answer (Central Processing Unit). Exact content repeat. |
| Largest planet | `osscCglQuestions[17]`, `sscMtsQuestions[48]` | Same fact and same answer (Jupiter); option order differs. NASA confirms Jupiter is the largest planet. |
| Antonym of transparent | `osscCglQuestions[20]`, `ctQuestions[114]` | Same vocabulary item and answer (Opaque); bilingual punctuation differs. |
| Odisha capital (police/CT) | `odishaPoliceQuestions[3]`, `ctQuestions[141]` | Same question and same answer (Bhubaneswar); option order differs. |
| 25% of 360 | `odishaPoliceQuestions[6]`, `ctQuestions[181]` | Both selected options resolve to 90 despite answer indices 2 and 1. Recalculation: 360 × 0.25 = 90. |
| Essential gas for respiration | `odishaPoliceQuestions[8]`, `railGroupDQuestions[3]` | Same concept and answer (Oxygen); option order differs. |
| 25% of 240 | `ctQuestions[7]`, `sscChslQuestions[38]` | Same question and answer (60). Recalculation: 240 ÷ 4 = 60. |
| Plant part absorbing water | `ctQuestions[9]`, `sscMtsQuestions[33]` | Same question and answer (Root); exact concept repeat. |
| First President of India | `ctQuestions[138]`, `sscCglQuestions[3]` | Same question and answer (Dr. Rajendra Prasad); option order and punctuation differ. President of India official profile confirms first President. |

## Tally
- Candidate groups manually reviewed: 10
- Records in those groups: 20
- Same-concept repeats: 10
- Different selected-answer conflict: 0
- Confirmed wrong answer keys: 0
- Arithmetic checks: 2, both correct
- Production edits: 0

## Recommended disposition
These are cross-bank repeated questions rather than evidence of incorrect answer keys. For variety, consider replacing one copy of each repeated concept with a different question during a separately approved content revision. Do not delete or change production records as part of this audit. Keep answer-index values as-is: the options are ordered differently in some records, but their selected answer text is consistent.

## Sources
- NASA, Jupiter is the largest planet: https://sma.nasa.gov/sma-disciplines/planetary-protection/
- Office of the President of India, Dr. Rajendra Prasad profile: https://presidentofindia.nic.in/dr-rajendra-prasad-served-profile

## Safety boundary
Read-only review only. No production source, question, answer, explanation, Firebase data/rules, workflow, or deployment was changed.
