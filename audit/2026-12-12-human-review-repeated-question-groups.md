# Human review of repeated question-stem groups — 12 Dec 2026

## Scope
Compared all 1,089 question records across 18 banks on branch `audit-question-banks-mocktests-2026-12-12`. Grouped normalized repeated stems and reviewed each group's actual subject/fact, options, and answer index. This is a content audit only; no question data was changed.

## Result
- 27 repeated-stem groups were found (some groups contain 3 or 9 records).
- 21 groups repeat a specific factual, conceptual, or numerical question and are cross-bank duplicate-content candidates.
- 6 groups are generic task templates (e.g. “Choose the correctly spelt word”, “Choose the grammatically correct sentence”, “Choose the correctly punctuated sentence”). They test different words/sentences and are **not** duplicates by themselves.
- Same stem does not always mean identical option arrays: option order, language presentation, and distractors vary. A correct answer index can therefore differ. Do not copy answer indices across banks.

## Repeated content candidates (21 groups)
1. `questions[1]` ↔ `opscPrelimsQuestions[0]`: capital of Odisha.
2. `questions[6]` ↔ `sscMtsQuestions[44]`: full form of CPU.
3. `opscPrelimsQuestions[18]` ↔ `ibpsPoQuestions[6]`: repo rate meaning (minor stem wording difference; same concept).
4. `opscPrelimsQuestions[29]` ↔ `ctQuestions[97]`: city where Odisha Legislative Assembly is located.
5. `osscCglQuestions[17]` ↔ `sscMtsQuestions[48]`: largest planet in Solar System.
6. `osscCglQuestions[20]` ↔ `ctQuestions[114]`: antonym of transparent.
7. `odishaPoliceQuestions[3]` ↔ `ctQuestions[141]`: capital of Odisha (third occurrence of same fact across bank set).
8. `odishaPoliceQuestions[6]` ↔ `ctQuestions[181]`: 25% of 360.
9. `odishaPoliceQuestions[8]` ↔ `railGroupDQuestions[3]`: gas essential for human respiration.
10. `ctQuestions[7]` ↔ `sscChslQuestions[38]`: 25% of 240.
11. `ctQuestions[9]` ↔ `sscMtsQuestions[33]`: plant part that absorbs water from soil.
12. `ctQuestions[138]` ↔ `sscCglQuestions[3]`: first President of India.
13. `sscCglQuestions[54]` ↔ `sscMtsQuestions[31]` and `sscMtsQuestions[42]`: next term in 5, 10, 20, 40 sequence (three records).
14. `sscCglQuestions[56]` ↔ `sscChslQuestions[40]`: smaller number for ratio 3:5 with sum 64.
15. `sscCglQuestions[67]` ↔ `sharedPracticeQuestions[22]`: blood cells involved in clotting.
16. `sscCglQuestions[94]` ↔ `sharedPracticeQuestions[43]`: Indian state with largest area.
17. `sscCglQuestions[96]` ↔ `railGroupDQuestions[16]`: metal liquid at ordinary room temperature.
18. `sscChslQuestions[18]` ↔ `railGroupDQuestions[1]`: 3/5 of 250.
19. `sscGdQuestions[4]` ↔ `railNtpcQuestions[33]`: SI unit of force.
20. `railAlpQuestions[16]` ↔ `railAlpQuestions[30]`: device converting mechanical energy to electrical energy (same generator concept).
21. `railAlpQuestions[17]` ↔ `railTechnicianQuestions[18]`: unit of capacitance.

## Generic repeated templates — not duplicates without same tested content
- “Choose the correctly spelt word” appears in several banks, but the target word and options differ.
- “Choose the grammatically correct sentence” appears with different sentences.
- “Choose the correctly punctuated sentence” appears with different sentences.
- Similar spelling templates in SSC CGL/CHSL/OSSC/IBPS/SBI are not duplicates when the tested word differs.

## Additional cross-wording similarity candidates
- Kidney/blood-filtration questions in `sscGdQuestions[17]`, `railGroupDQuestions[33]`, and `sharedPracticeQuestions[25]` test essentially the same organ/function; review as a likely repeated concept despite different wording.
- Similar LCM/HCF, rectangle, percentage, and electrical-instrument questions are often distinct numerical or technical targets; similarity alone is not grounds to delete.
- `ctQuestions[26]` and `ctQuestions[188]` both ask the year of the Kalinga War and should be treated as a duplicate-content candidate even though wording differs.

## Answer-index caution
Some repeated prompts have options in different orders, and several banks use different distractors. Each answer index was assessed in its own option array. Never align answers by index alone.

## Recommendation
- Retain the records until the owner approves any deduplication.
- If deduplication is approved later, prefer retaining the best bilingual version and its own validated options/explanation; preserve exam-bank coverage where intentional.
- Add a CI warning for repeated normalized stems, but keep it as a warning rather than failing all generic templates.

**Status:** Human review of repeated-stem groups complete for this pass. No production edits or question deletions made.
