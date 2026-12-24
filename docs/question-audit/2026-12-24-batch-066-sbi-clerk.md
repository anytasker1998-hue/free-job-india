# Question-bank fact-check ledger — Batch 066 (SBI Clerk)

- Audit date: 2026-12-24
- Source file: `assets/js/question-banks.js`
- Scope: `sbiClerkQuestions#31–#40`.
- Method: independently recompute simple-interest, percentage and average calculations; verify negotiable-instrument, RTGS, currency-issue and emergency-number facts against official sources.
- Result: 10/10 stored answer keys verified; 10/10 explanations consistent with the keyed answers. No correction required.

## Item records

| Item | Stored answer | Verification |
|---:|---|---|
| 31 | ₹4,600 | VERIFIED — SI = ₹4,000 × 5 × 3 / 100 = ₹600; amount = ₹4,600. |
| 32 | 128 | VERIFIED — Sequence doubles each time; 64 × 2 = 128. |
| 33 | Aadhaar card | VERIFIED — Negotiable Instruments Act, 1881 recognises promissory notes, bills of exchange and cheques; Aadhaar is an identity document, not a negotiable instrument. |
| 34 | Automated Teller Machine | VERIFIED — Standard expansion of ATM in banking. |
| 35 | 270 | VERIFIED — x × 0.20 = 54; x = 54 / 0.20 = 270. |
| 36 | RTGS | VERIFIED — RBI defines RTGS as real-time gross settlement of funds transfer individually, transaction by transaction. |
| 37 | Receive | VERIFIED — Correct spelling is R-E-C-E-I-V-E. |
| 38 | ₹150 | VERIFIED — Average = ₹750 / 5 = ₹150. |
| 39 | Reserve Bank of India | VERIFIED — RBI issues banknotes other than the ₹1 note; the Government of India issues the ₹1 note. |
| 40 | 112 | VERIFIED — 112 is India's pan-India single emergency response number under the Emergency Response Support System. |

## Primary references

- [India Code — Negotiable Instruments Act, 1881](https://www.indiacode.nic.in/handle/123456789/2187)
- [RBI — RTGS FAQs](https://www.rbi.org.in/scripts/FS_FAQs.aspx?Id=65&fn=9)
- [RBI — Banknotes and currency issue](https://www.rbi.org.in/Scripts/FAQView.aspx?Id=136)
- [Ministry of Home Affairs — Emergency Response Support System (112)](https://112.gov.in/)
- [RBI — Banknotes and coins overview](https://www.rbi.org.in/Scripts/BS_ViewCurrency.aspx)

**Outcome:** All 10 stored answer indices match the correct options. No question-bank source code was changed.

**Limitations:** This ledger covers only SBI Clerk items #31–#40. It does not certify the remaining question banks or the full 1,088-item source.
