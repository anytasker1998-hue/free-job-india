# Manual triage of 33 quantitative-screening extraction holds

Date: 12 Dec 2026
Source: `assets/js/question-banks.js` on `main`
Scope: The 33 records from the first 200 broad keyword candidates that did not produce a direct match under the simple numeric-text extraction heuristic.

## Outcome
- 33 extraction holds manually inspected.
- 21 are factual/conceptual or qualitative items incorrectly included by the broad keyword filter (including factual year/number references, science, geography, computer, railway and banking concepts).
- 12 are actual quantitative/math items; selected answer and explanation were manually checked for internal mathematical consistency.
- No definite wrong selected answer identified in this 33-record triage.
- This is not an official recruitment answer-key certification.

## Quantitative items manually resolved
- `osscCglQuestions[19]`: ₹1,500 less 10% = ₹1,350; adding 5% tax = ₹1,417.50; option 2.
- `ctQuestions[63]`: square perimeter = 4 × 9 = 36 cm; option 3.
- `ctQuestions[66]`: 9:35 a.m. to 12:10 p.m. = 2 h 35 min; option 2.
- `ctQuestions[125]`: 15% of 360 = 54; option 3.
- `ctQuestions[129]` and `ctQuestions[192]`: LCM(12,18) = 36; option 3 in both. Repeated concept/question across CT bank.
- `ctQuestions[193]`: √169 = 13; option 3.
- `sscCglQuestions[57]`: successive discounts 10% and 20% leave 72% of original price; equivalent discount 28%; option 1.
- `sscChslQuestions[21]`: √1,444 = 38; option 3.
- `sscChslQuestions[42]`: √144 = 12; option 3.
- `sscMtsQuestions[1]`: 144 ÷ 12 = 12; option 3.
- `sscMtsQuestions[32]`: 9 × 8 = 72; option 2.
- `sscMtsQuestions[39]`: 7 × 8 = 56; option 3.
- `sscGdQuestions[46]`: 8 × 9 = 72; option 2.
- `ibpsPoQuestions[41]`: 100 × 1.25 × 0.80 = 100; no net change; option 3.
- `sbiPoQuestions[0]`: 100 × 1.20 × 0.80 = 96; net 4% decrease; option 3.

## Non-quantitative false positives
The remaining records are factual or qualitative items, not arithmetic checks. Examples include Utkal Sammilani founding year, oxygen/respiration, crime-scene perimeter, Piaget stage, stomata, largest/smallest state/continent, ALU, seismograph, first Indian passenger train, speedometer, Station Master duties, and CRR lending effect. The keyword scan captured some because of dates/numbers or generic filter terms.

## Extraction limitation
The previous automated comparison was overly simplistic: it extracted the first number in the selected option and the last number after tokens such as '=' or 'is'. This caused false holds for square roots, percentages split across steps, time durations, and options expressed as text. This manual triage resolves the extraction mismatches; it does not independently certify all source facts.

## Production safety
Read-only review only. No question bank, answer, explanation, production code, Firebase data/rules, workflow or deployment was changed.
