# Official Answer-Key Verification — Batch 05 (100 questions)

Date: 12 December 2026  
Branch: `audit-question-banks-mocktests-2026-12-12`  
Scope: `sscCglQuestions[23..99]` (77) + `sscChslQuestions[0..22]` (23) = 100 unique records.

## Result
- All 100 records were inspected for question text, four options, answer index, and explanation.
- All 100 answer indices point to an existing option; no malformed option array or missing stem/explanation was found in this batch.
- Independently recalculated the quantitative items; no definite incorrect mathematical answer key was found.
- No production question-bank data was edited. This report is audit-only.

## Mathematics recalculation highlights
Checked percentage/discount, profit, ratio, average, time/work, train speed, HCF/LCM, series, simple interest, algebra, geometry, median, partnership, compound-vs-simple interest, and boat/stream items. Examples:
- CGL[29]: square perimeter 48 cm → side 12 cm → area 144 cm².
- CGL[39]: CP 100, MP 125, 10% discount → SP 112.5 → profit 12.5%.
- CGL[41]: 54 km/h = 15 m/s; 20 s distance 300 m; train length 300−150 = 150 m.
- CGL[57]: successive 10% and 20% discounts → 1−(0.9×0.8)=28%.
- CGL[61]: 240 m / 12 s = 20 m/s = 72 km/h.
- CGL[72]: +20% then −20% gives 0.96 of original → 4% decrease.
- CGL[80]: (x+1/x)²−2 = 25−2 = 23.
- CGL[82]: 2-year CI−SI = 2000×(0.10)² = ₹20.
- CHSL[14]: A=P(1+0.05×2)=1.10P; P=1320/1.10=₹1,200.
- CHSL[21]: 38² = 1,444.
All corresponding selected options match the calculated results.

## Source-based factual checks
- CGL[23]: Article 53 vests Union executive power in the President. The constitutional wording is more precise than simply saying “head”; selected answer President is correct. India Code, Constitution text: https://indiacode.gov.in/server/api/core/bitstreams/2bd776ff-891e-444c-9344-f63df7b299fc/content
- CGL[42]: Fundamental Duties are in Part IVA, Article 51A. India Code: https://indiacode.gov.in/server/api/core/bitstreams/2bd776ff-891e-444c-9344-f63df7b299fc/content
- CGL[97]: Abhinav Bindra became the first Indian athlete to win an individual Olympic gold medal at Beijing 2008. International Olympic Committee: https://www.olympics.com/ioc/news/india-s-pioneering-marksman-abhinav-bindra-is-growing-sport-at-grassroots-level
- CGL[98]: Gujarat remains the state with the longest coastline among Indian states. The revised 2025 official figures show Gujarat at 2,340.62 km, ahead of Tamil Nadu (1,068.69 km) and Andhra Pradesh (1,053.07 km). PIB / Ministry of Earth Sciences: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2198800&lang=1&reg=1
- CGL[99]: Human Development Reports are produced by the Human Development Report Office for UNDP. UNDP official description: https://hdr.undp.org/about-hdro

## Wording and duplication notes (not answer-key errors)
1. CGL[75] says “recognized languages”; use the constitutional term **“Scheduled Languages”** for precision. The Eighth Schedule answer remains correct.
2. Exact/repeated concept stems in this batch:
   - Vitamin D from sunlight: CGL[25], CGL[47], CHSL[6].
   - SI unit of electric current: CGL[26], CGL[50].
   - Correct spelling “Privilege”: CGL[60], CGL[68], CGL[79].
   These are content-diversity issues, not incorrect keys. No deletion or rewrite performed.
3. CGL[98] is explicitly framed “among Indian states”; Gujarat is correct. If the question were about all States and Union Territories, the Andaman & Nicobar Islands have a longer coastline, so retaining “among states” is important.
4. CGL[43] repo rate is associated with RBI; its exact operational framework and notified rate can change over time, so avoid presenting a fixed rate in the explanation.
5. CHSL[2] F5 refreshes webpages in most Windows browsers; browser/device shortcuts can vary. The existing qualifier “most” is appropriate.

## Coverage and limitations
This is a static review of the selected 100 source records, supported by primary sources for the listed fact checks. It is not a live exam-authority answer-key comparison for every question. No production branch, Firebase rules, live website, or deployment was changed.

## Batch accounting
- Previous completed batches: 400 / 1,089
- This batch: 100
- Cumulative verified: 500 / 1,089 (45.9%)
