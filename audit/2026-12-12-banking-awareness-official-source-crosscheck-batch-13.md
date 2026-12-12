# Banking Awareness Official-Source Cross-check — Batch 13

Date: 2026-12-12
Repository source: `assets/js/question-banks.js` on `main`
Audit branch: `audit-question-banks-mocktests-2026-12-12`

## Results — 2 newly selected items

### PASS — `ibpsPoQuestions[15]`: NEFT full form
- Question: “What is the full form of NEFT?”
- Repository key: National Electronic Funds Transfer.
- RBI's official NEFT FAQ spells out the system's full name as “National Electronic Funds Transfer (NEFT)”.
- Source: https://www.rbi.org.in/scripts/FS_FAQs.aspx?Id=60&fn=9

### PASS — `ibpsPoQuestions[42]`: regulator of payment and settlement systems
- Question: “Which institution regulates payment and settlement systems in India?”
- Repository key: RBI.
- RBI's official Payment and Settlement Systems FAQ identifies payment systems as a core regulated domain and describes NEFT as owned and operated by RBI. The Payment and Settlement Systems Act, 2007 assigns RBI the statutory role of regulating and supervising payment systems.
- Sources: https://www.rbi.org.in/scripts/FS_FAQs.aspx?Id=60&fn=9 ; https://www.rbi.org.in/Scripts/FAQView.aspx?Id=9

## Not re-counted
- RTGS, UPI, IMPS, NEFT availability/batch timing, and NETC/FASTag questions were not counted again here because earlier audit batches already covered these topics.

## Scope and safety
- Two newly selected question records only; not a full 1,089-answer official-key certification.
- No production question bank, answer, explanation, website code, Firebase data, or deployed site was changed.
- No production workflow was triggered.
