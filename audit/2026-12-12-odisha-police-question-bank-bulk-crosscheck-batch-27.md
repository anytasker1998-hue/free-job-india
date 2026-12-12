# Batch 27 — Odisha Police Question Bank Bulk Cross-check

Date: 2026-12-12  
Source: `assets/js/question-banks.js` on `main`  
Bank: `odishaPoliceQuestions`  
Scope: indices 20–49; 30 distinct records. Read-only audit.

## Outcome

- PASS: 28
- HOLD: 2
- Confirmed incorrect answer keys: 0
- Confirmed incorrect stems: 0
- Duplicate/repeated-concept flags: 4 groups (see below)

## Record review

| Index | Selected answer | Result | Review |
|---:|---|---|---|
| 20 | Article 21 | PASS | Constitution Article 21 protects life and personal liberty. |
| 21 | Indian Penal Code | PASS | Full form is correct historically; explanation correctly notes replacement by BNS effective 1 July 2024. |
| 22 | 112 | PASS | Official ERSS national emergency number. |
| 23 | Impartiality | PASS | Appropriate public-service ethics answer; normative question. |
| 24 | 1091 | HOLD | The specific Bhubaneswar–Cuttack Commissionerate helpline listing could not be revalidated from a current official page. National Women Helpline 181 is officially confirmed; do not silently substitute without checking local police listing. |
| 25 | Police station | PASS | Cognizable-offence information is given to the officer in charge of a police station; BNSS section 173 now governs the procedure. |
| 26 | Article 21 | PASS | Correct; duplicate concept/stem with index 20. |
| 27 | Chilika | PASS | Chilika is India's largest brackish-water lagoon; supported by Odisha government / Chilika Development Authority references. |
| 28 | 50 km/h | PASS | 150 ÷ 3 = 50 km/h. |
| 29 | Article 14 | PASS | Equality before law and equal protection of laws. |
| 30 | Entry 2 | PASS | Police is List II (State List), Entry 2; distinguish from Union List Entry 2A. |
| 31 | Bharatiya Nyaya Sanhita | PASS | BNS replaced IPC from 1 July 2024. |
| 32 | Article 19(1)(a) | PASS | Freedom of speech and expression, subject to constitutionally permitted restrictions. |
| 33 | 112 | PASS | Integrated emergency response number; repeated concept with index 22. |
| 34 | CBI | HOLD | Broad wording “serious corruption cases under the Prevention of Corruption Act at the central level” needs jurisdiction/consent qualification. CBI investigates specified cases within its legal mandate; wording should avoid implying unlimited nationwide jurisdiction. |
| 35 | Fourth Schedule | PASS | Fourth Schedule allocates Rajya Sabha seats to States/UTs. |
| 36 | 181 | PASS | Ministry of Women and Child Development confirms 181 as the universal Women Helpline. |
| 37 | Article 22 | PASS | Constitutional safeguards concerning arrest and detention. |
| 38 | 25 years | PASS | Minimum age for Lok Sabha membership is 25 years (Article 84). |
| 39 | POCSO Act, 2012 | PASS | Official India Code confirms Act 32 of 2012 protects children from sexual offences. |
| 40 | Register and investigate as permitted by law | PASS | Correct with the qualification “as permitted by law”; BNSS regulates investigation and arrest powers. |
| 41 | President of India | PASS | President formally appoints the CEC; under the 2023 appointment law, the recommendation process is also relevant. Stem asks appointing authority, so selected answer is correct. |
| 42 | FIR | PASS | Correct document for recording information about a cognizable offence; repeated concept with index 25. |
| 43 | State List | PASS | Police and public order are primarily State List subjects. |
| 44 | Preserve evidence / restrict unauthorised access | PASS | Correct general crime-scene preservation principle. |
| 45 | 61st Amendment | PASS | 61st Amendment lowered voting age from 21 to 18; Article 326 reflects 18 years. |
| 46 | NDMA | PASS | NDMA is the national authority under the Disaster Management Act; PM chairs it. |
| 47 | Protect and improve natural environment | PASS | Article 51A(g) specifies this fundamental duty. |
| 48 | Section 173 BNSS | PASS | Correct section for information in cognizable cases under BNSS 2023. |
| 49 | President of India | PASS | Article 155 provides for appointment of a State Governor by the President. |

## Repetition / quality flags

These are not all exact duplicates; they are repeated stems or substantially repeated concepts that should be reviewed together before any deletion:
- Indices 20 and 26: same Article 21 question.
- Indices 21 and 31: IPC/BNS replacement fact tested twice with near-identical explanation.
- Indices 22 and 33: national emergency number 112.
- Indices 25 and 42: FIR / first recording of cognizable-offence information.

No question was removed or edited. Duplicate flags are recommendations for later editorial review only.

## Primary references

- Constitution of India (official India Code copy; Articles 14, 19, 21, 22, 51A, 84, 148, 155, 326 and Seventh/Fourth Schedules): https://www.indiacode.nic.in/bitstream/123456789/19150/1/constitution_of_india.pdf
- Bharatiya Nagarik Suraksha Sanhita, 2023 (India Code; section 173 and criminal procedure): https://www.indiacode.nic.in/indiacode/handle/123456789/20099?view_type=browse
- Bharatiya Nyaya Sanhita, 2023 (India Code; commencement 1 July 2024): https://www.indiacode.nic.in/indiacode/handle/123456789/20062?col=123456789%2F1362&view_type=search
- Women Helpline 181, Ministry of Women and Child Development: https://www.wcd.gov.in/women/help
- POCSO Act, 2012 (India Code): https://www.indiacode.nic.in/indiacode/handle/123456789/2079?view_type=browse
- Chief Election Commissioner appointment / ECI information: https://www.eci.gov.in/about-eci/
- ERSS 112 / Mission Shakti: https://missionshakti.wcd.gov.in/
- Chilika official Odisha district information: https://ganjam.odisha.gov.in/en/tourism/tourist-places/chilika-rambha-brackish-water-lagoon

## Safety and scope

This audit verifies question wording and selected answers against the cited law, official information, and direct calculations. It is not a certification against an official Odisha Police recruitment final answer key. No production files, Firebase rules/data, Cloudflare settings, workflows, or deployment were changed.
