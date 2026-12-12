# Banking Awareness Official-Source Cross-check — Batch 15

Date: 12 December 2026  
Scope: 20 distinct question records from the four banking question banks in `assets/js/question-banks.js`. Read-only review only. No question data, production code, Firebase data, or deployment was changed.

## Results

**18 records supported by official primary sources; 2 records not certified in this batch.** “Not certified” means the source located in this review did not explicitly verify the exact claim; it does not mean the answer is necessarily wrong.

| Bank / index | Question topic | Result | Finding |
|---|---|---|---|
| `ibpsPoQuestions[35]` | KYC full form | PASS | RBI's KYC material expands the term as Know Your Customer and defines it as customer identity/address and related due-diligence verification. |
| `ibpsPoQuestions[38]` | MPC membership | PASS | RBI states the Monetary Policy Committee has six members. |
| `ibpsPoQuestions[50]` | Insurance regulator | PASS | IRDAI's statutory duty is to regulate, promote and ensure orderly growth of insurance and re-insurance business. |
| `sbiPoQuestions[26]` | Insurance regulator | PASS | Same IRDAI primary-source confirmation. |
| `sbiPoQuestions[39]` | Body deciding policy repo rate | PASS | RBI confirms the six-member MPC determines the policy rate. |
| `ibpsClerkQuestions[19]` | Savings account | PASS | RBI defines savings deposits as interest-bearing demand deposits subject to withdrawal restrictions. |
| `ibpsClerkQuestions[20]` | Fixed-period bank deposit | PASS | RBI defines a term deposit as an interest-bearing deposit received for a fixed period. |
| `ibpsClerkQuestions[22]` | IFSC | PASS | RBI confirms IFSC uniquely identifies a bank branch participating in NEFT and is an 11-character alphanumeric code. |
| `ibpsClerkQuestions[32]` | Safe digital banking | PASS | RBI advises customers never to share passwords, PINs, UPI PINs, OTPs or card details. |
| `ibpsClerkQuestions[34]` | RTGS | PASS | RBI defines RTGS as continuous real-time, transaction-by-transaction settlement; it is available 24x7x365. |
| `ibpsClerkQuestions[47]` | Insurance regulator | PASS | IRDAI official duties page confirms its regulatory role. |
| `sbiClerkQuestions[20]` | IMPS | PASS | NPCI describes IMPS as an instant, real-time, 24x7 interbank payment service. |
| `sbiClerkQuestions[32]` | Negotiable instrument | PASS | RBI's explanation of the Negotiable Instruments Act lists promissory notes, bills of exchange and cheques. |
| `sbiClerkQuestions[33]` | ATM full form | PASS | RBI expands ATM as Automated Teller Machine. |
| `sbiClerkQuestions[38]` | Currency notes issued by RBI, except ₹1 | PASS | RBI says it is the nation's note-issuing authority; its currency FAQ identifies ₹1 notes as issued by Government of India. |
| `sbiClerkQuestions[45]` | IFSC | PASS | RBI confirms the branch-identification purpose and 11-character format. |
| `ibpsPoQuestions[26]` | NPA full form | NOT CERTIFIED | The RBI material found defines NPA classification criteria, but the retrieved official excerpt did not explicitly expand the acronym for this exact question. |
| `sbiPoQuestions[20]` | NPA full form | NOT CERTIFIED | Same evidence limitation; do not mark as officially source-certified from this batch. |
| `ibpsPoQuestions[42]` | Payment-system regulator | PASS | RBI's payment-system FAQs and statutory framework identify RBI's role in payment and settlement systems. |
| `sbiPoQuestions[22]` | Repo rate definition | PASS | RBI's monetary-policy framework identifies the policy repo rate as the policy rate; the question's basic definition is consistent with RBI's monetary-policy explanation. |

## Official primary sources consulted

- RBI, KYC FAQs: https://m.rbi.org.in/commonman/English/scripts/FAQs.aspx?Id=3782
- RBI, Monetary Policy Committee overview: https://rbi.org.in/Scripts/FS_Overview.aspx?fn=2752
- IRDAI, Duties, powers and functions: https://old.irdai.gov.in/ADMINCMS/cms/NormalData_Layout.aspx?mid=1.2&page=PageNo101
- RBI, Data Definitions (current/savings/term deposits): https://www.rbi.org.in/scripts/DataDefinition.aspx
- RBI, IFSC / NEFT FAQ: https://rbi.org.in/commonman/english/Scripts/FAQs.aspx?Id=274
- RBI, Safe Digital Banking Practices: https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=53185
- RBI, RTGS FAQ: https://www.rbi.org.in/scripts/FS_FAQs.aspx?Id=65
- NPCI, IMPS: https://www.npci.org.in/product/IMPS
- RBI, Payment Instruments in India: https://www.rbi.org.in/SCRIPTs/PublicationsView.aspx?id=156
- RBI, ATM FAQ: https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/FAQATM04072025.pdf
- RBI, Indian Currency FAQ: https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/INDIANCURRENCY15042025.pdf
- RBI, Payment and Settlement Systems FAQs: https://www.rbi.org.in/scripts/FS_FAQs.aspx?Id=60
- RBI, Monetary Policy Instruments / Repo Rate: https://rbi.org.in/scripts/FS_Overview.aspx?fn=2752

## Safety boundary

This report is an audit artifact on the audit branch only. It does not change production question banks. The two NPA acronym records remain explicitly uncertified pending an exact official source.
