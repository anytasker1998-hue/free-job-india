# Banking Awareness — Official Source Cross-check Batch 5
Date: 12 December 2026
Branch: audit-question-banks-mocktests-2026-12-12
Scope: Selected KYC, account types, IFSC, cheque and insurance-regulator facts from the main question bank. Read-only review.

## Results

| Bank / index | Stored answer / claim | Official-source finding | Status |
|---|---|---|---|
| `ibpsPoQuestions[9]` | Aadhaar commonly used for KYC identity verification, subject to rules | RBI KYC FAQ lists proof of possession of Aadhaar among Officially Valid Documents, subject to applicable verification rules. | PASS |
| `ibpsPoQuestions[35]` / `sbiPoQuestions[44]` | KYC = Know Your Customer | RBI defines KYC as obtaining and verifying customer identity/address and related information. | PASS |
| `ibpsPoQuestions[36]` / `ibpsClerkQuestions[41]` | PAN used for tax identification; PAN alone not residential address proof | RBI KYC FAQ requires PAN or Form 60 in addition to an OVD; PAN is not itself listed as the name-and-address OVD. | PASS |
| `ibpsPoQuestions[47]` / `ibpsClerkQuestions[7]` / `sbiPoQuestions[37]` / `sbiClerkQuestions[41]` | Current account used for frequent business transactions; generally non-interest-bearing | RBI definition identifies current account as a non-interest-bearing demand deposit, with withdrawals allowed subject to balance/agreement. | PASS |
| `ibpsClerkQuestions[19]` | Savings account used by individuals for deposits/withdrawals and earns interest | RBI defines savings deposit as an interest-bearing demand deposit, subject to withdrawal restrictions set by the bank. | PASS |
| `ibpsPoQuestions[49]` / `ibpsClerkQuestions[20]` | Fixed deposit holds lump sum for agreed tenure and earns interest | RBI term-deposit definition covers interest-bearing deposits for a fixed period. Wording is correct for a fixed deposit. | PASS |
| `ibpsClerkQuestions[22]` / `sbiClerkQuestions[45]` | IFSC identifies a bank branch; 11-character alphanumeric code | RBI NEFT FAQ confirms IFSC is 11 characters, identifies the bank branch, and gives the 4-bank/zero/6-branch structure. | PASS |
| `ibpsClerkQuestions[33]` / `ibpsClerkQuestions[43]` / `sbiClerkQuestions[32]` | Cheque is a payment instruction and a negotiable instrument; Aadhaar is not one | Negotiable Instruments Act, 1881 defines cheque and related negotiable instruments; Aadhaar is an identity document, not an instrument under the Act. | PASS |
| `ibpsPoQuestions[50]` / `ibpsClerkQuestions[47]` / `sbiPoQuestions[26]` | IRDAI regulates/supervises insurance sector | Government of India Department of Financial Services identifies IRDAI as the insurance regulator; statutory framework is under IRDA Act, 1999. | PASS |

## Precision notes
- RBI KYC FAQ lists Aadhaar proof among Officially Valid Documents; Aadhaar use remains subject to the applicable legal rules and accepted verification method. Existing question explanation already includes this qualification.
- RBI's formal definition of a current account is a non-interest-bearing demand deposit. The question's “generally used by businesses” framing is a practical description, not an exclusive legal definition.
- IFSC is 11 alphanumeric characters: first four identify bank, fifth is zero, last six identify branch.
- RBI definitions distinguish savings deposits (interest-bearing demand deposits) from current accounts (non-interest-bearing demand deposits).
- The Negotiable Instruments Act covers promissory notes, bills of exchange and cheques.

## Primary sources
1. RBI KYC FAQ (updated 9 June 2025): https://www.rbi.org.in/commonman/English/scripts/FAQs.aspx?Id=3782
2. RBI NEFT FAQ (updated 20 November 2026): https://www.rbi.org.in/CommonPerson/english/scripts/FAQs.aspx?Id=274
3. RBI Data Definitions — Current, Savings and Term Deposits: https://www.rbi.org.in/hindi/Scripts/DataDefinition.aspx
4. India Code — Negotiable Instruments Act, 1881: https://www.indiacode.nic.in/bitstream/123456789/2189/1/a1881-26.pdf
5. Department of Financial Services — IRDAI: https://financialservices.gov.in/insurance-regulatory-and-development-authority-india-irdai

## Scope limitation
Selected factual cross-check only; not a complete review of every banking question or a named recruitment cycle's final answer key. No production question-bank data, main-branch files, Firebase rules, Cloudflare settings or deployments were changed.
