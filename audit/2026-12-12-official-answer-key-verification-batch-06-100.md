# Official Answer-Key Verification — Batch 06 (100 questions)

Date: 12 December 2026  
Branch: `audit-question-banks-mocktests-2026-12-12`  
Scope:
- `sscChslQuestions[23..49]` = 27
- `sscMtsQuestions[0..49]` = 50
- `sscGdQuestions[0..22]` = 23
- Total = 100 unique records.

## Result
- All 100 question records were inspected.
- All 100 have a non-empty stem, exactly four options, a valid integer answer index (0–3), and a non-empty explanation.
- No definite incorrect answer key was identified in this batch.
- Quantitative items were independently recalculated; the selected options matched the calculations.
- No question-bank records were edited; this is an audit-only report.

## Numerical checks (examples)
- CHSL[23]: 18% of 250 = 45.
- CHSL[32]: 180 km ÷ 3 h = 60 km/h.
- CHSL[37]: ₹500 less 10% (₹50) = ₹450.
- CHSL[39]: SI = ₹1,000 × 5 × 2 ÷ 100 = ₹100.
- CHSL[40]: ratio 3:5, sum 64 → 8 parts, one part 8, smaller number 24.
- CHSL[41]: (8+12+16+20) ÷ 4 = 14.
- MTS[11]: clock angle at 3:00 = 90°.
- MTS[15]: 3/5 of 150 = 90.
- MTS[20]: 17 × 6 = 102.
- MTS[37]: sequence terms n(n+1), next 6×7 = 42.
- MTS[46]: 150 km ÷ 3 h = 50 km/h.
- GD[1]: 3-4-5 right triangle gives 5 km.
- GD[6] and GD[22]: 8 × 6 = 48 worker-days.
All selected answer options matched these calculations.

## Primary-source verification
- CHSL[49] / constitutional office references in the banks: Constitution Article 89 states that the Vice-President is ex-officio Chairman of the Council of States. Official Constitution text, Legislative Department / India Code: https://www.indiacode.gov.in/bitstream/123456789/16124/1/the_constitution_of_india.pdf
- MTS[?] constitutional amendment question in this bank set: Article 368 is the provision for Parliament's power and procedure to amend the Constitution. Official India Code Constitution text: https://indiacode.gov.in/server/api/core/bitstreams/2bd776ff-891e-444c-9344-f63df7b299fc/content
- GD[8]: Meerut is the accepted starting point of the major 1857 uprising; date and historical framing are consistent with standard historical accounts. This was not an answer-key challenge against a specific SSC final key.

## Duplicate and quality notes (not wrong keys)
1. CHSL[40] repeats the same ratio-and-sum problem as the earlier `sscCglQuestions[56]` (3:5, total 64, smaller number 24). This is a cross-bank duplicate; answer remains correct.
2. MTS[12] and MTS[17] both ask 15% of 200 = 30 (duplicate).
3. MTS[31] and MTS[42] both ask the doubling sequence 5, 10, 20, 40, next 80 (duplicate).
4. GD[6] and GD[22] both ask 8 workers × 6 days = 48 worker-days (duplicate).
5. Several MTS/CHSL questions repeat elementary arithmetic formats or vocabulary templates. These are variety concerns, not evidence of wrong answer keys.
6. GD[8] asks where the 1857 uprising began; “Meerut” is correct for the major uprising, though the wording could specify “the major uprising of 1857” for historical precision.

## Coverage and limitations
This is a static review of the 100 specified records, with direct calculation for numerical items and primary-source checks for the cited constitutional/historical facts. It is not a claim that each item was compared against a currently published SSC final answer-key PDF. The batch contains no definite answer-key correction requiring a production change.

## Batch accounting
- Previously completed: 500 / 1,089
- This batch: 100
- Cumulative: 600 / 1,089 (55.1%)
- Production question-bank data, main branch, Firebase rules, and deployment were not changed.
