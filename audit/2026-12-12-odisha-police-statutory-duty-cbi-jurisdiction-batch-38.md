# Batch 38 — Odisha Police statutory-duty and CBI jurisdiction checks

Date: 2026-12-12  
Repository: anytasker1998-hue/free-job-india  
Source inspected: `assets/js/question-banks.js` on `main`  
Scope: Read-only official-source review of two previously held Odisha Police records. No production edits.

## Results

| Record | Result | Finding |
|---|---|---|
| `odishaPoliceQuestions[1]` | PASS | The stem asks for a basic duty of police; keyed answer is maintaining law and order. Section 16 of the Orissa Urban Police Act, 2003 (as enacted) expressly includes promoting and preserving public order among police duties, alongside crime investigation, prevention, assistance to persons in danger and community safety. The keyed answer is supported as one basic duty, not an exhaustive description. Official source: https://www.indiacode.nic.in/bitstream/123456789/5939/1/the_orissa_urban_police_act%2C_2003.pdf#page=7. |
| `odishaPoliceQuestions[34]` | PASS with legal-scope qualification | The keyed answer CBI is supported for specified central-level corruption investigations. The CVC Vigilance Manual describes CBI's Anti-Corruption Division and the DSPE Act framework. PIB's official explanation states that CBI/DSPE powers in a State depend on Sections 3 and 5 and ordinarily State consent under Section 6, subject to constitutional-court directions. The question's phrase “serious corruption cases” is broad; it should not be read as unlimited CBI jurisdiction. Official sources: https://www.icmr.gov.in/icmrobject/static/icmr/dist/images/pdf/Vigilance_manual.pdf#page=122 and https://www.pib.gov.in/PressReleasePage.aspx?PRID=1563218&lang=2&reg=48. |

## Batch totals
- Reviewed: 2 carried-forward HOLD records
- PASS: 2 (one with jurisdiction qualification)
- HOLD: 0
- Confirmed incorrect answer keys: 0
- Production edits: 0
- Deployment: none

This report records audit findings only. It does not modify `assets/js/question-banks.js` or the live website.
