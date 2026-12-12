# Batch 33 — Resolution of Batch 32 Official-Source HOLDs

Date: 12 December 2026  
Scope: Re-check of the four HOLD records carried from Batch 32. Source snapshot: `assets/js/question-banks.js` on `main`.

## Outcome

- **Resolved PASS: 3**
- **Remain HOLD: 1**
- Confirmed incorrect answer keys: **0**
- Production files changed: **0**

## Record-by-record findings

### 1. `opscPrelimsQuestions[19]` — PASS

Question: Who succeeded Dr. Harekrushna Mahtab as Odisha’s Chief Minister in May 1950?  
Existing key: Nabakrushna Choudhuri (option index 2).

The Odisha Chief Minister's official former-chief-ministers page lists Nabakrushna Choudhury's tenure as 12 May 1950 to 19 October 1956 and Harekrushna Mahtab's preceding tenure as Prime Minister from 23 April 1946 to 12 May 1950. Odisha Reference Annual 2014 independently lists the same joining date. The key is supported.  
Sources:
- https://cm.odisha.gov.in/index.php/en/former-chief-ministers
- https://magazines.odisha.gov.in/orissaannualreference/2014/pdf/251-252.pdf

### 2. `opscPrelimsQuestions[22]` — PASS

Question: The state animal of Odisha is:  
Existing key: Sambar deer (option index 1).

The Odisha Government's *Orissa Review* article is explicitly titled “Sambar: The State Animal of Orissa” and states that Odisha declared the sambar as its state animal. This is a government-published source directly supporting the answer.  
Sources:
- https://magazines.odisha.gov.in/Orissareview/dec2005/engpdf/or-dece-2005.pdf#page=62
- https://magazines.odisha.gov.in/Orissareview/dec2005/engpdf/sambar_the_state_animal_of_orissa.pdf#page=4

### 3. `opscPrelimsQuestions[23]` — PASS

Question: The Hathigumpha inscription at Udayagiri records the achievements of which Kalinga ruler?  
Existing key: Kharavela (option index 1).

The Odisha Tourism Department's official Udayagiri–Khandagiri page identifies the caves with the reign of King Kharavela and describes the Hathigumpha edict as an inscription providing historical depth. The department's official heritage page further describes the Hathigumpha inscription at Udayagiri as a primary historical source recording a ruler's achievements. Together these official descriptions support Kharavela as the answer.  
Sources:
- https://odishatourism.gov.in/en/places/udayagiri-khandagiri-caves
- https://odishatourism.gov.in/en/heritage-architecture

### 4. `railNtpcQuestions[44]` — HOLD

Question: “Who is overall responsible for safe train movement and signalling arrangements at a railway station?”  
Existing key: Station Master (option index 0).

Railway operating rules assign specific safety duties to the Station Master, including ensuring correct point-setting/locking and authorising signals in defined operating situations. However, the question's phrase **“overall responsible”** overstates a single-person responsibility across all signalling arrangements and railway staff roles. The sources reviewed do not justify that broad wording as a universal rule. Keep HOLD; do not certify the current stem/key as written.

A safer future wording could ask about the Station Master's duty in a specified situation (for example, ensuring the route is correctly set and points locked before authorising a signal), but no production edit is made in this audit.  
Source:
- https://rb.indianrailways.gov.in/uploads/codesmanual/SEM-II/SignalEngineering%20ManualIICh13_data.htm

## Audit boundary

This is an evidence-resolution report only. No question text, answer key, explanation, production branch, deployment, Firebase data/rules, or Cloudflare setting was changed. Three HOLDs are resolved in the audit record; the Railway NTPC item remains HOLD pending a narrower stem and a directly applicable operating-rule citation.
