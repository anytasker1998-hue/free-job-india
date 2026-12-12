# Combined Banking Awareness Official-Source Cross-check — Batch 10

Date: 2026-12-12
Repository source: `assets/js/question-banks.js` on `main`
Audit branch: `audit-question-banks-mocktests-2026-12-12`

## Results

### PASS — 4 selected items

1. `sbiPoQuestions[41]` — “Which financial statement shows a company's assets and liabilities?”
   - Key: Balance sheet.
   - RBI's harmonised banking-statistics guidance explicitly references the prescribed bank balance-sheet format and classifies balance-sheet heads including assets and liabilities.
   - Source: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=3328

2. `sbiPoQuestions[49]` — “Which market deals mainly in newly issued securities?”
   - Key: Primary market.
   - SEBI investor education material identifies the primary market as the new-issues market where companies/institutions raise funds by issuing new securities.
   - Source: https://investor.sebi.gov.in/pdf/reference-material/ppt/PPT-3%20How%20to%20invest%20in%20Intial%20Public%20Offer_%20Feb%202025.pdf

3. `ibpsClerkQuestions[33]` — “A cheque is primarily an instruction to:”
   - Key: Transfer or pay money.
   - RBI's payment-instruments explainer describes a cheque as a bill of exchange drawn on a specified banker, payable on demand, and explains that it directs payment to the payee/holder.
   - Source: https://www.rbi.org.in/scripts/PublicationsView.aspx?id=156

4. `ibpsClerkQuestions[38]` — “Which institution regulates banks in India?”
   - Key: RBI.
   - RBI's official banking-regulation and supervision material identifies the Reserve Bank as the authority responsible for regulation and supervision of banks.
   - Source: https://www.rbi.org.in/

### NOT CERTIFIED — 1 item

5. `sbiPoQuestions[48]` — “What does CASA stand for in banking?”
   - Key in repository: “Current Account and Savings Account”.
   - The expansion is widely used in banking, but the official primary-source search in this batch did not locate a suitable RBI/NPCI/SEBI document explicitly expanding the acronym. Do not treat this item as officially source-certified in this batch.

## Scope and safety
- Selected banking-awareness items only; this is not a full 1,089-answer official-key certification.
- No production question bank, answer, explanation, website code, Firebase data, or deployed site was changed.
- No production workflow was triggered.
