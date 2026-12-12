# Quantitative candidate continuation — remaining 50 records (12 Dec 2026)

## Scope
Continued the same broad keyword scan after the first 200 candidates. The scan returned 250 candidates total, so only 50 remained in this filter. The 50 are mixed quantitative, reasoning, and incidental factual matches.

## Results
- Remaining candidates screened: 50
- 43 selected-option numeric values matched the final explicit numeric result extracted from the explanation.
- 7 did not produce a direct numeric match and were manually triaged:
  - `sbiPoQuestions[11]`: mixture replacement concept; correct qualitative outcome is milk quantity decreases.
  - `sbiPoQuestions[30]`: ratio 5:7, total 96; B's share = 96 × 7/12 = 56. Selected option 56 is correct.
  - `sbiClerkQuestions[50]`: NEFT fact question, not arithmetic.
  - `sharedPracticeQuestions[32]`: Earth mantle fact question, not arithmetic.
  - `sharedPracticeQuestions[43]`: largest Indian state by area, not arithmetic.
  - `sharedPracticeQuestions[44]`: smallest continent by area, not arithmetic.
  - `sharedPracticeQuestions[53]`: CRR/bank lending concept, not arithmetic.

## Combined scan status
- Broad keyword candidates: 250.
- First 200: 167 direct numeric matches; 33 extraction holds.
- Remaining 50: 43 direct numeric matches; 7 extraction holds, all manually classified above.
- The 250-candidate scan is now exhausted. It is not a complete mathematical audit of all 1,089 records because the keyword filter may miss math questions phrased without these terms and includes non-math false positives.

## Interpretation and next work
Numeric matching is a preliminary consistency check against explanation text, not independent recomputation or official answer-key certification. The 33 holds from the first 200 still require manual review. A separate full-file scan is needed to identify math questions missed by the broad filter, then calculate each question independently and check ambiguous answer keys.

## Safety
Read-only audit. No production question, option, answer, explanation, source code, Firebase data/rules, workflow, or deployment was changed.
