# Batch 29 — Four Banking Question Banks Bulk Audit (201 Records)

Date: 2026-12-12  
Source: `assets/js/question-banks.js` on `main`  
Audit scope: Four banking practice banks, first 50 records each where available:
- `ibpsPoQuestions[0–49]`: 50
- `ibpsClerkQuestions[0–49]`: 50
- `sbiPoQuestions[0–49]`: 50
- `sbiClerkQuestions[0–50]`: 51
Total: **201 distinct array records**.

## Results

- PASS: 199
- HOLD: 2
- Confirmed incorrect answer keys: 0
- Confirmed arithmetic/key defects: 0
- Production edits: 0

This is a content/key cross-check of the selected records, not a certification against official IBPS/SBI recruitment exam answer keys.

## HOLD records (do not auto-edit)

| Bank/index | Current selected answer | Why HOLD | Suggested correction |
|---|---|---|---|
| `ibpsPoQuestions[38]` | Monetary Policy Committee | The selected body is right, but the stem says “recommends policy rates”; the RBI Act assigns the MPC the role of determining the policy rate. This is a wording defect, not a wrong option. | Change stem to “Which committee determines the policy repo rate in India?” |
| `sbiPoQuestions[13]` | Some banks' digital services require security | The syllogism premise says “Some banks are digital” but the conclusion changes the relation to “those banks' digital services”. The conclusion is plausible but not strictly guaranteed by the exact wording. | Change premise to “Some banks provide digital services. All digital services require security.” |

## PASS coverage summary

All remaining 199 selected answers were checked for internal correctness:
- Arithmetic: simple/compound interest, percentage change, profit/loss, discount, ratio, partnership, average, speed, time/work, boats/streams, mixture, series and seating/position calculations.
- Banking and finance: RBI, repo rate, CRR, NEFT, RTGS, NPA, DICGC, KYC, PAN, IFSC, account types, payment systems, SEBI, IRDAI, NPCI/UPI/NETC.
- Reasoning and English: number/letter series, coding, direction, syllogism, grammar, spelling, synonyms and antonyms.
- General knowledge: standard institutional facts and concepts.

## Official reference cross-checks

- RBI's current MPC overview confirms a six-member committee and that it determines the policy repo rate: https://www.rbi.org.in/scripts/FS_Overview.aspx?fn=2752
- RBI payment systems FAQ describes RTGS as real-time gross settlement and NEFT as RBI's nationwide electronic transfer system: https://www.rbi.org.in/scripts/FS_FAQs.aspx?Id=144&fn=9
- RBI's updated NEFT FAQ (20 November 2026): https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/FAQNEFT20112026.pdf
- RBI payment-system regulation / central-bank role: https://www.rbi.org.in/commonperson/English/Scripts/Departments.aspx
- DICGC confirms maximum deposit insurance of ₹5 lakh per depositor per bank in the same right and capacity: https://www.dicgc.org.in/guide-to-deposit-insurance
- SEBI investor booklet explains SEBI's securities-market regulatory mandate: https://investor.sebi.gov.in/pdf/reference-material/languages/english/SM%20Booklet_English_SEBI%20-%20Final_8ap%202022_low.pdf
- NPCI NETC circular describes NETC FASTag clearing and settlement: https://www.npci.org.in/uploads/NETC_FAS_Tag_Consolidated_Circular_fdfa1281b1.pdf
- RBI describes the central role in regulating payment systems and NPCI's umbrella role for retail payments: https://www.rbi.org.in/commonperson/English/Scripts/Departments.aspx

## Repetition flags

Cross-bank repetition exists in the question sets, especially:
- Simple-interest and compound-interest templates.
- Number-series patterns (doubling / ×2+1 or ×2+2).
- Average-speed and train/platform calculations.
- Repo rate, CRR, NPA, NEFT, RTGS, DICGC, current-account and fixed-deposit facts.
- Common English spelling and vocabulary prompts.

These are concept-level repetition flags, not a claim that all are exact duplicates. Keep the questions in place until a separate editorial deduplication pass approves any removals.

## Safety and change control

This was a read-only review of the main-branch question data. No production question bank, source file, Firebase data/rules, Cloudflare settings, GitHub Actions workflow, or deployment was changed. The audit report alone is committed to the audit branch.
