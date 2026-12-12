# 2026-12-12 Explanation Fact-Check — Batch 05 (100 records)

Branch: `audit-question-banks-mocktests-2026-12-12`  
Source: `assets/js/question-banks.js`  
Scope: `ctQuestions[61..160]` — 100 consecutive records.

## Result

- **100/100 explanations reviewed.**
- **100/100 answer-option indices align with the stated correct answer.**
- Arithmetic and reasoning answers were independently recalculated where applicable.
- No definite factual or answer-key error identified in this batch.
- One minor bilingual-completeness improvement noted: `ctQuestions[149]` and `ctQuestions[150]` have Hindi explanations but no corresponding English explanation. The answers themselves are correct. Suggest adding the matching English explanation later, subject to approval.
- No source data was changed. This report is audit-only; no production deployment or Firebase change.

## Coverage by subject

| Index range | Coverage | Review |
|---|---|---|
| 61–73 | Mathematics: fractions, percentages, perimeter, area, average, time, HCF/LCM, profit, decimal fraction, exponents, angles, algebra | Pass |
| 74–82 | General science: boiling point, photosynthesis, stomata, heart, vitamins, kidneys, gravity, renewable energy, blood cells | Pass |
| 83–101 | Odisha GK: Similipal, Lingaraj, Deomali, state symbols, Udayagiri-Khandagiri, Bali Jatra, Mahanadi, Konark, Paika Rebellion, Utkal Gourav, iron ore, Rourkela, Assembly, Utkal Dibasa, Tara Tarini, Ghumura, Jagannath Temple | Pass |
| 102–112 | Child development and pedagogy: Piaget, hidden curriculum, action research, UDL, motivation, inquiry learning, object permanence, peer assessment, metacognition, differentiation, peer learning | Pass |
| 113–118 | English grammar and vocabulary | Pass |
| 119–128 | Reasoning and mathematics: number pattern, coding, ordering, odd-one-out, calendar, analogy, percentages, ratio, algebra, square area | Pass |
| 129–142 | Mathematics, science, Indian polity/history and Odisha GK | Pass |
| 143–160 | Odia language and grammar | Pass; English explanation completion suggested for indices 149–150 |

## Selected checks

- `ctQuestions[61]`: 3/4 of 200 = 150.
- `ctQuestions[62]`: 45 ÷ 0.15 = 300.
- `ctQuestions[66]`: 09:35 to 12:10 = 2 hours 35 minutes.
- `ctQuestions[69]`: profit ₹60 on ₹400 cost = 15%.
- `ctQuestions[70]`: 0.625 = 625/1000 = 5/8.
- `ctQuestions[71]`: 2³ × 2² = 2⁵ = 32.
- `ctQuestions[85]`: Deomali is the highest point in Odisha; official Odisha sources report 1,672 m in the state's CAMPA annual plan documents.
- `ctQuestions[86..88]`: Ashoka, Sambar and Indian Roller state symbols are supported by Odisha government publication material.
- `ctQuestions[119]`: successive differences 5, 7, 9, 11, then 13; next term 48.
- `ctQuestions[123]`: Wednesday + 10 days = Saturday.
- `ctQuestions[125]`: 15% of 360 = 54.
- `ctQuestions[126]`: girls = 5/8 × 40 = 25.
- `ctQuestions[127]`: 3x − 7 = 20 gives x = 9.
- `ctQuestions[128]`: square perimeter 48 cm gives side 12 cm and area 144 cm².
- `ctQuestions[129]`: LCM(12,18) = 36.
- `ctQuestions[139]`: rectangle perimeter = 2(12+5) = 34 cm.

## Official source references consulted

- SCERT Odisha, Curriculum & Textbook Directorate — confirms SCERT's role as the State Academic Authority for elementary curriculum and D.El.Ed. syllabus: https://scert.odisha.gov.in/departments/curriculum-textbook/
- SCERT Odisha, current SAMS D.El.Ed prospectus/syllabus portal: https://scert.samsodisha.gov.in/Prospectus.aspx
- SCERT Odisha, D.El.Ed entrance syllabus page/PDF: https://scert.samsodisha.gov.in/PDF/DElEd_Syllabus.pdf
- Government of Odisha, Koraput District — Deomali location and elevation listing: https://koraput.odisha.gov.in/en/about-district/about-us
- Government of Odisha, CAMPA Annual Plan 2025–26 — Deomali 1,672 m in Koraput district: https://campa.odisha.gov.in/pdf/APO%202025-26%20Final%2028-02-25%20Mail.pdf
- Government of Odisha, Odisha Review — state flower Ashoka, state animal Sambar, state bird Blue Jay/Indian Roller: https://magazines.odisha.gov.in/Orissareview/apr2005/englishpdf/apr2005pdf.pdf
- Government of Odisha, Wildlife Odisha — protected-area information including Similipal and national parks: https://wildlife.odisha.gov.in/about-organisation
- Government of Odisha, Odisha Profile — Similipal in Mayurbhanj and Chilika description: https://odisha.gov.in/en/odisha-profile/wildlife
- NCERT — National Curriculum Framework and school education resources: https://ncert.nic.in/

## Limitations

This is a factual/explanatory review of these 100 records, not a full official-source citation audit of all 1,089 answer keys. Pedagogy, basic language and elementary mathematics questions were checked against standard accepted definitions and calculations; official primary sources were consulted for Odisha-specific claims where available. No changes to the question bank, main branch, Firebase or live website were made.
