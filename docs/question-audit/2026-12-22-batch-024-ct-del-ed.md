# Question-bank fact-check ledger — Batch 024 (CT/D.El.Ed)

- Audit date: 2026-12-22
- Source file: `assets/js/question-banks.js`
- Scope: `ctQuestions#71` through `ctQuestions#80`.
- Method: independently recompute all mathematics; check science facts against NCERT and NIST sources.
- Result: 10/10 answer keys verified; 10/10 explanations mathematically/scientifically consistent; 0 corrections required.

## Item records

### ctQuestions#71
- Question: Express 0.625 as a fraction in its simplest form. | 0.625 को सरलतम रूप में भिन्न के रूप में लिखें।
- Options: 1/2; 5/8; 3/5; 7/8
- Stored answer: 5/8 (option 2)
- Exact explanation: 0.625 = 625/1000। अंश और हर को 125 से भाग देने पर 5/8 मिलता है। / 0.625 simplifies to 5/8.
- Verification: VERIFIED — 0.625 = 625/1000; dividing numerator and denominator by 125 gives 5/8.
- Correction: None.
- Method: Independent fraction simplification.

### ctQuestions#72
- Question: Using the laws of exponents, what is the value of 2³ × 2²? | घातांक के नियमों का उपयोग करके 2³ × 2² का मान ज्ञात करें।
- Options: 16; 24; 32; 64
- Stored answer: 32 (option 3)
- Exact explanation: समान आधार की घातों को गुणा करते समय घातें जोड़ते हैं: 2³×2² = 2⁵ = 32। / Add exponents for the same base: 2⁵ = 32.
- Verification: VERIFIED — 2³ × 2² = 2^(3+2) = 2⁵ = 32.
- Correction: None.
- Method: Independent exponent-law calculation.

### ctQuestions#73
- Question: What is an angle measuring exactly 90° called? | ठीक 90° माप वाले कोण को क्या कहते हैं?
- Options: Acute; Right; Obtuse; Straight
- Stored answer: Right angle (option 2)
- Exact explanation: 90° का कोण समकोण (right angle) कहलाता है। / An angle of 90 degrees is a right angle.
- Verification: VERIFIED — by standard geometry definitions, a right angle measures exactly 90°.
- Correction: None.
- Method: Geometry definition check.

### ctQuestions#74
- Question: Solve the equation x + 7 = 19. What is the value of x? | समीकरण x + 7 = 19 को हल करें। x का मान क्या है?
- Options: 10; 11; 12; 13
- Stored answer: 12 (option 3)
- Exact explanation: Subtract 7 from both sides: x = 19 − 7 = 12. / दोनों पक्षों से 7 घटाएँ: x = 19 − 7 = 12।
- Verification: VERIFIED — 12 + 7 = 19.
- Correction: None.
- Method: Independent equation check.

### ctQuestions#75
- Question: At standard atmospheric pressure at sea level, what is the boiling point of pure water? | समुद्र तल पर मानक वायुमंडलीय दबाव में शुद्ध पानी का क्वथनांक कितना होता है?
- Options: 0°C; 50°C; 100°C; 150°C
- Stored answer: 100°C (option 3)
- Exact explanation: At standard atmospheric pressure (about 1 atmosphere), pure water boils at 100°C. / मानक वायुमंडलीय दबाव (लगभग 1 वायुमंडल) पर शुद्ध पानी 100°C पर उबलता है।
- Verification: VERIFIED — NIST lists water's boiling point as about 100°C at normal atmospheric pressure; the question correctly specifies standard pressure.
- Correction: None.
- Source: https://www.nist.gov/pml/owm/si-units-temperature

### ctQuestions#76
- Question: Which green pigment absorbs light for photosynthesis? | प्रकाश संश्लेषण के लिए प्रकाश कौन-सा हरा वर्णक अवशोषित करता है?
- Options: Haemoglobin; Chlorophyll; Melanin; Keratin
- Stored answer: Chlorophyll (option 2)
- Exact explanation: क्लोरोफिल पत्तियों में पाया जाने वाला हरा वर्णक है जो प्रकाश ऊर्जा को अवशोषित करता है। / Chlorophyll is the green pigment that absorbs light energy for photosynthesis.
- Verification: VERIFIED — NCERT explains that chlorophyll is the chief photosynthetic pigment and that plant pigments absorb light at specific wavelengths.
- Correction: None.
- Source: https://www.ncert.nic.in/textbook/pdf/kebo111.pdf

### ctQuestions#77
- Question: Which leaf structures mainly allow gas exchange? | पत्तियों में गैसों का आदान-प्रदान मुख्यतः किन संरचनाओं से होता है?
- Options: Stomata; Root caps; Petals; Veins only
- Stored answer: Stomata (option 1)
- Exact explanation: रंध्र (stomata) पत्तियों की सतह पर छोटे छिद्र होते हैं जिनसे गैसों का आदान-प्रदान और जलवाष्प का निकलना होता है। / Stomata are pores that enable gas exchange and water-vapour loss.
- Verification: VERIFIED — NCERT states that stomata are minute pores on leaf epidermis used for gas exchange and transpiration.
- Correction: None.
- Source: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Science_Kit-9%2610_EN.pdf

### ctQuestions#78
- Question: How many chambers are present in the human heart? | मानव हृदय में कुल कितने कक्ष होते हैं?
- Options: 2; 3; 4; 5
- Stored answer: 4 (option 3)
- Exact explanation: मानव हृदय में चार कक्ष होते हैं—दो atria (आलिंद) और दो ventricles (निलय)। / The human heart has four chambers.
- Verification: VERIFIED — NCERT states that the human heart has four chambers: two atria and two ventricles.
- Correction: None.
- Source: https://www.ncert.nic.in/textbook/pdf/gesc107.pdf

### ctQuestions#79
- Question: Which vitamin can be synthesised in human skin when it is exposed to sunlight? | सूर्य के प्रकाश के संपर्क में आने पर मानव त्वचा में कौन-सा विटामिन बन सकता है?
- Options: A; B12; C; D
- Stored answer: Vitamin D (option 4)
- Exact explanation: त्वचा में सूर्य के UVB प्रकाश की मदद से विटामिन D बनता है। / UVB exposure enables vitamin D synthesis in the skin.
- Verification: VERIFIED — NCERT explains that the human body can make vitamin D when skin is exposed to sunlight; UV exposure initiates vitamin D3 synthesis.
- Correction: None.
- Source: https://www.ncert.nic.in/pdf/publication/otherpublications/HaP_edu_tg.pdf

### ctQuestions#80
- Question: What is the structural and functional unit of the human kidney? | मानव गुर्दे की संरचनात्मक और क्रियात्मक इकाई क्या है?
- Options: Neuron; Nephron; Alveolus; Villus
- Stored answer: Nephron (option 2)
- Exact explanation: A nephron is the microscopic structural and functional unit of the kidney. It filters blood and helps form urine. / नेफ्रॉन गुर्दे की सूक्ष्म संरचनात्मक और क्रियात्मक इकाई है। यह रक्त को छानने और मूत्र बनाने में मदद करता है।
- Verification: VERIFIED — NCERT identifies nephrons as the kidney's filtration units and describes their role in filtering blood, reabsorbing useful substances and forming urine.
- Correction: None.
- Source: https://www.ncert.nic.in/textbook/pdf/jesc105.pdf

## Batch summary
- Records checked: 10
- Correct answer keys: 10
- Explanations mathematically/scientifically consistent: 10
- Corrections required: 0
- Unverified items in this batch: 0
