# Arithmetic Verification Batch 04 — 12 December 2026

Scope: independent recomputation of 28 quantitative-reasoning records from `assets/js/question-banks.js` on branch `audit-question-banks-mocktests-2026-12-12`.

Method: independently recomputed each result and checked the selected option and arithmetic in its explanation. This is an arithmetic-consistency check, not official-source verification.

## Results

| Bank[index] | Independent check | Selected answer | Result |
|---|---|---:|---|
| sscChslQuestions[32] | 180 ÷ 3 = 60 km/h | 60 km/h | Pass |
| sscChslQuestions[37] | ₹500 − 10% × ₹500 = ₹450 | ₹450 | Pass |
| sscChslQuestions[39] | 1,000 × 5 × 2 ÷ 100 = ₹100 | ₹100 | Pass |
| sscChslQuestions[40] | Smaller share = 3/8 × 64 = 24 | 24 | Pass |
| sscChslQuestions[41] | (8 + 12 + 16 + 20) ÷ 4 = 14 | 14 | Pass |
| sscChslQuestions[42] | 12² = 144 | 12 | Pass |
| railNtpcQuestions[1] | 180 ÷ 3 = 60 km/h | 60 km/h | Pass |
| railNtpcQuestions[5] | 45 ÷ 0.15 = 300 | 300 | Pass |
| railNtpcQuestions[10] | 180 ÷ 12 = 15 m/s; 15 × 3.6 = 54 km/h | 54 km/h | Pass |
| railNtpcQuestions[12] | 8 × 15 = 120 worker-days; 120 ÷ 12 = 10 days | 10 days | Pass |
| railNtpcQuestions[16] | 64 ÷ 0.20 = 320 | 320 | Pass |
| railNtpcQuestions[19] | 100 ÷ 5 = 20 m/s; 20 × 3.6 = 72 km/h | 72 km/h | Pass |
| railNtpcQuestions[31] | 360 ÷ 4.5 = 80 km/h | 80 km/h | Pass |
| railNtpcQuestions[38] | (240 + 360) ÷ 30 = 20 m/s = 72 km/h | 72 km/h | Pass |
| railNtpcQuestions[40] | 150 ÷ 2.5 = 60 km/h | 60 km/h | Pass |
| railGroupDQuestions[5] | 12 × 10 = 120 worker-days | 120 | Pass |
| railGroupDQuestions[7] | 90 ÷ 1.5 = 60 km/h | 60 km/h | Pass |
| sscGdQuestions[6] | 8 × 6 = 48 worker-days | 48 | Pass |
| sscGdQuestions[11] | 400 ÷ 80 = 5 m/s | 5 m/s | Pass |
| sscGdQuestions[29] | 14² = 196 | 14 | Pass |
| sscGdQuestions[33] | 60 ÷ 1.5 = 40 km/h | 40 km/h | Pass |
| sscGdQuestions[42] | 0.5 = 5/10 = 1/2 | 1/2 | Pass |
| ctQuestions[12] | gcd(12, 18) = 6 | 6 | Pass |
| ctQuestions[27] | Smaller share = 3/8 × 64 = 24 | 24 | Pass |
| ctQuestions[63] | Square perimeter = 4 × 9 = 36 cm | 36 cm | Pass |
| ctQuestions[64] | Rectangle area = 12 × 5 = 60 cm² | 60 cm² | Pass |
| ctQuestions[67] | gcd(18, 24) = 6 | 6 | Pass |
| ctQuestions[68] | lcm(6, 8) = 24 | 24 | Pass |

## Summary

- Independently recomputed in this batch: **28**
- Selected answers matching recomputation: **28**
- Arithmetic / explanation mismatches found: **0**
- Question-bank records edited: **0**
- Production deployment: **none**

The arithmetic audit remains partial. This batch does not verify official sources or factual explanations outside the arithmetic shown. The 583 explanation fact-check and 1,089 official-answer-source checks remain separate workstreams.
