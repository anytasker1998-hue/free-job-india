# Banking Awareness Official-Source Cross-check — Batch 11

Date: 2026-12-12
Repository source: `assets/js/question-banks.js` on `main`
Audit branch: `audit-question-banks-mocktests-2026-12-12`

## Results

### PASS — 4 selected items

1. `ibpsPoQuestions[47]` — frequent business transactions
   - Key: Current account.
   - The Ministry of Finance, Department of Financial Services describes current accounts as generally operated by companies and firms, non-interest-bearing and intended to provide liquidity. RBI's data definitions also describe current accounts as non-interest-bearing demand deposits with withdrawals allowed as per balance/agreed terms.
   - Sources: https://financialservices.gov.in/banking ; https://www.rbi.org.in/scripts/DataDefinition.aspx

2. `ibpsPoQuestions[49]` — lump-sum deposit for a fixed period
   - Key: Fixed Deposit account.
   - DFS describes fixed deposits as having a fixed tenure and earning interest. RBI defines term deposits as interest-bearing deposits received for a fixed period.
   - Sources: https://financialservices.gov.in/banking ; https://www.rbi.org.in/scripts/DataDefinition.aspx

3. `sbiPoQuestions[65]` — organisation responsible for Aadhaar
   - Key: UIDAI.
   - UIDAI's official About page states that it is the statutory authority created under the Aadhaar Act and was created to issue Aadhaar numbers; the Act assigns enrolment and authentication functions to UIDAI.
   - Sources: https://uidai.gov.in/en/about-uidai ; https://uidai.gov.in/en/aadhaar-act

4. `ibpsClerkQuestions[43]` — negotiable instrument
   - Key: Cheque.
   - RBI's Payment Instruments explainer states that the Negotiable Instruments Act defines a negotiable instrument to include a promissory note, bill of exchange or cheque, and describes a cheque as a bill of exchange drawn on a specified banker.
   - Source: https://www.rbi.org.in/scripts/PublicationsView.aspx?id=156

### NEEDS WORDING REVIEW — 1 item

5. `sbiClerkQuestions[7]` — “Which card allows cash withdrawal from an ATM?”
   - Repository key: Debit card.
   - RBI's ATM FAQ says ATM/ATM-cum-debit cards, credit cards and prepaid cards (as permitted by the issuer) may be used at ATMs. RBI's debit-card definition confirms debit cards can withdraw cash, but the question as worded is not unique.
   - Recommendation: revise the stem to “Which card is linked to a savings/current bank account and can be used for cash withdrawal?” before treating the answer as uniquely determined.
   - Sources: https://www.rbi.org.in/scripts/faqview.aspx?Id=75 ; https://www.rbi.org.in/scripts/DataDefinition.aspx

## Scope and safety
- Selected banking-awareness items only; this is not a full 1,089-answer official-key certification.
- No production question bank, answer, explanation, website code, Firebase data, or deployed site was changed.
- No production workflow was triggered.
