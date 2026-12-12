# Batch 37 — Official-source resolution of two carried-forward HOLDs

Date: 2026-12-12  
Repository: anytasker1998-hue/free-job-india  
Source inspected: main at 1e43fcf72322e557dc3b1ab4bfcd1bbd23d36c57  
Scope: Read-only review of two previously flagged records. No production question-bank changes.

## Results

| Record | Prior status | Review result | Evidence / qualification |
|---|---|---|---|
| `railNtpcQuestions[44]` | HOLD | PASS, with wording precision note | The question asks who is responsible for safe train movement and signalling arrangements at a railway station. Indian Railways General and Subsidiary Rules, Chapter V, Rule 5.01 assigns the Station Master responsibility for station working, authority over staff working at the station, keeping signals/points/level-crossing gates and station machinery in working order, and ensuring station working follows applicable rules. Official references: https://nr.indianrailways.gov.in/uploads/files/1747981399971-G%20and%20SR%20reprinted%20edition%202025.pdf#page=162 and https://rb.indianrailways.gov.in/uploads/directorate/safety/GR/05.pdf#page=1. The keyed option (Station Master) is supported. For maximum precision, future wording could say “under Rule 5.01, who is responsible for the working of a railway station?” rather than “overall responsible”. |
| `opscPrelimsQuestions[37]` | HOLD | PASS | Stem asks which present-day state the 1817 Paika Rebellion took place in; Odisha is the keyed option. PIB's Government of India account identifies the Paika Bidroha of 1817 as occurring in Odisha and describes its spread from Khurda into other parts of the province. Official reference: https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=150090&lang=1&reg=3. |

## Batch totals
- Reviewed: 2 carried-forward HOLD records
- PASS: 2
- HOLD remaining from this batch: 0
- Confirmed incorrect answer keys: 0
- Production edits: 0
- Deployment: none

This report records an audit finding only. It does not modify `assets/js/question-banks.js` or the live website.
