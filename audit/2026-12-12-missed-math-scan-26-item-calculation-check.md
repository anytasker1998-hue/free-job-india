# Missed-math scan and independent calculation spot-check

Date: 12 Dec 2026
Source: `assets/js/question-banks.js` on `main`
Scope: Full 1,089-record scan for calculation/number-operation wording not caught by the original broad keyword expression.

## Scan result
- Records scanned: 1,089 across 18 question arrays.
- Additional keyword/phrase candidates missed by the first filter: 42.
- The 42 are mixed: arithmetic/algebra/geometry/unit conversion/work-rate items plus factual questions whose wording contains counts or numbers.
- Therefore, the initial 250-candidate filter was not a complete maths inventory.

## Independently recalculated quantitative items
The following missed-filter items were recalculated from the stem and compared with the selected option:

| Record | Independent calculation | Selected option | Result |
|---|---|---|---|
| `ctQuestions[71]` | 2³ × 2² = 2⁵ = 32 | 32 | PASS |
| `ctQuestions[73]` | x + 7 = 19 → x = 12 | 12 | PASS |
| `ctQuestions[127]` | 3x − 7 = 20 → x = 9 | 9 | PASS |
| `ctQuestions[186]` | 9 × 8 = 72 | 72 | PASS |
| `ctQuestions[196]` | Triangle angle sum = 180° (Euclidean plane) | 180° | PASS |
| `sscCglQuestions[34]` | 15×8 = 120 worker-days; 120÷10 = 12 days | 12 days | PASS |
| `sscCglQuestions[51]` | 72÷9 = 8 | 8 | PASS |
| `sscCglQuestions[62]` | 20×21÷2 = 210 | 210 | PASS |
| `sscCglQuestions[74]` | Sum 1…n = n(n+1)/2 | n(n+1)/2 | PASS |
| `sscCglQuestions[84]` | (6−2)×180° = 720° | 720° | PASS |
| `sscChslQuestions[15]` | 45×8 = 360 words | 360 | PASS |
| `sscChslQuestions[18]` | (250÷5)×3 = 150 | 150 | PASS |
| `sscChslQuestions[35]` | Triangle angle sum = 180° | 180° | PASS |
| `sscMtsQuestions[9]` | 2.5×60 = 150 minutes | 150 | PASS |
| `sscMtsQuestions[23]` | 3×60 = 180 minutes | 180 | PASS |
| `sscGdQuestions[6]` | 8×6 = 48 worker-days | 48 | PASS |
| `railGroupDQuestions[1]` | (250÷5)×3 = 150 | 150 | PASS |
| `railGroupDQuestions[24]` | 1 cm = 10 mm | 10 | PASS |
| `railGroupDQuestions[28]` | A triangle has 3 angles | 3 | PASS |
| `railGroupDQuestions[40]` | 60×60 = 3,600 seconds | 3,600 | PASS |
| `railGroupDQuestions[43]` | 2⁵ = 32 | 32 | PASS |
| `railGroupDQuestions[45]` | 1 kg = 1,000 g | 1,000 | PASS |
| `railGroupDQuestions[48]` | Standard day = 24 hours | 24 | PASS |
| `railGroupDQuestions[49]` | Calendar year = 12 months | 12 | PASS |
| `sbiClerkQuestions[5]` | 9×8 = 72 worker-days | 72 | PASS |
| `sharedPracticeQuestions[1]` | 8×14+3 = 115 | 115 | PASS |

## Other numerical/factual candidates
The remaining scan hits include counts and factual items (Parliament houses, assembly seats, heart chambers, state/continent counts, leap-year days, dozen, metres per kilometre, engine revolutions, series resistance rule, MPC membership, GDP definition, etc.). They are not all mathematical calculations and need subject-specific source verification rather than being treated as maths errors.

## Findings
- Quantitative missed-filter subset checked above: 26 items; all selected options agree with the independent calculation or standard mathematical relation.
- No definite wrong answer found in this subset.
- This does not establish that all 1,089 answer keys have been verified against official recruitment answer keys. Source certification remains a separate task.
- Repeated concepts spotted in this wider scan include triangle angle sum across CT/CHSL/Railway banks and 3/5 of 250 across CHSL/Railway banks. These are concept repeats, not necessarily duplicate records.

## Production safety
Read-only audit. No question bank, answer, explanation, code, Firebase data/rules, workflow, or deployment changed.
