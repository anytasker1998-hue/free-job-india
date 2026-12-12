# Combined question-bank duplicate scan — 12 Dec 2026

## Scope and method
Read-only scan of `assets/js/question-banks.js` on `main`. Parsed the top-level general `questions` array plus all 17 named exam banks. Compared normalized question stems (case-insensitive, Unicode NFKC, punctuation/spacing normalized). Also compared the text of the selected correct option. This is a candidate detector, not a final human duplicate adjudication.

## Structural count
- Banks/arrays scanned: 18
- Records parsed: 1,089
- Structural flags for missing stem, exactly-four-options rule, valid answer index (0–3), or missing explanation: 0

## Duplicate-candidate results
- Repeated normalized-stem groups: 27
- Records participating in those groups: 63
- Groups with the same normalized correct-option text across all members: 12
- Groups with differing normalized correct-option text: 15
- Groups with identical option sets (order-insensitive): 0

## Interpretation
The 27 groups are not 27 confirmed duplicate questions. Several stems are generic templates, such as “Choose the correctly spelt word”, “Choose the correct sentence”, and “Choose the correctly punctuated sentence”; the actual task/answer differs. Some repeated factual stems have the same correct answer despite option order changes, e.g. largest planet, Odisha capital, oxygen for respiration, and the SI unit of force. A repeated stem with different correct-option text needs manual review; it does not automatically mean one key is wrong because option sets and even the intended tested content may differ.

## Highest-priority manual review candidates
- `questions[1]` and `opscPrelimsQuestions[0]`: Odisha capital; same answer text, option ordering differs.
- `osscCglQuestions[17]` and `sscMtsQuestions[48]`: largest planet; same answer.
- `osscCglQuestions[20]` and `ctQuestions[114]`: antonym of transparent; same answer.
- `odishaPoliceQuestions[8]` and `railGroupDQuestions[3]`: essential gas for human respiration; same answer.
- `ctQuestions[7]` and `sscChslQuestions[38]`: 25% of 240; same answer.
- `odishaPoliceQuestions[6]` and `ctQuestions[181]`: 25% of 360; answer indices differ because options differ; both selected options need explicit recalculation.
- `sscCglQuestions[56]` and `sscChslQuestions[40]`: ratio 3:5, sum 64; answer indices differ due option ordering; correct numeric option needs direct check.
- `sscGdQuestions[4]` and `railNtpcQuestions[33]`: SI unit of force; same answer text, option ordering differs.
- `railAlpQuestions[17]` and `railTechnicianQuestions[18]`: unit of capacitance; same answer text, option ordering differs.
- `ibpsPoQuestions[26]` and `ibpsClerkQuestions[26]`: NPA expansion; same answer text; official-source certification remains a separate task.

## Limitations / next work
- This scan does not verify official recruitment answer keys or certify all factual claims.
- It does not replace a semantic duplicate review; near-duplicates with rephrased stems may not be detected.
- No question, answer, explanation, production code, Firebase data/rules, workflow, or deployment was changed.
- Continue with manual review of candidate groups, full arithmetic recalculation, official-source answer verification, CT/D.El.Ed syllabus distribution proposal, and remaining mock-test regression checks.
