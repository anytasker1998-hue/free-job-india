# Banking Awareness — Official Source Cross-check Batch 3
Date: 12 December 2026
Branch: audit-question-banks-mocktests-2026-12-12
Scope: Read-only verification of IMPS, UPI and NEFT statements in the main-branch question bank.

## Results

| Bank / index | Stored claim | Official-source finding | Status |
|---|---|---|---|
| `sbiClerkQuestions[26]` | IMPS supports instant, 24×7 interbank transfers | NPCI describes IMPS as a real-time service available round-the-clock and instant transfers across participating members. | PASS |
| `sbiPoQuestions[8]` | NPCI operates UPI | NPCI's official UPI FAQ identifies UPI as developed by NPCI. | PASS |
| `sbiClerkQuestions[20]` | UPI is NPCI's instant interbank payment system | NPCI says UPI is an instant payment system developed by NPCI and transfers between bank accounts. | PASS |
| `sbiClerkQuestions[50]` | NEFT operates in half-hourly batches and is available 24×7 | RBI NEFT FAQ updated 20 November 2026 confirms 24×7×365 and half-hourly batches. | PASS |
| `ibpsPoQuestions[19]` | RTGS settles each payment individually in real time | RBI describes RTGS as real-time gross settlement, transaction-by-transaction; the core definition is correct. | PASS |

## Precision note
The NEFT question wording “processes electronic fund transfers in half-hourly batches” is accurate. RBI's current FAQ describes NEFT as a nationwide centralized payment system owned and operated by RBI, available 24×7×365, with batches at half-hourly intervals. Do not confuse this with RTGS, which settles transactions individually in real time, or IMPS, which is an instant real-time 24×7 service.

## Primary sources
1. NPCI, IMPS product and customer FAQ: https://www.npci.org.in/product/IMPS
2. NPCI, IMPS Consolidated Circular (2026): https://www.npci.org.in/uploads/IMPS_Consolidated_Circular_final_d2392682fb.pdf
3. NPCI, UPI FAQ: https://www.npci.org.in/what-we-do/upi/faqs
4. RBI, NEFT FAQ updated 20 November 2026: https://www.rbi.org.in/scripts/FS_FAQs.aspx?Id=60
5. RBI, RTGS/NEFT payment systems overview: https://rbi.org.in/scripts/FS_FAQs.aspx?Id=144

## Scope limitation
This is a primary-source fact check of the stored definitions, not matching to a named recruitment cycle's official final answer key. The review does not certify every banking question in the full 1,089-record bank.

No production question-bank data, main-branch files, Firebase rules, Cloudflare settings or deployments were changed.
