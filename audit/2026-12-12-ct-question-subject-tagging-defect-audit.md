# CT Question Subject-Tagging Defect — Static Audit

**Date:** 12 December 2026  
**Branch:** `audit-question-banks-mocktests-2026-12-12`  
**Reviewed:** `assets/js/main.js` classification rules and all 217 CT question stems in `assets/js/question-banks.js`

## 1. Major issue found

The current CT classifier in `main.js` assigns a question to the Odia pool whenever its stem contains any Odia Unicode character. This test runs before the Maths, Social Science, Science and Pedagogy checks.

As a result, a bilingual Odia translation is treated as proof that the question belongs to the Odia language section, even when the question is about Mathematics, History, Geography, Science or Teaching Aptitude.

The current source-derived pool counts (not manually validated subject counts) are:

| Runtime tag | Records |
|---|---:|
| Odia | 53 |
| Pedagogy | 43 |
| Science / EVS | 35 |
| Mathematics | 30 |
| Reasoning | 21 |
| Social Science / General Awareness | 18 |
| English | 17 |
| **Total** | **217** |

These counts must not be described as verified subject inventory. They are only the result of the current keyword classifier.

## 2. Confirmed Odia-script false positives

The following question indices are caught by the first Odia-Unicode rule but are not Odia-language questions:

| CT index | Actual subject | Question |
|---:|---|---|
| 192 | Mathematics | LCM of 12 and 18 |
| 193 | Mathematics | Square root of 169 |
| 194 | Mathematics | Compound interest |
| 195 | Mathematics | Set intersection |
| 196 | Mathematics | Sum of triangle angles |
| 197 | Mathematics | Circumference of a circle |
| 198 | Social Science | Stone–Bronze–Iron sequence |
| 199 | Social Science | Vedic period and ancient texts |
| 200 | Social Science | Quit India movement |
| 201 | Social Science | Village-level local self-government |
| 202 | Social Science | Earth's outermost solid layer / geography |
| 203 | Social Science | 0° longitude |
| 204 | Science | Most abundant atmospheric gas |
| 205 | Social Science / Environment | Soil erosion control |
| 206 | Science | Liquid changing to gas |
| 207 | Science | Chemical change |
| 208 | Science | Cell organelle / nucleus |
| 209 | Science | Microorganism used to make curd |
| 210 | Teaching Aptitude | Responding to pupils' misunderstanding of fractions |
| 211 | Teaching Aptitude | Formative assessment |
| 212 | Teaching Aptitude | Inclusive education |
| 213 | Science | Hearing / sense organ |
| 214 | Pedagogy | Constructivist learning |
| 215 | Pedagogy | Lesson objective |
| 216 | Pedagogy | Scaffolding |

**Confirmed minimum:** 25 non-language records are misrouted into the Odia pool by the script-first rule. The Odia pool therefore contains at most 28 other records before any further manual review; even those remaining records still need subject validation.

## 3. Other obvious keyword-classifier false positives

The fallback and keyword ordering also put unrelated questions into other buckets:

| CT index | Current runtime tag | More appropriate syllabus area | Why |
|---:|---|---|---|
| 19 | Science / EVS | Social Science | Equator / geography |
| 25 | Science / EVS | Social Science / Geography | Chilika lagoon classification |
| 55 | English | English | Correct passive-voice form (correct classification) |
| 57 | Pedagogy | General Awareness / language history | Historical development of Odia script |
| 83 | Science / EVS | Social Science / General Awareness | Similipal location |
| 84 | Science / EVS | General Awareness | Lingaraj Temple location |
| 86 | Science / EVS | General Awareness | Odisha state flower |
| 87 | Science / EVS | General Awareness | Odisha state animal |
| 88 | Science / EVS | General Awareness | Odisha state bird |
| 91 | Science / EVS | Social Science / Geography | Major river in Odisha |
| 92 | Science / EVS | Social Science / History | Konark Sun Temple patron |
| 96 | Science / EVS | General Awareness / Economic Geography | Rourkela steel plant |
| 99 | Science / EVS | General Awareness | Tara Tarini Temple location |
| 101 | Science / EVS | General Awareness | Jagannath Temple location |
| 127 | Reasoning | Mathematics | Linear equation |
| 132 | Reasoning | Science | Basic structural and functional unit of life |
| 177 | Science / EVS | Reasoning | Logical conclusion from premises about roses and flowers |
| 187 | Social Science | Social Science | Fundamental Rights in the Constitution (correct classification) |
| 213 | Odia (because of Odia script) | Science | Hearing / sense organ |
| 215 | Odia (because of Odia script) | Pedagogy | Lesson objective |

Rows labelled as correct classification are included as controls; they are not defects. The clear examples show that keyword ordering and fallback-to-reasoning need a systematic review rather than two isolated tag changes.

## 4. Consequence for the CT mock

A full CT mock can draw non-language Maths, Social Science, Science and Pedagogy questions from the 15-question Odia quota. This undermines language-section fidelity even though the overall paper still totals 90 questions.

Separately, the current 20-question combined Social / General Awareness pool cannot enforce the official split of 5 Education & General Awareness and 15 Social Science. Both problems need to be addressed before calling the CT mock syllabus-balanced.

## 5. Recommended fix — not applied

1. Replace script-presence classification with explicit, reviewed subject tags. A bilingual question must be tagged by what it tests, not by the script used in its translation.
2. Split Education & General Awareness (5) from Social Science (15).
3. Correct the 25 confirmed non-language records currently assigned to Odia.
4. Review every other CT record for misclassification, especially the EVS and Reasoning buckets.
5. Add automated assertions for the exact official 90-question distribution and for language-pool purity.
6. Re-run the 25-, 50-, 90- and 102-question selection tests after approved changes.

## 6. Safety and change status

This was a read-only static audit. No question bank, code, production branch, Firebase rule, or deployment was changed. The classifier and data changes require explicit approval.
