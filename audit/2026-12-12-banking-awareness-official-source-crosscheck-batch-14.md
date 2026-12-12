# Banking Awareness Official-Source Cross-check — Batch 14

Date: 2026-12-12
Repository source: `assets/js/question-banks.js` on `main`
Audit branch: `audit-question-banks-mocktests-2026-12-12`

## Results

### PASS — `sbiClerkQuestions[19]`: safe internet banking practice
- Question asks for the safest internet-banking practice.
- Repository key: “Enable two-factor authentication”.
- RBI's 2026 Digital Payment Security Controls require banks to implement multi-factor authentication for electronic payments and fund transfers, subject to specified exceptions. This supports MFA as the best choice among the listed options.
- Official source: https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13624
- RBI customer guidance also advises avoiding public/unsecured Wi-Fi and never sharing credentials or OTPs: https://rbi.org.in/commonman/images/FAME202426022024.pdf

### WORDING REVIEW — `sbiClerkQuestions[22]`: PAN as identity and tax identification
- Existing stem says PAN card is “proof of identity and tax identification”.
- PAN is a tax identifier, but the wording may incorrectly imply PAN is a generally accepted standalone KYC Officially Valid Document (OVD) for identity/address verification.
- Recommended stem: “Which document is commonly used as a tax identification number/document in India?”
- Keep PAN card as the answer; do not imply it alone satisfies all KYC identity/address requirements.
- RBI KYC FAQ: https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/KYC09062025.pdf

## Not certified in this batch
- `ibpsPoQuestions[9]` Aadhaar as a commonly used KYC identity document was not certified here; KYC acceptance has conditions and alternatives.
- Other previously audited payment-system and UIDAI items were not recounted.

## Scope and safety
- One selected item passed; one needs wording review.
- This is not full official final-answer-key certification of the 1,089 bank questions.
- No production question bank, answer, explanation, website code, Firebase data, or deployed site was changed.
- No production workflow was triggered.
