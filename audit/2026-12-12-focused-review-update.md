# Focused review update — 2026-12-12

## Scope
Read the current audit branch's `assets/js/question-banks.js` (18 banks; 1,089 records) and inspected the three same-bank repeated-stem candidates previously triaged.

## Same-bank repeated-stem review

All three are genuine same-bank topic/stem repetitions, but none is an exact record duplicate because the option sets and/or explanation wording differ:

1. `sscMtsQuestions[31]` and `sscMtsQuestions[42]`
   - Both ask for the next term in 5, 10, 20, 40.
   - Both key answer 80 and use the doubling rule.
   - Distractors differ slightly; explanations express the same calculation.
2. `railGroupDQuestions[38]` and `railGroupDQuestions[42]`
   - Both ask which material is a good electrical conductor.
   - Both key Copper.
   - Option sets differ: one uses Rubber/Glass/Copper/Plastic; the other Rubber/Dry wood/Copper/Plastic.
   - Explanations overlap; the second adds wiring context.
3. `railAlpQuestions[16]` and `railAlpQuestions[30]`
   - Both ask which device converts mechanical energy into electrical energy.
   - Both key Generator.
   - Distractors differ; explanations express the same principle, with the second naming electromagnetic induction.

### Decision
Classify all three as **same-bank repetition / variety issue**, not wrong-answer or exact duplicate defects. Recommend replacing one item in each pair with a syllabus-matched question, but do not change production data in this review. Any replacement must include a verified answer and source, preserve the bank count, and pass the existing audit workflow.

## CT / D.El.Ed official-pattern cross-check

- The 2026–28 admission notice directs applicants to the Information Brochure for the entrance-test details.
- The official SAMS/SCERT Prospectus page lists a D.El.Ed Information Brochure and a D.El.Ed syllabus download, but the page itself is not readable through the current retrieval route.
- A current 2026–28 syllabus summary reports the familiar 90-question / 90-mark / 90-minute pattern, split into Section I (30: English 10, Education & General Awareness 5, Reasoning 5, Teaching Aptitude 10) and Section II (60: language 15, Mathematics 15, Social Science 15, Science 15), with -0.25 for a wrong answer.
- The existing app's 90-question CT pattern and -0.25 marking are consistent with that published 2026–28 summary. The 102-question option remains an extended practice paper, not the official-length paper.
- **Caveat:** the exact 2026–28 brochure PDF was not directly downloaded/read in this pass. Treat the scheme as a strong cross-check, not a fully page-verified primary-source audit.

## Mathematics audit extraction
A reproducible first-pass filter identified 400 math/numeracy/sequence-like records across the 18 banks. This is a review queue, not 400 confirmed math questions: the filter includes some dates, numbered facts and other false positives. No answer keys were changed. Each candidate still needs independent recomputation and answer-option comparison before being marked verified.

## Safety / change control
- No questions deleted or edited.
- No production files, Firebase rules, or live site changed.
- Preserve all per-bank and total counts if approved replacements are later prepared.
