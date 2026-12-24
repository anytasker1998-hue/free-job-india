# Question-bank fact-check ledger — Batch 064 (SBI Clerk)

- Audit date: 2026-12-24
- Source file: `assets/js/question-banks.js`
- Scope: `sbiClerkQuestions#11–#20`.
- Method: independently recompute interest, sequence, ranking, work-rate, unit-price and clock calculations; check Aadhaar and safe-banking guidance against official sources.
- Result: 10/10 stored answer keys verified; 10/10 explanations consistent with the keyed answers. No answer correction required.

## Item records

| Item | Stored answer | Verification |
|---:|---|---|
| 11 | ₹6,200 | VERIFIED — SI = ₹5,000 × 8 × 3 / 100 = ₹1,200; amount = ₹6,200. |
| 12 | 36 | VERIFIED — Consecutive squares 1², 2², 3², 4², 5²; next is 6² = 36. |
| 13 | 29 | VERIFIED — Total = 12 + 18 − 1 = 29 because the same person is counted from both ends. |
| 14 | at | VERIFIED — Standard collocation for skill in a subject is “good at mathematics.” |
| 15 | 1/8 | VERIFIED — With constant rate, one day's work for an 8-day task is 1/8 of the total. |
| 16 | UIDAI | VERIFIED — UIDAI is the statutory authority responsible for Aadhaar enrolment and authentication ecosystem oversight. |
| 17 | ₹48 | VERIFIED — Unit price = ₹18 / 3 = ₹6; 8 pencils cost ₹48. |
| 18 | Concise | VERIFIED — “Brief” means short; “concise” is the closest synonym among the choices. |
| 19 | 10:35 | VERIFIED — At 8:00 actual time the clock shows 7:50; over the next 3 hours it loses 15 more minutes, so at 11:00 actual it shows 10:35. |
| 20 | Enable two-factor authentication | VERIFIED — Two-factor authentication strengthens account security; OTPs, PINs and passwords must never be shared. Unique passwords are also recommended. |

## Primary references

- [UIDAI — About UIDAI](https://uidai.gov.in/en/about-uidai.html)
- [UIDAI — Aadhaar authentication and security](https://uidai.gov.in/en/ecosystem/authentication-ecosystem.html)
- [RBI — Be Aware: Safe Digital Banking](https://www.rbi.org.in/commonman/English/Scripts/PressReleases.aspx?Id=3174)
- [RBI — Safe digital banking practices](https://www.rbi.org.in/)

**Outcome:** All 10 stored answer indices match the correct options. No question-bank source code was changed.

**Limitations:** This ledger covers only SBI Clerk items #11–#20. It does not certify the remaining question banks or the full 1,088-item source.
