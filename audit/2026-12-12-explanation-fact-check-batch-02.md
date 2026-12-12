# 2026-12-12 Explanation Fact-Check — Batch 02

Branch: `audit-question-banks-mocktests-2026-12-12`  
Source: `assets/js/question-banks.js`  
Scope: `osscCglQuestions[6..25]` (20 explanations). Static fact-check, bilingual review where present, and independent recalculation of quantitative explanations. No source question was edited and nothing was deployed.

## Result

- **20/20 explanations reviewed.**
- 19 explanations and answer keys passed without issue.
- **1 question wording issue found:** `osscCglQuestions[22]` says “official languages” where it should say “scheduled languages”. The answer index Eighth Schedule is correct; the current explanation is broadly correct but should use the precise constitutional term.
- No arithmetic or answer-option mismatch was found in this batch.
- Recommended wording correction only; not applied because source edits have not been authorized.

## Item-by-item review

| Index | Topic | Result | Review note |
|---|---|---|---|
| 6 | Train speed (180 m / 9 s) | Pass | 20 m/s = 72 km/h; option index correct. |
| 7 | Average and sum | Pass | 16 × 8 = 128; option index correct. |
| 8 | 15% profit | Pass | ₹640 × 1.15 = ₹736; option index correct. |
| 9 | Antonym: Expand | Pass | Contract is the correct opposite; Hindi agrees. |
| 10 | Direction sense | Pass | North plus east displacement gives north-east; Hindi agrees. |
| 11 | Scurvy | Pass | Vitamin C deficiency is the established cause; Hindi agrees. |
| 12 | 40% of a number | Pass | 160 ÷ 0.40 = 400; option index correct. |
| 13 | Finance Commission | Pass | Article 280 assigns tax-sharing recommendations to the Finance Commission; Hindi agrees. |
| 14 | 42nd Amendment nickname | Pass | “Mini Constitution” is the widely used nickname; explanation correctly attributes it to the Act's broad changes. |
| 15 | Average speed | Pass | 120 km ÷ 2 h = 60 km/h; option index correct. |
| 16 | RBI headquarters | Pass | RBI Central Office was moved permanently to Mumbai in 1937; Hindi agrees. |
| 17 | Largest planet | Pass | Jupiter is largest by diameter and mass; NASA confirms it is the largest planet. |
| 18 | Ratio | Pass | Total 8 parts; one part 8; a = 24; option index correct. |
| 19 | Discount then tax | Pass | ₹1,500 less 10% = ₹1,350; 5% tax = ₹67.50; final ₹1,417.50. |
| 20 | Antonym: Transparent | Pass | Opaque is the correct antonym. |
| 21 | Average and sum | Pass | 24 × 5 = 120; option index correct. |
| 22 | Eighth Schedule | **Wording correction recommended** | Eighth Schedule lists “Scheduled Languages”, not “official languages” as a constitutional category. Change the question stem to “Which Schedule of the Constitution lists the Scheduled Languages?” The answer remains Eighth. |
| 23 | Ratio split | Pass | 75 ÷ 5 = 15 per part; smaller part = 30; option index correct. |
| 24 | Median | Pass | Ordered set's middle value is 9; option index correct. |
| 25 | Article 368 | Pass | Article 368 concerns Parliament's power and procedure to amend the Constitution; answer index correct. |

## Recommended wording-only correction

Current:
> Which schedule of the Constitution contains the list of official languages?

Recommended:
> Which Schedule of the Constitution lists the Scheduled Languages?

Explanation may be tightened to:
> The Eighth Schedule of the Constitution lists the 22 Scheduled Languages. / संविधान की आठवीं अनुसूची में 22 अनुसूचित भाषाएँ सूचीबद्ध हैं।

## Source register

- Legislative Department, Constitution of India — Article 280 / Finance Commission: https://www.legislative.gov.in/static/uploads/2025/08/b9a933fb88c0a5afba254256bc55a3f0.pdf
- Finance Commission of India, Constitutional Provisions: https://fincomindia.nic.in/constitutional-provisions
- Legislative Department, Constitution of India — Eighth Schedule: https://www.legislative.gov.in/static/uploads/2025/08/7af1daa22d65f9d04c00ae9b9aa5a799.pdf
- Legislative Department, Constitution of India — Article 368: https://www.legislative.gov.in/static/uploads/2025/07/359f70a69695affb9d72f8393102bd2e.pdf
- RBI, About Us (Central Office moved to Mumbai in 1937): https://www.rbi.org.in/scripts/AboutUsDisplay.aspx
- NASA, Planet Sizes and Locations: https://science.nasa.gov/solar-system/planets/planet-sizes-and-locations/

## Limitations

- This batch checks 20 explanation texts and answer-option alignment only.
- The 1,089-answer official-source audit remains separate; static calculation checks do not replace official-source verification.
- No question-bank source, production branch, Firebase rules, or live website was modified.
