# Railway Group D — Quantitative, Track Basics & Workshop Knowledge Audit — Batch 24

Date: 12 December 2026  
Source snapshot: `assets/js/question-banks.js` on `main`  
Scope: 30 records from `railGroupDQuestions`, indices listed below. General-science items already covered in the earlier science batch were excluded from this sample.

## Outcome

- **18 PASS**
- **12 HOLD**
- **0 confirmed incorrect answer keys**
- **30 records reviewed**
- Read-only audit. No production question, code, Firebase data, configuration, workflow, or deployment changed.

## Record-level findings

| Bank / index | Keyed answer | Result | Verification |
|---|---|---|---|
| `railGroupDQuestions[0]` | Engineering | HOLD | Indian Railways Permanent Way Manual assigns track maintenance/inspection functions to P.Way/Engineering officials, but the question's department-level wording is broad; retain pending precise role-specific citation. |
| `railGroupDQuestions[1]` | 150 | PASS | 250 × 3 ÷ 5 = 150. |
| `railGroupDQuestions[2]` | Table | PASS | Square, triangle and circle are plane geometric figures; table is furniture. |
| `railGroupDQuestions[4]` | Support rails, distribute load and maintain gauge | PASS | Indian Railways track-maintenance material describes sleepers as track components; their support/load-distribution/gauge functions are standard track construction functions. The question's three-part answer is consistent with the permanent-way context. |
| `railGroupDQuestions[5]` | 120 worker-days | PASS | 12 × 10 = 120 worker-days. |
| `railGroupDQuestions[7]` | 60 km/h | PASS | 90 ÷ 1.5 = 60 km/h. |
| `railGroupDQuestions[10]` | 200 | PASS | Original × 1.20 = 240; original = 240 ÷ 1.2 = 200. |
| `railGroupDQuestions[11]` | 45 | PASS | 250 × 18 ÷ 100 = 45. |
| `railGroupDQuestions[14]` | Fuse | HOLD | Correct in ordinary circuit-protection context, but source evidence for fuse melting under excess current was not captured in this pass. |
| `railGroupDQuestions[15]` | Watt | PASS | BIPM SI brochure defines watt as the unit of power, equivalent to joule per second. |
| `railGroupDQuestions[17]` | 2,000 g | PASS | 1 kg = 1,000 g; 2 kg = 2,000 g. |
| `railGroupDQuestions[18]` | Vernier caliper | HOLD | Appropriate instrument for precise external, internal and depth measurements; no official technical training source excerpt was captured in this pass. |
| `railGroupDQuestions[19]` | Spanner | HOLD | Correct common workshop tool, but exact authoritative technical source was not captured. |
| `railGroupDQuestions[20]` | 1,000 m | PASS | SI prefix kilo denotes a factor of 1,000; 1 km = 1,000 m. |
| `railGroupDQuestions[21]` | Copper | HOLD | Copper is a good electrical conductor, but no primary textbook/standards excerpt for this item was captured in this pass. |
| `railGroupDQuestions[22]` | Welding | HOLD | Definition is broadly correct, but a technical standard/source excerpt was not captured in this pass. |
| `railGroupDQuestions[23]` | Fuse | HOLD | Same underlying fuse-protection concept as index 14; source evidence was not captured. Also a repeated concept within this bank. |
| `railGroupDQuestions[24]` | 10 mm | PASS | 1 cm = 10 mm. |
| `railGroupDQuestions[25]` | Lever | PASS | A seesaw is a first-class lever: fulcrum lies between effort and load. |
| `railGroupDQuestions[28]` | 3 | PASS | A triangle has three interior angles. |
| `railGroupDQuestions[30]` | 90 | PASS | 500 × 18 ÷ 100 = 90. |
| `railGroupDQuestions[31]` | Steel | HOLD | Railway rails are commonly steel, but the wording “commonly used” is broad and no current Indian Railways/RDSO rail specification excerpt was captured in this pass. |
| `railGroupDQuestions[36]` | F = m × a | PASS | Newton's second law for constant mass; BIPM derived-unit table expresses newton as kg·m/s². |
| `railGroupDQuestions[37]` | Electric lamp | HOLD | Correct at a basic level, but the question omits that some electrical energy is also converted to heat; exact source excerpt not captured. |
| `railGroupDQuestions[39]` | Pulley | HOLD | A pulley can change force direction and assist lifting; no primary school-textbook/technical source excerpt captured in this pass. |
| `railGroupDQuestions[40]` | 3,600 seconds | PASS | 60 minutes/hour × 60 seconds/minute = 3,600 seconds. |
| `railGroupDQuestions[41]` | Joule | PASS | BIPM SI brochure identifies joule as the SI unit of energy/work. |
| `railGroupDQuestions[43]` | 32 | PASS | 2⁵ = 2 × 2 × 2 × 2 × 2 = 32. |
| `railGroupDQuestions[44]` | 42 | PASS | 15 + 27 = 42. |
| `railGroupDQuestions[45]` | 1,000 g | PASS | 1 kg = 1,000 g. |

## Duplicate / wording observations

- Indices 14 and 23 both ask which device protects a circuit from excess current by melting/opening the circuit; this is a repeated concept with closely related wording.
- Index 21 and index 38 both test copper as a good electrical conductor. Index 38 was outside this sample; this is a repeated-concept candidate.
- Index 15 tests watt as SI unit of power; index 26 asks the same concept. Index 26 was outside this sample.
- No question was edited or removed.

## Official / primary references consulted

1. Bureau International des Poids et Mesures (BIPM), SI Brochure, derived units: https://www.bipm.org/documents/20126/41483022/SI-Brochure-9.pdf
   - Supports newton = kg·m/s², joule as energy/work unit, watt = J/s.
2. BIPM, SI base units and prefixes: https://www.bipm.org/en/measurement-units/si-base-units
   - Supports SI base units; decimal metric conversions follow the SI prefix system.
3. Indian Railways, Permanent Way Manual, track maintenance and sleepers: https://rb.indianrailways.gov.in/uploads/codesmanual/IRPWM/PermanentWayManual_index.htm
4. Indian Railways, Permanent Way Manual, maintenance of permanent way: https://rb.indianrailways.gov.in/uploads/codesmanual/IRPWM/PermanentWayManualCh2.htm
5. Indian Railways / IRICEN, Indian Railways Permanent Way Manual (2024 corrected edition): https://www.iricen.gov.in/iricen/Track_Manuals/IRPWM%202024%20Corrected%20Up%20To%20ACS%20-%205%20%2817.06.25%29.pdf

## Limitations

PASS means the selected answer is supported by direct calculation, an established definition, or the primary references listed. HOLD means the key may be correct but the requested source standard was not met in this pass; HOLD is not a finding that the answer is wrong. This is not verification against an RRB Group D official final answer key. No production changes were made.
