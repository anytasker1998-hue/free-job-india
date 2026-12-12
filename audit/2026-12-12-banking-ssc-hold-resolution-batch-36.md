# Batch 36 — Banking and SSC HOLD Resolution

Date: 12 December 2026  
Scope: Recheck of two banking reasoning/economy HOLD records and one SSC GD geography wording HOLD.

## Outcome

- **Resolved PASS: 1**
- **Remain HOLD: 2**
- Confirmed incorrect answer keys: **0**
- Production files changed: **0**

## 1. `ibpsPoQuestions[38]` — PASS (key supported; stem wording needs correction)

Question: “Which committee recommends policy rates in India?”  
Key: Monetary Policy Committee (option index 1).

The Reserve Bank of India states that Section 45ZB of the RBI Act provides for a six-member Monetary Policy Committee to determine the policy rate required to achieve the inflation target. The RBI's current overview also says the MPC determines the policy repo rate. Thus the keyed body is correct, but “recommends policy rates” is not the accurate statutory description. For a precise item, the stem should read: “Which committee determines the policy repo rate in India?”  
Sources:
- https://www.rbi.org.in/Scripts/FS_Overview.aspx?fn=2752
- https://www.indiacode.nic.in/bitstream/123456789/16124/1/the_reserve_bank_of_india_act%2C_1934.pdf

**Status note:** PASS here means the answer key is validated. The stem wording remains an editorial correction candidate; no production edit is made.

## 2. `sbiPoQuestions[13]` — HOLD

Question premise: “Some banks are digital. All digital services require security.”  
Selected conclusion: “Some banks' digital services require security.”

The first premise does not explicitly state that the banks provide digital services; it predicates “digital” of some banks. The conclusion introduces a new relationship (“banks' digital services”) not contained in the premises. The conclusion is therefore not guaranteed by the wording as written. Keep HOLD. A logically sound revision would be: “Some banks provide digital services. All digital services require security.” Then the selected conclusion follows.

No official external source is relevant to this formal-logic defect; the issue is the exact premise/conclusion structure.

## 3. `sscGdQuestions[24]` — HOLD

Question: “Which is the longest river in India?”  
Selected answer: Ganga.

The stem does not define the measurement convention or whether it asks for a river flowing wholly/partly within India, the length within national territory, or the wider river system. “Longest river in India” is common exam shorthand but is not sufficiently precise for a strict factual sign-off. Keep HOLD pending a clarified stem and an agreed measurement basis. No key change is recommended on this evidence alone.

## Audit boundary

This report records one validated banking answer key and two unresolved wording/logic issues. No production question, answer key, explanation, deployment, Firebase setting, or Cloudflare setting was changed.
