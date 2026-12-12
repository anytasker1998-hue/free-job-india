# Official Answer-Key Verification — Batch 09 (100 records)

**Date:** 12 December 2026  
**Branch:** `audit-question-banks-mocktests-2026-12-12`  
**Source:** `assets/js/question-banks.js` on the audit branch.

## Coverage

| Bank | Source indexes (zero-based) | Checked |
|---|---:|---:|
| `railTechnicianQuestions` | 23–49 | 27 |
| `ibpsPoQuestions` | 0–55 | 56 |
| `ibpsClerkQuestions` | 0–16 | 17 |
| **Total** | | **100** |

## Structural and answer-key checks

- All 100 records contain a non-empty question stem, exactly four options, a valid integer answer index (0–3), and a non-empty explanation.
- Selected answer indices agree with the answers stated in their explanations.
- Numerical calculations and standard formula questions were independently checked; no definite incorrect answer key was identified.
- Banking concepts were reviewed for basic correctness and appropriate distinctions.

## Numerical verification examples

- IBPS PO: ₹8,000 at 5% simple interest for 2 years = ₹800; sequence 3,8,18,38 → 78; 20% more than 150 = 180; joint work rates 1/12 + 1/18 = 5/36, hence 7.2 days; 150 m train + 250 m platform in 20 s = 72 km/h; average of five = 24 and four sum = 86, fifth = 34; 10% compound interest on ₹1,000 for 2 years = ₹210; ₹12,100 at 10% compound interest for 2 years implies principal ₹10,000; 25% increase then 20% decrease gives no net change; 40% of a number = 240 gives 600.
- IBPS Clerk: 25% of 640 = 160; ₹500 to ₹575 = 15% profit; ₹4,000 at 5% simple interest for 3 years = ₹600; 6 pens for ₹90 means 10 cost ₹150; ₹750 less 20% = ₹600; ratio 5:4 of 45 gives 20 girls; equal-distance average speed at 30 and 60 km/h = 40 km/h.
- Railway Technician: resistor limits current; transformer changes AC voltage; rectifier converts AC to DC; RCCB trips on residual-current imbalance; protective earth is conventionally green/yellow; electrical units and instrument identifications checked.

## Repetition / question-quality observations

These are not wrong answer keys:
1. IBPS PO index 40 and IBPS Clerk index 11 both use the sequence 4, 9, 19, 39 → 79.
2. IBPS PO index 3 and index 53 both test RBI as India's central bank; index 42 also tests RBI's payment-system regulatory role.
3. IBPS PO index 47 and IBPS Clerk index 7 both test current accounts for frequent business transactions.
4. IBPS PO has several repeated simple-interest, percentage, profit/loss, and number-series patterns. Repetition can support practice, but a wider mix of banking awareness and reasoning topics would improve variety.
5. Railway Technician indexes 34 and 35 both cover overcurrent / leakage protection at a broad level; indexes 27, 38 and 43 repeat insulator/semiconductor material knowledge; indexes 41 and 42 cover resistance and power units.
6. Railway Technician indexes 30, 32, 35, 41, 42, 43, 45, 46, 47 and 49 show a strong concentration of basic electrical concepts. This is relevant to the trade, but should be balanced with tools, workshop practice, safety procedures and applied troubleshooting.

## Scope limitation

This is a static review of the stored question text, options, answer index and explanation. It is not a claim that every item was compared with a specific IBPS/RRB official examination's final answer key or notification.

## Disposition

**Batch result:** 100/100 structurally valid; no definite incorrect answer key found. Repetition and coverage-balance notes are recorded for a future separately approved editing pass.

**Cumulative answer-key review:** 900 / 1,089 records (82.6%).

**No production question-bank data, main-branch files, Firebase rules, or deployments were changed.**
