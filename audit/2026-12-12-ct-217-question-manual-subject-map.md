# CT/D.El.Ed 217-question manual subject-map audit — 12 Dec 2026

## Scope
Read-only review of all 217 question stems in `assets/js/question-banks.js` against the current first-match classifier in `assets/js/main.js`. The proposed map below is a human-reviewed working classification for routing; it is not an official SCERT endorsement and has not been applied to production. No question, answer, explanation, tag, or live code was changed.

## Confirmed root cause
The classifier assigns any stem containing an Odia Unicode character to `odia` before checking the question's actual subject. This incorrectly routes bilingual Odia translations of maths, science, social science, reasoning, and teaching aptitude questions into the Odia-language pool. The classifier also uses broad keyword matches that can misroute non-Odia questions (for example geography/GK into EVS, or equation questions into Reasoning).

## Proposed full 217-item subject map
Indices are zero-based and inclusive. These ranges cover every record exactly once.

| Proposed official area | Question indices | Count |
|---|---|---:|
| English | 0–1, 23, 45–55, 113–118, 170–172 | 23 |
| Education & General Awareness (EGA) | 2, 5, 8, 13, 24–26, 56–57, 60, 83–101, 137–138, 140–142, 187–189, 198–201 | 41 |
| Reasoning | 4, 119–124, 177 | 8 |
| Teaching Aptitude | 3, 6, 15, 18, 20–22, 30–44, 102–112, 173–175, 210–212, 214–216 | 42 |
| Odia | 10–11, 58–59, 143–169, 178–180, 190–191 | 36 |
| Mathematics | 7, 12, 17, 27–29, 61–73, 125–130, 139, 176, 181–183, 186, 192–197 | 37 |
| Science | 9, 14, 16, 74–82, 131–136, 184–185, 204, 206–209, 213 | 26 |
| Social Science | 19, 202–203, 205 | 4 |
| **Total** | **0–216 (all 217 records)** | **217** |

## Important syllabus-balance finding
The official mock distribution is English 10, EGA 5, Reasoning 5, Teaching Aptitude 10, Odia 15, Mathematics 15, Social Science 15, and Science 15 (90 questions total). The draft manual inventory above is uneven: Reasoning 8 and Social Science 4 are below their 90-paper quotas; other pools exceed their quotas. Therefore a correct map alone is not sufficient. The mock selector needs a validated quota plan and must not silently borrow from unrelated subject pools to fill short sections.

## Candidate misroutes already confirmed
- CT[192–197]: six maths questions currently routed to Odia due Odia-script translations.
- CT[198–203]: history/civics/geography questions currently routed to Odia.
- CT[204], CT[206–209], CT[213]: science questions currently routed to Odia.
- CT[205]: soil-conservation / geography-environment question currently routed to Odia; proposed Social Science pending syllabus interpretation.
- CT[210–212], CT[214–216]: teaching aptitude questions currently routed to Odia.
- CT[19], CT[25], CT[83–101], CT[137–142], CT[187–189], CT[202–205] need more precise distinction between EGA and Social Science rather than a blanket EVS/GK keyword rule.
- CT[127] is an equation and should be Maths, not Reasoning.
- CT[132] is cell biology and should be Science, not Reasoning.
- CT[177] is a syllogism/logic question and should be Reasoning, not EVS.
- CT[57] asks about the historical development of Odia script; this is language history / GK and should not be tagged as Teaching Aptitude.

## Items requiring final human/official syllabus confirmation
1. Confirm the intended boundary between EGA and Social Science for Odisha history, geography, polity, state symbols, temples, rivers, and economic resources. The proposed map keeps a conservative number in Social Science; this must be reviewed against the exact 2026–28 brochure wording.
2. Confirm CT[205] soil erosion and CT[202] Earth's crust treatment under the official subject outline.
3. Confirm whether CT[56–57] and CT[60] belong in Odia language, EGA, or another area according to the official paper's section definitions.
4. The current source comment says EGA + Social Science are combined into a 20-question social pool. That cannot guarantee the separate 5 + 15 official split.
5. The proposed pool inventory has only 4 Social Science items and 8 Reasoning items. More questions in those subjects may be needed; do not duplicate or relabel unrelated items merely to hit the quota.

## Next safe engineering step
Prepare a deterministic per-question subject map and tests on the audit branch only, after the remaining ambiguous classifications are settled. Assertions should verify all 217 IDs have exactly one valid subject, no Odia-script question is automatically assigned to Odia solely due script presence, and the generated 90-question paper has exact 10/5/5/10/15/15/15/15 section quotas. Keep production untouched until explicit approval.

**Status:** Complete read-only pass over all 217 stems; proposed map is a review artifact only. No production code or question data changed.
