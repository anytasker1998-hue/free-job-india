# Cross-Bank Financial & Economy Awareness Official-Source Audit — Batch 16

Date: 12 December 2026  
Scope: 7 question records from `assets/js/question-banks.js`. Read-only audit; no production data/code changed.

## Findings

| Bank / index | Topic | Result | Evidence / note |
|---|---|---|---|
| `opscPrelimsQuestions[7]` | Finance Commission — Article 280 | PASS | The official Constitution text states Article 280 is “Finance Commission” and sets out its constitution and tax-devolution recommendation duties. |
| `osscCglQuestions[13]` | Body recommending Centre–State tax sharing | PASS | Article 280(3)(a) assigns the Finance Commission recommendations on distribution of divisible tax proceeds between Union and States. |
| `osscCglQuestions[16]` | RBI headquarters | PASS | RBI's About Us page says its Central Office was permanently moved to Mumbai in 1937; RBI describes this Central Office as the location where the Governor sits and policies are formulated. |
| `sharedPracticeQuestions[34]` | RBI headquarters | PASS | Same RBI primary-source confirmation; this is a separate record with the same tested fact. |
| `opscPrelimsQuestions[18]` | Repo rate | PASS | RBI's monetary-policy framework and current repo-rate material support the definition: RBI lends to banks against eligible securities. |
| `sscCglQuestions[43]` | Repo rate is associated with RBI | PASS | RBI's official About Us page identifies it as monetary authority and its official framework describes policy rates; the answer RBI is correct. |
| `sharedPracticeQuestions[53]` | Effect of higher CRR on lendable funds | PASS WITH QUALIFICATION | RBI's CRR Directions require banks to maintain cash reserves with RBI. A higher required reserve ratio therefore reduces the proportion of deposits available for lending, all else equal. The word “generally” in the stem is appropriate. |

## Official primary sources

- Constitution of India, Article 280 (Legislative Department PDF): https://www.legislative.gov.in/static/uploads/2025/08/b9a933fb88c0a5afba254256bc55a3f0.pdf
- Finance Commission of India, Constitutional Provisions: https://fincomindia.nic.in/constitutional-provisions
- RBI, About Us: https://www.rbi.org.in/scripts/AboutUsDisplay.aspx
- RBI, Commercial Banks — CRR and SLR Directions (updated Nov 27, 2026): https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13160

## Scope note

This batch checks the factual claims and keyed options for these seven records only. It is not a full official-answer-key certification of every question in the 18 banks. No production code, question bank, Firebase record, or deployment was changed.
