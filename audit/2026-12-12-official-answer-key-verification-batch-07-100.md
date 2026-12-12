# Official Answer-Key Verification — Batch 07 (100 records)

**Date:** 12 December 2026  
**Branch:** `audit-question-banks-mocktests-2026-12-12`  
**Scope:** 100 records in source order from `assets/js/question-banks.js`.

## Coverage

| Bank | Source indexes (zero-based) | Checked |
|---|---:|---:|
| `sscGdQuestions` | 23–49 | 27 |
| `railNtpcQuestions` | 0–49 | 50 |
| `railGroupDQuestions` | 0–22 | 23 |
| **Total** | | **100** |

## Findings

- All 100 records have a non-empty question stem, four answer options, an integer answer index within 0–3, and a non-empty explanation.
- The selected answer indices agree with the answer stated in the corresponding explanation.
- Numerical questions were recalculated independently; no incorrect arithmetic key was identified.
- No definite wrong answer key was identified in this batch.
- This is a static content review, not a claim that every question has been matched against a particular SSC/RRB examination's final official answer key.

## Arithmetic spot checks

- RRB NTPC: 180 km / 3 h = 60 km/h; 15% = 45 gives 300; 180 m / 12 s = 54 km/h; 8 workers × 15 days / 12 workers = 10 days; 100 m / 5 s = 72 km/h; 240 m train + 360 m platform over 30 s = 72 km/h; 150 km / 2.5 h = 60 km/h; 360 km / 4.5 h = 80 km/h; ₹240 × 5 = ₹1,200; ₹175 / 5 × 8 = ₹280.
- Railway Group D: 3/5 of 250 = 150; 12 × 10 = 120 worker-days; 90 km / 1.5 h = 60 km/h; 20% increase to 240 implies original 200; 18% of 250 = 45; 2 kg = 2,000 g.
- SSC GD: 60 km / 1.5 h = 40 km/h; √196 = 14; 8 × 9 = 72; 0.5 = 1/2.

## Duplicate / repetition observations

These are quality observations, not wrong keys:
1. RRB NTPC indexes 17 and 24 both ask which signal colour means stop (Red).
2. RRB NTPC indexes 15, 28, 41, 42 and 49 repeat the Indian broad-gauge fact (1,676 mm) in slightly different forms.
3. RRB NTPC indexes 1 and 43 repeat the same 180 km in 3 hours speed calculation (60 km/h).
4. RRB NTPC indexes 4 and 22 both test mercury as a liquid metal at ordinary room temperature.
5. RRB NTPC indexes 3 and 39 both ask for the Railway Board / Indian Railways headquarters (New Delhi).
6. The broad “longest river in India” question in SSC GD index 24 is a conventional GK item; river-length comparisons depend on the definition and whether the full river system or the portion within India is being compared. A more precise stem would avoid ambiguity.

## Primary-source spot checks

- Indian Railways' official material records the first passenger train from Bombay/Mumbai to Thane in 1853: https://cr.indianrailways.gov.in/ministry/about-us and https://nair.indianrailways.gov.in/uploads/files/1430369298618-general%20overview.pdf
- Ministry of Railways identifies East Coast Railway headquarters as Bhubaneswar and Eastern Railway headquarters as Kolkata: https://indianrailways.gov.in/ministry/our-organisation?orgparentId=36
- ITBP's official Citizen's Charter describes its Indo-China border-guarding role: https://www.itbpolice.nic.in/somepdfs/Citizen%20Charter.pdf
- India Code records the Railway Protection Force Act, 1957 and its purpose relating to railway property and passenger security: https://www.indiacode.nic.in/indiacode/handle/123456789/1450?col=123456789%2F1362&view_type=search

## Disposition

**Batch result:** 100/100 structurally valid; no definite incorrect answer key found. Repetition and wording refinements are listed above for a future, separately approved content-edit pass.

**Cumulative answer-key review:** 700 / 1,089 records (64.3%).

**No production files, question-bank data, Firebase rules, or deployments were changed.**
