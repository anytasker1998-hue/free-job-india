# Batch 30 — Railway Technical + Shared Practice Bulk Cross-check

Date: 2026-12-12  
Source: `assets/js/question-banks.js` on `main`.

## Scope

| Bank | Records reviewed |
|---|---:|
| `railTechnicianQuestions[0–49]` | 50 |
| `railAlpQuestions[0–49]` | 50 |
| `sharedPracticeQuestions[0–54]` | 55 |
| **Total** | **155** |

Six records had already been checked in earlier batches (four carried-forward HOLDs from Batch 19 and two finance facts from Batch 16). Therefore, this batch adds **149 newly cross-checked records** without double-counting those six.

## Results

- PASS: 150
- HOLD: 5
- Confirmed incorrect answer keys: 0
- Confirmed arithmetic/key defects: 0

## HOLD — preserve pending editorial review

| Bank/index | Current answer | Reason |
|---|---|---|
| `railTechnicianQuestions[9]` | Alternating Current | Carried forward from Batch 19: the expansion is standard, but a direct authoritative technical reference was not obtained in that earlier check. |
| `railTechnicianQuestions[10]` | Capacitor | Carried forward from Batch 19: concept is standard, but direct authoritative source confirmation was not captured. |
| `railAlpQuestions[22]` | Battery | Carried forward from Batch 19: chemical storage description is broadly correct; direct authoritative source confirmation was not captured. |
| `railAlpQuestions[34]` | Capacitor | Carried forward from Batch 19: capacitor stores charge/energy in an electric field; direct authoritative source confirmation was not captured. |
| `railAlpQuestions[29]` | Coolant mixture | “Coolant mixture” is too generic without specifying the coolant type or vehicle context. The stem should name the intended vehicle/radiator context or specify a coolant such as an appropriate water–antifreeze mixture. |

The first four are not newly discovered errors; they remain HOLD because earlier source evidence was incomplete.

## Cross-check coverage

### Railway Technician and ALP
Reviewed electrical instruments and units, Ohm’s law, resistance/current/voltage calculations, power and kWh, series circuits, fuse protection, diode/rectifier function, transformer operation, magnetic flux, capacitance/inductance, logic gates, tools, engine mechanics, levers, friction and gear ratios.

Calculations independently recomputed include:
- 12 V / 4 Ω = 3 A; 12 V / 6 Ω = 2 A.
- 230 V × 2 A = 460 W.
- 100 W × 2 h = 0.2 kWh; 2 kW × 3 h = 6 kWh; 1 kW × 2 h = 2 kWh.
- 12 × 15 = 180.

### Shared practice
Reviewed arithmetic, ratios, profit/discount, simple calculations, work-rate, number series, direction and coding, English grammar/vocabulary, biology, chemistry, physics, geography, polity and institutional facts. The two previously checked finance items (`sharedPracticeQuestions[34]`, `[53]`) were carried forward rather than counted as newly verified.

## Sources

- NCERT Class XII Physics, Current Electricity, Ohm’s law, electrical energy and power: https://www.ncert.nic.in/textbook/pdf/leph1ps.pdf
- NCERT Class XII Physics, electromagnetic induction, AC and transformers: https://ncert.nic.in/textbook/pdf/leph107.pdf
- NCERT Physics syllabus, current electricity, magnetism, induction and AC: https://ncert.gov.in/desm/pdf/desm_s_physics.pdf
- CBSE Academic Science CBE booklet, resistance and series/parallel circuits: https://cbseacademic.nic.in/web_material/Manuals/PracticeBook_Science10.pdf
- CPWD General Specifications for Electrical Works, Appendix F on earthing and fault protection: https://www.cpwd.gov.in/Publication/CPWD_General_Specification_for_Electrical_Works_Part-I_Internal_2023.pdf
- Northern Railway personnel page listing the official Assistant Loco Pilot selection syllabus: https://nr.indianrailways.gov.in/ministry/our-division/preview/829
- Railway Board ALP qualification circular (RBE 129/2015): https://railwayrule.com/assistant-loco-pilot-rbe-129-2015-educational-qualification-for-direct-recruitment

These sources support the concepts and syllabus scope; they do not constitute official answer-key certification for any particular recruitment examination.

## Repetition / editorial flags

Repeated concepts across Railway Technical and ALP sets include Ohm’s law, current/voltage/resistance units, fuse protection, generators, capacitor function, electrical power and energy, and ALP expansion. Shared Practice also overlaps with other banks on percentages, interest, series, RBI and payment-system facts. These are concept-level repetition candidates; no questions were deleted.

## Change control

Read-only audit. No production source, question data, Firebase rules/data, Cloudflare configuration, workflow, or deployment was modified. Only this report was added to the audit branch.
