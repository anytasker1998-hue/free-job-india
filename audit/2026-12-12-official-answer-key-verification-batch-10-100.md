# Official Answer-Key Verification — Batch 10 (100 records)

**Date:** 12 December 2026  
**Branch:** `audit-question-banks-mocktests-2026-12-12`  
**Source:** `assets/js/question-banks.js` on the audit branch.

## Coverage

| Bank | Source indexes (zero-based) | Checked |
|---|---:|---:|
| `ibpsClerkQuestions` | 17–49 | 33 |
| `sbiPoQuestions` | 0–49 | 50 |
| `sbiClerkQuestions` | 0–16 | 17 |
| **Total** | | **100** |

## Structural and answer checks

- All 100 records contain a non-empty stem, exactly four options, a valid integer answer index (0–3), and a non-empty explanation.
- The marked answer is consistent with the explanation.
- Quantitative items were independently recalculated, including percentages, ratios, profit/loss, simple and compound interest, work/time, speed, averages, series and boat/stream calculations.
- No definite incorrect answer key was identified in this batch.

## Calculation checks (examples)

- IBPS Clerk: 12% of 800 = 96 → 800; 12.5% of 640 = 80; ₹5,000 at 6% SI for 2 years = ₹600; 18% of ₹25,000 = ₹4,500; 75% spending from ₹20,000 leaves ₹5,000; average of 14,18,22,26 = 20; 3 pens at ₹45 means 8 cost ₹120; 234 is divisible by 9; 5 pens at ₹60 means 8 cost ₹96.
- SBI PO: 20% increase then 20% decrease = 4% net decrease; 4,000:6,000 investment ratio gives B ₹3,000 of ₹5,000 profit; 120 m in 6 seconds = 72 km/h; 10% compound interest on ₹1,000 for 2 years = ₹210; ₹12,100 amount at 10% compound interest for 2 years implies ₹10,000 principal; 30 km downstream in 2 h and upstream in 3 h gives stream speed 2.5 km/h; 15 and 10 day work rates together finish in 6 days; 40% of a number = 180 gives 450.
- SBI Clerk: 15% of 800 = 120; ₹3,000 in 2:3 gives larger share ₹1,800; 9 workers × 8 days = 72 worker-days; ₹1,000 less 10% = ₹900; 12th from left and 18th from right gives 29 people; 3 pencils for ₹18 means 8 cost ₹48.

## Repetition / quality observations

These are repetition or scope notes, not wrong answer keys:
1. SBI PO index 12 repeats the `6,13,27,55 → 111` sequence used elsewhere in the bank (index 31).
2. SBI PO index 9 and SBI Clerk index 11 both test the consecutive-square sequence ending at 36.
3. SBI PO index 14 and SBI Clerk index 27 both test “Neither” with a singular verb.
4. IBPS Clerk index 21 and index 44 both ask 12.5% of 640 = 80.
5. IBPS Clerk index 23 and index 30 both ask ₹5,000 at 6% simple interest for 2 years = ₹600.
6. SBI PO contains multiple similar compound-interest, profit/loss and ratio calculations. This supports practice but limits variety.
7. SBI Clerk has a balanced mixture of basic banking awareness, arithmetic, reasoning and English in this short sampled segment.

## Wording / factual precision notes

- SBI Clerk index 9 distinguishes India's World Savings Day observance (30 October) from the international observance commonly dated 31 October. Keep both qualifiers in the explanation; omitting the India/international distinction would make the item ambiguous.
- IBPS Clerk index 41 correctly notes that PAN is not, by itself, proof of residential address for KYC; retain this caveat.
- IBPS Clerk index 34's RTGS description should be understood as gross, real-time settlement of transactions individually; avoid implying it is exclusively for high-value transfers without qualifying the current minimum transaction threshold and applicable RBI rules.
- SBI PO index 22 is a basic repo-rate definition; current RBI liquidity-framework terminology and operational details can change, so detailed explanatory text should be reviewed against the current RBI policy framework when the bank is refreshed.

## Scope limitation

This is a static review of the stored stems, options, answer indices and explanations. It is not a claim that every item has been matched to an official final answer key for a specific IBPS/SBI recruitment cycle.

## Disposition

**Batch result:** 100/100 structurally valid; no definite incorrect answer key found. Repetition and wording refinements are logged for a future separately approved editing pass.

**Cumulative answer-key review:** 1,000 / 1,089 records (91.8%).

**No production question-bank data, main-branch files, Firebase rules, or deployments were changed.**
