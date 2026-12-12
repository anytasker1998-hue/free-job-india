# 2026-12-12 Explanation Fact-Check — Batch 06 (100 records)

Branch: `audit-question-banks-mocktests-2026-12-12`  
Source: `assets/js/question-banks.js`  
Scope: `ctQuestions[161..216]` (56 records) and `opscPrelimsQuestions[0..43]` (44 records).

## Result

- **100/100 explanations reviewed.**
- All 100 answer indices match the intended correct option.
- All calculation-based answers in this batch were independently recalculated.
- No definite answer-key or explanation fact error identified.
- One editorial caution: `opscPrelimsQuestions[30]` describes the Mahanadi as the “Sorrow of Odisha”. This is a common GK epithet based on historic floods, but it is less precise than a formal official designation. Retain only as a conventional nickname, not as an official title.
- No source data changed. Audit report only; no production deployment or Firebase changes.

## Coverage

### CT/D.El.Ed — 56 records

| Index range | Topics | Result |
|---|---|---|
| 161–169 | Odia grammar: case/relations, tense, punctuation, interrogative and person/number pronouns | Pass |
| 170–172 | English vocabulary, present perfect, passive voice | Pass |
| 173–175 | Metacognition, Piaget's conservation, summative assessment | Pass |
| 176–177 | Rectangle area; logical deduction | Pass |
| 178–180 | Odia antonym, noun, synonym | Pass |
| 181–183 | Percentage, HCF, profit percentage | Pass |
| 184–185 | Stomata and xylem | Pass |
| 186–197 | Multiplication, Fundamental Rights, Kalinga War, Election Commission, Odia vocabulary, prefix, LCM, square root, compound interest, set intersection, triangle angles, circle circumference | Pass |
| 198–209 | Ancient history, Vedic texts, Quit India, Gram Panchayat, Earth science, geography, atmosphere, soil conservation, states of matter, chemical change, cell nucleus, curd fermentation | Pass |
| 210–216 | Diagnostic/formative assessment, inclusive education, hearing, constructivism, learning objectives, scaffolding | Pass |

### OPSC Prelims — 44 records

| Index range | Topics | Result |
|---|---|---|
| 0–5 | Odisha capital/history, Cuttack geography, Hirakud, Odia province, Odissi, Konark | Pass |
| 6–9 | Constitution Article 17, Finance Commission, 73rd Amendment, UPSC | Pass |
| 10–18 | Soil, greenhouse gas, RTI, Similipal, Paradip, basic structure doctrine, Assembly seats, Jain caves, repo rate | Pass |
| 19–25 | Odisha Chief Minister succession, High Court, Chilika, state animal, Hathigumpha/Kharavela, Maa Tarini, Buddhist Diamond Triangle | Pass |
| 26–33 | Eighth Schedule, Pipili craft, Quit India slogan, Assembly location, Mahanadi nickname, Subarnarekha, hygrometer, Election Commission | Pass |
| 34–43 | Rath Yatra, East Coast Railway HQ, Utkal Gourav, Paika Rebellion, Dhauli, Bhitarkanika, Satkosia, Nandankanan, Classical Odia, Bande Utkala Janani | Pass |

## Calculation spot checks

- `ctQuestions[176]`: rectangle area = 12 × 5 = 60 cm².
- `ctQuestions[181]`: 25% of 360 = 90.
- `ctQuestions[182]`: HCF(24,36) = 12.
- `ctQuestions[183]`: profit ₹120 / ₹800 × 100 = 15%.
- `ctQuestions[186]`: 9 × 8 = 72.
- `ctQuestions[192]`: LCM(12,18) = 36.
- `ctQuestions[193]`: √169 = 13.
- `ctQuestions[194]`: ₹1,000 × 1.1² = ₹1,210.
- `ctQuestions[195]`: {1,2,3} ∩ {3,4} = {3}.
- `ctQuestions[196]`: plane triangle interior angles sum to 180°.
- `ctQuestions[197]`: 2 × 22/7 × 7 = 44 cm.
- `opscPrelimsQuestions[1]`: Cuttack's historic core lies between Mahanadi and Kathajodi.
- `opscPrelimsQuestions[18]`: repo-rate explanation matches RBI's definition of liquidity provided against eligible collateral.

## Official source register consulted

- Government of Odisha, About Odisha (formation as separate province in 1936): https://odisha.gov.in/en/odisha-profile/about-odisha
- Government of Odisha, Cuttack District Profile (Cuttack between Mahanadi and Kathajodi; capital shifted in 1948): https://cuttack.odisha.gov.in/en/about-district/district-profile
- Government of Odisha, Cuttack Municipal Corporation, History: https://cmccuttack.odisha.gov.in/index.php/history-3/
- Reserve Bank of India, Instruments of Monetary Policy / Repo Rate: https://www.rbi.org.in/Scripts/FS_Overview.aspx?fn=2752
- Legislative Department, Constitution of India (Articles 14, 17, 243K, 280, 324; Parts III and IV; Eighth Schedule): https://legislative.gov.in/constitution-of-india/
- Election Commission of India: https://www.eci.gov.in/
- Odisha Government / district portals for official geography, heritage and tourism information: https://odisha.gov.in/ and https://cuttack.odisha.gov.in/
- NCERT, school education and science resources: https://ncert.nic.in/

## Limitations

This batch is an explanation and answer-option review, not completion of the separate 1,089-answer official-source audit. Standard school-level grammar, pedagogy, science and mathematics items were checked against accepted definitions and independent calculations; official sources were used for key constitutional, RBI and Odisha-specific factual claims. The “Sorrow of Odisha” epithet is noted as conventional rather than a formal official designation.

No question-bank source, main branch, Firebase rules or live website was modified.
