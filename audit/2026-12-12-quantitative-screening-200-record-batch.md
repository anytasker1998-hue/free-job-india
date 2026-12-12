# Quantitative-question screening — 200-record batch (12 Dec 2026)

## Scope
Screened the first 200 records selected by a broad quantitative/reasoning keyword filter from the 1,089-question bank file on `main`. The filter is intentionally broad and includes some non-arithmetic reasoning/factual records; therefore this is a triage batch, not a claim that all 200 are arithmetic questions.

## Results
- Candidate records screened: 200
- Selected option's numeric value matched the final explicit numeric result extracted from the explanation: 167
- Records not matching this simple extraction check or without a directly extractable numeric result: 33

## Important interpretation
The 33 are **HOLD for manual review**, not confirmed wrong answers. The simple extractor can fail on:
- explanations with multiple intermediate calculations;
- time, ratio, fraction, series and geometry wording;
- bilingual text or units;
- questions that are not arithmetic despite numeric words or digits;
- option labels whose displayed text contains more than one number.

Likewise, the 167 matches are preliminary consistency checks against the explanation text, not official answer-key certification. They do not independently prove the explanation itself is correct.

## Next action
Manually classify the 33 HOLD candidates, then continue with the remaining quantitative candidates. Official recruitment answer keys and source citations remain a separate verification stage.

## Safety
Read-only review. No production questions, answer keys, explanations, website code, Firebase rules/data, workflows, or deployments were changed.
