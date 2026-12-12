# Banking Awareness Official-Source Cross-check — Batch 12

Date: 2026-12-12
Repository source: `assets/js/question-banks.js` on `main`
Audit branch: `audit-question-banks-mocktests-2026-12-12`

## Previously unresolved item now certified

### PASS — `sbiPoQuestions[48]`: CASA expansion
- Question: “What does CASA stand for in banking?”
- Repository key: “Current Account and Savings Account”.
- Official-source evidence: A SEBI-hosted offer document explicitly defines CASA as current account deposits and savings account deposits together. This directly supports the answer's expansion.
- Supporting official source: https://www.sebi.gov.in/sebi_data/attachdocs/nov-2023/1699531924694.pdf (see KPI definitions; CASA ratio).
- Additional corroboration: Axis Bank's official educational article expands CASA as “Current Account and Savings Account”: https://www.axis.bank.in/blogs/savings-account/what-is-casa-in-banking

## Result
- The unresolved CASA item from Batch 10 is now **PASS**.
- This does not certify all 1,089 answers; the check is limited to the named question.
- No production question bank, answer, explanation, website code, Firebase data, or deployed site was changed.
- No production workflow was triggered.
