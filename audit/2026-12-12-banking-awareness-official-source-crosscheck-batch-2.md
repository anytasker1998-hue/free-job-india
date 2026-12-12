# Banking Awareness — Official Source Cross-check Batch 2
Date: 12 December 2026
Branch: audit-question-banks-mocktests-2026-12-12
Scope: Read-only check of selected banking-awareness questions in `assets/js/question-banks.js` against RBI, DICGC, NPCI and Government of India primary sources.

## Records reviewed

| Bank / index | Subject | Finding | Status |
|---|---|---|---|
| `ibpsPoQuestions[3]` | RBI and monetary policy | RBI is India's monetary authority; its MPC sets the policy repo rate. | PASS |
| `ibpsPoQuestions[6]` | Repo rate definition | Repo is the rate at which RBI lends short-term funds to banks against eligible securities. | PASS |
| `ibpsPoQuestions[20]` | CRR | Scheduled banks maintain CRR with RBI. | PASS |
| `sbiPoQuestions[2]` | MPC membership | MPC has six members: three RBI members and three Central Government appointees. | PASS |
| `sbiPoQuestions[8]` | UPI operator | NPCI developed/operates the UPI infrastructure. | PASS |
| `ibpsPoQuestions[34]` | Deposit insurance limit | DICGC cover is up to ₹5 lakh per depositor per bank, including principal and interest, in same right/capacity. | PASS |
| `sbiClerkQuestions[50]` | NEFT availability and batches | NEFT is available 24x7x365 and operates in half-hourly batches. | PASS |
| `sbiClerkQuestions[26]` | IMPS | Existing key says IMPS supports instant, round-the-clock interbank transfers. This source check did not independently validate the detailed operating rules. | NOT CERTIFIED IN THIS BATCH |

## Important current-affairs note
RBI's official home page showed the policy repo rate at 6.00% as at 1:00 pm on 11 December 2026. The RBI MPC resolution dated 4 December 2026 records a 50-basis-point increase to 6.00%. The inspected question bank tests the definition of repo rate, not a numerical current repo-rate value; no static numerical rate item was found in the reviewed records. If a current-rate question is added, it must carry an “as of” date and be refreshed after each MPC decision.

## Primary sources
1. RBI, Monetary Policy Resolution, 4 December 2026: https://www.rbi.org.in/scriptS/BS_PressReleaseDisplay.aspx?prid=64116
2. RBI official current rates page (rates as at 11 December 2026): https://rbi.org.in/Home.aspx
3. RBI NEFT FAQ, updated 20 November 2026: https://rbi.org.in/scripts/FAQDisplay.aspx?Id=60
4. Government of India, MPC composition notice, 1 October 2024: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2060887&lang=2&reg=48
5. NPCI UPI FAQ: https://www.npci.org.in/what-we-do/upi/faqs
6. DICGC FAQ: https://www.dicgc.org.in/FAQs

## Limits
- This is a selected factual cross-check, not verification against a named recruitment cycle's final answer key.
- No production question-bank data was changed.
- No deployment, Firebase change, or production workflow was triggered.
