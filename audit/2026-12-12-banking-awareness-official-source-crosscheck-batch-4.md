# Banking Awareness — Official Source Cross-check Batch 4
Date: 12 December 2026
Branch: audit-question-banks-mocktests-2026-12-12
Scope: Read-only verification of selected banking/general-finance facts in `assets/js/question-banks.js` against RBI, DICGC, UIDAI and SEBI primary sources.

## Results

| Bank / index | Stored answer / claim | Official-source result | Status |
|---|---|---|---|
| `ibpsPoQuestions[34]` | DICGC insures eligible deposits up to ₹5 lakh per depositor per bank, same right and capacity, principal + interest | DICGC FAQ confirms the ₹5 lakh cap, principal and interest, and aggregation across branches of the same bank. | PASS |
| `ibpsClerkQuestions[3]` | DICGC insures bank deposits and is RBI's wholly owned subsidiary | DICGC official site confirms insured deposit scope and its RBI subsidiary status. | PASS |
| `ibpsPoQuestions[22]` | SEBI regulates India's securities market | SEBI's statutory preamble says its function is to protect investors and regulate/develop the securities market. | PASS |
| `sbiClerkQuestions[15]` | UIDAI operates Aadhaar | UIDAI describes itself as the statutory authority responsible for Aadhaar enrolment, authentication and lifecycle administration. | PASS |
| `ibpsClerkQuestions[15]` | RBI issues banknotes except ₹1 note; Government of India issues ₹1 note | RBI's Indian Currency FAQ confirms ₹1 notes are issued by Government of India; other current banknotes are RBI-issued. | PASS |
| `ibpsPoQuestions[26]` / `ibpsClerkQuestions[26]` / `sbiPoQuestions[20]` | NPA means Non-Performing Asset; classification follows prescribed prudential norms | RBI Master Directions confirm the term-loan >90-day overdue criterion and other category-specific criteria. The bank explanations avoid overgeneralizing all loan types to a single 90-day rule. | PASS |

## Precision notes
- DICGC's ₹5 lakh cap is per depositor, per bank, in the same right and capacity; accounts across branches of the same bank are aggregated. Deposits in different banks are insured separately.
- For NPA, do not teach “all loans become NPA exactly at 90 days” as a universal rule. RBI's directions also include OD/CC “out of order” criteria and crop-season rules for certain agricultural advances.
- ₹1 note is a Government of India liability; it is not issued by RBI. The current RBI FAQ expressly says ₹1 notes are issued by Government of India.

## Primary sources
1. DICGC FAQs: https://www.dicgc.org.in/FAQs
2. SEBI — About SEBI / statutory preamble: https://www.sebi.gov.in/about-sebi.html
3. UIDAI — About UIDAI: https://uidai.gov.in/en/about-uidai
4. RBI — Indian Currency FAQ: https://www.rbi.org.in/commonman/English/Scripts/FAQs.aspx?Id=3158
5. RBI — Master Directions, NPA classification: https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13400

## Scope limitation
This is a selected factual cross-check against official institutional material, not a match against a named recruitment cycle's final answer key. No production question-bank data, main-branch files, Firebase rules, Cloudflare settings or deployments were changed.
