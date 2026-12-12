# Electrical Engineering & Basic Electricity Official-Source Audit — Batch 19

Date: 12 December 2026  
Scope: 30 question records from `railAlpQuestions` and `railTechnicianQuestions` in `assets/js/question-banks.js`. The check covers the keyed option and explanation against SI references, NCERT textbooks and an Indian electricity supply regulation.

## Outcome

- **27 PASS**
- **3 HOLD** — factual answer appears plausible, but the primary source located in this batch does not directly establish the exact wording.
- No production records or code changed.

## Record-by-record results

| Bank / index | Topic / keyed answer | Result | Verification |
|---|---|---|---|
| `railAlpQuestions[1]` | Ammeter measures current | PASS | NCERT explicitly says an ammeter measures current and is connected in series. |
| `railAlpQuestions[2]` | Resistance SI unit: ohm | PASS | BIPM SI Brochure identifies ohm (Ω) as the unit of electrical resistance. |
| `railAlpQuestions[3]` | Motor: electrical → mechanical energy | PASS | NCERT Class XII Physics describes the motor's electrical input and mechanical output. |
| `railAlpQuestions[7]` | Power unit: watt | PASS | BIPM and NCERT identify watt (W) as the SI unit of power. |
| `railAlpQuestions[8]` | 12 V / 4 Ω = 3 A | PASS | NCERT Ohm's law gives I = V/R; calculation is 12/4 = 3 A. |
| `railAlpQuestions[11]` | Indian AC supply frequency: 50 Hz | PASS | Electricity Supply Code regulations state declared AC frequency is 50 Hz. |
| `railAlpQuestions[12]` | 100 W × 2 h = 0.2 kWh | PASS | NCERT defines energy as power × time and kWh as the commercial unit; arithmetic is correct. |
| `railAlpQuestions[14]` | Transformer principle: electromagnetic induction | PASS | NCERT Class XII Physics includes transformers in the AC chapter and treats transformer operation through electromagnetic induction. |
| `railAlpQuestions[15]` | 12 V / 6 Ω = 2 A | PASS | Ohm's law; calculation is 12/6 = 2 A. |
| `railAlpQuestions[16]` | Generator: mechanical → electrical energy | PASS | NCERT Class XII Physics states generator input is mechanical energy and output is electrical energy. |
| `railAlpQuestions[18]` | Fuse protects against excessive current | PASS | NCERT states a fuse melts when current exceeds the specified value, breaking the circuit. |
| `railAlpQuestions[19]` | Magnetic flux SI unit: weber | PASS | BIPM SI Brochure identifies weber (Wb) as the unit of magnetic flux and distinguishes tesla for flux density. |
| `railAlpQuestions[22]` | Battery stores energy chemically | HOLD | The general answer is standard, but the exact “stores energy chemically” phrasing was not directly established by the primary sources retrieved in this batch. |
| `railAlpQuestions[23]` | Resistance unit: ohm | PASS | BIPM SI Brochure. |
| `railAlpQuestions[26]` | Voltage-current-resistance relation: Ohm's law | PASS | NCERT states V = IR, provided temperature remains constant. |
| `railAlpQuestions[30]` | Generator: mechanical → electrical energy | PASS | NCERT Class XII Physics. |
| `railAlpQuestions[31]` | Conductance SI unit: siemens | PASS | BIPM SI Brochure identifies siemens (S) as the unit of electrical conductance. |
| `railAlpQuestions[33]` | 2 kW × 3 h = 6 kWh | PASS | NCERT energy = power × time; calculation correct. |
| `railAlpQuestions[34]` | Capacitor stores electrical charge | HOLD | BIPM confirms farad as capacitance unit, but the exact storage-function statement was not directly supported by the primary-source excerpt captured for this batch. |
| `railAlpQuestions[35]` | Inductance SI unit: henry | PASS | BIPM SI Brochure identifies henry (H) as the SI unit of inductance. |
| `railAlpQuestions[36]` | Magnetic flux density SI unit: tesla | PASS | BIPM SI Brochure identifies tesla (T) as the SI unit of magnetic flux density. |
| `railAlpQuestions[37]` | 1 kW × 2 h = 2 kWh | PASS | NCERT energy = power × time; calculation correct. |
| `railAlpQuestions[38]` | Rubber is an electrical insulator | PASS | NCERT lists rubber among materials with very high resistivity and identifies insulators as offering high resistance. |
| `railAlpQuestions[39]` | Generator: mechanical → electrical energy | PASS | NCERT Class XII Physics. |
| `railAlpQuestions[44]` | Fuse melts when current exceeds safe rating | PASS | NCERT fuse explanation directly supports this. |
| `railAlpQuestions[46]` | Conventional transformer normally operates with AC | PASS | NCERT places transformer operation in its Alternating Current chapter; transformer operation depends on changing magnetic flux. |
| `railTechnicianQuestions[1]` | Frequency SI unit: hertz | PASS | BIPM SI Brochure identifies hertz (Hz) as the SI unit of frequency. |
| `railTechnicianQuestions[7]` | 100 W × 1 h = 0.1 kWh | PASS | NCERT energy = power × time; calculation correct. |
| `railTechnicianQuestions[9]` | AC = Alternating Current | HOLD | The expansion is standard, but the exact expansion was not stated in the primary textbook excerpts captured for this batch. |
| `railTechnicianQuestions[10]` | Capacitor stores electric charge | HOLD | Same source limitation as `railAlpQuestions[34]`; no independent certification in this batch. |

## Primary sources used

1. BIPM, *The International System of Units (SI Brochure), 9th edition*: https://www.bipm.org/documents/20126/41483022/SI-Brochure-9-EN.pdf
   - Table of derived units: hertz, newton, joule, watt, coulomb, volt, farad, ohm, siemens, weber, tesla and henry.
2. NCERT, Class X Science, Chapter “Electricity”: https://www.ncert.nic.in/textbook/pdf/jesc111.pdf
   - Current and ammeter; potential difference and voltmeter; Ohm's law; resistance and insulators; fuse; electrical power and kWh.
3. NCERT, Class XII Physics, *Alternating Current* / transformer and generator material: https://ncert.nic.in/textbook/pdf/leph107.pdf
   - Motor and generator energy conversion; transformer step-up operation; AC concepts.
4. Government electricity supply regulation, Meghalaya State Electricity Regulatory Commission, Electricity Supply Code: https://meecl.nic.in/wp-content/uploads/2024/01/MSERC_Electricity_Supply_Code_Regulations_2018.pdf
   - Declared AC supply frequency: 50 Hz.

## Important qualification

- PASS means the keyed answer and explanation are supported for the stated basic exam-level context; it is not a guarantee of a recruitment board's final answer key.
- HOLD means no production edit was made and no claim of official-source certification is made for that record.
- Similar facts appear in multiple exam banks; the count above is 30 question records, not 30 unique underlying concepts.
- No question, answer, explanation, live mock test, Firebase record, production code, or deployment was modified.
