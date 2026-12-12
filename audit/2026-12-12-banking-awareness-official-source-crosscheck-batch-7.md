# Banking Awareness Official-Source Cross-check — Batch 7

Date: 2026-12-12
Repository reviewed: `assets/js/question-banks.js` on `main`
Audit branch: `audit-question-banks-mocktests-2026-12-12`

## Result: 2 selected records passed

### 1. `ibpsClerkQuestions[15]` — Currency-note issuer (excluding ₹1 note)
- Question asks which institution issues Indian currency notes except the one-rupee note.
- Key: RBI.
- Verdict: **PASS**.
- RBI FAQ says banknotes are issued by RBI and that ₹1 notes are issued by the Government of India. RBI Act, 1934, Section 22 gives RBI the sole right to issue banknotes in India.
- Official sources: RBI FAQ and RBI Act, Section 22.

### 2. `sbiClerkQuestions[9]` — World Savings / Thrift Day in India
- Question distinguishes India’s observance (30 October) from the international observance (31 October).
- Key: 30 October.
- Verdict: **PASS**.
- PIB's Government of India explainer states that World Thrift Day is celebrated on 31 October globally and 30 October in India. It notes India's observance was moved to 30 October in 1984.
- Official source: Press Information Bureau, “Nurturing Dreams on World Thrift Day”, posted 29 October 2024.

## Scope and limits
- This is a selected-question official-source cross-check, not a complete certification of the banking question bank.
- No question text, answer key, explanation, production code, Firebase data, or deployed website was changed.
- No production workflow was triggered.

## Primary references
- RBI FAQ: https://www.rbi.org.in/scripts/FAQView.aspx?Id=136
- RBI Act, 1934 (Section 22): https://rbi.org.in/scripts/PublicationsView.aspx?id=6449
- PIB: https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=153380&lang=1&reg=3
