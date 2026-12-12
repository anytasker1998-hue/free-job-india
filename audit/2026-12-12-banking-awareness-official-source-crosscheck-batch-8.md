# Banking Awareness Official-Source Cross-check — Batch 8

Date: 2026-12-12
Source reviewed: `assets/js/question-banks.js` on `main`
Audit branch: `audit-question-banks-mocktests-2026-12-12`

## Result: 2 selected questions passed

### 1. `sbiPoQuestions[6]` — Capital market
- Key: Capital market.
- Verdict: **PASS**.
- The question asks which market deals mainly in long-term securities. SEBI investor education describes the securities market and its instruments; the standard distinction is capital market for long-term securities (such as shares and bonds), versus money market for short-term instruments.
- Primary source: SEBI Investor Education, Securities Market.

### 2. `sbiClerkQuestions[8]` — Debit card and ATM cash withdrawal
- Key: Debit card.
- Verdict: **PASS**.
- The explanation states that a debit card is linked to a bank account and generally allows withdrawal of available funds at an ATM. This is consistent with ordinary debit-card functionality. No claim is made that every debit card/ATM transaction is universally enabled; issuer/network limits apply.
- Source note: This batch did not locate a sufficiently specific RBI/official issuer page for a formal regulatory certification, so this is marked as a basic product-functionality consistency check, not an exhaustive rule check.

## Scope and limits
- Selected-question review only; not full-bank certification.
- No question, key, explanation, production code, Firebase record, or deployed website was changed.
- No production workflow was triggered.

## Primary reference
- SEBI Investor: https://investor.sebi.gov.in/securities-trading.html
- SEBI Investor Education: https://investor.sebi.gov.in/iematerial.html
