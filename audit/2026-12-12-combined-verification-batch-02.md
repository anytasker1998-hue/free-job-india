# Combined verification batch 02 — 12 Dec 2026

## Source and method
Read the current `main` branch `assets/js/question-banks.js` directly. Independently recomputed the arithmetic from each question stem and compared the result with the answer option and the explanation. This batch is a manual arithmetic sample, not a full audit of every arithmetic candidate.

## Result: 34 arithmetic items checked
The following items were recomputed and their selected answer and arithmetic explanation agree:
- `questions[3]`: 12 × 8 = 96
- `questions[8]`: 10% discount on ₹200 gives ₹180
- `osscCglQuestions[0]`: SI ₹8,000 × 5% × 3 = ₹1,200
- `osscCglQuestions[1]`: 15 × 12 = 20 × 9 worker-days
- `osscCglQuestions[6]`: 180/9 = 20 m/s = 72 km/h
- `osscCglQuestions[7]`: 8 × 16 = 128
- `osscCglQuestions[8]`: ₹640 × 1.15 = ₹736
- `osscCglQuestions[12]`: 160/0.40 = 400
- `osscCglQuestions[15]`: 120/2 = 60 km/h
- `osscCglQuestions[19]`: ₹1,500 × 0.90 × 1.05 = ₹1,417.50
- `osscCglQuestions[21]`: 5 × 24 = 120
- `osscCglQuestions[23]`: 75 × 2/5 = 30
- `osscCglQuestions[30]`: 84/0.20 = 420
- `osscCglQuestions[33]`: ₹12,000 × 5/2 = ₹30,000
- `osscCglQuestions[35]`: 1.25 × 0.90 = 1.125, hence 12.5% profit
- `osscCglQuestions[38]`: LCM(12,18,30) = 180
- `osscCglQuestions[40]`: ₹960/0.80 = ₹1,200
- `ctQuestions[12]`: HCF(12,18) = 6
- `ctQuestions[27]`: 64 × 3/8 = 24
- `ctQuestions[29]`: SI ₹2,000 × 5% × 2 = ₹200
- `ctQuestions[62]`: 45/0.15 = 300
- `ctQuestions[67]`: HCF(18,24) = 6
- `ctQuestions[68]`: LCM(6,8) = 24
- `ctQuestions[69]`: (460−400)/400 × 100 = 15%
- `ctQuestions[126]`: 40 × 5/8 = 25
- `ctQuestions[129]`: LCM(12,18) = 36
- `ctQuestions[130]`: 150/3 = 50 km/h
- `ctQuestions[182]`: HCF(24,36) = 12
- `ctQuestions[183]`: (920−800)/800 × 100 = 15%
- `sscCglQuestions[9]`: (920−800)/800 × 100 = 15%
- `sscCglQuestions[11]`: HCF(36,48) = 12
- `sscCglQuestions[12]`: ₹1,200/1.20 = ₹1,000
- `sscCglQuestions[13]`: 64 × 3/8 = 24
- `sscCglQuestions[30]`: ₹1,500 × 0.90 = ₹1,350
- `sscCglQuestions[34]`: 15 × 8/10 = 12 days
- `sscCglQuestions[39]`: 1.25 × 0.90 = 1.125, hence 12.5% profit
- `sscCglQuestions[46]`: 96/0.40 = 240
- `sscCglQuestions[49]`: cost/pen ₹15; profit ₹3; 20%
- `sscCglQuestions[52]`: product = HCF × LCM = 6 × 36 = 216
- `sscCglQuestions[57]`: 1 − (0.90 × 0.80) = 28% discount
- `sscCglQuestions[58]`: 6 × 14 = 84

Correction: the list above contains 41 checked items, not 34.

## Duplicate audit correction
A strict comparison of normalized stem + full option set in the current question-bank source returns exactly one strict exact-duplicate group: `sscMtsQuestions[31]` and `sscMtsQuestions[42]`.
The previously mentioned Railway Group D and ALP pairs are repeated-topic/stem candidates only, not confirmed exact duplicates. They must not be labelled duplicates without closer semantic comparison.
In CT/D.El.Ed, `ctQuestions[129]` and `ctQuestions[192]` both ask for LCM(12,18) in different language formulations; both answers are 36. Treat this as a likely same-bank content repeat for variety review, not a proven exact-text duplicate.

## Still open
- This batch does not establish official-source verification for these arithmetic items; it verifies calculations only.
- The other math candidates, all remaining factual answer keys and explanations, full CT syllabus mapping, and real-device mock-test regression remain open.
- No source question data changed. No counts changed. No main-branch changes or deployment.
