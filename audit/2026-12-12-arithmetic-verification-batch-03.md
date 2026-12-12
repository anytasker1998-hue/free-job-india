# Arithmetic Verification Batch 03 — 12 December 2026

Scope: independent recomputation of 26 arithmetic / quantitative-reasoning records from `assets/js/question-banks.js` on branch `audit-question-banks-mocktests-2026-12-12`.

Method: recomputed each result from the question data and checked the selected option and the arithmetic stated in the explanation. This is an arithmetic-consistency check, not an official-source verification.

## Results

| Bank[index] | Independent check | Selected answer | Result |
|---|---|---:|---|
| ctQuestions[125] | 15% × 360 = 54 | 54 | Pass |
| ctQuestions[128] | Side = 48 ÷ 4 = 12; area = 12² = 144 cm² | 144 cm² | Pass |
| ctQuestions[181] | 25% × 360 = 90 | 90 | Pass |
| ctQuestions[182] | gcd(24, 36) = 12 | 12 | Pass |
| ctQuestions[186] | 9 × 8 = 72 | 72 | Pass |
| ctQuestions[192] | Multiples: 12, 24, 36; 18, 36; LCM = 36 | 36 | Pass |
| ctQuestions[193] | 13² = 169 | 13 | Pass |
| ctQuestions[194] | 1,000 × 1.10² = 1,210 | ₹1,210 | Pass |
| ctQuestions[197] | 2 × (22/7) × 7 = 44 cm | 44 cm | Pass |
| sscCglQuestions[7] | (12 + 18 + 20 + 30) ÷ 4 = 80 ÷ 4 = 20 | 20 | Pass |
| sscCglQuestions[11] | gcd(36, 48) = 12 | 12 | Pass |
| sscCglQuestions[13] | Smaller share = 3/8 × 64 = 24 | 24 | Pass |
| sscCglQuestions[30] | ₹1,500 − 10% × ₹1,500 = ₹1,350 | ₹1,350 | Pass |
| sscCglQuestions[34] | 15 × 8 = 120 worker-days; 120 ÷ 10 = 12 days | 12 days | Pass |
| sscCglQuestions[40] | Total = 5 × 28 = 140; fifth = 140 − 106 = 34 | 34 | Pass |
| sscCglQuestions[41] | 54 km/h = 15 m/s; distance = 15 × 20 = 300 m; train = 300 − 150 = 150 m | 150 m | Pass |
| sscCglQuestions[53] | 0.35 × 480 = 168 | 168 | Pass |
| sscCglQuestions[55] | Side = √196 = 14 cm; perimeter = 4 × 14 = 56 cm | 56 cm | Pass |
| sscCglQuestions[56] | Smaller = 3/8 × 64 = 24 | 24 | Pass |
| sscCglQuestions[61] | 240 ÷ 12 = 20 m/s; 20 × 3.6 = 72 km/h | 72 km/h | Pass |
| sscCglQuestions[63] | 0.40x = 80; x = 80 ÷ 0.40 = 200 | 200 | Pass |
| sscCglQuestions[64] | 300 ÷ 5 = 60 km/h | 60 km/h | Pass |
| sscCglQuestions[69] | One ratio part = 28 ÷ 4 = 7; larger = 7 × 7 = 49 | 49 | Pass |
| sscCglQuestions[72] | 100 → 120 → 96; net change = 4% decrease | 4% decrease | Pass |
| sscCglQuestions[76] | 150 ÷ 10 = 15 m/s; 15 × 3.6 = 54 km/h | 54 km/h | Pass |
| sscCglQuestions[81] | B share = 6/10 × ₹2,500 = ₹1,500 | ₹1,500 | Pass |

## Summary

- Independently recomputed: **26**
- Selected answers matching recomputation: **26**
- Arithmetic / explanation mismatches found in this batch: **0**
- Question-bank records edited: **0**
- Production deployment: **none**

This batch does not complete the remaining math audit, the 583 explanation fact-check, or official-source verification of all 1,089 answers. Continue with further batches and keep those workstreams separate.
