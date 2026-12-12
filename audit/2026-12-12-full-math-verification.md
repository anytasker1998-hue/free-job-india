# 2026-12-12 Full Math / Quantitative Verification

Branch: `audit-question-banks-mocktests-2026-12-12`
Source reviewed: `assets/js/question-banks.js`
Scope: static review only. No question-bank source was changed and nothing was deployed.

## Result

- Earlier recorded arithmetic batches: 185 checks, all reported correct.
- Broader candidate scan across all 18 banks: 194 matches. This scan intentionally includes broad keywords and therefore also catches factual/general-knowledge questions.
- Of those 194 matches, 73 were already covered by the earlier checks; 121 remained for this pass.
- The 121 remaining matches were triaged: 19 were not mathematics/quantitative questions (general knowledge, instrument/payment-system facts, or unrelated wording matches).
- **102 additional numerical, arithmetic, or quantitative-reasoning questions were recalculated and their answer-option indices checked.**
- **No incorrect numerical answer key or arithmetic result was found in these 102 additional checks.**
- This is not the 1,089-question official-source answer-key audit and does not complete the 583-explanation factual review.

## Additional checked questions by bank

| Bank | Checked |
|---|---:|
| CT/D.El.Ed | 11 |
| SSC CGL | 20 |
| SSC CHSL | 10 |
| SSC MTS | 6 |
| SSC GD | 6 |
| Railway NTPC | 8 |
| Railway Group D | 4 |
| IBPS PO | 21 |
| IBPS Clerk | 5 |
| SBI PO | 7 |
| Shared Practice | 4 |
| **Total** | **102** |

## Candidate matches excluded as non-mathematics

- Odisha Police: `odishaPoliceQuestions[44]` — crime-scene perimeter purpose.
- CT/D.El.Ed: `ctQuestions[184]` — stomata / biology.
- SSC CGL: `sscCglQuestions[94]` — largest Indian state by area.
- SSC MTS: `sscMtsQuestions[13]`, `[19]`, `[28]`, `[38]` — leap-year, continent, week-length and largest-continent facts.
- Railway NTPC: `railNtpcQuestions[26]` — speedometer.
- Railway Group D: `railGroupDQuestions[29]` — speedometer.
- IBPS PO: `ibpsPoQuestions[19]`, `[49]` — RTGS and fixed-deposit facts.
- IBPS Clerk: `ibpsClerkQuestions[34]` — RTGS fact.
- SBI Clerk: `sbiClerkQuestions[26]`, `[35]`, `[50]` — payment-system facts.
- Shared Practice: `sharedPracticeQuestions[32]`, `[43]`, `[44]`, `[53]` — Earth layer, geography and CRR facts.

## Verification notes

- For quantitative items, the stated problem was recomputed independently; the stored answer index was compared with the matching option.
- Repeated question topics across banks were not deleted or edited.
- This pass is a calculation/answer-option audit, not external official-source verification of banking policy, exam syllabus, or every explanation's factual wording.
- No source files, Firebase rules, production branch, or deployed website were modified.
