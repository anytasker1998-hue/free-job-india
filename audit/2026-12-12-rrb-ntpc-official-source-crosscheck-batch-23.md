# RRB NTPC Question Bank Official-Source and Calculation Audit — Batch 23

Date: 12 December 2026  
Source snapshot: `assets/js/question-banks.js` on `main`  
Scope: 30 previously unreviewed records from `railNtpcQuestions`  
Selection: indices 0–36, excluding previously covered concepts and internal duplicate candidates where applicable.

## Outcome

- **17 PASS**
- **13 HOLD**
- **0 confirmed incorrect answer keys**
- **30 records reviewed**
- Read-only audit only. No production questions, code, Firebase records, settings, workflows, or deployments were changed.

## Record-by-record results

| Bank / index | Keyed answer | Result | Verification / reason |
|---|---|---|---|
| `railNtpcQuestions[0]` | Railway Recruitment Board | PASS | RRB recruitment FAQ states RRBs function under the Ministry of Railways and recruit Group C staff; NTPC recruitment notices are issued by RRBs. |
| `railNtpcQuestions[1]` | 60 km/h | PASS | 180 ÷ 3 = 60 km/h. |
| `railNtpcQuestions[2]` | 79 | PASS | Pattern ×2 + 1: 39 × 2 + 1 = 79. |
| `railNtpcQuestions[3]` | New Delhi | PASS | Railway material identifies New Delhi as Railway Board headquarters. |
| `railNtpcQuestions[5]` | 300 | PASS | 45 ÷ 0.15 = 300. |
| `railNtpcQuestions[6]` | Dr. B. R. Ambedkar | HOLD | Widely used honorific, but “Father of the Indian Constitution” is a popular label rather than a formal constitutional designation. Stem should ask who chaired the Drafting Committee for a precise fact. |
| `railNtpcQuestions[7]` | Quick | HOLD | Synonym is correct in ordinary English, but this pass did not capture a dictionary source for the exact entry. |
| `railNtpcQuestions[8]` | East | PASS | A right turn from north faces east. |
| `railNtpcQuestions[9]` | Na | HOLD | Key is standard chemistry, but an official/primary textbook excerpt was not captured in this pass. |
| `railNtpcQuestions[10]` | 54 km/h | PASS | 180 ÷ 12 = 15 m/s; 15 × 3.6 = 54 km/h. |
| `railNtpcQuestions[11]` | Liver | HOLD | Standard anatomy fact, but no official/primary source excerpt was captured in this pass. |
| `railNtpcQuestions[12]` | 10 days | PASS | Constant work: 8 × 15 = 120 worker-days; 120 ÷ 12 = 10 days. |
| `railNtpcQuestions[13]` | Seismograph | HOLD | Standard terminology, but no authoritative source excerpt was captured in this pass. |
| `railNtpcQuestions[14]` | Indian Railway Catering and Tourism Corporation | HOLD | Correct expansion appears plausible, but the exact official IRCTC corporate-name source was not captured in this pass. |
| `railNtpcQuestions[15]` | Broad gauge | HOLD | The answer is likely correct, but an up-to-date official source explicitly confirming the 1,676 mm Indian broad-gauge standard was not captured. |
| `railNtpcQuestions[16]` | 320 | PASS | 64 ÷ 0.20 = 320. |
| `railNtpcQuestions[18]` | Eastern Railway | PASS | Railway Board material lists Eastern Railway headquarters at Kolkata. |
| `railNtpcQuestions[19]` | 72 km/h | PASS | 100 ÷ 5 = 20 m/s; 20 × 3.6 = 72 km/h. |
| `railNtpcQuestions[21]` | East Coast Railway | PASS | Ministry of Railways identifies East Coast Railway headquarters at Bhubaneswar. |
| `railNtpcQuestions[23]` | Mumbai–Thane | PASS | Indian Railways history records the first passenger train from Bori Bunder/Bombay to Thane in 1853. |
| `railNtpcQuestions[25]` | Passenger Name Record | HOLD | Commonly expanded this way, but an official IRCTC/Indian Railways definition was not captured in this pass. |
| `railNtpcQuestions[26]` | Speedometer | HOLD | The keyed answer is standard, but no authoritative railway/technical source excerpt was captured in this pass. |
| `railNtpcQuestions[27]` | ₹1,200 | PASS | 240 × 5 = ₹1,200. |
| `railNtpcQuestions[29]` | Non-Technical Popular Categories | PASS | RRB recruitment notices explicitly use “Non-Technical Popular Categories (NTPC)”. |
| `railNtpcQuestions[30]` | 48 | PASS | Each term doubles: 24 × 2 = 48. |
| `railNtpcQuestions[31]` | 80 km/h | PASS | 360 ÷ 4.5 = 80 km/h. |
| `railNtpcQuestions[32]` | Ammeter | HOLD | Standard electrical measurement fact, but a primary textbook/standards excerpt was not captured in this pass. |
| `railNtpcQuestions[33]` | Newton | HOLD | Standard SI unit, but a BIPM/NCERT excerpt was not captured in this pass. |
| `railNtpcQuestions[34]` | ₹280 | PASS | Unit price ₹175 ÷ 5 = ₹35; 8 × ₹35 = ₹280. |
| `railNtpcQuestions[36]` | Railway Protection Force | HOLD | Expansion is likely correct, but the relevant RPF Act/official RPF page excerpt was not captured in this pass. |

## Duplicate observations

- `railNtpcQuestions[17]` and `railNtpcQuestions[24]` are exact repeated stop-signal questions with the same options and answer. They were not counted in this 30-record verification sample.
- `railNtpcQuestions[15]` and `railNtpcQuestions[28]` test the same broad-gauge fact with near-equivalent wording. Only index 15 was included in this sample; index 28 remains a repeated-concept candidate.
- These are audit observations only. No records were deleted or edited.

## Sources captured

1. RRB Chandigarh, FAQs on Recruitment Process: https://rrbcdg.gov.in/uploads/Frequently%20asked%20questions%20on%20recruitment%20process.pdf
2. RRB Chandigarh official NTPC recruitment notices: https://www.rrbcdg.gov.in/
3. Railway Board, Ministry of Railways — organisation and zonal headquarters: https://indianrailways.gov.in/ministry/our-organisation?orgparentId=36
4. South Central Railway technical/GK material identifying Railway Board headquarters and first train: https://scr.indianrailways.gov.in/cris/uploads/files/1549523560001-Tech.pdf
5. National Academy of Indian Railways, An Overview of Indian Railways (first passenger train and zonal headquarters): https://nair.indianrailways.gov.in/uploads/files/1430369298618-general%20overview.pdf
6. Central Railway, About Us (first train Mumbai–Thane): https://cr.indianrailways.gov.in/ministry/about-us

## Limitations and next action

A HOLD means the answer was not certified to the requested official-source standard in this pass; it does **not** mean the key is wrong. The 13 HOLD records need exact authoritative source excerpts before certification. Duplicate candidates should be considered in the separate duplicate audit. No production change is proposed or made.
