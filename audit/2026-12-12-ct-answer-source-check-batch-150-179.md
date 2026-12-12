# CT/D.El.Ed Answer and Source Audit — Questions 120–149

Date: 2026-12-12  
Source snapshot: `main` branch, `assets/js/question-banks.js`  
Scope: `ctQuestions[120..149]` (30 records; zero-based indices).

## Result
- 30/30 records have a non-empty stem, four options, a valid answer index, and an explanation.
- 30/30 answer keys are internally consistent with the question and options.
- Arithmetic rechecked: Q125 (15% of 360 = 54), Q126 (girls = 25), Q127 (x = 9), Q128 (square area = 144 cm²), Q129 (LCM = 36), Q130 (50 km/h), Q139 (perimeter = 34 cm); all correct.
- Reasoning rechecked: Q120–124; all answer keys and explanations match.
- Science Q131–136: answer keys match standard concepts.
- GK/history Q137–142: answer keys match; primary/official references are listed below.
- Odia language Q143–149: answer keys and explanations are consistent; Q149's Odia grammatical classification of `ମୁଁ` as first-person pronoun is supported by Odia grammar references.

## Editorial / quality notes (no answer-key error)
1. **Q122 — improve distractor set:** the stem lists 9, 16, 25, 36, 48, but options omit 25. The keyed answer 48 is still correct (the other four listed sequence values are perfect squares), but add 25 as an option to make the options align with the stem.
2. **Q133 — strengthen explanation:** Vitamin D synthesis in skin is initiated by UVB exposure. Suggested explanation: “UVB rays in sunlight help the skin synthesize vitamin D.” The current answer (Vitamin D) is correct.
3. **Q149 — terminology:** `ମୁଁ` is first person in Odia grammar. Keep the Odia label “ପ୍ରଥମ ପୁରୁଷ”; avoid translating it as Hindi “प्रथम पुरुष” if the Hindi grammar convention is intended, where “मैं” is usually termed “उत्तम पुरुष”.

## Official / authoritative source checks
- Q137, Constitution commencement: Article 394 of the Constitution states that the remaining provisions came into force on 26 January 1950 — Legislative Department, Government of India: https://www.legislative.gov.in/static/uploads/2025/08/7af1daa22d65f9d04c00ae9b9aa5a799.pdf
- Q138, first President: President of India official profile identifies Dr Rajendra Prasad as the first President: https://presidentofindia.nic.in/dr-rajendra-prasad-served-profile
- Q140, Quit India Movement: Azadi Ka Amrit Mahotsav records the movement breaking out on 8 August 1942: https://origin-28102021.amritmahotsav.nic.in/unsung-flag-martyrs-hgt
- Q141, Odisha capital: Government of Odisha lists Bhubaneswar as the capital city: https://odisha.gov.in/en/
- Q142, Chilika: Government of Odisha, Department of Water Resources, Annual Report 2024–25 describes Chilika as the largest brackish-water lagoon: https://dowr.odisha.gov.in/sites/default/files/2026-01/WR_AR-24-25.pdf
- Q149, Odia first-person pronoun: Odia grammar reference identifies `ମୁଁ` under first person: https://odishasambad.in/literature-odia-grammar-by-debashis-mahapatra-14/

Other reasoning, arithmetic, science, and Odia vocabulary items were checked for internal correctness; this report does not claim a separate primary-source citation for every such item.

## Change boundary
Audit only. No question-bank data, production code, Firebase rules, Cloudflare settings, or deployment was changed.
