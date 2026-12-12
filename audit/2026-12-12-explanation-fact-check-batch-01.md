# 2026-12-12 Explanation Fact-Check — Batch 01

Branch: `audit-question-banks-mocktests-2026-12-12`  
Source: `assets/js/question-banks.js`  
Scope: first 10 records in `questions` and first 10 records in `opscPrelimsQuestions` (20 explanations total). Static source review with primary/official sources where available. No question-bank content was changed and nothing was deployed.

## Result

- **20/20 explanations reviewed.**
- **20/20 answer keys agree with the displayed correct option.**
- No factual error or English/Hindi meaning conflict was identified in this batch.
- No edits recommended for these 20 explanations.
- This is a first batch only; it does not complete the remaining explanation or 1,089-answer official-source audits.

## Item-by-item review

| Bank / index | Topic | Result | Review note |
|---|---|---|---|
| questions[0] | Constitution commencement | Pass | Correctly distinguishes adoption (26 Nov 1949) from commencement (26 Jan 1950); Hindi agrees. |
| questions[1] | Odisha capital | Pass | Bhubaneswar is current capital; Cuttack was former capital; Hindi agrees. |
| questions[2] | Indian currency | Pass | Indian Rupee and ₹ symbol are correct; Hindi agrees. |
| questions[3] | 12 × 8 | Pass | Calculation 96 and answer index are correct; Hindi agrees. |
| questions[4] | Number series | Pass | Doubling pattern gives 32; Hindi agrees. |
| questions[5] | Parliament Houses | Pass | Two Houses are Lok Sabha and Rajya Sabha; Hindi agrees. |
| questions[6] | CPU expansion | Pass | Central Processing Unit; description is accurate; Hindi agrees. |
| questions[7] | National animal | Pass | Bengal tiger is the national animal; Hindi agrees. |
| questions[8] | 10% discount | Pass | Discount ₹20; final price ₹180; calculation and Hindi agree. |
| questions[9] | Water formula | Pass | H₂O and atom composition are correct; Hindi agrees. |
| opscPrelimsQuestions[0] | Odisha capital history | Pass | Bhubaneswar is current capital; Cuttack was capital until 1948. |
| opscPrelimsQuestions[1] | Cuttack rivers | Pass | Cuttack is between the Mahanadi and Kathajodi; official district profile confirms north/south flanking. |
| opscPrelimsQuestions[2] | Hirakud Dam | Pass | Built across the Mahanadi; official Sambalpur district and CWC sources agree. |
| opscPrelimsQuestions[3] | Odisha separate province | Pass | 1936 is correct; official Odisha Legislative Assembly gives 1 April 1936. |
| opscPrelimsQuestions[4] | Odissi dance | Pass | Odissi is Odisha's classical dance form; government cultural source supports its Odisha origin/tradition. |
| opscPrelimsQuestions[5] | Sun Temple | Pass | Konark is correct; explanation is consistent with the question and options. |
| opscPrelimsQuestions[6] | Article 17 | Pass | Article 17 abolishes untouchability and forbids its practice. |
| opscPrelimsQuestions[7] | Article 280 | Pass | Article 280 provides for constitution of the Finance Commission by the President. |
| opscPrelimsQuestions[8] | 73rd Amendment | Pass | 73rd Amendment Act, 1992 gave constitutional status to Panchayati Raj institutions. |
| opscPrelimsQuestions[9] | Civil Services Examination | Pass | UPSC is the commission responsible for conducting Union recruitment examinations, including Civil Services. |

## Source register

- Digital Sansad, Constitution adoption/commencement and Parliament composition: https://sansad.in/ls/about/introduction
- Digital Sansad, Parliament's two Houses: https://sansad.in/ls/about/important-parliamentary-terms
- RBI, Indian Currency FAQ (updated 15 April 2025): https://m.rbi.org.in/scripts/BS_CurrencyFAQView.aspx?Id=136
- Government of Odisha, Land and People: https://odisha.gov.in/en/odisha-profile/land-and-people
- Odisha Budget, historical account of capital shift to Bhubaneswar in 1948: https://budget.odisha.gov.in/uploadDocuments/Odisha_Budget_E-Book.pdf
- Cuttack District, District Profile: https://cuttack.odisha.gov.in/en/about-district/district-profile
- Sambalpur District, Hirakud Dam: https://sambalpur.odisha.gov.in/en/tourism/tourist-places/hirakud-dam
- Odisha Legislative Assembly, historical overview: https://assembly.odisha.gov.in/Home.aspx
- Odisha Crafts Museum (Government of Odisha), Mahari dance and Odissi tradition: https://odishacraftsmuseum.odisha.gov.in/kalabhoomi-cms/viewMore/1227
- Legislative Department, Constitution of India (official current edition): https://www.legislative.gov.in/static/uploads/2025/08/b9a933fb88c0a5afba254256bc55a3f0.pdf
- UPSC, functions of the Commission: https://www.upsc.gov.in/about-us/

## Limitations

- This batch checked explanation text and answer-option alignment for 20 records. It is not a complete independent re-audit of every exam answer.
- For static constitutional and historical facts, official primary sources were preferred. No current-affairs or time-sensitive claim was included in this batch.
- No source file, production branch, Firebase rules, or live website was modified.
