# Official Answer-Key Verification — Batch 08 (100 records)

**Date:** 12 December 2026  
**Branch:** `audit-question-banks-mocktests-2026-12-12`  
**Source:** `assets/js/question-banks.js` on the audit branch.

## Coverage

| Bank | Source indexes (zero-based) | Checked |
|---|---:|---:|
| `railGroupDQuestions` | 23–49 | 27 |
| `railAlpQuestions` | 0–49 | 50 |
| `railTechnicianQuestions` | 0–22 | 23 |
| **Total** | | **100** |

## Structural and answer-key checks

- All 100 records contain a non-empty stem, exactly four options, an integer answer index in the valid 0–3 range, and a non-empty explanation.
- The selected answer matches the answer described in the explanation.
- No definite incorrect answer key was found in this batch.
- Numerical and formula-based items were independently recalculated.

## Calculation checks

- Railway Group D: 18% of 500 = 90; 3,6,12,24 → 48; 3,600 seconds/hour; 2^5 = 32; 15+27 = 42; 1 kg = 1,000 g.
- Railway ALP: 12×15 = 180; 12 V / 4 Ω = 3 A; 12 V / 6 Ω = 2 A; 100 W × 2 h = 0.2 kWh; 1 kW × 2 h = 2 kWh; 12 V / 4 Ω = 3 A; 2 kW × 3 h = 6 kWh.
- Railway Technician: 20% of 350 = 70; 100 W × 1 h = 0.1 kWh; 230 V × 2 A = 460 W; 2 kW × 3 h = 6 kWh.

## Repetition / wording observations

These are content-quality notes, not incorrect keys:
1. Railway ALP indexes 3 and 16 both ask which device converts mechanical energy into electrical energy (generator).
2. Railway ALP indexes 26 and 32 both test Ohm's law (V=IR).
3. Railway ALP indexes 8 and 40 repeat the same 12 V / 4 Ω current calculation (3 A).
4. Railway ALP indexes 18 and 25 repeat fuse overcurrent protection.
5. Railway Technician indexes 4, 11, 13, 15 and 20 repeat common electrical safety/instrument concepts also found in ALP; some repetition is expected for trade-exam preparation, but the bank would benefit from broader topic coverage.
6. Railway Group D index 32 repeats the doubling sequence 3, 6, 12, 24 → 48 already present in Railway NTPC index 30.
7. Railway Group D indexes 34 and 38 both test ammeter/current measurement and copper conductivity respectively recur in several nearby bank items. These are concept repetitions rather than exact duplicates.

## Technical wording notes

- Railway Group D index 46 says a freely suspended compass needle indicates north–south. This is a useful approximation; it aligns with Earth's magnetic field, and magnetic north is not exactly geographic north.
- Railway ALP index 19 correctly distinguishes magnetic flux (weber) from magnetic flux density (tesla).
- Railway ALP index 29 describes the usual radiator coolant mixture appropriately; formulations vary by vehicle.
- Railway Technician index 6 describes a pulley system; the option “Pulley” is the correct simple-machine category.

## Scope limitation

This is a static review of the stored question, options, answer index, and explanation. It is not a claim that all 100 questions were matched against an official final answer key from a particular recruitment examination or cycle.

## Disposition

**Batch result:** 100/100 structurally valid; no definite incorrect answer key found. Repetition and wording refinements are recorded for a future separately approved editing pass.

**Cumulative answer-key review:** 800 / 1,089 records (73.5%).

**No production question-bank data, main-branch files, Firebase rules, or deployments were changed.**
