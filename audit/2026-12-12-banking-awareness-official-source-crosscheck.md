# Official Primary-Source Cross-Check — Banking Awareness Sample
Date: 12 December 2026
Branch: audit-question-banks-mocktests-2026-12-12
Scope: Three existing question records checked against current/authoritative RBI material. This is a supplemental evidence pass, not a full official-key certification of all 1,089 items.

## Results

| Bank / index | Claim checked | Primary-source finding | Disposition |
|---|---|---|---|
| `sbiPoQuestions[22]` | Repo rate is the rate at which RBI lends to banks against securities | RBI's publication explains repo as short-term collateralised borrowing against securities; RBI's LAF repo is the relevant RBI liquidity operation. | PASS. Existing key “Repo rate” and concise explanation are correct. |
| `ibpsClerkQuestions[34]` | RTGS processes high-value payments individually in real time | RBI FAQ updated 14 Oct 2026 says RTGS settles continuously, transaction-by-transaction, individually, and is primarily for large-value transfers; customer minimum ₹2 lakh. | PASS. Existing key “RTGS” is correct. Explanation can be made more precise by retaining “primarily intended for large-value” rather than implying a strict category without mentioning the ₹2 lakh minimum. |
| `ibpsClerkQuestions[41]` | PAN is commonly requested for tax identification in KYC; PAN alone is not address proof | RBI KYC financial-literacy material explicitly distinguishes PAN as identity proof only from documents serving both identity and address proof. | PASS. Existing explanation correctly cautions that PAN alone is not residential-address proof. |

## Source references
1. RBI, RTGS FAQ (updated 14 October 2026): https://www.rbi.org.in/scripts/FS_FAQs.aspx?Id=65
2. RBI, publication on repo operations and collateralised borrowing: https://www.rbi.org.in/scriptS/PublicationsView.aspx?id=23794
3. RBI, Know Your Customer information: https://rbi.org.in/commonman/Upload/english/Content/PDFs/Know%20Your%20Customer.pdf

## Limitations
- This sample does not constitute an official answer-key match for any named recruitment cycle.
- A recruitment board's final answer key is the appropriate source for exam-specific disputed questions.
- No question-bank content was changed; no production branch or deployment was touched.
