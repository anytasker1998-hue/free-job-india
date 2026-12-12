# CT / D.El.Ed Reclassification Candidates and Mock-Test Device Test Matrix

**Date:** 12 December 2026  
**Branch:** `audit-question-banks-mocktests-2026-12-12`

## 1. Two candidates to close the 90-paper Social Science / General Awareness shortfall

The current runtime Social/General Awareness pool has 18 questions against the intended combined quota of 20. These two questions are currently assigned to Science & EVS by broad keyword rules, but their actual subject matter is geography / natural resources and can reasonably fit Social Science / General Awareness.

| CT question index | Current stem | Current runtime pool | Proposed pool | Reason |
|---:|---|---|---|---|
| 85 | Which is the highest peak in Odisha? | Science & EVS | Social Science / General Awareness | Odisha physical geography / state general awareness |
| 95 | Which mineral is an important resource in Odisha’s mining and steel industries? | Science & EVS | Social Science / General Awareness | Mineral resources and economic geography |

If both are reclassified after approval and content confirmation, the pool counts become:

- Social Science / General Awareness: 20
- Science & EVS: 33
- All other pools unchanged.

The 90-question selection then reaches the intended quotas exactly: Pedagogy 10, Odia 15, English 10, Mathematics 15, Science/EVS 15, Social/General Awareness 20, Reasoning 5.

**Important:** This is a proposed classification correction only. No source code, tags, question content or production files were changed. A maintainer should approve the reclassification before it is implemented. If these items are retained in Science & EVS, add two new verified Social/General Awareness questions instead.

## 2. Other mock-test regression matrix

The primary renderer was reviewed at source level. The following checks should be completed in real Android Chrome and desktop browsers before marking all mock tests as fully passed.

| Test | SSC CGL / CHSL / MTS / GD | Railway NTPC / Group D / ALP / Technician | IBPS / SBI PO & Clerk | OPSC / OSSC / Odisha Police | CT / D.El.Ed |
|---|---|---|---|---|---|
| Select correct sector and exam | Pending device test | Pending device test | Pending device test | Pending device test | Previously reported pass |
| Question and option shuffle | Pending device test | Pending device test | Pending device test | Pending device test | Pending device test |
| Select answer / change answer | Pending device test | Pending device test | Pending device test | Pending device test | Previously reported pass |
| Previous / Next / question palette | Pending device test | Pending device test | Pending device test | Pending device test | Previously reported pass |
| Mark / unmark review | Pending device test | Pending device test | Pending device test | Pending device test | Previously reported pass |
| Timer / background tab catch-up | Pending device test | Pending device test | Pending device test | Pending device test | Previously reported pass |
| Leave and resume before expiry | Pending device test | Pending device test | Pending device test | Pending device test | Previously reported pass |
| Manual submit / auto-submit | Pending device test | Pending device test | Pending device test | Pending device test | Previously reported pass |
| Negative marking / score | Pending device test | Pending device test | Pending device test | Pending device test | Previously reported pass |
| Result review and explanations | Pending device test | Pending device test | Pending device test | Pending device test | Previously reported pass |

## 3. Important test conditions

- Use test attempts only; do not alter live job records or Firebase data.
- Check that each exam uses its own dedicated bank and that no questions leak between sectors.
- For every paper, verify that shuffled options still point to the correct answer.
- Verify score as correct marks minus the exam-specific penalty; unanswered questions must not incur a penalty.
- Confirm that an unfinished draft is local to the same device/browser and expires at the original deadline.
- The 102-question CT option is extended practice. The official 2026–28 pattern is 90 questions in 90 minutes with 0.25 negative marking per wrong response.

## 4. Current inventory note

The audit-branch question-bank asset currently contains 217 CT/D.El.Ed questions. A previous project note referred to 136 questions; this report uses the current source inventory and does not assume which 136-question subset that older note meant.

## 5. Disposition

**Ready for approval:** Reclassify CT questions 85 and 95 into Social Science / General Awareness, or add two new verified questions to that pool.

**Still pending:** Real Android Chrome and desktop regression tests for non-CT mock-test categories.

**No production changes, main-branch commits, Firebase rule changes or deployments were made.**
