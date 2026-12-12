# 2026-12-12 Explanation Fact-Check — Batch 07 (100 unique records)

Branch: `audit-question-banks-mocktests-2026-12-12`  
Source: `assets/js/question-banks.js`  
Scope:
- `opscPrelimsQuestions[44..49]` — 6 records
- `osscCglQuestions[0..5]` and `osscCglQuestions[35..49]` — 21 records
- `sscCglQuestions[0..72]` — 73 records

## Result

- **100 unique explanation records reviewed.**
- All 100 selected answer indices match the correct option.
- Quantitative explanations were independently recalculated.
- English grammar, vocabulary and spelling explanations were checked against standard usage.
- No definite factual or calculation error identified in this batch.
- No source data changed; report only. No production deployment or Firebase changes.

## Coverage summary

### OPSC Prelims — 6 records

| Index | Topic | Result |
|---|---|---|
| 44 | State Election Commission; Article 243K | Pass |
| 45 | Habeas Corpus and personal liberty | Pass |
| 46 | Directive Principles; Part IV | Pass |
| 47 | Oxygen release in photosynthesis | Pass |
| 48 | GDP definition | Pass |
| 49 | Utkal Sammilani and Odia movement | Pass |

### OSSC CGL — 21 records

| Index range | Topics | Result |
|---|---|---|
| 0–5 | Simple interest, work-rate, number series, vocabulary, spelling, Article 14 | Pass |
| 35–40 | Marked price/discount/profit, average, fraction, LCM, train speed, loss and cost price | Pass |
| 41–49 | Vocabulary, Bhitarkanika location, grammar, family relation, coding, Fourth Schedule, IMF HQ, barometer, O-negative red-cell donor | Pass |

### SSC CGL — 73 records

| Index range | Topics | Result |
|---|---|---|
| 0–9 | Percentage, spelling, number series, first President, train speed, Article 14, antonym, average, Kosi, profit percentage | Pass |
| 10–19 | Work-rate, HCF, simple interest, ratio, number series, coding, analogy, odd-one-out, dictionary order, synonym | Pass |
| 20–29 | Antonym, since/for, spelling, President, DPSP, Vitamin D, SI unit, ozone layer, Tropic of Cancer, square area | Pass |
| 30–39 | Discount, barometer, transpiration, Jupiter, work-rate, profit/discount, average, fraction, LCM, train speed | Pass |
| 40–49 | Average, train length, Fundamental Duties, repo rate, Godavari, punctuation, percentage, Vitamin D, 73rd Amendment, profit percentage | Pass |
| 50–59 | SI unit, multiplication, HCF-LCM relation, percentage, number series, square perimeter, ratio, successive discounts, average, Fundamental Rights | Pass |
| 60–72 | Spelling, train speed, natural-number sum, percentage, average speed, Article 15, Maurya Empire, platelets, spelling, ratio, UN HQ, electric motor, successive percentage change | Pass |

## Independent calculation checks

- `osscCglQuestions[0]`: SI = ₹8,000 × 5 × 3 / 100 = ₹1,200.
- `osscCglQuestions[1]`: 15 × 12 / 20 = 9 days.
- `osscCglQuestions[2]`: 3, 8, 18, 38, 78.
- `osscCglQuestions[35]`: CP 100 → MP 125 → SP 112.5; profit 12.5%.
- `osscCglQuestions[36]`: mean of 2,4,6,8,10 = 6.
- `osscCglQuestions[37]`: 72 × 5 / 3 = 120.
- `osscCglQuestions[38]`: LCM(12,18,30) = 180.
- `osscCglQuestions[39]`: 400 m / 20 s = 20 m/s = 72 km/h.
- `osscCglQuestions[40]`: ₹960 / 0.8 = ₹1,200.
- `sscCglQuestions[0]`: 25% of 480 = 120.
- `sscCglQuestions[4]`: 120 m / 6 s = 20 m/s = 72 km/h.
- `sscCglQuestions[7]`: (12+18+20+30) / 4 = 20.
- `sscCglQuestions[9]`: profit ₹120 / ₹800 × 100 = 15%.
- `sscCglQuestions[10]`: combined work rate 1/12 + 1/18 = 5/36; time = 7.2 days.
- `sscCglQuestions[12]`: amount ₹1,200 at 10% SI for 2 years gives P = ₹1,000.
- `sscCglQuestions[13]`: 3/8 × 64 = 24.
- `sscCglQuestions[14]`: 79 × 2 + 1 = 159.
- `sscCglQuestions[29]`: side 48/4 = 12; area 144 cm².
- `sscCglQuestions[30]`: ₹1,500 less 10% = ₹1,350.
- `sscCglQuestions[34]`: 15 × 8 / 10 = 12 days.
- `sscCglQuestions[39]`: cost 100, marked 125, discounted selling price 112.5; profit 12.5%.
- `sscCglQuestions[40]`: total 5 × 28 = 140; missing value = 34.
- `sscCglQuestions[41]`: 54 km/h = 15 m/s; 20 s distance 300 m; train length 150 m.
- `sscCglQuestions[46]`: 96 / 0.4 = 240.
- `sscCglQuestions[49]`: cost per pen ₹15; profit per pen ₹3; profit 20%.
- `sscCglQuestions[52]`: product = HCF × LCM = 6 × 36 = 216.
- `sscCglQuestions[53]`: 35% of 480 = 168.
- `sscCglQuestions[55]`: side √196 = 14; perimeter 56 cm.
- `sscCglQuestions[56]`: 64 × 3/8 = 24.
- `sscCglQuestions[57]`: successive discounts 10% and 20% yield 1 − (0.9 × 0.8) = 28%.
- `sscCglQuestions[58]`: total = 14 × 6 = 84.
- `sscCglQuestions[61]`: 240 m / 12 s = 20 m/s = 72 km/h.
- `sscCglQuestions[62]`: 20 × 21 / 2 = 210.
- `sscCglQuestions[63]`: 80 / 0.4 = 200.
- `sscCglQuestions[64]`: 300 / 5 = 60 km/h.
- `sscCglQuestions[69]`: larger ratio part = 28 × 7/4 = 49.
- `sscCglQuestions[72]`: 100 × 1.2 × 0.8 = 96; net 4% decrease.

## Official / authoritative sources consulted

- Government of Odisha, 80 Years of Odisha Budget — Utkal Sammilani first conference in 1903 and role in unifying Odia-speaking tracts: https://budget.odisha.gov.in/uploadDocuments/Odisha_Budget_E-Book.pdf
- Legislative Department, Constitution of India — Articles 14, 15, 53, 243K, Part III/IV, Fourth Schedule: https://legislative.gov.in/constitution-of-india/
- Election Commission of India — constitutional and election framework: https://www.eci.gov.in/
- NASA, Jupiter and Solar System facts: https://science.nasa.gov/solar-system/planets/jupiter/
- RBI, monetary policy and repo rate: https://www.rbi.org.in/
- IMF, headquarters: https://www.imf.org/en/About
- American Red Cross, blood types and compatibility: https://www.redcrossblood.org/donate-blood/blood-types.html
- NCERT, school-level science and mathematics references: https://ncert.nic.in/

## Count reconciliation

The prior Batch 06 report described 100 records, but its OPSC range `[0..43]` included `opscPrelimsQuestions[0..9]`, which had already been reviewed in Batch 01. Therefore Batch 06 added **90 unique records**, not 100. The corrected cumulative count before this batch is **350 unique explanations**. This Batch 07 adds 100 new unique records, bringing the reconciled total to **450/583**.

## Limitations and guardrails

- This is a static explanation and answer-option review; it does not complete the separate official-source audit of all 1,089 answer keys.
- Stable general-knowledge and school-level items were checked against established references; calculation items were recomputed. The official-source register is not a claim that every individual item has its own primary-source citation.
- No question-bank source, production branch, Firebase rules or live website was modified.
