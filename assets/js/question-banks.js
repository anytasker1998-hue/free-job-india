(function(){
  'use strict';
  const data = {
  "questions": [
    {
      "q": "When did the Constitution of India come into force? | भारत का संविधान कब लागू हुआ?",
      "o": [
        "15 अगस्त 1947",
        "26 जनवरी 1950",
        "26 नवंबर 1949",
        "2 अक्टूबर 1950"
      ],
      "a": 1,
      "e": "EN: The Constitution of India came into force on 26 January 1950. It was adopted on 26 November 1949. | HI: भारतीय संविधान 26 जनवरी 1950 को लागू हुआ। इसे 26 नवंबर 1949 को अपनाया गया था।"
    },
    {
      "q": "What is the capital of Odisha? | ओडिशा की राजधानी क्या है?",
      "o": [
        "कटक",
        "पुरी",
        "भुवनेश्वर",
        "संबलपुर"
      ],
      "a": 2,
      "e": "EN: Bhubaneswar is the capital of Odisha. Cuttack served as the former capital. | HI: भुवनेश्वर ओडिशा की राजधानी है। कटक पहले राज्य की राजधानी रहा था।"
    },
    {
      "q": "What is the currency of India? | भारत की मुद्रा कौन-सी है?",
      "o": [
        "डॉलर",
        "रुपया",
        "यूरो",
        "येन"
      ],
      "a": 1,
      "e": "EN: The official currency of India is the Indian Rupee, represented by ₹. | HI: भारत की आधिकारिक मुद्रा भारतीय रुपया है, जिसका प्रतीक ₹ है।"
    },
    {
      "q": "What is the value of 12 × 8? | 12 × 8 का मान कितना है?",
      "o": [
        "86",
        "92",
        "96",
        "108"
      ],
      "a": 2,
      "e": "EN: Multiply 12 by 8: 12 × 8 = 96. | HI: 12 को 8 से गुणा करें: 12 × 8 = 96।"
    },
    {
      "q": "Complete the series: 2, 4, 8, 16, __ | श्रृंखला पूरी करें: 2, 4, 8, 16, __",
      "o": [
        "18",
        "24",
        "30",
        "32"
      ],
      "a": 3,
      "e": "EN: Each term is twice the previous term. Therefore, the next term is 16 × 2 = 32. | HI: हर पद पिछले पद का दोगुना है। इसलिए अगला पद 16 × 2 = 32 होगा।"
    },
    {
      "q": "How many Houses does the Indian Parliament have? | भारतीय संसद के कितने सदन हैं?",
      "o": [
        "एक",
        "दो",
        "तीन",
        "चार"
      ],
      "a": 1,
      "e": "EN: The Indian Parliament has two Houses: the Lok Sabha and the Rajya Sabha. | HI: भारतीय संसद के दो सदन हैं—लोकसभा और राज्यसभा।"
    },
    {
      "q": "What is the full form of CPU? | CPU का पूरा नाम क्या है?",
      "o": [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Program Utility",
        "Control Processing User"
      ],
      "a": 0,
      "e": "EN: CPU stands for Central Processing Unit. It processes instructions in a computer. | HI: CPU का पूरा नाम Central Processing Unit है। यह कंप्यूटर के निर्देशों को संसाधित करता है।"
    },
    {
      "q": "Which is the national animal of India? | भारत का राष्ट्रीय पशु कौन है?",
      "o": [
        "शेर",
        "हाथी",
        "बाघ",
        "मोर"
      ],
      "a": 2,
      "e": "EN: The Bengal tiger is the national animal of India. | HI: बंगाल टाइगर भारत का राष्ट्रीय पशु है।"
    },
    {
      "q": "What is the price after a 10% discount on ₹200? | ₹200 पर 10% छूट के बाद कीमत कितनी होगी?",
      "o": [
        "₹170",
        "₹180",
        "₹190",
        "₹200"
      ],
      "a": 1,
      "e": "EN: 10% of ₹200 is ₹20. Subtracting the discount gives ₹200 − ₹20 = ₹180. | HI: ₹200 का 10% ₹20 है। छूट घटाने पर ₹200 − ₹20 = ₹180 मिलता है।"
    },
    {
      "q": "What is the chemical formula of water? | पानी का रासायनिक सूत्र क्या है?",
      "o": [
        "CO₂",
        "O₂",
        "H₂O",
        "NaCl"
      ],
      "a": 2,
      "e": "EN: A water molecule contains two hydrogen atoms and one oxygen atom. Its chemical formula is H₂O. | HI: पानी के एक अणु में हाइड्रोजन के दो और ऑक्सीजन का एक परमाणु होता है। इसका रासायनिक सूत्र H₂O है।"
    }
  ],
  "opscPrelimsQuestions": [
    {
      "q": "Which river is a major source of water for the Hirakud project in Odisha? | ओडिशा की हीराकुंड परियोजना के लिए प्रमुख जल स्रोत कौन-सी नदी है?",
      "o": [
        "Brahmani / ब्राह्मणी",
        "Mahanadi / महानदी",
        "Baitarani / बैतरणी",
        "Subarnarekha / सुवर्णरेखा"
      ],
      "a": 1,
      "e": "Hirakud Dam is built across the Mahanadi River near Sambalpur in Odisha. / हीराकुंड बाँध ओडिशा में संबलपुर के पास महानदी पर बनाया गया है।"
    },
    {
      "q": "Cuttack’s historic core lies between which two rivers? | कटक का ऐतिहासिक मुख्य भाग किन दो नदियों के बीच स्थित है?",
      "o": [
        "Mahanadi and Kathajodi / महानदी और काठजोड़ी",
        "Mahanadi and Godavari / महानदी और गोदावरी",
        "Brahmani and Baitarani / ब्राह्मणी और बैतरणी",
        "Rushikulya and Subarnarekha / ऋषिकुल्या और सुवर्णरेखा"
      ],
      "a": 0,
      "e": "The Mahanadi flows along the northern side of Cuttack; the city lies between the Mahanadi and Kathajodi rivers. / महानदी कटक के उत्तरी भाग से बहती है; कटक महानदी और काठजोड़ी के बीच स्थित है।"
    },
    {
      "q": "The Brahmani River is formed by the confluence of which two rivers near Vedavyas? | वेदव्यास के पास किन दो नदियों के संगम से ब्राह्मणी नदी बनती है?",
      "o": [
        "Sankh and South Koel / शंख और दक्षिण कोयल",
        "Mahanadi and Kathajodi / महानदी और काठजोड़ी",
        "Baitarani and Brahmani / बैतरणी और ब्राह्मणी",
        "Daya and Bhargavi / दया और भार्गवी"
      ],
      "a": 0,
      "e": "The Brahmani, Odisha's second-largest river, is formed where the Sankh and South Koel meet at Vedavyas near Rourkela in Sundargarh district. / ब्राह्मणी ओडिशा की दूसरी सबसे बड़ी नदी है। इसका निर्माण सुंदरगढ़ जिले में राउरकेला के पास वेदव्यास में शंख और दक्षिण कोयल नदियों के संगम से होता है।"
    },
    {
      "q": "Odisha became a separate province in which year? | ओडिशा अलग प्रांत किस वर्ष बना?",
      "o": [
        "1936",
        "1947",
        "1950",
        "1956"
      ],
      "a": 0,
      "e": "Odisha became a separate province on 1 April 1936. / ओडिशा 1 अप्रैल 1936 को अलग प्रांत बना।"
    },
    {
      "q": "Which classical dance originated in Odisha? | ओडिशा में किस शास्त्रीय नृत्य की उत्पत्ति हुई?",
      "o": [
        "Kathak / कथक",
        "Odissi / ओडिसी",
        "Kuchipudi / कुचिपुड़ी",
        "Manipuri / मणिपुरी"
      ],
      "a": 1,
      "e": "Odissi is the classical dance form that originated in Odisha. / ओडिसी ओडिशा की शास्त्रीय नृत्य शैली है।"
    },
    {
      "q": "The Sun Temple is located at: | सूर्य मंदिर कहाँ स्थित है?",
      "o": [
        "Puri / पुरी",
        "Konark / कोणार्क",
        "Cuttack / कटक",
        "Jajpur / जाजपुर"
      ],
      "a": 1,
      "e": "The famous Sun Temple is located at Konark in Odisha. / प्रसिद्ध सूर्य मंदिर ओडिशा के कोणार्क में स्थित है।"
    },
    {
      "q": "Which Article abolishes untouchability? | अस्पृश्यता किस अनुच्छेद द्वारा समाप्त की गई है?",
      "o": [
        "14",
        "17",
        "19",
        "21"
      ],
      "a": 1,
      "e": "Article 17 of the Constitution abolishes untouchability and forbids its practice. / संविधान का अनुच्छेद 17 अस्पृश्यता को समाप्त करता है और उसके पालन को निषिद्ध करता है।"
    },
    {
      "q": "The Finance Commission is provided under Article: | वित्त आयोग का प्रावधान किस अनुच्छेद में है?",
      "o": [
        "280",
        "324",
        "356",
        "368"
      ],
      "a": 0,
      "e": "Article 280 provides for the constitution of a Finance Commission by the President. / अनुच्छेद 280 राष्ट्रपति द्वारा वित्त आयोग के गठन का प्रावधान करता है।"
    },
    {
      "q": "The 73rd Amendment relates to: | 73वाँ संशोधन किससे संबंधित है?",
      "o": [
        "Panchayati Raj / पंचायती राज",
        "Municipalities / नगरपालिकाएँ",
        "GST / जीएसटी",
        "Fundamental Duties / मौलिक कर्तव्य"
      ],
      "a": 0,
      "e": "The 73rd Constitutional Amendment Act, 1992 gave constitutional status to Panchayati Raj institutions. / 73वें संविधान संशोधन अधिनियम, 1992 ने पंचायती राज संस्थाओं को संवैधानिक दर्जा दिया।"
    },
    {
      "q": "Who conducts the Civil Services Examination? | सिविल सेवा परीक्षा कौन आयोजित करता है?",
      "o": [
        "UPSC",
        "SSC",
        "NTA",
        "IBPS"
      ],
      "a": 0,
      "e": "The Union Public Service Commission (UPSC) conducts the Civil Services Examination. / संघ लोक सेवा आयोग (UPSC) सिविल सेवा परीक्षा आयोजित करता है।"
    },
    {
      "q": "Which soil is suitable for cotton? | कपास के लिए कौन-सी मिट्टी उपयुक्त है?",
      "o": [
        "Black soil / काली मिट्टी",
        "Laterite / लैटेराइट",
        "Desert / मरुस्थलीय",
        "Mountain / पर्वतीय"
      ],
      "a": 0,
      "e": "Black soil retains moisture and is especially suitable for cotton cultivation. / काली मिट्टी नमी बनाए रखती है और कपास की खेती के लिए उपयुक्त होती है।"
    },
    {
      "q": "Which gas is a major greenhouse gas emitted by human activities? | मानवीय गतिविधियों से उत्सर्जित प्रमुख ग्रीनहाउस गैस कौन-सी है?",
      "o": [
        "Carbon dioxide / कार्बन डाइऑक्साइड",
        "Helium / हीलियम",
        "Neon / निऑन",
        "Hydrogen / हाइड्रोजन"
      ],
      "a": 0,
      "e": "Human activities such as burning fossil fuels release carbon dioxide, an important greenhouse gas. / जीवाश्म ईंधन जलाने जैसी मानवीय गतिविधियों से कार्बन डाइऑक्साइड निकलती है, जो प्रमुख ग्रीनहाउस गैस है।"
    },
    {
      "q": "The Right to Information Act was enacted in: | सूचना का अधिकार अधिनियम किस वर्ष बना?",
      "o": [
        "2001",
        "2005",
        "2008",
        "2011"
      ],
      "a": 1,
      "e": "India's Right to Information Act was enacted in 2005. / भारत में सूचना का अधिकार अधिनियम 2005 में बनाया गया था।"
    },
    {
      "q": "Similipal is known as a: | सिमिलिपाल किस रूप में प्रसिद्ध है?",
      "o": [
        "Biosphere reserve / जैवमंडल आरक्षित क्षेत्र",
        "Desert / मरुस्थल",
        "Port / बंदरगाह",
        "Glacier / हिमनद"
      ],
      "a": 0,
      "e": "Similipal in Odisha is recognised as a biosphere reserve. / ओडिशा का सिमिलिपाल जैवमंडल आरक्षित क्षेत्र के रूप में मान्यता प्राप्त है।"
    },
    {
      "q": "Which is a major port in Odisha? | ओडिशा का प्रमुख बंदरगाह कौन-सा है?",
      "o": [
        "Paradip / पारादीप",
        "Kandla / कांडला",
        "Kochi / कोच्चि",
        "Mormugao / मर्मुगाओ"
      ],
      "a": 0,
      "e": "Paradip is a major seaport on Odisha's coast. / पारादीप ओडिशा के तट पर स्थित एक प्रमुख समुद्री बंदरगाह है।"
    },
    {
      "q": "The basic structure doctrine is associated with: | मूल संरचना सिद्धांत किस मामले से जुड़ा है?",
      "o": [
        "Kesavananda Bharati / केशवानंद भारती",
        "Golaknath / गोलकनाथ",
        "Maneka Gandhi / मेनका गांधी",
        "Shah Bano / शाह बानो"
      ],
      "a": 0,
      "e": "The Supreme Court propounded the basic structure doctrine in the Kesavananda Bharati case (1973). / सर्वोच्च न्यायालय ने 1973 के केशवानंद भारती मामले में मूल संरचना सिद्धांत प्रतिपादित किया।"
    },
    {
      "q": "The Odisha Legislative Assembly has how many seats? | ओडिशा विधानसभा में कितनी सीटें हैं?",
      "o": [
        "147",
        "140",
        "150",
        "175"
      ],
      "a": 0,
      "e": "The Odisha Legislative Assembly has 147 elected seats. / ओडिशा विधानसभा में 147 निर्वाचित सीटें हैं।"
    },
    {
      "q": "Udayagiri and Khandagiri caves are associated with: | उदयगिरि और खंडगिरि गुफाएँ किस धर्म से जुड़ी हैं?",
      "o": [
        "Jainism / जैन धर्म",
        "Sikhism / सिख धर्म",
        "Islam / इस्लाम",
        "Zoroastrianism / पारसी धर्म"
      ],
      "a": 0,
      "e": "These caves near Bhubaneswar are important ancient Jain rock-cut sites. / भुवनेश्वर के पास स्थित ये गुफाएँ प्राचीन जैन शैल-कट विरासत स्थल हैं।"
    },
    {
      "q": "Repo rate is the rate at which: | रेपो दर वह दर है जिस पर:",
      "o": [
        "RBI lends to banks / RBI बैंकों को ऋण देता है",
        "Banks lend to RBI / बैंक RBI को ऋण देते हैं",
        "Govt lends to RBI / सरकार RBI को ऋण देती है",
        "Banks take deposits / बैंक जमा लेते हैं"
      ],
      "a": 0,
      "e": "The repo rate is the rate at which the RBI lends short-term funds to banks against eligible securities. / रेपो दर वह दर है जिस पर RBI पात्र प्रतिभूतियों के बदले बैंकों को अल्पकालीन ऋण देता है।"
    },
    {
      "q": "Who succeeded Dr. Harekrushna Mahtab as Odisha’s Chief Minister in May 1950? | मई 1950 में डॉ. हरेकृष्ण महताब के बाद ओडिशा के मुख्यमंत्री कौन बने?",
      "o": [
        "Harekrushna Mahatab / हरेकृष्ण महताब",
        "Biju Patnaik / बीजू पटनायक",
        "Nabakrushna Choudhuri / नवकृष्ण चौधरी",
        "Nilamani Routray / नीलमणि राउत्राय"
      ],
      "a": 2,
      "e": "Shri Nabakrushna Choudhury succeeded Dr. Harekrushna Mahtab as Odisha’s Chief Minister on 12 May 1950. / 12 मई 1950 को डॉ. हरेकृष्ण महताब के बाद श्री नवकृष्ण चौधरी ओडिशा के मुख्यमंत्री बने।"
    },
    {
      "q": "The Odisha High Court is located at: | ओडिशा उच्च न्यायालय कहाँ स्थित है?",
      "o": [
        "Bhubaneswar",
        "Cuttack",
        "Puri",
        "Sambalpur"
      ],
      "a": 1,
      "e": "The Odisha High Court is at Cuttack. / ओडिशा उच्च न्यायालय कटक में है।"
    },
    {
      "q": "Chilika Lake is best known as a: | चिलिका झील किस रूप में प्रसिद्ध है?",
      "o": [
        "Freshwater lake",
        "Brackish water lagoon",
        "Artificial reservoir",
        "Glacier lake"
      ],
      "a": 1,
      "e": "Chilika is a brackish water lagoon on Odisha's coast. / चिलिका ओडिशा तट पर खारे-मीठे पानी की लैगून है।"
    },
    {
      "q": "The state animal of Odisha is: | ओडिशा का राजकीय पशु है:",
      "o": [
        "Tiger",
        "Sambar deer",
        "Elephant",
        "Blackbuck"
      ],
      "a": 1,
      "e": "Sambar deer is the state animal of Odisha. / सांभर ओडिशा का राजकीय पशु है।"
    },
    {
      "q": "The Hathigumpha inscription at Udayagiri records the achievements of which Kalinga ruler? | ଉଦୟଗିରିର ହାତୀଗୁମ୍ଫା ଶିଳାଲେଖ କଳିଙ୍ଗର କେଉଁ ଶାସକଙ୍କ କାର୍ଯ୍ୟକଳାପ ଲିପିବଦ୍ଧ କରେ?",
      "o": [
        "Ashoka / ଅଶୋକ",
        "Kharavela / ଖାରବେଳ",
        "Samudragupta / ସମୁଦ୍ରଗୁପ୍ତ",
        "Harshavardhana / ହର୍ଷବର୍ଦ୍ଧନ"
      ],
      "a": 1,
      "e": "The Government of Odisha notes that the Hathigumpha inscription near Bhubaneswar records the life and activities of Kharavela. / ଓଡ଼ିଶା ସରକାରଙ୍କ ତଥ୍ୟ ଅନୁସାରେ ଭୁବନେଶ୍ୱର ନିକଟର ହାତୀଗୁମ୍ଫା ଶିଳାଲେଖ ଖାରବେଳଙ୍କ ଜୀବନ ଓ କାର୍ଯ୍ୟକଳାପ ଲିପିବଦ୍ଧ କରେ।"
    },
    {
      "q": "Which Odisha district is famous for the Maa Tarini shrine at Ghatagaon? | घटगाँव स्थित माँ तारिणी मंदिर किस जिले में है?",
      "o": [
        "Kendujhar / क्योंझर",
        "Puri / पुरी",
        "Ganjam / गंजाम",
        "Bargarh / बरगढ़"
      ],
      "a": 0,
      "e": "The famous Maa Tarini temple at Ghatagaon is located in Kendujhar district of Odisha. | ओडिशा के क्योंझर (Kendujhar) जिले के घटगाँव में प्रसिद्ध माँ तारिणी मंदिर स्थित है।"
    },
    {
      "q": "Which three Buddhist sites form Odisha's Diamond Triangle? | ଓଡ଼ିଶାର ବୌଦ୍ଧ ଡାୟମଣ୍ଡ ଟ୍ରାଏଙ୍ଗଲ୍ କେଉଁ ତିନୋଟି ସ୍ଥାନକୁ ନେଇ ଗଠିତ?",
      "o": [
        "Dhauli, Ratnagiri and Konark / ଧଉଳି, ରତ୍ନଗିରି ଓ କୋଣାର୍କ",
        "Ratnagiri, Udayagiri and Lalitgiri / ରତ୍ନଗିରି, ଉଦୟଗିରି ଓ ଲଳିତଗିରି",
        "Puri, Konark and Bhubaneswar / ପୁରୀ, କୋଣାର୍କ ଓ ଭୁବନେଶ୍ୱର",
        "Udayagiri, Dhauli and Similipal / ଉଦୟଗିରି, ଧଉଳି ଓ ସିମିଳିପାଳ"
      ],
      "a": 1,
      "e": "Odisha's Diamond Triangle Buddhist circuit consists of Ratnagiri, Udayagiri and Lalitgiri. / ଓଡ଼ିଶାର ବୌଦ୍ଧ ଡାୟମଣ୍ଡ ଟ୍ରାଏଙ୍ଗଲ୍ ରତ୍ନଗିରି, ଉଦୟଗିରି ଓ ଲଳିତଗିରିକୁ ନେଇ ଗଠିତ।"
    },
    {
      "q": "Which Schedule of the Indian Constitution lists the Scheduled Languages? | भारतीय संविधान की किस अनुसूची में अनुसूचित भाषाएँ सूचीबद्ध हैं?",
      "o": [
        "Fifth / पाँचवीं",
        "Seventh / सातवीं",
        "Eighth / आठवीं",
        "Tenth / दसवीं"
      ],
      "a": 2,
      "e": "The Eighth Schedule of the Indian Constitution lists the languages recognized by the Constitution. | भारतीय संविधान की आठवीं अनुसूची में संविधान द्वारा मान्यता प्राप्त भाषाओं की सूची दी गई है।"
    },
    {
      "q": "Pipili in Odisha is especially famous for which traditional craft? | ଓଡ଼ିଶାର ପିପିଲି କେଉଁ ପାରମ୍ପରିକ ହସ୍ତଶିଳ୍ପ ପାଇଁ ପ୍ରସିଦ୍ଧ?",
      "o": [
        "Silver filigree / ରୂପା ତାରକସି",
        "Appliqué work / ଚାନ୍ଦୁଆ କାମ",
        "Stone carving / ପଥର ଖୋଦେଇ",
        "Dhokra metal craft / ଢୋକ୍ରା ଧାତୁ ଶିଳ୍ପ"
      ],
      "a": 1,
      "e": "Pipili in Puri district is renowned for its traditional appliqué craft, locally known as Chandua. / ପୁରୀ ଜିଲ୍ଲାର ପିପିଲି ଚାନ୍ଦୁଆ ନାମରେ ପରିଚିତ ପାରମ୍ପରିକ ଆପ୍ଲିକ୍ କାମ ପାଇଁ ପ୍ରସିଦ୍ଧ।"
    },
    {
      "q": "Which movement is associated with the slogan 'Do or Die'? | 'करो या मरो' नारा किस आंदोलन से जुड़ा है?",
      "o": [
        "Non-Cooperation / असहयोग",
        "Quit India / भारत छोड़ो",
        "Swadeshi / स्वदेशी",
        "Civil Disobedience / सविनय अवज्ञा"
      ],
      "a": 1,
      "e": "The slogan “Do or Die” was given by Mahatma Gandhi during the Quit India Movement in 1942. | “करो या मरो” का नारा महात्मा गांधी ने 1942 के भारत छोड़ो आंदोलन के दौरान दिया था।"
    },
    {
      "q": "The Odisha Legislative Assembly is located in which city? | ओडिशा विधानसभा किस शहर में स्थित है?",
      "o": [
        "Cuttack",
        "Bhubaneswar",
        "Puri",
        "Sambalpur"
      ],
      "a": 1,
      "e": "The Odisha Legislative Assembly is located in Bhubaneswar. / ओडिशा विधानसभा भुवनेश्वर में स्थित है।"
    },
    {
      "q": "Hirakud Dam's flood-control role primarily benefits which river system? | ହୀରାକୁଦ ବନ୍ଧର ବନ୍ୟା ନିୟନ୍ତ୍ରଣ ଭୂମିକା ମୁଖ୍ୟତଃ କେଉଁ ନଦୀ ପ୍ରଣାଳୀକୁ ଲାଭ ଦିଏ?",
      "o": [
        "Mahanadi system / ମହାନଦୀ ପ୍ରଣାଳୀ",
        "Brahmani system / ବ୍ରାହ୍ମଣୀ ପ୍ରଣାଳୀ",
        "Baitarani system / ବୈତରଣୀ ପ୍ରଣାଳୀ",
        "Subarnarekha system / ସୁବର୍ଣ୍ଣରେଖା ପ୍ରଣାଳୀ"
      ],
      "a": 0,
      "e": "Hirakud Dam is built across the Mahanadi and is operated for flood moderation in the Mahanadi system and delta. / ହୀରାକୁଦ ବନ୍ଧ ମହାନଦୀ ଉପରେ ନିର୍ମିତ ଏବଂ ମହାନଦୀ ପ୍ରଣାଳୀ ଓ ଡେଲ୍ଟାରେ ବନ୍ୟା ନିୟନ୍ତ୍ରଣ ପାଇଁ ପରିଚାଳିତ।"
    },
    {
      "q": "Which river enters Odisha after flowing through West Bengal? | पश्चिम बंगाल से होकर बहने के बाद कौन-सी नदी ओडिशा में प्रवेश करती है?",
      "o": [
        "Mahanadi / महानदी",
        "Subarnarekha / सुवर्णरेखा",
        "Rushikulya / ऋषिकुल्या",
        "Baitarani / बैतरणी"
      ],
      "a": 1,
      "e": "The Subarnarekha flows through Jharkhand and West Bengal before entering Odisha near the northern coast. / सुवर्णरेखा झारखंड और पश्चिम बंगाल से होकर उत्तरी तट के पास ओडिशा में प्रवेश करती है।"
    },
    {
      "q": "Which instrument is used to measure relative humidity in the air? | हवा में सापेक्ष आर्द्रता मापने के लिए किस यंत्र का उपयोग किया जाता है?",
      "o": [
        "Barometer / बैरोमीटर",
        "Hygrometer / हाइग्रोमीटर",
        "Anemometer / एनीमोमीटर",
        "Thermometer / थर्मामीटर"
      ],
      "a": 1,
      "e": "A hygrometer measures the amount of water vapour in the air, commonly expressed as relative humidity. / हाइग्रोमीटर हवा में जलवाष्प की मात्रा मापता है, जिसे सामान्यतः सापेक्ष आर्द्रता के रूप में व्यक्त किया जाता है।"
    },
    {
      "q": "Which constitutional body conducts elections to Parliament and State Legislatures? | संसद और राज्य विधानसभाओं के चुनाव कौन-सा संवैधानिक निकाय कराता है?",
      "o": [
        "UPSC",
        "Election Commission of India / भारत निर्वाचन आयोग",
        "Finance Commission / वित्त आयोग",
        "CAG"
      ],
      "a": 1,
      "e": "The Election Commission of India conducts elections under Article 324. / भारत निर्वाचन आयोग अनुच्छेद 324 के तहत चुनाव कराता है।"
    },
    {
      "q": "Which Odisha festival is widely associated with the chariots of Lord Jagannath? | भगवान जगन्नाथ के रथों से जुड़ा ओडिशा का प्रसिद्ध त्योहार कौन-सा है?",
      "o": [
        "Raja Parba / रज पर्व",
        "Rath Yatra / रथ यात्रा",
        "Nuakhai / नुआखाई",
        "Bali Jatra / बाली यात्रा"
      ],
      "a": 1,
      "e": "The annual Rath Yatra is held in Puri. / वार्षिक रथ यात्रा पुरी में आयोजित होती है।"
    },
    {
      "q": "The headquarters of the East Coast Railway is at: | ईस्ट कोस्ट रेलवे का मुख्यालय कहाँ है?",
      "o": [
        "Cuttack / कटक",
        "Bhubaneswar / भुवनेश्वर",
        "Sambalpur / संबलपुर",
        "Visakhapatnam / विशाखापत्तनम"
      ],
      "a": 1,
      "e": "East Coast Railway is headquartered in Bhubaneswar. / ईस्ट कोस्ट रेलवे का मुख्यालय भुवनेश्वर में है।"
    },
    {
      "q": "Who is popularly known as Utkal Gourab? | उत्कल गौरव के नाम से कौन प्रसिद्ध हैं?",
      "o": [
        "Gopabandhu Das / गोपबंधु दास",
        "Madhusudan Das / मधुसूदन दास",
        "Fakir Mohan Senapati / फकीर मोहन सेनापति",
        "Gangadhar Meher / गंगाधर मेहर"
      ],
      "a": 1,
      "e": "Madhusudan Das is popularly known as Utkal Gourab. / मधुसूदन दास उत्कल गौरव के नाम से प्रसिद्ध हैं।"
    },
    {
      "q": "The Paika Rebellion of 1817 took place in which present-day state? | 1817 का पाइका विद्रोह आज के किस राज्य में हुआ था?",
      "o": [
        "Bihar / बिहार",
        "Odisha / ओडिशा",
        "West Bengal / पश्चिम बंगाल",
        "Madhya Pradesh / मध्य प्रदेश"
      ],
      "a": 1,
      "e": "The Paika Rebellion began in the Khurda region of present-day Odisha in 1817. / पाइका विद्रोह 1817 में वर्तमान ओडिशा के खुर्दा क्षेत्र में शुरू हुआ था।"
    },
    {
      "q": "Which Odisha site is associated with the Kalinga War and a Shanti Stupa? | कलिंग युद्ध और शांति स्तूप से ओडिशा का कौन-सा स्थल जुड़ा है?",
      "o": [
        "Dhauli / धौली",
        "Konark / कोणार्क",
        "Chilika / चिलिका",
        "Hirakud / हीराकुंड"
      ],
      "a": 0,
      "e": "Dhauli is associated with the Kalinga War and has a Shanti Stupa. / धौली कलिंग युद्ध से जुड़ा है और यहाँ शांति स्तूप है।"
    },
    {
      "q": "Bhitarkanika National Park is especially known for which ecosystem? | भीतरकनिका राष्ट्रीय उद्यान किस पारिस्थितिकी तंत्र के लिए प्रसिद्ध है?",
      "o": [
        "Mangrove forests / मैंग्रोव वन",
        "Alpine meadows / अल्पाइन घासभूमि",
        "Cold desert / शीत मरुस्थल",
        "Coral atolls / प्रवाल द्वीप"
      ],
      "a": 0,
      "e": "Bhitarkanika is known for extensive mangrove forests and estuarine wildlife. / भीतरकनिका विस्तृत मैंग्रोव वनों और मुहाना-आधारित वन्यजीवों के लिए प्रसिद्ध है।"
    },
    {
      "q": "Satkosia Gorge is formed by which river? | सतकोसिया गॉर्ज किस नदी से बना है?",
      "o": [
        "Mahanadi / महानदी",
        "Brahmani / ब्राह्मणी",
        "Baitarani / बैतरणी",
        "Subarnarekha / सुवर्णरेखा"
      ],
      "a": 0,
      "e": "The Mahanadi River flows through the Satkosia Gorge in Odisha. / महानदी नदी ओडिशा में सतकोसिया गॉर्ज से होकर बहती है।"
    },
    {
      "q": "Which city is the location of Nandankanan Zoological Park? | नंदनकानन प्राणी उद्यान किस शहर के निकट है?",
      "o": [
        "Bhubaneswar / भुवनेश्वर",
        "Sambalpur / संबलपुर",
        "Balasore / बालासोर",
        "Berhampur / ब्रह्मपुर"
      ],
      "a": 0,
      "e": "Nandankanan Zoological Park is located near Bhubaneswar. / नंदनकानन प्राणी उद्यान भुवनेश्वर के निकट है।"
    },
    {
      "q": "Odia received Classical Language status in which year? | ओड़िया को शास्त्रीय भाषा का दर्जा किस वर्ष मिला?",
      "o": [
        "2004",
        "2008",
        "2014",
        "2020"
      ],
      "a": 2,
      "e": "Odia received Classical Language status in 2014. / ओड़िया को 2014 में शास्त्रीय भाषा का दर्जा मिला।"
    },
    {
      "q": "Who composed Odisha's state anthem, 'Bande Utkala Janani'? | ଓଡ଼ିଶାର ରାଜ୍ୟ ସଙ୍ଗୀତ 'ବନ୍ଦେ ଉତ୍କଳ ଜନନୀ' କିଏ ରଚନା କରିଥିଲେ?",
      "o": [
        "Fakir Mohan Senapati / ଫକୀର ମୋହନ ସେନାପତି",
        "Kantakabi Laxmikanta Mohapatra / କାନ୍ତକବି ଲକ୍ଷ୍ମୀକାନ୍ତ ମହାପାତ୍ର",
        "Gangadhar Meher / ଗଙ୍ଗାଧର ମେହେର",
        "Radhanath Ray / ରାଧାନାଥ ରାୟ"
      ],
      "a": 1,
      "e": "The Government of Odisha identifies 'Bande Utkala Janani' as composed by Kantakabi Laxmikanta Mohapatra. / ଓଡ଼ିଶା ସରକାରଙ୍କ ତଥ୍ୟ ଅନୁସାରେ 'ବନ୍ଦେ ଉତ୍କଳ ଜନନୀ' କାନ୍ତକବି ଲକ୍ଷ୍ମୀକାନ୍ତ ମହାପାତ୍ରଙ୍କ ରଚନା।"
    },
    {
      "q": "Who supervises and conducts elections to Panchayats under Article 243K of the Constitution? | ସମ୍ବିଧାନର ଅନୁଚ୍ଛେଦ 243K ଅନୁସାରେ ପଞ୍ଚାୟତ ନିର୍ବାଚନ କିଏ ପରିଚାଳନା କରେ?",
      "o": [
        "Election Commission of India / ଭାରତ ନିର୍ବାଚନ ଆୟୋଗ",
        "State Election Commission / ରାଜ୍ୟ ନିର୍ବାଚନ ଆୟୋଗ",
        "Union Public Service Commission / ସଂଘ ଲୋକ ସେବା ଆୟୋଗ",
        "Finance Commission / ଅର୍ଥ ଆୟୋଗ"
      ],
      "a": 1,
      "e": "Article 243K vests the superintendence, direction and control of Panchayat elections in the State Election Commission. / ଅନୁଚ୍ଛେଦ 243K ପଞ୍ଚାୟତ ନିର୍ବାଚନର ଅଧୀକ୍ଷଣ, ନିର୍ଦ୍ଦେଶନା ଓ ନିୟନ୍ତ୍ରଣ ରାଜ୍ୟ ନିର୍ବାଚନ ଆୟୋଗକୁ ଦେଇଛି।"
    },
    {
      "q": "The writ of Habeas Corpus primarily protects which right? | बंदी प्रत्यक्षीकरण रिट मुख्यतः किस अधिकार की रक्षा करती है?",
      "o": [
        "Personal liberty / व्यक्तिगत स्वतंत्रता",
        "Property tax / संपत्ति कर",
        "Trade licence / व्यापार लाइसेंस",
        "Voting age / मतदान आयु"
      ],
      "a": 0,
      "e": "Habeas Corpus allows a court to examine the legality of a person's detention. / बंदी प्रत्यक्षीकरण अदालत को किसी व्यक्ति की हिरासत की वैधता जाँचने का अवसर देता है।"
    },
    {
      "q": "Which Part of the Constitution contains the Directive Principles of State Policy? | संविधान के किस भाग में राज्य के नीति-निदेशक तत्व हैं?",
      "o": [
        "Part III",
        "Part IV",
        "Part IVA",
        "Part V"
      ],
      "a": 1,
      "e": "The Directive Principles are contained in Part IV, Articles 36 to 51. / नीति-निदेशक तत्व भाग IV के अनुच्छेद 36 से 51 में हैं।"
    },
    {
      "q": "Which gas is released as a by-product during photosynthesis? | प्रकाश संश्लेषण के दौरान उप-उत्पाद के रूप में कौन-सी गैस निकलती है?",
      "o": [
        "Oxygen / ऑक्सीजन",
        "Nitrogen / नाइट्रोजन",
        "Methane / मीथेन",
        "Hydrogen / हाइड्रोजन"
      ],
      "a": 0,
      "e": "Oxygen is released when water molecules are split during photosynthesis. / प्रकाश संश्लेषण में जल अणुओं के विघटन से ऑक्सीजन निकलती है।"
    },
    {
      "q": "GDP measures the value of which output? | GDP किस उत्पादन के मूल्य को मापता है?",
      "o": [
        "Final goods and services produced within a country / देश के भीतर उत्पादित अंतिम वस्तुएँ और सेवाएँ",
        "Only exports / केवल निर्यात",
        "Only government salaries / केवल सरकारी वेतन",
        "Only agricultural output / केवल कृषि उत्पादन"
      ],
      "a": 0,
      "e": "GDP measures the market value of final goods and services produced within a country's borders during a period. / GDP किसी अवधि में देश की सीमाओं के भीतर उत्पादित अंतिम वस्तुओं और सेवाओं का बाजार मूल्य मापता है।"
    },
    {
      "q": "Which organisation held its first inaugural meeting at Cuttack in December 1903 to promote the unification of Odia-speaking areas? | ଓଡ଼ିଆ-ଭାଷୀ ଅଞ୍ଚଳଗୁଡ଼ିକର ଏକତ୍ରୀକରଣ ପାଇଁ ଡିସେମ୍ବର 1903 ରେ କଟକରେ ପ୍ରଥମ ଅଧିବେଶନ କେଉଁ ସଂଗଠନ କରିଥିଲା?",
      "o": [
        "Utkal Sammilani / ଉତ୍କଳ ସମ୍ମିଳନୀ",
        "Brahmo Samaj / ବ୍ରାହ୍ମ ସମାଜ",
        "Arya Samaj / ଆର୍ଯ୍ୟ ସମାଜ",
        "Servants of India Society / ସର୍ଭାଣ୍ଟସ୍ ଅଫ୍ ଇଣ୍ଡିଆ ସୋସାଇଟି"
      ],
      "a": 0,
      "e": "The first inaugural meeting of Utkal Sammilani was held at Cuttack on 30 December 1903 and advanced the unification of Odia-speaking areas. / ଉତ୍କଳ ସମ୍ମିଳନୀର ପ୍ରଥମ ଅଧିବେଶନ 30 ଡିସେମ୍ବର 1903 ରେ କଟକରେ ହୋଇଥିଲା ଏବଂ ଏହା ଓଡ଼ିଆ-ଭାଷୀ ଅଞ୍ଚଳଗୁଡ଼ିକର ଏକତ୍ରୀକରଣକୁ ଆଗେଇ ନେଇଥିଲା।"
    }
  ],
  "osscCglQuestions": [
    {
      "q": "A sum of ₹8,000 at 5% simple interest for 3 years earns: | ₹8,000 पर 5% साधारण ब्याज से 3 वर्षों का ब्याज?",
      "o": [
        "₹1,000",
        "₹1,200",
        "₹1,400",
        "₹1,600"
      ],
      "a": 1,
      "e": "Simple interest = P × R × T / 100 = 8,000 × 5 × 3 / 100 = ₹1,200. / साधारण ब्याज = 8,000 × 5 × 3 / 100 = ₹1,200।"
    },
    {
      "q": "15 workers finish a job in 12 days. 20 workers take: | 15 मजदूर काम 12 दिन में करते हैं। 20 मजदूर कितने दिन लेंगे?",
      "o": [
        "8",
        "9",
        "10",
        "16"
      ],
      "a": 1,
      "e": "For the same work, workers × days is constant: 15 × 12 = 20 × days, so days = 9. / समान काम के लिए मजदूर × दिन स्थिर रहता है: 15 × 12 = 20 × दिन, इसलिए 9 दिन।"
    },
    {
      "q": "Find next: 3, 8, 18, 38, __ | अगली संख्या: 3, 8, 18, 38, __",
      "o": [
        "68",
        "76",
        "78",
        "80"
      ],
      "a": 2,
      "e": "Each term is multiplied by 2 and then 2 is added: 3, 8, 18, 38, 78. / हर पद को 2 से गुणा करके 2 जोड़ते हैं; अगली संख्या 78 है।"
    },
    {
      "q": "Choose the synonym of 'Diligent'. | 'Diligent' का समानार्थी चुनें।",
      "o": [
        "Hardworking / मेहनती",
        "Careless / लापरवाह",
        "Lazy / आलसी",
        "Uncertain / अनिश्चित"
      ],
      "a": 0,
      "e": "Diligent means careful and hardworking. / Diligent का अर्थ मेहनती और लगनशील होता है।"
    },
    {
      "q": "Choose the correctly spelt word. | सही वर्तनी चुनें।",
      "o": [
        "Accomodation",
        "Accommodation",
        "Acommodation",
        "Accommadation"
      ],
      "a": 1,
      "e": "The correct spelling is “Accommodation”, with double c and double m. / सही वर्तनी “Accommodation” है, जिसमें c और m दोनों दो-दो बार आते हैं।"
    },
    {
      "q": "Article for equality before law? | कानून के समक्ष समानता का अनुच्छेद?",
      "o": [
        "14",
        "19",
        "21",
        "32"
      ],
      "a": 0,
      "e": "Article 14 guarantees equality before the law and equal protection of the laws. / अनुच्छेद 14 कानून के समक्ष समानता और कानूनों के समान संरक्षण की गारंटी देता है।"
    },
    {
      "q": "A 180 m train crosses a pole in 9 seconds. Speed? | 180 मीटर ट्रेन खंभे को 9 सेकंड में पार करती है। गति?",
      "o": [
        "60 km/h",
        "72 km/h",
        "80 km/h",
        "90 km/h"
      ],
      "a": 1,
      "e": "Speed = distance ÷ time = 180 ÷ 9 = 20 m/s; 20 × 3.6 = 72 km/h. / गति = 180 ÷ 9 = 20 मीटर/सेकंड = 72 किमी/घंटा।"
    },
    {
      "q": "Average of 8 numbers is 16. Their sum? | 8 संख्याओं का औसत 16 है। योग?",
      "o": [
        "96",
        "112",
        "128",
        "144"
      ],
      "a": 2,
      "e": "Sum = average × number of values = 16 × 8 = 128. / योग = औसत × संख्याओं की संख्या = 16 × 8 = 128।"
    },
    {
      "q": "₹640 cost price and 15% profit. Selling price? | ₹640 क्रय मूल्य और 15% लाभ। विक्रय मूल्य?",
      "o": [
        "₹704",
        "₹720",
        "₹736",
        "₹750"
      ],
      "a": 2,
      "e": "Selling price = 640 × 1.15 = ₹736. / विक्रय मूल्य = 640 × 1.15 = ₹736।"
    },
    {
      "q": "Antonym of 'Expand'. | 'Expand' का विलोम?",
      "o": [
        "Extend / फैलाना",
        "Contract / सिकुड़ना",
        "Enlarge / बड़ा करना",
        "Increase / बढ़ाना"
      ],
      "a": 1,
      "e": "Contract means to become smaller, the opposite of expand. / Contract का अर्थ सिकुड़ना है, जो Expand का विलोम है।"
    },
    {
      "q": "A person walks 5 km north then 3 km east. Direction from start? | 5 किमी उत्तर और 3 किमी पूर्व जाने पर दिशा?",
      "o": [
        "North-East / उत्तर-पूर्व",
        "North-West / उत्तर-पश्चिम",
        "South-East / दक्षिण-पूर्व",
        "South-West / दक्षिण-पश्चिम"
      ],
      "a": 0,
      "e": "The person is north and east of the starting point, so the direction is north-east. / व्यक्ति शुरुआती स्थान से उत्तर और पूर्व में है, इसलिए दिशा उत्तर-पूर्व है।"
    },
    {
      "q": "Which vitamin deficiency causes scurvy? | स्कर्वी किस विटामिन की कमी से होता है?",
      "o": [
        "A",
        "B1",
        "C",
        "D"
      ],
      "a": 2,
      "e": "Scurvy is caused by vitamin C deficiency. / स्कर्वी विटामिन C की कमी से होता है।"
    },
    {
      "q": "40% of a number is 160. Number? | किसी संख्या का 40% = 160। संख्या?",
      "o": [
        "300",
        "350",
        "400",
        "450"
      ],
      "a": 2,
      "e": "Number = 160 ÷ 0.40 = 400. / संख्या = 160 ÷ 0.40 = 400।"
    },
    {
      "q": "Which body recommends tax sharing between Centre and States? | केंद्र-राज्य कर वितरण की सिफारिश कौन करता है?",
      "o": [
        "Finance Commission / वित्त आयोग",
        "Election Commission / निर्वाचन आयोग",
        "NITI Aayog / नीति आयोग",
        "UPSC"
      ],
      "a": 0,
      "e": "The Finance Commission recommends how certain tax revenues should be shared between the Union and States. / वित्त आयोग केंद्र और राज्यों के बीच कुछ कर राजस्व के बँटवारे की सिफारिश करता है।"
    },
    {
      "q": "The 42nd Amendment is often called: | 42वें संशोधन को अक्सर क्या कहा जाता है?",
      "o": [
        "Mini Constitution / लघु संविधान",
        "Panchayat Amendment / पंचायत संशोधन",
        "Banking Amendment / बैंकिंग संशोधन",
        "Federal Amendment / संघीय संशोधन"
      ],
      "a": 0,
      "e": "The 42nd Constitutional Amendment Act, 1976 is popularly called the Mini Constitution because of its wide-ranging changes. / 1976 के 42वें संविधान संशोधन को व्यापक बदलावों के कारण लघु संविधान कहा जाता है।"
    },
    {
      "q": "A person travels 120 km in 2 hours. Average speed? | 2 घंटे में 120 किमी। औसत गति?",
      "o": [
        "40 km/h",
        "50 km/h",
        "60 km/h",
        "70 km/h"
      ],
      "a": 2,
      "e": "Average speed = total distance ÷ total time = 120 ÷ 2 = 60 km/h. / औसत गति = 120 ÷ 2 = 60 किमी/घंटा।"
    },
    {
      "q": "The headquarters of RBI is in: | RBI का मुख्यालय कहाँ है?",
      "o": [
        "Mumbai / मुंबई",
        "Delhi / दिल्ली",
        "Kolkata / कोलकाता",
        "Chennai / चेन्नई"
      ],
      "a": 0,
      "e": "The Reserve Bank of India's central office and headquarters are in Mumbai. / भारतीय रिज़र्व बैंक का केंद्रीय कार्यालय और मुख्यालय मुंबई में है।"
    },
    {
      "q": "Which is the largest planet in the Solar System? | सौरमंडल का सबसे बड़ा ग्रह कौन-सा है?",
      "o": [
        "Earth / पृथ्वी",
        "Jupiter / बृहस्पति",
        "Mars / मंगल",
        "Venus / शुक्र"
      ],
      "a": 1,
      "e": "Jupiter is the largest planet in the Solar System by both diameter and mass. / बृहस्पति व्यास और द्रव्यमान दोनों के आधार पर सौरमंडल का सबसे बड़ा ग्रह है।"
    },
    {
      "q": "If a:b=3:5 and a+b=64, find a. | यदि a:b=3:5 और योग 64 है, तो a?",
      "o": [
        "18",
        "21",
        "24",
        "40"
      ],
      "a": 2,
      "e": "Total ratio parts = 3 + 5 = 8; each part is 64 ÷ 8 = 8, so a = 3 × 8 = 24. / कुल अनुपात 8 भाग है; एक भाग 8, इसलिए a = 3 × 8 = 24।"
    },
    {
      "q": "A shop gives 10% discount on ₹1,500 and then charges 5% tax on discounted price. Final price? | ₹1,500 पर 10% छूट और छूट के बाद 5% कर लगे तो अंतिम मूल्य?",
      "o": [
        "₹1,350",
        "₹1,417.50",
        "₹1,425",
        "₹1,450"
      ],
      "a": 1,
      "e": "Discounted price ₹1,350; adding 5% tax gives ₹1,417.50. / छूट के बाद ₹1,350; 5% कर जोड़कर ₹1,417.50।"
    },
    {
      "q": "Choose the antonym of 'Transparent'. | 'Transparent' का विलोम चुनें।",
      "o": [
        "Clear",
        "Opaque",
        "Visible",
        "Bright"
      ],
      "a": 1,
      "e": "Opaque means not transparent. / Opaque का अर्थ अपारदर्शी है।"
    },
    {
      "q": "If the average of 5 numbers is 24, their sum is: | 5 संख्याओं का औसत 24 है, उनका योग?",
      "o": [
        "100",
        "110",
        "120",
        "125"
      ],
      "a": 2,
      "e": "Sum = average × count = 24 × 5 = 120. / योग = 24 × 5 = 120।"
    },
    {
      "q": "Which Schedule of the Constitution lists the Scheduled Languages? | भारतीय संविधान की किस अनुसूची में अनुसूचित भाषाएँ सूचीबद्ध हैं?",
      "o": [
        "Fifth",
        "Seventh",
        "Eighth",
        "Tenth"
      ],
      "a": 2,
      "e": "The Eighth Schedule lists the Scheduled Languages recognised by the Constitution. / संविधान की आठवीं अनुसूची में अनुसूचित भाषाएँ सूचीबद्ध हैं।"
    },
    {
      "q": "A number is divided in the ratio 2:3 and the total is 75. The smaller part is: | 75 को 2:3 के अनुपात में बाँटने पर छोटा भाग?",
      "o": [
        "25",
        "30",
        "35",
        "45"
      ],
      "a": 1,
      "e": "The ratio has 2 + 3 = 5 equal parts. Each part is 75 ÷ 5 = 15, so the smaller part is 2 × 15 = 30. | अनुपात के कुल 2 + 3 = 5 भाग हैं। एक भाग 75 ÷ 5 = 15 है, इसलिए छोटा भाग 2 × 15 = 30 होगा।"
    },
    {
      "q": "Find the median of 3, 7, 9, 11, 15. | 3, 7, 9, 11, 15 की माध्यिका ज्ञात करें।",
      "o": [
        "7",
        "8",
        "9",
        "11"
      ],
      "a": 2,
      "e": "The numbers are already in ascending order. The middle (third) value is 9, so the median is 9. | संख्याएँ पहले से बढ़ते क्रम में हैं। बीच का तीसरा मान 9 है, इसलिए माध्यिका 9 है।"
    },
    {
      "q": "Which Article deals with the procedure for amendment of the Constitution? | संविधान संशोधन की प्रक्रिया किस अनुच्छेद में है?",
      "o": [
        "32",
        "110",
        "368",
        "356"
      ],
      "a": 2,
      "e": "Article 368 of the Indian Constitution lays down Parliament’s power and the procedure to amend the Constitution. | भारतीय संविधान का अनुच्छेद 368 संसद की संशोधन शक्ति और संविधान संशोधन की प्रक्रिया बताता है।"
    },
    {
      "q": "Choose the word closest in meaning to 'Abundant'. | 'Abundant' के सबसे निकट अर्थ वाला शब्द चुनें।",
      "o": [
        "Scarce / दुर्लभ",
        "Plentiful / प्रचुर",
        "Brief / संक्षिप्त",
        "Fragile / नाज़ुक"
      ],
      "a": 1,
      "e": "Abundant means available in a large quantity. “Plentiful” has the same meaning. | Abundant का अर्थ बहुत अधिक मात्रा में उपलब्ध होना है। Plentiful का अर्थ भी प्रचुर होता है।"
    },
    {
      "q": "If 12% of x is 54, then x equals: | यदि x का 12% = 54 है, तो x कितना है?",
      "o": [
        "400",
        "425",
        "450",
        "475"
      ],
      "a": 2,
      "e": "12% of x = 54. Therefore x = 54 ÷ 0.12 = 450. | x का 12% = 54 है। इसलिए x = 54 ÷ 0.12 = 450 होगा।"
    },
    {
      "q": "Hirakud Dam is built across which river? | हीराकुंड बाँध किस नदी पर बना है?",
      "o": [
        "Brahmani",
        "Mahanadi",
        "Baitarani",
        "Rushikulya"
      ],
      "a": 1,
      "e": "Hirakud Dam is built across the Mahanadi near Sambalpur. / हीराकुंड बाँध संबलपुर के पास महानदी पर बना है।"
    },
    {
      "q": "Choose the closest meaning of 'Candid'. | 'Candid' का निकटतम अर्थ चुनें।",
      "o": [
        "Frank / स्पष्टवादी",
        "Secretive / गोपनीय",
        "Careless / लापरवाह",
        "Hesitant / हिचकिचाने वाला"
      ],
      "a": 0,
      "e": "Candid means truthful, direct and frank in speech or expression. / Candid का अर्थ बोलने या अभिव्यक्ति में सच्चा, स्पष्ट और निष्कपट होना है।"
    },
    {
      "q": "If 20% of a number is 84, the number is: | किसी संख्या का 20% = 84 है। संख्या?",
      "o": [
        "360",
        "400",
        "420",
        "440"
      ],
      "a": 2,
      "e": "Number = 84 ÷ 0.20 = 420. / संख्या = 84 ÷ 0.20 = 420।"
    },
    {
      "q": "Which Article provides for the Comptroller and Auditor General of India? | भारत के नियंत्रक एवं महालेखा परीक्षक का प्रावधान किस अनुच्छेद में है?",
      "o": [
        "Article 148",
        "Article 280",
        "Article 324",
        "Article 356"
      ],
      "a": 0,
      "e": "Article 148 provides for the CAG of India. / अनुच्छेद 148 भारत के CAG का प्रावधान करता है।"
    },
    {
      "q": "Which Odisha city is known as the Silver City? | ओडिशा का कौन-सा शहर सिल्वर सिटी के नाम से जाना जाता है?",
      "o": [
        "Cuttack / कटक",
        "Puri / पुरी",
        "Sambalpur / संबलपुर",
        "Rourkela / राउरकेला"
      ],
      "a": 0,
      "e": "Cuttack is known as the Silver City because of its traditional silver filigree (Tarakasi) craft. / चाँदी की फिलिग्री (तारकशी) कला के कारण कटक को सिल्वर सिटी कहा जाता है।"
    },
    {
      "q": "A person spends 3/5 of income and saves ₹12,000. Monthly income is: | आय का 3/5 खर्च करने के बाद ₹12,000 बचते हैं। मासिक आय?",
      "o": [
        "₹20,000",
        "₹24,000",
        "₹30,000",
        "₹36,000"
      ],
      "a": 2,
      "e": "Savings are 2/5 of income; income = 12,000 × 5/2 = ₹30,000. / बचत आय का 2/5 है; आय ₹30,000 है।"
    },
    {
      "q": "Which body is the unicameral legislature of Odisha? | ओडिशा का एकसदनीय विधानमंडल कौन-सा है?",
      "o": [
        "Rajya Sabha / राज्यसभा",
        "Lok Sabha / लोकसभा",
        "Odisha Legislative Assembly / ओडिशा विधान सभा",
        "Legislative Council / विधान परिषद"
      ],
      "a": 2,
      "e": "Odisha has a unicameral legislature, meaning it has one legislative house: the Odisha Legislative Assembly. / ओडिशा का विधानमंडल एकसदनीय है, अर्थात इसमें एक ही सदन है: ओडिशा विधान सभा।"
    },
    {
      "q": "A shopkeeper marks an item 25% above cost and gives a 10% discount. Profit percentage is: | दुकानदार लागत से 25% अधिक अंकित मूल्य पर 10% छूट देता है। लाभ प्रतिशत है:",
      "o": [
        "10%",
        "12.5%",
        "15%",
        "17.5%"
      ],
      "a": 1,
      "e": "Let cost be 100. Marked price is 125; after 10% discount selling price is 112.5, so profit is 12.5%. / लागत 100 मानें। अंकित मूल्य 125 और छूट के बाद विक्रय मूल्य 112.5 है; लाभ 12.5% है।"
    },
    {
      "q": "The average of the first five positive even numbers is: | पहली पाँच धनात्मक सम संख्याओं का औसत है:",
      "o": [
        "5",
        "6",
        "7",
        "8"
      ],
      "a": 1,
      "e": "The numbers are 2, 4, 6, 8 and 10. Average = 30 ÷ 5 = 6. / संख्याएँ 2, 4, 6, 8 और 10 हैं। औसत 30 ÷ 5 = 6 है।"
    },
    {
      "q": "If 3/5 of a number is 72, the number is: | किसी संख्या का 3/5 भाग 72 है। संख्या क्या है?",
      "o": [
        "100",
        "110",
        "120",
        "130"
      ],
      "a": 2,
      "e": "Number = 72 × 5 ÷ 3 = 120. / संख्या = 72 × 5 ÷ 3 = 120।"
    },
    {
      "q": "Find the LCM of 12, 18 and 30. | 12, 18 और 30 का लघुत्तम समापवर्त्य ज्ञात करें।",
      "o": [
        "90",
        "120",
        "180",
        "360"
      ],
      "a": 2,
      "e": "12 = 2²×3, 18 = 2×3² and 30 = 2×3×5. LCM = 2²×3²×5 = 180. / अभाज्य गुणनखंडों की उच्चतम घातों का गुणनफल 2²×3²×5 = 180 है।"
    },
    {
      "q": "Directive Principles of State Policy are contained in which Part of the Indian Constitution? | भारतीय संविधान के किस भाग में राज्य के नीति-निर्देशक तत्व दिए गए हैं?",
      "o": [
        "Part III / भाग III",
        "Part IV / भाग IV",
        "Part IVA / भाग IVA",
        "Part V / भाग V"
      ],
      "a": 1,
      "e": "The Directive Principles of State Policy are contained in Part IV of the Constitution, beginning with Article 36. / राज्य के नीति-निर्देशक तत्व संविधान के भाग IV में हैं, जिसकी शुरुआत अनुच्छेद 36 से होती है।"
    },
    {
      "q": "If selling price is ₹960 after a 20% loss, cost price is: | 20% हानि के बाद विक्रय मूल्य ₹960 है। क्रय मूल्य क्या है?",
      "o": [
        "₹1,100",
        "₹1,150",
        "₹1,200",
        "₹1,250"
      ],
      "a": 2,
      "e": "Selling price is 80% of cost price. Cost price = 960 ÷ 0.8 = ₹1,200. / विक्रय मूल्य क्रय मूल्य का 80% है। क्रय मूल्य = ₹1,200।"
    },
    {
      "q": "Choose the closest meaning of 'Meticulous'. | 'Meticulous' का निकटतम अर्थ चुनें।",
      "o": [
        "Careless / लापरवाह",
        "Thorough / सावधानीपूर्वक",
        "Hasty / जल्दबाज़",
        "Uncertain / अनिश्चित"
      ],
      "a": 1,
      "e": "Meticulous means showing great attention to detail; thorough is the closest option. / Meticulous का अर्थ विवरणों पर बहुत ध्यान देने वाला है; Thorough निकटतम अर्थ है।"
    },
    {
      "q": "Bhitarkanika National Park is located in which Odisha district? | भीतरकनिका राष्ट्रीय उद्यान ओडिशा के किस जिले में स्थित है?",
      "o": [
        "Kendrapara / केंद्रापड़ा",
        "Kendujhar / क्योंझर",
        "Mayurbhanj / मयूरभंज",
        "Koraput / कोरापुट"
      ],
      "a": 0,
      "e": "Bhitarkanika National Park is located in Kendrapara district of Odisha. / भीतरकनिका राष्ट्रीय उद्यान ओडिशा के केंद्रापड़ा जिले में स्थित है।"
    },
    {
      "q": "Select the grammatically correct sentence. | व्याकरण की दृष्टि से सही वाक्य चुनें।",
      "o": [
        "Neither of the answers are correct.",
        "Neither of the answers is correct.",
        "Neither answers is correct.",
        "Neither of answer are correct."
      ],
      "a": 1,
      "e": "In formal standard English, neither is treated as singular and takes 'is'. / मानक औपचारिक अंग्रेज़ी में Neither को एकवचन माना जाता है, इसलिए इसके साथ 'is' आता है।"
    },
    {
      "q": "A is the brother of B. B is the mother of C. How is A related to C? | A, B का भाई है। B, C की माँ है। A का C से क्या संबंध है?",
      "o": [
        "Father / पिता",
        "Maternal uncle / मामा",
        "Brother / भाई",
        "Grandfather / दादा"
      ],
      "a": 1,
      "e": "A is the brother of C's mother, so A is C's maternal uncle. / A, C की माँ का भाई है, इसलिए वह C का मामा है।"
    },
    {
      "q": "If EAST is coded as FBTU by shifting each letter one place forward, WEST is coded as: | प्रत्येक अक्षर को एक स्थान आगे करके EAST को FBTU लिखा जाता है, तो WEST कैसे लिखा जाएगा?",
      "o": [
        "XFTU",
        "XFTV",
        "VDRS",
        "XESU"
      ],
      "a": 0,
      "e": "W→X, E→F, S→T and T→U, so WEST becomes XFTU. / W→X, E→F, S→T और T→U; इसलिए WEST का कोड XFTU है।"
    },
    {
      "q": "Which Schedule deals with allocation of seats in the Council of States? | राज्यसभा में सीटों के आवंटन से कौन-सी अनुसूची संबंधित है?",
      "o": [
        "Second Schedule",
        "Fourth Schedule",
        "Sixth Schedule",
        "Ninth Schedule"
      ],
      "a": 1,
      "e": "The Fourth Schedule deals with allocation of seats in the Council of States (Rajya Sabha). / चौथी अनुसूची राज्यसभा में सीटों के आवंटन से संबंधित है।"
    },
    {
      "q": "The headquarters of the International Monetary Fund is in: | अंतरराष्ट्रीय मुद्रा कोष का मुख्यालय कहाँ है?",
      "o": [
        "Geneva",
        "New York",
        "Washington, D.C.",
        "Paris"
      ],
      "a": 2,
      "e": "The International Monetary Fund is headquartered in Washington, D.C., United States. / अंतरराष्ट्रीय मुद्रा कोष का मुख्यालय वॉशिंगटन, डी.सी., अमेरिका में है।"
    },
    {
      "q": "Which instrument measures atmospheric pressure? | वायुमंडलीय दाब मापने का यंत्र कौन-सा है?",
      "o": [
        "Hygrometer",
        "Barometer",
        "Ammeter",
        "Calorimeter"
      ],
      "a": 1,
      "e": "A barometer measures atmospheric pressure. / बैरोमीटर वायुमंडलीय दाब मापता है।"
    },
    {
      "q": "Which blood group is commonly called the universal red-cell donor type? | लाल रक्त कोशिकाओं के लिए किस रक्त समूह को सामान्यतः सार्वभौमिक दाता कहा जाता है?",
      "o": [
        "AB positive",
        "O negative",
        "A positive",
        "B negative"
      ],
      "a": 1,
      "e": "O negative red cells lack A, B and Rh(D) antigens and are commonly used as the universal red-cell donor type in emergencies; compatibility testing remains essential. / O नेगेटिव लाल रक्त कोशिकाओं में A, B और Rh(D) एंटीजन नहीं होते; आपात स्थिति में इन्हें सार्वभौमिक दाता माना जाता है, फिर भी अनुकूलता जाँच आवश्यक है।"
    }
  ],
  "odishaPoliceQuestions": [
    {
      "q": "What is India's integrated emergency helpline number? | भारत का एकीकृत आपातकालीन हेल्पलाइन नंबर?",
      "o": [
        "100",
        "101",
        "108",
        "112"
      ],
      "a": 3,
      "e": "India's Emergency Response Support System (ERSS) uses 112 as the single nationwide emergency number for police, fire, health and other emergency assistance. / भारत की आपातकालीन प्रतिक्रिया सहायता प्रणाली (ERSS) में पुलिस, अग्निशमन, स्वास्थ्य और अन्य आपातकालीन सहायता के लिए 112 एकल राष्ट्रीय नंबर है।"
    },
    {
      "q": "The basic duty of police is to: | पुलिस का मूल कर्तव्य है:",
      "o": [
        "Maintain law and order / कानून-व्यवस्था बनाए रखना",
        "Collect income tax / आयकर वसूलना",
        "Issue currency / मुद्रा जारी करना",
        "Conduct school exams / स्कूल परीक्षा कराना"
      ],
      "a": 0,
      "e": "Police primarily protect the public, prevent and investigate crime, and maintain law and order. / पुलिस का मुख्य कार्य जनता की सुरक्षा करना, अपराध रोकना व उनकी जाँच करना तथा कानून-व्यवस्था बनाए रखना है।"
    },
    {
      "q": "Which Article of the Indian Constitution guarantees protection of life and personal liberty? | भारतीय संविधान का कौन-सा अनुच्छेद जीवन और व्यक्तिगत स्वतंत्रता का संरक्षण देता है?",
      "o": [
        "Article 14 / अनुच्छेद 14",
        "Article 19 / अनुच्छेद 19",
        "Article 21 / अनुच्छेद 21",
        "Article 32 / अनुच्छेद 32"
      ],
      "a": 2,
      "e": "Article 21 protects life and personal liberty, except according to procedure established by law. / अनुच्छेद 21 कानून द्वारा स्थापित प्रक्रिया के अनुसार जीवन और व्यक्तिगत स्वतंत्रता का संरक्षण करता है।"
    },
    {
      "q": "The capital of Odisha is: | ओडिशा की राजधानी है:",
      "o": [
        "Cuttack / कटक",
        "Bhubaneswar / भुवनेश्वर",
        "Puri / पुरी",
        "Rourkela / राउरकेला"
      ],
      "a": 1,
      "e": "Bhubaneswar is the capital of Odisha. Cuttack is a historic city and was the former capital. / भुवनेश्वर ओडिशा की राजधानी है। कटक एक ऐतिहासिक शहर है और पहले राजधानी था।"
    },
    {
      "q": "FIR stands for: | FIR का पूरा नाम क्या है?",
      "o": [
        "First Information Report / प्रथम सूचना रिपोर्ट",
        "Final Investigation Record / अंतिम जाँच रिकॉर्ड",
        "Formal Incident Register / औपचारिक घटना रजिस्टर",
        "First Inquiry Record / प्रथम पूछताछ रिकॉर्ड"
      ],
      "a": 0,
      "e": "FIR stands for First Information Report. It is the record prepared by police when information about a cognizable offence is received. / FIR का पूरा नाम First Information Report (प्रथम सूचना रिपोर्ट) है। संज्ञेय अपराध की सूचना मिलने पर पुलिस इसे दर्ज करती है।"
    },
    {
      "q": "Which board conducted Odisha Police Constable (Civil) recruitment in the 2022 cycle? | ओडिशा पुलिस कांस्टेबल (सिविल) भर्ती 2022 किस बोर्ड ने आयोजित की थी?",
      "o": [
        "State Selection Board, Odisha Police / राज्य चयन बोर्ड",
        "UPSC",
        "IBPS",
        "RRB"
      ],
      "a": 0,
      "e": "The official 2022 Constable (Civil) advertisement was issued by the State Selection Board, Odisha Police. Recruitment authorities may differ across recruitment cycles. / वर्ष 2022 की कांस्टेबल (सिविल) भर्ती का आधिकारिक विज्ञापन राज्य चयन बोर्ड, ओडिशा पुलिस ने जारी किया था। अलग-अलग भर्ती चक्रों में भर्ती कराने वाली संस्था बदल सकती है।"
    },
    {
      "q": "Find 25% of 360. | 360 का 25% ज्ञात करें।",
      "o": [
        "80",
        "85",
        "90",
        "95"
      ],
      "a": 2,
      "e": "25% means one-fourth. 360 ÷ 4 = 90, so the answer is 90. / 25% का अर्थ एक-चौथाई है। 360 ÷ 4 = 90, इसलिए उत्तर 90 है।"
    },
    {
      "q": "Find next: 7, 14, 28, 56, __ | अगली संख्या: 7, 14, 28, 56, __",
      "o": [
        "84",
        "98",
        "112",
        "120"
      ],
      "a": 2,
      "e": "Each number is doubled: 7, 14, 28, 56. The next number is 56 × 2 = 112. / प्रत्येक संख्या दोगुनी हो रही है: 7, 14, 28, 56। अगली संख्या 56 × 2 = 112 होगी।"
    },
    {
      "q": "Which gas is essential for human respiration? | मानव श्वसन के लिए कौन-सी गैस आवश्यक है?",
      "o": [
        "Oxygen / ऑक्सीजन",
        "Nitrogen / नाइट्रोजन",
        "Carbon dioxide / कार्बन डाइऑक्साइड",
        "Helium / हीलियम"
      ],
      "a": 0,
      "e": "Oxygen is used by human cells during cellular respiration to release energy from nutrients. / मानव कोशिकाएँ पोषक तत्वों से ऊर्जा प्राप्त करने के लिए कोशिकीय श्वसन में ऑक्सीजन का उपयोग करती हैं।"
    },
    {
      "q": "Who is the constitutional head of an Indian state? | भारतीय राज्य का संवैधानिक प्रमुख कौन है?",
      "o": [
        "Chief Minister / मुख्यमंत्री",
        "Governor / राज्यपाल",
        "Chief Secretary / मुख्य सचिव",
        "Speaker / अध्यक्ष"
      ],
      "a": 1,
      "e": "The Governor is the constitutional head of an Indian state. The Chief Minister heads the elected state government. / राज्यपाल भारतीय राज्य के संवैधानिक प्रमुख होते हैं। मुख्यमंत्री निर्वाचित राज्य सरकार का नेतृत्व करते हैं।"
    },
    {
      "q": "Antonym of 'Honest'. | 'Honest' का विलोम?",
      "o": [
        "Truthful / सत्यवादी",
        "Sincere / ईमानदार",
        "Dishonest / बेईमान",
        "Faithful / वफादार"
      ],
      "a": 2,
      "e": "The antonym of honest is dishonest, meaning not truthful or fair. / Honest का विलोम Dishonest है, जिसका अर्थ बेईमान या सत्यनिष्ठ न होना है।"
    },
    {
      "q": "The National Emblem is adapted from Sarnath's: | राष्ट्रीय प्रतीक सारनाथ के किस स्तंभ से लिया गया है?",
      "o": [
        "Lion Capital / सिंह शीर्ष",
        "Ashoka Chakra / अशोक चक्र",
        "Dharma Wheel / धर्म चक्र",
        "Stupa / स्तूप"
      ],
      "a": 0,
      "e": "The National Emblem of India is adapted from the Lion Capital of Ashoka at Sarnath. / भारत का राष्ट्रीय प्रतीक सारनाथ स्थित अशोक के सिंह स्तंभ शीर्ष से लिया गया है।"
    },
    {
      "q": "12 men finish work in 10 days. 6 men take: | 12 व्यक्ति काम 10 दिन में करते हैं। 6 व्यक्ति कितने दिन लेंगे?",
      "o": [
        "5",
        "10",
        "15",
        "20"
      ],
      "a": 3,
      "e": "For the same amount of work, workers × days remains constant. 12 × 10 = 120 worker-days; 120 ÷ 6 = 20 days. / समान काम के लिए व्यक्ति × दिन स्थिर रहते हैं। 12 × 10 = 120 व्यक्ति-दिन; 120 ÷ 6 = 20 दिन।"
    },
    {
      "q": "Puri is famous for which festival? | पुरी किस त्योहार के लिए प्रसिद्ध है?",
      "o": [
        "Rath Yatra / रथ यात्रा",
        "Nuakhai / नुआखाई",
        "Raja Parba / रज पर्व",
        "Bali Jatra / बाली यात्रा"
      ],
      "a": 0,
      "e": "Puri is especially famous for the annual Rath Yatra of Lord Jagannath, in which the deities are taken out in grand chariots. / पुरी भगवान जगन्नाथ की वार्षिक रथ यात्रा के लिए प्रसिद्ध है, जिसमें देवताओं को भव्य रथों पर नगर भ्रमण कराया जाता है।"
    },
    {
      "q": "250 increased by 20% becomes: | 250 में 20% वृद्धि करने पर?",
      "o": [
        "275",
        "290",
        "300",
        "320"
      ],
      "a": 2,
      "e": "20% of 250 is 50. Adding the increase gives 250 + 50 = 300. / 250 का 20% = 50। वृद्धि जोड़ने पर 250 + 50 = 300 होता है।"
    },
    {
      "q": "Fundamental Duties are in which part? | मौलिक कर्तव्य संविधान के किस भाग में हैं?",
      "o": [
        "Part III / भाग III",
        "Part IVA / भाग IVA",
        "Part V / भाग V",
        "Part IX / भाग IX"
      ],
      "a": 1,
      "e": "Fundamental Duties are listed in Part IVA of the Constitution of India, under Article 51A. / भारतीय संविधान के भाग IVA में अनुच्छेद 51A के अंतर्गत मौलिक कर्तव्य दिए गए हैं।"
    },
    {
      "q": "Which Odisha city is known for its steel plant? | इस्पात संयंत्र के लिए ओडिशा का कौन-सा शहर प्रसिद्ध है?",
      "o": [
        "Rourkela / राउरकेला",
        "Puri / पुरी",
        "Konark / कोणार्क",
        "Baripada / बारीपदा"
      ],
      "a": 0,
      "e": "Rourkela in Odisha is known for the Rourkela Steel Plant, a major integrated steel plant. / ओडिशा का राउरकेला शहर राउरकेला इस्पात संयंत्र के लिए प्रसिद्ध है, जो एक प्रमुख एकीकृत इस्पात संयंत्र है।"
    },
    {
      "q": "Which river is associated with Hirakud Dam? | हीराकुंड बाँध किस नदी पर है?",
      "o": [
        "Mahanadi / महानदी",
        "Brahmani / ब्राह्मणी",
        "Baitarani / बैतरणी",
        "Rushikulya / ऋषिकुल्या"
      ],
      "a": 0,
      "e": "Hirakud Dam is built across the Mahanadi River in Odisha. / हीराकुंड बाँध ओडिशा में महानदी नदी पर बनाया गया है।"
    },
    {
      "q": "Choose the correct plural of 'child'. | 'Child' का सही बहुवचन?",
      "o": [
        "Childs",
        "Children",
        "Childes",
        "Childrens"
      ],
      "a": 1,
      "e": "The plural of child is children. It is an irregular plural, not formed by simply adding -s. / Child का बहुवचन Children होता है। यह अनियमित बहुवचन है, इसमें केवल -s नहीं जोड़ा जाता।"
    },
    {
      "q": "Find the perimeter of a rectangle with length 8 cm and width 5 cm. | 8 सेमी लंबाई और 5 सेमी चौड़ाई वाले आयत का परिमाप ज्ञात करें।",
      "o": [
        "13 cm / 13 सेमी",
        "26 cm / 26 सेमी",
        "40 cm / 40 सेमी",
        "80 cm / 80 सेमी"
      ],
      "a": 1,
      "e": "Perimeter = 2 × (length + width) = 2 × (8 + 5) = 26 cm. / परिमाप = 2 × (लंबाई + चौड़ाई) = 2 × (8 + 5) = 26 सेमी।"
    },
    {
      "q": "Which Article of the Indian Constitution protects a person against being prosecuted and punished for the same offence more than once? | भारतीय संविधान का कौन-सा अनुच्छेद एक ही अपराध के लिए दोबारा अभियोजन और दंड से सुरक्षा देता है?",
      "o": [
        "Article 19(1)(a) / अनुच्छेद 19(1)(क)",
        "Article 20(2) / अनुच्छेद 20(2)",
        "Article 21 / अनुच्छेद 21",
        "Article 22 / अनुच्छेद 22"
      ],
      "a": 1,
      "e": "Article 20(2) provides protection against double jeopardy: a person cannot be prosecuted and punished for the same offence more than once. / अनुच्छेद 20(2) दोहरे दंड से सुरक्षा देता है: किसी व्यक्ति पर एक ही अपराध के लिए एक से अधिक बार अभियोजन और दंड नहीं लगाया जा सकता।"
    },
    {
      "q": "IPC (the former criminal code, replaced by BNS in 2024) stands for: | IPC (पूर्व आपराधिक संहिता, जिसे 2024 में BNS ने प्रतिस्थापित किया) का पूरा नाम क्या है?",
      "o": [
        "Indian Penal Code",
        "Indian Police Council",
        "Internal Protection Code",
        "Indian Public Court"
      ],
      "a": 0,
      "e": "IPC stands for Indian Penal Code, 1860. It was replaced by the Bharatiya Nyaya Sanhita (BNS), 2023, which came into force on 1 July 2024. / IPC का पूरा नाम Indian Penal Code, 1860 है। इसे Bharatiya Nyaya Sanhita (BNS), 2023 ने प्रतिस्थापित किया, जो 1 जुलाई 2024 से लागू हुई।"
    },
    {
      "q": "Which helpline number is used in India to report cyber financial fraud? | भारत में साइबर वित्तीय धोखाधड़ी की शिकायत के लिए कौन-सा हेल्पलाइन नंबर है?",
      "o": [
        "112",
        "181",
        "1930",
        "1098"
      ],
      "a": 2,
      "e": "The cybercrime helpline 1930 is used to report financial cyber fraud in India. Complaints can also be submitted through the National Cyber Crime Reporting Portal. / भारत में वित्तीय साइबर धोखाधड़ी की शिकायत के लिए 1930 साइबर अपराध हेल्पलाइन है। शिकायत राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल पर भी दर्ज की जा सकती है।"
    },
    {
      "q": "Which quality is most important during public duty? | सार्वजनिक कर्तव्य के दौरान कौन-सा गुण सबसे महत्वपूर्ण है?",
      "o": [
        "Impartiality",
        "Favouritism",
        "Delay",
        "Secrecy from law"
      ],
      "a": 0,
      "e": "Impartiality supports fair and lawful public service. / निष्पक्षता न्यायपूर्ण और कानूनसम्मत सेवा सुनिश्चित करती है।"
    },
    {
      "q": "Which number does the Bhubaneswar-Cuttack Police Commissionerate list for women in distress? | भुवनेश्वर-कटक पुलिस कमिश्नरेट महिलाओं की सहायता के लिए कौन-सा नंबर देता है?",
      "o": [
        "1091",
        "102",
        "104",
        "1077"
      ],
      "a": 0,
      "e": "The Bhubaneswar-Cuttack Police Commissionerate lists 1091 for women in distress. The national Women Helpline is 181 and the integrated emergency number is 112. | भुवनेश्वर-कटक पुलिस कमिश्नरेट महिलाओं की सहायता के लिए 1091 नंबर देता है। राष्ट्रीय महिला हेल्पलाइन 181 और एकीकृत आपातकालीन नंबर 112 है।"
    },
    {
      "q": "Which authority registers a cognizable offence through an FIR? | संज्ञेय अपराध की FIR कौन दर्ज करता है?",
      "o": [
        "Police station / पुलिस थाना",
        "Municipal office / नगर कार्यालय",
        "Bank / बैंक",
        "Post office / डाकघर"
      ],
      "a": 0,
      "e": "A cognizable offence can be reported at a police station, where the officer in charge records the information as an FIR under the applicable criminal procedure. | संज्ञेय अपराध की सूचना पुलिस थाने में दी जाती है, जहाँ प्रभारी अधिकारी लागू आपराधिक प्रक्रिया के अनुसार FIR दर्ज करता है।"
    },
    {
      "q": "Which Article of the Indian Constitution abolishes untouchability? | भारतीय संविधान का कौन-सा अनुच्छेद अस्पृश्यता का उन्मूलन करता है?",
      "o": [
        "Article 14 / अनुच्छेद 14",
        "Article 15 / अनुच्छेद 15",
        "Article 17 / अनुच्छेद 17",
        "Article 19 / अनुच्छेद 19"
      ],
      "a": 2,
      "e": "Article 17 abolishes untouchability and forbids its practice in any form. / अनुच्छेद 17 अस्पृश्यता का उन्मूलन करता है और किसी भी रूप में इसके आचरण को निषिद्ध करता है।"
    },
    {
      "q": "Which is the largest brackish water lagoon in India? | भारत की सबसे बड़ी खारे-मीठे पानी की लैगून कौन-सी है?",
      "o": [
        "Pulicat / पुलिकट",
        "Chilika / चिलिका",
        "Sambhar / सांभर",
        "Vembanad / वेम्बनाड"
      ],
      "a": 1,
      "e": "Chilika Lake in Odisha is India's largest brackish-water lagoon. | ओडिशा की चिलिका झील भारत की सबसे बड़ी खारे-मीठे पानी की लैगून है।"
    },
    {
      "q": "A vehicle covers 150 km in 3 hours. Its average speed is: | वाहन 3 घंटे में 150 किमी चलता है। औसत गति?",
      "o": [
        "40 km/h",
        "45 km/h",
        "50 km/h",
        "60 km/h"
      ],
      "a": 2,
      "e": "Average speed = total distance ÷ total time = 150 ÷ 3 = 50 km/h. | औसत गति = कुल दूरी ÷ कुल समय = 150 ÷ 3 = 50 किमी/घंटा।"
    },
    {
      "q": "Which constitutional article guarantees equality before the law? | कानून के समक्ष समानता की गारंटी कौन-सा संवैधानिक अनुच्छेद देता है?",
      "o": [
        "Article 14",
        "Article 19",
        "Article 21",
        "Article 32"
      ],
      "a": 0,
      "e": "Article 14 guarantees equality before the law and equal protection of laws. / अनुच्छेद 14 कानून के समक्ष समानता और कानूनों के समान संरक्षण की गारंटी देता है।"
    },
    {
      "q": "In the Seventh Schedule of the Indian Constitution, 'Police' is listed under which entry of the State List? | भारतीय संविधान की सातवीं अनुसूची में 'पुलिस' राज्य सूची की किस प्रविष्टि में है?",
      "o": [
        "Entry 1",
        "Entry 2",
        "Entry 5",
        "Entry 6"
      ],
      "a": 1,
      "e": "Police, including railway and village police, is listed at Entry 2 of List II (State List) in the Seventh Schedule, subject to Entry 2A of List I. / पुलिस, जिसमें रेलवे और ग्राम पुलिस भी शामिल हैं, सातवीं अनुसूची की सूची II (राज्य सूची) की प्रविष्टि 2 में है; यह संघ सूची की प्रविष्टि 2A के अधीन है।"
    },
    {
      "q": "Which Indian law replaced the Indian Penal Code from 1 July 2024? | 1 जुलाई 2024 से भारतीय दंड संहिता का स्थान किस कानून ने लिया?",
      "o": [
        "Bharatiya Nyaya Sanhita / भारतीय न्याय संहिता",
        "Bharatiya Nagarik Suraksha Sanhita / भारतीय नागरिक सुरक्षा संहिता",
        "Bharatiya Sakshya Adhiniyam / भारतीय साक्ष्य अधिनियम",
        "Police Act"
      ],
      "a": 0,
      "e": "The Bharatiya Nyaya Sanhita replaced the IPC from 1 July 2024. / भारतीय न्याय संहिता ने 1 जुलाई 2024 से IPC का स्थान लिया।"
    },
    {
      "q": "Which constitutional right protects freedom of speech and expression? | वाक् और अभिव्यक्ति की स्वतंत्रता किस संवैधानिक अधिकार में आती है?",
      "o": [
        "Article 14",
        "Article 19(1)(a)",
        "Article 21",
        "Article 32"
      ],
      "a": 1,
      "e": "Article 19(1)(a) guarantees freedom of speech and expression, subject to reasonable restrictions. / अनुच्छेद 19(1)(a) उचित प्रतिबंधों के अधीन अभिव्यक्ति की स्वतंत्रता देता है।"
    },
    {
      "q": "Which central organisation conducts research and supports modernisation of police forces in India? | भारत में पुलिस बलों के अनुसंधान और आधुनिकीकरण में कौन-सा केंद्रीय संगठन सहायता करता है?",
      "o": [
        "Central Bureau of Investigation (CBI) / केंद्रीय अन्वेषण ब्यूरो",
        "Bureau of Police Research and Development (BPR&D) / पुलिस अनुसंधान एवं विकास ब्यूरो",
        "National Investigation Agency (NIA) / राष्ट्रीय अन्वेषण अभिकरण",
        "National Crime Records Bureau (NCRB) / राष्ट्रीय अपराध रिकॉर्ड ब्यूरो"
      ],
      "a": 1,
      "e": "The Bureau of Police Research and Development (BPR&D), under the Ministry of Home Affairs, undertakes research and supports the modernisation and improvement of police forces. / गृह मंत्रालय के अधीन पुलिस अनुसंधान एवं विकास ब्यूरो (BPR&D) अनुसंधान करता है और पुलिस बलों के आधुनिकीकरण तथा सुधार में सहायता करता है।"
    },
    {
      "q": "Which organisation investigates serious corruption cases under the Prevention of Corruption Act at the central level? | केंद्रीय स्तर पर भ्रष्टाचार निवारण अधिनियम के गंभीर मामलों की जाँच कौन-सी संस्था करती है?",
      "o": [
        "CBI",
        "NITI Aayog",
        "Election Commission",
        "Census Office"
      ],
      "a": 0,
      "e": "The CBI investigates specified corruption cases under its legal mandate. / CBI अपने कानूनी अधिकार क्षेत्र के अंतर्गत निर्दिष्ट भ्रष्टाचार मामलों की जाँच करती है।"
    },
    {
      "q": "Which Indian constitutional schedule allocates seats in the Rajya Sabha to States and Union Territories? | राज्यसभा में राज्यों और केंद्रशासित प्रदेशों की सीटों का आवंटन किस अनुसूची में है?",
      "o": [
        "Second Schedule",
        "Fourth Schedule",
        "Seventh Schedule",
        "Tenth Schedule"
      ],
      "a": 1,
      "e": "The Fourth Schedule deals with allocation of Rajya Sabha seats. / चौथी अनुसूची राज्यसभा सीटों के आवंटन से संबंधित है।"
    },
    {
      "q": "Which is the universal Women Helpline number in India? | भारत में सार्वभौमिक महिला हेल्पलाइन नंबर कौन-सा है?",
      "o": [
        "1091",
        "181",
        "1098",
        "112"
      ],
      "a": 1,
      "e": "The Ministry of Women and Child Development identifies 181 as the universal toll-free Women Helpline number. Odisha Police also lists 181 as its Women Helpline. / महिला एवं बाल विकास मंत्रालय 181 को सार्वभौमिक टोल-फ्री महिला हेल्पलाइन बताता है। ओडिशा पुलिस भी महिला हेल्पलाइन के रूप में 181 सूचीबद्ध करती है।"
    },
    {
      "q": "Which Article provides safeguards concerning arrest and detention? | गिरफ्तारी और निरोध से संबंधित सुरक्षा किस अनुच्छेद में है?",
      "o": [
        "Article 20",
        "Article 21",
        "Article 22",
        "Article 25"
      ],
      "a": 2,
      "e": "Article 22 provides safeguards concerning arrest and detention, subject to constitutional provisions and exceptions. / अनुच्छेद 22 संवैधानिक प्रावधानों और अपवादों के अधीन गिरफ्तारी और निरोध से सुरक्षा देता है।"
    },
    {
      "q": "The minimum age to become a member of the Lok Sabha is: | लोकसभा का सदस्य बनने की न्यूनतम आयु है:",
      "o": [
        "18 years",
        "21 years",
        "25 years",
        "30 years"
      ],
      "a": 2,
      "e": "A person must be at least 25 years old to be chosen as a member of the Lok Sabha. / लोकसभा सदस्य चुने जाने के लिए आयु कम-से-कम 25 वर्ष होनी चाहिए।"
    },
    {
      "q": "Which Indian law protects children from sexual offences? | बच्चों को यौन अपराधों से बचाने के लिए कौन-सा भारतीय कानून है?",
      "o": [
        "POCSO Act, 2012 / पॉक्सो अधिनियम, 2012",
        "RTI Act, 2005 / आरटीआई अधिनियम, 2005",
        "Companies Act, 2013 / कंपनी अधिनियम, 2013",
        "Motor Vehicles Act, 1988 / मोटर वाहन अधिनियम, 1988"
      ],
      "a": 0,
      "e": "The POCSO Act, 2012 provides a legal framework to address sexual offences against children. / पॉक्सो अधिनियम, 2012 बच्चों के विरुद्ध यौन अपराधों से निपटने का कानूनी ढाँचा देता है।"
    },
    {
      "q": "In a cognizable offence, police may generally: | संज्ञेय अपराध में पुलिस सामान्यतः क्या कर सकती है?",
      "o": [
        "Register and investigate the case as permitted by law / कानून के अनुसार मामला दर्ज कर जाँच करना",
        "Decide the final court judgment / अंतिम न्यायिक निर्णय देना",
        "Impose any sentence without trial / बिना मुकदमे कोई भी सजा देना",
        "Ignore the complaint / शिकायत अनदेखी करना"
      ],
      "a": 0,
      "e": "Police may register and investigate a cognizable case and may arrest without warrant where law permits; the court decides guilt and sentence. / पुलिस संज्ञेय मामला दर्ज कर जाँच कर सकती है और जहाँ कानून अनुमति दे वहाँ बिना वारंट गिरफ्तारी कर सकती है; दोष और सजा अदालत तय करती है।"
    },
    {
      "q": "Who appoints the Chief Election Commissioner of India? | भारत के मुख्य निर्वाचन आयुक्त की नियुक्ति कौन करता है?",
      "o": [
        "President of India / भारत के राष्ट्रपति",
        "Chief Justice of India / भारत के मुख्य न्यायाधीश",
        "Lok Sabha Speaker / लोकसभा अध्यक्ष",
        "Governor of a State / राज्यपाल"
      ],
      "a": 0,
      "e": "The Chief Election Commissioner is appointed by the President under the constitutional framework and applicable law. / संवैधानिक व्यवस्था और लागू कानून के अंतर्गत राष्ट्रपति मुख्य निर्वाचन आयुक्त की नियुक्ति करते हैं।"
    },
    {
      "q": "Which document records information relating to a cognizable offence first reported to police? | पुलिस को संज्ञेय अपराध की पहली सूचना मिलने पर कौन-सा दस्तावेज दर्ज होता है?",
      "o": [
        "FIR / प्राथमिकी",
        "Charge sheet / आरोपपत्र",
        "Judgment / निर्णय",
        "Warrant of execution / निष्पादन वारंट"
      ],
      "a": 0,
      "e": "An FIR records information relating to a cognizable offence under the applicable criminal procedure law. / प्राथमिकी लागू आपराधिक प्रक्रिया कानून के अंतर्गत संज्ञेय अपराध से संबंधित सूचना दर्ज करती है।"
    },
    {
      "q": "Police and public order are primarily subjects of which list in the Constitution? | संविधान की किस सूची में पुलिस और लोक व्यवस्था मुख्यतः आते हैं?",
      "o": [
        "Union List / संघ सूची",
        "State List / राज्य सूची",
        "Concurrent List / समवर्ती सूची",
        "Residuary List / अवशिष्ट सूची"
      ],
      "a": 1,
      "e": "Police and public order are State List subjects, so state governments have primary responsibility. / पुलिस और लोक व्यवस्था राज्य सूची के विषय हैं, इसलिए प्राथमिक जिम्मेदारी राज्य सरकारों की है।"
    },
    {
      "q": "What is the main purpose of securing a crime scene perimeter? | अपराध स्थल की घेराबंदी का मुख्य उद्देश्य क्या है?",
      "o": [
        "Preserve evidence and restrict unauthorised access / साक्ष्य सुरक्षित रखना और अनधिकृत प्रवेश रोकना",
        "Allow public gathering / जनता की भीड़ लगाना",
        "Move evidence elsewhere / साक्ष्य दूसरी जगह ले जाना",
        "Delay medical aid / चिकित्सा सहायता में देरी करना"
      ],
      "a": 0,
      "e": "A perimeter helps prevent contamination and preserves evidence for lawful investigation. / घेराबंदी साक्ष्य को दूषित होने से बचाती है और वैध जाँच के लिए सुरक्षित रखती है।"
    },
    {
      "q": "Which Constitutional Amendment lowered the voting age from 21 to 18? | किस संविधान संशोधन ने मतदान की आयु 21 से घटाकर 18 वर्ष की?",
      "o": [
        "42nd",
        "44th",
        "61st",
        "73rd"
      ],
      "a": 2,
      "e": "The 61st Constitutional Amendment Act, 1988 lowered the voting age to 18 years. / 61वें संविधान संशोधन अधिनियम, 1988 ने मतदान की आयु 18 वर्ष की।"
    },
    {
      "q": "Which authority coordinates disaster management policy at the national level under the Disaster Management Act, 2005? | आपदा प्रबंधन अधिनियम, 2005 के तहत राष्ट्रीय स्तर पर नीति समन्वय कौन करता है?",
      "o": [
        "NDMA / राष्ट्रीय आपदा प्रबंधन प्राधिकरण",
        "UGC / विश्वविद्यालय अनुदान आयोग",
        "CCI / भारतीय प्रतिस्पर्धा आयोग",
        "NHRC / राष्ट्रीय मानवाधिकार आयोग"
      ],
      "a": 0,
      "e": "The National Disaster Management Authority, chaired by the Prime Minister, lays down policies and guidelines for disaster management. / प्रधानमंत्री की अध्यक्षता वाला NDMA आपदा प्रबंधन की नीतियाँ और दिशानिर्देश निर्धारित करता है।"
    },
    {
      "q": "Which is a fundamental duty under Article 51A(g)? | अनुच्छेद 51A(g) के अंतर्गत कौन-सा मौलिक कर्तव्य है?",
      "o": [
        "Protect and improve the natural environment / प्राकृतिक पर्यावरण की रक्षा और सुधार",
        "Join the armed forces / सेना में भर्ती होना",
        "Pay no taxes / कर न देना",
        "Hold public office / सार्वजनिक पद धारण करना"
      ],
      "a": 0,
      "e": "Article 51A(g) makes it a duty to protect and improve the natural environment, including forests, lakes, rivers and wildlife. / अनुच्छेद 51A(g) वनों, झीलों, नदियों और वन्यजीवों सहित प्राकृतिक पर्यावरण की रक्षा और सुधार को कर्तव्य बताता है।"
    },
    {
      "q": "Under which section of the Bharatiya Nagarik Suraksha Sanhita, 2023 is information in cognizable cases recorded? | भारतीय नागरिक सुरक्षा संहिता, 2023 की किस धारा में संज्ञेय मामलों की सूचना दर्ज करने का प्रावधान है?",
      "o": [
        "Section 154",
        "Section 173",
        "Section 175",
        "Section 193"
      ],
      "a": 1,
      "e": "Section 173 of the BNSS governs information in cognizable cases. It allows information to be given orally or electronically, subject to the procedure in the Act. / BNSS की धारा 173 संज्ञेय मामलों की सूचना से संबंधित है। अधिनियम में दी गई प्रक्रिया के अनुसार सूचना मौखिक या इलेक्ट्रॉनिक रूप से दी जा सकती है।"
    },
    {
      "q": "Which authority is responsible for appointing the Governor of an Indian state? | भारतीय राज्य के राज्यपाल की नियुक्ति कौन करता है?",
      "o": [
        "President of India / भारत के राष्ट्रपति",
        "Chief Minister / मुख्यमंत्री",
        "Chief Justice of High Court / उच्च न्यायालय के मुख्य न्यायाधीश",
        "State Legislative Assembly / राज्य विधानसभा"
      ],
      "a": 0,
      "e": "The Governor of a state is appointed by the President of India. / राज्य के राज्यपाल की नियुक्ति भारत के राष्ट्रपति करते हैं।"
    }
  ],
  "ctQuestions": [
    {
      "q": "Choose the correct past tense of ‘go’.|‘Go’ का सही भूतकाल चुनें।",
      "o": [
        "Went / गया",
        "Goed / गोएड",
        "Gone / जा चुका",
        "Going / जा रहा"
      ],
      "a": 0,
      "e": "The simple past tense of ‘go’ is ‘went’. ‘Gone’ is the past participle. / ‘Go’ का simple past ‘went’ है; ‘gone’ इसका past participle है।"
    },
    {
      "q": "Choose the synonym of ‘brave’.|‘Brave’ का समानार्थी शब्द चुनें।",
      "o": [
        "Cowardly / डरपोक",
        "Courageous / साहसी",
        "Weak / कमजोर",
        "Careless / लापरवाह"
      ],
      "a": 1,
      "e": "‘Brave’ का अर्थ साहसी होता है, इसलिए इसका समानार्थी ‘courageous’ है। / Courageous means showing courage."
    },
    {
      "q": "Which national institution leads the development of the National Curriculum Framework in India? | भारत में राष्ट्रीय पाठ्यचर्या रूपरेखा के विकास का नेतृत्व करने वाली राष्ट्रीय संस्था कौन-सी है?",
      "o": [
        "NCERT",
        "RBI",
        "Election Commission",
        "NITI Aayog"
      ],
      "a": 0,
      "e": "भारत में राष्ट्रीय पाठ्यचर्या रूपरेखा (NCF) तैयार करने में NCERT प्रमुख राष्ट्रीय संस्था है। / NCERT leads the development of national curriculum frameworks."
    },
    {
      "q": "A child learns best when the teacher: | बच्चा सबसे अच्छा कब सीखता है?",
      "o": [
        "Only dictates notes / केवल नोट्स लिखवाए",
        "Encourages active participation / सक्रिय भागीदारी को बढ़ावा दे",
        "Punishes every mistake / हर गलती पर दंड दे",
        "Avoids questions / प्रश्न पूछने से रोके"
      ],
      "a": 1,
      "e": "सक्रिय भागीदारी से बच्चा चर्चा, अभ्यास और अनुभव के जरिए सीखता है; शिक्षक सीखने को सुगम बनाता है। / Active participation makes learners construct understanding through experience."
    },
    {
      "q": "Find the next number: 3, 6, 12, 24, __ | अगली संख्या ज्ञात करें: 3, 6, 12, 24, __",
      "o": [
        "30",
        "36",
        "48",
        "54"
      ],
      "a": 2,
      "e": "Each term is double the previous one: 3×2=6, 6×2=12, 12×2=24; next is 24×2=48. / हर पद पिछले पद का दोगुना है; अगला 24×2=48 है।"
    },
    {
      "q": "The Right to Education Act covers children in which age group? | शिक्षा का अधिकार अधिनियम किस आयु वर्ग के बच्चों पर लागू होता है?",
      "o": [
        "3–6 years / 3–6 वर्ष",
        "6–14 years / 6–14 वर्ष",
        "14–18 years / 14–18 वर्ष",
        "0–3 years / 0–3 वर्ष"
      ],
      "a": 1,
      "e": "शिक्षा का अधिकार अधिनियम, 2009 के तहत 6 से 14 वर्ष के बच्चों को निःशुल्क और अनिवार्य शिक्षा का अधिकार है। / The RTE Act covers children aged 6–14."
    },
    {
      "q": "In a child-centred classroom, the teacher mainly acts as a: | बाल-केंद्रित कक्षा में शिक्षक मुख्यतः किसकी भूमिका निभाता है?",
      "o": [
        "Facilitator / मार्गदर्शक",
        "Dictator / आदेश देने वाला",
        "Silent observer only / केवल मौन दर्शक",
        "Examiner only / केवल परीक्षक"
      ],
      "a": 0,
      "e": "बाल-केंद्रित कक्षा में शिक्षक facilitator होता है—वह गतिविधियों, प्रश्नों और सहयोग से सीखने में मदद करता है। / A facilitator guides rather than dictates."
    },
    {
      "q": "What is 25% of 240? | 240 का 25% कितना है?",
      "o": [
        "40",
        "50",
        "60",
        "80"
      ],
      "a": 2,
      "e": "25% का अर्थ एक-चौथाई है: 240 ÷ 4 = 60। / 25% is one quarter; 240 ÷ 4 = 60."
    },
    {
      "q": "The Indian Constitution describes India as a: | भारतीय संविधान भारत को किस रूप में वर्णित करता है?",
      "o": [
        "Monarchy / राजतंत्र",
        "Sovereign, Socialist, Secular, Democratic Republic / संप्रभु, समाजवादी, धर्मनिरपेक्ष, लोकतांत्रिक गणराज्य",
        "Military state / सैन्य राज्य",
        "Colony / उपनिवेश"
      ],
      "a": 1,
      "e": "संविधान की प्रस्तावना भारत को संप्रभु, समाजवादी, धर्मनिरपेक्ष, लोकतांत्रिक गणराज्य कहती है। / These are the constitutional Preamble's defining terms."
    },
    {
      "q": "Which part of a plant mainly absorbs water from soil? | पौधे का कौन-सा भाग मुख्यतः मिट्टी से पानी सोखता है?",
      "o": [
        "Flower / फूल",
        "Leaf / पत्ती",
        "Root / जड़",
        "Fruit / फल"
      ],
      "a": 2,
      "e": "पौधों की जड़ें, विशेषकर जड़रोम, मिट्टी से पानी और घुले खनिजों का अवशोषण करती हैं। / Roots absorb water and dissolved minerals from soil."
    },
    {
      "q": "‘ସୂର୍ଯ୍ୟ’ ଶବ୍ଦର ଅର୍ଥ କ’ଣ? | ‘ସୂର୍ଯ୍ୟ’ का अर्थ क्या है?",
      "o": [
        "ଚନ୍ଦ୍ର / चंद्रमा",
        "ସୂର୍ଯ୍ୟ / सूर्य",
        "ତାରା / तारा",
        "ମେଘ / बादल"
      ],
      "a": 1,
      "e": "‘ସୂର୍ଯ୍ୟ’ ର ଅର୍ଥ ସୂର୍ଯ୍ୟ (Sun) ଅଟେ; ଏହା ଚନ୍ଦ୍ର, ତାରା କିମ୍ବା ମେଘ ନୁହେଁ। / ‘ସୂର୍ଯ୍ୟ’ means the Sun."
    },
    {
      "q": "‘ଦିନ’ ଶବ୍ଦର ବିପରୀତ ଶବ୍ଦ କ’ଣ? | ‘दिन’ का विलोम शब्द क्या है?",
      "o": [
        "ସକାଳ / सुबह",
        "ରାତି / रात",
        "ଆଲୋକ / प्रकाश",
        "ବର୍ଷ / वर्ष"
      ],
      "a": 1,
      "e": "‘ଦିନ’ (दिन) का विलोम ‘ରାତି’ (रात) है। / The opposite of day is night."
    },
    {
      "q": "Find the HCF of 12 and 18. | 12 और 18 का महत्तम समापवर्तक ज्ञात करें।",
      "o": [
        "3",
        "6",
        "9",
        "12"
      ],
      "a": 1,
      "e": "12 और 18 के समान भाजक 1, 2, 3 और 6 हैं; इनमें सबसे बड़ा 6 है। / The greatest common factor of 12 and 18 is 6."
    },
    {
      "q": "The First War of Indian Independence is commonly associated with which year? | भारत का प्रथम स्वतंत्रता संग्राम सामान्यतः किस वर्ष से जुड़ा है?",
      "o": [
        "1757",
        "1857",
        "1885",
        "1942"
      ],
      "a": 1,
      "e": "1857 का विद्रोह व्यापक रूप से भारत का प्रथम स्वतंत्रता संग्राम कहलाता है। / The uprising commonly referred to by this name began in 1857."
    },
    {
      "q": "Which gas do green plants absorb during photosynthesis? | प्रकाश संश्लेषण के दौरान हरे पौधे कौन-सी गैस लेते हैं?",
      "o": [
        "Oxygen / ऑक्सीजन",
        "Nitrogen / नाइट्रोजन",
        "Carbon dioxide / कार्बन डाइऑक्साइड",
        "Hydrogen / हाइड्रोजन"
      ],
      "a": 2,
      "e": "प्रकाश संश्लेषण में हरे पौधे वायुमंडल से कार्बन डाइऑक्साइड लेते हैं और प्रकाश ऊर्जा से भोजन बनाते हैं। / Carbon dioxide is used in photosynthesis."
    },
    {
      "q": "A student gives a wrong answer. What is the most helpful first response? | विद्यार्थी गलत उत्तर देता है। शिक्षक की सबसे उपयोगी पहली प्रतिक्रिया क्या होगी?",
      "o": [
        "Insult the student / विद्यार्थी का अपमान करना",
        "Find the misunderstanding and guide the student / गलतफहमी समझकर मार्गदर्शन देना",
        "Stop the student from answering / उत्तर देने से रोकना",
        "Ignore the student always / हमेशा अनदेखा करना"
      ],
      "a": 1,
      "e": "गलत उत्तर पर पहले विद्यार्थी की सोच और गलतफहमी समझनी चाहिए, फिर सम्मानपूर्वक संकेत देकर सुधार में मदद करनी चाहिए। / Diagnose the misconception and guide without shaming."
    },
    {
      "q": "Which planet is famous for its prominent ring system? | प्रमुख वलय प्रणाली के लिए कौन-सा ग्रह प्रसिद्ध है?",
      "o": [
        "Mars / मंगल",
        "Saturn / शनि",
        "Mercury / बुध",
        "Venus / शुक्र"
      ],
      "a": 1,
      "e": "Saturn is famous for its extensive and bright ring system. / शनि अपने विस्तृत और चमकीले वलय तंत्र के लिए प्रसिद्ध है।"
    },
    {
      "q": "If 5 notebooks cost ₹100, what is the cost of 8 notebooks at the same rate? | 5 कॉपियों की कीमत ₹100 है, तो उसी दर से 8 कॉपियों की कीमत क्या होगी?",
      "o": [
        "₹120",
        "₹140",
        "₹160",
        "₹180"
      ],
      "a": 2,
      "e": "5 कॉपियों की कीमत ₹100 है, इसलिए एक की कीमत ₹20 है। 8 की कीमत 8×20 = ₹160 होगी। / Unit price is ₹100÷5=₹20; 8 cost ₹160."
    },
    {
      "q": "The main purpose of formative assessment is to: | सतत/रचनात्मक मूल्यांकन का मुख्य उद्देश्य क्या है?",
      "o": [
        "Rank students only / केवल रैंक देना",
        "Improve learning during the teaching process / शिक्षण के दौरान सीखने में सुधार करना",
        "Replace all teaching / पूरा शिक्षण बदलना",
        "Punish low scorers / कम अंक वालों को दंड देना"
      ],
      "a": 1,
      "e": "रचनात्मक/सतत मूल्यांकन पढ़ाई के दौरान प्रतिक्रिया देता है ताकि शिक्षक और विद्यार्थी सीखने में सुधार कर सकें। / Formative assessment improves learning while instruction is ongoing."
    },
    {
      "q": "Which imaginary line divides Earth into Northern and Southern Hemispheres? | कौन-सी काल्पनिक रेखा पृथ्वी को उत्तरी और दक्षिणी गोलार्ध में बाँटती है?",
      "o": [
        "Tropic of Cancer / कर्क रेखा",
        "Equator / भूमध्य रेखा",
        "Prime Meridian / प्रधान मध्याह्न रेखा",
        "Arctic Circle / आर्कटिक वृत्त"
      ],
      "a": 1,
      "e": "भूमध्य रेखा (Equator) 0° अक्षांश पर पृथ्वी को उत्तरी और दक्षिणी गोलार्धों में बाँटती है। / The Equator separates the two hemispheres."
    },
    {
      "q": "Who proposed the theory of multiple intelligences? | बहु-बुद्धि (Multiple Intelligences) का सिद्धांत किसने दिया?",
      "o": [
        "Jean Piaget / जीन पियाजे",
        "Howard Gardner / हॉवर्ड गार्डनर",
        "B. F. Skinner / बी. एफ. स्किनर",
        "Lev Vygotsky / लेव वाइगोत्स्की"
      ],
      "a": 1,
      "e": "Howard Gardner proposed the theory of multiple intelligences, describing different forms of human intellectual strengths. / हॉवर्ड गार्डनर ने बहु-बुद्धि सिद्धांत दिया, जिसमें मानवीय क्षमताओं के विभिन्न रूप बताए गए।"
    },
    {
      "q": "Which assessment is carried out continuously during the teaching-learning process? | शिक्षण-अधिगम प्रक्रिया के दौरान लगातार कौन-सा मूल्यांकन किया जाता है?",
      "o": [
        "Summative assessment / योगात्मक मूल्यांकन",
        "Formative assessment / रचनात्मक मूल्यांकन",
        "Entrance test / प्रवेश परीक्षा",
        "Placement test / स्थान निर्धारण परीक्षा"
      ],
      "a": 1,
      "e": "शिक्षण के दौरान लगातार किया जाने वाला मूल्यांकन formative assessment है; इससे समय पर feedback मिलता है। / Formative assessment takes place during learning."
    },
    {
      "q": "Which approach allows students to learn through working together toward a shared goal? | कौन-सा दृष्टिकोण विद्यार्थियों को साझा लक्ष्य के लिए मिलकर काम करते हुए सीखने देता है?",
      "o": [
        "Cooperative learning / सहयोगात्मक अधिगम",
        "Silent copying / चुपचाप नकल करना",
        "Individual punishment / व्यक्तिगत दंड",
        "Rote repetition only / केवल रटकर दोहराना"
      ],
      "a": 0,
      "e": "Cooperative learning structures purposeful group work in which learners contribute and support one another toward shared goals. / सहयोगात्मक अधिगम में विद्यार्थी साझा लक्ष्य के लिए समूह में योगदान देते और एक-दूसरे की सहायता करते हैं।"
    },
    {
      "q": "The smallest distinctive sound unit that can distinguish meaning in a language is called: | भाषा में अर्थ का अंतर बताने वाली सबसे छोटी विशिष्ट ध्वनि इकाई क्या कहलाती है?",
      "o": [
        "Morpheme / रूपिम",
        "Phoneme / स्वनिम",
        "Sentence / वाक्य",
        "Paragraph / अनुच्छेद"
      ],
      "a": 1,
      "e": "A phoneme is the smallest distinctive sound unit that can change meaning; a morpheme is the smallest meaningful unit. / स्वनिम (Phoneme) सबसे छोटी विशिष्ट ध्वनि इकाई है जो अर्थ में अंतर कर सकती है; रूपिम (Morpheme) सबसे छोटी अर्थपूर्ण इकाई है।"
    },
    {
      "q": "Odisha became a separate province on: | ओडिशा अलग प्रांत कब बना?",
      "o": [
        "1 April 1936 / 1 अप्रैल 1936",
        "15 August 1947 / 15 अगस्त 1947",
        "26 January 1950 / 26 जनवरी 1950",
        "1 November 1956 / 1 नवंबर 1956"
      ],
      "a": 0,
      "e": "ओडिशा 1 अप्रैल 1936 को अलग प्रांत बना; इसी दिन को उत्कल दिवस भी मनाया जाता है। / Odisha became a separate province on 1 April 1936."
    },
    {
      "q": "Chilika Lake is best described as a: | चिलिका झील किस प्रकार की झील है?",
      "o": [
        "Freshwater lake / मीठे पानी की झील",
        "Brackish water lagoon / खारे-मीठे पानी की लैगून",
        "Glacial lake / हिमानी झील",
        "Artificial reservoir / कृत्रिम जलाशय"
      ],
      "a": 1,
      "e": "चिलिका खारे और मीठे पानी के मिश्रण वाली brackish-water lagoon है; इसे साधारण freshwater lake कहना सही नहीं। / Chilika is a brackish-water lagoon."
    },
    {
      "q": "The Kalinga War is commonly dated to: | कलिंग युद्ध सामान्यतः किस वर्ष माना जाता है?",
      "o": [
        "326 BCE / 326 ईसा पूर्व",
        "261 BCE / 261 ईसा पूर्व",
        "185 BCE / 185 ईसा पूर्व",
        "78 CE / 78 ईस्वी"
      ],
      "a": 1,
      "e": "कलिंग युद्ध सामान्यतः 261 ईसा पूर्व माना जाता है; इसके बाद अशोक के जीवन और नीति में बड़ा परिवर्तन आया। / The Kalinga War is commonly dated to 261 BCE."
    },
    {
      "q": "The ratio of two numbers is 3:5 and their sum is 64. Find the smaller number. | दो संख्याओं का अनुपात 3:5 है और योग 64 है। छोटी संख्या ज्ञात करें।",
      "o": [
        "18",
        "21",
        "24",
        "40"
      ],
      "a": 2,
      "e": "अनुपात 3:5 में कुल भाग 8 हैं। 64÷8=8 प्रति भाग; छोटी संख्या 3×8=24 है। / The smaller share is 3/8 of 64, which is 24."
    },
    {
      "q": "Find the next number: 2, 6, 12, 20, 30, __ | अगली संख्या ज्ञात करें।",
      "o": [
        "36",
        "40",
        "42",
        "44"
      ],
      "a": 2,
      "e": "श्रृंखला के पद n(n+1) हैं: 1×2=2, 2×3=6, …, 5×6=30; अगला 6×7=42 है। / The next term is 6×7=42."
    },
    {
      "q": "Find the simple interest on ₹2,000 at 5% per annum for 2 years. | ₹2,000 पर 5% वार्षिक दर से 2 वर्षों का साधारण ब्याज ज्ञात करें।",
      "o": [
        "₹100",
        "₹150",
        "₹200",
        "₹250"
      ],
      "a": 2,
      "e": "साधारण ब्याज = मूलधन×दर×समय÷100 = 2000×5×2÷100 = ₹200। / Using SI = PRT/100 gives ₹200."
    },
    {
      "q": "Who proposed the stages of moral development? | नैतिक विकास के चरणों का सिद्धांत किसने दिया?",
      "o": [
        "Lawrence Kohlberg / लॉरेंस कोहलबर्ग",
        "Jean Piaget / जीन पियाजे",
        "B. F. Skinner / बी. एफ. स्किनर",
        "Ivan Pavlov / इवान पावलॉव"
      ],
      "a": 0,
      "e": "लॉरेंस कोहलबर्ग ने नैतिक विकास के चरणों का सिद्धांत प्रस्तुत किया। / Lawrence Kohlberg proposed the stages of moral development."
    },
    {
      "q": "According to Vygotsky, the Zone of Proximal Development is the gap between: | वाइगोत्स्की के अनुसार निकटस्थ विकास क्षेत्र (ZPD) किन दो स्तरों के बीच का अंतर है?",
      "o": [
        "What a learner can do independently and with guidance / विद्यार्थी जो स्वयं कर सकता है और मार्गदर्शन से कर सकता है",
        "What a learner remembers and forgets / विद्यार्थी जो याद रखता और भूलता है",
        "Teaching time and break time / पढ़ाई और अवकाश का समय",
        "Physical growth and emotional growth / शारीरिक और भावनात्मक विकास"
      ],
      "a": 0,
      "e": "ZPD उस अंतर को दर्शाता है जो विद्यार्थी स्वतंत्र रूप से कर सकता है और सक्षम व्यक्ति के मार्गदर्शन या सहयोग से कर सकता है। / The ZPD is the gap between independent performance and performance with guidance or collaboration."
    },
    {
      "q": "Who proposed the stages of psychosocial development? | मनोसामाजिक विकास के चरणों का सिद्धांत किसने दिया?",
      "o": [
        "Erik Erikson / एरिक एरिक्सन",
        "Pavlov / पावलॉव",
        "Thorndike / थॉर्नडाइक",
        "Watson / वॉटसन"
      ],
      "a": 0,
      "e": "मनोसामाजिक विकास के चरणों का सिद्धांत एरिक एरिक्सन ने दिया। / Erikson proposed the stages of psychosocial development."
    },
    {
      "q": "Which educational thinker is associated with the idea of ‘learning by doing’? | ‘करके सीखने’ का विचार किस शिक्षाविद् से जुड़ा है?",
      "o": [
        "John Dewey / जॉन डेवी",
        "Freud / फ्रायड",
        "Kohlberg / कोहलबर्ग",
        "Skinner / स्किनर"
      ],
      "a": 0,
      "e": "‘Learning by doing’ जॉन डेवी के अनुभवात्मक/प्रयोगात्मक शिक्षा विचार से जुड़ा है। / Dewey emphasized learning through purposeful activity and experience."
    },
    {
      "q": "Which of the following is an example of intrinsic motivation? | निम्नलिखित में से आंतरिक प्रेरणा का उदाहरण कौन-सा है?",
      "o": [
        "Prize / पुरस्कार",
        "Curiosity / जिज्ञासा",
        "Fear / डर",
        "Money / पैसा"
      ],
      "a": 1,
      "e": "आंतरिक प्रेरणा में व्यक्ति रुचि या जिज्ञासा के कारण काम करता है, बाहरी पुरस्कार के लिए नहीं। / Curiosity is an intrinsic motive."
    },
    {
      "q": "What is the main purpose of diagnostic assessment? | निदानात्मक मूल्यांकन का मुख्य उद्देश्य क्या है?",
      "o": [
        "Rank / रैंक",
        "Learning difficulties / सीखने की कठिनाई",
        "Attendance / उपस्थिति",
        "Age / आयु"
      ],
      "a": 1,
      "e": "निदानात्मक मूल्यांकन विद्यार्थी की विशिष्ट सीखने की कठिनाइयों और उनके संभावित कारणों की पहचान करता है। / Diagnostic assessment identifies specific learning difficulties and their possible causes."
    },
    {
      "q": "What is scaffolding in teaching? | शिक्षण में स्कैफोल्डिंग (आधार-सहायता) क्या है?",
      "o": [
        "Temporary support that is gradually withdrawn / अस्थायी सहायता जिसे धीरे-धीरे कम किया जाता है",
        "Giving every answer directly / हर उत्तर सीधे बता देना",
        "Punishing mistakes / गलतियों पर दंड देना",
        "Removing all learning tasks / सभी सीखने के कार्य हटा देना"
      ],
      "a": 0,
      "e": "Scaffolding is temporary guidance or support that helps a learner complete a task and is gradually reduced as independence grows. / स्कैफोल्डिंग अस्थायी मार्गदर्शन है, जिसे विद्यार्थी की स्वतंत्र क्षमता बढ़ने पर धीरे-धीरे कम किया जाता है।"
    },
    {
      "q": "Which practice best supports an inclusive classroom? | कौन-सी पद्धति समावेशी कक्षा को सबसे अच्छा सहयोग देती है?",
      "o": [
        "Flexible methods / लचीली विधियाँ",
        "One method for all / सबके लिए एक विधि",
        "Exclusion / बहिष्कार",
        "Comparison / तुलना"
      ],
      "a": 0,
      "e": "समावेशी कक्षा में विविध जरूरतों के अनुसार लचीली शिक्षण विधियाँ, सामग्री और आवश्यक सहयोग अपनाए जाते हैं। / Inclusive classrooms adapt methods and support to diverse learner needs."
    },
    {
      "q": "Which learning skill is primarily affected by dyslexia? | डिस्लेक्सिया मुख्यतः किस अधिगम कौशल को प्रभावित करता है?",
      "o": [
        "Reading / पढ़ना",
        "Hearing / सुनना",
        "Walking / चलना",
        "Breathing / साँस"
      ],
      "a": 0,
      "e": "डिस्लेक्सिया मुख्यतः पढ़ने, शब्द पहचानने और decoding में कठिनाई से जुड़ा है। / Dyslexia primarily affects reading and word decoding."
    },
    {
      "q": "What does a child-centred curriculum primarily prioritise? | बाल-केंद्रित पाठ्यक्रम मुख्यतः किसे प्राथमिकता देता है?",
      "o": [
        "Learner needs / विद्यार्थी की जरूरतें",
        "Textbook only / केवल किताब",
        "Exam only / केवल परीक्षा",
        "Teacher comfort / शिक्षक सुविधा"
      ],
      "a": 0,
      "e": "बाल-केंद्रित पाठ्यक्रम विद्यार्थी की रुचियों, जरूरतों, क्षमताओं और सीखने की गति को प्राथमिकता देता है। / A child-centred curriculum prioritises learners’ interests, needs, abilities and pace."
    },
    {
      "q": "Which is the highest cognitive process in the revised Bloom’s taxonomy? | संशोधित ब्लूम वर्गीकरण में सर्वोच्च संज्ञानात्मक स्तर कौन-सा है?",
      "o": [
        "Remember / स्मरण",
        "Understand / समझ",
        "Evaluate / मूल्यांकन",
        "Create / सृजन"
      ],
      "a": 3,
      "e": "संशोधित Bloom taxonomy में ‘Create’ सर्वोच्च स्तर है, जहाँ विद्यार्थी नया विचार, योजना या उत्पाद बनाता है। / Create is the highest level in the revised Bloom taxonomy."
    },
    {
      "q": "What is typically included in a learner’s assessment portfolio? | विद्यार्थी के मूल्यांकन पोर्टफोलियो में सामान्यतः क्या शामिल होता है?",
      "o": [
        "Learner work over time / समय के साथ विद्यार्थी के कार्य",
        "Attendance only / केवल उपस्थिति",
        "Final marks / अंतिम अंक",
        "Fees / शुल्क"
      ],
      "a": 0,
      "e": "पोर्टफोलियो में विद्यार्थी के समय-समय पर किए गए कार्यों के नमूने होते हैं, जिनसे उसकी प्रगति और सीखने का विकास देखा जा सकता है। / A portfolio contains samples of a learner’s work collected over time."
    },
    {
      "q": "Which classroom activity is most likely to develop learners’ critical thinking? | कौन-सी कक्षा गतिविधि विद्यार्थियों में आलोचनात्मक चिंतन विकसित करने की सबसे अधिक संभावना रखती है?",
      "o": [
        "Open problem solving / खुले प्रश्नों का समाधान",
        "Rote copying / रटना",
        "Silence / चुप्पी",
        "Dictation only / केवल श्रुतलेख"
      ],
      "a": 0,
      "e": "Critical thinking develops when learners investigate open-ended problems, compare evidence, question assumptions and justify their conclusions. / जब विद्यार्थी खुले प्रश्नों की जाँच करते हैं, प्रमाणों की तुलना करते हैं, मान्यताओं पर सवाल उठाते हैं और अपने निष्कर्षों का कारण बताते हैं, तब आलोचनात्मक चिंतन विकसित होता है।"
    },
    {
      "q": "According to constructivist learning theory, how do learners develop knowledge? | रचनावादी अधिगम सिद्धांत के अनुसार विद्यार्थी ज्ञान का निर्माण कैसे करते हैं?",
      "o": [
        "Build knowledge through experience / अनुभव से ज्ञान बनाते हैं",
        "Only receive facts / तथ्य लेते हैं",
        "Only memorise / रटते हैं",
        "Avoid peers / साथियों से बचते हैं"
      ],
      "a": 0,
      "e": "रचनावादी दृष्टिकोण में विद्यार्थी पूर्वज्ञान, अनुभव और बातचीत के आधार पर सक्रिय रूप से अपना ज्ञान बनाते हैं। / Constructivist learners actively build knowledge through experience and prior understanding."
    },
    {
      "q": "Which combination best supports effective communication in a classroom? | कक्षा में प्रभावी संचार के लिए कौन-सा संयोजन सबसे अधिक सहायक है?",
      "o": [
        "Clear language and feedback / स्पष्ट भाषा व प्रतिक्रिया",
        "Difficult words / कठिन शब्द",
        "One-way talk / एकतरफा बात",
        "Ignore questions / प्रश्न अनदेखा"
      ],
      "a": 0,
      "e": "प्रभावी कक्षा संचार के लिए स्पष्ट भाषा, ध्यानपूर्वक सुनना, प्रश्न पूछने का अवसर और उपयोगी feedback जरूरी हैं। / Effective classroom communication needs clarity, listening and feedback."
    },
    {
      "q": "Choose the correct article to complete the sentence: ‘___ honest person’. | वाक्य पूरा करने के लिए सही आर्टिकल चुनें: ‘___ honest person’।",
      "o": [
        "a",
        "an",
        "the",
        "no article / कोई नहीं"
      ],
      "a": 1,
      "e": "‘Honest’ में h मौन है और शब्द की शुरुआत vowel sound से होती है, इसलिए ‘an honest person’ सही है। / Use ‘an’ before the vowel sound in honest."
    },
    {
      "q": "What is the simple past tense of the verb ‘teach’? | ‘Teach’ क्रिया का सामान्य भूतकाल क्या है?",
      "o": [
        "Teached",
        "Taught",
        "Teaching",
        "Teaches"
      ],
      "a": 1,
      "e": "‘Teach’ का irregular past tense ‘taught’ है; ‘teached’ मानक रूप नहीं है। / The past tense of teach is taught."
    },
    {
      "q": "Which word is the antonym of ‘ancient’? | ‘Ancient’ शब्द का विलोम कौन-सा है?",
      "o": [
        "Old / पुराना",
        "Modern / आधुनिक",
        "Historic / ऐतिहासिक",
        "Early / प्रारंभिक"
      ],
      "a": 1,
      "e": "‘Ancient’ का अर्थ प्राचीन है; इसका विलोम ‘modern’ यानी आधुनिक है। / Modern is the antonym of ancient."
    },
    {
      "q": "Which word is the adjective in the phrase ‘clever child’? | ‘Clever child’ वाक्यांश में विशेषण कौन-सा शब्द है?",
      "o": [
        "Clever",
        "Child",
        "The",
        "None / कोई नहीं"
      ],
      "a": 0,
      "e": "‘Clever’ शब्द ‘child’ की विशेषता बताता है, इसलिए यह adjective (विशेषण) है। / Clever describes the noun child."
    },
    {
      "q": "Which sentence is correctly punctuated as a direct question? | सीधा प्रश्न होने के कारण किस वाक्य में सही विराम-चिह्न लगा है?",
      "o": [
        "Where are you going.",
        "Where are you going?",
        "Where, are you going?",
        "Where are you going!"
      ],
      "a": 1,
      "e": "यह सीधा प्रश्न है, इसलिए अंत में question mark (?) लगेगा: ‘Where are you going?’ / A direct question ends with a question mark."
    },
    {
      "q": "What is the correct plural form of the noun ‘mouse’? | ‘Mouse’ संज्ञा का सही बहुवचन रूप क्या है?",
      "o": [
        "Mouses",
        "Mice",
        "Mices",
        "Mouse"
      ],
      "a": 1,
      "e": "‘Mouse’ का irregular plural ‘mice’ है; ‘mouses’ सामान्य बहुवचन नहीं है। / The plural of mouse is mice."
    },
    {
      "q": "Choose the correct preposition: ‘The book is ___ the table.’ | सही संबंधसूचक अव्यय चुनें: ‘The book is ___ the table.’",
      "o": [
        "in",
        "on",
        "at",
        "by"
      ],
      "a": 1,
      "e": "किताब मेज की सतह पर रखी है, इसलिए सही preposition ‘on’ है। / Use ‘on’ for something resting on a surface."
    },
    {
      "q": "A group of words containing a subject and a verb, forming part of a sentence, is called a: | वाक्य के उस शब्द-समूह को क्या कहते हैं जिसमें कर्ता और क्रिया हो तथा जो वाक्य का भाग हो?",
      "o": [
        "Clause / उपवाक्य",
        "Letter / अक्षर",
        "Syllable / अक्षरांश",
        "Sound / ध्वनि"
      ],
      "a": 0,
      "e": "कर्ता और क्रिया वाला ऐसा शब्द-समूह जो वाक्य का भाग हो, clause (उपवाक्य) कहलाता है। / A clause is a group of words containing a subject and a verb that forms part of a sentence."
    },
    {
      "q": "Which word is closest in meaning to ‘rapid’? | ‘Rapid’ शब्द के अर्थ के सबसे निकट कौन-सा शब्द है?",
      "o": [
        "Slow / धीमा",
        "Quick / तेज",
        "Weak / कमजोर",
        "Late / देर"
      ],
      "a": 1,
      "e": "‘Rapid’ का अर्थ तेज़ या शीघ्र है; इसका समानार्थी ‘quick’ है। / Quick is a synonym of rapid."
    },
    {
      "q": "Which of the following words is a conjunction? | निम्नलिखित में से कौन-सा शब्द समुच्चयबोधक अव्यय है?",
      "o": [
        "Beautiful",
        "And",
        "Quickly",
        "Under"
      ],
      "a": 1,
      "e": "“And” is a coordinating conjunction. It joins words, phrases or clauses, for example, “Ravi and Sita”. / “And” समुच्चयबोधक अव्यय है। यह शब्दों, पदबंधों या उपवाक्यों को जोड़ता है, जैसे “Ravi and Sita”।"
    },
    {
      "q": "Choose the correct passive-voice form of ‘The teacher praised Ravi.’ | ‘The teacher praised Ravi’ का सही कर्मवाच्य रूप चुनें?",
      "o": [
        "Ravi praised teacher.",
        "Ravi was praised by the teacher.",
        "Teacher was praised Ravi.",
        "Ravi is praise."
      ],
      "a": 1,
      "e": "कर्मवाच्य में ‘Ravi’ subject बनता है: ‘Ravi was praised by the teacher.’ / The object becomes the subject in the passive sentence."
    },
    {
      "q": "Who is widely honoured as the Adikabi (first poet) of Odia literature? | ओड़िया साहित्य में ‘आदिकवि’ के रूप में किसे व्यापक रूप से सम्मानित किया जाता है?",
      "o": [
        "Sarala Das / सारला दास",
        "Upendra Bhanja / उपेन्द्र भंज",
        "Gangadhar Meher / गंगाधर मेहेर",
        "Fakir Mohan / फकीर मोहन"
      ],
      "a": 0,
      "e": "Sarala Das is honoured as Adikabi of Odia literature. His 15th-century Odia Mahabharata helped establish Odia as a major literary language. / सारला दास ओड़िया साहित्य के आदिकवि माने जाते हैं। उनके 15वीं शताब्दी के ओड़िया महाभारत ने ओड़िया साहित्यिक भाषा को समृद्ध किया।"
    },
    {
      "q": "The historical development of the Odia script is traced primarily to which ancient script tradition? | ओड़िया लिपि का ऐतिहासिक विकास मुख्यतः किस प्राचीन लिपि परंपरा से माना जाता है?",
      "o": [
        "Brahmi / ब्राह्मी",
        "Roman / रोमन",
        "Arabic / अरबी",
        "Persian / फ़ारसी"
      ],
      "a": 0,
      "e": "Odia script developed from the eastern branch of the Brahmi script tradition, through historical regional scripts. / ओड़िया लिपि ब्राह्मी लिपि की पूर्वी शाखा से विकसित हुई और समय के साथ क्षेत्रीय लिपियों का रूप लेती गई।"
    },
    {
      "q": "Author of Chha Mana Atha Guntha? | छ माण आठ गुंठ के लेखक?",
      "o": [
        "Sarala Das / सारला दास",
        "Fakir Mohan Senapati / फकीर मोहन सेनापति",
        "Radhanath Ray / राधानाथ राय",
        "Gopabandhu Das / गोपबंधु दास"
      ],
      "a": 1,
      "e": "‘ଛ ମାଣ ଆଠ ଗୁଣ୍ଠ’ (Chha Mana Atha Guntha) के लेखक फकीर मोहन सेनापति हैं। / Fakir Mohan Senapati wrote Chha Mana Atha Guntha."
    },
    {
      "q": "Which Odia word means ‘water’? | ओड़िया भाषा में ‘पानी’ के लिए कौन-सा शब्द प्रयोग होता है?",
      "o": [
        "ଜଳ",
        "ଅଗ୍ନି",
        "ବାୟୁ",
        "ମାଟି"
      ],
      "a": 0,
      "e": "ओड़िया में ‘ଜଳ’ का अर्थ पानी (water) है। / ‘Jala’ means water in Odia."
    },
    {
      "q": "Which festival in Odisha is famous for the chariot procession of Lord Jagannath? | ओडिशा में भगवान जगन्नाथ की रथयात्रा के लिए कौन-सा त्योहार प्रसिद्ध है?",
      "o": [
        "Raja Parba / रज पर्व",
        "Rath Yatra / रथयात्रा",
        "Nuakhai / नुआखाई",
        "Makar / मकर"
      ],
      "a": 1,
      "e": "रथ यात्रा भगवान जगन्नाथ, बलभद्र और सुभद्रा के रथों से जुड़ा ओडिशा का प्रसिद्ध त्योहार है। / Rath Yatra is Odisha’s famous chariot festival associated with Lord Jagannath."
    },
    {
      "q": "What is three-fourths (3/4) of 200? | 200 का तीन-चौथाई (3/4) कितना होगा?",
      "o": [
        "100",
        "125",
        "150",
        "175"
      ],
      "a": 2,
      "e": "Three-fourths of 200 = (3 ÷ 4) × 200 = 150. / 200 का तीन-चौथाई = (3 ÷ 4) × 200 = 150।"
    },
    {
      "q": "If 15% of a number is 45, what is the number? | यदि किसी संख्या का 15% = 45 है, तो वह संख्या कितनी है?",
      "o": [
        "250",
        "275",
        "300",
        "350"
      ],
      "a": 2,
      "e": "यदि किसी संख्या का 15% = 45 है, तो संख्या = 45×100÷15 = 300। / The number is 45 ÷ 0.15 = 300."
    },
    {
      "q": "What is the perimeter of a square whose side is 9 cm? | 9 सेमी भुजा वाले वर्ग का परिमाप कितना है?",
      "o": [
        "18 cm",
        "27 cm",
        "36 cm",
        "81 cm"
      ],
      "a": 2,
      "e": "वर्ग का परिमाप = 4×भुजा = 4×9 = 36 सेमी। / A square’s perimeter is 4 times its side: 36 cm."
    },
    {
      "q": "What is the area of a rectangle with length 12 cm and breadth 5 cm? | 12 सेमी लंबाई और 5 सेमी चौड़ाई वाले आयत का क्षेत्रफल कितना है?",
      "o": [
        "17 cm²",
        "34 cm²",
        "60 cm²",
        "120 cm²"
      ],
      "a": 2,
      "e": "आयत का क्षेत्रफल = लंबाई×चौड़ाई = 12×5 = 60 वर्ग सेमी। / Rectangle area is 12×5 = 60 cm²."
    },
    {
      "q": "What is the arithmetic mean of 6, 8, 10 and 12? | 6, 8, 10 और 12 का अंकगणितीय औसत कितना है?",
      "o": [
        "8",
        "9",
        "10",
        "11"
      ],
      "a": 1,
      "e": "Average = (6+8+10+12) ÷ 4 = 36 ÷ 4 = 9. / औसत = (6+8+10+12) ÷ 4 = 36 ÷ 4 = 9।"
    },
    {
      "q": "A class starts at 9:35 a.m. and ends at 12:10 p.m. How long is the class? | कक्षा सुबह 9:35 बजे शुरू होकर दोपहर 12:10 बजे समाप्त होती है। कक्षा की अवधि कितनी है?",
      "o": [
        "2 hours 25 minutes / 2 घंटे 25 मिनट",
        "2 hours 35 minutes / 2 घंटे 35 मिनट",
        "2 hours 45 minutes / 2 घंटे 45 मिनट",
        "3 hours 5 minutes / 3 घंटे 5 मिनट"
      ],
      "a": 1,
      "e": "From 9:35 to 10:00 is 25 minutes, then 2 hours to 12:00 and 10 more minutes: total 2 hours 35 minutes. / 9:35 से 10:00 तक 25 मिनट, फिर 12:00 तक 2 घंटे और 10 मिनट; कुल 2 घंटे 35 मिनट।"
    },
    {
      "q": "What is the highest common factor (HCF) of 18 and 24? | 18 और 24 का महत्तम समापवर्तक (म.स.प.) कितना है?",
      "o": [
        "3",
        "6",
        "9",
        "12"
      ],
      "a": 1,
      "e": "The common factors of 18 and 24 are 1, 2, 3 and 6. The greatest is 6, so HCF = 6. / 18 और 24 के समान भाजक 1, 2, 3 और 6 हैं। इनमें सबसे बड़ा 6 है, इसलिए म.स.प. = 6।"
    },
    {
      "q": "What is the least common multiple (LCM) of 6 and 8? | 6 और 8 का लघुत्तम समापवर्त्य (ल.स.प.) कितना है?",
      "o": [
        "12",
        "18",
        "24",
        "48"
      ],
      "a": 2,
      "e": "6 और 8 का सबसे छोटा साझा गुणज 24 है; इसलिए ल.स.प. 24 है। / The least common multiple of 6 and 8 is 24."
    },
    {
      "q": "An item is bought for ₹400 and sold for ₹460. What is the profit percentage? | एक वस्तु ₹400 में खरीदकर ₹460 में बेची गई। लाभ प्रतिशत कितना है?",
      "o": [
        "10%",
        "12%",
        "15%",
        "20%"
      ],
      "a": 2,
      "e": "लाभ = ₹460−₹400 = ₹60। लाभ प्रतिशत = 60÷400×100 = 15%। / Profit is ₹60, so profit percentage is 15%."
    },
    {
      "q": "Express 0.625 as a fraction in its simplest form. | 0.625 को सरलतम रूप में भिन्न के रूप में लिखें।",
      "o": [
        "1/2",
        "5/8",
        "3/5",
        "7/8"
      ],
      "a": 1,
      "e": "0.625 = 625/1000। अंश और हर को 125 से भाग देने पर 5/8 मिलता है। / 0.625 simplifies to 5/8."
    },
    {
      "q": "Using the laws of exponents, what is the value of 2³ × 2²? | घातांक के नियमों का उपयोग करके 2³ × 2² का मान ज्ञात करें।",
      "o": [
        "16",
        "24",
        "32",
        "64"
      ],
      "a": 2,
      "e": "समान आधार की घातों को गुणा करते समय घातें जोड़ते हैं: 2³×2² = 2⁵ = 32। / Add exponents for the same base: 2⁵ = 32."
    },
    {
      "q": "What is an angle measuring exactly 90° called? | ठीक 90° माप वाले कोण को क्या कहते हैं?",
      "o": [
        "Acute / न्यून कोण",
        "Right / समकोण",
        "Obtuse / अधिक कोण",
        "Straight / ऋजु कोण"
      ],
      "a": 1,
      "e": "90° का कोण समकोण (right angle) कहलाता है। / An angle of 90 degrees is a right angle."
    },
    {
      "q": "Solve the equation x + 7 = 19. What is the value of x? | समीकरण x + 7 = 19 को हल करें। x का मान क्या है?",
      "o": [
        "10",
        "11",
        "12",
        "13"
      ],
      "a": 2,
      "e": "Subtract 7 from both sides: x = 19 − 7 = 12. / दोनों पक्षों से 7 घटाएँ: x = 19 − 7 = 12।"
    },
    {
      "q": "At standard atmospheric pressure at sea level, what is the boiling point of pure water? | समुद्र तल पर मानक वायुमंडलीय दबाव में शुद्ध पानी का क्वथनांक कितना होता है?",
      "o": [
        "0°C",
        "50°C",
        "100°C",
        "150°C"
      ],
      "a": 2,
      "e": "At standard atmospheric pressure (about 1 atmosphere), pure water boils at 100°C. / मानक वायुमंडलीय दबाव (लगभग 1 वायुमंडल) पर शुद्ध पानी 100°C पर उबलता है।"
    },
    {
      "q": "Which green pigment absorbs light for photosynthesis? | प्रकाश संश्लेषण के लिए प्रकाश कौन-सा हरा वर्णक अवशोषित करता है?",
      "o": [
        "Haemoglobin / हीमोग्लोबिन",
        "Chlorophyll / क्लोरोफिल",
        "Melanin / मेलेनिन",
        "Keratin / केराटिन"
      ],
      "a": 1,
      "e": "क्लोरोफिल पत्तियों में पाया जाने वाला हरा वर्णक है जो प्रकाश ऊर्जा को अवशोषित करता है। / Chlorophyll is the green pigment that absorbs light energy for photosynthesis."
    },
    {
      "q": "Which leaf structures mainly allow gas exchange? | पत्तियों में गैसों का आदान-प्रदान मुख्यतः किन संरचनाओं से होता है?",
      "o": [
        "Stomata / रंध्र",
        "Root caps / मूल-टोपी",
        "Petals / पंखुड़ियाँ",
        "Veins only / केवल शिराएँ"
      ],
      "a": 0,
      "e": "रंध्र (stomata) पत्तियों की सतह पर छोटे छिद्र होते हैं जिनसे गैसों का आदान-प्रदान और जलवाष्प का निकलना होता है। / Stomata are pores that enable gas exchange and water-vapour loss."
    },
    {
      "q": "How many chambers are present in the human heart? | मानव हृदय में कुल कितने कक्ष होते हैं?",
      "o": [
        "2",
        "3",
        "4",
        "5"
      ],
      "a": 2,
      "e": "मानव हृदय में चार कक्ष होते हैं—दो atria (आलिंद) और दो ventricles (निलय)। / The human heart has four chambers."
    },
    {
      "q": "Which vitamin can be synthesised in human skin when it is exposed to sunlight? | सूर्य के प्रकाश के संपर्क में आने पर मानव त्वचा में कौन-सा विटामिन बन सकता है?",
      "o": [
        "A",
        "B12",
        "C",
        "D"
      ],
      "a": 3,
      "e": "त्वचा में सूर्य के UVB प्रकाश की मदद से विटामिन D बनता है। / UVB exposure enables vitamin D synthesis in the skin."
    },
    {
      "q": "What is the structural and functional unit of the human kidney? | मानव गुर्दे की संरचनात्मक और क्रियात्मक इकाई क्या है?",
      "o": [
        "Neuron / न्यूरॉन",
        "Nephron / नेफ्रॉन",
        "Alveolus / वायुकोष्ठ",
        "Villus / रसांकुर"
      ],
      "a": 1,
      "e": "A nephron is the microscopic structural and functional unit of the kidney. It filters blood and helps form urine. / नेफ्रॉन गुर्दे की सूक्ष्म संरचनात्मक और क्रियात्मक इकाई है। यह रक्त को छानने और मूत्र बनाने में मदद करता है।"
    },
    {
      "q": "Which force pulls objects toward the centre of the Earth? | कौन-सा बल वस्तुओं को पृथ्वी के केंद्र की ओर खींचता है?",
      "o": [
        "Friction / घर्षण",
        "Magnetism / चुंबकत्व",
        "Gravity / गुरुत्वाकर्षण",
        "Pressure / दबाव"
      ],
      "a": 2,
      "e": "गुरुत्वाकर्षण बल पृथ्वी के द्रव्यमान के कारण वस्तुओं को पृथ्वी के केंद्र की ओर खींचता है। / Gravity attracts objects toward Earth’s centre."
    },
    {
      "q": "Which of the following is a renewable source of energy? | निम्नलिखित में से कौन-सा ऊर्जा का नवीकरणीय स्रोत है?",
      "o": [
        "Coal / कोयला",
        "Petroleum / पेट्रोलियम",
        "Solar energy / सौर ऊर्जा",
        "Natural gas / प्राकृतिक गैस"
      ],
      "a": 2,
      "e": "सौर ऊर्जा नवीकरणीय है क्योंकि सूर्य से ऊर्जा लगातार मिलती रहती है; कोयला और पेट्रोलियम सीमित जीवाश्म ईंधन हैं। / Solar energy is renewable."
    },
    {
      "q": "Which type of blood cell helps the body fight infections? | किस प्रकार की रक्त कोशिकाएँ शरीर को संक्रमण से लड़ने में सहायता करती हैं?",
      "o": [
        "Red cells / लाल कोशिकाएँ",
        "White cells / श्वेत कोशिकाएँ",
        "Platelets / प्लेटलेट्स",
        "Plasma / प्लाज़्मा"
      ],
      "a": 1,
      "e": "श्वेत रक्त कोशिकाएँ (WBCs) प्रतिरक्षा प्रणाली का हिस्सा हैं और संक्रमण से लड़ती हैं। / White blood cells help defend the body against infection."
    },
    {
      "q": "In which district of Odisha is Similipal National Park located? | ओडिशा के किस जिले में सिमिलिपाल राष्ट्रीय उद्यान स्थित है?",
      "o": [
        "Mayurbhanj / मयूरभंज",
        "Ganjam / गंजाम",
        "Koraput / कोरापुट",
        "Khurda / खुर्दा"
      ],
      "a": 0,
      "e": "सिमिलिपाल राष्ट्रीय उद्यान ओडिशा के मयूरभंज जिले में स्थित है। / Similipal National Park is in Mayurbhanj district."
    },
    {
      "q": "In which city of Odisha is the Lingaraj Temple located? | ओडिशा के किस शहर में लिंगराज मंदिर स्थित है?",
      "o": [
        "Puri / पुरी",
        "Bhubaneswar / भुवनेश्वर",
        "Konark / कोणार्क",
        "Sambalpur / संबलपुर"
      ],
      "a": 1,
      "e": "लिंगराज मंदिर ओडिशा की राजधानी भुवनेश्वर में स्थित प्रसिद्ध शिव मंदिर है। / Lingaraj Temple is in Bhubaneswar."
    },
    {
      "q": "Which is the highest peak in Odisha? | ओडिशा की सबसे ऊँची चोटी कौन-सी है?",
      "o": [
        "Deomali / देवमाली",
        "Mahendragiri / महेंद्रगिरि",
        "Malayagiri / मलयगिरि",
        "Niyamgiri / नियमगिरि"
      ],
      "a": 0,
      "e": "Deomali in Koraput district is Odisha’s highest peak. / କୋରାପୁଟ ଜିଲ୍ଲାର ଦେଓମାଳି ଓଡ଼ିଶାର ସର୍ବୋଚ୍ଚ ଶୃଙ୍ଗ।"
    },
    {
      "q": "Which flower is the officially designated state flower of Odisha? | ओडिशा का आधिकारिक राजकीय पुष्प कौन-सा है?",
      "o": [
        "Lotus / कमल",
        "Ashoka / अशोक",
        "Rose / गुलाब",
        "Jasmine / चमेली"
      ],
      "a": 1,
      "e": "Odisha's state flower is Ashoka (Saraca asoca). / ओडिशा का राजकीय पुष्प अशोक (Saraca asoca) है।"
    },
    {
      "q": "Which animal is the officially designated state animal of Odisha? | ओडिशा का आधिकारिक राजकीय पशु कौन-सा है?",
      "o": [
        "Sambar deer / सांभर हिरण",
        "Tiger / बाघ",
        "Elephant / हाथी",
        "Blackbuck / काला हिरण"
      ],
      "a": 0,
      "e": "ओडिशा का राजकीय पशु सांभर हिरण है। / The sambar deer is Odisha's state animal."
    },
    {
      "q": "Which bird is the officially designated state bird of Odisha? | ओडिशा का आधिकारिक राजकीय पक्षी कौन-सा है?",
      "o": [
        "Peacock / मोर",
        "Indian roller / नीलकंठ",
        "Parrot / तोता",
        "Sarus crane / सारस"
      ],
      "a": 1,
      "e": "ओडिशा का राजकीय पक्षी Indian roller (नीलकंठ) है। / The Indian roller is Odisha's state bird."
    },
    {
      "q": "Near which city are the Udayagiri and Khandagiri caves located? | उदयगिरि और खंडगिरि की गुफाएँ किस शहर के पास स्थित हैं?",
      "o": [
        "Cuttack / कटक",
        "Bhubaneswar / भुवनेश्वर",
        "Puri / पुरी",
        "Jeypore / जयपुर"
      ],
      "a": 1,
      "e": "उदयगिरि और खंडगिरि की ऐतिहासिक गुफाएँ भुवनेश्वर के पास स्थित हैं। / The caves are near Bhubaneswar."
    },
    {
      "q": "Bali Jatra, the traditional maritime trade fair, is most closely associated with which Odisha city? | पारंपरिक समुद्री व्यापार मेले बाली यात्रा का संबंध ओडिशा के किस शहर से है?",
      "o": [
        "Cuttack / कटक",
        "Rourkela / राउरकेला",
        "Puri / पुरी",
        "Baripada / बारीपदा"
      ],
      "a": 0,
      "e": "बाली यात्रा ओडिशा के कटक शहर में महानदी के तट पर आयोजित प्रसिद्ध उत्सव है। / Bali Jatra is associated with Cuttack."
    },
    {
      "q": "Which is one of the principal rivers flowing through Odisha? | ओडिशा से होकर बहने वाली प्रमुख नदियों में से एक कौन-सी है?",
      "o": [
        "Mahanadi / महानदी",
        "Yamuna / यमुना",
        "Tapti / ताप्ती",
        "Sabarmati / साबरमती"
      ],
      "a": 0,
      "e": "महानदी ओडिशा की प्रमुख नदी है और राज्य के जल संसाधनों में महत्वपूर्ण भूमिका निभाती है। / The Mahanadi is a major river of Odisha."
    },
    {
      "q": "Which Eastern Ganga dynasty ruler commissioned the Konark Sun Temple? | पूर्वी गंग वंश के किस शासक ने कोणार्क सूर्य मंदिर का निर्माण करवाया था?",
      "o": [
        "Chodaganga / चोडगंग",
        "Narasimhadeva I / नरसिंहदेव प्रथम",
        "Kapilendra / कपिलेंद्र",
        "Purushottama / पुरुषोत्तम"
      ],
      "a": 1,
      "e": "कोणार्क सूर्य मंदिर का निर्माण पूर्वी गंग वंश के राजा नरसिंहदेव प्रथम के शासनकाल में हुआ था। / Narasimhadeva I commissioned the Konark Sun Temple."
    },
    {
      "q": "The Paika Rebellion of 1817 in Odisha was directed against which ruling power? | ओडिशा में 1817 का पाइका विद्रोह किस शासक शक्ति के विरुद्ध था?",
      "o": [
        "British rule / ब्रिटिश शासन",
        "Mughal rule / मुगल शासन",
        "Portuguese / पुर्तगाली",
        "French / फ्रांसीसी"
      ],
      "a": 0,
      "e": "1817 का पाइका विद्रोह ब्रिटिश ईस्ट इंडिया कंपनी के शासन और उसकी नीतियों के विरुद्ध हुआ था। / The Paika Rebellion resisted British rule."
    },
    {
      "q": "Which prominent Odia leader is honoured with the title ‘Utkal Gourav’? | किस प्रमुख ओड़िया नेता को ‘उत्कल गौरव’ की उपाधि से सम्मानित किया जाता है?",
      "o": [
        "Madhusudan Das / मधुसूदन दास",
        "Gopabandhu Das / गोपबंधु दास",
        "Biju Patnaik / बीजू पटनायक",
        "Harekrushna Mahatab / हरेकृष्ण महताब"
      ],
      "a": 0,
      "e": "मधुसूदन दास को ‘उत्कल गौरव’ कहा जाता है; वे ओडिशा के अलग प्रांत बनने के आंदोलन के प्रमुख नेता थे। / Madhusudan Das is known as Utkal Gourav."
    },
    {
      "q": "Which mineral is an important resource in Odisha’s mining and steel industries? | ओडिशा के खनन और इस्पात उद्योगों में कौन-सा खनिज महत्वपूर्ण है?",
      "o": [
        "Iron ore / लौह अयस्क",
        "Petroleum / पेट्रोलियम",
        "Diamond only / केवल हीरा",
        "Natural gas / प्राकृतिक गैस"
      ],
      "a": 0,
      "e": "ओडिशा लौह अयस्क के बड़े भंडारों के लिए जाना जाता है; खनन राज्य के औद्योगिक क्षेत्र का महत्वपूर्ण हिस्सा है। / Iron ore is a major mineral resource of Odisha."
    },
    {
      "q": "Which Odisha city is widely known for its integrated steel plant? | ओडिशा का कौन-सा शहर अपने एकीकृत इस्पात संयंत्र के लिए प्रसिद्ध है?",
      "o": [
        "Rourkela / राउरकेला",
        "Puri / पुरी",
        "Kendrapara / केंद्रापड़ा",
        "Baripada / बारीपदा"
      ],
      "a": 0,
      "e": "राउरकेला ओडिशा का प्रमुख इस्पात नगर है और यहाँ Rourkela Steel Plant स्थित है। / Rourkela is known for its steel plant."
    },
    {
      "q": "In which city is the Odisha Legislative Assembly located? | ओडिशा विधानसभा किस शहर में स्थित है?",
      "o": [
        "Cuttack / कटक",
        "Bhubaneswar / भुवनेश्वर",
        "Puri / पुरी",
        "Sambalpur / संबलपुर"
      ],
      "a": 1,
      "e": "ओडिशा की विधान सभा राज्य की राजधानी भुवनेश्वर में स्थित है। / The Odisha Legislative Assembly is in Bhubaneswar."
    },
    {
      "q": "On which date is Utkal Dibasa (Odisha Day) celebrated every year? | उत्कल दिवस (ओडिशा दिवस) हर वर्ष किस तारीख को मनाया जाता है?",
      "o": [
        "1 April / 1 अप्रैल",
        "15 August / 15 अगस्त",
        "26 January / 26 जनवरी",
        "2 October / 2 अक्टूबर"
      ],
      "a": 0,
      "e": "उत्कल दिवस 1 अप्रैल को मनाया जाता है, क्योंकि इसी दिन 1936 में ओडिशा अलग प्रांत बना था। / Utkal Dibasa marks Odisha's formation on 1 April 1936."
    },
    {
      "q": "In which district of Odisha is the Tara Tarini Temple situated? | ओडिशा के किस जिले में तारा तारिणी मंदिर स्थित है?",
      "o": [
        "Ganjam / गंजाम",
        "Mayurbhanj / मयूरभंज",
        "Sundargarh / सुंदरगढ़",
        "Balangir / बलांगीर"
      ],
      "a": 0,
      "e": "तारा तारिणी मंदिर ओडिशा के गंजाम जिले में स्थित है। / Tara Tarini Temple is in Ganjam district."
    },
    {
      "q": "Which traditional folk dance is especially associated with western Odisha? | कौन-सा पारंपरिक लोकनृत्य विशेष रूप से पश्चिमी ओडिशा से जुड़ा है?",
      "o": [
        "Ghumura / घुमुरा",
        "Bharatanatyam / भरतनाट्यम",
        "Kathakali / कथकली",
        "Bihu / बिहू"
      ],
      "a": 0,
      "e": "घुमुरा पश्चिमी ओडिशा, विशेषकर कालाहांडी क्षेत्र, से जुड़ा पारंपरिक लोकनृत्य है। / Ghumura is a traditional dance of western Odisha."
    },
    {
      "q": "In which city is the famous Shri Jagannath Temple of Odisha located? | ओडिशा का प्रसिद्ध श्री जगन्नाथ मंदिर किस शहर में स्थित है?",
      "o": [
        "Puri / पुरी",
        "Cuttack / कटक",
        "Sambalpur / संबलपुर",
        "Balasore / बालासोर"
      ],
      "a": 0,
      "e": "प्रसिद्ध श्री जगन्नाथ मंदिर ओडिशा के पुरी शहर में स्थित है। / The famous Jagannath Temple is located in Puri, Odisha."
    },
    {
      "q": "According to Piaget, the concrete operational stage generally occurs at which age? | पियाजे के अनुसार मूर्त संक्रियात्मक अवस्था सामान्यतः किस आयु में होती है?",
      "o": [
        "2–7 years / 2–7 वर्ष",
        "7–11 years / 7–11 वर्ष",
        "11–15 years / 11–15 वर्ष",
        "Birth–2 years / जन्म–2 वर्ष"
      ],
      "a": 1,
      "e": "Piaget placed this stage at approximately 7–11 years. / पियाजे ने यह अवस्था लगभग 7–11 वर्ष मानी।"
    },
    {
      "q": "What does the hidden curriculum refer to? | छिपा हुआ पाठ्यक्रम (Hidden Curriculum) किसे कहते हैं?",
      "o": [
        "Only topics listed in textbooks / केवल पाठ्यपुस्तक के विषय",
        "Unwritten values and behaviours learned through school culture / विद्यालयी संस्कृति से सीखे जाने वाले अलिखित मूल्य और व्यवहार",
        "The official examination timetable / आधिकारिक परीक्षा समय-सारणी",
        "A list of cancelled lessons / रद्द पाठों की सूची"
      ],
      "a": 1,
      "e": "The hidden curriculum consists of implicit values, norms and behaviours learners pick up through school routines and culture. / छिपा पाठ्यक्रम उन अप्रत्यक्ष मूल्यों, नियमों और व्यवहारों से बनता है जिन्हें विद्यार्थी विद्यालयी वातावरण से सीखते हैं।"
    },
    {
      "q": "What is action research in education? | शिक्षा में क्रियात्मक अनुसंधान (Action Research) क्या है?",
      "o": [
        "A teacher’s systematic inquiry to improve practice / शिक्षण सुधारने के लिए शिक्षक की व्यवस्थित जाँच",
        "A national population census / राष्ट्रीय जनगणना",
        "A fixed annual examination / निश्चित वार्षिक परीक्षा",
        "Memorising a textbook / पाठ्यपुस्तक रटना"
      ],
      "a": 0,
      "e": "Action research is a systematic, reflective inquiry by educators into their own practice to solve local problems and improve learning. / क्रियात्मक अनुसंधान में शिक्षक अपनी शिक्षण-प्रक्रिया की व्यवस्थित जाँच करके स्थानीय समस्याओं का समाधान और अधिगम सुधारते हैं।"
    },
    {
      "q": "What is universal design for learning (UDL) intended to do? | अधिगम के लिए सार्वभौमिक अभिकल्प (UDL) का उद्देश्य क्या है?",
      "o": [
        "Use one fixed method for everyone / सभी के लिए एक ही तरीका",
        "Provide flexible ways to access, engage with and show learning / सीखने, भाग लेने और ज्ञान दिखाने के लचीले तरीके देना",
        "Remove learning goals / सीखने के लक्ष्य हटाना",
        "Assess only through one written test / केवल एक लिखित परीक्षा से आकलन"
      ],
      "a": 1,
      "e": "UDL plans flexible options for representation, engagement and action or expression so diverse learners can participate. / UDL विविध विद्यार्थियों की भागीदारी के लिए विषय समझने, जुड़ने और सीख दिखाने के लचीले विकल्प देता है।"
    },
    {
      "q": "Which is an example of extrinsic motivation? | बाह्य अभिप्रेरणा का उदाहरण कौन-सा है?",
      "o": [
        "Reading from curiosity / जिज्ञासा से पढ़ना",
        "Practising for personal enjoyment / आनंद के लिए अभ्यास करना",
        "Studying to earn a prize / पुरस्कार पाने के लिए पढ़ना",
        "Solving a puzzle for satisfaction / संतुष्टि के लिए पहेली हल करना"
      ],
      "a": 2,
      "e": "Extrinsic motivation is driven by an external outcome, such as a prize or reward. / बाह्य अभिप्रेरणा किसी बाहरी परिणाम, जैसे पुरस्कार, से प्रेरित होती है।"
    },
    {
      "q": "Which teaching method encourages learners to discover answers through investigation? | कौन-सी शिक्षण विधि विद्यार्थियों को खोज और जाँच से उत्तर पाने के लिए प्रेरित करती है?",
      "o": [
        "Lecture method / व्याख्यान विधि",
        "Inquiry-based learning / अन्वेषण आधारित अधिगम",
        "Dictation / श्रुतलेख",
        "Rote memorisation / रटकर याद करना"
      ],
      "a": 1,
      "e": "Inquiry-based learning develops curiosity, questioning and evidence-based thinking. / अन्वेषण आधारित अधिगम जिज्ञासा, प्रश्न पूछने और प्रमाण के आधार पर सोचने को बढ़ाता है।",
      "practiceSection": "pedagogy"
    },
    {
      "q": "In Piaget’s theory, object permanence develops mainly during which stage? | पियाजे के सिद्धांत में वस्तु स्थायित्व (Object Permanence) मुख्यतः किस अवस्था में विकसित होता है?",
      "o": [
        "Sensorimotor / संवेदी-गामक",
        "Pre-operational / पूर्व-संक्रियात्मक",
        "Concrete operational / मूर्त संक्रियात्मक",
        "Formal operational / औपचारिक संक्रियात्मक"
      ],
      "a": 0,
      "e": "Object permanence develops during the sensorimotor stage, as infants learn that objects continue to exist even when out of sight. / संवेदी-गामक अवस्था में शिशु सीखते हैं कि वस्तु दिखाई न देने पर भी उसका अस्तित्व बना रहता है।"
    },
    {
      "q": "What is peer assessment? | सहपाठी मूल्यांकन (Peer Assessment) क्या है?",
      "o": [
        "A teacher marking every task alone / शिक्षक द्वारा अकेले सभी कार्य जाँचना",
        "Learners giving feedback on one another’s work / विद्यार्थियों द्वारा एक-दूसरे के कार्य पर प्रतिक्रिया देना",
        "Parents setting the examination / अभिभावकों द्वारा परीक्षा तय करना",
        "A computer assigning attendance / कंप्यूटर द्वारा उपस्थिति लगाना"
      ],
      "a": 1,
      "e": "Peer assessment is when learners review one another’s work against clear criteria and provide constructive feedback. / सहपाठी मूल्यांकन में विद्यार्थी स्पष्ट मानदंडों के आधार पर एक-दूसरे के कार्य की समीक्षा कर उपयोगी प्रतिक्रिया देते हैं।"
    },
    {
      "q": "What is metacognition? | मेटाकॉग्निशन (Metacognition) क्या है?",
      "o": [
        "Memorising facts without reflection / बिना सोचे तथ्य याद करना",
        "Thinking about and monitoring one’s own thinking / अपनी सोच के बारे में सोचना और उसकी निगरानी करना",
        "Learning only through repetition / केवल दोहराव से सीखना",
        "Avoiding difficult tasks / कठिन कार्यों से बचना"
      ],
      "a": 1,
      "e": "Metacognition means awareness and regulation of one’s own thinking and learning processes. / मेटाकॉग्निशन का अर्थ अपनी सोच और सीखने की प्रक्रियाओं को समझना तथा नियंत्रित करना है।"
    },
    {
      "q": "Which is the most appropriate way to address different learning speeds in one classroom? | एक कक्षा में सीखने की अलग-अलग गति को सँभालने का उचित तरीका क्या है?",
      "o": [
        "Ignore slower learners / धीमे सीखने वालों को अनदेखा करना",
        "Use varied tasks and flexible support / विविध गतिविधियाँ और लचीला सहयोग देना",
        "Teach only the fastest group / केवल तेज समूह को पढ़ाना",
        "Punish mistakes / गलतियों पर दंड देना"
      ],
      "a": 1,
      "e": "Differentiated instruction adapts tasks, pace and support to learner needs. / विभेदित शिक्षण विद्यार्थियों की आवश्यकता के अनुसार गतिविधि और सहयोग बदलता है।",
      "practiceSection": "pedagogy"
    },
    {
      "q": "What is peer learning? | सहपाठी अधिगम (Peer Learning) क्या है?",
      "o": [
        "Learning only from a textbook / केवल पाठ्यपुस्तक से सीखना",
        "Students learning with and from one another / विद्यार्थियों का एक-दूसरे के साथ और एक-दूसरे से सीखना",
        "A teacher giving a one-way lecture / शिक्षक का एकतरफा व्याख्यान",
        "Learning without interaction / बिना बातचीत के सीखना"
      ],
      "a": 1,
      "e": "Peer learning occurs when students support one another’s understanding through discussion, explanation and shared activities. / सहपाठी अधिगम में विद्यार्थी चर्चा, समझाने और साझा गतिविधियों के माध्यम से एक-दूसरे की समझ बढ़ाते हैं।"
    },
    {
      "q": "Choose the correct comparative form of ‘good’. | ‘Good’ का सही comparative रूप चुनें।",
      "o": [
        "Gooder",
        "Best",
        "Better",
        "More good"
      ],
      "a": 2,
      "e": "‘Good’ is irregular: good, better, best. The comparative form is ‘better’. / ‘Good’ का अनियमित रूप good, better, best है; comparative रूप ‘better’ है।"
    },
    {
      "q": "Choose the antonym of 'Victory'. | 'Victory' का विलोम चुनें।",
      "o": [
        "Success / सफलता",
        "Triumph / विजय",
        "Defeat / हार",
        "Achievement / उपलब्धि"
      ],
      "a": 2,
      "e": "Victory means success in a contest or battle; defeat means losing, so it is the antonym. / Victory का अर्थ जीत है; Defeat का अर्थ हार है, इसलिए यह विलोम है।"
    },
    {
      "q": "Identify the adverb: ‘The child spoke softly.’ | वाक्य में क्रिया-विशेषण पहचानें: ‘The child spoke softly.’",
      "o": [
        "child / बच्चा",
        "spoke / बोला",
        "softly / धीरे से",
        "the / यह"
      ],
      "a": 2,
      "e": "‘Softly’ describes how the child spoke, so it is an adverb. / ‘Softly’ बताता है कि बच्चा कैसे बोला, इसलिए यह क्रिया-विशेषण है।"
    },
    {
      "q": "Choose the correct reported speech for: He said, ‘I am tired.’ | ‘He said, “I am tired.”’ का सही अप्रत्यक्ष कथन चुनें।",
      "o": [
        "He said that I am tired.",
        "He said that he was tired.",
        "He says he had tired.",
        "He told that he is tiring."
      ],
      "a": 1,
      "e": "In reported speech, the pronoun changes to ‘he’ and the present form ‘am’ backshifts to ‘was’. / अप्रत्यक्ष कथन में ‘I’ बदलकर ‘he’ और ‘am’ बदलकर ‘was’ हो जाता है।"
    },
    {
      "q": "Choose the correct preposition: ‘She is good ___ mathematics.’ | सही संबंधसूचक अव्यय चुनें।",
      "o": [
        "in",
        "on",
        "at",
        "for"
      ],
      "a": 2,
      "e": "The standard expression is ‘good at’ a subject or activity. / किसी विषय या गतिविधि में कुशल होने के लिए ‘good at’ प्रयोग होता है।",
      "practiceSection": "english"
    },
    {
      "q": "The synonym of ‘brief’ is: | ‘Brief’ का समानार्थी शब्द है:",
      "o": [
        "Lengthy / लंबा",
        "Concise / संक्षिप्त",
        "Unclear / अस्पष्ट",
        "Distant / दूर"
      ],
      "a": 1,
      "e": "Brief means short in duration or expression; concise means brief and clear. / Brief का अर्थ संक्षिप्त है।",
      "practiceSection": "english"
    },
    {
      "q": "Find the next number: 3, 8, 15, 24, 35, __. | अगली संख्या ज्ञात करें।",
      "o": [
        "46",
        "47",
        "48",
        "49"
      ],
      "a": 2,
      "e": "The differences are 5, 7, 9 and 11; the next difference is 13, so 35+13=48. / अंतर 5, 7, 9 और 11 हैं; अगला अंतर 13 होगा, इसलिए 35+13=48।"
    },
    {
      "q": "If CAT is coded as DBU, how is DOG coded using the same rule? | यदि CAT को DBU लिखा जाता है, तो उसी नियम से DOG कैसे लिखा जाएगा?",
      "o": [
        "EPH",
        "CNG",
        "EOG",
        "FPH"
      ],
      "a": 0,
      "e": "Each letter is shifted one step forward: D→E, O→P, G→H. / हर अक्षर को एक स्थान आगे किया गया है।",
      "practiceSection": "reasoning"
    },
    {
      "q": "A is taller than B. B is taller than C. Who is the shortest? | A, B से लंबा है और B, C से लंबा है। सबसे छोटा कौन है?",
      "o": [
        "A",
        "B",
        "C",
        "Cannot be determined"
      ],
      "a": 2,
      "e": "The order is A > B > C, so C is the shortest. / क्रम A > B > C है, इसलिए C सबसे छोटा है।",
      "practiceSection": "reasoning"
    },
    {
      "q": "Find the odd one out: 9, 16, 25, 36, 48. | भिन्न संख्या चुनें।",
      "o": [
        "9",
        "16",
        "36",
        "48"
      ],
      "a": 3,
      "e": "9, 16, 25 and 36 are perfect squares; 48 is not. / 9, 16, 25 और 36 पूर्ण वर्ग हैं, 48 नहीं।",
      "practiceSection": "reasoning"
    },
    {
      "q": "If today is Wednesday, what day will it be after 10 days? | यदि आज बुधवार है, तो 10 दिन बाद कौन-सा दिन होगा?",
      "o": [
        "Friday / शुक्रवार",
        "Saturday / शनिवार",
        "Sunday / रविवार",
        "Monday / सोमवार"
      ],
      "a": 1,
      "e": "10 days is 7+3 days; Wednesday plus 3 days is Saturday. / 10 दिन = 7+3; बुधवार से तीन दिन बाद शनिवार होगा।",
      "practiceSection": "reasoning"
    },
    {
      "q": "Complete the analogy: Book : Read :: Food : __. | समान संबंध पूरा करें।",
      "o": [
        "Cook / पकाना",
        "Eat / खाना",
        "Buy / खरीदना",
        "Serve / परोसना"
      ],
      "a": 1,
      "e": "A book is read; food is eaten. / पुस्तक पढ़ी जाती है और भोजन खाया जाता है।",
      "practiceSection": "reasoning"
    },
    {
      "q": "Find 15% of 360. | 360 का 15% ज्ञात करें।",
      "o": [
        "45",
        "50",
        "54",
        "60"
      ],
      "a": 2,
      "e": "10% of 360 is 36 and 5% is 18; total 54. / 10% = 36 और 5% = 18; कुल 54।",
      "practiceSection": "math"
    },
    {
      "q": "The ratio of boys to girls is 3:5. If there are 40 students, how many are girls? | लड़कों और लड़कियों का अनुपात 3:5 है। कुल 40 विद्यार्थी हैं, लड़कियाँ कितनी हैं?",
      "o": [
        "15",
        "20",
        "25",
        "30"
      ],
      "a": 2,
      "e": "Total parts=8; each part=40÷8=5; girls=5×5=25. / कुल भाग 8; प्रत्येक 5; लड़कियाँ 25।",
      "practiceSection": "math"
    },
    {
      "q": "Solve: 3x − 7 = 20. | हल करें: 3x − 7 = 20।",
      "o": [
        "7",
        "8",
        "9",
        "10"
      ],
      "a": 2,
      "e": "EN: Divide both sides of 3x − 7 = 20 by 3 after adding 7: 3x = 27, so x = 27 ÷ 3 = 9. | HI: पहले दोनों पक्षों में 7 जोड़ें: 3x = 27। फिर 3 से भाग दें: x = 27 ÷ 3 = 9।",
      "practiceSection": "math"
    },
    {
      "q": "The perimeter of a square is 48 cm. What is its area? | एक वर्ग का परिमाप 48 सेमी है। उसका क्षेत्रफल कितना है?",
      "o": [
        "100 cm²",
        "120 cm²",
        "144 cm²",
        "196 cm²"
      ],
      "a": 2,
      "e": "Each side=48÷4=12 cm; area=12×12=144 cm². / भुजा 12 सेमी; क्षेत्रफल 144 वर्ग सेमी।",
      "practiceSection": "math"
    },
    {
      "q": "Find the LCM of 12 and 18. | 12 और 18 का लघुत्तम समापवर्त्य ज्ञात करें।",
      "o": [
        "24",
        "30",
        "36",
        "48"
      ],
      "a": 2,
      "e": "Multiples first coincide at 36. / दोनों संख्याओं का पहला समान गुणज 36 है।",
      "practiceSection": "math"
    },
    {
      "q": "A train travels 150 km in 3 hours. Its average speed is: | एक ट्रेन 3 घंटे में 150 किमी चलती है। औसत गति क्या है?",
      "o": [
        "40 km/h",
        "45 km/h",
        "50 km/h",
        "60 km/h"
      ],
      "a": 2,
      "e": "Speed=distance÷time=150÷3=50 km/h. / गति=दूरी÷समय=50 किमी/घंटा।",
      "practiceSection": "math"
    },
    {
      "q": "The oxygen released into the air during photosynthesis comes mainly from the splitting of which substance? | प्रकाश संश्लेषण के दौरान वायु में छोड़ी जाने वाली ऑक्सीजन मुख्यतः किस पदार्थ के विघटन से आती है?",
      "o": [
        "Carbon dioxide / कार्बन डाइऑक्साइड",
        "Glucose / ग्लूकोज़",
        "Water / जल",
        "Chlorophyll / क्लोरोफिल"
      ],
      "a": 2,
      "e": "During the light reactions of photosynthesis, water molecules are split and oxygen is released. / प्रकाश संश्लेषण की प्रकाश अभिक्रियाओं में जल के अणु टूटते हैं और ऑक्सीजन निकलती है।",
      "practiceSection": "evs"
    },
    {
      "q": "The basic structural and functional unit of life is: | जीवन की मूल संरचनात्मक और क्रियात्मक इकाई है:",
      "o": [
        "Tissue / ऊतक",
        "Organ / अंग",
        "Cell / कोशिका",
        "Organ system / अंग तंत्र"
      ],
      "a": 2,
      "e": "The cell is the smallest structural and functional unit of living organisms. / कोशिका जीवों की सबसे छोटी संरचनात्मक और क्रियात्मक इकाई है।",
      "practiceSection": "evs"
    },
    {
      "q": "Deficiency of which vitamin causes beriberi? | किस विटामिन की कमी से बेरी-बेरी रोग होता है?",
      "o": [
        "Vitamin B1 (Thiamine) / विटामिन B1 (थायमिन)",
        "Vitamin B12 / विटामिन B12",
        "Vitamin C / विटामिन C",
        "Vitamin D / विटामिन D"
      ],
      "a": 0,
      "e": "Beriberi is caused by deficiency of vitamin B1, also called thiamine. / बेरी-बेरी रोग विटामिन B1 की कमी से होता है, जिसे थायमिन भी कहते हैं।",
      "practiceSection": "evs"
    },
    {
      "q": "Which process changes water vapour into liquid water? | जलवाष्प को तरल जल में बदलने की प्रक्रिया क्या है?",
      "o": [
        "Evaporation / वाष्पीकरण",
        "Condensation / संघनन",
        "Sublimation / उर्ध्वपातन",
        "Melting / गलन"
      ],
      "a": 1,
      "e": "Condensation occurs when water vapour cools and becomes liquid droplets. / ठंडा होने पर जलवाष्प तरल बूंदों में बदलती है, इसे संघनन कहते हैं।",
      "practiceSection": "evs"
    },
    {
      "q": "Which organ pumps blood throughout the human body? | मानव शरीर में रक्त पंप करने वाला अंग कौन-सा है?",
      "o": [
        "Lungs / फेफड़े",
        "Kidney / गुर्दा",
        "Heart / हृदय",
        "Liver / यकृत"
      ],
      "a": 2,
      "e": "The heart pumps blood through the circulatory system. / हृदय परिसंचरण तंत्र में रक्त पंप करता है।",
      "practiceSection": "evs"
    },
    {
      "q": "The ozone layer is mainly found in which layer of Earth's atmosphere? | ओजोन परत मुख्यतः वायुमंडल की किस परत में पाई जाती है?",
      "o": [
        "Troposphere / क्षोभमंडल",
        "Stratosphere / समतापमंडल",
        "Mesosphere / मध्यमंडल",
        "Thermosphere / तापमंडल"
      ],
      "a": 1,
      "e": "The ozone layer is concentrated in the stratosphere, where it absorbs much of the Sun's harmful ultraviolet radiation. / ओजोन परत समतापमंडल में केंद्रित होती है और सूर्य की हानिकारक पराबैंगनी किरणों का बड़ा भाग अवशोषित करती है।",
      "practiceSection": "evs"
    },
    {
      "q": "The Constitution of India came into effect on: | भारत का संविधान कब लागू हुआ?",
      "o": [
        "15 August 1947",
        "26 January 1950",
        "26 November 1949",
        "2 October 1950"
      ],
      "a": 1,
      "e": "The Constitution came into force on 26 January 1950. / संविधान 26 जनवरी 1950 को लागू हुआ।",
      "practiceSection": "social"
    },
    {
      "q": "Who was the first President of India? | भारत के प्रथम राष्ट्रपति कौन थे?",
      "o": [
        "Jawaharlal Nehru",
        "Dr Rajendra Prasad",
        "Sardar Patel",
        "Dr S. Radhakrishnan"
      ],
      "a": 1,
      "e": "Dr Rajendra Prasad was the first President of India. / डॉ. राजेंद्र प्रसाद भारत के प्रथम राष्ट्रपति थे।",
      "practiceSection": "social"
    },
    {
      "q": "A rectangle is 12 cm long and 5 cm wide. What is its perimeter? | एक आयत की लंबाई 12 सेमी और चौड़ाई 5 सेमी है। उसका परिमाप कितना है?",
      "o": [
        "17 cm / 17 सेमी",
        "24 cm / 24 सेमी",
        "34 cm / 34 सेमी",
        "60 cm / 60 सेमी"
      ],
      "a": 2,
      "e": "Perimeter = 2 × (length + breadth) = 2 × (12 + 5) = 34 cm. / परिमाप = 2 × (लंबाई + चौड़ाई) = 2 × (12 + 5) = 34 सेमी।"
    },
    {
      "q": "Which movement began in 1942 demanding an end to British rule? | ब्रिटिश शासन समाप्त करने की माँग वाला आंदोलन 1942 में कौन-सा था?",
      "o": [
        "Swadeshi Movement / स्वदेशी आंदोलन",
        "Non-Cooperation Movement / असहयोग आंदोलन",
        "Quit India Movement / भारत छोड़ो आंदोलन",
        "Khilafat Movement / खिलाफत आंदोलन"
      ],
      "a": 2,
      "e": "The Quit India Movement was launched in August 1942. / भारत छोड़ो आंदोलन अगस्त 1942 में शुरू हुआ।",
      "practiceSection": "social"
    },
    {
      "q": "Which constitutional body conducts elections to the Lok Sabha and State Legislative Assemblies in India? | भारत में लोकसभा और राज्य विधानसभाओं के चुनाव कौन-सा संवैधानिक निकाय कराता है?",
      "o": [
        "Union Public Service Commission / संघ लोक सेवा आयोग",
        "Election Commission of India / भारत निर्वाचन आयोग",
        "Finance Commission / वित्त आयोग",
        "National Human Rights Commission / राष्ट्रीय मानवाधिकार आयोग"
      ],
      "a": 1,
      "e": "The Election Commission of India is responsible for conducting elections to Parliament and State Legislatures. / भारत निर्वाचन आयोग संसद और राज्य विधानसभाओं के चुनाव कराने के लिए जिम्मेदार है।",
      "practiceSection": "social"
    },
    {
      "q": "Which is the largest brackish water lagoon in India, located in Odisha? | ओडिशा में स्थित भारत की सबसे बड़ी खारे-मीठे पानी की लैगून कौन-सी है?",
      "o": [
        "Pulicat Lake / पुलिकट झील",
        "Chilika Lake / चिलिका झील",
        "Sambhar Lake / सांभर झील",
        "Loktak Lake / लोकटक झील"
      ],
      "a": 1,
      "e": "Chilika Lake is a major brackish-water lagoon on Odisha’s coast. / चिलिका झील ओडिशा तट पर स्थित प्रमुख खारे-मीठे पानी की लैगून है।",
      "practiceSection": "social"
    },
    {
      "q": "‘ବଡ଼’ ଶବ୍ଦର ବିପରୀତ ଶବ୍ଦ କ’ଣ? | ‘बड़ा’ शब्द का ओड़िया विलोम क्या है?",
      "o": [
        "ଛୋଟ",
        "ଲମ୍ବା",
        "ମୋଟା",
        "ଭଲ"
      ],
      "a": 0,
      "e": "‘ବଡ଼’ का विलोम ‘ଛୋଟ’ है, जिसका अर्थ छोटा होता है। / The Odia antonym of bada (big) is chhota (small).",
      "practiceSection": "odia"
    },
    {
      "q": "‘ଜଳ’ ଶବ୍ଦର ସମାନାର୍ଥକ ଶବ୍ଦ କେଉଁଟି? | ‘जल’ का ओड़िया समानार्थी शब्द कौन-सा है?",
      "o": [
        "ଅଗ୍ନି",
        "ପାଣି",
        "ଆକାଶ",
        "ମାଟି"
      ],
      "a": 1,
      "e": "‘ଜଳ’ और ‘ପାଣି’ दोनों का अर्थ water है। / दोनों शब्द पानी के अर्थ में प्रयुक्त होते हैं।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ସୁନ୍ଦର’ ଶବ୍ଦଟି କେଉଁ ପଦ? | ‘सुंदर’ शब्द कौन-सा पद है?",
      "o": [
        "ବିଶେଷ୍ୟ",
        "ସର୍ବନାମ",
        "ବିଶେଷଣ",
        "କ୍ରିୟା"
      ],
      "a": 2,
      "e": "‘ସୁନ୍ଦର’ किसी संज्ञा की विशेषता बताता है, इसलिए यह विशेषण है। / It describes a noun, so it is an adjective.",
      "practiceSection": "odia"
    },
    {
      "q": "ଠିକ୍ ଶବ୍ଦ ବାଛନ୍ତୁ: ‘ମୁଁ ବିଦ୍ୟାଳୟ ___ ଯାଏ।’ | रिक्त स्थान भरें: ‘मैं विद्यालय ___ जाता हूँ।’",
      "o": [
        "କୁ",
        "ରେ",
        "ଠାରୁ",
        "ଦ୍ୱାରା"
      ],
      "a": 0,
      "e": "‘ବିଦ୍ୟାଳୟକୁ ଯାଏ’ में ‘କୁ’ गंतव्य बताता है। / ‘କୁ’ marks the destination.",
      "practiceSection": "odia"
    },
    {
      "q": "‘ଦିନ’ ଶବ୍ଦର ସମାନାର୍ଥକ କେଉଁଟି? | ‘दिन’ का ओड़िया समानार्थी शब्द चुनें।",
      "o": [
        "ରାତି",
        "ଦିବସ",
        "ଅନ୍ଧାର",
        "ସନ୍ଧ୍ୟା"
      ],
      "a": 1,
      "e": "‘ଦିବସ’ का अर्थ दिन होता है। / Dibasa means day.",
      "practiceSection": "odia"
    },
    {
      "q": "‘ପିଲାମାନେ ଖେଳୁଛନ୍ତି।’ ବାକ୍ୟରେ କ୍ରିୟା କେଉଁଟି? | वाक्य में क्रिया पहचानें।",
      "o": [
        "ପିଲାମାନେ",
        "ଖେଳୁଛନ୍ତି",
        "ବାକ୍ୟ",
        "କେଉଁଟି"
      ],
      "a": 1,
      "e": "‘ଖେଳୁଛନ୍ତି’ कार्य को बताता है, इसलिए यह क्रिया है। / The word indicates the action, so it is the verb.",
      "practiceSection": "odia"
    },
    {
      "q": "‘ମୁଁ’ କେଉଁ ପୁରୁଷବାଚକ ସର୍ବନାମ? | ‘मैं’ किस पुरुषवाचक सर्वनाम का उदाहरण है?",
      "o": [
        "ପ୍ରଥମ ପୁରୁଷ",
        "ଦ୍ୱିତୀୟ ପୁରୁଷ",
        "ତୃତୀୟ ପୁରୁଷ",
        "ଏହା କୌଣସି ସର୍ବନାମ ନୁହେଁ"
      ],
      "a": 0,
      "e": "‘ମୁଁ’ बोलने वाले व्यक्ति को दर्शाता है, इसलिए यह उत्तम/प्रथम पुरुष सर्वनाम है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ତୁମେ’ କେଉଁ ପୁରୁଷବାଚକ ସର୍ବନାମ? | ‘तुम’ किस पुरुषवाचक सर्वनाम का उदाहरण है?",
      "o": [
        "ପ୍ରଥମ ପୁରୁଷ",
        "ଦ୍ୱିତୀୟ ପୁରୁଷ",
        "ତୃତୀୟ ପୁରୁଷ",
        "ବିଶେଷଣ"
      ],
      "a": 1,
      "e": "‘ତୁମେ’ सुनने वाले व्यक्ति को संबोधित करता है, इसलिए यह मध्यम/द्वितीय पुरुष सर्वनाम है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ସେ’ କେଉଁ ପଦ? | ‘वह’ किस शब्द-भेद का उदाहरण है?",
      "o": [
        "ବିଶେଷ୍ୟ",
        "କ୍ରିୟା",
        "ସର୍ବନାମ",
        "ବିଶେଷଣ"
      ],
      "a": 2,
      "e": "ଓଡ଼ିଆ: ‘ସେ’ ଜଣେ ବ୍ୟକ୍ତି ବା ବସ୍ତୁର ନାମ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହୁଏ। ତେଣୁ ଏହା ସର୍ବନାମ। | हिंदी: ‘वह’ किसी व्यक्ति या वस्तु के नाम के स्थान पर आता है, इसलिए यह सर्वनाम है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ରାମ ପଢ଼ୁଛି।’ ବାକ୍ୟରେ କ୍ରିୟା କେଉଁଟି? | वाक्य में क्रिया कौन-सी है?",
      "o": [
        "ରାମ",
        "ପଢ଼ୁଛି",
        "ବାକ୍ୟ",
        "କେଉଁଟି"
      ],
      "a": 1,
      "e": "ଓଡ଼ିଆ: ‘ପଢ଼ୁଛି’ ପଢ଼ିବା କାର୍ଯ୍ୟକୁ ସୂଚାଏ। ତେଣୁ ଏହା କ୍ରିୟା ପଦ। | हिंदी: ‘पढ़ रहा है’ पढ़ने की क्रिया बताता है, इसलिए यह क्रिया पद है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ଲାଲ ଫୁଲ’ ଶବ୍ଦଗୁଚ୍ଛରେ ବିଶେଷଣ କେଉଁଟି? | ‘लाल फूल’ में विशेषण कौन-सा है?",
      "o": [
        "ଫୁଲ",
        "ଲାଲ",
        "ଦୁଇଟିଯାକ",
        "କୌଣସିଟି ନୁହେଁ"
      ],
      "a": 1,
      "e": "ଓଡ଼ିଆ: ‘ଲାଲ’ ଫୁଲର ରଙ୍ଗ ବର୍ଣ୍ଣନା କରେ। ତେଣୁ ଏହା ବିଶେଷଣ। | हिंदी: ‘लाल’ फूल का रंग बताता है, इसलिए यह विशेषण है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ସୀତା ଗୀତ ଗାଉଛି।’ ବାକ୍ୟରେ ବ୍ୟକ୍ତିବାଚକ ବିଶେଷ୍ୟ କେଉଁଟି? | वाक्य में व्यक्तिवाचक संज्ञा कौन-सी है?",
      "o": [
        "ଗୀତ",
        "ଗାଉଛି",
        "ସୀତା",
        "ବାକ୍ୟ"
      ],
      "a": 2,
      "e": "ଓଡ଼ିଆ: ‘ସୀତା’ ଜଣେ ନିର୍ଦ୍ଦିଷ୍ଟ ବ୍ୟକ୍ତିଙ୍କ ନାମ। ତେଣୁ ଏହା ବ୍ୟକ୍ତିବାଚକ ବିଶେଷ୍ୟ। | हिंदी: ‘सीता’ एक विशेष व्यक्ति का नाम है, इसलिए यह व्यक्तिवाचक संज्ञा है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ଛାତ୍ର’ ଶବ୍ଦର ବହୁବଚନ ରୂପ କେଉଁଟି? | ‘छात्र’ का बहुवचन रूप कौन-सा है?",
      "o": [
        "ଛାତ୍ରଟି",
        "ଛାତ୍ରମାନେ",
        "ଛାତ୍ରର",
        "ଛାତ୍ରକୁ"
      ],
      "a": 1,
      "e": "ଓଡ଼ିଆ: ‘ଛାତ୍ରମାନେ’ ଏକାଧିକ ଛାତ୍ରଙ୍କୁ ବୁଝାଏ। ତେଣୁ ଏହା ବହୁବଚନ ରୂପ। | हिंदी: ‘छात्रगण’ अनेक छात्रों को दर्शाता है, इसलिए यह बहुवचन रूप है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ଗୃହ’ ଶବ୍ଦର ସମାନାର୍ଥକ ଶବ୍ଦ କେଉଁଟି? | ‘गृह’ का समानार्थी शब्द कौन-सा है?",
      "o": [
        "ଘର",
        "ବନ",
        "ଜଳ",
        "ପଥ"
      ],
      "a": 0,
      "e": "EN: ‘ଗୃହ’ (gṛha) and ‘ଘର’ (ghara) both mean house or home, so they are synonyms. | HI: ‘ଗୃହ’ और ‘ଘर’ दोनों का अर्थ घर या निवास है, इसलिए ये समानार्थी शब्द हैं।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ସତ୍ୟ’ ଶବ୍ଦର ବିପରୀତ ଶବ୍ଦ କ’ଣ? | ‘सत्य’ का विलोम शब्द क्या है?",
      "o": [
        "ଧର୍ମ",
        "ମିଥ୍ୟା",
        "ନ୍ୟାୟ",
        "ଶାନ୍ତି"
      ],
      "a": 1,
      "e": "ଓଡ଼ିଆ: ‘ସତ୍ୟ’ର ବିପରୀତ ଅର୍ଥ ‘ମିଥ୍ୟା’। ତେଣୁ ସଠିକ୍ ଉତ୍ତର ‘ମିଥ୍ୟା’। | हिंदी: ‘सत्य’ का विलोम ‘मिथ्या’ है। इसलिए सही उत्तर ‘मिथ्या’ है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ଦ୍ରୁତ’ ଶବ୍ଦର ବିପରୀତ ଶବ୍ଦ କେଉଁଟି? | ‘तेज़’ का विलोम कौन-सा है?",
      "o": [
        "ଶୀଘ୍ର",
        "ତୀବ୍ର",
        "ଧୀର",
        "ଚଞ୍ଚଳ"
      ],
      "a": 2,
      "e": "ଓଡ଼ିଆ: ‘ଦ୍ରୁତ’ର ଅର୍ଥ ଶୀଘ୍ର; ଏହାର ବିପରୀତ ଅର୍ଥ ‘ଧୀର’। | हिंदी: ‘द्रुत’ का अर्थ तेज़ है और इसका विलोम ‘धीमा’ है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ରାମ ଓ ଶ୍ୟାମ ଆସିଲେ।’ ବାକ୍ୟରେ ଯୋଜକ ଅବ୍ୟୟ କେଉଁଟି? | वाक्य में संयोजक अव्यय कौन-सा है?",
      "o": [
        "ରାମ",
        "ଓ",
        "ଶ୍ୟାମ",
        "ଆସିଲେ"
      ],
      "a": 1,
      "e": "ଓଡ଼ିଆ: ‘ଓ’ ଦୁଇଟି ନାମକୁ ଯୋଡ଼େ। ତେଣୁ ଏହା ଯୋଜକ ଅବ୍ୟୟ। | हिंदी: ‘ओ’ दो नामों को जोड़ता है, इसलिए यह संयोजक अव्यय है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ମୁଁ ଯିବି, କିନ୍ତୁ ସେ ରହିବ।’ ବାକ୍ୟରେ ବିପରୀତାର୍ଥକ ଯୋଜକ କେଉଁଟି? | वाक्य में विरोध दर्शाने वाला संयोजक कौन-सा है?",
      "o": [
        "ମୁଁ",
        "ଯିବି",
        "କିନ୍ତୁ",
        "ରହିବ"
      ],
      "a": 2,
      "e": "‘କିନ୍ତୁ’ दो विचारों के बीच विरोध/अंतर दिखाता है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ସେ ଘରେ ଅଛି।’ ବାକ୍ୟରେ ‘ଘରେ’ କେଉଁ ସ୍ଥାନ ସମ୍ପର୍କ ବୁଝାଏ? | वाक्य में ‘घर में’ कौन-सा संबंध बताता है?",
      "o": [
        "ସ୍ଥାନ",
        "ସମୟ",
        "କାରଣ",
        "ଉଦ୍ଦେଶ୍ୟ"
      ],
      "a": 0,
      "e": "‘ଘରେ’ में ‘-େ’ स्थान/अवस्थिति का संबंध बताता है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ମୁଁ କଟକରୁ ଆସିଲି।’ ବାକ୍ୟରେ ‘ରୁ’ କେଉଁ ଅର୍ଥ ବୁଝାଏ? | वाक्य में ‘से’ का अर्थ कौन-सा संबंध बताता है?",
      "o": [
        "ଗନ୍ତବ୍ୟ",
        "ଉତ୍ସ ବା ଆରମ୍ଭ ସ୍ଥାନ",
        "ମାଲିକାନା",
        "ଉଦ୍ଦେଶ୍ୟ"
      ],
      "a": 1,
      "e": "ଓଡ଼ିଆ: ‘କଟକରୁ’ ଶବ୍ଦରେ ‘ରୁ’ ଉତ୍ସ ବା ଆରମ୍ଭ ସ୍ଥାନକୁ ସୂଚାଏ। | हिंदी: ‘कटक से’ में ‘से’ आने के स्रोत या आरंभ-स्थान को बताता है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ଏହି ଉପହାର ତୁମ ପାଇଁ।’ ବାକ୍ୟରେ ‘ପାଇଁ’ କେଉଁ ସମ୍ପର୍କ ବୁଝାଏ? | वाक्य में ‘के लिए’ कौन-सा संबंध बताता है?",
      "o": [
        "ସ୍ଥାନ",
        "ଉତ୍ସ",
        "ଉଦ୍ଦେଶ୍ୟ ବା ପ୍ରାପ୍ତକର୍ତ୍ତା",
        "ସମୟ"
      ],
      "a": 2,
      "e": "‘ତୁମ ପାଇଁ’ उपहार के प्राप्तकर्ता/जिसके लिए है, उसे बताता है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ମୁଁ ଭାତ ଖାଉଛି।’ ବାକ୍ୟର କାଳ କେଉଁଟି? | वाक्य का काल कौन-सा है?",
      "o": [
        "ବର୍ତ୍ତମାନ କାଳ",
        "ଅତୀତ କାଳ",
        "ଭବିଷ୍ୟତ କାଳ",
        "କୌଣସିଟି ନୁହେଁ"
      ],
      "a": 0,
      "e": "ଓଡ଼ିଆ: ‘ଖାଉଛି’ ବର୍ତ୍ତମାନ ସମୟରେ ଚାଲିଥିବା କାର୍ଯ୍ୟକୁ ସୂଚାଏ। ତେଣୁ ଏହା ବର୍ତ୍ତମାନ କାଳ। | हिंदी: ‘खा रहा हूँ’ वर्तमान में जारी क्रिया बताता है, इसलिए यह वर्तमान काल है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ସେ ଗତକାଲି ଗଲା।’ ବାକ୍ୟର କାଳ କେଉଁଟି? | वाक्य का काल कौन-सा है?",
      "o": [
        "ବର୍ତ୍ତମାନ କାଳ",
        "ଅତୀତ କାଳ",
        "ଭବିଷ୍ୟତ କାଳ",
        "ଆଦେଶାତ୍ମକ"
      ],
      "a": 1,
      "e": "ଓଡ଼ିଆ: ‘ଗତକାଲି’ ଓ ‘ଗଲା’ ଅତୀତ ସମୟକୁ ସୂଚାଏ। ତେଣୁ ଏହା ଅତୀତ କାଳ। | हिंदी: ‘कल’ और ‘गया’ बीते समय को बताते हैं, इसलिए यह अतीत काल है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ମୁଁ କାଲି ଯିବି।’ ବାକ୍ୟର କାଳ କେଉଁଟି? | वाक्य का काल कौन-सा है?",
      "o": [
        "ବର୍ତ୍ତମାନ କାଳ",
        "ଅତୀତ କାଳ",
        "ଭବିଷ୍ୟତ କାଳ",
        "ସନ୍ଦେହାତ୍ମକ"
      ],
      "a": 2,
      "e": "ଓଡ଼ିଆ: ‘ଯିବି’ ଆଗାମୀ ସମୟର କାର୍ଯ୍ୟକୁ ସୂଚାଏ। ତେଣୁ ଏହା ଭବିଷ୍ୟତ କାଳ। | हिंदी: ‘जाऊँगा’ आने वाले समय की क्रिया बताता है, इसलिए यह भविष्यत् काल है।",
      "practiceSection": "odia"
    },
    {
      "q": "ଓଡ଼ିଆ ବାକ୍ୟର ଶେଷରେ ପୂର୍ଣ୍ଣ ବିରାମ ପାଇଁ କେଉଁ ଚିହ୍ନ ବ୍ୟବହାର ହୁଏ? | ओड़िया वाक्य के अंत में पूर्ण विराम के लिए कौन-सा चिह्न आता है?",
      "o": [
        ",",
        "।",
        "?",
        ";"
      ],
      "a": 1,
      "e": "ଓଡ଼ିଆ: ଓଡ଼ିଆ ଲେଖାରେ ବାକ୍ୟର ଶେଷରେ ପୂର୍ଣ୍ଣ ବିରାମ ପାଇଁ ‘।’ ଚିହ୍ନ ବ୍ୟବହାର କରାଯାଏ। | हिंदी: ओड़िया लेखन में वाक्य के अंत में पूर्ण विराम के लिए ‘।’ चिह्न का प्रयोग किया जाता है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘କିଏ ଆସିଲା?’ ବାକ୍ୟରେ ‘କିଏ’ କେଉଁ ପ୍ରକାରର ସର୍ବନାମ? | वाक्य में ‘कौन’ किस प्रकार का सर्वनाम है?",
      "o": [
        "ପ୍ରଶ୍ନବାଚକ ସର୍ବନାମ",
        "ନିଜବାଚକ ସର୍ବନାମ",
        "ପୁରୁଷବାଚକ ସର୍ବନାମ",
        "ସମ୍ବନ୍ଧବାଚକ ସର୍ବନାମ"
      ],
      "a": 0,
      "e": "ଓଡ଼ିଆ: ‘କିଏ’ କାହା ବିଷୟରେ ପ୍ରଶ୍ନ ପଚାରେ। ତେଣୁ ଏହା ପ୍ରଶ୍ନବାଚକ ସର୍ବନାମ। | हिंदी: ‘कौन’ किसी व्यक्ति के बारे में प्रश्न पूछता है, इसलिए यह प्रश्नवाचक सर्वनाम है।",
      "practiceSection": "odia"
    },
    {
      "q": "‘ଆମେ’ କେଉଁ ପୁରୁଷ ଓ ବଚନର ସର୍ବନାମ? | ‘हम’ किस पुरुष और वचन का सर्वनाम है?",
      "o": [
        "ପ୍ରଥମ ପୁରୁଷ, ବହୁବଚନ",
        "ଦ୍ୱିତୀୟ ପୁରୁଷ, ଏକବଚନ",
        "ତୃତୀୟ ପୁରୁଷ, ଏକବଚନ",
        "ଦ୍ୱିତୀୟ ପୁରୁଷ, ବହୁବଚନ"
      ],
      "a": 0,
      "e": "ଓଡ଼ିଆ: ‘ଆମେ’ କଥା କହୁଥିବା ବ୍ୟକ୍ତିଙ୍କୁ ସାମିଲ କରି ଏକାଧିକ ବ୍ୟକ୍ତିଙ୍କୁ ବୁଝାଏ। ତେଣୁ ଏହା ପ୍ରଥମ ପୁରୁଷ ବହୁବଚନ। | हिंदी: ‘हम’ बोलने वाले व्यक्ति सहित कई लोगों को दर्शाता है, इसलिए यह प्रथम पुरुष बहुवचन है।",
      "practiceSection": "odia"
    },
    {
      "q": "Choose the correct synonym of 'Reluctant'. | 'Reluctant' का सही समानार्थी चुनें।",
      "o": [
        "Unwilling / अनिच्छुक",
        "Eager / उत्सुक",
        "Certain / निश्चित",
        "Careless / लापरवाह"
      ],
      "a": 0,
      "e": "Reluctant means unwilling or hesitant. / Reluctant का अर्थ अनिच्छुक या हिचकिचाने वाला है।"
    },
    {
      "q": "Choose the grammatically correct sentence. | व्याकरण की दृष्टि से सही वाक्य चुनें।",
      "o": [
        "She has lived here for five years. / वह पाँच वर्षों से यहाँ रह रही है।",
        "She have lived here for five years.",
        "She is live here for five years.",
        "She living here since five years."
      ],
      "a": 0,
      "e": "The present perfect 'has lived' with 'for five years' describes a situation continuing to the present. / वर्तमान तक जारी स्थिति के लिए 'has lived' सही है।"
    },
    {
      "q": "Select the correct passive voice: 'The students completed the project.' | सही Passive Voice चुनें।",
      "o": [
        "The project was completed by the students.",
        "The project is completed by the students.",
        "The project has completing by the students.",
        "The students were completed by the project."
      ],
      "a": 0,
      "e": "Simple past passive uses was/were + past participle; 'project' is singular. / Simple Past Passive में was/were और past participle आता है।"
    },
    {
      "q": "Metacognition in learning refers to a learner's ability to: | अधिगम में Metacognition से क्या तात्पर्य है?",
      "o": [
        "Memorise facts without understanding / बिना समझे तथ्य याद करना",
        "Think about and monitor their own thinking / अपनी सोच पर विचार करना और उसकी निगरानी करना",
        "Copy another learner's answers / दूसरे विद्यार्थी के उत्तर नकल करना",
        "Avoid evaluating their progress / अपनी प्रगति का मूल्यांकन न करना"
      ],
      "a": 1,
      "e": "Metacognition means thinking about one's own thinking; learners plan, monitor and evaluate their understanding and learning strategies. / Metacognition का अर्थ अपनी सोच के बारे में सोचना है; विद्यार्थी अपनी समझ और सीखने की रणनीतियों की योजना बनाते, निगरानी करते और मूल्यांकन करते हैं।",
      "practiceSection": "pedagogy"
    },
    {
      "q": "According to Piaget, what does conservation mean? | पियाजे के अनुसार संरक्षण (Conservation) का क्या अर्थ है?",
      "o": [
        "Quantity remains the same despite a change in appearance / रूप बदलने पर भी मात्रा समान रहना",
        "Objects disappear when hidden / छिपाने पर वस्तु गायब हो जाना",
        "All learning happens through imitation / सारा अधिगम अनुकरण से होना",
        "Children can reason only about abstract ideas / बच्चे केवल अमूर्त विचारों पर तर्क कर सकते हैं"
      ],
      "a": 0,
      "e": "Conservation is the understanding that quantity remains unchanged even when an object's shape or arrangement changes. It develops during the concrete operational stage. / संरक्षण का अर्थ है कि वस्तु का आकार या व्यवस्था बदलने पर भी उसकी मात्रा समान रहती है। यह मूर्त संक्रियात्मक अवस्था में विकसित होता है।"
    },
    {
      "q": "What is the main purpose of summative assessment? | संकलनात्मक मूल्यांकन का मुख्य उद्देश्य क्या है?",
      "o": [
        "Evaluate learning at the end of a unit or teaching period / इकाई या शिक्षण अवधि के अंत में अधिगम का मूल्यांकन",
        "Give continuous feedback during each lesson / प्रत्येक पाठ के दौरान लगातार प्रतिक्रिया देना",
        "Identify prior knowledge before teaching begins / पढ़ाई शुरू होने से पहले पूर्वज्ञान पहचानना",
        "Provide temporary guidance during a task / किसी कार्य के दौरान अस्थायी मार्गदर्शन देना"
      ],
      "a": 0,
      "e": "Summative assessment evaluates what learners have achieved at the end of a lesson, unit or defined period of teaching. / संकलनात्मक मूल्यांकन किसी पाठ, इकाई या निर्धारित शिक्षण अवधि के अंत में विद्यार्थी की उपलब्धि का आकलन करता है।"
    },
    {
      "q": "How many diagonals does a quadrilateral have? | एक चतुर्भुज में कितने विकर्ण होते हैं?",
      "o": [
        "1",
        "2",
        "3",
        "4"
      ],
      "a": 1,
      "e": "A quadrilateral has four vertices. Joining each pair of opposite vertices gives two diagonals. / चतुर्भुज के चार शीर्ष होते हैं। विपरीत शीर्षों को जोड़ने पर दो विकर्ण बनते हैं।"
    },
    {
      "q": "If all roses are flowers and some flowers fade quickly, which conclusion must be true? | यदि सभी गुलाब फूल हैं और कुछ फूल जल्दी मुरझाते हैं, तो कौन-सा निष्कर्ष निश्चित है?",
      "o": [
        "All roses fade quickly.",
        "Some roses fade quickly.",
        "All roses are flowers.",
        "No flower is a rose."
      ],
      "a": 2,
      "e": "The first statement directly establishes that every rose is a flower; it says nothing about roses fading. / पहले कथन से निश्चित है कि सभी गुलाब फूल हैं।"
    },
    {
      "q": "‘ସୁନ୍ଦର’ ଶବ୍ଦର ବିପରୀତ ଶବ୍ଦ କେଉଁଟି? | ‘सुन्दर’ शब्द का विलोम कौन-सा है?",
      "o": [
        "କୁରୂପ / कुरूप",
        "ମଧୁର / मधुर",
        "ସୁଗନ୍ଧ / सुगंध",
        "ସରଳ / सरल"
      ],
      "a": 0,
      "e": "‘ସୁନ୍ଦର’ର ବିପରୀତ ଶବ୍ଦ ‘କୁରୂପ’। / ‘सुन्दर’ का विलोम ‘कुरूप’ है।"
    },
    {
      "q": "‘ପୁସ୍ତକ’ ଶବ୍ଦଟି କେଉଁ ପଦ? | ‘पुस्तक’ शब्द कौन-सा पद है?",
      "o": [
        "ବିଶେଷ୍ୟ / संज्ञा",
        "ବିଶେଷଣ / विशेषण",
        "କ୍ରିୟା / क्रिया",
        "ଅବ୍ୟୟ / अव्यय"
      ],
      "a": 0,
      "e": "‘ପୁସ୍ତକ’ names an object, so it is a noun (ବିଶେଷ୍ୟ). / ‘पुस्तक’ वस्तु का नाम है, इसलिए संज्ञा है।"
    },
    {
      "q": "‘ଆକାଶ’ ଶବ୍ଦର ଏକ ସମାନାର୍ଥକ ଶବ୍ଦ ବାଛନ୍ତୁ। | ‘आकाश’ का एक समानार्थी शब्द चुनें।",
      "o": [
        "ଗଗନ / गगन",
        "ପାତାଳ / पाताल",
        "ଧରା / धरती",
        "ଅଗ୍ନି / अग्नि"
      ],
      "a": 0,
      "e": "‘ଗଗନ’ is a synonym of ‘ଆକାଶ’; both mean sky. / ‘गगन’ और ‘आकाश’ दोनों का अर्थ आसमान है।"
    },
    {
      "q": "A shopkeeper buys an item for ₹500 and sells it for ₹575. What is the profit percentage? | एक दुकानदार ₹500 में वस्तु खरीदकर ₹575 में बेचता है। लाभ प्रतिशत कितना है?",
      "o": [
        "10%",
        "12%",
        "15%",
        "20%"
      ],
      "a": 2,
      "e": "Profit = ₹575 − ₹500 = ₹75. Profit percentage = (75 ÷ 500) × 100 = 15%. / लाभ = ₹75। लाभ प्रतिशत = (75 ÷ 500) × 100 = 15%।"
    },
    {
      "q": "The HCF of 24 and 36 is: | 24 और 36 का महत्तम समापवर्तक है:",
      "o": [
        "6",
        "8",
        "12",
        "18"
      ],
      "a": 2,
      "e": "The greatest common factor of 24 and 36 is 12. / 24 और 36 का सबसे बड़ा समान गुणनखंड 12 है।"
    },
    {
      "q": "An item bought for ₹800 is sold for ₹920. Find the profit percentage. | ₹800 में खरीदी वस्तु ₹920 में बेची गई। लाभ प्रतिशत ज्ञात करें।",
      "o": [
        "10%",
        "12%",
        "15%",
        "20%"
      ],
      "a": 2,
      "e": "Profit = ₹120; percentage = 120 ÷ 800 × 100 = 15%. / लाभ ₹120; प्रतिशत 120/800 × 100 = 15%।"
    },
    {
      "q": "Which tiny pores on leaf surfaces regulate gas exchange and water loss? | पत्तियों की सतह पर मौजूद कौन-से सूक्ष्म छिद्र गैसों के आदान-प्रदान और जल-हानि को नियंत्रित करते हैं?",
      "o": [
        "Stomata / रंध्र",
        "Root hairs / मूल रोम",
        "Xylem vessels / जाइलम वाहिकाएँ",
        "Petals / पुष्प दल"
      ],
      "a": 0,
      "e": "Stomata are tiny pores, usually controlled by guard cells, that regulate gas exchange and transpiration in leaves. / रंध्र पत्तियों के सूक्ष्म छिद्र हैं, जिनका नियंत्रण रक्षक कोशिकाएँ करती हैं; ये गैसों के आदान-प्रदान और वाष्पोत्सर्जन को नियंत्रित करते हैं।"
    },
    {
      "q": "Which plant tissue transports soluble food made in leaves to other parts of the plant? | पत्तियों में बने घुलनशील भोजन को पौधे के अन्य भागों तक कौन-सा ऊतक पहुँचाता है?",
      "o": [
        "Xylem / जाइलम",
        "Phloem / फ्लोएम",
        "Epidermis / एपिडर्मिस",
        "Cortex / कॉर्टेक्स"
      ],
      "a": 1,
      "e": "Phloem transports soluble products of photosynthesis from leaves to growing and storage parts of the plant. This movement is called translocation. / फ्लोएम पत्तियों में बने घुलनशील भोजन को पौधे के बढ़ते और भंडारण वाले भागों तक पहुँचाता है। इस प्रक्रिया को स्थानांतरण कहते हैं।",
      "practiceSection": "evs"
    },
    {
      "q": "What is 9 multiplied by 8? | 9 को 8 से गुणा करने पर कितना होगा?",
      "o": [
        "63",
        "72",
        "81",
        "89"
      ],
      "a": 1,
      "e": "Multiplying 9 by 8 gives 72. / 9 को 8 से गुणा करने पर 72 मिलता है।"
    },
    {
      "q": "Fundamental Rights are described in which Part of the Constitution of India? | भारतीय संविधान के किस भाग में मौलिक अधिकारों का वर्णन है?",
      "o": [
        "Part II / भाग II",
        "Part III / भाग III",
        "Part IV / भाग IV",
        "Part V / भाग V"
      ],
      "a": 1,
      "e": "Fundamental Rights are set out in Part III of the Constitution, Articles 12 to 35. / संविधान के भाग III में अनुच्छेद 12 से 35 तक मौलिक अधिकार दिए गए हैं।",
      "practiceSection": "social"
    },
    {
      "q": "On which date was the first inaugural meeting of Utkal Sammilani held at Cuttack? | ଉତ୍କଳ ସମ୍ମିଳନୀର ପ୍ରଥମ ଅଧିବେଶନ କଟକରେ କେଉଁ ତାରିଖରେ ହୋଇଥିଲା?",
      "o": [
        "30 December 1903 / 30 ଡିସେମ୍ବର 1903",
        "1 April 1936 / 1 ଏପ୍ରିଲ 1936",
        "15 August 1947 / 15 ଅଗଷ୍ଟ 1947",
        "26 January 1950 / 26 ଜାନୁଆରୀ 1950"
      ],
      "a": 0,
      "e": "The first inaugural meeting of Utkal Sammilani was held at Idga Padia in Cuttack on 30 December 1903. / ଉତ୍କଳ ସମ୍ମିଳନୀର ପ୍ରଥମ ଅଧିବେଶନ 30 ଡିସେମ୍ବର 1903 ରେ କଟକର ଇଦଗା ପଡ଼ିଆରେ ହୋଇଥିଲା।"
    },
    {
      "q": "In which year was NEP 2020 approved by the Union Cabinet? | NEP 2020 को केंद्रीय मंत्रिमंडल ने किस वर्ष मंजूरी दी?",
      "o": [
        "2018",
        "2019",
        "2020",
        "2021"
      ],
      "a": 2,
      "e": "The Union Cabinet approved the National Education Policy 2020 on 29 July 2020. / केंद्रीय मंत्रिमंडल ने 29 जुलाई 2020 को राष्ट्रीय शिक्षा नीति 2020 को मंजूरी दी।"
    },
    {
      "q": "Which word is a synonym of ‘ଶୀଘ୍ର’? | ‘ଶୀଘ୍ର’ର ସମାର୍ଥକ ଶବ୍ଦ କେଉଁଟି?",
      "o": [
        "ଧୀରେ",
        "ତୁରନ୍ତ",
        "ବିଳମ୍ବ",
        "ନିରବ"
      ],
      "a": 1,
      "e": "‘ତୁରନ୍ତ’ means quickly or soon. / ‘ତୁରନ୍ତ’ର ଅର୍ଥ ଶୀଘ୍ର।"
    },
    {
      "q": "Which part is added before a root word to change its meaning? | ଶବ୍ଦର ଆଗରେ ଯୋଡ଼ାଯାଉଥିବା ଅଂଶକୁ କ’ଣ କୁହାଯାଏ?",
      "o": [
        "Suffix / ପ୍ରତ୍ୟୟ",
        "Prefix / ଉପସର୍ଗ",
        "Phrase / ବାକ୍ୟାଂଶ",
        "Clause / ଉପବାକ୍ୟ"
      ],
      "a": 1,
      "e": "A prefix is added before a base word. / ମୂଳ ଶବ୍ଦ ପୂର୍ବରୁ ଉପସର୍ଗ ଯୋଡ଼ାଯାଏ।"
    },
    {
      "q": "If A = {1, 2, 3} and B = {3, 4}, how many elements are in A ∪ B? | यदि A = {1, 2, 3} और B = {3, 4}, तो A ∪ B में कितने तत्व हैं?",
      "o": [
        "3",
        "4",
        "5",
        "6"
      ],
      "a": 1,
      "e": "The union contains every distinct element that belongs to A or B. A ∪ B = {1, 2, 3, 4}, so it has 4 elements. | संघ में A या B के सभी अलग-अलग तत्व आते हैं। A ∪ B = {1, 2, 3, 4}, इसलिए इसमें 4 तत्व हैं।"
    },
    {
      "q": "What is the square root of 169? | 169 ର ବର୍ଗମୂଳ କେତେ?",
      "o": [
        "11",
        "12",
        "13",
        "14"
      ],
      "a": 2,
      "e": "13 × 13 = 169. / 13 × 13 = 169।"
    },
    {
      "q": "At 10% compound interest per year, what is the amount on ₹1,000 after 2 years? | ବାର୍ଷିକ 10% ଚକ୍ରବୃଦ୍ଧି ସୁଧରେ ₹1,000 ର 2 ବର୍ଷ ପରେ ମୋଟ ରାଶି କେତେ?",
      "o": [
        "₹1,100",
        "₹1,200",
        "₹1,210",
        "₹1,250"
      ],
      "a": 2,
      "e": "1000 × 1.1 × 1.1 = ₹1,210. / 1000 × 1.1 × 1.1 = ₹1,210।"
    },
    {
      "q": "If A={1,2,3} and B={3,4}, what is A ∩ B? | A={1,2,3}, B={3,4} ହେଲେ A ∩ B କେତେ?",
      "o": [
        "{1,2}",
        "{3}",
        "{1,2,3,4}",
        "{4}"
      ],
      "a": 1,
      "e": "Intersection contains elements common to both sets: {3}. / ଉଭୟ ସେଟ୍‌ର ସାଧାରଣ ଉପାଦାନ {3}।"
    },
    {
      "q": "The sum of the interior angles of a triangle is: | ତ୍ରିଭୁଜର ଅନ୍ତଃକୋଣମାନଙ୍କ ଯୋଗ କେତେ?",
      "o": [
        "90°",
        "180°",
        "270°",
        "360°"
      ],
      "a": 1,
      "e": "The interior angles of a plane triangle total 180°. / ତ୍ରିଭୁଜର ଅନ୍ତଃକୋଣମାନଙ୍କ ଯୋଗ 180°।"
    },
    {
      "q": "What is the circumference of a circle with radius 7 cm? Use π=22/7. | 7 ସେ.ମି. ବ୍ୟାସାର୍ଦ୍ଧ ବୃତ୍ତର ପରିଧି କେତେ? π=22/7",
      "o": [
        "22 cm",
        "44 cm",
        "49 cm",
        "154 cm"
      ],
      "a": 1,
      "e": "2πr = 2 × 22/7 × 7 = 44 cm. / 2πr = 44 ସେ.ମି.।"
    },
    {
      "q": "Which age followed the Stone Age in the conventional Stone–Bronze–Iron sequence? | ପ୍ରସ୍ତର–କଂସା–ଲୌହ କ୍ରମରେ ପ୍ରସ୍ତର ଯୁଗ ପରେ କେଉଁ ଯୁଗ?",
      "o": [
        "Iron Age / ଲୌହ ଯୁଗ",
        "Bronze Age / କଂସା ଯୁଗ",
        "Modern Age / ଆଧୁନିକ ଯୁଗ",
        "Vedic Age / ବୈଦିକ ଯୁଗ"
      ],
      "a": 1,
      "e": "The Bronze Age follows the Stone Age in this conventional sequence. / ଏହି ପାରମ୍ପରିକ କ୍ରମରେ ପ୍ରସ୍ତର ଯୁଗ ପରେ କଂସା ଯୁଗ ଆସେ।"
    },
    {
      "q": "The Vedic period is associated with which ancient texts? | ବୈଦିକ ଯୁଗ କେଉଁ ପ୍ରାଚୀନ ଗ୍ରନ୍ଥ ସହିତ ସମ୍ବନ୍ଧିତ?",
      "o": [
        "Puranas",
        "Vedas / ବେଦ",
        "Arthashastra",
        "Tripitaka"
      ],
      "a": 1,
      "e": "The Vedas are the principal texts associated with the Vedic period. / ବେଦ ବୈଦିକ ଯୁଗର ପ୍ରମୁଖ ଗ୍ରନ୍ଥ।"
    },
    {
      "q": "The Dandi March of 1930 was a major event in which national movement? | 1930 का दांडी मार्च किस राष्ट्रीय आंदोलन की प्रमुख घटना थी?",
      "o": [
        "Quit India Movement / भारत छोड़ो आंदोलन",
        "Civil Disobedience Movement / सविनय अवज्ञा आंदोलन",
        "Non-Cooperation Movement / असहयोग आंदोलन",
        "Khilafat Movement / खिलाफत आंदोलन"
      ],
      "a": 1,
      "e": "Mahatma Gandhi's Dandi March in 1930 challenged the British salt law and became a major event in the Civil Disobedience Movement. / महात्मा गांधी का 1930 का दांडी मार्च ब्रिटिश नमक कानून के विरोध में था और सविनय अवज्ञा आंदोलन की प्रमुख घटना बना。"
    },
    {
      "q": "Which institution provides village-level local self-government? | ଗ୍ରାମ ସ୍ତରର ସ୍ଥାନୀୟ ସ୍ୱଶାସନ ସଂସ୍ଥା କେଉଁଟି?",
      "o": [
        "Municipal Corporation",
        "Gram Panchayat / ଗ୍ରାମ ପଞ୍ଚାୟତ",
        "Lok Sabha",
        "High Court"
      ],
      "a": 1,
      "e": "The Gram Panchayat is the elected village-level local body. / ଗ୍ରାମ ପଞ୍ଚାୟତ ଗ୍ରାମ ସ୍ତରର ନିର୍ବାଚିତ ସ୍ଥାନୀୟ ସଂସ୍ଥା।"
    },
    {
      "q": "What is Earth's outermost solid layer? | ପୃଥିବୀର ସବୁଠାରୁ ବାହାର ଦୃଢ଼ ସ୍ତର କେଉଁଟି?",
      "o": [
        "Inner core",
        "Outer core",
        "Mantle",
        "Crust / ଭୂପୃଷ୍ଠ"
      ],
      "a": 3,
      "e": "The crust is Earth's thin, outermost solid rocky layer. / ଭୂପୃଷ୍ଠ ପୃଥିବୀର ବାହାର ଦୃଢ଼ ପଥରିଆ ସ୍ତର।"
    },
    {
      "q": "Which line represents 0° longitude? | 0° ଦ୍ରାଘିମା ରେଖା କେଉଁଟି?",
      "o": [
        "Equator",
        "Prime Meridian / ମୂଳ ମଧ୍ୟାହ୍ନ ରେଖା",
        "Tropic of Cancer",
        "Arctic Circle"
      ],
      "a": 1,
      "e": "The Prime Meridian is 0° longitude. / ମୂଳ ମଧ୍ୟାହ୍ନ ରେଖା 0° ଦ୍ରାଘିମା।"
    },
    {
      "q": "Which gas is most abundant in Earth's atmosphere? | ପୃଥିବୀର ବାୟୁମଣ୍ଡଳରେ ସର୍ବାଧିକ କେଉଁ ଗ୍ୟାସ?",
      "o": [
        "Oxygen",
        "Carbon dioxide",
        "Nitrogen / ଯବକ୍ଷାରଜାନ",
        "Hydrogen"
      ],
      "a": 2,
      "e": "Nitrogen makes up about 78% of dry air. / ଶୁଷ୍କ ବାୟୁର ପ୍ରାୟ 78% ଯବକ୍ଷାରଜାନ।"
    },
    {
      "q": "Which practice helps reduce soil erosion on slopes? | ଢାଳୁ ଭୂମିରେ ମାଟି କ୍ଷୟ କମାଇବାରେ କେଉଁ ପଦ୍ଧତି ସାହାଯ୍ୟ କରେ?",
      "o": [
        "Deforestation",
        "Contour ploughing / ସମୋଚ୍ଚ ରେଖା ଅନୁସାରେ ଚାଷ",
        "Overgrazing",
        "Removing vegetation"
      ],
      "a": 1,
      "e": "Contour ploughing slows runoff and reduces erosion. / ସମୋଚ୍ଚ ରେଖାରେ ଚାଷ ଜଳ ପ୍ରବାହ ଓ ମାଟି କ୍ଷୟ କମାଏ।"
    },
    {
      "q": "Which change occurs when liquid becomes gas? | ତରଳ ପଦାର୍ଥ ଗ୍ୟାସରେ ପରିଣତ ହେବାକୁ କ’ଣ କୁହାଯାଏ?",
      "o": [
        "Freezing",
        "Condensation",
        "Vaporisation / ବାଷ୍ପୀଭବନ",
        "Melting"
      ],
      "a": 2,
      "e": "Vaporisation is the change of state from liquid to gas. / ତରଳରୁ ଗ୍ୟାସକୁ ପରିବର୍ତ୍ତନ ବାଷ୍ପୀଭବନ।"
    },
    {
      "q": "Which is a chemical change? | କେଉଁଟି ରାସାୟନିକ ପରିବର୍ତ୍ତନ?",
      "o": [
        "Melting ice",
        "Cutting paper",
        "Rusting of iron / ଲୁହାରେ କଳଙ୍କି",
        "Breaking glass"
      ],
      "a": 2,
      "e": "Rusting forms iron oxides, which are new substances. / କଳଙ୍କି ଲାଗିଲେ ନୂତନ ପଦାର୍ଥ ଲୁହା ଅକ୍ସାଇଡ୍ ତିଆରି ହୁଏ।"
    },
    {
      "q": "Which organelle is the control centre of a typical cell? | ସାଧାରଣ କୋଷର ନିୟନ୍ତ୍ରଣ କେନ୍ଦ୍ର କେଉଁ ଅଙ୍ଗାଣୁ?",
      "o": [
        "Nucleus / କୋଷକେନ୍ଦ୍ର",
        "Cell wall",
        "Vacuole",
        "Cytoplasm"
      ],
      "a": 0,
      "e": "The nucleus contains genetic material and regulates many cell activities. / କୋଷକେନ୍ଦ୍ର ଜନ୍ୟୁ ସାମଗ୍ରୀ ଧାରଣ କରି କୋଷ କାର୍ଯ୍ୟ ନିୟନ୍ତ୍ରଣ କରେ।"
    },
    {
      "q": "Which microorganism helps turn milk into curd? | କ୍ଷୀରକୁ ଦହିରେ ପରିଣତ କରିବାରେ କେଉଁ ଅଣୁଜୀବ ସାହାଯ୍ୟ କରେ?",
      "o": [
        "Virus",
        "Lactobacillus bacteria / ଲାକ୍ଟୋବାସିଲସ୍",
        "Algae",
        "Protozoa"
      ],
      "a": 1,
      "e": "Lactobacillus ferments lactose into lactic acid, helping form curd. / ଲାକ୍ଟୋବାସିଲସ୍ ଲାକ୍ଟୋଜ୍‌କୁ ଲାକ୍ଟିକ୍ ଆମ୍ଲରେ ପରିଣତ କରି ଦହି ତିଆରିରେ ସାହାଯ୍ୟ କରେ।"
    },
    {
      "q": "A teacher finds many pupils misunderstand fractions. What should happen first? | ଅନେକ ଛାତ୍ର ଭାଗାଂଶ ବୁଝୁନାହାନ୍ତି; ଶିକ୍ଷକ ପ୍ରଥମେ କ’ଣ କରିବେ?",
      "o": [
        "Ignore errors",
        "Use a diagnostic task / ନିଦାନାତ୍ମକ କାର୍ଯ୍ୟ",
        "Punish pupils",
        "Move to a harder topic"
      ],
      "a": 1,
      "e": "A diagnostic task identifies misconceptions so teaching can be adjusted. / ନିଦାନାତ୍ମକ କାର୍ଯ୍ୟ ଭୁଲ ଧାରଣା ଚିହ୍ନଟ କରେ।"
    },
    {
      "q": "Which is an example of formative assessment? | सतत/रचनात्मक मूल्यांकन का उदाहरण कौन-सा है?",
      "o": [
        "A short classroom quiz during a unit / इकाई के दौरान छोटी कक्षा-क्विज",
        "Only the final annual exam / केवल वार्षिक अंतिम परीक्षा",
        "School admission test / प्रवेश परीक्षा",
        "Board certificate / बोर्ड प्रमाणपत्र"
      ],
      "a": 0,
      "e": "A short quiz during a teaching unit checks understanding while learning is still in progress, so the teacher can adjust instruction. | पढ़ाई की इकाई के दौरान छोटी क्विज़ से सीखने की प्रगति जाँची जाती है और शिक्षक आवश्यकतानुसार पढ़ाने का तरीका बदल सकता है।"
    },
    {
      "q": "Inclusive education aims to: | समावेशी शिक्षा का उद्देश्य है:",
      "o": [
        "Teach only high achievers / केवल प्रतिभाशाली बच्चों को पढ़ाना",
        "Educate diverse learners together with support / सहायता के साथ विविध शिक्षार्थियों को साथ पढ़ाना",
        "Separate every learner / हर शिक्षार्थी को अलग करना",
        "Avoid learning adaptations / शिक्षण अनुकूलन से बचना"
      ],
      "a": 1,
      "e": "Inclusive education supports learners with different abilities and needs to learn together, with suitable accommodations and support. | समावेशी शिक्षा में अलग-अलग क्षमताओं और आवश्यकताओं वाले बच्चे उचित सहायता और अनुकूलन के साथ एक साथ सीखते हैं।"
    },
    {
      "q": "Which sense organ is mainly responsible for hearing? | सुनने के लिए मुख्य रूप से कौन-सा ज्ञानेंद्रिय जिम्मेदार है?",
      "o": [
        "Eye / आँख",
        "Ear / कान",
        "Skin / त्वचा",
        "Nose / नाक"
      ],
      "a": 1,
      "e": "The ear receives sound waves and converts them into nerve signals that the brain interprets as hearing. | कान ध्वनि तरंगों को ग्रहण करके तंत्रिका संकेतों में बदलता है, जिन्हें मस्तिष्क सुनने के रूप में समझता है।"
    },
    {
      "q": "According to constructivist learning, learners primarily: | रचनावादी अधिगम के अनुसार शिक्षार्थी मुख्यतः:",
      "o": [
        "Passively receive facts / निष्क्रिय रूप से तथ्य लेते हैं",
        "Construct understanding through experience / अनुभव से समझ का निर्माण करते हैं",
        "Memorise without meaning / बिना अर्थ रटते हैं",
        "Learn only through punishment / केवल दंड से सीखते हैं"
      ],
      "a": 1,
      "e": "Constructivism views learners as actively building knowledge from experience and prior understanding. / रचनावाद में शिक्षार्थी अनुभव और पूर्वज्ञान से सक्रिय रूप से ज्ञान बनाते हैं।"
    },
    {
      "q": "A lesson objective should primarily describe: | पाठ का उद्देश्य मुख्यतः किसका वर्णन करना चाहिए?",
      "o": [
        "Teacher's activity only / केवल शिक्षक की गतिविधि",
        "Observable learner outcome / शिक्षार्थी का प्रेक्षणीय परिणाम",
        "Textbook page count / पुस्तक के पृष्ठ",
        "Classroom furniture / कक्षा का फर्नीचर"
      ],
      "a": 1,
      "e": "A clear objective states what learners should know or be able to do. / स्पष्ट उद्देश्य बताता है कि विद्यार्थी क्या जानेंगे या कर सकेंगे।"
    },
    {
      "q": "What is the primary purpose of action research by a teacher? | शिक्षक द्वारा क्रियात्मक अनुसंधान (Action Research) करने का मुख्य उद्देश्य क्या है?",
      "o": [
        "To improve a specific classroom practice through systematic inquiry / व्यवस्थित जाँच द्वारा कक्षा की किसी विशेष शिक्षण-प्रक्रिया में सुधार करना",
        "To prepare a national census / राष्ट्रीय जनगणना तैयार करना",
        "To replace the school curriculum / विद्यालयी पाठ्यक्रम को बदलना",
        "To rank schools across a state / राज्य के विद्यालयों की रैंकिंग करना"
      ],
      "a": 0,
      "e": "Action research is a systematic, reflective inquiry by practitioners to understand and improve their own practice. Odisha D.El.Ed includes a project on action research in its practical courses. / क्रियात्मक अनुसंधान शिक्षक द्वारा अपनी शिक्षण-प्रक्रिया को समझने और सुधारने के लिए किया गया व्यवस्थित चिंतनशील अध्ययन है। ओडिशा D.El.Ed में भी Action Research परियोजना शामिल है।"
    }
  ],
  "sscCglQuestions": [
    {
      "q": "What is 25% of 480? | 480 का 25% कितना है?",
      "o": [
        "100",
        "110",
        "120",
        "125"
      ],
      "a": 2,
      "e": "25% means one quarter. 480 ÷ 4 = 120. / 25% का अर्थ एक-चौथाई है। 480 ÷ 4 = 120।"
    },
    {
      "q": "Choose the correctly spelt word. | सही वर्तनी वाला शब्द चुनें।",
      "o": [
        "Entrepreneur",
        "Enterpreneur",
        "Entreprenuer",
        "Entreprenur"
      ],
      "a": 0,
      "e": "The correct spelling is “Entrepreneur” (E-N-T-R-E-P-R-E-N-E-U-R). / सही वर्तनी “Entrepreneur” है।"
    },
    {
      "q": "Find the next number: 5, 11, 23, 47, __ | अगली संख्या ज्ञात करें।",
      "o": [
        "89",
        "93",
        "95",
        "97"
      ],
      "a": 2,
      "e": "Each term is twice the previous term plus 1: 5×2+1=11, 11×2+1=23, 23×2+1=47; therefore 47×2+1=95. / हर अगली संख्या पिछली संख्या का दोगुना करके 1 जोड़ने से मिलती है; इसलिए 47×2+1=95।"
    },
    {
      "q": "Who was the first woman President of India? | भारत की पहली महिला राष्ट्रपति कौन थीं?",
      "o": [
        "Pratibha Patil / प्रतिभा पाटिल",
        "Indira Gandhi / इंदिरा गांधी",
        "Droupadi Murmu / द्रौपदी मुर्मू",
        "Sarojini Naidu / सरोजिनी नायडू"
      ],
      "a": 0,
      "e": "Pratibha Patil became the first woman President of India in 2007. / प्रतिभा पाटिल 2007 में भारत की पहली महिला राष्ट्रपति बनीं।"
    },
    {
      "q": "A train 120 m long crosses a pole in 6 seconds. Find its speed. | 120 मीटर लंबी ट्रेन खंभे को 6 सेकंड में पार करती है। गति ज्ञात करें।",
      "o": [
        "60 km/h",
        "72 km/h",
        "80 km/h",
        "90 km/h"
      ],
      "a": 1,
      "e": "Speed = 120 m ÷ 6 s = 20 m/s. Converting to km/h: 20 × 3.6 = 72 km/h. / गति = 120 मीटर ÷ 6 सेकंड = 20 मीटर/सेकंड। किमी/घंटा में: 20 × 3.6 = 72 किमी/घंटा।"
    },
    {
      "q": "Which Article deals with equality before law? | कानून के समक्ष समानता किस अनुच्छेद में है?",
      "o": [
        "Article 14",
        "Article 19",
        "Article 21",
        "Article 32"
      ],
      "a": 0,
      "e": "Article 14 of the Constitution guarantees equality before the law and equal protection of the laws. / संविधान का अनुच्छेद 14 कानून के समक्ष समानता और कानूनों के समान संरक्षण की गारंटी देता है।"
    },
    {
      "q": "Choose the antonym of 'Expand'. | 'Expand' का विलोम चुनें।",
      "o": [
        "Extend",
        "Increase",
        "Contract",
        "Enlarge"
      ],
      "a": 2,
      "e": "Expand means to become larger; its antonym is contract, meaning to become smaller. / Expand का अर्थ फैलना या बढ़ना है; इसका विलोम Contract है, जिसका अर्थ सिकुड़ना है।"
    },
    {
      "q": "The average of 12, 18, 20 and 30 is: | 12, 18, 20 और 30 का औसत क्या है?",
      "o": [
        "18",
        "20",
        "22",
        "24"
      ],
      "a": 1,
      "e": "Average = (12 + 18 + 20 + 30) ÷ 4 = 80 ÷ 4 = 20. / औसत = (12 + 18 + 20 + 30) ÷ 4 = 80 ÷ 4 = 20।"
    },
    {
      "q": "Which river is known as the 'Sorrow of Bihar'? | किस नदी को 'बिहार का शोक' कहा जाता है?",
      "o": [
        "Damodar",
        "Kosi",
        "Son",
        "Gandak"
      ],
      "a": 1,
      "e": "The Kosi River is called the 'Sorrow of Bihar' because its frequent course changes and floods have historically caused extensive damage. / कोसी नदी को 'बिहार का शोक' कहा जाता है, क्योंकि इसके मार्ग बदलने और बाढ़ से ऐतिहासिक रूप से बहुत नुकसान हुआ है।"
    },
    {
      "q": "If the cost price is ₹800 and selling price is ₹920, find the profit percentage. | क्रय मूल्य ₹800 और विक्रय मूल्य ₹920 हो, तो लाभ प्रतिशत ज्ञात करें।",
      "o": [
        "10%",
        "12%",
        "15%",
        "20%"
      ],
      "a": 2,
      "e": "Profit = selling price − cost price = ₹920 − ₹800 = ₹120. Profit percentage = (120 ÷ 800) × 100 = 15%. / लाभ = ₹920 − ₹800 = ₹120। लाभ प्रतिशत = (120 ÷ 800) × 100 = 15%。"
    },
    {
      "q": "A can complete a work in 12 days and B in 18 days. How long will they take together? | A काम 12 दिन में और B 18 दिन में करता है। दोनों मिलकर कितने दिन लेंगे?",
      "o": [
        "6 days",
        "7.2 days",
        "8 days",
        "9 days"
      ],
      "a": 1,
      "e": "A's one-day work is 1/12 and B's is 1/18. Together they do 5/36 per day, so time = 36/5 = 7.2 days. / A का एक दिन का काम 1/12 और B का 1/18 है। दोनों मिलकर 5/36 काम प्रतिदिन करते हैं; समय = 36/5 = 7.2 दिन।"
    },
    {
      "q": "Find the HCF of 36 and 48. | 36 और 48 का महत्तम समापवर्तक ज्ञात करें।",
      "o": [
        "6",
        "8",
        "12",
        "16"
      ],
      "a": 2,
      "e": "The highest number that divides both 36 and 48 exactly is 12. / 36 और 48 दोनों को पूरा-पूरा विभाजित करने वाली सबसे बड़ी संख्या 12 है।"
    },
    {
      "q": "A sum becomes ₹1,200 at 10% simple interest in 2 years. Find the principal. | 10% साधारण ब्याज पर 2 वर्ष में राशि ₹1,200 हो जाती है। मूलधन ज्ञात करें।",
      "o": [
        "₹900",
        "₹1,000",
        "₹1,050",
        "₹1,100"
      ],
      "a": 1,
      "e": "At 10% simple interest for 2 years, interest is 20% of principal. Amount = 1.2P, so P = ₹1,200 ÷ 1.2 = ₹1,000. / 10% की दर से 2 वर्ष का साधारण ब्याज मूलधन का 20% है। राशि = 1.2P, इसलिए मूलधन = ₹1,200 ÷ 1.2 = ₹1,000।"
    },
    {
      "q": "A number is divided in the ratio 3:5 and the total is 64. Find the smaller part. | एक संख्या को 3:5 में बाँटा गया और कुल 64 है। छोटा भाग ज्ञात करें।",
      "o": [
        "18",
        "24",
        "30",
        "40"
      ],
      "a": 1,
      "e": "The total ratio parts are 3 + 5 = 8. The smaller part is (3/8) × 64 = 24. / अनुपात के कुल भाग 3 + 5 = 8 हैं। छोटा भाग = (3/8) × 64 = 24।"
    },
    {
      "q": "Find the next term: 4, 9, 19, 39, 79, __ | अगला पद ज्ञात करें।",
      "o": [
        "119",
        "139",
        "149",
        "159"
      ],
      "a": 3,
      "e": "Each term is twice the previous term plus 1: 4→9→19→39→79. The next is 79×2+1 = 159. / हर पद पिछली संख्या का दोगुना करके 1 जोड़ने से बनता है। अगला पद 79×2+1 = 159 है।"
    },
    {
      "q": "If NORTH is coded as OPSUI, how is SOUTH coded in the same way? | यदि NORTH को OPSUI लिखा जाता है, तो SOUTH कैसे लिखा जाएगा?",
      "o": [
        "TPVUI",
        "RNTUG",
        "TPVTH",
        "TPWUI"
      ],
      "a": 0,
      "e": "Each letter is shifted one place forward in the alphabet: S→T, O→P, U→V, T→U, H→I. So SOUTH becomes TPVUI. / हर अक्षर को वर्णमाला में एक स्थान आगे किया गया है। इसलिए SOUTH का कोड TPVUI होगा।"
    },
    {
      "q": "Choose the pair that has the same relationship: Book : Author :: Painting : __ | समान संबंध वाला विकल्प चुनें: पुस्तक : लेखक :: चित्र : __",
      "o": [
        "Singer",
        "Painter",
        "Reader",
        "Editor"
      ],
      "a": 1,
      "e": "A book is created by an author; similarly, a painting is created by a painter. / पुस्तक लेखक द्वारा लिखी जाती है; इसी प्रकार चित्र चित्रकार द्वारा बनाया जाता है।"
    },
    {
      "q": "Which one is different from the others? | इनमें से अलग कौन है?",
      "o": [
        "Square",
        "Triangle",
        "Circle",
        "Cube"
      ],
      "a": 3,
      "e": "Square, triangle and circle are two-dimensional plane shapes. A cube is three-dimensional, so it is the odd one out. / वर्ग, त्रिभुज और वृत्त द्वि-आयामी आकृतियाँ हैं। घन त्रि-आयामी होता है, इसलिए यह अलग है।"
    },
    {
      "q": "Arrange the words in dictionary order: 1. Apply 2. Apple 3. Aptitude 4. April | शब्दों को शब्दकोश क्रम में रखें।",
      "o": [
        "2,1,4,3",
        "1,2,3,4",
        "2,4,1,3",
        "4,2,1,3"
      ],
      "a": 0,
      "e": "Dictionary order is Apple, Apply, April, Aptitude. The corresponding numbers are 2, 1, 4, 3. / शब्दकोश क्रम Apple, Apply, April, Aptitude है। इनके क्रमांक 2, 1, 4, 3 हैं।"
    },
    {
      "q": "Choose the synonym of 'Abundant'. | 'Abundant' का समानार्थी शब्द चुनें।",
      "o": [
        "Scarce",
        "Plentiful",
        "Empty",
        "Limited"
      ],
      "a": 1,
      "e": "Abundant means available in a large quantity; its synonym is plentiful. / Abundant का अर्थ प्रचुर मात्रा में होना है। इसका समानार्थी Plentiful है।"
    },
    {
      "q": "Choose the antonym of 'Reluctant'. | 'Reluctant' का विलोम चुनें।",
      "o": [
        "Unwilling",
        "Hesitant",
        "Willing",
        "Doubtful"
      ],
      "a": 2,
      "e": "Reluctant means unwilling or hesitant. Its antonym is willing. / Reluctant का अर्थ अनिच्छुक या हिचकिचाने वाला है। इसका विलोम Willing है।"
    },
    {
      "q": "Fill in the blank: She has been working here __ 2020. | रिक्त स्थान भरें: She has been working here __ 2020.",
      "o": [
        "for",
        "since",
        "from",
        "by"
      ],
      "a": 1,
      "e": "Use 'since' with a starting point in time such as 2020. Use 'for' with a duration. / 2020 जैसे समय के प्रारंभिक बिंदु के साथ Since प्रयोग होता है। अवधि बताने के लिए For प्रयोग होता है।"
    },
    {
      "q": "Choose the correctly spelt word. | सही वर्तनी चुनें।",
      "o": [
        "Separate",
        "Seperate",
        "Seprate",
        "Separete"
      ],
      "a": 0,
      "e": "The correct spelling is Separate: s-e-p-a-r-a-t-e. / सही वर्तनी Separate है: s-e-p-a-r-a-t-e।"
    },
    {
      "q": "Who is the constitutional head of the Union Executive in India? | भारत में संघीय कार्यपालिका का संवैधानिक प्रमुख कौन है?",
      "o": [
        "Prime Minister",
        "President",
        "Chief Justice",
        "Speaker"
      ],
      "a": 1,
      "e": "The President is the constitutional head of the Union Executive under Article 53; the Prime Minister heads the Council of Ministers. / अनुच्छेद 53 के अनुसार राष्ट्रपति संघीय कार्यपालिका के संवैधानिक प्रमुख हैं; प्रधानमंत्री मंत्रिपरिषद का नेतृत्व करते हैं।"
    },
    {
      "q": "The Directive Principles of State Policy are contained in which part of the Constitution? | राज्य के नीति-निर्देशक तत्व संविधान के किस भाग में हैं?",
      "o": [
        "Part III",
        "Part IV",
        "Part V",
        "Part VI"
      ],
      "a": 1,
      "e": "The Directive Principles of State Policy are contained in Part IV of the Constitution of India, Articles 36–51. / भारतीय संविधान के भाग IV में अनुच्छेद 36–51 के अंतर्गत राज्य के नीति-निर्देशक तत्व दिए गए हैं।"
    },
    {
      "q": "Which vitamin is produced in the human body when skin is exposed to sunlight? | धूप के संपर्क में आने पर मानव शरीर में कौन-सा विटामिन बनता है?",
      "o": [
        "Vitamin A",
        "Vitamin B12",
        "Vitamin C",
        "Vitamin D"
      ],
      "a": 3,
      "e": "Ultraviolet B rays from sunlight help the skin produce vitamin D. The amount produced depends on factors such as time, season and skin exposure. / सूर्य की UVB किरणें त्वचा में विटामिन D बनने में मदद करती हैं। इसकी मात्रा समय, मौसम और त्वचा के संपर्क पर निर्भर करती है।"
    },
    {
      "q": "What is the SI unit of electric current? | विद्युत धारा की SI इकाई क्या है?",
      "o": [
        "Volt",
        "Watt",
        "Ampere",
        "Ohm"
      ],
      "a": 2,
      "e": "The SI unit of electric current is the ampere, symbol A. / विद्युत धारा की SI इकाई एम्पियर है, जिसका प्रतीक A है।"
    },
    {
      "q": "Which layer of the atmosphere contains the ozone layer? | वायुमंडल की किस परत में ओजोन परत पाई जाती है?",
      "o": [
        "Troposphere",
        "Stratosphere",
        "Mesosphere",
        "Thermosphere"
      ],
      "a": 1,
      "e": "The ozone layer is concentrated mainly in the stratosphere, where it absorbs much of the Sun's harmful ultraviolet radiation. / ओजोन परत मुख्यतः समताप मंडल में होती है, जहाँ यह सूर्य की हानिकारक पराबैंगनी किरणों का बड़ा भाग अवशोषित करती है।"
    },
    {
      "q": "The Tropic of Cancer passes through how many Indian states? | कर्क रेखा भारत के कितने राज्यों से होकर गुजरती है?",
      "o": [
        "6",
        "7",
        "8",
        "9"
      ],
      "a": 2,
      "e": "The Tropic of Cancer passes through eight Indian states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram. / कर्क रेखा भारत के आठ राज्यों—गुजरात, राजस्थान, मध्य प्रदेश, छत्तीसगढ़, झारखंड, पश्चिम बंगाल, त्रिपुरा और मिजोरम—से गुजरती है।"
    },
    {
      "q": "If the perimeter of a square is 48 cm, what is its area? | एक वर्ग का परिमाप 48 सेमी है। उसका क्षेत्रफल कितना होगा?",
      "o": [
        "96 cm²",
        "120 cm²",
        "144 cm²",
        "196 cm²"
      ],
      "a": 2,
      "e": "A square has four equal sides. Side = 48 ÷ 4 = 12 cm; area = 12 × 12 = 144 cm². / वर्ग की चारों भुजाएँ बराबर होती हैं। भुजा = 48 ÷ 4 = 12 सेमी; क्षेत्रफल = 12 × 12 = 144 वर्ग सेमी।"
    },
    {
      "q": "A shop gives 10% discount on an item marked ₹1,500. Find the selling price. | ₹1,500 अंकित मूल्य पर 10% छूट है। विक्रय मूल्य ज्ञात करें।",
      "o": [
        "₹1,250",
        "₹1,300",
        "₹1,350",
        "₹1,400"
      ],
      "a": 2,
      "e": "Discount = 10% of ₹1,500 = ₹150. Selling price = ₹1,500 − ₹150 = ₹1,350. / छूट = ₹1,500 का 10% = ₹150। विक्रय मूल्य = ₹1,500 − ₹150 = ₹1,350।"
    },
    {
      "q": "Which instrument is used to measure atmospheric pressure? | वायुमंडलीय दबाव मापने के लिए किस यंत्र का उपयोग होता है?",
      "o": [
        "Thermometer",
        "Barometer",
        "Hygrometer",
        "Ammeter"
      ],
      "a": 1,
      "e": "A barometer measures atmospheric pressure. A thermometer measures temperature. / बैरोमीटर वायुमंडलीय दबाव मापता है, जबकि थर्मामीटर तापमान मापता है।"
    },
    {
      "q": "The process by which plants lose water vapour through leaves is called: | पत्तियों के माध्यम से पौधों से जलवाष्प निकलने की प्रक्रिया क्या कहलाती है?",
      "o": [
        "Respiration",
        "Photosynthesis",
        "Transpiration",
        "Germination"
      ],
      "a": 2,
      "e": "Transpiration is the loss of water vapour from the aerial parts of plants, mainly through stomata in leaves. / वाष्पोत्सर्जन पौधों के ऊपरी भागों, मुख्यतः पत्तियों के रंध्रों से जलवाष्प निकलने की प्रक्रिया है।"
    },
    {
      "q": "Which is the largest planet in our Solar System? | हमारे सौरमंडल का सबसे बड़ा ग्रह कौन-सा है?",
      "o": [
        "Earth",
        "Saturn",
        "Jupiter",
        "Neptune"
      ],
      "a": 2,
      "e": "Jupiter is the largest planet in the Solar System by both diameter and mass. / बृहस्पति सौरमंडल का व्यास और द्रव्यमान दोनों के आधार पर सबसे बड़ा ग्रह है।"
    },
    {
      "q": "If 15 workers finish a task in 8 days, how many days will 10 workers take at the same rate? | 15 मजदूर काम 8 दिन में करते हैं। उसी दर से 10 मजदूर कितने दिन लेंगे?",
      "o": [
        "10 days",
        "12 days",
        "14 days",
        "16 days"
      ],
      "a": 1,
      "e": "For the same work, workers × days is constant. 15 × 8 = 120 worker-days; 120 ÷ 10 = 12 days. / समान काम के लिए मजदूर × दिन स्थिर रहते हैं। 15 × 8 = 120 मजदूर-दिन; 120 ÷ 10 = 12 दिन।"
    },
    {
      "q": "Choose the correct passive voice: 'They completed the work.' | सही कर्मवाच्य चुनें: 'They completed the work.'",
      "o": [
        "The work is completed by them.",
        "The work was completed by them.",
        "The work has completed by them.",
        "The work had been completing by them."
      ],
      "a": 1,
      "e": "The sentence is in the simple past tense. Its passive form uses 'was' + past participle: 'The work was completed by them.' / वाक्य Simple Past Tense में है। इसका कर्मवाच्य 'was' + past participle से बनेगा: 'The work was completed by them.'"
    },
    {
      "q": "Which schedule of the Indian Constitution deals with the allocation of seats in the Rajya Sabha? | भारतीय संविधान की कौन-सी अनुसूची राज्यसभा में सीटों के आवंटन से संबंधित है?",
      "o": [
        "Second Schedule",
        "Fourth Schedule",
        "Fifth Schedule",
        "Seventh Schedule"
      ],
      "a": 1,
      "e": "The Fourth Schedule of the Constitution provides for the allocation of seats in the Council of States (Rajya Sabha). / संविधान की चौथी अनुसूची में राज्यों की परिषद यानी राज्यसभा में सीटों के आवंटन का प्रावधान है।"
    },
    {
      "q": "The Battle of Plassey was fought in which year? | प्लासी का युद्ध किस वर्ष लड़ा गया था?",
      "o": [
        "1757",
        "1761",
        "1764",
        "1773"
      ],
      "a": 0,
      "e": "The Battle of Plassey was fought in 1757 between the forces of the East India Company and Nawab Siraj-ud-Daulah. / प्लासी का युद्ध 1757 में ईस्ट इंडिया कंपनी की सेना और नवाब सिराजुद्दौला के बीच लड़ा गया था।"
    },
    {
      "q": "What is the chemical formula of ozone? | ओजोन का रासायनिक सूत्र क्या है?",
      "o": [
        "O",
        "O₂",
        "O₃",
        "CO₂"
      ],
      "a": 2,
      "e": "An ozone molecule contains three oxygen atoms, so its chemical formula is O₃. / ओजोन के एक अणु में ऑक्सीजन के तीन परमाणु होते हैं, इसलिए इसका रासायनिक सूत्र O₃ है।"
    },
    {
      "q": "A shopkeeper marks an article 25% above cost price and gives a 10% discount. Find the profit percentage. | एक दुकानदार वस्तु का अंकित मूल्य लागत से 25% अधिक रखता है और 10% छूट देता है। लाभ प्रतिशत ज्ञात करें।",
      "o": [
        "10%",
        "12.5%",
        "15%",
        "17.5%"
      ],
      "a": 1,
      "e": "Let cost price be 100. Marked price = 125; after 10% discount, selling price = 112.5. Profit = 12.5%. | मान लें लागत मूल्य 100 है। अंकित मूल्य = 125; 10% छूट के बाद विक्रय मूल्य = 112.5। लाभ = 12.5%।"
    },
    {
      "q": "If the average of five numbers is 28 and four numbers total 106, find the fifth number. | पाँच संख्याओं का औसत 28 है और चार संख्याओं का योग 106 है। पाँचवीं संख्या ज्ञात करें।",
      "o": [
        "32",
        "34",
        "36",
        "38"
      ],
      "a": 1,
      "e": "Total of five numbers = 5 × 28 = 140. Fifth number = 140 − 106 = 34. | पाँच संख्याओं का कुल योग = 5 × 28 = 140। पाँचवीं संख्या = 140 − 106 = 34।"
    },
    {
      "q": "A train running at 54 km/h crosses a 150 m platform in 20 seconds. Find the train's length. | 54 किमी/घंटा की गति से चलती ट्रेन 150 मीटर के प्लेटफॉर्म को 20 सेकंड में पार करती है। ट्रेन की लंबाई ज्ञात करें।",
      "o": [
        "120 m",
        "140 m",
        "150 m",
        "180 m"
      ],
      "a": 2,
      "e": "54 km/h = 15 m/s. Distance in 20 seconds = 15 × 20 = 300 m. Train length = 300 − 150 = 150 m. | 54 किमी/घंटा = 15 मीटर/सेकंड। 20 सेकंड में दूरी = 15 × 20 = 300 मीटर। ट्रेन की लंबाई = 300 − 150 = 150 मीटर।"
    },
    {
      "q": "Which part of the Constitution contains the Fundamental Duties? | संविधान के किस भाग में मौलिक कर्तव्य दिए गए हैं?",
      "o": [
        "Part III",
        "Part IV",
        "Part IVA",
        "Part V"
      ],
      "a": 2,
      "e": "Fundamental Duties are listed in Part IVA of the Constitution, under Article 51A. | मौलिक कर्तव्य संविधान के भाग IVA में अनुच्छेद 51A के अंतर्गत दिए गए हैं।"
    },
    {
      "q": "The term 'Repo Rate' is associated with which institution in India? | भारत में 'रेपो दर' किस संस्था से संबंधित है?",
      "o": [
        "SEBI",
        "Reserve Bank of India",
        "NITI Aayog",
        "Finance Commission"
      ],
      "a": 1,
      "e": "The Reserve Bank of India uses the repo rate as a monetary policy tool for lending to banks against eligible securities. | भारतीय रिज़र्व बैंक पात्र प्रतिभूतियों के बदले बैंकों को ऋण देने के लिए रेपो दर को मौद्रिक नीति के साधन के रूप में उपयोग करता है।"
    },
    {
      "q": "Which river is known as the 'Dakshin Ganga'? | किस नदी को 'दक्षिण गंगा' कहा जाता है?",
      "o": [
        "Krishna",
        "Godavari",
        "Kaveri",
        "Narmada"
      ],
      "a": 1,
      "e": "The Godavari is often called the Dakshin Ganga because of its length and importance in peninsular India. | गोदावरी को उसकी लंबाई और प्रायद्वीपीय भारत में महत्व के कारण अक्सर दक्षिण गंगा कहा जाता है।"
    },
    {
      "q": "Choose the correctly punctuated sentence. | सही विराम-चिह्न वाला वाक्य चुनें।",
      "o": [
        "Where are you going.",
        "Where are you going?",
        "Where are you going!",
        "Where, are you going?"
      ],
      "a": 1,
      "e": "A direct question takes a question mark at the end. The correct sentence is 'Where are you going?' | सीधे प्रश्न के अंत में प्रश्नवाचक चिह्न (?) लगाया जाता है। सही वाक्य है: 'Where are you going?'"
    },
    {
      "q": "If 40% of a number is 96, what is the number? | किसी संख्या का 40% 96 है। संख्या ज्ञात करें।",
      "o": [
        "220",
        "230",
        "240",
        "260"
      ],
      "a": 2,
      "e": "Let the number be x. 0.40x = 96, so x = 96 ÷ 0.40 = 240. | संख्या को x मानें। 0.40x = 96, इसलिए x = 96 ÷ 0.40 = 240।"
    },
    {
      "q": "What is the structural and functional unit of the kidney? | गुर्दे की संरचनात्मक और क्रियात्मक इकाई क्या है?",
      "o": [
        "Neuron / न्यूरॉन",
        "Nephron / नेफ्रॉन",
        "Alveolus / वायुकोष्ठ",
        "Villus / आंत्रांकुर"
      ],
      "a": 1,
      "e": "The nephron is the structural and functional unit of the kidney. It filters blood and helps form urine. / नेफ्रॉन गुर्दे की संरचनात्मक और क्रियात्मक इकाई है। यह रक्त को छानने और मूत्र बनाने में मदद करता है।"
    },
    {
      "q": "The 73rd Constitutional Amendment is primarily related to: | 73वाँ संविधान संशोधन मुख्य रूप से किससे संबंधित है?",
      "o": [
        "Municipalities",
        "Panchayati Raj institutions",
        "Fundamental Duties",
        "GST"
      ],
      "a": 1,
      "e": "The 73rd Amendment gave constitutional status to Panchayati Raj institutions and added Part IX. | 73वें संविधान संशोधन ने पंचायती राज संस्थाओं को संवैधानिक दर्जा दिया और संविधान में भाग IX जोड़ा।"
    },
    {
      "q": "A person buys 12 pens for ₹180 and sells each pen for ₹18. Find the profit percentage. | एक व्यक्ति 12 पेन ₹180 में खरीदता है और प्रत्येक पेन ₹18 में बेचता है। लाभ प्रतिशत ज्ञात करें।",
      "o": [
        "10%",
        "15%",
        "20%",
        "25%"
      ],
      "a": 2,
      "e": "Cost per pen = ₹180 ÷ 12 = ₹15. Profit per pen = ₹3. Profit percentage = (3 ÷ 15) × 100 = 20%. | प्रति पेन लागत = ₹180 ÷ 12 = ₹15। प्रति पेन लाभ = ₹3। लाभ प्रतिशत = (3 ÷ 15) × 100 = 20%।"
    },
    {
      "q": "What is the SI base unit of luminous intensity? | ज्योति तीव्रता की SI मूल इकाई क्या है?",
      "o": [
        "Lux / लक्स",
        "Candela / कैंडेला",
        "Lumen / ल्यूमेन",
        "Watt / वाट"
      ],
      "a": 1,
      "e": "The candela (cd) is the SI base unit of luminous intensity. Lux measures illuminance and lumen measures luminous flux. / कैंडेला (cd) ज्योति तीव्रता की SI मूल इकाई है। लक्स प्रदीप्ति और ल्यूमेन ज्योति फ्लक्स मापता है।"
    },
    {
      "q": "A number multiplied by 9 gives 72. What is the number? | एक संख्या को 9 से गुणा करने पर 72 मिलता है। संख्या क्या है?",
      "o": [
        "6",
        "7",
        "8",
        "9"
      ],
      "a": 2,
      "e": "Divide 72 by 9: 72 ÷ 9 = 8. / 72 को 9 से भाग दें: 72 ÷ 9 = 8।"
    },
    {
      "q": "The HCF of two numbers is 6 and their LCM is 36. What is their product? | दो संख्याओं का म.स.प. 6 और ल.स.प. 36 है। उनका गुणनफल क्या है?",
      "o": [
        "180",
        "216",
        "240",
        "252"
      ],
      "a": 1,
      "e": "Product = HCF × LCM = 6 × 36 = 216. / गुणनफल = म.स.प. × ल.स.प. = 6 × 36 = 216।"
    },
    {
      "q": "What is 35% of 480? | 480 का 35% कितना है?",
      "o": [
        "158",
        "168",
        "178",
        "188"
      ],
      "a": 1,
      "e": "35% of 480 = 0.35 × 480 = 168. / 480 का 35% = 0.35 × 480 = 168।"
    },
    {
      "q": "Find the next number: 5, 10, 20, 40, __. | अगली संख्या ज्ञात करें: 5, 10, 20, 40, __।",
      "o": [
        "60",
        "70",
        "75",
        "80"
      ],
      "a": 3,
      "e": "Each term is doubled, so the next number is 80. / प्रत्येक पद दोगुना है, इसलिए अगली संख्या 80 है।"
    },
    {
      "q": "A square has an area of 196 cm². What is its perimeter? | एक वर्ग का क्षेत्रफल 196 सेमी² है। उसका परिमाप कितना है?",
      "o": [
        "48 cm / 48 सेमी",
        "52 cm / 52 सेमी",
        "56 cm / 56 सेमी",
        "64 cm / 64 सेमी"
      ],
      "a": 2,
      "e": "The side is √196 = 14 cm. Perimeter = 4 × 14 = 56 cm. / भुजा = √196 = 14 सेमी। परिमाप = 4 × 14 = 56 सेमी।"
    },
    {
      "q": "Two numbers are in the ratio 3:5 and their sum is 64. What is the smaller number? | दो संख्याओं का अनुपात 3:5 है और योग 64 है। छोटी संख्या क्या है?",
      "o": [
        "20",
        "24",
        "30",
        "40"
      ],
      "a": 1,
      "e": "There are 8 parts; each is 8, so the smaller number is 24. / कुल 8 भाग हैं; एक भाग 8 है, छोटी संख्या 24 है।"
    },
    {
      "q": "A shop gives successive discounts of 10% and 20%. The equivalent single discount is: | 10% और 20% की क्रमिक छूट के बराबर एकल छूट?",
      "o": [
        "28%",
        "30%",
        "32%",
        "18%"
      ],
      "a": 0,
      "e": "After a 10% discount, 90% of the price remains. A further 20% discount leaves 80% of that: 0.90 × 0.80 = 0.72. The total discount is 1 − 0.72 = 28%. | 10% छूट के बाद कीमत 90% रहती है। फिर 20% छूट के बाद 0.90 × 0.80 = 0.72 यानी 72% कीमत बचती है। कुल छूट 28% है।"
    },
    {
      "q": "If the average of 6 numbers is 14, their total is: | 6 संख्याओं का औसत 14 है। उनका योग?",
      "o": [
        "72",
        "78",
        "84",
        "90"
      ],
      "a": 2,
      "e": "Average = total ÷ number of values. Therefore total = 14 × 6 = 84. | औसत = कुल योग ÷ संख्याओं की संख्या। इसलिए कुल योग = 14 × 6 = 84।"
    },
    {
      "q": "Which part of the Constitution contains Fundamental Rights? | संविधान के किस भाग में मौलिक अधिकार हैं?",
      "o": [
        "Part II / भाग II",
        "Part III / भाग III",
        "Part IV / भाग IV",
        "Part IVA / भाग IVA"
      ],
      "a": 1,
      "e": "Fundamental Rights are provided in Part III of the Constitution of India, covering Articles 12 to 35. | भारतीय संविधान के भाग III में अनुच्छेद 12 से 35 तक मौलिक अधिकार दिए गए हैं।"
    },
    {
      "q": "Choose the correctly spelt word. | सही वर्तनी चुनें।",
      "o": [
        "Privilege",
        "Privilage",
        "Previlege",
        "Priviledge"
      ],
      "a": 0,
      "e": "“Privilege” is the correct spelling. The other options contain spelling errors. | “Privilege” सही वर्तनी है। अन्य विकल्पों में वर्तनी की गलतियाँ हैं।"
    },
    {
      "q": "A 240 m train crosses a pole in 12 seconds. Its speed is: | 240 मीटर लंबी ट्रेन खंभे को 12 सेकंड में पार करती है। गति?",
      "o": [
        "60 km/h",
        "66 km/h",
        "72 km/h",
        "80 km/h"
      ],
      "a": 2,
      "e": "Speed = distance ÷ time = 240 ÷ 12 = 20 m/s. Converting to km/h: 20 × 3.6 = 72 km/h. | गति = दूरी ÷ समय = 240 ÷ 12 = 20 मीटर/सेकंड। किमी/घंटा में: 20 × 3.6 = 72 किमी/घंटा।"
    },
    {
      "q": "The sum of the first 20 natural numbers is: | पहली 20 प्राकृतिक संख्याओं का योग कितना है?",
      "o": [
        "190",
        "200",
        "210",
        "220"
      ],
      "a": 2,
      "e": "Use n(n+1)/2. For n=20: 20×21÷2=210. Correct answer: 210. | योग का सूत्र n(n+1)/2 है। n=20 रखने पर 20×21÷2=210। सही उत्तर: 210।"
    },
    {
      "q": "If 40% of a number is 80, the number is: | किसी संख्या का 40% 80 है। संख्या क्या है?",
      "o": [
        "160",
        "180",
        "200",
        "220"
      ],
      "a": 2,
      "e": "Let the number be x. 0.40x = 80, so x = 80 ÷ 0.40 = 200. / संख्या x मानें। 0.40x = 80, इसलिए x = 80 ÷ 0.40 = 200।"
    },
    {
      "q": "A train covers 300 km in 5 hours. Find its average speed. | ट्रेन 5 घंटे में 300 किमी चलती है। औसत गति ज्ञात करें।",
      "o": [
        "50 km/h",
        "55 km/h",
        "60 km/h",
        "65 km/h"
      ],
      "a": 2,
      "e": "Average speed = 300÷5 = 60 km/h. / औसत गति = 300÷5 = 60 किमी/घंटा।"
    },
    {
      "q": "Which Article of the Indian Constitution prohibits discrimination on specified grounds? | भारतीय संविधान का कौन-सा अनुच्छेद निर्दिष्ट आधारों पर भेदभाव को प्रतिबंधित करता है?",
      "o": [
        "Article 14",
        "Article 15",
        "Article 19",
        "Article 21"
      ],
      "a": 1,
      "e": "Article 15 prohibits discrimination by the State on grounds of religion, race, caste, sex or place of birth, subject to the provisions of the Article. / अनुच्छेद 15 धर्म, मूलवंश, जाति, लिंग या जन्मस्थान के आधार पर राज्य द्वारा भेदभाव को प्रतिबंधित करता है, अनुच्छेद के प्रावधानों के अधीन।"
    },
    {
      "q": "Who founded the Maurya Empire? | मौर्य साम्राज्य की स्थापना किसने की?",
      "o": [
        "Ashoka",
        "Bindusara",
        "Chandragupta Maurya",
        "Harsha"
      ],
      "a": 2,
      "e": "Chandragupta Maurya founded the Maurya Empire around 322 BCE with the guidance of Chanakya; Ashoka was a later emperor. Correct answer: Chandragupta Maurya. | चंद्रगुप्त मौर्य ने लगभग 322 ईसा पूर्व चाणक्य के मार्गदर्शन में मौर्य साम्राज्य स्थापित किया। अशोक बाद के सम्राट थे। सही उत्तर: Chandragupta Maurya।"
    },
    {
      "q": "Which blood component helps in clotting? | रक्त का थक्का जमाने में कौन-सा रक्त घटक मदद करता है?",
      "o": [
        "RBC",
        "WBC",
        "Platelets",
        "Plasma"
      ],
      "a": 2,
      "e": "Platelets are small cell fragments that gather at an injury site and help form a blood clot. They are not complete cells. / प्लेटलेट्स छोटी कोशिका-खंडिकाएँ हैं जो चोट के स्थान पर इकट्ठा होकर रक्त का थक्का बनाने में मदद करती हैं। ये पूर्ण कोशिकाएँ नहीं हैं।"
    },
    {
      "q": "Choose the correctly spelt word. | सही वर्तनी वाला शब्द चुनें।",
      "o": [
        "Millennium",
        "Millenium",
        "Millinium",
        "Milennium"
      ],
      "a": 0,
      "e": "The correct spelling is “Millennium”, with double l and double n. / सही वर्तनी “Millennium” है, जिसमें l और n दोनों दो-दो बार आते हैं।"
    },
    {
      "q": "If the ratio is 4:7 and the smaller number is 28, the larger is: | अनुपात 4:7 है और छोटी संख्या 28 है। बड़ी संख्या क्या होगी?",
      "o": [
        "42",
        "49",
        "56",
        "63"
      ],
      "a": 1,
      "e": "For ratio 4:7, the smaller number 28 represents 4 parts, so 1 part = 28 ÷ 4 = 7. The larger number = 7 × 7 = 49. | अनुपात 4:7 में छोटी संख्या 28 के 4 भाग हैं, इसलिए 1 भाग = 28 ÷ 4 = 7। बड़ी संख्या = 7 × 7 = 49।"
    },
    {
      "q": "The headquarters of the United Nations is in: | संयुक्त राष्ट्र का मुख्यालय कहाँ है?",
      "o": [
        "Geneva",
        "New York",
        "Paris",
        "London"
      ],
      "a": 1,
      "e": "The UN's main headquarters is in New York City, United States; Geneva and Vienna host major UN offices, not the main headquarters. Correct answer: New York. | संयुक्त राष्ट्र का मुख्यालय न्यूयॉर्क शहर, अमेरिका में है। जिनेवा और वियना में बड़े कार्यालय हैं, मुख्यालय नहीं। सही उत्तर: New York।"
    },
    {
      "q": "Which device converts electrical energy into mechanical energy? | कौन-सा उपकरण विद्युत ऊर्जा को यांत्रिक ऊर्जा में बदलता है?",
      "o": [
        "Generator",
        "Motor",
        "Transformer",
        "Battery"
      ],
      "a": 1,
      "e": "An electric motor converts electrical energy into mechanical motion. | इलेक्ट्रिक मोटर विद्युत ऊर्जा को यांत्रिक गति या ऊर्जा में बदलती है। A generator performs the reverse conversion. Correct answer: Motor. | इलेक्ट्रिक मोटर विद्युत ऊर्जा को यांत्रिक गति में बदलती है। जनरेटर इसका उल्टा करता है। सही उत्तर: Motor।"
    },
    {
      "q": "A number is increased by 20% and then decreased by 20%. Net change? | किसी संख्या को 20% बढ़ाकर फिर 20% घटाया जाए तो कुल परिवर्तन?",
      "o": [
        "No change / कोई परिवर्तन नहीं",
        "4% decrease / 4% कमी",
        "4% increase / 4% वृद्धि",
        "2% decrease / 2% कमी"
      ],
      "a": 1,
      "e": "Take the original number as 100. After a 20% increase it becomes 120; reducing 120 by 20% gives 96. Net change = 4% decrease. / मूल संख्या 100 मानें: 20% बढ़ने पर 120 और फिर 20% घटने पर 96। कुल कमी 4% है।"
    },
    {
      "q": "If 12 men complete work in 15 days, 20 men complete it in: | 12 व्यक्ति काम 15 दिन में करते हैं, 20 व्यक्ति कितने दिन में करेंगे?",
      "o": [
        "8 days / 8 दिन",
        "9 days / 9 दिन",
        "10 days / 10 दिन",
        "12 days / 12 दिन"
      ],
      "a": 1,
      "e": "Total work=12×15=180 man-days. With 20 equally efficient workers, time=180÷20=9 days. Correct answer: 9 days / 9 दिन. | कुल काम=12×15=180 man-days। समान क्षमता वाले 20 मजदूर समय=180÷20=9 दिन लेंगे। सही उत्तर: 9 days / 9 दिन।"
    },
    {
      "q": "The sum of the first  n natural numbers is: | पहली n प्राकृतिक संख्याओं का योग है:",
      "o": [
        "n²",
        "n(n+1)/2",
        "n(n-1)/2",
        "2n"
      ],
      "a": 1,
      "e": "The sum of the first n natural numbers is n(n+1)/2, obtained by pairing the first and last terms. Correct answer: n(n+1)/2. | पहली n प्राकृतिक संख्याओं का योग n(n+1)/2 है। इसे पहली और आखिरी संख्याओं के जोड़े बनाकर निकाला जा सकता है। सही उत्तर: n(n+1)/2।"
    },
    {
      "q": "Which schedule of the Constitution deals with recognized languages? | संविधान की कौन-सी अनुसूची मान्यता प्राप्त भाषाओं से संबंधित है?",
      "o": [
        "Fifth / पाँचवीं",
        "Seventh / सातवीं",
        "Eighth / आठवीं",
        "Tenth / दसवीं"
      ],
      "a": 2,
      "e": "The Eighth Schedule lists the Constitutionally recognised languages; it currently contains 22 languages. Correct answer: Eighth / आठवीं. | आठवीं अनुसूची में संविधान द्वारा मान्यता प्राप्त भाषाएँ हैं। वर्तमान में इसमें 22 भाषाएँ हैं। सही उत्तर: Eighth / आठवीं।"
    },
    {
      "q": "A train 150 m long passes a pole in 10 seconds. Its speed is: | 150 मीटर लंबी ट्रेन 10 सेकंड में खंभा पार करती है। गति?",
      "o": [
        "45 km/h",
        "54 km/h",
        "60 km/h",
        "72 km/h"
      ],
      "a": 1,
      "e": "Distance while crossing a pole is the train's length: speed = 150÷10 = 15 m/s = 54 km/h. / खंभा पार करते समय दूरी ट्रेन की लंबाई 150 मीटर है; गति 150÷10=15 मीटर/सेकंड = 54 किमी/घंटा।"
    },
    {
      "q": "If x/5 = 7, then x equals: | यदि x/5 = 7, तो x कितना है?",
      "o": [
        "12",
        "25",
        "30",
        "35"
      ],
      "a": 3,
      "e": "Multiply both sides by 5: x=7×5=35. Correct answer: 35. | दोनों पक्षों को 5 से गुणा करें: x=7×5=35। सही उत्तर: 35।"
    },
    {
      "q": "Which Article provides the procedure for amendment of the Constitution? | संविधान संशोधन की प्रक्रिया किस अनुच्छेद में है?",
      "o": [
        "32",
        "110",
        "368",
        "356"
      ],
      "a": 2,
      "e": "Article 368 sets out Parliament's power and procedure to amend the Constitution; certain amendments also require ratification by at least half the states. Correct answer: 368. | अनुच्छेद 368 संविधान संशोधन की संसद की शक्ति और प्रक्रिया बताता है। कुछ संशोधनों के लिए कम-से-कम आधे राज्यों की पुष्टि भी चाहिए। सही उत्तर: 368।"
    },
    {
      "q": "Choose the correctly spelled word. | सही वर्तनी वाला शब्द चुनें।",
      "o": [
        "Embarassment",
        "Embarrassment",
        "Embarrasment",
        "Embarrasement"
      ],
      "a": 1,
      "e": "The correct spelling is “Embarrassment”, with double r and double s. / सही वर्तनी “Embarrassment” है, जिसमें r और s दोनों दो-दो बार आते हैं।"
    },
    {
      "q": "If x + 1/x = 5, find x² + 1/x². | यदि x + 1/x = 5, तो x² + 1/x² ज्ञात करें।",
      "o": [
        "21",
        "23",
        "25",
        "27"
      ],
      "a": 1,
      "e": "Squaring gives x² + 2 + 1/x² = 25, so the required value is 23. / वर्ग करने पर x² + 2 + 1/x² = 25; अतः उत्तर 23 है।"
    },
    {
      "q": "A and B invest ₹4,000 and ₹6,000 for the same period. If total profit is ₹2,500, B's share is: | A और B समान अवधि के लिए ₹4,000 और ₹6,000 लगाते हैं। कुल लाभ ₹2,500 हो तो B का हिस्सा है:",
      "o": [
        "₹1,000",
        "₹1,250",
        "₹1,500",
        "₹1,750"
      ],
      "a": 2,
      "e": "Profit ratio = 4:6 = 2:3. B receives 3/5 × 2,500 = ₹1,500. / लाभ अनुपात 2:3 है। B का हिस्सा 3/5 × 2,500 = ₹1,500 है।"
    },
    {
      "q": "The difference between compound interest and simple interest on ₹2,000 for 2 years at 10% is: | ₹2,000 पर 10% वार्षिक दर से 2 वर्ष के चक्रवृद्धि और साधारण ब्याज का अंतर है:",
      "o": [
        "₹10",
        "₹20",
        "₹30",
        "₹40"
      ],
      "a": 1,
      "e": "For two years, the difference is P × (R/100)² = 2,000 × 0.01 = ₹20. / दो वर्षों के लिए अंतर P × (R/100)² = 2,000 × 0.01 = ₹20 है।"
    },
    {
      "q": "If the radius of a circle is doubled, its area becomes: | वृत्त की त्रिज्या दोगुनी करने पर क्षेत्रफल हो जाता है:",
      "o": [
        "2 times",
        "3 times",
        "4 times",
        "8 times"
      ],
      "a": 2,
      "e": "Area = πr². Doubling the radius gives π(2r)² = 4πr². / क्षेत्रफल πr² है। त्रिज्या दोगुनी करने पर क्षेत्रफल चार गुना हो जाता है।"
    },
    {
      "q": "The sum of the interior angles of a hexagon is: | षट्भुज के आंतरिक कोणों का योग है:",
      "o": [
        "540°",
        "600°",
        "720°",
        "900°"
      ],
      "a": 2,
      "e": "Sum = (n−2) × 180° = (6−2) × 180° = 720°. / योग = (n−2) × 180° = 4 × 180° = 720°।"
    },
    {
      "q": "A man rows 24 km downstream in 3 hours and upstream in 4 hours. Speed of the stream is: | व्यक्ति 24 किमी धारा के साथ 3 घंटे और विपरीत दिशा में 4 घंटे में तय करता है। धारा की गति है:",
      "o": [
        "0.5 km/h",
        "1 km/h",
        "1.5 km/h",
        "2 km/h"
      ],
      "a": 1,
      "e": "Downstream speed = 8 km/h; upstream speed = 6 km/h. Stream speed = (8−6)/2 = 1 km/h. / धारा के साथ गति 8 और विपरीत 6 किमी/घंटा है। धारा की गति 1 किमी/घंटा है।"
    },
    {
      "q": "If 12 men or 18 women complete the same work in 10 days, the efficiency ratio of one man to one woman is: | 12 पुरुष या 18 महिलाएँ समान काम 10 दिन में करती हैं। एक पुरुष और एक महिला की क्षमता का अनुपात है:",
      "o": [
        "2:3",
        "3:2",
        "1:2",
        "2:1"
      ],
      "a": 1,
      "e": "Equal work gives 12 men = 18 women; one man's efficiency to one woman's is 18:12 = 3:2. / समान काम के लिए 12 पुरुष = 18 महिलाएँ; अनुपात 18:12 = 3:2 है।"
    },
    {
      "q": "The median of 3, 7, 9, 12, 15, 18, 21 is: | 3, 7, 9, 12, 15, 18, 21 की माध्यिका है:",
      "o": [
        "9",
        "12",
        "15",
        "18"
      ],
      "a": 1,
      "e": "There are seven ordered values; the middle, fourth value is 12. / सात क्रमबद्ध संख्याओं में बीच की चौथी संख्या 12 है।"
    },
    {
      "q": "If a:b = 4:7 and b:c = 14:15, then a:c is: | यदि a:b = 4:7 और b:c = 14:15, तो a:c है:",
      "o": [
        "4:15",
        "8:15",
        "14:15",
        "2:5"
      ],
      "a": 1,
      "e": "Make b equal: 4:7 becomes 8:14. Thus a:b:c = 8:14:15 and a:c = 8:15. / b को समान करने पर 8:14 और 14:15 मिलता है; इसलिए a:c = 8:15।"
    },
    {
      "q": "A rectangle is 15 cm long and 8 cm wide. What is its area? | एक आयत की लंबाई 15 सेमी और चौड़ाई 8 सेमी है। उसका क्षेत्रफल कितना है?",
      "o": [
        "100 cm² / 100 सेमी²",
        "110 cm² / 110 सेमी²",
        "120 cm² / 120 सेमी²",
        "130 cm² / 130 सेमी²"
      ],
      "a": 2,
      "e": "Area of a rectangle = length × width = 15 × 8 = 120 cm². / आयत का क्षेत्रफल = लंबाई × चौड़ाई = 15 × 8 = 120 सेमी²।"
    },
    {
      "q": "Choose the correct indirect speech: He said, “I am busy.” | सही अप्रत्यक्ष कथन चुनें।",
      "o": [
        "He said that I am busy.",
        "He said that he was busy.",
        "He says he had busy.",
        "He said that he is busy yesterday."
      ],
      "a": 1,
      "e": "With a past reporting verb, 'am' generally changes to 'was' and 'I' changes to 'he'. / भूतकालीन reporting verb के साथ 'am' सामान्यतः 'was' और 'I' बदलकर 'he' होता है।"
    },
    {
      "q": "Choose the correctly spelled word. | सही वर्तनी वाला शब्द चुनें।",
      "o": [
        "Conscientious",
        "Consciencious",
        "Consientious",
        "Conscientous"
      ],
      "a": 0,
      "e": "Conscientious is the correct spelling; it means careful and diligent. / Conscientious सही वर्तनी है; इसका अर्थ सावधान और कर्तव्यनिष्ठ है।"
    },
    {
      "q": "In 'She ran quickly', the word 'quickly' is a: | 'She ran quickly' में 'quickly' कौन-सा शब्द-भेद है?",
      "o": [
        "Noun",
        "Adjective",
        "Adverb",
        "Preposition"
      ],
      "a": 2,
      "e": "Quickly modifies the verb 'ran' by telling how she ran, so it is an adverb. / Quickly बताता है कि वह कैसे दौड़ी; यह क्रिया-विशेषण है।"
    },
    {
      "q": "Which Article provides for the office of the Comptroller and Auditor General of India? | भारत के नियंत्रक एवं महालेखा परीक्षक के पद का प्रावधान किस अनुच्छेद में है?",
      "o": [
        "Article 76",
        "Article 148",
        "Article 280",
        "Article 324"
      ],
      "a": 1,
      "e": "Article 148 provides for the Comptroller and Auditor General of India. / अनुच्छेद 148 भारत के नियंत्रक एवं महालेखा परीक्षक का प्रावधान करता है।"
    },
    {
      "q": "Which Indian state has the largest area? | क्षेत्रफल के आधार पर भारत का सबसे बड़ा राज्य कौन-सा है?",
      "o": [
        "Madhya Pradesh / मध्य प्रदेश",
        "Maharashtra / महाराष्ट्र",
        "Rajasthan / राजस्थान",
        "Uttar Pradesh / उत्तर प्रदेश"
      ],
      "a": 2,
      "e": "Rajasthan is India's largest state by area. / क्षेत्रफल के आधार पर राजस्थान भारत का सबसे बड़ा राज्य है।"
    },
    {
      "q": "Which enzyme in saliva begins the digestion of starch? | लार में कौन-सा एंजाइम स्टार्च का पाचन शुरू करता है?",
      "o": [
        "Pepsin",
        "Salivary amylase",
        "Trypsin",
        "Lipase"
      ],
      "a": 1,
      "e": "Salivary amylase begins breaking starch into smaller carbohydrates in the mouth. / लार का एमाइलेज मुँह में स्टार्च को छोटे कार्बोहाइड्रेट में तोड़ना शुरू करता है।"
    },
    {
      "q": "Which metal is liquid at ordinary room temperature? | सामान्य कमरे के तापमान पर कौन-सी धातु द्रव होती है?",
      "o": [
        "Iron",
        "Mercury",
        "Aluminium",
        "Copper"
      ],
      "a": 1,
      "e": "Mercury is a metal that is liquid at ordinary room temperature. / पारा सामान्य कमरे के तापमान पर द्रव रहने वाली धातु है।"
    },
    {
      "q": "The first Indian to win an individual Olympic gold medal was: | व्यक्तिगत ओलंपिक स्वर्ण पदक जीतने वाले पहले भारतीय कौन थे?",
      "o": [
        "Abhinav Bindra",
        "Neeraj Chopra",
        "Rajyavardhan Singh Rathore",
        "Leander Paes"
      ],
      "a": 0,
      "e": "Abhinav Bindra won India's first individual Olympic gold medal at the 2008 Beijing Olympics. / अभिनव बिंद्रा ने 2008 बीजिंग ओलंपिक में भारत का पहला व्यक्तिगत ओलंपिक स्वर्ण पदक जीता।"
    },
    {
      "q": "Which Indian state has the longest coastline among Indian states? | भारतीय राज्यों में सबसे लंबा समुद्री तट किस राज्य का है?",
      "o": [
        "Tamil Nadu",
        "Andhra Pradesh",
        "Gujarat",
        "Maharashtra"
      ],
      "a": 2,
      "e": "Gujarat has the longest coastline among Indian states. / भारतीय राज्यों में गुजरात का समुद्री तट सबसे लंबा है।"
    },
    {
      "q": "Which organisation publishes the Human Development Report? | मानव विकास रिपोर्ट कौन-सा संगठन प्रकाशित करता है?",
      "o": [
        "World Bank",
        "UNDP",
        "WTO",
        "UNESCO"
      ],
      "a": 1,
      "e": "The United Nations Development Programme (UNDP) publishes the Human Development Report. / संयुक्त राष्ट्र विकास कार्यक्रम (UNDP) मानव विकास रिपोर्ट प्रकाशित करता है।"
    }
  ],
  "sscChslQuestions": [
    {
      "q": "Simplify: 36 ÷ 6 × 3. | सरल करें: 36 ÷ 6 × 3।",
      "o": [
        "2",
        "6",
        "18",
        "108"
      ],
      "a": 2,
      "e": "Division and multiplication have equal precedence, so calculate from left to right: 36 ÷ 6 = 6, then 6 × 3 = 18. / भाग और गुणा की प्राथमिकता समान होती है, इसलिए बाएँ से दाएँ हल करें: 36 ÷ 6 = 6, फिर 6 × 3 = 18।"
    },
    {
      "q": "Choose the synonym of 'Brief'. | 'Brief' का समानार्थी चुनें।",
      "o": [
        "Short",
        "Long",
        "Late",
        "Wide"
      ],
      "a": 0,
      "e": "Brief means short in length or duration. Therefore, 'Short' is its synonym. / Brief का अर्थ कम लंबाई या अवधि वाला होता है। इसलिए इसका समानार्थी Short है।"
    },
    {
      "q": "Which key is used to refresh a webpage? | वेबपेज रीफ्रेश करने के लिए कौन-सी कुंजी उपयोग होती है?",
      "o": [
        "F1",
        "F2",
        "F5",
        "F12"
      ],
      "a": 2,
      "e": "On most Windows browsers, F5 reloads or refreshes the current webpage. / अधिकांश Windows ब्राउज़र में F5 दबाने से वर्तमान वेबपेज रीफ्रेश होता है।"
    },
    {
      "q": "The capital of Australia is: | ऑस्ट्रेलिया की राजधानी है:",
      "o": [
        "Sydney",
        "Melbourne",
        "Canberra",
        "Perth"
      ],
      "a": 2,
      "e": "Canberra is Australia's capital. Sydney and Melbourne are larger, well-known cities, but neither is the national capital. / कैनबरा ऑस्ट्रेलिया की राजधानी है। सिडनी और मेलबर्न बड़े प्रसिद्ध शहर हैं, लेकिन राष्ट्रीय राजधानी नहीं हैं।"
    },
    {
      "q": "Find 15% of 600. | 600 का 15% ज्ञात करें।",
      "o": [
        "60",
        "75",
        "90",
        "120"
      ],
      "a": 2,
      "e": "15% of 600 = (15 ÷ 100) × 600 = 90. / 600 का 15% = (15 ÷ 100) × 600 = 90।"
    },
    {
      "q": "A person who writes poems is called a: | कविता लिखने वाले व्यक्ति को क्या कहते हैं?",
      "o": [
        "Novelist",
        "Poet",
        "Editor",
        "Dramatist"
      ],
      "a": 1,
      "e": "A person who writes poems is called a poet. / कविता लिखने वाले व्यक्ति को Poet यानी कवि कहा जाता है।"
    },
    {
      "q": "Deficiency of which vitamin can cause night blindness? | किस विटामिन की कमी से रतौंधी हो सकती है?",
      "o": [
        "Vitamin A / विटामिन A",
        "Vitamin B1 / विटामिन B1",
        "Vitamin C / विटामिन C",
        "Vitamin K / विटामिन K"
      ],
      "a": 0,
      "e": "Vitamin A is needed for normal vision; its deficiency can cause night blindness. / सामान्य दृष्टि के लिए विटामिन A आवश्यक है; इसकी कमी से रतौंधी हो सकती है।"
    },
    {
      "q": "Complete the series: 2, 6, 12, 20, 30, __ | श्रेणी पूरी करें।",
      "o": [
        "36",
        "40",
        "42",
        "44"
      ],
      "a": 2,
      "e": "The differences are 4, 6, 8 and 10, increasing by 2 each time. The next difference is 12, so 30 + 12 = 42. / अंतर 4, 6, 8 और 10 हैं, जो हर बार 2 बढ़ते हैं। अगला अंतर 12 होगा; इसलिए 30 + 12 = 42।"
    },
    {
      "q": "Choose the correct plural form of 'child'. | 'Child' का सही बहुवचन चुनें।",
      "o": [
        "Childs",
        "Childes",
        "Children",
        "Childrens"
      ],
      "a": 2,
      "e": "The irregular plural of 'child' is 'children'. / 'Child' का अनियमित बहुवचन 'children' है।"
    },
    {
      "q": "Choose the correctly punctuated sentence. | सही विराम-चिह्न वाला वाक्य चुनें।",
      "o": [
        "What a beautiful day!",
        "What a beautiful day?",
        "What a beautiful day,",
        "What a beautiful day;"
      ],
      "a": 0,
      "e": "The exclamation mark (!) is used to express a strong feeling or emotion. The sentence expresses admiration, so “What a beautiful day!” is correctly punctuated. | विस्मयादिबोधक चिह्न (!) खुशी या प्रशंसा जैसी तीव्र भावना दिखाता है। इसलिए सही वाक्य “What a beautiful day!” है।"
    },
    {
      "q": "Choose the correct synonym of 'Abundant'. | 'Abundant' का सही समानार्थी चुनें।",
      "o": [
        "Scarce",
        "Plentiful",
        "Empty",
        "Limited"
      ],
      "a": 1,
      "e": "Abundant means available in large quantities; plentiful is its synonym. | Abundant का अर्थ बड़ी मात्रा में उपलब्ध होना है; Plentiful इसका समानार्थी शब्द है।"
    },
    {
      "q": "If 3x + 7 = 28, find x. | यदि 3x + 7 = 28, तो x ज्ञात करें।",
      "o": [
        "5",
        "6",
        "7",
        "8"
      ],
      "a": 2,
      "e": "Subtract 7 from both sides: 3x = 21; divide by 3, so x = 7. | दोनों तरफ से 7 घटाने पर 3x = 21 मिलता है। अब 3 से भाग देने पर x = 7 होगा।"
    },
    {
      "q": "Find the missing term: 4, 9, 19, 39, __. | लुप्त पद ज्ञात करें।",
      "o": [
        "59",
        "69",
        "79",
        "89"
      ],
      "a": 2,
      "e": "Each term is multiplied by 2 and then 1 is added: 39 × 2 + 1 = 79. | हर पद को 2 से गुणा करके 1 जोड़ते हैं: 39 × 2 + 1 = 79।"
    },
    {
      "q": "The plural of 'criterion' is: | 'Criterion' का बहुवचन क्या है?",
      "o": [
        "Criterions",
        "Criteria",
        "Criterias",
        "Criterion"
      ],
      "a": 1,
      "e": "Criterion is a Greek-derived noun; its standard plural form is criteria. | Criterion ग्रीक मूल का शब्द है; इसका मानक बहुवचन Criteria होता है।"
    },
    {
      "q": "A sum becomes ₹1,320 at 5% simple interest in 2 years. Find the principal. | 5% साधारण ब्याज से 2 वर्ष बाद राशि ₹1,320 है। मूलधन ज्ञात करें।",
      "o": [
        "₹1,100",
        "₹1,150",
        "₹1,200",
        "₹1,250"
      ],
      "a": 2,
      "e": "Amount = P(1 + 0.05 × 2) = 1.10P. Therefore P = ₹1,320 ÷ 1.10 = ₹1,200. | राशि = P(1 + 0.05 × 2) = 1.10P। इसलिए मूलधन P = ₹1,320 ÷ 1.10 = ₹1,200 होगा।"
    },
    {
      "q": "A typist types 45 words per minute. How many words in 8 minutes? | एक टाइपिस्ट 45 शब्द प्रति मिनट टाइप करता है। 8 मिनट में कितने शब्द?",
      "o": [
        "320",
        "340",
        "360",
        "380"
      ],
      "a": 2,
      "e": "45 × 8 = 360 words. / 45 × 8 = 360 शब्द।"
    },
    {
      "q": "Choose the correctly spelt word. | सही वर्तनी वाला शब्द चुनें।",
      "o": [
        "Conscience",
        "Concience",
        "Consciense",
        "Conscence"
      ],
      "a": 0,
      "e": "The correct spelling is “Conscience” (C-O-N-S-C-I-E-N-C-E). / सही वर्तनी “Conscience” है।"
    },
    {
      "q": "Which shortcut selects all text in most editors? | अधिकांश एडिटर में पूरा टेक्स्ट चुनने की शॉर्टकट कुंजी?",
      "o": [
        "Ctrl + A",
        "Ctrl + C",
        "Ctrl + V",
        "Ctrl + Z"
      ],
      "a": 0,
      "e": "Ctrl + A selects all. / Ctrl + A से पूरा टेक्स्ट चुना जाता है।"
    },
    {
      "q": "What is 3/5 of 250? | 250 का 3/5 कितना है?",
      "o": [
        "125",
        "140",
        "150",
        "175"
      ],
      "a": 2,
      "e": "3/5 of 250 = (250 ÷ 5) × 3 = 50 × 3 = 150. | 250 का 3/5 = (250 ÷ 5) × 3 = 50 × 3 = 150।"
    },
    {
      "q": "Which planet is known as the Red Planet? | किस ग्रह को लाल ग्रह कहा जाता है?",
      "o": [
        "Venus / शुक्र",
        "Mars / मंगल",
        "Jupiter / बृहस्पति",
        "Mercury / बुध"
      ],
      "a": 1,
      "e": "Mars appears reddish because iron minerals in its surface dust and rocks have oxidized, giving it a rusty color. | मंगल की सतह की धूल और चट्टानों में लौह खनिजों के ऑक्सीकरण के कारण यह लाल दिखाई देता है।"
    },
    {
      "q": "Choose the correctly spelt word. | सही वर्तनी चुनें।",
      "o": [
        "Environment",
        "Enviroment",
        "Envirnoment",
        "Environmant"
      ],
      "a": 0,
      "e": "“Environment” is the correct spelling. It refers to the natural world and the surroundings in which living things exist. | “Environment” की वर्तनी सही है। इसका अर्थ प्राकृतिक संसार और हमारे आसपास का परिवेश है।"
    },
    {
      "q": "The square root of 1,444 is: | 1,444 का वर्गमूल है:",
      "o": [
        "36",
        "37",
        "38",
        "39"
      ],
      "a": 2,
      "e": "38 × 38 = 1,444, so the square root of 1,444 is 38. | 38 × 38 = 1,444 होता है, इसलिए 1,444 का वर्गमूल 38 है।"
    },
    {
      "q": "Who is the ex-officio Chairperson of the Rajya Sabha? | राज्यसभा का पदेन सभापति कौन होता है?",
      "o": [
        "President / राष्ट्रपति",
        "Vice-President / उपराष्ट्रपति",
        "Prime Minister / प्रधानमंत्री",
        "Speaker / अध्यक्ष"
      ],
      "a": 1,
      "e": "The Vice-President of India is the ex-officio Chairperson of the Rajya Sabha. | भारत के उपराष्ट्रपति राज्यसभा के पदेन सभापति होते हैं।"
    },
    {
      "q": "Find 18% of 250. | 250 का 18% ज्ञात करें।",
      "o": [
        "35",
        "40",
        "45",
        "50"
      ],
      "a": 2,
      "e": "18% of 250 = 250 × 18 ÷ 100 = 45. / 250 का 18% = 250 × 18 ÷ 100 = 45।"
    },
    {
      "q": "The average of first five odd numbers is: | पहली पाँच विषम संख्याओं का औसत है:",
      "o": [
        "4",
        "5",
        "6",
        "7"
      ],
      "a": 1,
      "e": "The first five odd numbers are 1, 3, 5, 7, 9. Their sum is 25, and 25÷5=5. Correct answer: 5. | पहली पाँच विषम संख्याएँ 1, 3, 5, 7, 9 हैं। योग 25 है और औसत 25÷5=5। सही उत्तर: 5।"
    },
    {
      "q": "Choose the antonym of 'Ancient'. | 'Ancient' का विलोम चुनें।",
      "o": [
        "Old",
        "Modern",
        "Historic",
        "Past"
      ],
      "a": 1,
      "e": "Ancient means very old; modern refers to the present or recent times, so modern is its opposite. Correct answer: Modern. | Ancient का अर्थ प्राचीन है; Modern का अर्थ आधुनिक/वर्तमान समय का है, इसलिए यह विलोम है। सही उत्तर: Modern।"
    },
    {
      "q": "Who appoints the Governor of an Indian state? | भारतीय राज्य के राज्यपाल की नियुक्ति कौन करता है?",
      "o": [
        "Chief Minister",
        "President",
        "Prime Minister",
        "Chief Justice"
      ],
      "a": 1,
      "e": "Article 155 of the Constitution provides that the President appoints the Governor of a state. Correct answer: President. | संविधान का अनुच्छेद 155 कहता है कि राज्यपाल की नियुक्ति राष्ट्रपति करते हैं। सही उत्तर: President।"
    },
    {
      "q": "A dozen means: | एक दर्जन का अर्थ है:",
      "o": [
        "10",
        "12",
        "15",
        "20"
      ],
      "a": 1,
      "e": "A dozen is a counting unit equal to 12 items. Correct answer: 12. | एक दर्जन 12 वस्तुओं के बराबर गिनती की इकाई है। सही उत्तर: 12।"
    },
    {
      "q": "Choose the correct article: He is __ honest man. | सही article चुनें।",
      "o": [
        "a",
        "an",
        "the",
        "no article"
      ],
      "a": 1,
      "e": "Use “an” before a vowel sound. The h in “honest” is silent, so the phrase is “an honest man”. Correct answer: an. | स्वर ध्वनि से पहले “an” आता है। “Honest” में h मौन है, इसलिए “an honest man” सही है। सही उत्तर: an।"
    },
    {
      "q": "The currency of Japan is: | जापान की मुद्रा है:",
      "o": [
        "Won",
        "Yuan",
        "Yen",
        "Ringgit"
      ],
      "a": 2,
      "e": "Japan's currency is the yen, with symbol ¥ and currency code JPY. Correct answer: Yen. | जापान की मुद्रा येन है। इसका प्रतीक ¥ और मुद्रा कोड JPY है। सही उत्तर: Yen।"
    },
    {
      "q": "How many sides does an octagon have? | अष्टभुज की कितनी भुजाएँ होती हैं?",
      "o": [
        "6",
        "7",
        "8",
        "9"
      ],
      "a": 2,
      "e": "An octagon is a polygon with eight sides and eight angles; “octa” means eight. Correct answer: 8. | अष्टभुज आठ भुजाओं और आठ कोणों वाला बहुभुज है। “Octa” का अर्थ आठ है। सही उत्तर: 8।"
    },
    {
      "q": "Choose the correctly spelt word. | सही वर्तनी वाला शब्द चुनें।",
      "o": [
        "Questionnaire",
        "Questionaire",
        "Questionnare",
        "Questionnairre"
      ],
      "a": 0,
      "e": "The correct spelling is “Questionnaire”, with one n after “questio” and “-naire” at the end. / सही वर्तनी “Questionnaire” है।"
    },
    {
      "q": "A train covers 180 km in 3 hours. Find its average speed. | एक ट्रेन 3 घंटे में 180 किमी चलती है। औसत गति ज्ञात करें।",
      "o": [
        "50 km/h",
        "55 km/h",
        "60 km/h",
        "65 km/h"
      ],
      "a": 2,
      "e": "Average speed = 180 ÷ 3 = 60 km/h. / औसत गति = 180 ÷ 3 = 60 किमी/घंटा।"
    },
    {
      "q": "What is 40% of 350? | 350 का 40% कितना है?",
      "o": [
        "120",
        "130",
        "140",
        "150"
      ],
      "a": 2,
      "e": "EN: 40% means 40/100. Therefore, 350 × 40/100 = 140. | HI: 40% का अर्थ 40/100 है। इसलिए 350 × 40/100 = 140।"
    },
    {
      "q": "Which is the longest river in India by length within the country? | भारत में देश के भीतर बहने वाली सबसे लंबी नदी कौन-सी है?",
      "o": [
        "Godavari / गोदावरी",
        "Ganga / गंगा",
        "Narmada / नर्मदा",
        "Krishna / कृष्णा"
      ],
      "a": 1,
      "e": "The Ganga is generally identified as India's longest river within the country. / गंगा को सामान्यतः भारत के भीतर सबसे लंबी नदी माना जाता है।"
    },
    {
      "q": "The sum of the angles of a triangle is: | त्रिभुज के कोणों का योग कितना होता है?",
      "o": [
        "90°",
        "180°",
        "270°",
        "360°"
      ],
      "a": 1,
      "e": "The interior angles of every Euclidean triangle total 180°. / प्रत्येक समतलीय त्रिभुज के आंतरिक कोणों का योग 180° होता है।"
    },
    {
      "q": "Which layer of Earth's atmosphere is closest to the planet's surface? | पृथ्वी की सतह के सबसे निकट वायुमंडल की कौन-सी परत है?",
      "o": [
        "Stratosphere / समतापमंडल",
        "Mesosphere / मध्यमंडल",
        "Troposphere / क्षोभमंडल",
        "Thermosphere / तापमंडल"
      ],
      "a": 2,
      "e": "The troposphere is the lowest atmospheric layer and lies directly above Earth's surface. / क्षोभमंडल वायुमंडल की सबसे निचली परत है और पृथ्वी की सतह के ठीक ऊपर स्थित है।"
    },
    {
      "q": "A shopkeeper marks an item at ₹500 and gives a 10% discount. What is the selling price? | दुकानदार ₹500 अंकित मूल्य पर 10% छूट देता है। विक्रय मूल्य क्या होगा?",
      "o": [
        "₹400",
        "₹450",
        "₹475",
        "₹490"
      ],
      "a": 1,
      "e": "Selling price = marked price − discount = ₹500 − 10% of ₹500 = ₹500 − ₹50 = ₹450. | विक्रय मूल्य = अंकित मूल्य − छूट = ₹500 − ₹500 का 10% = ₹500 − ₹50 = ₹450।"
    },
    {
      "q": "A car travels 150 km at a constant speed of 50 km/h. How long does the journey take? | एक कार 50 किमी/घंटा की स्थिर गति से 150 किमी चलती है। यात्रा में कितना समय लगेगा?",
      "o": [
        "2 hours / 2 घंटे",
        "2.5 hours / 2.5 घंटे",
        "3 hours / 3 घंटे",
        "4 hours / 4 घंटे"
      ],
      "a": 2,
      "e": "Time = distance ÷ speed = 150 ÷ 50 = 3 hours. / समय = दूरी ÷ गति = 150 ÷ 50 = 3 घंटे।"
    },
    {
      "q": "Find the simple interest on ₹1,000 at 5% per year for 2 years. | ₹1,000 पर 5% वार्षिक दर से 2 वर्ष का साधारण ब्याज कितना होगा?",
      "o": [
        "₹50",
        "₹100",
        "₹150",
        "₹200"
      ],
      "a": 1,
      "e": "Simple interest = P × R × T ÷ 100 = 1000 × 5 × 2 ÷ 100 = ₹100. / साधारण ब्याज = मूलधन × दर × समय ÷ 100 = ₹100।"
    },
    {
      "q": "Two numbers are in the ratio 2:3 and their sum is 75. What is the smaller number? | दो संख्याओं का अनुपात 2:3 है और योग 75 है। छोटी संख्या क्या है?",
      "o": [
        "25",
        "30",
        "35",
        "45"
      ],
      "a": 1,
      "e": "Total parts = 2 + 3 = 5. One part = 75 ÷ 5 = 15; smaller number = 2 × 15 = 30. / कुल भाग 5 हैं। एक भाग 15 है; छोटी संख्या 2 × 15 = 30 है।"
    },
    {
      "q": "Find the average of 8, 12, 16 and 20. | 8, 12, 16 और 20 का औसत ज्ञात करें।",
      "o": [
        "12",
        "14",
        "15",
        "16"
      ],
      "a": 1,
      "e": "Average = (8 + 12 + 16 + 20) ÷ 4 = 56 ÷ 4 = 14. / औसत = 56 ÷ 4 = 14।"
    },
    {
      "q": "What is the square root of 144? | 144 का वर्गमूल क्या है?",
      "o": [
        "10",
        "11",
        "12",
        "14"
      ],
      "a": 2,
      "e": "12 × 12 = 144, so the square root is 12. / 12 × 12 = 144, इसलिए वर्गमूल 12 है।"
    },
    {
      "q": "Choose the passive form of “They completed the work.” | “They completed the work.” का कर्मवाच्य चुनें।",
      "o": [
        "The work completed them.",
        "The work was completed by them.",
        "The work is completing them.",
        "They were completed by the work."
      ],
      "a": 1,
      "e": "In the simple past passive, use was/were + past participle: “The work was completed by them.” / Simple Past Passive में was/were + past participle आता है।"
    },
    {
      "q": "Choose the antonym of 'Generous'. | 'Generous' का विलोम चुनें।",
      "o": [
        "Stingy / कंजूस",
        "Kind / दयालु",
        "Charitable / दानशील",
        "Giving / उदार"
      ],
      "a": 0,
      "e": "Generous means willing to give or share; stingy means unwilling to give and is its antonym. / Generous का अर्थ उदारता से देना है; Stingy का अर्थ कंजूस है और यह इसका विलोम है।"
    },
    {
      "q": "Which number is different from the others? 3, 5, 7, 9 | इनमें अलग संख्या कौन-सी है? 3, 5, 7, 9",
      "o": [
        "3",
        "5",
        "7",
        "9"
      ],
      "a": 3,
      "e": "3, 5 and 7 are prime numbers; 9 = 3 × 3 is composite. / 3, 5 और 7 अभाज्य हैं, जबकि 9 = 3 × 3 भाज्य है।"
    },
    {
      "q": "Which symbol is used to begin a formula in Microsoft Excel? | Microsoft Excel में formula किस चिह्न से शुरू होता है?",
      "o": [
        "#",
        "=",
        "@",
        "&"
      ],
      "a": 1,
      "e": "An Excel formula begins with the equals sign (=). / Excel का formula बराबर (=) चिह्न से शुरू होता है।"
    },
    {
      "q": "Which keyboard shortcut usually copies selected text or files? | चुने हुए text या files को copy करने का सामान्य shortcut क्या है?",
      "o": [
        "Ctrl + X",
        "Ctrl + V",
        "Ctrl + C",
        "Ctrl + Z"
      ],
      "a": 2,
      "e": "Ctrl + C copies the selected item; Ctrl + X cuts and Ctrl + V pastes. / Ctrl + C चयनित सामग्री copy करता है; Ctrl + X cut और Ctrl + V paste करता है।"
    },
    {
      "q": "On which date was the Constitution of India adopted by the Constituent Assembly? | संविधान सभा ने भारत का संविधान किस तारीख को अपनाया?",
      "o": [
        "15 August 1947",
        "26 January 1950",
        "26 November 1949",
        "2 October 1950"
      ],
      "a": 2,
      "e": "The Constituent Assembly adopted the Constitution on 26 November 1949; it came into force on 26 January 1950. / संविधान 26 नवंबर 1949 को अपनाया गया और 26 जनवरी 1950 को लागू हुआ।"
    },
    {
      "q": "Approximately how long does Earth take to complete one revolution around the Sun? | पृथ्वी सूर्य की एक परिक्रमा लगभग कितने समय में पूरी करती है?",
      "o": [
        "24 hours",
        "30 days",
        "365.25 days",
        "12 hours"
      ],
      "a": 2,
      "e": "Earth takes about 365 days and 6 hours, or approximately 365.25 days, to orbit the Sun. / पृथ्वी सूर्य की परिक्रमा लगभग 365 दिन और 6 घंटे में करती है।"
    }
  ],
  "sscMtsQuestions": [
    {
      "q": "How many sides does a hexagon have? | षट्भुज की कितनी भुजाएँ होती हैं?",
      "o": [
        "5",
        "6",
        "7",
        "8"
      ],
      "a": 1,
      "e": "A hexagon is a polygon with six sides and six angles. | षट्भुज (Hexagon) में 6 भुजाएँ और 6 कोण होते हैं।"
    },
    {
      "q": "What is 144 ÷ 12? | 144 ÷ 12 कितना है?",
      "o": [
        "10",
        "11",
        "12",
        "14"
      ],
      "a": 2,
      "e": "144 ÷ 12 = 12 because 12 × 12 = 144. | 144 को 12 से भाग देने पर 12 मिलता है, क्योंकि 12 × 12 = 144।"
    },
    {
      "q": "Which is the national aquatic animal of India? | भारत का राष्ट्रीय जलीय जीव कौन है?",
      "o": [
        "Blue whale",
        "Ganges river dolphin",
        "Crocodile",
        "Sea turtle"
      ],
      "a": 1,
      "e": "The Ganges river dolphin is the national aquatic animal of India. It is a freshwater dolphin found in the Ganga-Brahmaputra river system. | गंगा नदी डॉल्फिन भारत का राष्ट्रीय जलीय जीव है। यह गंगा-ब्रह्मपुत्र नदी तंत्र में पाई जाने वाली मीठे पानी की डॉल्फिन है।"
    },
    {
      "q": "Choose the opposite of 'Ancient'. | 'Ancient' का विलोम चुनें।",
      "o": [
        "Old",
        "Historic",
        "Modern",
        "Antique"
      ],
      "a": 2,
      "e": "“Ancient” means very old or belonging to the distant past. Its opposite is “Modern,” which means relating to the present or recent times. | “Ancient” का अर्थ प्राचीन या बहुत पुराना है। इसका विलोम “Modern” है, जिसका अर्थ आधुनिक है।"
    },
    {
      "q": "Which planet is called the Red Planet? | किस ग्रह को लाल ग्रह कहा जाता है?",
      "o": [
        "Venus",
        "Mars",
        "Jupiter",
        "Mercury"
      ],
      "a": 1,
      "e": "Mars is called the Red Planet because iron minerals in its surface soil oxidise (rust), giving it a reddish appearance. | मंगल ग्रह की सतह की मिट्टी में लौह खनिजों के ऑक्सीकरण के कारण लालिमा दिखाई देती है, इसलिए इसे लाल ग्रह कहते हैं।"
    },
    {
      "q": "If one pen costs ₹8, what is the cost of 7 pens? | एक पेन ₹8 का है, तो 7 पेन की कीमत क्या होगी?",
      "o": [
        "₹48",
        "₹54",
        "₹56",
        "₹64"
      ],
      "a": 2,
      "e": "Cost of 7 pens = 7 × ₹8 = ₹56. | 7 पेन की कुल कीमत = 7 × ₹8 = ₹56।"
    },
    {
      "q": "Which is the largest ocean? | सबसे बड़ा महासागर कौन-सा है?",
      "o": [
        "Atlantic",
        "Indian",
        "Arctic",
        "Pacific"
      ],
      "a": 3,
      "e": "The Pacific Ocean is the largest ocean on Earth by area. | क्षेत्रफल के आधार पर प्रशांत महासागर (Pacific Ocean) पृथ्वी का सबसे बड़ा महासागर है।"
    },
    {
      "q": "The process by which plants make food is called: | पौधों द्वारा भोजन बनाने की प्रक्रिया कहलाती है:",
      "o": [
        "Respiration",
        "Photosynthesis",
        "Transpiration",
        "Digestion"
      ],
      "a": 1,
      "e": "Photosynthesis is the process in which green plants use sunlight, water and carbon dioxide to make food, releasing oxygen. | प्रकाश संश्लेषण में हरे पौधे सूर्य के प्रकाश, पानी और कार्बन डाइऑक्साइड की मदद से भोजन बनाते हैं और ऑक्सीजन छोड़ते हैं।"
    },
    {
      "q": "Find the odd one out. | अलग शब्द चुनें।",
      "o": [
        "Apple",
        "Mango",
        "Carrot",
        "Banana"
      ],
      "a": 2,
      "e": "Carrot is the odd one out because it is a root vegetable, while apple, mango and banana are fruits. | गाजर अलग है क्योंकि यह जड़ वाली सब्जी है, जबकि सेब, आम और केला फल हैं।"
    },
    {
      "q": "How many minutes are there in 2.5 hours? | 2.5 घंटे में कितने मिनट होते हैं?",
      "o": [
        "120",
        "130",
        "150",
        "180"
      ],
      "a": 2,
      "e": "2.5 hours × 60 minutes per hour = 150 minutes. | 2.5 घंटे × 60 मिनट प्रति घंटा = 150 मिनट।"
    },
    {
      "q": "Which is the smallest prime number? | सबसे छोटी अभाज्य संख्या कौन-सी है?",
      "o": [
        "0",
        "1",
        "2",
        "3"
      ],
      "a": 2,
      "e": "2 is the smallest prime number and the only even prime number. | 2 सबसे छोटी अभाज्य संख्या है और यही एकमात्र सम अभाज्य संख्या भी है।"
    },
    {
      "q": "A clock shows 3:00. What is the angle between its hands? | घड़ी में 3:00 बजे दोनों सुइयों के बीच कोण कितना है?",
      "o": [
        "60°",
        "90°",
        "120°",
        "180°"
      ],
      "a": 1,
      "e": "At 3:00 the minute hand is at 12 and the hour hand at 3; the angle is 90°. | 3:00 बजे मिनट की सुई 12 पर और घंटे की सुई 3 पर होती है; इनके बीच का कोण 90° है।"
    },
    {
      "q": "What is 15% of 200? | 200 का 15% कितना है?",
      "o": [
        "20",
        "25",
        "30",
        "35"
      ],
      "a": 2,
      "e": "10% of 200 is 20 and 5% is 10; together 15% is 30. | 200 का 10% = 20 और 5% = 10 है। दोनों जोड़ने पर 15% = 30 होगा।"
    },
    {
      "q": "How many days are there in a leap year? | लीप वर्ष में कितने दिन होते हैं?",
      "o": [
        "364",
        "365",
        "366",
        "367"
      ],
      "a": 2,
      "e": "A leap year has 366 days. / लीप वर्ष में 366 दिन होते हैं।"
    },
    {
      "q": "Which part of a plant mainly conducts photosynthesis? | पौधे में मुख्यतः प्रकाश संश्लेषण कहाँ होता है?",
      "o": [
        "Root",
        "Leaf",
        "Stem bark",
        "Flower"
      ],
      "a": 1,
      "e": "Leaves contain chlorophyll and are the main site. / पत्तियों में क्लोरोफिल होता है और वहीं मुख्यतः प्रक्रिया होती है।"
    },
    {
      "q": "Find ⅗ of 150. | 150 का ⅗ कितना है?",
      "o": [
        "60",
        "75",
        "90",
        "100"
      ],
      "a": 2,
      "e": "150 × 3/5 = 90. / 150 × 3/5 = 90।"
    },
    {
      "q": "Which gas do plants absorb during photosynthesis? | प्रकाश संश्लेषण के दौरान पौधे कौन-सी गैस लेते हैं?",
      "o": [
        "Oxygen / ऑक्सीजन",
        "Carbon dioxide / कार्बन डाइऑक्साइड",
        "Nitrogen / नाइट्रोजन",
        "Hydrogen / हाइड्रोजन"
      ],
      "a": 1,
      "e": "Plants absorb carbon dioxide during photosynthesis and use it, along with water and light, to make sugars. | प्रकाश संश्लेषण के दौरान पौधे कार्बन डाइऑक्साइड लेते हैं और पानी व प्रकाश की सहायता से शर्करा बनाते हैं।"
    },
    {
      "q": "At standard atmospheric pressure (1 atm), water boils at approximately: | मानक वायुमंडलीय दबाव (1 atm) पर पानी लगभग किस तापमान पर उबलता है?",
      "o": [
        "90°C",
        "95°C",
        "100°C",
        "110°C"
      ],
      "a": 2,
      "e": "At 1 atm (101.325 kPa), the boiling point of pure water is 100°C. The boiling point changes with pressure. / 1 atm (101.325 kPa) दबाव पर शुद्ध पानी का क्वथनांक 100°C होता है। दबाव बदलने पर क्वथनांक भी बदलता है।"
    },
    {
      "q": "The opposite of 'Victory' is: | 'Victory' का विलोम है:",
      "o": [
        "Success / सफलता",
        "Defeat / हार",
        "Courage / साहस",
        "Reward / पुरस्कार"
      ],
      "a": 1,
      "e": "Victory means winning; its opposite is defeat, which means losing. | Victory का अर्थ जीत है। इसका विलोम Defeat है, जिसका अर्थ हार है।"
    },
    {
      "q": "Which is the smallest continent by area? | क्षेत्रफल के अनुसार सबसे छोटा महाद्वीप कौन-सा है?",
      "o": [
        "Europe / यूरोप",
        "Australia / ऑस्ट्रेलिया",
        "South America / दक्षिण अमेरिका",
        "Antarctica / अंटार्कटिका"
      ],
      "a": 1,
      "e": "Australia is the smallest continent by land area in the commonly used seven-continent model. | सामान्य सात-महाद्वीप मॉडल में क्षेत्रफल के अनुसार ऑस्ट्रेलिया सबसे छोटा महाद्वीप है।"
    },
    {
      "q": "What is 17 × 6? | 17 × 6 कितना है?",
      "o": [
        "92",
        "96",
        "102",
        "108"
      ],
      "a": 2,
      "e": "17×6=(10×6)+(7×6)=60+42=102. Correct answer: 102. | 17×6=(10×6)+(7×6)=60+42=102। सही उत्तर: 102।"
    },
    {
      "q": "In common school-level GK references, which flower is traditionally listed as India's national flower, although no formal government notification exists? | सामान्य स्कूली सामान्य ज्ञान संदर्भों में, औपचारिक सरकारी अधिसूचना न होने के बावजूद, भारत के राष्ट्रीय फूल के रूप में पारंपरिक रूप से किस फूल का उल्लेख किया जाता है?",
      "o": [
        "Rose",
        "Lotus",
        "Lily",
        "Jasmine"
      ],
      "a": 1,
      "e": "Lotus is commonly listed as India's national flower in educational references; however, the Ministry of Home Affairs stated in a 2019 Rajya Sabha reply that no formal government notification had been issued for a national flower. Correct answer in standard exam convention: Lotus. | शैक्षिक संदर्भों में कमल को भारत का राष्ट्रीय फूल बताया जाता है; हालांकि गृह मंत्रालय ने 2019 में राज्यसभा को दिए उत्तर में कहा था कि राष्ट्रीय फूल के लिए कोई औपचारिक सरकारी अधिसूचना जारी नहीं हुई थी। सामान्य परीक्षा-परंपरा के अनुसार उत्तर: Lotus।"
    },
    {
      "q": "Choose the plural of 'Mouse'. | 'Mouse' का बहुवचन चुनें।",
      "o": [
        "Mouses",
        "Mices",
        "Mice",
        "Mouse"
      ],
      "a": 2,
      "e": "Mouse has an irregular plural: mice; it does not form the plural by adding “s”. Correct answer: Mice. | Mouse का अनियमित बहुवचन Mice है; इसमें केवल “s” नहीं जोड़ा जाता। सही उत्तर: Mice।"
    },
    {
      "q": "How many seconds are there in 3 minutes? | 3 मिनट में कितने सेकंड होते हैं?",
      "o": [
        "120",
        "150",
        "180",
        "210"
      ],
      "a": 2,
      "e": "One minute has 60 seconds, so 3 minutes = 3 × 60 = 180 seconds. / एक मिनट में 60 सेकंड होते हैं; इसलिए 3 मिनट = 3 × 60 = 180 सेकंड।"
    },
    {
      "q": "Which organ pumps blood in the human body? | मानव शरीर में रक्त कौन-सा अंग पंप करता है?",
      "o": [
        "Lungs",
        "Brain",
        "Heart",
        "Kidney"
      ],
      "a": 2,
      "e": "The heart is a muscular organ that contracts rhythmically to pump blood through the lungs and the rest of the body. Correct answer: Heart. | हृदय मांसपेशीय अंग है जो नियमित रूप से सिकुड़कर रक्त को फेफड़ों और पूरे शरीर में पंप करता है। सही उत्तर: Heart।"
    },
    {
      "q": "The capital of Rajasthan is: | राजस्थान की राजधानी है:",
      "o": [
        "Udaipur",
        "Jodhpur",
        "Jaipur",
        "Kota"
      ],
      "a": 2,
      "e": "Jaipur is Rajasthan's capital and is popularly known as the Pink City. Correct answer: Jaipur. | जयपुर राजस्थान की राजधानी है और इसे गुलाबी नगर कहा जाता है। सही उत्तर: Jaipur।"
    },
    {
      "q": "Find the next number: 10, 20, 30, 40, __ | अगली संख्या ज्ञात करें।",
      "o": [
        "45",
        "50",
        "55",
        "60"
      ],
      "a": 1,
      "e": "The sequence increases by 10 each time: 10, 20, 30, 40, so the next number is 40 + 10 = 50. / हर बार 10 जोड़ते हैं: 10, 20, 30, 40 के बाद 40 + 10 = 50 होगा।"
    },
    {
      "q": "Which gas do humans need for respiration? | मनुष्य को श्वसन के लिए किस गैस की आवश्यकता होती है?",
      "o": [
        "Nitrogen",
        "Oxygen",
        "Carbon dioxide",
        "Helium"
      ],
      "a": 1,
      "e": "Oxygen is used by human cells in aerobic respiration as the final electron acceptor, allowing energy to be released from nutrients. / मानव कोशिकाएँ वायवीय श्वसन में ऑक्सीजन का उपयोग करती हैं; इससे पोषक पदार्थों से ऊर्जा प्राप्त करने में मदद मिलती है।"
    },
    {
      "q": "A week has how many days? | एक सप्ताह में कितने दिन होते हैं?",
      "o": [
        "5",
        "6",
        "7",
        "8"
      ],
      "a": 2,
      "e": "A standard week contains seven days. Correct answer: 7. | एक सामान्य सप्ताह में सात दिन होते हैं। सही उत्तर: 7।"
    },
    {
      "q": "Which is a computer input device? | कंप्यूटर का इनपुट उपकरण कौन-सा है?",
      "o": [
        "Monitor",
        "Printer",
        "Keyboard",
        "Speaker"
      ],
      "a": 2,
      "e": "A keyboard is an input device because it sends typed characters and commands to the computer; a monitor is an output device. Correct answer: Keyboard. | कीबोर्ड इनपुट डिवाइस है क्योंकि इससे कंप्यूटर में अक्षर और निर्देश भेजे जाते हैं। मॉनिटर आउटपुट डिवाइस है। सही उत्तर: Keyboard।"
    },
    {
      "q": "Which computer unit performs arithmetic and logical operations? | कंप्यूटर का कौन-सा भाग अंकगणितीय और तार्किक कार्य करता है?",
      "o": [
        "ALU",
        "Monitor",
        "Keyboard",
        "Printer"
      ],
      "a": 0,
      "e": "The Arithmetic Logic Unit (ALU) performs these operations. / Arithmetic Logic Unit (ALU) ये कार्य करता है।"
    },
    {
      "q": "Find the next number: 3, 6, 11, 18, 27, __. | अगली संख्या ज्ञात करें: 3, 6, 11, 18, 27, __।",
      "o": [
        "34",
        "36",
        "38",
        "40"
      ],
      "a": 2,
      "e": "The differences are 3, 5, 7 and 9; the next difference is 11. So 27 + 11 = 38. / अंतर 3, 5, 7 और 9 हैं; अगला अंतर 11 होगा। इसलिए 27 + 11 = 38।"
    },
    {
      "q": "What is 9 × 8? | 9 × 8 कितना होता है?",
      "o": [
        "64",
        "72",
        "81",
        "89"
      ],
      "a": 1,
      "e": "9 multiplied by 8 equals 72. / 9 को 8 से गुणा करने पर 72 मिलता है।"
    },
    {
      "q": "Which plant tissue transports water from roots to other parts? | पौधों में जड़ों से अन्य भागों तक पानी कौन-सा ऊतक पहुँचाता है?",
      "o": [
        "Phloem / फ्लोएम",
        "Xylem / जाइलम",
        "Epidermis / एपिडर्मिस",
        "Cortex / कॉर्टेक्स"
      ],
      "a": 1,
      "e": "Xylem conducts water and dissolved minerals from roots toward the stem and leaves. / जाइलम जड़ों से तने और पत्तियों की ओर पानी तथा घुले खनिज पहुँचाता है।"
    },
    {
      "q": "Which is the national bird of India? | भारत का राष्ट्रीय पक्षी कौन-सा है?",
      "o": [
        "Peacock / मोर",
        "Parrot / तोता",
        "Swan / हंस",
        "Eagle / गरुड़"
      ],
      "a": 0,
      "e": "The Indian peacock is the national bird of India. / भारतीय मोर भारत का राष्ट्रीय पक्षी है।"
    },
    {
      "q": "Find the next number: 2, 4, 8, 16, __ | अगली संख्या ज्ञात करें।",
      "o": [
        "20",
        "24",
        "30",
        "32"
      ],
      "a": 3,
      "e": "Each term is multiplied by 2; 16 × 2 = 32. / हर पद 2 से गुणा है; 16 × 2 = 32।"
    },
    {
      "q": "In which layer of Earth's atmosphere do most weather phenomena occur? | पृथ्वी के वायुमंडल की किस परत में अधिकांश मौसमी घटनाएँ होती हैं?",
      "o": [
        "Stratosphere / समताप मंडल",
        "Mesosphere / मध्य मंडल",
        "Troposphere / क्षोभ मंडल",
        "Thermosphere / ताप मंडल"
      ],
      "a": 2,
      "e": "Most clouds, rainfall and storms occur in the troposphere, the lowest layer of the atmosphere. / अधिकांश बादल, वर्षा और तूफान वायुमंडल की सबसे निचली परत क्षोभ मंडल में होते हैं।"
    },
    {
      "q": "Complete the series: 1, 3, 6, 10, 15, __. | श्रेणी पूरी करें: 1, 3, 6, 10, 15, __।",
      "o": [
        "18",
        "20",
        "21",
        "24"
      ],
      "a": 2,
      "e": "The differences are 2, 3, 4 and 5; the next difference is 6. Therefore, 15 + 6 = 21. / अंतर 2, 3, 4 और 5 हैं; अगला अंतर 6 होगा। इसलिए 15 + 6 = 21।"
    },
    {
      "q": "Which continent has the largest land area? | क्षेत्रफल के आधार पर सबसे बड़ा महाद्वीप कौन-सा है?",
      "o": [
        "Africa / अफ्रीका",
        "Asia / एशिया",
        "Europe / यूरोप",
        "Antarctica / अंटार्कटिका"
      ],
      "a": 1,
      "e": "Asia is the largest continent by land area. / क्षेत्रफल के आधार पर एशिया सबसे बड़ा महाद्वीप है।"
    },
    {
      "q": "What is 7 × 8? | 7 × 8 कितना होता है?",
      "o": [
        "48",
        "54",
        "56",
        "64"
      ],
      "a": 2,
      "e": "7 multiplied by 8 equals 56. / 7 को 8 से गुणा करने पर 56 मिलता है।"
    },
    {
      "q": "How many metres are there in one kilometre? | एक किलोमीटर में कितने मीटर होते हैं?",
      "o": [
        "100",
        "500",
        "1,000",
        "10,000"
      ],
      "a": 2,
      "e": "One kilometre equals 1,000 metres. / एक किलोमीटर में 1,000 मीटर होते हैं।"
    },
    {
      "q": "What is 35% of 200? | 200 का 35% कितना है?",
      "o": [
        "60",
        "65",
        "70",
        "75"
      ],
      "a": 2,
      "e": "35% of 200 = 35 × 200 ÷ 100 = 70. / 200 का 35% = 35 × 200 ÷ 100 = 70।"
    },
    {
      "q": "What is three-fourths of 80? | 80 का तीन-चौथाई कितना है?",
      "o": [
        "20",
        "40",
        "60",
        "70"
      ],
      "a": 2,
      "e": "Three-fourths of 80 = 80 × 3 ÷ 4 = 60. / 80 × 3 ÷ 4 = 60।"
    },
    {
      "q": "Which type of computer memory loses its data when power is switched off? | बिजली बंद होने पर कंप्यूटर की किस प्रकार की मेमोरी का डेटा मिट जाता है?",
      "o": [
        "ROM",
        "RAM",
        "Hard disk",
        "DVD"
      ],
      "a": 1,
      "e": "RAM is volatile memory, so its contents are lost when power is switched off. / RAM अस्थायी (volatile) मेमोरी है; बिजली बंद होने पर इसका डेटा मिट जाता है।"
    },
    {
      "q": "Which storage device uses flash memory and has no moving mechanical parts? | कौन-सा स्टोरेज उपकरण फ्लैश मेमोरी का उपयोग करता है और इसमें कोई चलने वाला यांत्रिक भाग नहीं होता?",
      "o": [
        "HDD / हार्ड डिस्क",
        "SSD / सॉलिड-स्टेट ड्राइव",
        "DVD / डीवीडी",
        "Magnetic tape / चुंबकीय टेप"
      ],
      "a": 1,
      "e": "A solid-state drive (SSD) stores data in flash memory and has no moving mechanical parts. / सॉलिड-स्टेट ड्राइव (SSD) डेटा को फ्लैश मेमोरी में रखती है और इसमें चलने वाले यांत्रिक भाग नहीं होते।"
    },
    {
      "q": "A bus covers 150 km in 3 hours. What is its average speed? | एक बस 3 घंटे में 150 किमी चलती है। उसकी औसत गति क्या है?",
      "o": [
        "40 km/h",
        "45 km/h",
        "50 km/h",
        "60 km/h"
      ],
      "a": 2,
      "e": "Average speed = total distance ÷ total time = 150 ÷ 3 = 50 km/h. / औसत गति = कुल दूरी ÷ कुल समय = 150 ÷ 3 = 50 किमी/घंटा।"
    },
    {
      "q": "Who was the first woman Prime Minister of India? | भारत की पहली महिला प्रधानमंत्री कौन थीं?",
      "o": [
        "Sarojini Naidu",
        "Pratibha Patil",
        "Indira Gandhi",
        "Vijaya Raje Scindia"
      ],
      "a": 2,
      "e": "Indira Gandhi became India's first woman Prime Minister in 1966. / इंदिरा गांधी 1966 में भारत की पहली महिला प्रधानमंत्री बनीं।"
    },
    {
      "q": "Which planet is the largest in the Solar System? | सौरमंडल का सबसे बड़ा ग्रह कौन-सा है?",
      "o": [
        "Earth / पृथ्वी",
        "Saturn / शनि",
        "Jupiter / बृहस्पति",
        "Neptune / वरुण"
      ],
      "a": 2,
      "e": "Jupiter is the largest planet in the Solar System. / बृहस्पति सौरमंडल का सबसे बड़ा ग्रह है।"
    },
    {
      "q": "Which animal is popularly called the 'ship of the desert'? | किस जानवर को 'रेगिस्तान का जहाज' कहा जाता है?",
      "o": [
        "Horse / घोड़ा",
        "Camel / ऊँट",
        "Elephant / हाथी",
        "Yak / याक"
      ],
      "a": 1,
      "e": "The camel is popularly called the ship of the desert because it is adapted to travel across arid regions. / ऊँट को रेगिस्तान का जहाज कहा जाता है क्योंकि वह शुष्क क्षेत्रों में चलने के लिए अनुकूलित है।"
    }
  ],
  "sscGdQuestions": [
    {
      "q": "Which force primarily guards India-Pakistan and India-Bangladesh borders? | भारत-पाकिस्तान और भारत-बांग्लादेश सीमाओं की मुख्य रूप से रक्षा कौन-सा बल करता है?",
      "o": [
        "BSF",
        "CISF",
        "CRPF",
        "ITBP"
      ],
      "a": 0,
      "e": "The Border Security Force (BSF) is primarily responsible for guarding India's borders with Pakistan and Bangladesh, subject to operational arrangements. | सीमा सुरक्षा बल (BSF) मुख्य रूप से पाकिस्तान और बांग्लादेश से लगी भारत की सीमाओं की रक्षा करता है; परिचालन व्यवस्था के अनुसार जिम्मेदारियों में बदलाव हो सकता है।"
    },
    {
      "q": "A man walks 3 km north and then 4 km east. How far is he from the start? | एक व्यक्ति 3 किमी उत्तर और 4 किमी पूर्व जाता है। प्रारंभिक स्थान से दूरी कितनी है?",
      "o": [
        "4 km",
        "5 km",
        "6 km",
        "7 km"
      ],
      "a": 1,
      "e": "Using the Pythagorean theorem, distance = √(3² + 4²) = √25 = 5 km. | पाइथागोरस प्रमेय से दूरी = √(3² + 4²) = √25 = 5 किमी।"
    },
    {
      "q": "Which blood group is known as the universal donor for red cells? | लाल रक्त कोशिकाओं के लिए सार्वभौमिक दाता रक्त समूह कौन-सा है?",
      "o": [
        "AB positive",
        "A positive",
        "O negative",
        "B negative"
      ],
      "a": 2,
      "e": "O negative red blood cells lack A, B and Rh(D) antigens, so they are commonly used as universal red-cell donor cells in emergencies. | O नेगेटिव लाल रक्त कोशिकाओं पर A, B और Rh(D) एंटीजन नहीं होते, इसलिए आपात स्थिति में इन्हें सामान्यतः सार्वभौमिक लाल-कोशिका दाता माना जाता है।"
    },
    {
      "q": "Find the next letter: A, C, F, J, O, __ | अगला अक्षर ज्ञात करें।",
      "o": [
        "S",
        "T",
        "U",
        "V"
      ],
      "a": 2,
      "e": "The gaps increase by 2, 3, 4 and 5 letters; the next gap is 6. After O, moving six letters forward gives U. | अक्षरों के बीच अंतर क्रमशः 2, 3, 4 और 5 बढ़ रहा है; अगला अंतर 6 होगा। O के बाद छह स्थान आगे U आता है।"
    },
    {
      "q": "The SI unit of force is: | बल की SI इकाई है:",
      "o": [
        "Joule",
        "Newton",
        "Watt",
        "Pascal"
      ],
      "a": 1,
      "e": "The SI unit of force is the newton (N), named after physicist Isaac Newton. | बल की SI इकाई न्यूटन (N) है, जिसका नाम भौतिक विज्ञानी आइज़ैक न्यूटन के नाम पर रखा गया है।"
    },
    {
      "q": "Which Indian state has the longest coastline? | भारत के किस राज्य की समुद्री तटरेखा सबसे लंबी है?",
      "o": [
        "Tamil Nadu",
        "Andhra Pradesh",
        "Gujarat",
        "Maharashtra"
      ],
      "a": 2,
      "e": "Gujarat has the longest coastline among Indian states, along the Arabian Sea and the Gulf of Kachchh and Gulf of Khambhat. | भारतीय राज्यों में गुजरात की समुद्री तटरेखा सबसे लंबी है। यह अरब सागर तथा कच्छ और खंभात की खाड़ियों के किनारे फैली है।"
    },
    {
      "q": "If 8 workers finish a task in 6 days, how many worker-days are needed? | 8 मजदूर 6 दिन में काम पूरा करते हैं। कुल मजदूर-दिन कितने हैं?",
      "o": [
        "14",
        "36",
        "48",
        "56"
      ],
      "a": 2,
      "e": "Worker-days = number of workers × number of days = 8 × 6 = 48 worker-days. | मजदूर-दिन = मजदूरों की संख्या × दिनों की संख्या = 8 × 6 = 48 मजदूर-दिन।"
    },
    {
      "q": "Which organ filters blood and produces urine? | कौन-सा अंग रक्त को छानकर मूत्र बनाता है?",
      "o": [
        "Heart / हृदय",
        "Liver / यकृत",
        "Kidney / गुर्दा",
        "Lungs / फेफड़े"
      ],
      "a": 2,
      "e": "The kidneys filter wastes and excess water from blood to form urine. / गुर्दे रक्त से अपशिष्ट और अतिरिक्त पानी छानकर मूत्र बनाते हैं।"
    },
    {
      "q": "The 1857 uprising began at: | 1857 का विद्रोह कहाँ से शुरू हुआ?",
      "o": [
        "Delhi",
        "Meerut",
        "Kanpur",
        "Lucknow"
      ],
      "a": 1,
      "e": "The major uprising of 1857 began at Meerut on 10 May 1857, before spreading to other parts of northern and central India. | 1857 का प्रमुख विद्रोह 10 मई 1857 को मेरठ से शुरू हुआ और फिर उत्तर तथा मध्य भारत के अन्य क्षेत्रों में फैल गया।"
    },
    {
      "q": "Choose the correctly matched pair. | सही मिलान वाला जोड़ा चुनें।",
      "o": [
        "RBI — Currency issue",
        "ISRO — Railways",
        "DRDO — Banking",
        "ECI — Weather"
      ],
      "a": 0,
      "e": "The Reserve Bank of India issues banknotes in India, except the one-rupee note, which is issued by the Government of India. The other pairs are mismatched. | भारतीय रिज़र्व बैंक भारत में बैंकनोट जारी करता है; एक रुपये का नोट भारत सरकार जारी करती है। बाकी जोड़े गलत मिलाए गए हैं।"
    },
    {
      "q": "A person walks 6 km west and then 8 km north. How far is the person from the starting point? | एक व्यक्ति 6 किमी पश्चिम और फिर 8 किमी उत्तर जाता है। प्रारंभिक स्थान से दूरी कितनी है?",
      "o": [
        "8 km / 8 किमी",
        "10 km / 10 किमी",
        "12 km / 12 किमी",
        "14 km / 14 किमी"
      ],
      "a": 1,
      "e": "The movements form a right triangle. Distance = √(6² + 8²) = √100 = 10 km. / चाल से समकोण त्रिभुज बनता है। दूरी = √(6² + 8²) = √100 = 10 किमी।"
    },
    {
      "q": "A person runs 400 m in 80 seconds. Speed in m/s? | कोई व्यक्ति 80 सेकंड में 400 मीटर दौड़ता है। गति m/s में?",
      "o": [
        "4",
        "5",
        "6",
        "8"
      ],
      "a": 1,
      "e": "Speed = 400 ÷ 80 = 5 m/s. / गति = 400 ÷ 80 = 5 मीटर/सेकंड।"
    },
    {
      "q": "Rickets in children is mainly caused by deficiency of which vitamin? | बच्चों में रिकेट्स मुख्यतः किस विटामिन की कमी से होता है?",
      "o": [
        "Vitamin A / विटामिन A",
        "Vitamin B12 / विटामिन B12",
        "Vitamin C / विटामिन C",
        "Vitamin D / विटामिन D"
      ],
      "a": 3,
      "e": "Vitamin D deficiency can cause rickets, a condition that affects bone mineralisation in children. / विटामिन D की कमी से बच्चों में रिकेट्स हो सकता है, जो हड्डियों के खनिजीकरण को प्रभावित करता है।"
    },
    {
      "q": "The national song of India is: | भारत का राष्ट्रीय गीत है:",
      "o": [
        "Jana Gana Mana",
        "Vande Mataram",
        "Sare Jahan Se Achha",
        "Ae Mere Watan"
      ],
      "a": 1,
      "e": "Vande Mataram is India's national song. / वंदे मातरम् भारत का राष्ट्रीय गीत है।"
    },
    {
      "q": "Which force guards India's borders with Nepal and Bhutan? | नेपाल और भूटान से लगी भारत की सीमाओं की रक्षा कौन-सा बल करता है?",
      "o": [
        "BSF / सीमा सुरक्षा बल",
        "SSB / सशस्त्र सीमा बल",
        "CISF / केंद्रीय औद्योगिक सुरक्षा बल",
        "ITBP / भारत-तिब्बत सीमा पुलिस"
      ],
      "a": 1,
      "e": "The Sashastra Seema Bal (SSB) is responsible for guarding India's borders with Nepal and Bhutan. / सशस्त्र सीमा बल (SSB) नेपाल और भूटान से लगी भारत की सीमाओं की रक्षा करता है."
    },
    {
      "q": "Which blood component carries most oxygen from the lungs to body tissues? | फेफड़ों से शरीर के ऊतकों तक अधिकांश ऑक्सीजन कौन-सा रक्त घटक पहुँचाता है?",
      "o": [
        "Platelets / प्लेटलेट्स",
        "White blood cells / श्वेत रक्त कोशिकाएँ",
        "Red blood cells / लाल रक्त कोशिकाएँ",
        "Plasma / प्लाज़्मा"
      ],
      "a": 2,
      "e": "Red blood cells contain haemoglobin, which binds and transports most of the oxygen in blood. / लाल रक्त कोशिकाओं में हीमोग्लोबिन होता है, जो रक्त में अधिकांश ऑक्सीजन को बाँधकर पहुँचाता है."
    },
    {
      "q": "Which organ produces insulin to help regulate blood glucose? | रक्त में ग्लूकोज़ नियंत्रित करने में मदद के लिए इंसुलिन कौन-सा अंग बनाता है?",
      "o": [
        "Liver / यकृत",
        "Pancreas / अग्न्याशय",
        "Kidney / गुर्दा",
        "Spleen / प्लीहा"
      ],
      "a": 1,
      "e": "The pancreas produces insulin, a hormone that helps regulate blood glucose levels. / अग्न्याशय इंसुलिन हार्मोन बनाता है, जो रक्त में ग्लूकोज़ का स्तर नियंत्रित करने में मदद करता है।"
    },
    {
      "q": "Which organ produces bile that helps digest fats? | वसा के पाचन में मदद करने वाला पित्त कौन-सा अंग बनाता है?",
      "o": [
        "Stomach / आमाशय",
        "Liver / यकृत",
        "Pancreas / अग्न्याशय",
        "Kidney / गुर्दा"
      ],
      "a": 1,
      "e": "The liver produces bile, which helps the small intestine digest and absorb fats. The gallbladder stores and concentrates bile. / यकृत पित्त बनाता है, जो छोटी आँत में वसा के पाचन और अवशोषण में मदद करता है। पित्ताशय पित्त को जमा और गाढ़ा करता है।"
    },
    {
      "q": "The National Anthem of India was written by: | भारत का राष्ट्रगान किसने लिखा?",
      "o": [
        "Bankim Chandra Chatterjee / बंकिमचंद्र चट्टोपाध्याय",
        "Rabindranath Tagore / रवीन्द्रनाथ टैगोर",
        "Sarojini Naidu / सरोजिनी नायडू",
        "Subhas Chandra Bose / सुभाष चंद्र बोस"
      ],
      "a": 1,
      "e": "Rabindranath Tagore wrote the song “Jana Gana Mana,” which was adopted as India’s National Anthem. | रवीन्द्रनाथ टैगोर ने “जन गण मन” गीत लिखा था, जिसे भारत के राष्ट्रगान के रूप में अपनाया गया।"
    },
    {
      "q": "The full form of CRPF is: | CRPF का पूरा नाम क्या है?",
      "o": [
        "Central Reserve Police Force",
        "Central Railway Police Force",
        "Crime Response Protection Force",
        "Central Regional Police Force"
      ],
      "a": 0,
      "e": "CRPF means Central Reserve Police Force, a Central Armed Police Force under India's Ministry of Home Affairs. Correct answer: Central Reserve Police Force. | CRPF का पूरा नाम Central Reserve Police Force है। यह भारत के गृह मंत्रालय के अधीन केंद्रीय सशस्त्र पुलिस बल है। सही उत्तर: Central Reserve Police Force।"
    },
    {
      "q": "Which force primarily guards the Indo-Tibetan border? | भारत-तिब्बत सीमा की मुख्य रूप से रक्षा कौन करता है?",
      "o": [
        "BSF",
        "ITBP",
        "CISF",
        "SSB"
      ],
      "a": 1,
      "e": "ITBP means Indo-Tibetan Border Police and guards India's Himalayan border with China. Correct answer: ITBP. | ITBP का पूरा नाम Indo-Tibetan Border Police है और यह चीन से लगी भारत की हिमालयी सीमा की सुरक्षा करती है। सही उत्तर: ITBP।"
    },
    {
      "q": "What is the capital of Assam? | असम की राजधानी क्या है?",
      "o": [
        "Guwahati",
        "Dispur",
        "Shillong",
        "Imphal"
      ],
      "a": 1,
      "e": "Dispur is Assam's capital and lies within the Guwahati metropolitan area. Correct answer: Dispur. | दिसपुर असम की राजधानी है और गुवाहाटी महानगरीय क्षेत्र में स्थित है। सही उत्तर: Dispur।"
    },
    {
      "q": "A triangle has a base of 10 cm and a perpendicular height of 6 cm. Find its area. | एक त्रिभुज का आधार 10 सेमी और लंबवत ऊँचाई 6 सेमी है। क्षेत्रफल ज्ञात करें।",
      "o": [
        "16 cm² / 16 वर्ग सेमी",
        "24 cm² / 24 वर्ग सेमी",
        "30 cm² / 30 वर्ग सेमी",
        "60 cm² / 60 वर्ग सेमी"
      ],
      "a": 2,
      "e": "Area of a triangle = ½ × base × height = ½ × 10 × 6 = 30 cm². / त्रिभुज का क्षेत्रफल = ½ × आधार × ऊँचाई = ½ × 10 × 6 = 30 वर्ग सेमी।"
    },
    {
      "q": "Which Indian award is given for gallantry in wartime? | युद्धकालीन वीरता के लिए कौन-सा भारतीय पुरस्कार दिया जाता है?",
      "o": [
        "Param Vir Chakra",
        "Padma Shri",
        "Bharat Ratna",
        "Dronacharya Award"
      ],
      "a": 0,
      "e": "Param Vir Chakra is India's highest wartime gallantry award, for exceptional bravery or self-sacrifice in the presence of the enemy. Correct answer: Param Vir Chakra. | परम वीर चक्र भारत का सर्वोच्च युद्धकालीन वीरता पुरस्कार है, जो शत्रु के सामने असाधारण बहादुरी या बलिदान के लिए दिया जाता है। सही उत्तर: Param Vir Chakra।"
    },
    {
      "q": "Which river is generally cited as India's longest by total course length? | कुल प्रवाह-लंबाई के आधार पर भारत की सबसे लंबी नदी सामान्यतः किसे माना जाता है?",
      "o": [
        "Godavari / गोदावरी",
        "Ganga / गंगा",
        "Narmada / नर्मदा",
        "Krishna / कृष्णा"
      ],
      "a": 1,
      "e": "The Ganga is commonly cited as India's longest river by total course length (about 2,525 km); it continues into Bangladesh, so the question refers to its full course length, not a river wholly contained within India. / कुल प्रवाह-लंबाई (लगभग 2,525 किमी) के आधार पर गंगा को सामान्यतः भारत की सबसे लंबी नदी कहा जाता है; यह आगे बांग्लादेश में भी बहती है, इसलिए प्रश्न पूरी नदी की लंबाई के बारे में है, केवल भारत के भीतर बहने वाले हिस्से के बारे में नहीं।"
    },
    {
      "q": "Which is the SI unit of work and energy? | कार्य और ऊर्जा की SI इकाई क्या है?",
      "o": [
        "Newton / न्यूटन",
        "Joule / जूल",
        "Watt / वाट",
        "Pascal / पास्कल"
      ],
      "a": 1,
      "e": "The joule (J) is the SI unit of work and energy. / जूल (J) कार्य और ऊर्जा की SI इकाई है।"
    },
    {
      "q": "Find the odd one: Rifle, Pistol, Tank, Apple. | अलग विकल्प चुनें।",
      "o": [
        "Rifle",
        "Pistol",
        "Tank",
        "Apple"
      ],
      "a": 3,
      "e": "Rifle, pistol and tank are military weapons or equipment; an apple is a fruit, so Apple is the odd one out. / राइफल, पिस्तौल और टैंक सैन्य हथियार/उपकरण हैं; सेब फल है, इसलिए Apple अलग है।"
    },
    {
      "q": "Who is the Supreme Commander of India's Armed Forces? | भारत की सशस्त्र सेनाओं का सर्वोच्च कमांडर कौन है?",
      "o": [
        "Prime Minister",
        "Defence Minister",
        "President",
        "Army Chief"
      ],
      "a": 2,
      "e": "The President is the constitutional Supreme Commander of India's Armed Forces; operational command is exercised through the military services. Correct answer: President. | राष्ट्रपति भारत की सशस्त्र सेनाओं के संवैधानिक सर्वोच्च कमांडर हैं। संचालन सैन्य सेवाओं की कमांड व्यवस्था से होता है। सही उत्तर: President।"
    },
    {
      "q": "What does first aid mean? | प्राथमिक उपचार का अर्थ क्या है?",
      "o": [
        "Immediate basic help to an injured person",
        "Major surgery",
        "Long-term treatment",
        "Vaccination only"
      ],
      "a": 0,
      "e": "First aid is immediate basic care for an ill or injured person until professional medical help is available; it is not a replacement for full treatment. Correct answer: Immediate basic help to an injured person. | प्राथमिक उपचार बीमार या घायल व्यक्ति को पेशेवर सहायता मिलने तक दी जाने वाली तत्काल बुनियादी मदद है; यह पूर्ण इलाज का विकल्प नहीं है। सही उत्तर: Immediate basic help to an injured person।"
    },
    {
      "q": "What is the square root of 196? | 196 का वर्गमूल कितना है?",
      "o": [
        "12",
        "13",
        "14",
        "16"
      ],
      "a": 2,
      "e": "14 × 14 = 196, so √196 = 14. / 14 × 14 = 196, इसलिए √196 = 14।"
    },
    {
      "q": "Which blood cells help the body fight infections? | संक्रमण से लड़ने में कौन-सी रक्त कोशिकाएँ मदद करती हैं?",
      "o": [
        "Red blood cells",
        "White blood cells",
        "Platelets",
        "Plasma"
      ],
      "a": 1,
      "e": "White blood cells are key components of the immune system. / श्वेत रक्त कोशिकाएँ प्रतिरक्षा तंत्र का महत्वपूर्ण हिस्सा हैं।"
    },
    {
      "q": "Which Indian force is responsible for security at major airports and many critical industrial installations? | प्रमुख हवाई अड्डों और कई महत्वपूर्ण औद्योगिक प्रतिष्ठानों की सुरक्षा के लिए कौन-सा भारतीय बल जिम्मेदार है?",
      "o": [
        "BSF / सीमा सुरक्षा बल",
        "CISF / केंद्रीय औद्योगिक सुरक्षा बल",
        "ITBP / भारत-तिब्बत सीमा पुलिस",
        "SSB / सशस्त्र सीमा बल"
      ],
      "a": 1,
      "e": "The Central Industrial Security Force (CISF) provides security to airports and many critical public-sector and industrial installations. / केंद्रीय औद्योगिक सुरक्षा बल (CISF) हवाई अड्डों तथा कई महत्वपूर्ण सार्वजनिक क्षेत्र और औद्योगिक प्रतिष्ठानों को सुरक्षा प्रदान करता है।"
    },
    {
      "q": "Which vitamin is essential for normal blood clotting? | सामान्य रक्त का थक्का जमने के लिए कौन-सा विटामिन आवश्यक है?",
      "o": [
        "Vitamin A",
        "Vitamin C",
        "Vitamin D",
        "Vitamin K"
      ],
      "a": 3,
      "e": "Vitamin K is needed to produce several blood-clotting proteins. / रक्त का थक्का जमाने वाले कई प्रोटीनों के निर्माण में विटामिन K आवश्यक है।"
    },
    {
      "q": "A person travels 60 km in 1.5 hours. Average speed is: | कोई व्यक्ति 1.5 घंटे में 60 किमी चलता है। औसत गति?",
      "o": [
        "30 km/h",
        "40 km/h",
        "45 km/h",
        "50 km/h"
      ],
      "a": 1,
      "e": "Speed = distance ÷ time = 60 ÷ 1.5 = 40 km/h. / गति = दूरी ÷ समय = 40 किमी/घंटा।"
    },
    {
      "q": "The Indian Constitution came into effect on: | भारतीय संविधान कब लागू हुआ?",
      "o": [
        "15 August 1947",
        "26 November 1949",
        "26 January 1950",
        "2 October 1950"
      ],
      "a": 2,
      "e": "The Constitution came into force on 26 January 1950. / संविधान 26 जनवरी 1950 को लागू हुआ।"
    },
    {
      "q": "What is the full form of BSF? | BSF का पूरा नाम क्या है?",
      "o": [
        "Border Security Force",
        "Bharat Safety Federation",
        "Border Service Fleet",
        "Basic Security Force"
      ],
      "a": 0,
      "e": "BSF stands for Border Security Force, a Union armed police force responsible for guarding India's borders in assigned sectors. / BSF का पूरा नाम Border Security Force है, जो निर्धारित क्षेत्रों में भारत की सीमाओं की रक्षा करती है।"
    },
    {
      "q": "Which pigment gives human blood its red colour? | मानव रक्त को लाल रंग कौन-सा पदार्थ देता है?",
      "o": [
        "Chlorophyll",
        "Haemoglobin",
        "Melanin",
        "Keratin"
      ],
      "a": 1,
      "e": "Haemoglobin, an iron-containing protein in red blood cells, gives blood its red colour and carries oxygen. / लाल रक्त कोशिकाओं में मौजूद लौहयुक्त हीमोग्लोबिन रक्त को लाल रंग देता है और ऑक्सीजन पहुँचाता है।"
    },
    {
      "q": "Which process do green plants use to prepare food? | हरे पौधे भोजन बनाने के लिए किस प्रक्रिया का उपयोग करते हैं?",
      "o": [
        "Respiration",
        "Photosynthesis",
        "Fermentation",
        "Transpiration"
      ],
      "a": 1,
      "e": "Green plants use sunlight, water and carbon dioxide to make food through photosynthesis. / हरे पौधे प्रकाश संश्लेषण द्वारा सूर्य का प्रकाश, पानी और कार्बन डाइऑक्साइड से भोजन बनाते हैं।"
    },
    {
      "q": "An angle of 90 degrees is called: | 90 डिग्री के कोण को क्या कहते हैं?",
      "o": [
        "Acute angle",
        "Obtuse angle",
        "Right angle",
        "Straight angle"
      ],
      "a": 2,
      "e": "A right angle measures exactly 90 degrees. / समकोण का माप ठीक 90 डिग्री होता है।"
    },
    {
      "q": "Which Article of the Indian Constitution provides for the office of the President of India? | भारतीय संविधान का कौन-सा अनुच्छेद भारत के राष्ट्रपति के पद का प्रावधान करता है?",
      "o": [
        "Article 52 / अनुच्छेद 52",
        "Article 53 / अनुच्छेद 53",
        "Article 54 / अनुच्छेद 54",
        "Article 56 / अनुच्छेद 56"
      ],
      "a": 0,
      "e": "Article 52 states that there shall be a President of India. Article 53 deals with the executive power of the Union. / अनुच्छेद 52 में भारत के राष्ट्रपति के पद का प्रावधान है। अनुच्छेद 53 संघ की कार्यपालिका शक्ति से संबंधित है।"
    },
    {
      "q": "Which Article of the Constitution protects life and personal liberty? | संविधान का कौन-सा अनुच्छेद जीवन और व्यक्तिगत स्वतंत्रता की रक्षा करता है?",
      "o": [
        "Article 14",
        "Article 19",
        "Article 21",
        "Article 32"
      ],
      "a": 2,
      "e": "Article 21 states that no person shall be deprived of life or personal liberty except according to procedure established by law. / अनुच्छेद 21 कानून द्वारा स्थापित प्रक्रिया के अलावा जीवन या व्यक्तिगत स्वतंत्रता से वंचित करने से सुरक्षा देता है।"
    },
    {
      "q": "How many items are there in one dozen? | एक दर्जन में कितनी वस्तुएँ होती हैं?",
      "o": [
        "10",
        "12",
        "15",
        "20"
      ],
      "a": 1,
      "e": "One dozen means twelve items. / एक दर्जन का अर्थ 12 वस्तुएँ है।"
    },
    {
      "q": "Which fraction is equal to 0.5? | 0.5 के बराबर कौन-सा भिन्न है?",
      "o": [
        "1/4",
        "1/3",
        "1/2",
        "3/4"
      ],
      "a": 2,
      "e": "0.5 = 5/10 = 1/2. / 0.5 = 5/10 = 1/2।"
    },
    {
      "q": "In which direction does the Sun appear to rise? | सूर्य किस दिशा में उगता हुआ दिखाई देता है?",
      "o": [
        "North",
        "South",
        "East",
        "West"
      ],
      "a": 2,
      "e": "Because Earth rotates from west to east, the Sun appears to rise in the east. / पृथ्वी पश्चिम से पूर्व की ओर घूमती है, इसलिए सूर्य पूर्व में उगता दिखाई देता है।"
    },
    {
      "q": "Which gas makes up the largest proportion of Earth's atmosphere? | पृथ्वी के वायुमंडल में सबसे अधिक मात्रा किस गैस की है?",
      "o": [
        "Oxygen",
        "Nitrogen",
        "Carbon dioxide",
        "Hydrogen"
      ],
      "a": 1,
      "e": "Nitrogen makes up about 78% of dry air, the largest share of the atmosphere. / शुष्क वायु में नाइट्रोजन लगभग 78% होती है, जो सबसे बड़ा हिस्सा है।"
    },
    {
      "q": "Which blood vessel carries oxygenated blood from the lungs to the heart? | फेफड़ों से हृदय तक ऑक्सीजन युक्त रक्त कौन-सी रक्तवाहिका लाती है?",
      "o": [
        "Pulmonary artery / फुफ्फुसीय धमनी",
        "Pulmonary vein / फुफ्फुसीय शिरा",
        "Aorta / महाधमनी",
        "Vena cava / महाशिरा"
      ],
      "a": 1,
      "e": "Pulmonary veins carry oxygenated blood from the lungs to the left atrium of the heart. / फुफ्फुसीय शिराएँ फेफड़ों से ऑक्सीजन युक्त रक्त हृदय के बाएँ आलिंद तक लाती हैं।"
    },
    {
      "q": "What is 8 × 9? | 8 × 9 कितना होता है?",
      "o": [
        "64",
        "72",
        "81",
        "89"
      ],
      "a": 1,
      "e": "8 multiplied by 9 equals 72. / 8 को 9 से गुणा करने पर 72 मिलता है।"
    },
    {
      "q": "Which number is odd? 2, 4, 6, 9 | इनमें विषम संख्या कौन-सी है? 2, 4, 6, 9",
      "o": [
        "2",
        "4",
        "6",
        "9"
      ],
      "a": 3,
      "e": "9 is not divisible by 2, while 2, 4 and 6 are even numbers. / 9, 2 से विभाजित नहीं होता; जबकि 2, 4 और 6 सम संख्याएँ हैं।"
    },
    {
      "q": "What is the capital of India? | भारत की राजधानी क्या है?",
      "o": [
        "Mumbai",
        "Kolkata",
        "New Delhi",
        "Chennai"
      ],
      "a": 2,
      "e": "New Delhi is the capital of India. / नई दिल्ली भारत की राजधानी है।"
    },
    {
      "q": "At what temperature does pure water boil at standard atmospheric pressure? | सामान्य वायुमंडलीय दाब पर शुद्ध पानी किस तापमान पर उबलता है?",
      "o": [
        "0°C",
        "50°C",
        "100°C",
        "150°C"
      ],
      "a": 2,
      "e": "At standard atmospheric pressure, pure water boils at 100°C. / सामान्य वायुमंडलीय दाब पर शुद्ध पानी 100°C पर उबलता है।"
    }
  ],
  "railNtpcQuestions": [
    {
      "q": "Which organization conducts RRB NTPC recruitment? | RRB NTPC भर्ती कौन आयोजित करता है?",
      "o": [
        "UPSC",
        "Railway Recruitment Board",
        "SSC",
        "IBPS"
      ],
      "a": 1,
      "e": "English: RRB NTPC recruitment is conducted by the Railway Recruitment Boards (RRBs) for various non-technical popular categories in Indian Railways. Therefore, option 2 is correct. Hindi: भारतीय रेलवे के विभिन्न Non-Technical Popular Categories पदों के लिए भर्ती Railway Recruitment Boards (RRBs) आयोजित करते हैं। इसलिए विकल्प 2 सही है।"
    },
    {
      "q": "A train covers 180 km in 3 hours. What is its average speed? | ट्रेन 3 घंटे में 180 किमी चलती है। औसत गति?",
      "o": [
        "50 km/h",
        "55 km/h",
        "60 km/h",
        "65 km/h"
      ],
      "a": 2,
      "e": "English: Average speed = distance ÷ time = 180 km ÷ 3 hours = 60 km/h. Therefore, option 3 is correct. Hindi: औसत गति = दूरी ÷ समय = 180 किमी ÷ 3 घंटे = 60 किमी/घंटा। इसलिए विकल्प 3 सही है।"
    },
    {
      "q": "Find the next number: 4, 9, 19, 39, __ | अगली संख्या ज्ञात करें।",
      "o": [
        "69",
        "79",
        "89",
        "99"
      ],
      "a": 1,
      "e": "English: Each term is multiplied by 2 and then 1 is added: 4×2+1=9, 9×2+1=19, 19×2+1=39, so 39×2+1=79. Therefore, option 2 is correct. Hindi: हर बार संख्या को 2 से गुणा करके 1 जोड़ते हैं: 4×2+1=9, 9×2+1=19, 19×2+1=39, इसलिए अगली संख्या 39×2+1=79 होगी। विकल्प 2 सही है।"
    },
    {
      "q": "The headquarters of Indian Railways is in: | भारतीय रेलवे का मुख्यालय कहाँ है?",
      "o": [
        "Mumbai",
        "Kolkata",
        "New Delhi",
        "Chennai"
      ],
      "a": 2,
      "e": "Indian Railways is headquartered in New Delhi, where the Railway Board is based. | भारतीय रेलवे का मुख्यालय नई दिल्ली में है, जहाँ रेलवे बोर्ड स्थित है।"
    },
    {
      "q": "Which vitamin is mainly produced in the skin by sunlight? | सूर्य के प्रकाश से त्वचा में मुख्यतः कौन-सा विटामिन बनता है?",
      "o": [
        "Vitamin A",
        "Vitamin B12",
        "Vitamin C",
        "Vitamin D"
      ],
      "a": 3,
      "e": "Sunlight helps the skin produce vitamin D, which supports calcium absorption and healthy bones. | सूर्य के प्रकाश की मदद से त्वचा में विटामिन D बनता है, जो कैल्शियम के अवशोषण और हड्डियों को स्वस्थ रखने में मदद करता है।"
    },
    {
      "q": "If 15% of a number is 45, the number is: | किसी संख्या का 15% = 45 है, संख्या क्या है?",
      "o": [
        "250",
        "275",
        "300",
        "325"
      ],
      "a": 2,
      "e": "Let the number be x. 15% of x = 45, so 0.15x = 45 and x = 45 ÷ 0.15 = 300. | संख्या x मानें। 15% of x = 45, इसलिए 0.15x = 45 और x = 45 ÷ 0.15 = 300।"
    },
    {
      "q": "Who is known as the Father of the Indian Constitution? | भारतीय संविधान के जनक किसे कहा जाता है?",
      "o": [
        "Mahatma Gandhi",
        "Dr. B. R. Ambedkar",
        "Jawaharlal Nehru",
        "Sardar Patel"
      ],
      "a": 1,
      "e": "Dr. B. R. Ambedkar chaired the Constitution's Drafting Committee and is widely known as the Father of the Indian Constitution. | डॉ. बी. आर. आंबेडकर संविधान की प्रारूप समिति के अध्यक्ष थे और उन्हें व्यापक रूप से भारतीय संविधान का जनक कहा जाता है।"
    },
    {
      "q": "Choose the synonym of 'Rapid'. | 'Rapid' का समानार्थी चुनें।",
      "o": [
        "Slow",
        "Quick",
        "Weak",
        "Late"
      ],
      "a": 1,
      "e": "Rapid means happening or moving quickly. Therefore, 'Quick' is the synonym; 'Slow' is its opposite. | Rapid का अर्थ तेज़ी से होना या चलना है। इसलिए इसका समानार्थी 'Quick' है; 'Slow' इसका विलोम है।"
    },
    {
      "q": "A person faces north and turns right. Which direction is he facing? | उत्तर की ओर खड़ा व्यक्ति दाएँ मुड़े तो किस दिशा में होगा?",
      "o": [
        "West",
        "South",
        "East",
        "North"
      ],
      "a": 2,
      "e": "When a person faces north, the right-hand side is east. A right turn therefore makes the person face east. | उत्तर की ओर मुख होने पर दाईं ओर पूर्व दिशा होती है। इसलिए दाएँ मुड़ने पर व्यक्ति पूर्व दिशा की ओर होगा।"
    },
    {
      "q": "What is the chemical symbol of sodium? | सोडियम का रासायनिक संकेत क्या है?",
      "o": [
        "So",
        "Sd",
        "Na",
        "S"
      ],
      "a": 2,
      "e": "The chemical symbol for sodium is Na, derived from its Latin name, natrium. | सोडियम का रासायनिक संकेत Na है, जो इसके लैटिन नाम Natrium से लिया गया है।"
    },
    {
      "q": "A 180 m train crosses a pole in 12 seconds. Its speed is: | 180 मीटर लंबी ट्रेन 12 सेकंड में खंभा पार करती है। गति क्या है?",
      "o": [
        "45 km/h",
        "54 km/h",
        "60 km/h",
        "72 km/h"
      ],
      "a": 1,
      "e": "Speed = 180/12 = 15 m/s. Converting to km/h: 15 × 18/5 = 54 km/h. | गति = 180 ÷ 12 = 15 मीटर/सेकंड। किमी/घंटा में बदलने पर 15 × 18/5 = 54 किमी/घंटा होगा।"
    },
    {
      "q": "Which is the largest gland in the human body? | मानव शरीर की सबसे बड़ी ग्रंथि कौन-सी है?",
      "o": [
        "Pancreas",
        "Thyroid",
        "Liver",
        "Pituitary"
      ],
      "a": 2,
      "e": "The liver is the largest gland in the human body. | यकृत (Liver) मानव शरीर की सबसे बड़ी ग्रंथि है।"
    },
    {
      "q": "If 8 workers complete a task in 15 days, 12 workers take: | 8 मजदूर काम 15 दिन में करते हैं। 12 मजदूर कितने दिन लेंगे?",
      "o": [
        "8 days",
        "10 days",
        "12 days",
        "14 days"
      ],
      "a": 1,
      "e": "Work is constant: 8 × 15 = 120 worker-days; 120 ÷ 12 = 10 days. | कुल कार्य = 8 × 15 = 120 श्रमिक-दिन। 12 श्रमिक इसे 120 ÷ 12 = 10 दिनों में पूरा करेंगे।"
    },
    {
      "q": "Which instrument records ground vibrations caused by an earthquake? | भूकंप के कारण धरती के कंपन को दर्ज करने वाला यंत्र कौन-सा है?",
      "o": [
        "Barometer",
        "Seismograph",
        "Altimeter",
        "Hygrometer"
      ],
      "a": 1,
      "e": "A seismograph records ground motion caused by earthquakes. | सीस्मोग्राफ भूकंप के कारण होने वाली धरती की गति और कंपन को दर्ज करता है।"
    },
    {
      "q": "What is the full form of IRCTC? | IRCTC का पूरा नाम क्या है?",
      "o": [
        "Indian Railway Catering and Tourism Corporation",
        "Indian Rail Coach and Travel Council",
        "International Railway Catering and Ticket Corporation",
        "Indian Reservation and Catering Travel Company"
      ],
      "a": 0,
      "e": "IRCTC stands for Indian Railway Catering and Tourism Corporation Limited, a Government of India enterprise under the Ministry of Railways. / IRCTC का पूरा नाम Indian Railway Catering and Tourism Corporation Limited है। यह रेल मंत्रालय के अधीन भारत सरकार का उपक्रम है."
    },
    {
      "q": "Which gauge is commonly used on most major Indian railway routes? | भारतीय रेलवे के अधिकांश प्रमुख मार्गों पर कौन-सा गेज है?",
      "o": [
        "Narrow gauge",
        "Metre gauge",
        "Broad gauge",
        "Standard gauge"
      ],
      "a": 2,
      "e": "Indian broad gauge is 1,676 mm. / भारतीय ब्रॉड गेज 1,676 मिमी है।"
    },
    {
      "q": "If 20% of a number is 64, the number is: | किसी संख्या का 20% = 64 है, संख्या क्या है?",
      "o": [
        "280",
        "300",
        "320",
        "340"
      ],
      "a": 2,
      "e": "64 ÷ 0.20 = 320. / 64 ÷ 0.20 = 320।"
    },
    {
      "q": "Which signal colour indicates stop? | कौन-सा सिग्नल रंग रुकने का संकेत देता है?",
      "o": [
        "Green",
        "Yellow",
        "Red",
        "Blue"
      ],
      "a": 2,
      "e": "Red indicates stop. / लाल रंग रुकने का संकेत देता है।"
    },
    {
      "q": "Which railway zone has its headquarters at Kolkata and covers parts of eastern India? | किस रेलवे ज़ोन का मुख्यालय कोलकाता में है और यह पूर्वी भारत के भागों को कवर करता है?",
      "o": [
        "Eastern Railway / पूर्व रेलवे",
        "Western Railway / पश्चिम रेलवे",
        "Northern Railway / उत्तर रेलवे",
        "Central Railway / मध्य रेलवे"
      ],
      "a": 0,
      "e": "Eastern Railway is headquartered in Kolkata and serves parts of eastern India. | पूर्व रेलवे का मुख्यालय कोलकाता में है और यह पूर्वी भारत के कुछ क्षेत्रों में सेवाएँ देता है।"
    },
    {
      "q": "A train 100 m long crosses a pole in 5 seconds. Speed is: | 100 मीटर लंबी ट्रेन 5 सेकंड में खंभा पार करती है। गति?",
      "o": [
        "60 km/h",
        "72 km/h",
        "80 km/h",
        "90 km/h"
      ],
      "a": 1,
      "e": "The train’s speed is 100 m ÷ 5 s = 20 m/s. Converting to km/h: 20 × 3.6 = 72 km/h. | ट्रेन की गति 100 ÷ 5 = 20 मीटर/सेकंड है। किमी/घंटा में बदलने पर 20 × 3.6 = 72 किमी/घंटा होगा।"
    },
    {
      "q": "Which instrument measures relative humidity in the air? | हवा की सापेक्ष आर्द्रता मापने का यंत्र कौन-सा है?",
      "o": [
        "Barometer / बैरोमीटर",
        "Hygrometer / हाइग्रोमीटर",
        "Anemometer / एनीमोमीटर",
        "Ammeter / एमीटर"
      ],
      "a": 1,
      "e": "A hygrometer measures the moisture content or relative humidity of air. / हाइग्रोमीटर हवा की नमी या सापेक्ष आर्द्रता मापता है।"
    },
    {
      "q": "Which railway zone has its headquarters at Bhubaneswar? | किस रेलवे ज़ोन का मुख्यालय भुवनेश्वर में है?",
      "o": [
        "East Central Railway",
        "East Coast Railway",
        "South Eastern Railway",
        "South Central Railway"
      ],
      "a": 1,
      "e": "East Coast Railway has its headquarters at Bhubaneswar, Odisha. Correct answer: East Coast Railway. | East Coast Railway का मुख्यालय भुवनेश्वर, ओडिशा में है। सही उत्तर: East Coast Railway।"
    },
    {
      "q": "Which metal has the highest electrical conductivity at room temperature? | कमरे के तापमान पर किस धातु की विद्युत चालकता सबसे अधिक होती है?",
      "o": [
        "Copper / ताँबा",
        "Aluminium / एल्युमिनियम",
        "Silver / चाँदी",
        "Iron / लोहा"
      ],
      "a": 2,
      "e": "Silver has the highest electrical conductivity among metals at room temperature. / कमरे के तापमान पर धातुओं में चाँदी की विद्युत चालकता सबसे अधिक होती है।"
    },
    {
      "q": "The first passenger train in India ran between: | भारत की पहली यात्री ट्रेन किन स्थानों के बीच चली?",
      "o": [
        "Delhi–Agra",
        "Mumbai–Thane",
        "Kolkata–Howrah",
        "Chennai–Vellore"
      ],
      "a": 1,
      "e": "India's first passenger train ran between Bombay (now Mumbai) and Thane in 1853. / भारत की पहली यात्री ट्रेन 1853 में बॉम्बे (अब मुंबई) और ठाणे के बीच चली थी।"
    },
    {
      "q": "Which city introduced India's first passenger metro railway service? | भारत की पहली यात्री मेट्रो रेल सेवा किस शहर में शुरू हुई?",
      "o": [
        "Delhi / दिल्ली",
        "Kolkata / कोलकाता",
        "Mumbai / मुंबई",
        "Chennai / चेन्नई"
      ],
      "a": 1,
      "e": "Kolkata introduced India's first metro railway service; its first commercial service began in 1984. / भारत की पहली मेट्रो रेल सेवा कोलकाता में शुरू हुई; इसकी पहली वाणिज्यिक सेवा 1984 में शुरू हुई।"
    },
    {
      "q": "What is the full form of PNR? | PNR का पूरा नाम क्या है?",
      "o": [
        "Passenger Name Record",
        "Personal Number Register",
        "Passenger Network Route",
        "Public Number Record"
      ],
      "a": 0,
      "e": "PNR means Passenger Name Record, the booking reference used to retrieve passenger and journey details. Correct answer: Passenger Name Record. | PNR का पूरा नाम Passenger Name Record है। इससे यात्री और यात्रा की बुकिंग जानकारी प्राप्त की जाती है। सही उत्तर: Passenger Name Record।"
    },
    {
      "q": "Which instrument measures speed of a moving train? | चलती ट्रेन की गति मापने वाला यंत्र है:",
      "o": [
        "Speedometer",
        "Barometer",
        "Ammeter",
        "Altimeter"
      ],
      "a": 0,
      "e": "A speedometer measures the speed of a moving vehicle or train, usually in kilometres per hour. / स्पीडोमीटर चलती गाड़ी या ट्रेन की गति मापता है, सामान्यतः किलोमीटर प्रति घंटा में।"
    },
    {
      "q": "If a ticket costs ₹240, what is the cost of 5 tickets? | एक टिकट ₹240 का है। 5 टिकटों की कीमत?",
      "o": [
        "₹960",
        "₹1,000",
        "₹1,200",
        "₹1,400"
      ],
      "a": 2,
      "e": "Five tickets cost 5 × ₹240 = ₹1,200. / पाँच टिकटों की कीमत = 5 × ₹240 = ₹1,200।"
    },
    {
      "q": "A railway track with a nominal gauge of 762 mm or 610 mm is classified as: | 762 मिमी या 610 मिमी की नाममात्र चौड़ाई वाला रेलवे ट्रैक किस गेज में आता है?",
      "o": [
        "Broad gauge / ब्रॉड गेज",
        "Metre gauge / मीटर गेज",
        "Narrow gauge / नैरो गेज",
        "Standard gauge / स्टैंडर्ड गेज"
      ],
      "a": 2,
      "e": "Indian Railways classifies 762 mm and 610 mm track widths as narrow gauge. / भारतीय रेल 762 मिमी और 610 मिमी ट्रैक चौड़ाई को नैरो गेज में वर्गीकृत करती है।"
    },
    {
      "q": "In RRB NTPC, what does 'NTPC' stand for? | RRB NTPC में 'NTPC' का पूरा नाम क्या है?",
      "o": [
        "National Train Passenger Corporation / नेशनल ट्रेन पैसेंजर कॉर्पोरेशन",
        "Non-Technical Popular Categories / नॉन-टेक्निकल पॉपुलर कैटेगरीज़",
        "National Transport Personnel Council / नेशनल ट्रांसपोर्ट पर्सनेल काउंसिल",
        "New Train Passenger Classes / न्यू ट्रेन पैसेंजर क्लासेस"
      ],
      "a": 1,
      "e": "In railway recruitment, NTPC stands for Non-Technical Popular Categories. / रेलवे भर्ती में NTPC का अर्थ Non-Technical Popular Categories है।"
    },
    {
      "q": "Find the next term: 3, 6, 12, 24, __ | अगला पद ज्ञात करें।",
      "o": [
        "36",
        "42",
        "48",
        "54"
      ],
      "a": 2,
      "e": "Each term is double the previous one: 3×2=6, 6×2=12, 12×2=24; next is 24×2=48. / हर पद पिछले पद का दोगुना है; अगला पद 24×2=48 है।"
    },
    {
      "q": "A train travels 360 km in 4.5 hours. Average speed? | ट्रेन 4.5 घंटे में 360 किमी चलती है। औसत गति?",
      "o": [
        "70 km/h",
        "75 km/h",
        "80 km/h",
        "90 km/h"
      ],
      "a": 2,
      "e": "Average speed = 360÷4.5 = 80 km/h. / औसत गति = 360÷4.5 = 80 किमी/घंटा।"
    },
    {
      "q": "Which instrument measures electric current? | विद्युत धारा मापने का यंत्र कौन-सा है?",
      "o": [
        "Voltmeter / वोल्टमीटर",
        "Ammeter / एमीटर",
        "Barometer / बैरोमीटर",
        "Thermometer / थर्मामीटर"
      ],
      "a": 1,
      "e": "An ammeter measures current in amperes and is connected in series so the circuit current passes through it. Correct answer: Ammeter / एमीटर. | एमीटर धारा को एम्पियर में मापता है और श्रेणीक्रम में जोड़ा जाता है ताकि परिपथ की धारा इससे गुजरे। सही उत्तर: Ammeter / एमीटर।"
    },
    {
      "q": "What is the SI unit of work? | कार्य की SI इकाई क्या है?",
      "o": [
        "Newton / न्यूटन",
        "Joule / जूल",
        "Watt / वाट",
        "Pascal / पास्कल"
      ],
      "a": 1,
      "e": "The SI unit of work is the joule (J); one joule equals one newton-metre. / कार्य की SI इकाई जूल (J) है; एक जूल एक न्यूटन-मीटर के बराबर है।"
    },
    {
      "q": "If 5 notebooks cost ₹175, cost of 8 notebooks? | 5 कॉपी की कीमत ₹175 है, 8 कॉपी की कीमत?",
      "o": [
        "₹240",
        "₹260",
        "₹280",
        "₹300"
      ],
      "a": 2,
      "e": "One notebook costs ₹175 ÷ 5 = ₹35. Eight cost 8×₹35 = ₹280. / एक कॉपी ₹175 ÷ 5 = ₹35 की है। 8 कॉपियाँ 8×₹35 = ₹280 की होंगी।"
    },
    {
      "q": "Which part of the plant conducts photosynthesis mainly? | पौधे का कौन-सा भाग मुख्यतः प्रकाश संश्लेषण करता है?",
      "o": [
        "Root / जड़",
        "Leaf / पत्ती",
        "Stem / तना",
        "Flower / फूल"
      ],
      "a": 1,
      "e": "Leaves are the main photosynthesis site because chlorophyll in their chloroplasts absorbs light energy. Correct answer: Leaf / पत्ती. | पत्तियाँ प्रकाश संश्लेषण का मुख्य स्थान हैं क्योंकि उनके क्लोरोप्लास्ट में क्लोरोफिल प्रकाश ऊर्जा ग्रहण करता है। सही उत्तर: Leaf / पत्ती।"
    },
    {
      "q": "What does RPF stand for in Indian Railways? | भारतीय रेलवे में RPF का पूरा नाम क्या है?",
      "o": [
        "Railway Police Federation",
        "Railway Protection Force",
        "Railway Passenger Facility",
        "Railway Protection Federation"
      ],
      "a": 1,
      "e": "RPF stands for Railway Protection Force. It is constituted under the Railway Protection Force Act, 1957. / RPF का पूरा नाम Railway Protection Force है। इसका गठन Railway Protection Force Act, 1957 के तहत हुआ है।"
    },
    {
      "q": "Find the next term: 5, 11, 23, 47, __ | अगला पद ज्ञात करें: 5, 11, 23, 47, __",
      "o": [
        "91",
        "93",
        "95",
        "97"
      ],
      "a": 2,
      "e": "Each term is multiplied by 2 and then 1 is added: 5×2+1=11, 11×2+1=23, 23×2+1=47; next is 47×2+1=95. / हर बार 2 से गुणा करके 1 जोड़ते हैं; अगला 47×2+1=95 है।"
    },
    {
      "q": "A 240 m train crosses a 360 m platform in 30 seconds. Speed? | 240 मीटर ट्रेन 360 मीटर प्लेटफॉर्म 30 सेकंड में पार करती है। गति?",
      "o": [
        "60 km/h",
        "66 km/h",
        "72 km/h",
        "80 km/h"
      ],
      "a": 2,
      "e": "Total distance = 240+360 = 600 m. Speed = 600÷30 = 20 m/s = 72 km/h. / कुल दूरी = 240+360 = 600 मीटर। गति = 600÷30 = 20 मीटर/सेकंड = 72 किमी/घंटा।"
    },
    {
      "q": "What is the full form of UTS in Indian Railways ticketing? | भारतीय रेलवे टिकटिंग में UTS का पूरा नाम क्या है?",
      "o": [
        "Unified Train Service",
        "Unreserved Ticketing System",
        "Universal Ticketing Service",
        "Unilateral Travel Scheme"
      ],
      "a": 1,
      "e": "UTS stands for Unreserved Ticketing System, used for unreserved railway tickets. / UTS का पूरा नाम Unreserved Ticketing System है, जिसका उपयोग अनारक्षित रेल टिकटों के लिए होता है।"
    },
    {
      "q": "A person travels 150 km in 2.5 hours. What is the average speed? | 2.5 घंटे में 150 किमी चलने पर औसत गति क्या है?",
      "o": [
        "50 km/h",
        "55 km/h",
        "60 km/h",
        "65 km/h"
      ],
      "a": 2,
      "e": "Speed = 150 ÷ 2.5 = 60 km/h. / गति = 150 ÷ 2.5 = 60 किमी/घंटा।"
    },
    {
      "q": "Which railway gauge has a track width of 1,676 mm? | किस रेलवे गेज की चौड़ाई 1,676 मिमी होती है?",
      "o": [
        "Narrow gauge",
        "Metre gauge",
        "Broad gauge",
        "Standard gauge"
      ],
      "a": 2,
      "e": "Indian broad gauge has a width of 1,676 mm. / भारतीय ब्रॉड गेज की चौड़ाई 1,676 मिमी होती है।"
    },
    {
      "q": "Which railway gauge has a nominal track width of 1,000 mm? | किस रेलवे गेज की नाममात्र ट्रैक चौड़ाई 1,000 मिमी होती है?",
      "o": [
        "Broad gauge / ब्रॉड गेज",
        "Metre gauge / मीटर गेज",
        "Narrow gauge / नैरो गेज",
        "Standard gauge / स्टैंडर्ड गेज"
      ],
      "a": 1,
      "e": "Metre gauge has a nominal track width of 1,000 mm. / मीटर गेज की नाममात्र ट्रैक चौड़ाई 1,000 मिमी होती है।"
    },
    {
      "q": "A 150 m train crosses a 250 m platform in 20 seconds. What is its speed? | 150 मीटर लंबी ट्रेन 250 मीटर के प्लेटफॉर्म को 20 सेकंड में पार करती है। गति क्या है?",
      "o": [
        "54 km/h / 54 किमी/घंटा",
        "60 km/h / 60 किमी/घंटा",
        "72 km/h / 72 किमी/घंटा",
        "90 km/h / 90 किमी/घंटा"
      ],
      "a": 2,
      "e": "Total distance = train length + platform length = 150 + 250 = 400 m. Speed = 400 ÷ 20 = 20 m/s = 20 × 3.6 = 72 km/h. / कुल दूरी = 150 + 250 = 400 मीटर। गति = 400 ÷ 20 = 20 मीटर/सेकंड = 72 किमी/घंटा।"
    },
    {
      "q": "Who is overall responsible for safe train movement and signalling arrangements at a railway station? | रेलवे स्टेशन पर सुरक्षित ट्रेन संचालन और सिग्नल व्यवस्था की समग्र जिम्मेदारी किसकी होती है?",
      "o": [
        "Station Master / स्टेशन मास्टर",
        "Booking Clerk / बुकिंग क्लर्क",
        "Parcel Clerk / पार्सल क्लर्क",
        "TTE / टीटीई"
      ],
      "a": 0,
      "e": "The Station Master supervises station operations, including safe train movements and signalling arrangements. / स्टेशन मास्टर स्टेशन संचालन और सुरक्षित ट्रेन आवाजाही की देखरेख करता है।"
    },
    {
      "q": "What does TTE stand for in Indian Railways? | भारतीय रेलवे में TTE का पूरा नाम क्या है?",
      "o": [
        "Train Ticket Examiner",
        "Travelling Ticket Examiner",
        "Ticket Travel Executive",
        "Train Transfer Enquiry"
      ],
      "a": 1,
      "e": "TTE stands for Travelling Ticket Examiner, the ticket-checking staff member on trains. / TTE का पूरा नाम Travelling Ticket Examiner है, जो ट्रेनों में टिकट जाँचने वाला कर्मचारी होता है।"
    },
    {
      "q": "Which energy source powers an electric locomotive? | इलेक्ट्रिक लोकोमोटिव को कौन-सा ऊर्जा स्रोत शक्ति देता है?",
      "o": [
        "Coal directly / सीधे कोयला",
        "Electricity / विद्युत",
        "Petrol / पेट्रोल",
        "Steam only / केवल भाप"
      ],
      "a": 1,
      "e": "An electric locomotive draws electrical power from the railway electrification system. / इलेक्ट्रिक लोकोमोटिव रेलवे विद्युतीकरण प्रणाली से बिजली लेता है।"
    },
    {
      "q": "What is the full form of CRIS under the Ministry of Railways? | रेल मंत्रालय के अंतर्गत CRIS का पूरा नाम क्या है?",
      "o": [
        "Central Railway Information Service",
        "Centre for Railway Information Systems",
        "Council for Rail Infrastructure and Safety",
        "Central Reservation Information Section"
      ],
      "a": 1,
      "e": "CRIS stands for Centre for Railway Information Systems, an organisation under the Ministry of Railways. / CRIS का पूरा नाम Centre for Railway Information Systems है; यह रेल मंत्रालय के अंतर्गत संगठन है।"
    },
    {
      "q": "What is the main purpose of a railway signal? | रेलवे सिग्नल का मुख्य उद्देश्य क्या है?",
      "o": [
        "To control safe train movement / ट्रेनों की सुरक्षित आवाजाही नियंत्रित करना",
        "To measure train speed / ट्रेन की गति मापना",
        "To issue tickets / टिकट जारी करना",
        "To weigh goods / माल का वजन करना"
      ],
      "a": 0,
      "e": "Railway signals give instructions to train drivers and help maintain safe spacing and movement of trains. | रेलवे सिग्नल ट्रेन चालकों को निर्देश देते हैं और ट्रेनों के बीच सुरक्षित दूरी तथा आवाजाही बनाए रखने में मदद करते हैं।"
    },
    {
      "q": "What is the full form of RDSO, the research organisation of Indian Railways? | भारतीय रेलवे के अनुसंधान संगठन RDSO का पूरा नाम क्या है?",
      "o": [
        "Railway Design and Safety Office",
        "Research Designs and Standards Organisation",
        "Rail Development and Systems Office",
        "Research Department of Signal Operations"
      ],
      "a": 1,
      "e": "RDSO stands for Research Designs and Standards Organisation, the research and development wing of Indian Railways. / RDSO का पूरा नाम Research Designs and Standards Organisation है; यह भारतीय रेलवे का अनुसंधान एवं विकास संगठन है।"
    }
  ],
  "railGroupDQuestions": [
    {
      "q": "Which department is responsible for track maintenance in Railways? | रेलवे में ट्रैक रखरखाव की जिम्मेदारी किस विभाग की है?",
      "o": [
        "Engineering",
        "Accounts",
        "Commercial",
        "Personnel"
      ],
      "a": 0,
      "e": "The Engineering Department of Indian Railways is responsible for track inspection, maintenance and related civil engineering works. | भारतीय रेलवे का इंजीनियरिंग विभाग पटरियों के निरीक्षण, रखरखाव और संबंधित सिविल इंजीनियरिंग कार्यों के लिए जिम्मेदार होता है।"
    },
    {
      "q": "What is 2/7 of 210? | 210 का 2/7 कितना है?",
      "o": [
        "50",
        "55",
        "60",
        "70"
      ],
      "a": 2,
      "e": "210 ÷ 7 = 30, and 30 × 2 = 60. / 210 ÷ 7 = 30 और 30 × 2 = 60।"
    },
    {
      "q": "Find the odd one out. | अलग चुनें।",
      "o": [
        "Square",
        "Triangle",
        "Circle",
        "Table"
      ],
      "a": 3,
      "e": "Square, triangle and circle are geometrical shapes. A table is a piece of furniture, so it is the odd one out. | वर्ग, त्रिभुज और वृत्त ज्यामितीय आकृतियाँ हैं। मेज फर्नीचर है, इसलिए यह अलग है।"
    },
    {
      "q": "Which gas turns lime water milky? | कौन-सी गैस चूने के पानी को दूधिया कर देती है?",
      "o": [
        "Oxygen / ऑक्सीजन",
        "Nitrogen / नाइट्रोजन",
        "Carbon dioxide / कार्बन डाइऑक्साइड",
        "Hydrogen / हाइड्रोजन"
      ],
      "a": 2,
      "e": "Carbon dioxide reacts with lime water to form insoluble calcium carbonate, making it appear milky. / कार्बन डाइऑक्साइड चूने के पानी से अभिक्रिया करके अघुलनशील कैल्शियम कार्बोनेट बनाती है, जिससे पानी दूधिया दिखता है।"
    },
    {
      "q": "What is the main function of sleepers in a railway track? | रेलवे ट्रैक में स्लीपर का मुख्य कार्य क्या है?",
      "o": [
        "To supply electricity to trains",
        "To support rails, distribute load and maintain gauge",
        "To control train speed",
        "To provide signals"
      ],
      "a": 1,
      "e": "Sleepers support the rails, distribute the load from rails to ballast and keep the rails at the correct gauge. / स्लीपर रेलों को सहारा देते हैं, भार को बैलास्ट तक बाँटते हैं और रेलों के बीच सही गेज बनाए रखते हैं।"
    },
    {
      "q": "If 12 workers complete a job in 10 days, worker-days are: | 12 मजदूर 10 दिन में काम करें तो कुल मजदूर-दिन?",
      "o": [
        "100",
        "110",
        "120",
        "130"
      ],
      "a": 2,
      "e": "Worker-days = number of workers × number of days = 12 × 10 = 120 worker-days. | मजदूर-दिन = मजदूरों की संख्या × दिनों की संख्या = 12 × 10 = 120 मजदूर-दिन।"
    },
    {
      "q": "Which planet has the shortest orbital period around the Sun? | सूर्य के चारों ओर सबसे कम परिक्रमण अवधि किस ग्रह की है?",
      "o": [
        "Mercury / बुध",
        "Venus / शुक्र",
        "Earth / पृथ्वी",
        "Mars / मंगल"
      ],
      "a": 0,
      "e": "Mercury is closest to the Sun and completes one revolution in about 88 Earth days. / बुध सूर्य के सबसे निकट है और लगभग 88 पृथ्वी-दिनों में एक परिक्रमा पूरी करता है।"
    },
    {
      "q": "A train travels 90 km in 1.5 hours. Speed is: | ट्रेन 1.5 घंटे में 90 किमी चलती है। गति?",
      "o": [
        "45 km/h",
        "50 km/h",
        "60 km/h",
        "75 km/h"
      ],
      "a": 2,
      "e": "Speed = distance ÷ time = 90 ÷ 1.5 = 60 km/h. | गति = दूरी ÷ समय = 90 ÷ 1.5 = 60 किमी/घंटा।"
    },
    {
      "q": "Which part of the plant absorbs water? | पौधे का कौन-सा भाग पानी सोखता है?",
      "o": [
        "Leaf",
        "Flower",
        "Root",
        "Stem"
      ],
      "a": 2,
      "e": "Roots absorb water and dissolved minerals from the soil and transport them into the plant. | जड़ें मिट्टी से पानी और घुले हुए खनिजों को सोखकर पौधे तक पहुँचाती हैं।"
    },
    {
      "q": "What is the SI unit of force? | बल की SI इकाई क्या है?",
      "o": [
        "Joule",
        "Newton",
        "Watt",
        "Pascal"
      ],
      "a": 1,
      "e": "Force is measured in newtons (N), named after Isaac Newton. | बल को न्यूटन (N) में मापा जाता है। इस इकाई का नाम वैज्ञानिक आइज़ैक न्यूटन के नाम पर रखा गया है।"
    },
    {
      "q": "A number is increased by 20% and becomes 240. The original number is: | किसी संख्या में 20% वृद्धि करने पर 240 मिलता है। मूल संख्या क्या है?",
      "o": [
        "180",
        "190",
        "200",
        "220"
      ],
      "a": 2,
      "e": "Let the original number be x. 1.2x = 240, so x = 200. | मूल संख्या x मानें। 20% वृद्धि के बाद 1.2x = 240, इसलिए x = 240 ÷ 1.2 = 200।"
    },
    {
      "q": "What is 18% of 250? | 250 का 18% कितना है?",
      "o": [
        "35",
        "40",
        "45",
        "50"
      ],
      "a": 2,
      "e": "250 × 18/100 = 45. / 250 × 18/100 = 45।"
    },
    {
      "q": "Which blood component helps in clotting? | रक्त का कौन-सा घटक थक्का जमाने में मदद करता है?",
      "o": [
        "Red cells",
        "White cells",
        "Platelets",
        "Plasma only"
      ],
      "a": 2,
      "e": "Platelets help blood clot. / प्लेटलेट्स रक्त का थक्का जमाने में मदद करते हैं।"
    },
    {
      "q": "The unit of electric current is: | विद्युत धारा की इकाई है:",
      "o": [
        "Volt",
        "Ampere",
        "Ohm",
        "Watt"
      ],
      "a": 1,
      "e": "Electric current is measured in amperes. / विद्युत धारा एम्पियर में मापी जाती है।"
    },
    {
      "q": "Which safety device melts to break a circuit during excessive current? | अधिक धारा होने पर परिपथ तोड़ने के लिए कौन-सा सुरक्षा उपकरण पिघलता है?",
      "o": [
        "Fuse / फ्यूज",
        "Switch / स्विच",
        "Socket / सॉकेट",
        "Bulb / बल्ब"
      ],
      "a": 0,
      "e": "A fuse contains a conductor designed to melt when excessive current flows, opening the circuit and helping protect equipment. | फ्यूज में ऐसा तार होता है जो अधिक धारा बहने पर पिघलकर परिपथ तोड़ देता है और उपकरणों की सुरक्षा में मदद करता है।"
    },
    {
      "q": "The SI unit of power is: | शक्ति की SI इकाई है:",
      "o": [
        "Joule / जूल",
        "Watt / वाट",
        "Newton / न्यूटन",
        "Pascal / पास्कल"
      ],
      "a": 1,
      "e": "The watt (W) is the SI unit of power. One watt equals one joule of energy transferred per second. | वाट (W) शक्ति की SI इकाई है। एक वाट प्रति सेकंड एक जूल ऊर्जा स्थानांतरित होने के बराबर है।"
    },
    {
      "q": "Which non-metal is liquid at ordinary room temperature? | सामान्य कमरे के तापमान पर कौन-सा अधातु द्रव होता है?",
      "o": [
        "Sulphur / गंधक",
        "Carbon / कार्बन",
        "Bromine / ब्रोमीन",
        "Iodine / आयोडीन"
      ],
      "a": 2,
      "e": "Bromine is a non-metal that is liquid at ordinary room temperature. / ब्रोमीन ऐसा अधातु है जो सामान्य कमरे के तापमान पर द्रव होता है।"
    },
    {
      "q": "Convert 2 kg to grams. | 2 किलोग्राम को ग्राम में बदलें।",
      "o": [
        "200 g",
        "1,000 g",
        "2,000 g",
        "20,000 g"
      ],
      "a": 2,
      "e": "One kilogram equals 1,000 grams. Therefore, 2 kg = 2 × 1,000 = 2,000 grams. | एक किलोग्राम में 1,000 ग्राम होते हैं। इसलिए 2 किलोग्राम = 2 × 1,000 = 2,000 ग्राम।"
    },
    {
      "q": "Which tool is commonly used to measure length accurately in a workshop? | कार्यशाला में लंबाई को सटीक मापने के लिए कौन-सा औज़ार उपयोग होता है?",
      "o": [
        "Vernier caliper / वर्नियर कैलिपर",
        "Hammer / हथौड़ा",
        "Chisel / छेनी",
        "Pliers / प्लायर"
      ],
      "a": 0,
      "e": "A vernier caliper is a workshop measuring instrument used for accurate measurements of external, internal and depth dimensions. | वर्नियर कैलिपर कार्यशाला में बाहरी, अंदरूनी और गहराई के माप को सटीकता से मापने का उपकरण है।"
    },
    {
      "q": "Which tool is used to tighten a nut? | नट कसने के लिए किस औज़ार का उपयोग होता है?",
      "o": [
        "Spanner",
        "Hammer",
        "Saw",
        "File"
      ],
      "a": 0,
      "e": "A spanner grips the flats of a nut or bolt so it can be turned to tighten or loosen it. Correct answer: Spanner. | स्पैनर नट या बोल्ट के किनारों को पकड़कर घुमाने, कसने या खोलने के लिए उपयोग होता है। सही उत्तर: Spanner।"
    },
    {
      "q": "One kilometre equals: | एक किलोमीटर बराबर है:",
      "o": [
        "100 m",
        "500 m",
        "1,000 m",
        "10,000 m"
      ],
      "a": 2,
      "e": "The metric prefix kilo means 1,000; therefore one kilometre equals 1,000 metres. Correct answer: 1,000 m. | मीट्रिक उपसर्ग किलो का अर्थ 1,000 है; इसलिए एक किलोमीटर = 1,000 मीटर। सही उत्तर: 1,000 m।"
    },
    {
      "q": "Which material is a good conductor of electricity? | कौन-सा पदार्थ विद्युत का अच्छा चालक है?",
      "o": [
        "Rubber",
        "Copper",
        "Wood",
        "Plastic"
      ],
      "a": 1,
      "e": "Copper has low electrical resistivity, so current flows through it easily; this makes it widely used in electrical wiring. Correct answer: Copper. | ताँबे की विद्युत प्रतिरोधकता कम होती है, इसलिए इसमें धारा आसानी से बहती है और यह वायरिंग में उपयोग होता है। सही उत्तर: Copper।"
    },
    {
      "q": "The process of joining metals by heating is called: | धातुओं को गर्म करके जोड़ने की प्रक्रिया कहलाती है:",
      "o": [
        "Casting",
        "Welding",
        "Drilling",
        "Filing"
      ],
      "a": 1,
      "e": "Welding joins metal parts using heat, pressure or both, with or without filler material. Correct answer: Welding. | वेल्डिंग में ऊष्मा, दबाव या दोनों की सहायता से धातु के भाग जोड़े जाते हैं; फिलर धातु हो भी सकती है और नहीं भी। सही उत्तर: Welding।"
    },
    {
      "q": "What is the function of fishplates in a railway track? | रेलवे ट्रैक में फिशप्लेट का क्या कार्य है?",
      "o": [
        "Join the ends of two rails / दो रेलों के सिरों को जोड़ना",
        "Supply electricity to the locomotive / लोकोमोटिव को बिजली देना",
        "Measure track temperature / ट्रैक का तापमान मापना",
        "Control railway signals / रेलवे सिग्नल नियंत्रित करना"
      ],
      "a": 0,
      "e": "Fishplates are fitted with fishbolts to join the ends of rails and form a rail joint. / फिशप्लेट और फिशबोल्ट रेलों के सिरों को जोड़कर रेल जोड़ बनाते हैं।"
    },
    {
      "q": "How many millimetres are in one centimetre? | एक सेंटीमीटर में कितने मिलीमीटर होते हैं?",
      "o": [
        "5",
        "10",
        "100",
        "1,000"
      ],
      "a": 1,
      "e": "One centimetre equals ten millimetres because 1 cm=10 mm. Correct answer: 10. | एक सेंटीमीटर में 10 मिलीमीटर होते हैं, क्योंकि 1 cm=10 mm। सही उत्तर: 10।"
    },
    {
      "q": "Which simple machine is a seesaw? | सी-सॉ किस सरल मशीन का उदाहरण है?",
      "o": [
        "Pulley",
        "Lever",
        "Wheel",
        "Screw"
      ],
      "a": 1,
      "e": "A seesaw is a first-class lever: the fulcrum is between the effort and the load. Correct answer: Lever. | सी-सॉ प्रथम श्रेणी का उत्तोलक है, जिसमें आधार बिंदु प्रयास और भार के बीच होता है। सही उत्तर: Lever।"
    },
    {
      "q": "What is the SI unit of pressure? | दाब की SI इकाई क्या है?",
      "o": [
        "Newton / न्यूटन",
        "Pascal / पास्कल",
        "Joule / जूल",
        "Watt / वाट"
      ],
      "a": 1,
      "e": "The SI unit of pressure is the pascal (Pa), equal to one newton per square metre (N/m²). / दाब की SI इकाई पास्कल (Pa) है, जो एक न्यूटन प्रति वर्ग मीटर (N/m²) के बराबर है।"
    },
    {
      "q": "Which metal is attracted by a magnet? | चुंबक किस धातु को आकर्षित करता है?",
      "o": [
        "Copper",
        "Aluminium",
        "Iron",
        "Gold"
      ],
      "a": 2,
      "e": "Iron is ferromagnetic, so it is strongly attracted to ordinary magnets. Correct answer: Iron. | लोहा फेरोमैग्नेटिक पदार्थ है, इसलिए सामान्य चुंबक इसे आकर्षित करता है। सही उत्तर: Iron।"
    },
    {
      "q": "A triangle has how many angles? | त्रिभुज में कितने कोण होते हैं?",
      "o": [
        "2",
        "3",
        "4",
        "5"
      ],
      "a": 1,
      "e": "A triangle has three sides and three interior angles; the interior angles sum to 180° in Euclidean geometry. Correct answer: 3. | त्रिभुज की तीन भुजाएँ और तीन आंतरिक कोण होते हैं; समतलीय ज्यामिति में इनका योग 180° होता है। सही उत्तर: 3।"
    },
    {
      "q": "Which instrument is used to measure the speed of a train? | ट्रेन की गति मापने के लिए किस यंत्र का उपयोग होता है?",
      "o": [
        "Speedometer / स्पीडोमीटर",
        "Barometer / बैरोमीटर",
        "Ammeter / एमीटर",
        "Hygrometer / हाइग्रोमीटर"
      ],
      "a": 0,
      "e": "A speedometer measures the speed of a moving train, usually in kilometres per hour. / स्पीडोमीटर चलती ट्रेन की गति मापता है, सामान्यतः किलोमीटर प्रति घंटा में।"
    },
    {
      "q": "What is 18% of 500? | 500 का 18% कितना है?",
      "o": [
        "80",
        "85",
        "90",
        "95"
      ],
      "a": 2,
      "e": "18% of 500 = 500×18÷100 = 90. / 500 का 18% = 500×18÷100 = 90।"
    },
    {
      "q": "Which metal is commonly used for railway tracks? | रेलवे पटरियों में सामान्यतः किस धातु का उपयोग होता है?",
      "o": [
        "Copper / ताँबा",
        "Steel / इस्पात",
        "Aluminium / एल्युमिनियम",
        "Lead / सीसा"
      ],
      "a": 1,
      "e": "Railway rails are made mainly from high-strength steel designed to withstand heavy repeated wheel loads and wear. Correct answer: Steel / इस्पात. | रेलवे पटरियाँ मुख्यतः उच्च-शक्ति वाले इस्पात से बनती हैं, जो भारी पहियों का बार-बार भार और घिसाव सहता है। सही उत्तर: Steel / इस्पात।"
    },
    {
      "q": "Find the next number: 2, 5, 10, 17, 26, __. | अगली संख्या ज्ञात करें: 2, 5, 10, 17, 26, __।",
      "o": [
        "35",
        "36",
        "37",
        "38"
      ],
      "a": 2,
      "e": "The differences are 3, 5, 7 and 9; the next difference is 11. Therefore, 26 + 11 = 37. / अंतर 3, 5, 7 और 9 हैं; अगला अंतर 11 होगा। इसलिए 26 + 11 = 37।"
    },
    {
      "q": "Which organ purifies blood in the human body? | मानव शरीर में रक्त को छानने वाला अंग कौन-सा है?",
      "o": [
        "Heart / हृदय",
        "Kidney / गुर्दा",
        "Lungs / फेफड़े",
        "Stomach / पेट"
      ],
      "a": 1,
      "e": "Kidneys filter blood, remove wastes and excess water, and produce urine; they also help balance salts and fluids. Correct answer: Kidney / गुर्दा. | गुर्दे रक्त छानकर अपशिष्ट और अतिरिक्त पानी हटाते हैं तथा मूत्र बनाते हैं। वे लवण और द्रव संतुलन भी रखते हैं। सही उत्तर: Kidney / गुर्दा।"
    },
    {
      "q": "In which unit is electrical energy commonly measured for household billing? | घरेलू बिजली बिल में विद्युत ऊर्जा सामान्यतः किस इकाई में मापी जाती है?",
      "o": [
        "Watt / वाट",
        "Kilowatt-hour / किलोवाट-घंटा",
        "Ampere / एम्पियर",
        "Volt / वोल्ट"
      ],
      "a": 1,
      "e": "Electrical energy supplied to homes is commonly billed in kilowatt-hours (kWh), often called units. / घरों में दी गई विद्युत ऊर्जा का बिल सामान्यतः किलोवाट-घंटा (kWh), जिसे यूनिट भी कहते हैं, में बनता है।"
    },
    {
      "q": "What is the chemical symbol of iron? | लोहे का रासायनिक प्रतीक क्या है?",
      "o": [
        "Ir",
        "I",
        "Fe",
        "In"
      ],
      "a": 2,
      "e": "Iron has the symbol Fe, from the Latin name ferrum. / लोहे का प्रतीक Fe है, जो लैटिन नाम ferrum से आया है।"
    },
    {
      "q": "Which equation expresses Newton's second law for a constant-mass object? | स्थिर द्रव्यमान वाली वस्तु के लिए न्यूटन का दूसरा नियम किस समीकरण से व्यक्त होता है?",
      "o": [
        "F = m × a",
        "F = m ÷ a",
        "F = a ÷ m",
        "F = m + a"
      ],
      "a": 0,
      "e": "Newton's second law gives the net force as mass multiplied by acceleration: F = ma. / न्यूटन के दूसरे नियम के अनुसार परिणामी बल = द्रव्यमान × त्वरण, अर्थात F = ma."
    },
    {
      "q": "Which device converts electrical energy into light in a household circuit? | घरेलू परिपथ में विद्युत ऊर्जा को प्रकाश में कौन बदलता है?",
      "o": [
        "Electric lamp / विद्युत लैम्प",
        "Fuse / फ्यूज",
        "Switch / स्विच",
        "Plug / प्लग"
      ],
      "a": 0,
      "e": "An electric lamp converts electrical energy into light, with some heat. / विद्युत लैम्प बिजली को प्रकाश और कुछ ऊष्मा में बदलता है।"
    },
    {
      "q": "Which metal is commonly used for the filament of a traditional incandescent electric bulb? | पारंपरिक तापदीप्त विद्युत बल्ब के फिलामेंट में सामान्यतः किस धातु का उपयोग होता है?",
      "o": [
        "Copper / ताँबा",
        "Aluminium / एल्युमिनियम",
        "Tungsten / टंगस्टन",
        "Iron / लोहा"
      ],
      "a": 2,
      "e": "Tungsten is used for incandescent bulb filaments because it has a very high melting point and can glow at high temperatures. / टंगस्टन का गलनांक बहुत अधिक होता है, इसलिए यह उच्च तापमान पर चमकने वाले तापदीप्त बल्ब के फिलामेंट में उपयोग होता है।"
    },
    {
      "q": "Which simple machine is commonly used to raise a load with a rope? | रस्सी से भार उठाने के लिए कौन-सी सरल मशीन उपयोग होती है?",
      "o": [
        "Pulley / चरखी",
        "Wedge / कील",
        "Screw / पेंच",
        "Wheel only / केवल पहिया"
      ],
      "a": 0,
      "e": "A pulley changes the direction of force and can help lift loads. / चरखी बल की दिशा बदलकर भार उठाने में मदद करती है।"
    },
    {
      "q": "How many seconds are there in one hour? | एक घंटे में कितने सेकंड होते हैं?",
      "o": [
        "600",
        "1,800",
        "3,600",
        "6,000"
      ],
      "a": 2,
      "e": "One hour = 60 minutes and one minute = 60 seconds; 60 × 60 = 3,600 seconds. / एक घंटा = 60 मिनट और एक मिनट = 60 सेकंड; कुल 3,600 सेकंड।"
    },
    {
      "q": "What is the SI unit of energy? | ऊर्जा की SI इकाई क्या है?",
      "o": [
        "Newton",
        "Joule",
        "Watt",
        "Pascal"
      ],
      "a": 1,
      "e": "The SI unit of energy is the joule (J). One joule is the work done when a force of one newton moves an object one metre in its direction. / ऊर्जा की SI इकाई जूल (J) है। एक जूल वह कार्य है जब एक न्यूटन बल किसी वस्तु को अपनी दिशा में एक मीटर ले जाए।"
    },
    {
      "q": "What is the main purpose of a miniature circuit breaker (MCB) in a domestic circuit? | घरेलू परिपथ में मिनिएचर सर्किट ब्रेकर (MCB) का मुख्य उद्देश्य क्या है?",
      "o": [
        "Measure voltage / वोल्टेज मापना",
        "Automatically interrupt excessive current / अधिक धारा होने पर स्वतः परिपथ काटना",
        "Store electrical charge / विद्युत आवेश संग्रहित करना",
        "Increase supply frequency / सप्लाई की आवृत्ति बढ़ाना"
      ],
      "a": 1,
      "e": "An MCB automatically opens the circuit when an overcurrent condition such as overload or short circuit occurs. / ओवरलोड या शॉर्ट सर्किट जैसी अधिक धारा की स्थिति में MCB स्वतः परिपथ खोल देता है।"
    },
    {
      "q": "What is the value of 2⁵? | 2⁵ का मान कितना है?",
      "o": [
        "16",
        "24",
        "32",
        "64"
      ],
      "a": 2,
      "e": "2⁵ = 2 × 2 × 2 × 2 × 2 = 32. / 2⁵ = 2 × 2 × 2 × 2 × 2 = 32।"
    },
    {
      "q": "What is 15 + 27? | 15 + 27 कितना है?",
      "o": [
        "32",
        "40",
        "42",
        "44"
      ],
      "a": 2,
      "e": "Add 15 and 27: 15 + 27 = 42. / 15 और 27 जोड़ने पर 42 मिलता है।"
    },
    {
      "q": "How many grams make one kilogram? | एक किलोग्राम में कितने ग्राम होते हैं?",
      "o": [
        "100",
        "500",
        "1,000",
        "10,000"
      ],
      "a": 2,
      "e": "One kilogram equals 1,000 grams. / एक किलोग्राम में 1,000 ग्राम होते हैं।"
    },
    {
      "q": "A freely suspended magnetic compass needle generally points in which direction? | स्वतंत्र रूप से लटकाई गई चुंबकीय कंपास सुई सामान्यतः किस दिशा में रहती है?",
      "o": [
        "East-West",
        "North-South",
        "Only East",
        "Only West"
      ],
      "a": 1,
      "e": "A compass needle aligns approximately with Earth's magnetic field and indicates the north-south direction. / कंपास की सुई पृथ्वी के चुंबकीय क्षेत्र के अनुरूप लगभग उत्तर-दक्षिण दिशा दिखाती है।"
    },
    {
      "q": "Which layer of the atmosphere contains most of the ozone layer? | वायुमंडल की किस परत में ओजोन परत का अधिकांश भाग होता है?",
      "o": [
        "Troposphere",
        "Stratosphere",
        "Mesosphere",
        "Thermosphere"
      ],
      "a": 1,
      "e": "Most atmospheric ozone is concentrated in the stratosphere, where it absorbs much harmful ultraviolet radiation. / अधिकांश ओजोन समतापमंडल में केंद्रित होती है और हानिकारक पराबैंगनी विकिरण को अवशोषित करती है।"
    },
    {
      "q": "How many hours are there in a standard day? | सामान्य दिन में कितने घंटे होते हैं?",
      "o": [
        "12",
        "18",
        "24",
        "36"
      ],
      "a": 2,
      "e": "A standard day has 24 hours. / एक सामान्य दिन में 24 घंटे होते हैं।"
    },
    {
      "q": "How many months are there in a calendar year? | कैलेंडर वर्ष में कितने महीने होते हैं?",
      "o": [
        "10",
        "11",
        "12",
        "13"
      ],
      "a": 2,
      "e": "A calendar year has 12 months. / कैलेंडर वर्ष में 12 महीने होते हैं।"
    }
  ],
  "railAlpQuestions": [
    {
      "q": "ALP stands for: | ALP का पूरा नाम क्या है?",
      "o": [
        "Assistant Loco Pilot",
        "Additional Line Personnel",
        "Assistant Level Post",
        "Automatic Loco Process"
      ],
      "a": 0,
      "e": "ALP stands for Assistant Loco Pilot. An Assistant Loco Pilot assists the Loco Pilot in operating a train. | ALP का पूरा नाम Assistant Loco Pilot है। सहायक लोको पायलट ट्रेन चलाने में लोको पायलट की सहायता करता है।"
    },
    {
      "q": "Which instrument measures potential difference between two points in a circuit? | परिपथ में दो बिंदुओं के बीच विभवांतर मापने का यंत्र कौन-सा है?",
      "o": [
        "Ammeter / एमीटर",
        "Voltmeter / वोल्टमीटर",
        "Barometer / बैरोमीटर",
        "Galvanometer / गैल्वेनोमीटर"
      ],
      "a": 1,
      "e": "A voltmeter measures potential difference and is connected in parallel across the component. / वोल्टमीटर विभवांतर मापता है और घटक के समानांतर जोड़ा जाता है।"
    },
    {
      "q": "The SI unit of resistance is: | प्रतिरोध की SI इकाई?",
      "o": [
        "Volt",
        "Ampere",
        "Ohm",
        "Watt"
      ],
      "a": 2,
      "e": "The SI unit of electrical resistance is the ohm, represented by the symbol Ω. | विद्युत प्रतिरोध की SI इकाई ओम है, जिसका संकेत Ω है।"
    },
    {
      "q": "Which element is widely used as a semiconductor in electronic devices? | इलेक्ट्रॉनिक उपकरणों में अर्धचालक के रूप में किस तत्व का व्यापक उपयोग होता है?",
      "o": [
        "Copper / ताँबा",
        "Silicon / सिलिकॉन",
        "Aluminium / एल्युमिनियम",
        "Silver / चाँदी"
      ],
      "a": 1,
      "e": "Silicon is widely used as a semiconductor material in electronic components and integrated circuits. / सिलिकॉन का उपयोग इलेक्ट्रॉनिक घटकों और इंटीग्रेटेड सर्किट में अर्धचालक पदार्थ के रूप में व्यापक रूप से होता है।"
    },
    {
      "q": "What is the value of 12 × 15? | 12 × 15 का मान?",
      "o": [
        "160",
        "170",
        "180",
        "190"
      ],
      "a": 2,
      "e": "12 × 15 = 12 × (10 + 5) = 120 + 60 = 180. | 12 × 15 = 12 × (10 + 5) = 120 + 60 = 180।"
    },
    {
      "q": "A fuse is connected in which wire? | फ्यूज किस तार में जोड़ा जाता है?",
      "o": [
        "Neutral",
        "Earth",
        "Live",
        "Any wire"
      ],
      "a": 2,
      "e": "A fuse is connected in the live wire so that it can break the supply to the appliance when excessive current flows. | फ्यूज लाइव तार में लगाया जाता है, ताकि अधिक धारा बहने पर उपकरण की विद्युत आपूर्ति कट जाए।"
    },
    {
      "q": "Which metal is liquid at room temperature? | कमरे के तापमान पर कौन-सी धातु तरल होती है?",
      "o": [
        "Iron",
        "Mercury",
        "Copper",
        "Aluminium"
      ],
      "a": 1,
      "e": "Mercury is a metal that is liquid at ordinary room temperature. | पारा (Mercury) ऐसी धातु है जो सामान्य कमरे के तापमान पर तरल रहती है।"
    },
    {
      "q": "The unit of power is: | शक्ति की इकाई?",
      "o": [
        "Joule",
        "Newton",
        "Watt",
        "Pascal"
      ],
      "a": 2,
      "e": "Power is the rate at which work is done or energy is transferred. Its SI unit is the watt (W). | शक्ति कार्य करने या ऊर्जा स्थानांतरित होने की दर है। इसकी SI इकाई वाट (W) है।"
    },
    {
      "q": "If voltage is 12 V and resistance is 4 Ω, current is: | 12 V वोल्टेज और 4 Ω प्रतिरोध हो तो धारा?",
      "o": [
        "2 A",
        "3 A",
        "4 A",
        "6 A"
      ],
      "a": 1,
      "e": "By Ohm's law, current I = V ÷ R = 12 ÷ 4 = 3 amperes. | ओम के नियम के अनुसार धारा I = V ÷ R = 12 ÷ 4 = 3 एम्पियर।"
    },
    {
      "q": "Which material is a good electrical insulator? | अच्छा विद्युत कुचालक कौन-सा है?",
      "o": [
        "Copper",
        "Aluminium",
        "Rubber",
        "Silver"
      ],
      "a": 2,
      "e": "Rubber has high electrical resistance, so it is commonly used as an electrical insulating material. | रबर का विद्युत प्रतिरोध अधिक होता है, इसलिए इसका उपयोग विद्युत कुचालक पदार्थ के रूप में किया जाता है।"
    },
    {
      "q": "What is the SI unit of electrical resistivity? | विद्युत प्रतिरोधकता की SI इकाई क्या है?",
      "o": [
        "Ohm / ओम",
        "Ohm-metre / ओम-मीटर",
        "Siemens / सीमेंस",
        "Farad / फैरड"
      ],
      "a": 1,
      "e": "Electrical resistivity is measured in ohm-metre (Ω·m) in the SI system. / SI पद्धति में विद्युत प्रतिरोधकता की इकाई ओम-मीटर (Ω·m) है।"
    },
    {
      "q": "The frequency of AC supply in India is: | भारत में AC सप्लाई की आवृत्ति कितनी है?",
      "o": [
        "40 Hz",
        "50 Hz",
        "60 Hz",
        "100 Hz"
      ],
      "a": 1,
      "e": "The standard mains AC frequency in India is 50 hertz. | भारत में घरेलू AC बिजली की मानक आवृत्ति 50 हर्ट्ज़ होती है।"
    },
    {
      "q": "A 100 W appliance operates for 2 hours. Energy consumed is: | 100 W का उपकरण 2 घंटे चलता है। ऊर्जा खपत कितनी होगी?",
      "o": [
        "0.1 kWh",
        "0.2 kWh",
        "2 kWh",
        "20 kWh"
      ],
      "a": 1,
      "e": "Energy = 100 W × 2 h = 200 Wh = 0.2 kWh. | ऊर्जा = 100 वाट × 2 घंटे = 200 वाट-घंटे = 0.2 किलोवाट-घंटे।"
    },
    {
      "q": "Which law states that current is proportional to voltage at constant temperature? | स्थिर तापमान पर धारा वोल्टेज के समानुपाती है—यह किस नियम में है?",
      "o": [
        "Faraday's law",
        "Ohm's law",
        "Lenz's law",
        "Coulomb's law"
      ],
      "a": 1,
      "e": "Ohm's law states V = IR for a conductor under constant physical conditions. | ओम का नियम कहता है कि स्थिर भौतिक परिस्थितियों में चालक के लिए वोल्टेज V = I × R होता है।"
    },
    {
      "q": "A transformer works on the principle of: | ट्रांसफॉर्मर किस सिद्धांत पर कार्य करता है?",
      "o": [
        "Electrolysis",
        "Electromagnetic induction",
        "Photoelectric effect",
        "Heating effect"
      ],
      "a": 1,
      "e": "A transformer uses mutual electromagnetic induction. / ट्रांसफॉर्मर पारस्परिक विद्युत चुंबकीय प्रेरण पर काम करता है।"
    },
    {
      "q": "For a 12 V supply and 6 Ω resistance, current is: | 12 V और 6 Ω प्रतिरोध पर धारा कितनी होगी?",
      "o": [
        "1 A",
        "2 A",
        "3 A",
        "6 A"
      ],
      "a": 1,
      "e": "Ohm's law: I = V/R = 12/6 = 2 A. / ओम का नियम: I = 12/6 = 2 A।"
    },
    {
      "q": "Which device converts mechanical energy into electrical energy? | यांत्रिक ऊर्जा को विद्युत ऊर्जा में कौन बदलता है?",
      "o": [
        "Motor",
        "Generator",
        "Rectifier",
        "Fuse"
      ],
      "a": 1,
      "e": "A generator converts mechanical energy into electrical energy. / जनरेटर यांत्रिक ऊर्जा को विद्युत ऊर्जा में बदलता है।"
    },
    {
      "q": "The unit of capacitance is: | धारिता की इकाई है:",
      "o": [
        "Henry",
        "Farad",
        "Tesla",
        "Weber"
      ],
      "a": 1,
      "e": "Capacitance is measured in farads. / धारिता फैरड में मापी जाती है।"
    },
    {
      "q": "Which device protects an electrical circuit from excessive current? | विद्युत परिपथ को अत्यधिक धारा से कौन बचाता है?",
      "o": [
        "Fuse / फ्यूज",
        "Capacitor / संधारित्र",
        "Resistor only / केवल प्रतिरोधक",
        "Lamp / लैम्प"
      ],
      "a": 0,
      "e": "A fuse protects a circuit by melting when current exceeds its safe rating, thereby opening the circuit and stopping the excessive current. | फ्यूज सुरक्षित सीमा से अधिक धारा बहने पर पिघल जाता है और परिपथ तोड़कर अत्यधिक धारा को रोकता है।"
    },
    {
      "q": "The SI unit of magnetic flux is: | चुंबकीय फ्लक्स की SI इकाई है:",
      "o": [
        "Tesla / टेस्ला",
        "Weber / वेबर",
        "Henry / हेनरी",
        "Farad / फैरड"
      ],
      "a": 1,
      "e": "The weber (Wb) is the SI unit of magnetic flux. Tesla is the SI unit of magnetic flux density. | वेबर (Wb) चुंबकीय फ्लक्स की SI इकाई है। टेस्ला चुंबकीय फ्लक्स घनत्व की SI इकाई है।"
    },
    {
      "q": "In a series circuit, the current through each component is: | श्रेणी परिपथ में प्रत्येक घटक से गुजरने वाली धारा:",
      "o": [
        "The same / समान होती है",
        "Always zero / हमेशा शून्य होती है",
        "Different in every component / हर घटक में अलग होती है",
        "Infinite / अनंत होती है"
      ],
      "a": 0,
      "e": "In a series circuit, the same current flows through every component because there is only one path for the charge to flow. | श्रेणी परिपथ में सभी घटकों से समान धारा गुजरती है, क्योंकि विद्युत आवेश के प्रवाह के लिए केवल एक मार्ग होता है।"
    },
    {
      "q": "In an electric locomotive, which component converts electrical energy into mechanical energy to rotate the wheels? | इलेक्ट्रिक लोकोमोटिव में पहियों को घुमाने के लिए विद्युत ऊर्जा को यांत्रिक ऊर्जा में कौन-सा घटक बदलता है?",
      "o": [
        "Traction motor / ट्रैक्शन मोटर",
        "Transformer / ट्रांसफॉर्मर",
        "Battery / बैटरी",
        "Pantograph / पैंटोग्राफ"
      ],
      "a": 0,
      "e": "The traction motor converts electrical energy into mechanical torque that drives the locomotive wheels. The pantograph collects power from the overhead wire, while a transformer changes voltage. / ट्रैक्शन मोटर विद्युत ऊर्जा को यांत्रिक टॉर्क में बदलकर लोकोमोटिव के पहियों को चलाती है। पैंटोग्राफ ओवरहेड तार से बिजली लेता है, जबकि ट्रांसफॉर्मर वोल्टेज बदलता है।"
    },
    {
      "q": "Which component stores electrical energy chemically? | कौन-सा घटक रासायनिक रूप से विद्युत ऊर्जा संग्रहित करता है?",
      "o": [
        "Resistor",
        "Battery",
        "Fuse",
        "Switch"
      ],
      "a": 1,
      "e": "A battery stores energy in chemical form and converts it to electrical energy when connected to a circuit. Correct answer: Battery. | बैटरी ऊर्जा को रासायनिक रूप में संग्रहित करती है और परिपथ से जुड़ने पर विद्युत ऊर्जा देती है। सही उत्तर: Battery।"
    },
    {
      "q": "What is the SI unit of electric charge? | विद्युत आवेश की SI इकाई क्या है?",
      "o": [
        "Ampere / एम्पियर",
        "Coulomb / कूलॉम",
        "Volt / वोल्ट",
        "Ohm / ओम"
      ],
      "a": 1,
      "e": "The SI unit of electric charge is the coulomb (C). / विद्युत आवेश की SI इकाई कूलॉम (C) है।"
    },
    {
      "q": "Which engine part converts reciprocating motion into rotary motion? | इंजन में प्रत्यागामी गति को घूर्णन गति में कौन बदलता है?",
      "o": [
        "Crankshaft",
        "Radiator",
        "Piston ring",
        "Air filter"
      ],
      "a": 0,
      "e": "The crankshaft and connecting rod convert the piston's back-and-forth motion into rotary motion. Correct answer: Crankshaft. | क्रैंकशाफ्ट और कनेक्टिंग रॉड पिस्टन की आगे-पीछे की गति को घूर्णन गति में बदलते हैं। सही उत्तर: Crankshaft।"
    },
    {
      "q": "What is the purpose of a fuse? | फ्यूज का उद्देश्य क्या है?",
      "o": [
        "Increase voltage",
        "Protect against overcurrent",
        "Store charge",
        "Measure current"
      ],
      "a": 1,
      "e": "A fuse is connected in series and melts if current exceeds its rating, opening the circuit to protect wiring and equipment. Correct answer: Protect against overcurrent. | फ्यूज श्रेणीक्रम में लगाया जाता है। निर्धारित सीमा से अधिक धारा आने पर यह पिघलकर परिपथ खोलता है और तारों/उपकरणों की रक्षा करता है। सही उत्तर: Protect against overcurrent।"
    },
    {
      "q": "Which law states that the induced electromotive force is proportional to the rate of change of magnetic flux? | कौन-सा नियम बताता है कि प्रेरित विद्युत वाहक बल चुंबकीय फ्लक्स के परिवर्तन की दर के समानुपाती होता है?",
      "o": [
        "Ohm's law / ओम का नियम",
        "Faraday's law / फैराडे का नियम",
        "Lenz's law / लेंज़ का नियम",
        "Joule's law / जूल का नियम"
      ],
      "a": 1,
      "e": "Faraday's law of electromagnetic induction states that induced emf is proportional to the rate of change of magnetic flux linkage. / विद्युतचुंबकीय प्रेरण का फैराडे नियम बताता है कि प्रेरित विद्युत वाहक बल चुंबकीय फ्लक्स-लिंकेज के परिवर्तन की दर के समानुपाती होता है।"
    },
    {
      "q": "Which instrument measures voltage? | वोल्टेज मापने का यंत्र है:",
      "o": [
        "Ammeter",
        "Voltmeter",
        "Wattmeter",
        "Ohmmeter"
      ],
      "a": 1,
      "e": "A voltmeter measures potential difference between two points. It is connected in parallel and has high resistance. Correct answer: Voltmeter. | वोल्टमीटर दो बिंदुओं के बीच विभवांतर मापता है। इसे समानांतर जोड़ा जाता है और इसका प्रतिरोध अधिक होता है। सही उत्तर: Voltmeter।"
    },
    {
      "q": "A four-stroke engine completes one cycle in how many crankshaft revolutions? | चार-स्ट्रोक इंजन एक चक्र कितने क्रैंकशाफ्ट चक्करों में पूरा करता है?",
      "o": [
        "One",
        "Two",
        "Three",
        "Four"
      ],
      "a": 1,
      "e": "A four-stroke engine completes intake, compression, power and exhaust strokes in two crankshaft revolutions (720°). Correct answer: Two. | चार-स्ट्रोक इंजन में सक्शन, कम्प्रेशन, पावर और एग्जॉस्ट स्ट्रोक दो क्रैंकशाफ्ट चक्करों (720°) में पूरे होते हैं। सही उत्तर: Two।"
    },
    {
      "q": "Which coolant is commonly used in vehicle radiators? | वाहन रेडिएटर में सामान्यतः किस शीतलक का उपयोग होता है?",
      "o": [
        "Engine oil only",
        "Coolant mixture",
        "Petrol",
        "Brake fluid"
      ],
      "a": 1,
      "e": "Radiator coolant, usually a water-antifreeze mixture, carries heat away from the engine and helps prevent freezing and corrosion. Correct answer: Coolant mixture. | रेडिएटर का कूलेंट, सामान्यतः पानी-एंटीफ्रीज़ मिश्रण, इंजन की गर्मी बाहर निकालता है और जमने/जंग से बचाता है। सही उत्तर: Coolant mixture।"
    },
    {
      "q": "Which electrical device is used to increase or decrease alternating voltage? | प्रत्यावर्ती वोल्टेज को बढ़ाने या घटाने के लिए किस विद्युत उपकरण का उपयोग होता है?",
      "o": [
        "Rectifier / रेक्टिफायर",
        "Transformer / ट्रांसफॉर्मर",
        "Fuse / फ्यूज",
        "Generator / जनरेटर"
      ],
      "a": 1,
      "e": "A transformer changes the voltage level of alternating current by electromagnetic induction. / ट्रांसफॉर्मर विद्युतचुंबकीय प्रेरण द्वारा प्रत्यावर्ती धारा का वोल्टेज स्तर बदलता है।"
    },
    {
      "q": "The SI unit of electrical conductance is: | विद्युत चालकता (Conductance) की SI इकाई क्या है?",
      "o": [
        "Ohm / ओम",
        "Siemens / सीमेंस",
        "Farad / फैरड",
        "Henry / हेनरी"
      ],
      "a": 1,
      "e": "Electrical conductance is measured in siemens (S), the reciprocal of the ohm. / विद्युत चालकता की इकाई सीमेंस (S) है, जो ओम का व्युत्क्रम है।"
    },
    {
      "q": "Which law states that the induced current opposes the change in magnetic flux that produces it? | कौन-सा नियम बताता है कि प्रेरित धारा उस चुंबकीय फ्लक्स में परिवर्तन का विरोध करती है जिससे वह उत्पन्न होती है?",
      "o": [
        "Ohm's law / ओम का नियम",
        "Lenz's law / लेंज़ का नियम",
        "Joule's law / जूल का नियम",
        "Kirchhoff's current law / किरचॉफ का धारा नियम"
      ],
      "a": 1,
      "e": "Lenz's law states that the direction of induced current is such that its magnetic effect opposes the change in magnetic flux producing it. / लेंज़ के नियम के अनुसार प्रेरित धारा की दिशा ऐसी होती है कि उसका चुंबकीय प्रभाव उसे उत्पन्न करने वाले फ्लक्स परिवर्तन का विरोध करता है।"
    },
    {
      "q": "A 2 kW appliance runs for 3 hours. Energy consumed is: | 2 kW का उपकरण 3 घंटे चले तो ऊर्जा खपत?",
      "o": [
        "2 kWh",
        "5 kWh",
        "6 kWh",
        "8 kWh"
      ],
      "a": 2,
      "e": "Energy consumed = power × time = 2 kW×3 h = 6 kWh (6 units). / ऊर्जा खपत = शक्ति × समय = 2 kW×3 घंटे = 6 kWh (6 यूनिट)।"
    },
    {
      "q": "Which component stores electrical charge? | कौन-सा घटक विद्युत आवेश संग्रहित करता है?",
      "o": [
        "Resistor / प्रतिरोधक",
        "Capacitor / संधारित्र",
        "Fuse / फ्यूज",
        "Switch / स्विच"
      ],
      "a": 1,
      "e": "A capacitor stores electrical energy in an electric field between its conductive plates. / संधारित्र अपनी प्लेटों के बीच विद्युत क्षेत्र में ऊर्जा और आवेश संचित करता है।"
    },
    {
      "q": "The SI unit of inductance is: | प्रेरकत्व (Inductance) की SI इकाई क्या है?",
      "o": [
        "Weber / वेबर",
        "Henry / हेनरी",
        "Tesla / टेस्ला",
        "Siemens / सीमेंस"
      ],
      "a": 1,
      "e": "Inductance is measured in henries (H). / प्रेरकत्व की SI इकाई हेनरी (H) है।"
    },
    {
      "q": "The SI unit of magnetic flux density is: | चुंबकीय फ्लक्स घनत्व की SI इकाई क्या है?",
      "o": [
        "Weber / वेबर",
        "Tesla / टेस्ला",
        "Henry / हेनरी",
        "Farad / फैरड"
      ],
      "a": 1,
      "e": "Magnetic flux density is measured in teslas (T). / चुंबकीय फ्लक्स घनत्व की SI इकाई टेस्ला (T) है।"
    },
    {
      "q": "Why are transformer cores made of thin insulated laminations? | ट्रांसफॉर्मर का कोर पतली इन्सुलेटेड परतों से क्यों बनाया जाता है?",
      "o": [
        "To increase eddy-current loss / एडी करंट हानि बढ़ाने के लिए",
        "To reduce eddy-current loss / एडी करंट हानि घटाने के लिए",
        "To increase winding resistance / वाइंडिंग प्रतिरोध बढ़ाने के लिए",
        "To convert AC into DC / AC को DC में बदलने के लिए"
      ],
      "a": 1,
      "e": "Thin insulated laminations increase the resistance to circulating eddy currents and reduce eddy-current losses in the transformer core. / पतली इन्सुलेटेड परतें एडी करंट के प्रवाह का प्रतिरोध बढ़ाती हैं और ट्रांसफॉर्मर कोर में एडी करंट हानि घटाती हैं।"
    },
    {
      "q": "What does the abbreviation LED stand for? | LED का पूरा नाम क्या है?",
      "o": [
        "Light Emitting Diode / प्रकाश उत्सर्जक डायोड",
        "Low Energy Device / लो एनर्जी डिवाइस",
        "Light Electrical Display / लाइट इलेक्ट्रिकल डिस्प्ले",
        "Linear Emitting Device / लीनियर एमिटिंग डिवाइस"
      ],
      "a": 0,
      "e": "LED stands for Light Emitting Diode, a semiconductor device that emits light when forward biased. / LED का पूरा नाम Light Emitting Diode है; यह फॉरवर्ड बायस होने पर प्रकाश उत्सर्जित करता है।"
    },
    {
      "q": "An electric motor converts electrical energy into which form of energy? | विद्युत मोटर विद्युत ऊर्जा को किस ऊर्जा में बदलती है?",
      "o": [
        "Mechanical energy / यांत्रिक ऊर्जा",
        "Chemical energy / रासायनिक ऊर्जा",
        "Nuclear energy / नाभिकीय ऊर्जा",
        "Sound energy only / केवल ध्वनि ऊर्जा"
      ],
      "a": 0,
      "e": "An electric motor converts electrical energy into mechanical motion. / विद्युत मोटर विद्युत ऊर्जा को यांत्रिक गति में बदलती है।"
    },
    {
      "q": "A 60 W lamp is connected to a 120 V supply. What current does it draw? | 60 W का लैम्प 120 V सप्लाई से जुड़ा है। उसमें कितनी धारा बहेगी?",
      "o": [
        "0.25 A",
        "0.5 A",
        "1 A",
        "2 A"
      ],
      "a": 1,
      "e": "Using P = VI, current I = P ÷ V = 60 ÷ 120 = 0.5 A. / P = VI से धारा I = P ÷ V = 60 ÷ 120 = 0.5 एम्पियर।"
    },
    {
      "q": "Which electronic component allows current to flow mainly in one direction? | कौन-सा इलेक्ट्रॉनिक घटक मुख्यतः धारा को एक ही दिशा में बहने देता है?",
      "o": [
        "Resistor / प्रतिरोधक",
        "Diode / डायोड",
        "Capacitor / संधारित्र",
        "Inductor / प्रेरक"
      ],
      "a": 1,
      "e": "A semiconductor diode conducts mainly in the forward direction and blocks current in the reverse direction under normal operating conditions. / अर्धचालक डायोड सामान्य संचालन में मुख्यतः अग्र दिशा में धारा प्रवाहित करता है और विपरीत दिशा में रोकता है।"
    },
    {
      "q": "What is the function of a pantograph on an electric locomotive? | इलेक्ट्रिक लोकोमोटिव में पैंटोग्राफ का कार्य क्या है?",
      "o": [
        "Collect electric current from the overhead wire / ओवरहेड तार से विद्युत धारा लेना",
        "Convert electrical energy into mechanical energy / विद्युत ऊर्जा को यांत्रिक ऊर्जा में बदलना",
        "Cool the traction motor / ट्रैक्शन मोटर को ठंडा करना",
        "Apply the train brakes / ट्रेन के ब्रेक लगाना"
      ],
      "a": 0,
      "e": "A pantograph maintains sliding contact with the overhead contact wire and collects electrical power for the locomotive. / पैंटोग्राफ ओवरहेड संपर्क तार से फिसलता हुआ संपर्क बनाए रखता है और लोकोमोटिव के लिए विद्युत शक्ति प्राप्त करता है।"
    },
    {
      "q": "In an ideal parallel circuit, which quantity is the same across each branch? | आदर्श समानांतर परिपथ की प्रत्येक शाखा में कौन-सी राशि समान रहती है?",
      "o": [
        "Current",
        "Voltage",
        "Resistance",
        "Power"
      ],
      "a": 1,
      "e": "Each parallel branch is connected across the same two nodes, so the voltage across each branch is equal. / समानांतर शाखाएँ समान दो बिंदुओं के बीच जुड़ी होती हैं, इसलिए प्रत्येक शाखा पर वोल्टेज समान होता है।"
    },
    {
      "q": "Which protective device automatically disconnects a circuit during overload and can be reset? | कौन-सा सुरक्षा उपकरण ओवरलोड में परिपथ को स्वतः काट देता है और फिर रीसेट किया जा सकता है?",
      "o": [
        "MCB / मिनिएचर सर्किट ब्रेकर",
        "Capacitor / संधारित्र",
        "Voltmeter / वोल्टमीटर",
        "Indicator lamp / संकेतक लैम्प"
      ],
      "a": 0,
      "e": "A miniature circuit breaker (MCB) trips automatically during overload or short circuit and can be reset after the fault is cleared. / मिनिएचर सर्किट ब्रेकर (MCB) ओवरलोड या शॉर्ट सर्किट में स्वतः ट्रिप करता है और खराबी दूर होने पर रीसेट किया जा सकता है।"
    },
    {
      "q": "Direct current (DC) flows in which manner? | दिष्ट धारा (DC) किस प्रकार बहती है?",
      "o": [
        "Repeatedly reverses direction",
        "In one direction",
        "Only through air",
        "Only at zero voltage"
      ],
      "a": 1,
      "e": "Direct current has a unidirectional flow; its magnitude may vary, but its direction does not periodically reverse. / दिष्ट धारा एक ही दिशा में बहती है; इसका मान बदल सकता है, पर दिशा आवधिक रूप से उलटती नहीं है।"
    },
    {
      "q": "A conventional transformer normally operates with: | सामान्य ट्रांसफॉर्मर किस प्रकार की धारा पर काम करता है?",
      "o": [
        "Steady DC only",
        "Alternating current",
        "Static charge only",
        "No current"
      ],
      "a": 1,
      "e": "A transformer relies on changing magnetic flux, so it normally operates with alternating current (AC). / ट्रांसफॉर्मर बदलते चुंबकीय फ्लक्स पर काम करता है, इसलिए सामान्यतः AC पर चलता है।"
    },
    {
      "q": "In a first-class lever, where is the fulcrum located? | प्रथम श्रेणी के उत्तोलक में आधार (fulcrum) कहाँ होता है?",
      "o": [
        "At one end",
        "Between effort and load",
        "Beyond the load",
        "There is no fulcrum"
      ],
      "a": 1,
      "e": "In a first-class lever, the fulcrum lies between the effort and the load; scissors are a common example. / प्रथम श्रेणी के उत्तोलक में आधार, प्रयास और भार के बीच होता है; कैंची इसका उदाहरण है।"
    },
    {
      "q": "Friction generally acts in which direction relative to relative motion? | घर्षण सामान्यतः सापेक्ष गति की किस दिशा में कार्य करता है?",
      "o": [
        "Same direction",
        "Opposite direction",
        "Vertically upward always",
        "Vertically downward always"
      ],
      "a": 1,
      "e": "Friction opposes relative motion or the tendency of relative motion between contacting surfaces. / घर्षण संपर्क सतहों के बीच सापेक्ष गति या गति की प्रवृत्ति का विरोध करता है।"
    },
    {
      "q": "In a DC generator, which component helps produce a unidirectional output at the brushes? | DC जनरेटर में ब्रशों पर एकदिश आउटपुट पाने में कौन-सा घटक मदद करता है?",
      "o": [
        "Slip rings / स्लिप रिंग",
        "Commutator / कम्यूटेटर",
        "Field winding / फील्ड वाइंडिंग",
        "Bearing / बेयरिंग"
      ],
      "a": 1,
      "e": "A commutator reverses the armature coil connections every half turn, making the output at the brushes unidirectional. / कम्यूटेटर प्रत्येक आधे चक्कर पर आर्मेचर कॉइल के संपर्क बदलता है, जिससे ब्रशों पर एकदिश आउटपुट मिलता है।"
    }
  ],
  "railTechnicianQuestions": [
    {
      "q": "Which tool is commonly used to measure voltage? | वोल्टेज मापने के लिए कौन-सा उपकरण उपयोग होता है?",
      "o": [
        "Voltmeter",
        "Ammeter",
        "Hydrometer",
        "Speedometer"
      ],
      "a": 0,
      "e": "A voltmeter measures the potential difference (voltage) between two points in an electrical circuit. | वोल्टमीटर विद्युत परिपथ के दो बिंदुओं के बीच विभवांतर यानी वोल्टेज मापता है।"
    },
    {
      "q": "The SI unit of frequency is: | आवृत्ति की SI इकाई?",
      "o": [
        "Watt",
        "Hertz",
        "Ohm",
        "Tesla"
      ],
      "a": 1,
      "e": "The SI unit of frequency is the hertz (Hz), equal to one cycle per second. | आवृत्ति की SI इकाई हर्ट्ज़ (Hz) है, जो प्रति सेकंड एक चक्र के बराबर है।"
    },
    {
      "q": "What is the main function of a rectifier in a power supply? | पावर सप्लाई में रेक्टिफायर का मुख्य कार्य क्या है?",
      "o": [
        "Convert AC into DC / AC को DC में बदलना",
        "Convert DC into AC / DC को AC में बदलना",
        "Increase frequency / आवृत्ति बढ़ाना",
        "Store magnetic energy / चुंबकीय ऊर्जा संग्रहित करना"
      ],
      "a": 0,
      "e": "A rectifier converts alternating current (AC) into direct current (DC). / रेक्टिफायर प्रत्यावर्ती धारा (AC) को दिष्ट धारा (DC) में बदलता है।"
    },
    {
      "q": "What is 20% of 350? | 350 का 20% कितना है?",
      "o": [
        "60",
        "65",
        "70",
        "75"
      ],
      "a": 2,
      "e": "20% means 20/100. Therefore, 350 × 20/100 = 70. | 20% का अर्थ 20/100 है। इसलिए 350 × 20/100 = 70।"
    },
    {
      "q": "Which safety device protects a circuit from excess current? | अधिक धारा से सर्किट की रक्षा कौन करता है?",
      "o": [
        "Fuse",
        "Switchboard",
        "Lamp",
        "Plug pin"
      ],
      "a": 0,
      "e": "A fuse melts when current exceeds its rated limit, opening the circuit and helping protect wiring and equipment. | धारा निर्धारित सीमा से अधिक होने पर फ्यूज पिघलकर परिपथ को तोड़ देता है और तारों व उपकरणों की सुरक्षा में मदद करता है।"
    },
    {
      "q": "The chemical formula of water is: | पानी का रासायनिक सूत्र?",
      "o": [
        "CO2",
        "H2O",
        "O2",
        "NaCl"
      ],
      "a": 1,
      "e": "Water consists of two hydrogen atoms and one oxygen atom, so its chemical formula is H₂O. | पानी के एक अणु में हाइड्रोजन के दो और ऑक्सीजन का एक परमाणु होता है, इसलिए इसका रासायनिक सूत्र H₂O है।"
    },
    {
      "q": "Which simple machine is used in a pulley system? | पुली किस सरल मशीन का उदाहरण है?",
      "o": [
        "Lever",
        "Wheel and axle",
        "Pulley",
        "Inclined plane"
      ],
      "a": 2,
      "e": "A pulley is a simple machine consisting of a grooved wheel and a rope or cable. It helps change the direction of force and can make lifting easier. | पुली खाँचे वाले पहिए और रस्सी या केबल से बनी सरल मशीन है। यह बल की दिशा बदलने और भार उठाने में मदद करती है।"
    },
    {
      "q": "A 100 W bulb uses how much energy in 1 hour? | 100 W बल्ब 1 घंटे में कितनी ऊर्जा उपयोग करता है?",
      "o": [
        "0.01 kWh",
        "0.1 kWh",
        "1 kWh",
        "10 kWh"
      ],
      "a": 1,
      "e": "Energy = power × time = 100 W × 1 hour = 100 Wh = 0.1 kWh. | ऊर्जा = शक्ति × समय = 100 W × 1 घंटा = 100 Wh = 0.1 kWh।"
    },
    {
      "q": "Which instrument measures temperature? | तापमान मापने का यंत्र?",
      "o": [
        "Barometer",
        "Thermometer",
        "Ammeter",
        "Altimeter"
      ],
      "a": 1,
      "e": "A thermometer is designed to measure temperature. A barometer measures atmospheric pressure, not temperature. | थर्मामीटर तापमान मापने के लिए बनाया गया है। बैरोमीटर तापमान नहीं, बल्कि वायुमंडलीय दबाव मापता है।"
    },
    {
      "q": "What is the full form of AC in electricity? | बिजली में AC का पूरा नाम?",
      "o": [
        "Active Current",
        "Alternating Current",
        "Applied Charge",
        "Automatic Circuit"
      ],
      "a": 1,
      "e": "AC stands for Alternating Current. Its direction periodically reverses, unlike direct current (DC). | AC का पूरा नाम Alternating Current यानी प्रत्यावर्ती धारा है। इसकी दिशा समय-समय पर बदलती है, जबकि DC की दिशा स्थिर रहती है।"
    },
    {
      "q": "Which component stores electric charge? | कौन-सा घटक विद्युत आवेश संचित करता है?",
      "o": [
        "Resistor",
        "Capacitor",
        "Fuse",
        "Inductor"
      ],
      "a": 1,
      "e": "A capacitor stores electric charge and energy in an electric field. | कैपेसिटर विद्युत आवेश और ऊर्जा को विद्युत क्षेत्र में संचित करता है।"
    },
    {
      "q": "A fuse is connected in which wire of a single-phase circuit? | सिंगल-फेज सर्किट में फ्यूज किस तार में जोड़ा जाता है?",
      "o": [
        "Neutral",
        "Earth",
        "Live",
        "Either wire"
      ],
      "a": 2,
      "e": "A fuse is placed in the live wire so that it disconnects the supply when it blows. | फ्यूज को लाइव तार में लगाया जाता है, ताकि फ्यूज पिघलने पर बिजली की आपूर्ति कट जाए।"
    },
    {
      "q": "The unit of electrical power is: | विद्युत शक्ति की इकाई क्या है?",
      "o": [
        "Ampere",
        "Volt",
        "Watt",
        "Ohm"
      ],
      "a": 2,
      "e": "Electrical power is measured in watts (W). | विद्युत शक्ति को वाट (W) में मापा जाता है।"
    },
    {
      "q": "Which instrument measures current? | धारा मापने के लिए कौन-सा यंत्र उपयोग होता है?",
      "o": [
        "Voltmeter",
        "Ammeter",
        "Wattmeter",
        "Ohmmeter"
      ],
      "a": 1,
      "e": "An ammeter measures electric current and is connected in series. | एमीटर विद्युत धारा मापता है और इसे परिपथ में श्रेणीक्रम (Series) में जोड़ा जाता है।"
    },
    {
      "q": "A diode mainly allows current to flow: | डायोड मुख्यतः धारा को किस दिशा में प्रवाहित होने देता है?",
      "o": [
        "In both directions equally",
        "In one direction",
        "Only through air",
        "Not at all"
      ],
      "a": 1,
      "e": "A diode conducts primarily in one direction. / डायोड मुख्यतः एक दिशा में धारा प्रवाहित करता है।"
    },
    {
      "q": "An appliance operates at 230 V and draws 2 A. What is its electrical power? | एक उपकरण 230 वोल्ट पर 2 एम्पियर धारा लेता है। उसकी विद्युत शक्ति कितनी है?",
      "o": [
        "115 W",
        "230 W",
        "460 W",
        "920 W"
      ],
      "a": 2,
      "e": "Electrical power P = V × I = 230 × 2 = 460 W. / विद्युत शक्ति P = V × I = 230 × 2 = 460 वाट।"
    },
    {
      "q": "Which instrument measures insulation resistance? | इन्सुलेशन प्रतिरोध मापने का उपकरण?",
      "o": [
        "Megger",
        "Ammeter",
        "Tachometer",
        "Lux meter"
      ],
      "a": 0,
      "e": "A megger measures high insulation resistance. / मेगर उच्च इन्सुलेशन प्रतिरोध मापता है।"
    },
    {
      "q": "What is the main function of a rectifier in an electrical power supply? | विद्युत पावर सप्लाई में रेक्टिफायर का मुख्य कार्य क्या है?",
      "o": [
        "Convert AC into DC / AC को DC में बदलना",
        "Convert DC into AC / DC को AC में बदलना",
        "Increase frequency / आवृत्ति बढ़ाना",
        "Store electrical charge / विद्युत आवेश संग्रहित करना"
      ],
      "a": 0,
      "e": "A rectifier converts alternating current (AC) into direct current (DC), usually using diodes. / रेक्टिफायर डायोड की सहायता से प्रत्यावर्ती धारा (AC) को दिष्ट धारा (DC) में बदलता है।"
    },
    {
      "q": "What is the main purpose of earthing in an electrical installation? | विद्युत इंस्टॉलेशन में अर्थिंग का मुख्य उद्देश्य क्या है?",
      "o": [
        "Provide a safe path for fault current to earth / फॉल्ट करंट को धरती तक सुरक्षित मार्ग देना",
        "Increase normal supply voltage / सामान्य सप्लाई वोल्टेज बढ़ाना",
        "Store electrical energy / विद्युत ऊर्जा संग्रहित करना",
        "Measure current / धारा मापना"
      ],
      "a": 0,
      "e": "Protective earthing provides a reliable low-impedance path for earth-fault current so protective devices can disconnect the supply and reduce electric-shock risk. / सुरक्षा अर्थिंग अर्थ-फॉल्ट धारा के लिए विश्वसनीय कम-प्रतिबाधा मार्ग देती है, जिससे सुरक्षा उपकरण सप्लाई काट सकें और बिजली के झटके का जोखिम घटे।"
    },
    {
      "q": "Which logic gate gives output 1 only when all inputs are 1? | कौन-सा लॉजिक गेट तभी आउटपुट 1 देता है जब सभी इनपुट 1 हों?",
      "o": [
        "OR",
        "NOT",
        "AND",
        "NOR"
      ],
      "a": 2,
      "e": "An AND gate produces output 1 only when every input is 1; if any input is 0, the output is 0. | AND गेट तभी आउटपुट 1 देता है जब सभी इनपुट 1 हों। किसी भी इनपुट के 0 होने पर आउटपुट 0 होता है।"
    },
    {
      "q": "Which instrument measures electrical resistance? | विद्युत प्रतिरोध मापने के लिए कौन-सा यंत्र उपयोग होता है?",
      "o": [
        "Ammeter / एमीटर",
        "Voltmeter / वोल्टमीटर",
        "Ohmmeter / ओममीटर",
        "Wattmeter / वाटमीटर"
      ],
      "a": 2,
      "e": "An ohmmeter is used to measure electrical resistance. / विद्युत प्रतिरोध मापने के लिए ओममीटर का उपयोग किया जाता है।"
    },
    {
      "q": "What is the SI unit of electric potential difference? | विद्युत विभवांतर की SI इकाई क्या है?",
      "o": [
        "Volt / वोल्ट",
        "Ampere / एम्पियर",
        "Ohm / ओम",
        "Watt / वाट"
      ],
      "a": 0,
      "e": "The SI unit of electric potential difference is the volt (V). / विद्युत विभवांतर की SI इकाई वोल्ट (V) है।"
    },
    {
      "q": "Which device converts direct current (DC) into alternating current (AC)? | कौन-सा उपकरण दिष्ट धारा (DC) को प्रत्यावर्ती धारा (AC) में बदलता है?",
      "o": [
        "Rectifier / रेक्टिफायर",
        "Inverter / इन्वर्टर",
        "Transformer / ट्रांसफॉर्मर",
        "Fuse / फ्यूज़"
      ],
      "a": 1,
      "e": "An inverter converts DC electrical power into AC power. A rectifier performs the opposite conversion, from AC to DC. / इन्वर्टर DC विद्युत शक्ति को AC में बदलता है। रेक्टिफायर इसका उलटा, AC से DC रूपांतरण करता है।"
    },
    {
      "q": "A resistor is used to: | रेसिस्टर का उपयोग किसलिए होता है?",
      "o": [
        "Store energy",
        "Limit current",
        "Generate light",
        "Measure temperature"
      ],
      "a": 1,
      "e": "A resistor provides resistance to limit or control current in a circuit; for an ohmic resistor, V=IR. Correct answer: Limit current. | रेसिस्टर परिपथ में प्रतिरोध देकर धारा सीमित या नियंत्रित करता है। ओमिक रेसिस्टर के लिए V=IR होता है। सही उत्तर: Limit current।"
    },
    {
      "q": "Under harmonized wiring identification, which colour combination identifies the protective earth conductor? | मानकीकृत वायरिंग पहचान में protective earth conductor किस रंग संयोजन से पहचाना जाता है?",
      "o": [
        "Green-and-yellow / हरा-पीला",
        "Blue / नीला",
        "Black / काला",
        "Red / लाल"
      ],
      "a": 0,
      "e": "The protective earth conductor is identified by green-and-yellow insulation under harmonized wiring identification. Follow the applicable Indian installation standard. / मानकीकृत वायरिंग पहचान में protective earth conductor हरे-पीले इंसुलेशन से पहचाना जाता है। लागू भारतीय इंस्टॉलेशन मानक का पालन करें।"
    },
    {
      "q": "Which tool is used to measure diameter accurately? | व्यास को सटीक मापने के लिए कौन-सा औज़ार है?",
      "o": [
        "Vernier caliper",
        "Hammer",
        "Chisel",
        "Pliers"
      ],
      "a": 0,
      "e": "A vernier caliper measures external and internal dimensions and depth; combining its main and vernier scales gives finer precision than a ruler. Correct answer: Vernier caliper. | वर्नियर कैलिपर बाहरी/आंतरिक माप और गहराई मापता है। मुख्य और वर्नियर स्केल मिलाकर पैमाने से अधिक सटीक माप मिलता है। सही उत्तर: Vernier caliper।"
    },
    {
      "q": "What is the function of a transformer? | ट्रांसफॉर्मर का कार्य क्या है?",
      "o": [
        "Change AC voltage level",
        "Convert AC to DC",
        "Store current",
        "Produce fuel"
      ],
      "a": 0,
      "e": "A transformer transfers AC energy by electromagnetic induction and changes voltage according to its coil turns ratio; it does not itself convert AC to DC. Correct answer: Change AC voltage level. | ट्रांसफॉर्मर विद्युतचुंबकीय प्रेरण से AC ऊर्जा स्थानांतरित करता है और कॉइल के turns ratio से वोल्टेज बदलता है। यह AC को DC में नहीं बदलता। सही उत्तर: Change AC voltage level।"
    },
    {
      "q": "Which three terminals are found in a bipolar junction transistor (BJT)? | बाइपोलर जंक्शन ट्रांजिस्टर (BJT) में कौन-से तीन टर्मिनल होते हैं?",
      "o": [
        "Anode, cathode, gate / एनोड, कैथोड, गेट",
        "Emitter, base, collector / एमिटर, बेस, कलेक्टर",
        "Source, gate, drain / सोर्स, गेट, ड्रेन",
        "Live, neutral, earth / लाइव, न्यूट्रल, अर्थ"
      ],
      "a": 1,
      "e": "A BJT uses emitter, base and collector terminals. / BJT में एमिटर, बेस और कलेक्टर टर्मिनल होते हैं।"
    },
    {
      "q": "What is the SI unit of magnetic flux? | चुंबकीय फ्लक्स की SI इकाई क्या है?",
      "o": [
        "Tesla / टेस्ला",
        "Weber / वेबर",
        "Henry / हेनरी",
        "Farad / फैरड"
      ],
      "a": 1,
      "e": "The SI unit of magnetic flux is the weber (Wb). / चुंबकीय फ्लक्स की SI इकाई वेबर (Wb) है।"
    },
    {
      "q": "Which safety equipment protects eyes during grinding? | ग्राइंडिंग के दौरान आँखों की रक्षा कौन करता है?",
      "o": [
        "Ear plugs",
        "Safety goggles",
        "Cotton gloves",
        "Apron only"
      ],
      "a": 1,
      "e": "Safety goggles protect the eyes from sparks, abrasive fragments and flying particles during grinding. Correct answer: Safety goggles. | सेफ्टी गॉगल्स ग्राइंडिंग के दौरान चिंगारी, घर्षण कण और उड़ते टुकड़ों से आँखों की रक्षा करते हैं। सही उत्तर: Safety goggles।"
    },
    {
      "q": "Which instrument measures electrical power in a circuit? | विद्युत परिपथ में विद्युत शक्ति मापने के लिए कौन-सा यंत्र उपयोग होता है?",
      "o": [
        "Ammeter / एमीटर",
        "Voltmeter / वोल्टमीटर",
        "Wattmeter / वाटमीटर",
        "Ohmmeter / ओममीटर"
      ],
      "a": 2,
      "e": "A wattmeter measures electrical power in a circuit, usually in watts. / वाटमीटर विद्युत परिपथ में शक्ति को सामान्यतः वाट में मापता है।"
    },
    {
      "q": "In a single-phase AC circuit, what is the normal function of the neutral conductor? | सिंगल-फेज AC परिपथ में न्यूट्रल चालक का सामान्य कार्य क्या है?",
      "o": [
        "Carry the return current to complete the circuit / परिपथ पूरा करने के लिए वापसी धारा ले जाना",
        "Provide protective earth only / केवल सुरक्षा अर्थ देना",
        "Increase supply voltage / सप्लाई वोल्टेज बढ़ाना",
        "Measure power / शक्ति मापना"
      ],
      "a": 0,
      "e": "The neutral conductor provides the return path for current to the source and completes the circuit under normal operation. / न्यूट्रल चालक सामान्य संचालन में धारा को स्रोत तक वापस ले जाने का मार्ग देता है और परिपथ पूरा करता है।"
    },
    {
      "q": "What is the main function of an electromagnetic relay? | विद्युतचुंबकीय रिले का मुख्य कार्य क्या है?",
      "o": [
        "Act as an electrically operated switch / विद्युत से संचालित स्विच की तरह कार्य करना",
        "Store charge in an electric field / विद्युत क्षेत्र में आवेश संग्रहित करना",
        "Convert AC to DC / AC को DC में बदलना",
        "Measure insulation resistance / इन्सुलेशन प्रतिरोध मापना"
      ],
      "a": 0,
      "e": "An electromagnetic relay uses a coil and magnetic force to open or close contacts, allowing a low-power control signal to switch another circuit. / विद्युतचुंबकीय रिले कॉइल और चुंबकीय बल से संपर्कों को खोलता या बंद करता है, जिससे कम शक्ति वाला नियंत्रण संकेत दूसरे परिपथ को स्विच कर सकता है।"
    },
    {
      "q": "What does LED stand for? | LED का पूरा नाम क्या है?",
      "o": [
        "Light Emitting Diode / प्रकाश उत्सर्जक डायोड",
        "Low Energy Device / लो एनर्जी डिवाइस",
        "Light Electrical Display / लाइट इलेक्ट्रिकल डिस्प्ले",
        "Linear Emission Detector / लीनियर एमिशन डिटेक्टर"
      ],
      "a": 0,
      "e": "LED stands for Light Emitting Diode, a semiconductor device that emits light when current flows through it in the forward direction. / LED का पूरा नाम Light Emitting Diode है। यह अर्धचालक उपकरण अग्र दिशा में धारा प्रवाहित होने पर प्रकाश उत्सर्जित करता है।"
    },
    {
      "q": "Which safety device trips when leakage current is detected? | लीकेज करंट मिलने पर कौन-सा सुरक्षा उपकरण ट्रिप करता है?",
      "o": [
        "RCCB / आरसीसीबी",
        "Resistor / प्रतिरोधक",
        "Capacitor / संधारित्र",
        "Inductor / प्रेरक"
      ],
      "a": 0,
      "e": "An RCCB detects an imbalance between outgoing and returning current and trips to reduce electric-shock risk. / RCCB आने-जाने वाली धारा में अंतर पहचानकर ट्रिप होता है और बिजली के झटके का जोखिम घटाता है।"
    },
    {
      "q": "Which instrument is used to detect and measure small electric currents? | छोटी विद्युत धाराओं का पता लगाने और उन्हें मापने के लिए किस यंत्र का उपयोग होता है?",
      "o": [
        "Voltmeter / वोल्टमीटर",
        "Galvanometer / गैल्वेनोमीटर",
        "Wattmeter / वाटमीटर",
        "Energy meter / ऊर्जा मीटर"
      ],
      "a": 1,
      "e": "A galvanometer is a sensitive instrument used to detect and measure small electric currents. / गैल्वेनोमीटर एक संवेदनशील यंत्र है, जिसका उपयोग छोटी विद्युत धाराओं का पता लगाने और मापने में होता है।"
    },
    {
      "q": "Which tool accurately measures the diameter of a thin wire? | पतले तार का व्यास सटीक रूप से मापने का उपकरण कौन-सा है?",
      "o": [
        "Hacksaw",
        "Micrometer screw gauge",
        "Spanner",
        "Try square"
      ],
      "a": 1,
      "e": "A micrometer screw gauge measures very small dimensions precisely. / माइक्रोमीटर स्क्रू गेज बहुत छोटे माप सटीकता से मापता है।"
    },
    {
      "q": "Which component stores energy mainly in a magnetic field? | कौन-सा घटक मुख्यतः चुंबकीय क्षेत्र में ऊर्जा संग्रहित करता है?",
      "o": [
        "Inductor / प्रेरक",
        "Capacitor / संधारित्र",
        "Fuse / फ्यूज",
        "Resistor / प्रतिरोधक"
      ],
      "a": 0,
      "e": "An inductor stores energy in its magnetic field when current flows through its coil. / कॉइल में धारा प्रवाहित होने पर इंडक्टर अपने चुंबकीय क्षेत्र में ऊर्जा संग्रहित करता है।"
    },
    {
      "q": "Which part of an electric motor is the rotating component attached to the shaft? | विद्युत मोटर में शाफ्ट से जुड़ा घूमने वाला भाग कौन-सा है?",
      "o": [
        "Rotor / रोटर",
        "Stator / स्टेटर",
        "Frame / फ्रेम",
        "Terminal box / टर्मिनल बॉक्स"
      ],
      "a": 0,
      "e": "The rotor is the rotating part of an electric motor and is fixed to the shaft; the stator is stationary. / रोटर विद्युत मोटर का घूमने वाला भाग है और शाफ्ट से जुड़ा होता है; स्टेटर स्थिर रहता है।"
    },
    {
      "q": "Which gate produces output 0 only when both inputs are 1? | कौन-सा गेट दोनों इनपुट 1 होने पर ही आउटपुट 0 देता है?",
      "o": [
        "AND",
        "OR",
        "NAND",
        "XOR"
      ],
      "a": 2,
      "e": "A NAND gate is the inverse of AND, so 1,1 gives output 0. / NAND गेट AND का उल्टा है; 1,1 पर आउटपुट 0 होता है।"
    },
    {
      "q": "The SI unit of electric charge is: | विद्युत आवेश की SI इकाई क्या है?",
      "o": [
        "Ampere / एम्पियर",
        "Coulomb / कूलॉम",
        "Volt / वोल्ट",
        "Ohm / ओम"
      ],
      "a": 1,
      "e": "Electric charge is measured in coulombs (C). / विद्युत आवेश की SI इकाई कूलॉम (C) है।"
    },
    {
      "q": "What is the SI unit of electrical resistance? | विद्युत प्रतिरोध की SI इकाई क्या है?",
      "o": [
        "Ampere",
        "Volt",
        "Ohm",
        "Watt"
      ],
      "a": 2,
      "e": "Electrical resistance is measured in ohms (Ω). / विद्युत प्रतिरोध ओम (Ω) में मापा जाता है।"
    },
    {
      "q": "What is the SI unit of capacitance? | विद्युत धारिता की SI इकाई क्या है?",
      "o": [
        "Ohm / ओम",
        "Farad / फैरड",
        "Henry / हेनरी",
        "Tesla / टेस्ला"
      ],
      "a": 1,
      "e": "The SI unit of capacitance is the farad (F). One farad equals one coulomb per volt. / विद्युत धारिता की SI इकाई फैरड (F) है। एक फैरड = एक कूलॉम प्रति वोल्ट।"
    },
    {
      "q": "How many terminals does a typical bipolar junction transistor (BJT) have? | सामान्य बाइपोलर जंक्शन ट्रांजिस्टर (BJT) में कितने टर्मिनल होते हैं?",
      "o": [
        "Two / दो",
        "Three / तीन",
        "Four / चार",
        "Five / पाँच"
      ],
      "a": 1,
      "e": "A BJT has three terminals: emitter, base and collector. / BJT में तीन टर्मिनल होते हैं: एमिटर, बेस और कलेक्टर।"
    },
    {
      "q": "Why are transformer cores laminated? | ट्रांसफॉर्मर के कोर को परतदार क्यों बनाया जाता है?",
      "o": [
        "To reduce eddy-current losses / एडी करंट हानि घटाने के लिए",
        "To increase copper loss / कॉपर हानि बढ़ाने के लिए",
        "To increase frequency / आवृत्ति बढ़ाने के लिए",
        "To store electrical charge / विद्युत आवेश संग्रहित करने के लिए"
      ],
      "a": 0,
      "e": "Laminating the core into thin insulated sheets reduces circulating eddy currents and the heat they produce. / कोर को पतली इन्सुलेटेड शीटों में बाँटने से एडी करंट और उनसे उत्पन्न ऊष्मा कम होती है।"
    },
    {
      "q": "What is the function of a diode in a basic electronic circuit? | एक साधारण इलेक्ट्रॉनिक परिपथ में डायोड का कार्य क्या है?",
      "o": [
        "Allow current to flow mainly in one direction / धारा को मुख्यतः एक दिशा में प्रवाहित होने देना",
        "Store energy in a magnetic field / चुंबकीय क्षेत्र में ऊर्जा संग्रहित करना",
        "Measure voltage / वोल्टेज मापना",
        "Increase resistance continuously / प्रतिरोध को लगातार बढ़ाना"
      ],
      "a": 0,
      "e": "A semiconductor diode allows current to flow readily in one direction and strongly opposes current in the reverse direction. / अर्धचालक डायोड धारा को एक दिशा में आसानी से प्रवाहित होने देता है और विपरीत दिशा में उसका कड़ा विरोध करता है।"
    },
    {
      "q": "Which instrument measures electrical energy consumed in a household? | घर में उपयोग हुई विद्युत ऊर्जा मापने वाला यंत्र कौन-सा है?",
      "o": [
        "Ammeter / एमीटर",
        "Voltmeter / वोल्टमीटर",
        "Energy meter / ऊर्जा मीटर",
        "Ohmmeter / ओममीटर"
      ],
      "a": 2,
      "e": "An energy meter measures electrical energy consumed, commonly recorded in kilowatt-hours (kWh). / ऊर्जा मीटर उपयोग की गई विद्युत ऊर्जा को मापता है, जिसे सामान्यतः किलोवाट-घंटे (kWh) में दर्ज किया जाता है।"
    },
    {
      "q": "How is total resistance calculated for resistors connected in series? | श्रेणी क्रम में जुड़े प्रतिरोधों का कुल प्रतिरोध कैसे निकाला जाता है?",
      "o": [
        "Multiply all resistances",
        "Add all resistances",
        "Take the smallest resistance only",
        "Divide the largest by the smallest"
      ],
      "a": 1,
      "e": "For series resistors, equivalent resistance is the sum: Rtotal = R1 + R2 + ... / श्रेणी क्रम में कुल प्रतिरोध सभी प्रतिरोधों का योग होता है।"
    },
    {
      "q": "What is the main purpose of insulation around an electrical conductor? | विद्युत चालक के चारों ओर इंसुलेशन का मुख्य उद्देश्य क्या है?",
      "o": [
        "Prevent accidental contact with live parts and reduce leakage risk / जीवित भागों से आकस्मिक संपर्क और लीकेज का जोखिम रोकना",
        "Increase the conductor's current rating without limit / चालक की धारा क्षमता असीमित बढ़ाना",
        "Store electrical energy / विद्युत ऊर्जा संग्रहित करना",
        "Measure resistance / प्रतिरोध मापना"
      ],
      "a": 0,
      "e": "Insulation separates the conductor from people and other conductive parts, helping prevent electric shock, short circuits and unintended current paths. / इंसुलेशन चालक को लोगों और अन्य चालक भागों से अलग रखता है, जिससे बिजली के झटके, शॉर्ट सर्किट और अनचाहे धारा मार्ग का जोखिम घटता है।"
    },
    {
      "q": "Which instrument can measure voltage, current and resistance? | कौन-सा उपकरण वोल्टेज, धारा और प्रतिरोध माप सकता है?",
      "o": [
        "Thermometer",
        "Multimeter",
        "Barometer",
        "Speedometer"
      ],
      "a": 1,
      "e": "A multimeter, with the correct range and connection, measures electrical quantities such as voltage, current and resistance. / सही range और connection के साथ मल्टीमीटर वोल्टेज, धारा और प्रतिरोध माप सकता है।"
    }
  ],
  "ibpsPoQuestions": [
    {
      "q": "A sum of ₹8,000 earns simple interest at 5% per annum for 2 years. Find the interest. | ₹8,000 पर 5% वार्षिक दर से 2 वर्ष का साधारण ब्याज कितना होगा?",
      "o": [
        "₹600",
        "₹800",
        "₹900",
        "₹1,000"
      ],
      "a": 1,
      "e": "Simple Interest = (Principal × Rate × Time) ÷ 100 = (8,000 × 5 × 2) ÷ 100 = ₹800. | साधारण ब्याज = (मूलधन × दर × समय) ÷ 100 = (8,000 × 5 × 2) ÷ 100 = ₹800।"
    },
    {
      "q": "Choose the next number: 3, 8, 18, 38, __ | अगली संख्या चुनें।",
      "o": [
        "68",
        "72",
        "78",
        "80"
      ],
      "a": 2,
      "e": "Each term is twice the previous term plus 2: 3×2+2=8, 8×2+2=18, 18×2+2=38. Therefore, 38×2+2=78. | हर अगली संख्या पिछली संख्या का दोगुना करके 2 जोड़ने से मिलती है: 3×2+2=8, 8×2+2=18, 18×2+2=38। इसलिए 38×2+2=78।"
    },
    {
      "q": "If A is 20% more than B and B=150, find A. | यदि A, B से 20% अधिक है और B=150 है, तो A?",
      "o": [
        "170",
        "175",
        "180",
        "190"
      ],
      "a": 2,
      "e": "A is 20% more than 150, so A = 150 + (20/100 × 150) = 150 + 30 = 180. | A, 150 से 20% अधिक है। इसलिए A = 150 + (20/100 × 150) = 150 + 30 = 180।"
    },
    {
      "q": "Which institution regulates monetary policy in India? | भारत में मौद्रिक नीति कौन नियंत्रित करता है?",
      "o": [
        "SEBI",
        "RBI",
        "NABARD",
        "IRDAI"
      ],
      "a": 1,
      "e": "Hindi: भारतीय रिज़र्व बैंक (RBI) भारत की मौद्रिक नीति बनाता और लागू करता है। यह महँगाई और मुद्रा-प्रवाह को नियंत्रित करने के लिए नीतिगत दरों का उपयोग करता है। English: The Reserve Bank of India (RBI) formulates and implements monetary policy. It uses policy rates and other tools to manage inflation and liquidity."
    },
    {
      "q": "A can finish work in 12 days and B in 18 days. Together they finish in: | A काम 12 दिन और B 18 दिन में करता है। साथ में कितना समय लगेगा?",
      "o": [
        "6 days",
        "7.2 days",
        "8 days",
        "9 days"
      ],
      "a": 1,
      "e": "Hindi: A की एक दिन की कार्यक्षमता 1/12 और B की 1/18 है। साथ में कार्यक्षमता = 1/12 + 1/18 = 5/36। समय = 36/5 = 7.2 दिन। English: A's daily work is 1/12 and B's is 1/18. Combined rate = 1/12 + 1/18 = 5/36, so time = 36/5 = 7.2 days."
    },
    {
      "q": "Choose the correctly spelled word. | सही वर्तनी वाला शब्द चुनें।",
      "o": [
        "Exageration",
        "Exaggeration",
        "Exaggeretion",
        "Exagerration"
      ],
      "a": 1,
      "e": "The correct spelling is “Exaggeration”, with double g and the ending “-ation”. / सही वर्तनी “Exaggeration” है, जिसमें g दो बार आता है और अंत में “-ation” होता है।"
    },
    {
      "q": "The repo rate is the rate at which: | रेपो दर वह दर है जिस पर:",
      "o": [
        "Banks lend to customers",
        "RBI lends to banks",
        "Banks lend to RBI",
        "Government lends to RBI"
      ],
      "a": 1,
      "e": "Hindi: रेपो दर वह ब्याज दर है जिस पर RBI पात्र प्रतिभूतियों के बदले वाणिज्यिक बैंकों को अल्पकालिक धन उधार देता है। English: The repo rate is the interest rate at which the RBI lends short-term funds to commercial banks against eligible securities."
    },
    {
      "q": "A person walks 5 km north, 3 km east and 5 km south. How far is the person from the start? | व्यक्ति 5 किमी उत्तर, 3 किमी पूर्व और 5 किमी दक्षिण चलता है। शुरुआती स्थान से दूरी?",
      "o": [
        "2 km",
        "3 km",
        "5 km",
        "8 km"
      ],
      "a": 1,
      "e": "Hindi: 5 किमी उत्तर और फिर 5 किमी दक्षिण चलने से उत्तर-दक्षिण की दूरी शून्य हो जाती है। केवल 3 किमी पूर्व की दूरी बचती है। English: The 5 km northward and 5 km southward movements cancel each other. The person remains 3 km east of the starting point."
    },
    {
      "q": "Find the average of 18, 22, 26 and 34. | 18, 22, 26 और 34 का औसत?",
      "o": [
        "24",
        "25",
        "26",
        "27"
      ],
      "a": 1,
      "e": "Hindi: औसत = (18 + 22 + 26 + 34) ÷ 4 = 100 ÷ 4 = 25। English: Average = (18 + 22 + 26 + 34) ÷ 4 = 100 ÷ 4 = 25."
    },
    {
      "q": "Which document is commonly used for KYC identity verification in India? | भारत में KYC पहचान सत्यापन के लिए कौन-सा दस्तावेज सामान्यतः उपयोग होता है?",
      "o": [
        "Aadhaar",
        "Library card",
        "Shopping bill",
        "Bus ticket"
      ],
      "a": 0,
      "e": "Hindi: आधार (Aadhaar) भारत में KYC के लिए व्यापक रूप से उपयोग किया जाने वाला पहचान दस्तावेज है, जहाँ संबंधित नियमों के अनुसार इसकी अनुमति हो। English: Aadhaar is a commonly used identity document for KYC in India, subject to applicable rules and accepted verification methods."
    },
    {
      "q": "A train 150 m long crosses a 250 m platform in 20 seconds. Speed? | 150 मीटर ट्रेन 250 मीटर प्लेटफॉर्म को 20 सेकंड में पार करती है। गति?",
      "o": [
        "54 km/h",
        "60 km/h",
        "72 km/h",
        "80 km/h"
      ],
      "a": 2,
      "e": "Hindi: कुल दूरी = ट्रेन की लंबाई + प्लेटफॉर्म की लंबाई = 150 + 250 = 400 मीटर। गति = 400/20 = 20 मीटर/सेकंड = 20 × 3.6 = 72 किमी/घंटा। English: Total distance = 150 + 250 = 400 m. Speed = 400/20 = 20 m/s; converting to km/h gives 20 × 3.6 = 72 km/h."
    },
    {
      "q": "The average of five numbers is 24. Four total 86. Find the fifth. | पाँच संख्याओं का औसत 24 है। चार का योग 86 है। पाँचवीं संख्या?",
      "o": [
        "30",
        "32",
        "34",
        "36"
      ],
      "a": 2,
      "e": "Average = total ÷ number. Total of five numbers = 24 × 5 = 120. The fifth number = 120 − 86 = 34. / औसत = कुल योग ÷ संख्याएँ। पाँच संख्याओं का कुल योग = 24 × 5 = 120। पाँचवीं संख्या = 120 − 86 = 34।"
    },
    {
      "q": "All managers are graduates. Which conclusion follows? | सभी मैनेजर स्नातक हैं। कौन-सा निष्कर्ष सही है?",
      "o": [
        "All clerks are managers",
        "All managers are graduates",
        "No manager is a graduate",
        "All graduates are managers"
      ],
      "a": 1,
      "e": "The statement directly says that every manager is a graduate. Therefore, “All managers are graduates” is the conclusion that must follow; the reverse is not guaranteed. / कथन में सीधे कहा गया है कि सभी मैनेजर स्नातक हैं। इसलिए “सभी मैनेजर स्नातक हैं” ही निश्चित निष्कर्ष है; इसका उल्टा सही होना जरूरी नहीं।"
    },
    {
      "q": "The committee ____ its report yesterday. | समिति ने कल अपनी रिपोर्ट ____।",
      "o": [
        "submit",
        "submitted",
        "submitting",
        "submits"
      ],
      "a": 1,
      "e": "“Yesterday” indicates a completed action in the past, so the simple past form “submitted” is correct. / “Yesterday” बीते हुए समय को दर्शाता है, इसलिए क्रिया का Simple Past रूप “submitted” सही है।"
    },
    {
      "q": "A and B finish work in 10 and 15 days. Together? | A और B काम 10 और 15 दिन में करते हैं। साथ में समय?",
      "o": [
        "5 days",
        "6 days",
        "8 days",
        "9 days"
      ],
      "a": 1,
      "e": "A’s one-day work = 1/10 and B’s one-day work = 1/15. Together: 1/10 + 1/15 = 1/6, so they finish the work in 6 days. / A का एक दिन का काम = 1/10 और B का = 1/15। साथ में काम = 1/10 + 1/15 = 1/6, इसलिए पूरा काम 6 दिन में होगा।"
    },
    {
      "q": "What is the full form of NEFT? | NEFT का पूरा नाम?",
      "o": [
        "National Electronic Funds Transfer",
        "National Exchange Finance Transaction",
        "New Electronic Fund Technology",
        "National Easy Funds Transaction"
      ],
      "a": 0,
      "e": "NEFT stands for National Electronic Funds Transfer. It is an electronic system used to transfer money between bank accounts in India. / NEFT का पूरा नाम National Electronic Funds Transfer है। यह भारत में बैंक खातों के बीच इलेक्ट्रॉनिक रूप से धन भेजने की प्रणाली है।"
    },
    {
      "q": "A sum of ₹800 is divided in the ratio 3:5. What is the larger share? | ₹800 को 3:5 के अनुपात में बाँटा जाता है। बड़ा हिस्सा कितना होगा?",
      "o": [
        "₹300",
        "₹400",
        "₹500",
        "₹600"
      ],
      "a": 2,
      "e": "Total parts = 3 + 5 = 8. One part = ₹800 ÷ 8 = ₹100; larger share = 5 × ₹100 = ₹500. / कुल भाग 8 हैं। एक भाग ₹100 है; बड़ा हिस्सा 5 × ₹100 = ₹500 होगा।"
    },
    {
      "q": "Income is ₹50,000 and 30% is saved. Expenditure? | आय ₹50,000 है और 30% बचत है। खर्च?",
      "o": [
        "₹15,000",
        "₹20,000",
        "₹30,000",
        "₹35,000"
      ],
      "a": 3,
      "e": "Savings are 30%, so expenditure is 100% − 30% = 70% of income. 70% of ₹50,000 = ₹35,000. / बचत 30% है, इसलिए खर्च = 100% − 30% = आय का 70%। ₹50,000 का 70% = ₹35,000।"
    },
    {
      "q": "Synonym of 'Mitigate'. | 'Mitigate' का समानार्थी?",
      "o": [
        "Worsen",
        "Reduce",
        "Ignore",
        "Delay"
      ],
      "a": 1,
      "e": "“Mitigate” means to make something less severe, harmful, or intense. “Reduce” is the closest synonym among the options. / “Mitigate” का अर्थ किसी चीज़ की गंभीरता, नुकसान या तीव्रता कम करना है। दिए गए विकल्पों में “Reduce” इसका सबसे निकट समानार्थी है।"
    },
    {
      "q": "Which payment system settles transactions individually in real time? | कौन-सी भुगतान प्रणाली लेन-देन का निपटान वास्तविक समय में अलग-अलग करती है?",
      "o": [
        "RTGS",
        "Passbook",
        "Demand draft",
        "Cheque book"
      ],
      "a": 0,
      "e": "RTGS का पूरा नाम Real Time Gross Settlement है। इसमें भुगतान का निपटान वास्तविक समय में और प्रत्येक लेन-देन के आधार पर अलग-अलग होता है। इसलिए सही उत्तर RTGS है। | RTGS stands for Real Time Gross Settlement. It settles each payment individually in real time, rather than batching transactions. Therefore, RTGS is correct."
    },
    {
      "q": "For scheduled commercial banks, CRR is maintained with: | अनुसूचित वाणिज्यिक बैंकों का CRR किसके पास रखा जाता है?",
      "o": [
        "SEBI",
        "RBI",
        "NABARD",
        "Finance Ministry"
      ],
      "a": 1,
      "e": "CRR is maintained by banks with the RBI. / CRR बैंक RBI के पास रखते हैं।"
    },
    {
      "q": "A sum doubles in 8 years at simple interest. Rate per annum? | साधारण ब्याज पर कोई राशि 8 वर्ष में दोगुनी हो जाती है। वार्षिक दर?",
      "o": [
        "10%",
        "12.5%",
        "15%",
        "20%"
      ],
      "a": 1,
      "e": "Interest equals principal: rate = 100/8 = 12.5%. / ब्याज मूलधन के बराबर है: दर = 100/8 = 12.5%।"
    },
    {
      "q": "Which institution regulates the securities market in India? | भारत में प्रतिभूति बाजार का नियमन कौन करता है?",
      "o": [
        "RBI",
        "SEBI",
        "IRDAI",
        "PFRDA"
      ],
      "a": 1,
      "e": "SEBI regulates India's securities market. / SEBI भारत के प्रतिभूति बाजार का नियमन करता है।"
    },
    {
      "q": "If an item costing ₹800 is sold at 15% profit, selling price is: | ₹800 की वस्तु 15% लाभ पर बेची जाए तो विक्रय मूल्य?",
      "o": [
        "₹880",
        "₹900",
        "₹920",
        "₹940"
      ],
      "a": 2,
      "e": "800 × 1.15 = ₹920. / 800 × 1.15 = ₹920।"
    },
    {
      "q": "A principal of ₹15,000 earns simple interest at 8% per year for 2 years. Interest is: | ₹15,000 पर 8% वार्षिक दर से 2 वर्ष का साधारण ब्याज?",
      "o": [
        "₹2,000",
        "₹2,200",
        "₹2,400",
        "₹2,600"
      ],
      "a": 2,
      "e": "Simple Interest = (Principal × Rate × Time) ÷ 100 = (15,000 × 8 × 2) ÷ 100 = ₹2,400. | साधारण ब्याज = (मूलधन × दर × समय) ÷ 100 = (15,000 × 8 × 2) ÷ 100 = ₹2,400।"
    },
    {
      "q": "A and B invest ₹20,000 and ₹30,000 for the same period. Profit ratio is: | A और B समान समय के लिए ₹20,000 और ₹30,000 लगाते हैं। लाभ अनुपात?",
      "o": [
        "2:3",
        "3:2",
        "1:2",
        "2:5"
      ],
      "a": 0,
      "e": "For equal investment periods, profit is divided in the ratio of capital invested: 20,000:30,000 = 2:3. | समान अवधि के निवेश में लाभ पूँजी के अनुपात में बाँटा जाता है: 20,000:30,000 = 2:3।"
    },
    {
      "q": "In banking, what does CASA refer to? | बैंकिंग में CASA का क्या अर्थ है?",
      "o": [
        "Current Account and Savings Account / चालू खाता और बचत खाता",
        "Cash and Security Arrangement / नकद और प्रतिभूति व्यवस्था",
        "Credit and Saving Advance / ऋण और बचत अग्रिम",
        "Current Asset and Secured Advance / चालू परिसंपत्ति और सुरक्षित अग्रिम"
      ],
      "a": 0,
      "e": "CASA refers to Current Account and Savings Account deposits held by a bank. / CASA से आशय बैंक में जमा चालू खाते और बचत खाते की राशि से है।"
    },
    {
      "q": "Find the next number: 2, 5, 11, 23, __ | अगली संख्या ज्ञात करें।",
      "o": [
        "35",
        "45",
        "47",
        "49"
      ],
      "a": 2,
      "e": "Each term is multiplied by 2 and then 1 is added: 2→5, 5→11, 11→23. So 23 × 2 + 1 = 47. | हर संख्या को 2 से गुणा करके 1 जोड़ा गया है: 2→5, 5→11, 11→23। इसलिए 23 × 2 + 1 = 47।"
    },
    {
      "q": "If the selling price is ₹960 after a 20% profit, the cost price is: | 20% लाभ के बाद विक्रय मूल्य ₹960 है। क्रय मूल्य?",
      "o": [
        "₹760",
        "₹800",
        "₹820",
        "₹840"
      ],
      "a": 1,
      "e": "A 20% profit means selling price is 120% of cost price. Cost price = 960 ÷ 1.20 = ₹800. | 20% लाभ का अर्थ है विक्रय मूल्य, क्रय मूल्य का 120% है। क्रय मूल्य = 960 ÷ 1.20 = ₹800।"
    },
    {
      "q": "A sum of ₹12,000 at 8% simple interest for 3 years earns: | ₹12,000 पर 8% साधारण ब्याज से 3 वर्ष का ब्याज कितना होगा?",
      "o": [
        "₹2,400",
        "₹2,880",
        "₹3,000",
        "₹3,200"
      ],
      "a": 1,
      "e": "Simple Interest = (12,000 × 8 × 3) ÷ 100 = ₹2,880. / साधारण ब्याज = (12,000 × 8 × 3) ÷ 100 = ₹2,880।"
    },
    {
      "q": "If 5 men can finish work in 12 days, 10 men will finish it in: | 5 व्यक्ति काम 12 दिन में करते हैं। 10 व्यक्ति कितने दिन लेंगे?",
      "o": [
        "4 days",
        "5 days",
        "6 days",
        "8 days"
      ],
      "a": 2,
      "e": "Total work=5×12=60 man-days. With 10 equally efficient workers, time=60÷10=6 days. Correct answer: 6 days. | कुल काम=5×12=60 man-days। समान क्षमता वाले 10 मजदूर समय=60÷10=6 दिन लेंगे। सही उत्तर: 6 days।"
    },
    {
      "q": "Find the compound interest on ₹1,000 at 10% for 2 years. | ₹1,000 पर 10% वार्षिक दर से 2 वर्ष का चक्रवृद्धि ब्याज?",
      "o": [
        "₹200",
        "₹210",
        "₹220",
        "₹240"
      ],
      "a": 1,
      "e": "Amount = ₹1,000×(1.10)² = ₹1,210. Compound interest = ₹1,210−₹1,000 = ₹210. / राशि = ₹1,000×(1.10)² = ₹1,210। चक्रवृद्धि ब्याज = ₹1,210−₹1,000 = ₹210।"
    },
    {
      "q": "A and B invest ₹20,000 and ₹30,000. Profit is ₹10,000. A's share is: | A और B ने ₹20,000 व ₹30,000 लगाए। ₹10,000 लाभ में A का हिस्सा?",
      "o": [
        "₹2,000",
        "₹4,000",
        "₹5,000",
        "₹6,000"
      ],
      "a": 1,
      "e": "Investment ratio = 20,000:30,000 = 2:3. A receives 2/5 of ₹10,000 = ₹4,000. / निवेश अनुपात 2:3 है। A का हिस्सा = 2/5 × ₹10,000 = ₹4,000।"
    },
    {
      "q": "Choose the next number: 4, 10, 22, 46, __ | अगली संख्या चुनें।",
      "o": [
        "82",
        "90",
        "94",
        "96"
      ],
      "a": 2,
      "e": "Each term is multiplied by 2 and then 2 is added: 4×2+2=10, 10×2+2=22, 22×2+2=46; next is 46×2+2=94. / हर बार 2 से गुणा करके 2 जोड़ते हैं; अगली संख्या 46×2+2=94 है।"
    },
    {
      "q": "What is the maximum deposit insurance cover provided by DICGC for a depositor in one bank, in the same right and capacity? | एक बैंक में समान अधिकार और क्षमता के तहत जमाकर्ता को DICGC कितना अधिकतम जमा बीमा देता है?",
      "o": [
        "₹1 lakh / ₹1 लाख",
        "₹2 lakh / ₹2 लाख",
        "₹5 lakh / ₹5 लाख",
        "₹10 lakh / ₹10 लाख"
      ],
      "a": 2,
      "e": "DICGC currently insures eligible deposits up to ₹5 lakh per depositor per bank, including principal and interest, in the same right and capacity. / DICGC समान अधिकार और क्षमता के तहत प्रत्येक जमाकर्ता के पात्र जमा (मूलधन और ब्याज सहित) को प्रति बैंक ₹5 लाख तक बीमा देता है।"
    },
    {
      "q": "What is the full form of KYC? | KYC का पूरा नाम क्या है?",
      "o": [
        "Know Your Customer",
        "Keep Your Cash",
        "Know Your Credit",
        "Key Yield Certificate"
      ],
      "a": 0,
      "e": "KYC means Know Your Customer. Banks verify customer identity to reduce fraud and meet regulatory requirements. Correct answer: Know Your Customer. | KYC का अर्थ Know Your Customer है। बैंक धोखाधड़ी रोकने और नियमों का पालन करने के लिए ग्राहक की पहचान सत्यापित करते हैं। सही उत्तर: Know Your Customer।"
    },
    {
      "q": "Which document is primarily used for tax identification in India? | भारत में कर पहचान के लिए मुख्य रूप से कौन-सा दस्तावेज़ उपयोग होता है?",
      "o": [
        "PAN card",
        "Utility bill only",
        "Ration receipt only",
        "Library card"
      ],
      "a": 0,
      "e": "A Permanent Account Number (PAN) is issued by the Income Tax Department to identify taxpayers and link tax-related financial transactions. It is not proof of residential address. / स्थायी खाता संख्या (PAN) आयकर विभाग द्वारा करदाताओं की पहचान और कर-संबंधी वित्तीय लेन-देन जोड़ने के लिए जारी की जाती है। यह आवासीय पते का प्रमाण नहीं है।"
    },
    {
      "q": "If the selling price is ₹720 after a 10% discount, the marked price is: | 10% छूट के बाद विक्रय मूल्य ₹720 है। अंकित मूल्य?",
      "o": [
        "₹760",
        "₹780",
        "₹800",
        "₹820"
      ],
      "a": 2,
      "e": "After a 10% discount, the selling price is 90% of marked price. Marked price = ₹720 ÷ 0.9 = ₹800. / 10% छूट के बाद विक्रय मूल्य अंकित मूल्य का 90% है। अंकित मूल्य = ₹720 ÷ 0.9 = ₹800।"
    },
    {
      "q": "Which committee decides the policy repo rate in India? | भारत में पॉलिसी रेपो दर का निर्णय कौन-सी समिति करती है?",
      "o": [
        "Finance Commission",
        "Monetary Policy Committee",
        "Election Commission",
        "GST Council"
      ],
      "a": 1,
      "e": "The RBI's Monetary Policy Committee sets the policy repo rate as part of India's monetary policy framework. Correct answer: Monetary Policy Committee. | RBI की Monetary Policy Committee भारत की मौद्रिक नीति के अंतर्गत पॉलिसी रेपो रेट तय करती है। सही उत्तर: Monetary Policy Committee।"
    },
    {
      "q": "A sum becomes ₹12,100 in 2 years at 10% compound interest. Principal? | 10% चक्रवृद्धि ब्याज पर 2 वर्ष में राशि ₹12,100 हो जाती है। मूलधन?",
      "o": [
        "₹9,000",
        "₹10,000",
        "₹11,000",
        "₹12,000"
      ],
      "a": 1,
      "e": "For annual compounding, amount = P×1.1² = 1.21P. Thus P = ₹12,100÷1.21 = ₹10,000. / वार्षिक चक्रवृद्धि पर राशि = P×1.1² = 1.21P; इसलिए मूलधन = ₹12,100÷1.21 = ₹10,000।"
    },
    {
      "q": "Find the missing number: 4, 9, 19, 39, __ | लुप्त संख्या ज्ञात करें: 4, 9, 19, 39, __",
      "o": [
        "59",
        "69",
        "79",
        "89"
      ],
      "a": 2,
      "e": "The pattern is ×2+1: 4×2+1=9, 9×2+1=19, 19×2+1=39; next is 39×2+1=79. Correct answer: 79. | क्रम ×2+1 है: 4×2+1=9, 9×2+1=19, 19×2+1=39; अगला 39×2+1=79 है। सही उत्तर: 79।"
    },
    {
      "q": "A number is increased by 25% and then decreased by 20%. What is the net change? | किसी संख्या में पहले 25% वृद्धि और फिर 20% कमी की जाए, तो कुल परिवर्तन क्या होगा?",
      "o": [
        "5% increase / 5% वृद्धि",
        "5% decrease / 5% कमी",
        "No change / कोई परिवर्तन नहीं",
        "10% increase / 10% वृद्धि"
      ],
      "a": 2,
      "e": "Take the original number as 100. After a 25% increase it becomes 125; reducing 125 by 20% gives 100. There is no net change. / मूल संख्या 100 मानें। 25% बढ़ने पर 125 होगा; 125 का 20% घटाने पर 100 बचेगा। कुल परिवर्तन शून्य है।"
    },
    {
      "q": "Which institution regulates payment and settlement systems in India? | भारत में भुगतान और निपटान प्रणालियों का नियमन कौन करता है?",
      "o": [
        "RBI",
        "SEBI",
        "IRDAI",
        "NABARD"
      ],
      "a": 0,
      "e": "The Reserve Bank of India is India's central bank and regulates banks and payment systems. Its Monetary Policy Committee decides the policy repo rate. Correct answer: RBI. | RBI भारत का केंद्रीय बैंक है और बैंकों तथा भुगतान प्रणालियों का नियमन करता है। इसकी Monetary Policy Committee पॉलिसी रेपो रेट तय करती है। सही उत्तर: RBI।"
    },
    {
      "q": "If the cost price is ₹800 and loss is 12.5%, selling price is: | क्रय मूल्य ₹800 और हानि 12.5% है। विक्रय मूल्य?",
      "o": [
        "₹680",
        "₹700",
        "₹720",
        "₹750"
      ],
      "a": 1,
      "e": "Loss = 12.5% of ₹800 = ₹100. Selling price = ₹800−₹100 = ₹700. / हानि = ₹800 का 12.5% = ₹100। विक्रय मूल्य = ₹800−₹100 = ₹700।"
    },
    {
      "q": "Choose the word closest in meaning to 'Prudent'. | 'Prudent' के सबसे निकट अर्थ वाला शब्द चुनें।",
      "o": [
        "Careful / विवेकपूर्ण",
        "Careless / लापरवाह",
        "Hasty / जल्दबाज़",
        "Wasteful / फिजूलखर्च"
      ],
      "a": 0,
      "e": "Prudent means showing care and good judgement; careful or wise is the closest meaning. Correct answer: Careful / विवेकपूर्ण. | Prudent का अर्थ सावधानी और अच्छे विवेक से काम लेना है; Careful या Wise इसका निकट अर्थ है। सही उत्तर: Careful / विवेकपूर्ण।"
    },
    {
      "q": "A person invests ₹5,000 at 8% simple interest for 3 years. Amount? | ₹5,000 पर 8% साधारण ब्याज से 3 वर्ष बाद राशि?",
      "o": [
        "₹5,800",
        "₹6,000",
        "₹6,200",
        "₹6,400"
      ],
      "a": 2,
      "e": "Interest = (5,000×8×3)÷100 = ₹1,200. Amount = ₹5,000+₹1,200 = ₹6,200. / ब्याज = (5,000×8×3)÷100 = ₹1,200। कुल राशि = ₹5,000+₹1,200 = ₹6,200।"
    },
    {
      "q": "In a row, P is 7th from the left and 11th from the right. Total persons? | पंक्ति में P बाएँ से 7वाँ और दाएँ से 11वाँ है। कुल व्यक्ति?",
      "o": [
        "16",
        "17",
        "18",
        "19"
      ],
      "a": 1,
      "e": "Total persons = left position + right position − 1, because P is counted from both ends: 7 + 11 − 1 = 17. / कुल व्यक्ति = बाएँ स्थान + दाएँ स्थान − 1; इसलिए 7 + 11 − 1 = 17।"
    },
    {
      "q": "Which account is generally used by businesses for frequent transactions? | व्यवसायों में बार-बार लेनदेन के लिए सामान्यतः कौन-सा खाता उपयोग होता है?",
      "o": [
        "Savings account / बचत खाता",
        "Current account / चालू खाता",
        "Fixed deposit / सावधि जमा",
        "Recurring deposit / आवर्ती जमा"
      ],
      "a": 1,
      "e": "A current account is designed for businesses that make frequent deposits and withdrawals; it generally does not earn interest. / चालू खाता उन व्यवसायों के लिए बनाया जाता है जिनमें बार-बार जमा और निकासी होती है; सामान्यतः इस पर ब्याज नहीं मिलता।"
    },
    {
      "q": "If 40% of a number is 240. Find the number. | किसी संख्या का 40% 240 है। संख्या ज्ञात करें, तो संख्या कितनी है?",
      "o": [
        "480",
        "540",
        "600",
        "640"
      ],
      "a": 2,
      "e": "Let the number be x. 0.40x=240, so x=240÷0.40=600. / संख्या x मानें। 0.40x=240, इसलिए x=240÷0.40=600।"
    },
    {
      "q": "Which type of bank account is designed to hold a lump-sum deposit for a fixed period and generally pays interest? | एकमुश्त राशि को निश्चित अवधि तक रखने और सामान्यतः ब्याज पाने के लिए कौन-सा बैंक खाता होता है?",
      "o": [
        "Fixed Deposit account / सावधि जमा खाता",
        "Current account / चालू खाता",
        "Basic savings account / मूल बचत खाता",
        "Cash credit account / नकद ऋण खाता"
      ],
      "a": 0,
      "e": "A fixed deposit keeps a lump sum with a bank for an agreed tenure at an agreed interest rate, subject to the bank's terms. / सावधि जमा में एकमुश्त राशि बैंक में तय अवधि और तय ब्याज दर पर रखी जाती है; शर्तें बैंक के नियमों पर निर्भर करती हैं।"
    },
    {
      "q": "Which regulator oversees the securities market in India? | भारत में प्रतिभूति बाजार का नियमन कौन करता है?",
      "o": [
        "RBI / भारतीय रिज़र्व बैंक",
        "SEBI / भारतीय प्रतिभूति और विनिमय बोर्ड",
        "IRDAI / भारतीय बीमा विनियामक और विकास प्राधिकरण",
        "PFRDA / पेंशन निधि विनियामक और विकास प्राधिकरण"
      ],
      "a": 1,
      "e": "SEBI regulates India's securities market and protects investors while promoting market development. / SEBI भारत के प्रतिभूति बाजार का नियमन करता है और निवेशकों के हितों की रक्षा करता है।"
    },
    {
      "q": "If 30% of a number is 72, the number is: | किसी संख्या का 30% = 72 है। संख्या क्या है?",
      "o": [
        "220",
        "230",
        "240",
        "250"
      ],
      "a": 2,
      "e": "Number = 72 ÷ 0.30 = 240. / संख्या = 72 ÷ 0.30 = 240।"
    },
    {
      "q": "A sum of ₹8,000 earns simple interest at 7.5% per annum for 2 years. Find the interest. | ₹8,000 पर 7.5% वार्षिक दर से 2 वर्षों का साधारण ब्याज ज्ञात करें।",
      "o": [
        "₹900",
        "₹1,000",
        "₹1,200",
        "₹1,500"
      ],
      "a": 2,
      "e": "Simple interest = P × R × T ÷ 100 = 8,000 × 7.5 × 2 ÷ 100 = ₹1,200. / साधारण ब्याज = 8,000 × 7.5 × 2 ÷ 100 = ₹1,200।"
    },
    {
      "q": "Which bank is the central bank of India? | भारत का केंद्रीय बैंक कौन-सा है?",
      "o": [
        "SBI",
        "RBI",
        "NABARD",
        "PNB"
      ],
      "a": 1,
      "e": "The Reserve Bank of India is India's central bank. / भारतीय रिज़र्व बैंक भारत का केंद्रीय बैंक है।"
    },
    {
      "q": "Find the missing term: 3, 8, 15, 24, 35, __ | रिक्त पद ज्ञात करें।",
      "o": [
        "44",
        "46",
        "48",
        "50"
      ],
      "a": 2,
      "e": "Differences are 5, 7, 9, 11; next difference is 13, so 35 + 13 = 48. / अंतर 5,7,9,11 हैं; अगला 13, इसलिए 48।"
    },
    {
      "q": "A sum of ₹5,000 earns 10% simple interest for 3 years. Amount is: | ₹5,000 पर 10% वार्षिक साधारण ब्याज से 3 वर्ष बाद मिश्रधन?",
      "o": [
        "₹6,000",
        "₹6,250",
        "₹6,500",
        "₹7,000"
      ],
      "a": 2,
      "e": "SI = 5000 × 10 × 3 / 100 = ₹1,500; amount = ₹6,500. / ब्याज ₹1,500; मिश्रधन ₹6,500।"
    }
  ],
  "ibpsClerkQuestions": [
    {
      "q": "What is 25% of 640? | 640 का 25% कितना है?",
      "o": [
        "120",
        "140",
        "160",
        "180"
      ],
      "a": 2,
      "e": "640 का 25% निकालने के लिए 640 × 25/100 करें। 640 ÷ 4 = 160 होता है। इसलिए सही उत्तर 160 है। | To find 25% of 640, calculate 640 × 25/100. Since 25% is one-fourth, 640 ÷ 4 = 160. Therefore, the answer is 160."
    },
    {
      "q": "Find the missing number: 7, 14, 28, 56, __ | रिक्त संख्या ज्ञात करें।",
      "o": [
        "84",
        "98",
        "112",
        "120"
      ],
      "a": 2,
      "e": "श्रृंखला में प्रत्येक संख्या पिछली संख्या की दोगुनी है: 7 × 2 = 14, 14 × 2 = 28 और 28 × 2 = 56। अगली संख्या 56 × 2 = 112 होगी। | Each term is twice the previous one: 7, 14, 28, 56. The next term is 56 × 2 = 112."
    },
    {
      "q": "A shopkeeper buys an item for ₹500 and sells it for ₹575. Profit percentage? | ₹500 में खरीदी वस्तु ₹575 में बेची। लाभ प्रतिशत?",
      "o": [
        "10%",
        "12%",
        "15%",
        "20%"
      ],
      "a": 2,
      "e": "लाभ = विक्रय मूल्य − क्रय मूल्य = ₹575 − ₹500 = ₹75। लाभ प्रतिशत = (लाभ ÷ क्रय मूल्य) × 100 = (75 ÷ 500) × 100 = 15%। | Profit = Selling Price − Cost Price = ₹575 − ₹500 = ₹75. Profit percentage = (75 ÷ 500) × 100 = 15%."
    },
    {
      "q": "Which body insures bank deposits in India up to the prescribed limit? | भारत में निर्धारित सीमा तक बैंक जमा का बीमा कौन करता है?",
      "o": [
        "RBI",
        "DICGC",
        "SEBI",
        "SIDBI"
      ],
      "a": 1,
      "e": "भारत में बैंक जमा का बीमा Deposit Insurance and Credit Guarantee Corporation (DICGC) करता है। यह RBI की पूर्ण स्वामित्व वाली सहायक संस्था है और निर्धारित सीमा तक पात्र जमा की सुरक्षा देती है। | The Deposit Insurance and Credit Guarantee Corporation (DICGC) insures eligible bank deposits in India up to the prescribed limit. It is a wholly owned subsidiary of the RBI."
    },
    {
      "q": "Find the simple interest on ₹4,000 at 5% per annum for 3 years. | ₹4,000 पर 5% वार्षिक दर से 3 वर्षों का साधारण ब्याज ज्ञात करें।",
      "o": [
        "₹400",
        "₹500",
        "₹600",
        "₹700"
      ],
      "a": 2,
      "e": "Simple interest = P × R × T ÷ 100 = 4,000 × 5 × 3 ÷ 100 = ₹600. / साधारण ब्याज = 4,000 × 5 × 3 ÷ 100 = ₹600।"
    },
    {
      "q": "If 6 pens cost ₹90, what is the cost of 10 pens at the same rate? | 6 पेन ₹90 के हैं, तो 10 पेन की कीमत?",
      "o": [
        "₹120",
        "₹135",
        "₹150",
        "₹180"
      ],
      "a": 2,
      "e": "6 पेन की कीमत ₹90 है, इसलिए एक पेन की कीमत ₹90 ÷ 6 = ₹15 होगी। 10 पेन की कीमत 10 × ₹15 = ₹150 होगी। | If 6 pens cost ₹90, one pen costs ₹90 ÷ 6 = ₹15. Therefore, 10 pens cost 10 × ₹15 = ₹150."
    },
    {
      "q": "A person faces east and turns left. Which direction now? | पूर्व की ओर मुँह करके खड़ा व्यक्ति बाएँ मुड़े तो किस दिशा में होगा?",
      "o": [
        "North",
        "South",
        "West",
        "East"
      ],
      "a": 0,
      "e": "पूर्व दिशा की ओर मुँह करके खड़े व्यक्ति के बाईं ओर उत्तर दिशा होती है। इसलिए बाएँ मुड़ने पर व्यक्ति उत्तर की ओर होगा। | When a person faces east, their left-hand side is north. After turning left, the person faces north."
    },
    {
      "q": "Which type of bank account is commonly used by individuals for everyday deposits and withdrawals while earning interest? | ब्याज प्राप्त करते हुए रोज़मर्रा की जमा और निकासी के लिए व्यक्ति सामान्यतः कौन-सा बैंक खाता उपयोग करते हैं?",
      "o": [
        "Current Account / चालू खाता",
        "Savings Account / बचत खाता",
        "Fixed Deposit / सावधि जमा",
        "Loan Account / ऋण खाता"
      ],
      "a": 1,
      "e": "A savings account is commonly used by individuals for routine deposits and withdrawals and generally earns interest. / बचत खाता व्यक्तियों के नियमित जमा और निकासी के लिए उपयोग होता है और सामान्यतः इस पर ब्याज मिलता है।"
    },
    {
      "q": "Find the simple interest on ₹2,000 at 10% for 1 year. | ₹2,000 पर 10% वार्षिक दर से 1 वर्ष का साधारण ब्याज?",
      "o": [
        "₹100",
        "₹150",
        "₹200",
        "₹250"
      ],
      "a": 2,
      "e": "Simple Interest = Principal × Rate × Time ÷ 100 = 2,000×10×1÷100 = ₹200. / साधारण ब्याज = मूलधन × दर × समय ÷ 100 = 2,000×10×1÷100 = ₹200।"
    },
    {
      "q": "Choose the correctly spelt word. | सही वर्तनी चुनें।",
      "o": [
        "Neccessary",
        "Necessary",
        "Necesary",
        "Necassary"
      ],
      "a": 1,
      "e": "The correct spelling is “Necessary”: N-E-C-E-S-S-A-R-Y. It has one “c” and two “s” letters. / सही वर्तनी “Necessary” है: N-E-C-E-S-S-A-R-Y। इसमें एक “c” और दो “s” होते हैं।"
    },
    {
      "q": "20% discount on marked price ₹750. Selling price? | ₹750 पर 20% छूट। विक्रय मूल्य?",
      "o": [
        "₹550",
        "₹575",
        "₹600",
        "₹625"
      ],
      "a": 2,
      "e": "Selling price = marked price − discount. Discount = 20% of ₹750 = ₹150; selling price = ₹750−₹150 = ₹600. / छूट = 750 का 20% = ₹150; विक्रय मूल्य = 750−150 = ₹600।"
    },
    {
      "q": "Find next number: 4, 9, 19, 39, __ | अगली संख्या?",
      "o": [
        "69",
        "79",
        "89",
        "99"
      ],
      "a": 1,
      "e": "Each term is twice the previous term plus 1: 4×2+1=9, 9×2+1=19, 19×2+1=39; next is 39×2+1=79. / हर पद पिछले पद का दोगुना और 1 अधिक है; अगला 39×2+1=79 है।"
    },
    {
      "q": "If CAT is coded as DBU, DOG is coded as? | CAT को DBU लिखा जाए, तो DOG?",
      "o": [
        "EPH",
        "EOG",
        "DPH",
        "FPI"
      ],
      "a": 0,
      "e": "Each letter is shifted one place forward: D→E, O→P and G→H. Therefore, DOG is coded as EPH. / हर अक्षर को वर्णमाला में एक स्थान आगे किया गया है: D→E, O→P और G→H। इसलिए DOG का कोड EPH है।"
    },
    {
      "q": "Choose the correct sentence. | सही वाक्य चुनें।",
      "o": [
        "She do not know him.",
        "She does not knows him.",
        "She does not know him.",
        "She not know him."
      ],
      "a": 2,
      "e": "With the third-person singular subject “She”, use “does not” followed by the base verb “know”, not “knows”. / तीसरे पुरुष एकवचन “She” के साथ “does not” के बाद क्रिया का मूल रूप “know” आता है, “knows” नहीं।"
    },
    {
      "q": "Boys:girls = 5:4; total 45. Number of girls? | लड़के:लड़कियाँ = 5:4; कुल 45। लड़कियाँ?",
      "o": [
        "15",
        "20",
        "25",
        "30"
      ],
      "a": 1,
      "e": "The ratio has 5+4=9 equal parts. Each part = 45÷9 = 5; girls = 4×5 = 20. / अनुपात में 5+4=9 बराबर भाग हैं। एक भाग = 45÷9 = 5; लड़कियाँ = 4×5 = 20।"
    },
    {
      "q": "Who issues Indian currency notes except the one-rupee note? | एक रुपये के नोट को छोड़कर अन्य भारतीय नोट कौन जारी करता है?",
      "o": [
        "SBI",
        "RBI",
        "SEBI",
        "Finance Commission"
      ],
      "a": 1,
      "e": "The Reserve Bank of India issues Indian banknotes, except the ₹1 note, which is issued by the Government of India. / भारतीय रिज़र्व बैंक भारतीय बैंकनोट जारी करता है; ₹1 का नोट इसका अपवाद है, जिसे भारत सरकार जारी करती है।"
    },
    {
      "q": "Travel 60 km at 30 km/h and return at 60 km/h. Average speed? | 60 किमी 30 किमी/घंटा से जाकर 60 किमी/घंटा से लौटें। औसत गति?",
      "o": [
        "35",
        "40",
        "45",
        "50 km/h"
      ],
      "a": 1,
      "e": "Total distance = 120 km. Time outward = 60/30 = 2 h; return time = 60/60 = 1 h. Average speed = 120/3 = 40 km/h. / कुल दूरी 120 किमी; समय 2+1=3 घंटे; औसत गति = 120/3 = 40 किमी/घंटा।"
    },
    {
      "q": "Antonym of 'Transparent'. | 'Transparent' का विलोम?",
      "o": [
        "Clear",
        "Opaque",
        "Bright",
        "Visible"
      ],
      "a": 1,
      "e": "Transparent means allowing light to pass through or allowing objects to be seen clearly. Opaque means not allowing light to pass through, so it is the antonym of transparent. / Transparent का अर्थ पारदर्शी है, जिससे प्रकाश गुजर सकता है या दूसरी ओर की वस्तुएँ दिखाई देती हैं। Opaque का अर्थ अपारदर्शी है, जिससे प्रकाश नहीं गुजरता; इसलिए यह Transparent का विलोम है।"
    },
    {
      "q": "12% of a number is 96. Number? | किसी संख्या का 12% = 96। संख्या?",
      "o": [
        "600",
        "700",
        "800",
        "900"
      ],
      "a": 2,
      "e": "12% of the number is 96. Number = 96÷0.12 = 800. / संख्या का 12% = 96 है। इसलिए संख्या = 96÷0.12 = 800।"
    },
    {
      "q": "What does IMPS stand for in Indian digital banking? | भारतीय डिजिटल बैंकिंग में IMPS का पूरा नाम क्या है?",
      "o": [
        "Immediate Payment Service",
        "Indian Money Processing System",
        "Instant Merchant Payment Scheme",
        "Interbank Monthly Payment Service"
      ],
      "a": 0,
      "e": "IMPS stands for Immediate Payment Service. It enables instant interbank fund transfers through participating banks. / IMPS का पूरा नाम Immediate Payment Service है। यह भाग लेने वाले बैंकों के माध्यम से तुरंत अंतर-बैंक धन हस्तांतरण की सुविधा देता है।"
    },
    {
      "q": "Which bank deposit keeps a lump sum invested for an agreed tenure? | कौन-सी बैंक जमा राशि को निश्चित अवधि के लिए एकमुश्त निवेशित रखती है?",
      "o": [
        "Fixed Deposit (FD) / सावधि जमा",
        "Current account / चालू खाता",
        "Overdraft / अधिविकर्ष",
        "Cash credit / नकद साख"
      ],
      "a": 0,
      "e": "A Fixed Deposit holds a lump-sum amount for a chosen tenure and earns interest according to the bank's terms. / सावधि जमा में एकमुश्त राशि चुनी गई अवधि के लिए रखी जाती है और बैंक की शर्तों के अनुसार ब्याज मिलता है।"
    },
    {
      "q": "Find 12.5% of 640. | 640 का 12.5% ज्ञात करें।",
      "o": [
        "60",
        "70",
        "80",
        "90"
      ],
      "a": 2,
      "e": "12.5% = 1/8; 640 ÷ 8 = 80. / 12.5% = 1/8; 640 ÷ 8 = 80।"
    },
    {
      "q": "Which code uniquely identifies a bank branch for electronic transfers? | इलेक्ट्रॉनिक ट्रांसफर के लिए बैंक शाखा की पहचान कौन-सा कोड करता है?",
      "o": [
        "IFSC",
        "PIN",
        "MICR only",
        "PAN"
      ],
      "a": 0,
      "e": "IFSC identifies a bank branch for electronic payment systems. / IFSC इलेक्ट्रॉनिक भुगतान में बैंक शाखा की पहचान करता है।"
    },
    {
      "q": "A customer deposits ₹5,000 at 6% simple interest for 2 years. Interest? | ₹5,000 पर 6% साधारण ब्याज से 2 वर्ष का ब्याज?",
      "o": [
        "₹500",
        "₹550",
        "₹600",
        "₹650"
      ],
      "a": 2,
      "e": "SI = 5000 × 6 × 2 / 100 = ₹600. / साधारण ब्याज = ₹600।"
    },
    {
      "q": "What is 7.5% of 800? | 800 का 7.5% कितना है?",
      "o": [
        "50",
        "55",
        "60",
        "65"
      ],
      "a": 2,
      "e": "7.5% of 800 = (7.5 ÷ 100) × 800 = 60. | 800 का 7.5% = (7.5 ÷ 100) × 800 = 60।"
    },
    {
      "q": "A sum doubles in 8 years at simple interest. The annual rate is: | साधारण ब्याज पर कोई राशि 8 वर्ष में दोगुनी होती है। वार्षिक दर?",
      "o": [
        "10%",
        "12.5%",
        "15%",
        "20%"
      ],
      "a": 1,
      "e": "If the amount doubles, the simple interest earned equals the principal. Rate = (100 × 1) ÷ 8 = 12.5% per year. | राशि दोगुनी होने पर साधारण ब्याज मूलधन के बराबर होता है। दर = (100 × 1) ÷ 8 = 12.5% वार्षिक।"
    },
    {
      "q": "What does NPA stand for in banking? | बैंकिंग में NPA का पूरा नाम क्या है?",
      "o": [
        "Non-Performing Asset / गैर-निष्पादित परिसंपत्ति",
        "Net Payment Account / शुद्ध भुगतान खाता",
        "National Pension Authority / राष्ट्रीय पेंशन प्राधिकरण",
        "New Priority Advance / नया प्राथमिकता अग्रिम"
      ],
      "a": 0,
      "e": "NPA stands for Non-Performing Asset. It is a loan or advance classified as non-performing under the applicable regulatory norms when repayment remains overdue for the prescribed period. / NPA का पूरा नाम Non-Performing Asset है। निर्धारित अवधि तक भुगतान बकाया रहने पर लागू नियमों के अनुसार ऋण या अग्रिम को गैर-निष्पादित वर्गीकृत किया जाता है।"
    },
    {
      "q": "Choose the grammatically correct sentence. | व्याकरण की दृष्टि से सही वाक्य चुनें।",
      "o": [
        "Each of the boys have a book.",
        "Each of the boys has a book.",
        "Each boys has a book.",
        "Each of boys have a book."
      ],
      "a": 1,
      "e": "“Each” is singular, so it takes the singular verb “has.” The correct sentence is “Each of the boys has a book.” | “Each” एकवचन है, इसलिए इसके साथ एकवचन क्रिया “has” आती है। सही वाक्य है: “Each of the boys has a book.”"
    },
    {
      "q": "A person saves 18% of ₹25,000. Savings are: | ₹25,000 का 18% बचाया जाता है। बचत?",
      "o": [
        "₹3,500",
        "₹4,000",
        "₹4,500",
        "₹5,000"
      ],
      "a": 2,
      "e": "Savings = 18% of ₹25,000 = (18 ÷ 100) × 25,000 = ₹4,500. | बचत = ₹25,000 का 18% = (18 ÷ 100) × 25,000 = ₹4,500।"
    },
    {
      "q": "A person spends 75% of ₹20,000. Savings are: | ₹20,000 का 75% खर्च किया। बचत कितनी है?",
      "o": [
        "₹4,000",
        "₹5,000",
        "₹6,000",
        "₹7,000"
      ],
      "a": 1,
      "e": "Savings are the remaining 25%: 20,000 × 25/100 = ₹5,000. / बचत शेष 25% है: 20,000 × 25/100 = ₹5,000।"
    },
    {
      "q": "What does NEFT stand for in Indian banking? | भारतीय बैंकिंग में NEFT का पूरा नाम क्या है?",
      "o": [
        "National Electronic Funds Transfer",
        "National Exchange Finance Transaction",
        "New Electronic Fund Technology",
        "National Easy Fund Transfer"
      ],
      "a": 0,
      "e": "NEFT stands for National Electronic Funds Transfer, an RBI-operated electronic funds transfer system. / NEFT का पूरा नाम National Electronic Funds Transfer है; यह RBI द्वारा संचालित इलेक्ट्रॉनिक फंड ट्रांसफर प्रणाली है।"
    },
    {
      "q": "Complete the series: 1, 4, 9, 16, 25, __ | श्रृंखला पूरी करें।",
      "o": [
        "30",
        "32",
        "36",
        "49"
      ],
      "a": 2,
      "e": "These are consecutive perfect squares: 1², 2², 3², 4², 5². The next is 6² = 36. / ये क्रमशः 1², 2², 3², 4², 5² हैं; अगला 6² = 36 है।"
    },
    {
      "q": "Which is the safest practice for digital banking? | डिजिटल बैंकिंग की सुरक्षित आदत कौन-सी है?",
      "o": [
        "Share OTP",
        "Use unique passwords and never share OTP",
        "Write PIN on card",
        "Use unknown links"
      ],
      "a": 1,
      "e": "Two-factor authentication and unique passwords add protection. Never share OTPs, PINs or passwords, even with someone claiming to be from a bank. Correct answer: Use unique passwords and never share OTP. | Two-factor authentication और अलग पासवर्ड सुरक्षा बढ़ाते हैं। OTP, PIN या पासवर्ड किसी से साझा न करें, चाहे वह बैंक से होने का दावा करे। सही उत्तर: Use unique passwords and never share OTP।"
    },
    {
      "q": "A cheque is primarily an instruction to: | चेक मुख्यतः किसका निर्देश है?",
      "o": [
        "Transfer or pay money",
        "Open a demat account",
        "Apply for a loan",
        "Pay income tax"
      ],
      "a": 0,
      "e": "A cheque is a written instruction from an account holder directing the bank to pay a specified amount to the named payee or bearer, subject to validity and funds. Correct answer: Transfer or pay money. | चेक खाताधारक का लिखित निर्देश है, जिसमें बैंक को निर्दिष्ट प्राप्तकर्ता/धारक को तय राशि देने को कहा जाता है; यह वैधता और धन पर निर्भर है। सही उत्तर: Transfer or pay money।"
    },
    {
      "q": "Which payment system processes high-value payments individually in real time? | कौन-सी भुगतान प्रणाली उच्च-मूल्य के भुगतानों को अलग-अलग वास्तविक समय में संसाधित करती है?",
      "o": [
        "NEFT",
        "RTGS",
        "IMPS",
        "Cheque clearing"
      ],
      "a": 1,
      "e": "RTGS processes fund transfers individually and continuously in real time; it is primarily intended for large-value transactions. / RTGS धन हस्तांतरण को अलग-अलग और लगातार वास्तविक समय में संसाधित करता है; यह मुख्यतः बड़े मूल्य के लेन-देन के लिए है।"
    },
    {
      "q": "The average of 14, 18, 22 and 26 is: | 14, 18, 22 और 26 का औसत?",
      "o": [
        "18",
        "20",
        "22",
        "24"
      ],
      "a": 1,
      "e": "Average=(14+18+22+26)÷4=80÷4=20. Correct answer: 20. | औसत=(14+18+22+26)÷4=80÷4=20। सही उत्तर: 20।"
    },
    {
      "q": "If 3 pens cost ₹45, cost of 8 pens is: | 3 पेन ₹45 के हैं। 8 पेन की कीमत?",
      "o": [
        "₹100",
        "₹110",
        "₹120",
        "₹130"
      ],
      "a": 2,
      "e": "One pen costs ₹45 ÷ 3 = ₹15. Eight pens cost 8 × ₹15 = ₹120. / एक पेन ₹45 ÷ 3 = ₹15 का है। 8 पेन की कीमत 8 × ₹15 = ₹120।"
    },
    {
      "q": "Which number is divisible by 9? | कौन-सी संख्या 9 से विभाज्य है?",
      "o": [
        "124",
        "234",
        "325",
        "421"
      ],
      "a": 1,
      "e": "A number is divisible by 9 when its digit sum is divisible by 9. For 234, 2+3+4=9, so it is divisible by 9. Correct answer: 234. | किसी संख्या के अंकों का योग 9 से विभाजित हो तो संख्या भी 9 से विभाजित होती है। 234 में 2+3+4=9, इसलिए यह विभाज्य है। सही उत्तर: 234।"
    },
    {
      "q": "Which institution regulates banks in India? | भारत में बैंकों का नियमन कौन-सी संस्था करती है?",
      "o": [
        "SEBI",
        "RBI",
        "NABARD only",
        "IRDAI"
      ],
      "a": 1,
      "e": "The Reserve Bank of India is India's central bank and regulates banks and payment systems. Its Monetary Policy Committee decides the policy repo rate. Correct answer: RBI. | RBI भारत का केंद्रीय बैंक है और बैंकों तथा भुगतान प्रणालियों का नियमन करता है। इसकी Monetary Policy Committee पॉलिसी रेपो रेट तय करती है। सही उत्तर: RBI।"
    },
    {
      "q": "If the simple interest on ₹2,000 at 5% for 2 years is: | ₹2,000 पर 5% वार्षिक दर से 2 वर्ष का साधारण ब्याज?",
      "o": [
        "₹100",
        "₹150",
        "₹200",
        "₹250"
      ],
      "a": 2,
      "e": "Simple Interest = (2,000×5×2)÷100 = ₹200. / साधारण ब्याज = (2,000×5×2)÷100 = ₹200।"
    },
    {
      "q": "Choose the antonym of 'Credit'. | 'Credit' का विलोम चुनें।",
      "o": [
        "Deposit",
        "Debit",
        "Balance",
        "Interest"
      ],
      "a": 1,
      "e": "In banking, a debit is an amount taken out of an account; it is the opposite entry to a credit. / बैंकिंग में डेबिट खाते से राशि घटने की प्रविष्टि है; यह क्रेडिट की विपरीत प्रविष्टि है।"
    },
    {
      "q": "Which tax identification document do banks commonly request during KYC? | बैंक KYC के दौरान सामान्यतः कौन-सा कर पहचान दस्तावेज़ माँगते हैं?",
      "o": [
        "PAN card",
        "Shopping bill",
        "Library card",
        "Bus ticket"
      ],
      "a": 0,
      "e": "Banks commonly request PAN for tax identification and reporting during KYC. PAN alone is not an officially valid document for residential address; a separate officially valid document may also be required. / KYC के दौरान बैंक कर पहचान और रिपोर्टिंग के लिए सामान्यतः PAN माँगते हैं। PAN अपने आप में आवासीय पते का आधिकारिक वैध प्रमाण नहीं है; अलग से वैध दस्तावेज़ माँगा जा सकता है।"
    },
    {
      "q": "Find simple interest on ₹5,000 at 8% per annum for 3 years. | ₹5,000 पर 8% वार्षिक दर से 3 वर्ष का साधारण ब्याज ज्ञात करें।",
      "o": [
        "₹800",
        "₹1,000",
        "₹1,200",
        "₹1,400"
      ],
      "a": 2,
      "e": "SI = 5,000 × 8 × 3 ÷ 100 = ₹1,200. / साधारण ब्याज = 5,000 × 8 × 3 ÷ 100 = ₹1,200।"
    },
    {
      "q": "Which of these is a negotiable instrument? | इनमें से कौन परक्राम्य लिखत है?",
      "o": [
        "Cheque",
        "Aadhaar card",
        "Driving licence",
        "Passport"
      ],
      "a": 0,
      "e": "A cheque is a negotiable instrument under Indian law. / भारतीय कानून के अंतर्गत चेक परक्राम्य लिखत है।"
    },
    {
      "q": "What does MICR stand for in cheque processing? | चेक प्रसंस्करण में MICR का पूरा नाम क्या है?",
      "o": [
        "Magnetic Ink Character Recognition",
        "Money Identification Code Record",
        "Magnetic Indian Currency Register",
        "Manual Instrument Cheque Reading"
      ],
      "a": 0,
      "e": "MICR stands for Magnetic Ink Character Recognition, a technology used to read characters printed with magnetic ink on cheques. / MICR का पूरा नाम Magnetic Ink Character Recognition है; यह चेक पर चुंबकीय स्याही से छपे अक्षरों को पढ़ने की तकनीक है।"
    },
    {
      "q": "Choose the correctly spelled word. | सही वर्तनी चुनें।",
      "o": [
        "Acquaintance",
        "Aquantance",
        "Acquantance",
        "Acquintance"
      ],
      "a": 0,
      "e": "The correct spelling is 'Acquaintance'. / सही वर्तनी 'Acquaintance' है।"
    },
    {
      "q": "If 5 pens cost ₹60, what is the cost of 8 pens at the same rate? | 5 पेन की कीमत ₹60 है, तो 8 पेन की कीमत?",
      "o": [
        "₹84",
        "₹90",
        "₹96",
        "₹100"
      ],
      "a": 2,
      "e": "One pen costs ₹12; 8 pens cost ₹96. / एक पेन ₹12 का; 8 पेन ₹96 के।"
    },
    {
      "q": "Which authority regulates insurance companies in India? | भारत में बीमा कंपनियों का नियमन कौन-सा प्राधिकरण करता है?",
      "o": [
        "RBI",
        "SEBI",
        "IRDAI",
        "UIDAI"
      ],
      "a": 2,
      "e": "The Insurance Regulatory and Development Authority of India (IRDAI) regulates and supervises insurers in India. / भारतीय बीमा विनियामक और विकास प्राधिकरण (IRDAI) भारत में बीमा कंपनियों का नियमन और पर्यवेक्षण करता है।"
    },
    {
      "q": "Find the next term: 2, 5, 10, 17, 26, __ | अगला पद ज्ञात करें: 2, 5, 10, 17, 26, __",
      "o": [
        "35",
        "36",
        "37",
        "38"
      ],
      "a": 2,
      "e": "The terms follow n²+1: 1²+1=2, 2²+1=5, 3²+1=10, 4²+1=17, 5²+1=26. The next term is 6²+1=37. / पद n²+1 के अनुसार हैं; अगला पद 6²+1=37 होगा।"
    },
    {
      "q": "A bank pays 4% simple interest on ₹5,000 for 2 years. How much interest is earned? | बैंक ₹5,000 पर 2 वर्ष के लिए 4% साधारण ब्याज देता है। ब्याज कितना होगा?",
      "o": [
        "₹200",
        "₹300",
        "₹400",
        "₹500"
      ],
      "a": 2,
      "e": "Simple Interest = (Principal × Rate × Time) ÷ 100 = (₹5,000 × 4 × 2) ÷ 100 = ₹400. | साधारण ब्याज = (मूलधन × दर × समय) ÷ 100 = (₹5,000 × 4 × 2) ÷ 100 = ₹400।"
    }
  ],
  "sbiPoQuestions": [
    {
      "q": "If 40% of a number is 80, what is the number? | यदि किसी संख्या का 40% 80 है, तो संख्या क्या है?",
      "o": [
        "160",
        "180",
        "200",
        "240"
      ],
      "a": 2,
      "e": "Let the number be x. 0.40x = 80, so x = 80 ÷ 0.40 = 200. / संख्या x मानें। 0.40x = 80, इसलिए x = 80 ÷ 0.40 = 200।"
    },
    {
      "q": "Find the next term: 2, 6, 12, 20, 30, __ | अगला पद ज्ञात करें।",
      "o": [
        "36",
        "40",
        "42",
        "44"
      ],
      "a": 2,
      "e": "The differences are +4, +6, +8 and +10; the next difference is +12. Therefore 30+12=42. / अंतर +4, +6, +8 और +10 हैं; अगला अंतर +12 होगा। इसलिए 30+12=42।"
    },
    {
      "q": "The monetary policy committee of India has how many members? | भारत की मौद्रिक नीति समिति में कितने सदस्य होते हैं?",
      "o": [
        "4",
        "5",
        "6",
        "7"
      ],
      "a": 2,
      "e": "India's Monetary Policy Committee has six members: three from the RBI and three appointed by the Central Government. / भारत की मौद्रिक नीति समिति में छह सदस्य होते हैं: तीन RBI से और तीन केंद्र सरकार द्वारा नियुक्त।"
    },
    {
      "q": "A and B invest ₹4,000 and ₹6,000 for the same period. Profit is ₹5,000. B's share? | A और B समान समय के लिए ₹4,000 और ₹6,000 लगाते हैं। ₹5,000 लाभ में B का हिस्सा?",
      "o": [
        "₹2,000",
        "₹2,500",
        "₹3,000",
        "₹3,500"
      ],
      "a": 2,
      "e": "Profit is divided in the ratio of investments because both invest for the same period. Ratio = 4,000:6,000 = 2:3, so B receives 3/5 × ₹5,000 = ₹3,000. | समान अवधि होने से लाभ निवेश के अनुपात 2:3 में बँटेगा। B का हिस्सा = 3/5 × ₹5,000 = ₹3,000।"
    },
    {
      "q": "Choose the synonym of 'Prudent'. | 'Prudent' का समानार्थी चुनें।",
      "o": [
        "Careless",
        "Wise",
        "Hasty",
        "Weak"
      ],
      "a": 1,
      "e": "'Prudent' means wise, careful, and sensible in making decisions. Therefore, 'Wise' is the correct synonym. | 'Prudent' का अर्थ समझदारी और सावधानी से निर्णय लेने वाला होता है। इसलिए 'Wise' सही समानार्थी है।"
    },
    {
      "q": "Which market deals mainly in long-term securities? | मुख्यतः दीर्घकालीन प्रतिभूतियों का कारोबार किस बाजार में होता है?",
      "o": [
        "Money market",
        "Capital market",
        "Call market",
        "Retail market"
      ],
      "a": 1,
      "e": "The capital market deals in long-term financial securities such as shares and bonds. The money market mainly deals in short-term instruments. | Capital Market में शेयर और बॉन्ड जैसी दीर्घकालीन प्रतिभूतियों का कारोबार होता है। Money Market अल्पकालीन साधनों से संबंधित है।"
    },
    {
      "q": "If the ratio of incomes is 3:5 and total income is ₹64,000, the smaller income is: | आय का अनुपात 3:5 और कुल आय ₹64,000 है। छोटी आय?",
      "o": [
        "₹18,000",
        "₹20,000",
        "₹24,000",
        "₹40,000"
      ],
      "a": 2,
      "e": "Total ratio parts = 3 + 5 = 8. One part = ₹64,000 ÷ 8 = ₹8,000. Smaller income = 3 × ₹8,000 = ₹24,000. | अनुपात के कुल भाग 3+5=8 हैं। एक भाग = ₹64,000÷8=₹8,000। छोटी आय = 3×₹8,000 = ₹24,000।"
    },
    {
      "q": "A train 120 m long crosses a pole in 6 seconds. Its speed is: | 120 मीटर लंबी ट्रेन खंभे को 6 सेकंड में पार करती है। गति?",
      "o": [
        "60 km/h",
        "72 km/h",
        "80 km/h",
        "90 km/h"
      ],
      "a": 1,
      "e": "Speed = distance ÷ time = 120 m ÷ 6 s = 20 m/s. Converting to km/h: 20 × 3.6 = 72 km/h. | गति = दूरी÷समय = 120÷6 = 20 मीटर/सेकंड। km/h में = 20×3.6 = 72 km/h।"
    },
    {
      "q": "Which organisation operates the UPI platform? | UPI प्लेटफॉर्म का संचालन कौन-सी संस्था करती है?",
      "o": [
        "NPCI",
        "SEBI",
        "NITI Aayog",
        "IRDAI"
      ],
      "a": 0,
      "e": "The National Payments Corporation of India (NPCI) operates the UPI infrastructure in India. | भारत में UPI प्रणाली का संचालन National Payments Corporation of India (NPCI) करता है।"
    },
    {
      "q": "Find the compound interest on ₹1,000 at 10% per annum for 2 years. | ₹1,000 पर 10% वार्षिक दर से 2 वर्ष का चक्रवृद्धि ब्याज?",
      "o": [
        "₹200",
        "₹210",
        "₹220",
        "₹240"
      ],
      "a": 1,
      "e": "Compound amount = P(1 + r/100)^n = 1,000 × (1.1)^2 = ₹1,210. Compound interest = ₹1,210 − ₹1,000 = ₹210. | मिश्रधन = 1,000×(1.1)^2 = ₹1,210। चक्रवृद्धि ब्याज = ₹1,210−₹1,000 = ₹210।"
    },
    {
      "q": "Amount is ₹12,100 after 2 years at 10% compound interest. Principal? | 10% चक्रवृद्धि ब्याज से 2 वर्ष बाद राशि ₹12,100। मूलधन?",
      "o": [
        "₹9,000",
        "₹10,000",
        "₹10,500",
        "₹11,000"
      ],
      "a": 1,
      "e": "At 10% compound interest for 2 years, amount factor = 1.1² = 1.21. Principal = ₹12,100 ÷ 1.21 = ₹10,000. | 10% दर पर 2 वर्ष का गुणक 1.1² = 1.21 है। मूलधन = ₹12,100÷1.21 = ₹10,000।"
    },
    {
      "q": "Milk:water = 7:3. Some mixture is removed and replaced with water. Milk quantity will? | दूध:पानी = 7:3। मिश्रण निकालकर पानी भरने पर दूध की मात्रा?",
      "o": [
        "Increase",
        "Decrease",
        "Remain same",
        "Double"
      ],
      "a": 1,
      "e": "When a portion of a milk-water mixture is removed, milk is also removed. Replacing it with pure water reduces the amount and proportion of milk. | दूध-पानी के मिश्रण का कुछ भाग निकालने पर दूध भी निकलता है। उसकी जगह शुद्ध पानी भरने से दूध की मात्रा घटती है।"
    },
    {
      "q": "Find missing number: 6, 13, 27, 55, __ | रिक्त संख्या?",
      "o": [
        "101",
        "109",
        "111",
        "115"
      ],
      "a": 2,
      "e": "The pattern is ×2 + 1: 6×2+1=13, 13×2+1=27, and 27×2+1=55. So the next number is 55×2+1=111. | क्रम ×2+1 का है: 6 से 13, 13 से 27 और 27 से 55। अगली संख्या 55×2+1 = 111 होगी।"
    },
    {
      "q": "Some banks are digital. All digital services require security. Which follows? | कुछ बैंक डिजिटल हैं। सभी डिजिटल सेवाओं में सुरक्षा जरूरी है। क्या निष्कर्ष है?",
      "o": [
        "Some banks' digital services require security",
        "All banks are digital",
        "No bank is digital",
        "All secure services are banks"
      ],
      "a": 0,
      "e": "Some banks are digital, and all digital services require security. Therefore, the digital services of those banks require security. The other options make claims not supported by the statements. | कुछ बैंक डिजिटल हैं और सभी डिजिटल सेवाओं में सुरक्षा जरूरी है। इसलिए उन बैंकों की डिजिटल सेवाओं में सुरक्षा जरूरी होगी। अन्य विकल्प दिए गए कथनों से सिद्ध नहीं होते।"
    },
    {
      "q": "Choose the correct sentence. | सही वाक्य चुनें।",
      "o": [
        "Neither of the answers are correct.",
        "Neither of the answers is correct.",
        "Neither answers is correct.",
        "Neither answer are correct."
      ],
      "a": 1,
      "e": "'Neither' is singular when referring to two items individually, so it takes the singular verb 'is'. The correct sentence is 'Neither of the answers is correct.' | दो में से किसी एक के लिए 'Neither' के साथ singular verb 'is' आता है। इसलिए सही वाक्य 'Neither of the answers is correct.' है।"
    },
    {
      "q": "800 employees; 35% are women. Number of men? | 800 कर्मचारी; 35% महिलाएँ। पुरुष कितने?",
      "o": [
        "480",
        "500",
        "520",
        "540"
      ],
      "a": 2,
      "e": "Women are 35%, so men are 100%−35%=65%. Number of men = 800×65/100 = 520. | महिलाएँ 35% हैं, इसलिए पुरुष 65% हैं। पुरुषों की संख्या = 800×65/100 = 520।"
    },
    {
      "q": "Which organisation provides central clearing and settlement for NETC FASTag transactions? | NETC FASTag लेन-देन का केंद्रीय क्लियरिंग और सेटलमेंट कौन करता है?",
      "o": [
        "NPCI",
        "NHAI",
        "UIDAI",
        "TRAI"
      ],
      "a": 0,
      "e": "NPCI operates the National Electronic Toll Collection (NETC) system and provides the central clearing and settlement framework for FASTag transactions. | NPCI, National Electronic Toll Collection (NETC) प्रणाली चलाता है और FASTag लेन-देन के केंद्रीय क्लियरिंग व सेटलमेंट की व्यवस्था करता है।"
    },
    {
      "q": "Boat goes 30 km downstream in 2h and upstream in 3h. Stream speed? | नाव 30 किमी धारा के साथ 2 घंटे और विपरीत 3 घंटे में जाती है। धारा की गति?",
      "o": [
        "2 km/h",
        "2.5 km/h",
        "3 km/h",
        "5 km/h"
      ],
      "a": 1,
      "e": "Downstream speed = 30÷2 = 15 km/h; upstream speed = 30÷3 = 10 km/h. Stream speed = (15−10)÷2 = 2.5 km/h. | धारा के साथ गति = 30÷2 = 15 km/h और विपरीत गति = 30÷3 = 10 km/h। धारा की गति = (15−10)÷2 = 2.5 km/h।"
    },
    {
      "q": "Antonym of 'Abundant'. | 'Abundant' का विलोम?",
      "o": [
        "Plentiful",
        "Sufficient",
        "Scarce",
        "Ample"
      ],
      "a": 2,
      "e": "'Abundant' means plentiful or available in large quantity. Its opposite is 'Scarce', meaning limited or insufficient. | 'Abundant' का अर्थ प्रचुर मात्रा में होना है। इसका विलोम 'Scarce' है, जिसका अर्थ कमी या सीमित मात्रा है।"
    },
    {
      "q": "Selling price is 125% of cost price. Profit percentage? | विक्रय मूल्य, क्रय मूल्य का 125% है। लाभ प्रतिशत?",
      "o": [
        "20%",
        "22%",
        "25%",
        "30%"
      ],
      "a": 2,
      "e": "Profit = selling price − cost price. If selling price is 125% of cost price, the excess over cost price is 25%. Therefore, profit percentage is 25%. | लाभ = विक्रय मूल्य − क्रय मूल्य। विक्रय मूल्य क्रय मूल्य का 125% है, यानी 25% अधिक। इसलिए लाभ प्रतिशत 25% है।"
    },
    {
      "q": "The full form of NPA in banking is: | बैंकिंग में NPA का पूरा नाम है:",
      "o": [
        "Net Profit Account",
        "Non-Performing Asset",
        "National Payment Access",
        "New Personal Account"
      ],
      "a": 1,
      "e": "NPA means Non-Performing Asset. / NPA का अर्थ Non-Performing Asset है।"
    },
    {
      "q": "A 25% discount on ₹2,400 gives a selling price of: | ₹2,400 पर 25% छूट के बाद विक्रय मूल्य?",
      "o": [
        "₹1,600",
        "₹1,700",
        "₹1,800",
        "₹1,900"
      ],
      "a": 2,
      "e": "2400 × 75/100 = ₹1,800. / 2400 × 75/100 = ₹1,800।"
    },
    {
      "q": "Which rate is the rate at which RBI lends short-term funds to banks against eligible securities? | पात्र प्रतिभूतियों के बदले RBI बैंकों को अल्पकालीन धन जिस दर पर देता है?",
      "o": [
        "Repo rate",
        "Reverse repo rate",
        "Bank deposit rate",
        "Savings rate"
      ],
      "a": 0,
      "e": "The repo rate is the rate at which RBI lends to banks against securities. / रेपो दर पर RBI प्रतिभूतियों के बदले बैंकों को ऋण देता है।"
    },
    {
      "q": "If A:B = 4:7 and total is 990, B's share is: | A:B = 4:7 और कुल 990 है, तो B का हिस्सा?",
      "o": [
        "360",
        "540",
        "630",
        "700"
      ],
      "a": 2,
      "e": "B's share = 990 × 7/11 = 630. / B का हिस्सा = 990 × 7/11 = 630।"
    },
    {
      "q": "A can complete a task in 15 days and B in 10 days. Together they take: | A काम 15 दिन और B 10 दिन में करता है। दोनों मिलकर कितना समय लेंगे?",
      "o": [
        "5 days",
        "6 days",
        "7 days",
        "8 days"
      ],
      "a": 1,
      "e": "A’s one-day work is 1/15 and B’s is 1/10. Together: 1/15 + 1/10 = 1/6 of the task per day, so they finish in 6 days. | A का एक दिन का काम 1/15 और B का 1/10 है। दोनों मिलकर प्रतिदिन 1/15 + 1/10 = 1/6 काम करते हैं, इसलिए पूरा काम 6 दिन में होगा।"
    },
    {
      "q": "What does CRR stand for in banking? | बैंकिंग में CRR का पूरा नाम क्या है?",
      "o": [
        "Cash Reserve Ratio / नकद आरक्षित अनुपात",
        "Credit Risk Rating / क्रेडिट जोखिम रेटिंग",
        "Current Repo Rate / वर्तमान रेपो दर",
        "Capital Return Ratio / पूँजी प्रतिफल अनुपात"
      ],
      "a": 0,
      "e": "CRR stands for Cash Reserve Ratio. Banks maintain a prescribed cash balance with the Reserve Bank of India as a proportion of their net demand and time liabilities. / CRR का अर्थ Cash Reserve Ratio है। बैंक अपनी शुद्ध माँग और समय देनदारियों के अनुपात में निर्धारित नकद शेष RBI के पास रखते हैं।"
    },
    {
      "q": "Which institution regulates insurance companies in India? | भारत में बीमा कंपनियों का नियमन कौन करता है?",
      "o": [
        "SEBI",
        "RBI",
        "IRDAI",
        "NABARD"
      ],
      "a": 2,
      "e": "The Insurance Regulatory and Development Authority of India (IRDAI) regulates and supervises the insurance sector in India. | भारतीय बीमा विनियामक और विकास प्राधिकरण (IRDAI) भारत के बीमा क्षेत्र का नियमन और पर्यवेक्षण करता है।"
    },
    {
      "q": "If 40% of a number is 180, the number is: | किसी संख्या का 40% = 180 है। संख्या?",
      "o": [
        "400",
        "425",
        "450",
        "475"
      ],
      "a": 2,
      "e": "40% of the number is 180. Therefore, the number = 180 ÷ 0.40 = 450. | संख्या का 40% = 180 है। इसलिए संख्या = 180 ÷ 0.40 = 450 होगी।"
    },
    {
      "q": "Choose the word opposite in meaning to 'Candid'. | 'Candid' का विलोम चुनें।",
      "o": [
        "Frank / स्पष्टवादी",
        "Honest / ईमानदार",
        "Deceitful / कपटी",
        "Open / खुला"
      ],
      "a": 2,
      "e": "Candid means truthful, frank or open. “Deceitful” means dishonest or misleading, so it is the opposite. | Candid का अर्थ स्पष्टवादी, सच्चा या खुला होता है। Deceitful का अर्थ कपटी या धोखेबाज़ है, इसलिए यह विलोम है।"
    },
    {
      "q": "A train 150 m long crosses a 250 m platform in 20 seconds. Speed is: | 150 मीटर ट्रेन 250 मीटर प्लेटफॉर्म 20 सेकंड में पार करती है। गति?",
      "o": [
        "54 km/h",
        "60 km/h",
        "72 km/h",
        "90 km/h"
      ],
      "a": 2,
      "e": "Total distance = train length + platform length = 150+250 = 400 m. Speed = 400÷20 = 20 m/s = 72 km/h. / कुल दूरी 150+250=400 मीटर; गति 400÷20=20 मीटर/सेकंड = 72 किमी/घंटा।"
    },
    {
      "q": "The ratio of A:B is 5:7 and their sum is 96. B is: | A:B = 5:7 और योग 96 है। B कितना है?",
      "o": [
        "40",
        "48",
        "56",
        "60"
      ],
      "a": 2,
      "e": "Add the ratio parts, find the value of one part, then multiply by the required number of parts. Correct answer: 56. | अनुपात के भाग जोड़ें, एक भाग का मान निकालें और आवश्यक भागों से गुणा करें। सही उत्तर: 56।"
    },
    {
      "q": "What does CRAR stand for in banking? | बैंकिंग में CRAR का पूरा नाम क्या है?",
      "o": [
        "Credit Risk Assessment Ratio",
        "Capital to Risk-Weighted Assets Ratio",
        "Cash Reserve Allocation Rate",
        "Capital Return and Reserve"
      ],
      "a": 1,
      "e": "CRAR stands for Capital to Risk-Weighted Assets Ratio. It measures a bank's regulatory capital in relation to its risk-weighted assets. / CRAR का पूरा नाम Capital to Risk-Weighted Assets Ratio है। यह बैंक की नियामक पूँजी की तुलना जोखिम-भारित परिसंपत्तियों से करता है।"
    },
    {
      "q": "A shopkeeper marks an item 25% above cost and gives 10% discount. Profit is: | वस्तु पर लागत से 25% अधिक अंकित कर 10% छूट दी। लाभ प्रतिशत?",
      "o": [
        "10%",
        "12.5%",
        "15%",
        "17.5%"
      ],
      "a": 1,
      "e": "Let cost price be 100. Marked price = 125; after 10% discount, selling price = 125×0.9 = 112.5. Profit = 12.5%. / लागत 100 मानें। अंकित मूल्य 125 और 10% छूट के बाद विक्रय मूल्य 112.5 है; लाभ 12.5% है।"
    },
    {
      "q": "Which body supervises securities markets in India? | भारत में प्रतिभूति बाजार की निगरानी कौन करता है?",
      "o": [
        "RBI",
        "SEBI",
        "IRDAI",
        "PFRDA"
      ],
      "a": 1,
      "e": "SEBI regulates India's securities market, protects investors and promotes orderly market development. Correct answer: SEBI. | SEBI भारत के प्रतिभूति बाजार का नियमन करता है, निवेशकों की रक्षा करता है और बाजार के व्यवस्थित विकास को बढ़ावा देता है। सही उत्तर: SEBI।"
    },
    {
      "q": "What is the full form of RTGS? | RTGS का पूरा नाम क्या है?",
      "o": [
        "Real Time Gross Settlement / रियल टाइम ग्रॉस सेटलमेंट",
        "Rapid Transfer Gateway Service",
        "Reserve Transaction Guarantee System",
        "Real Transfer General Service"
      ],
      "a": 0,
      "e": "RTGS stands for Real Time Gross Settlement, an electronic funds transfer system that settles transactions individually in real time. / RTGS का पूरा नाम Real Time Gross Settlement है; इसमें लेन-देन का निपटान वास्तविक समय में अलग-अलग होता है।"
    },
    {
      "q": "If x:y=3:4 and y:z=2:5, then x:z is: | यदि x:y=3:4 और y:z=2:5, तो x:z क्या होगा?",
      "o": [
        "3:10",
        "6:20",
        "3:5",
        "4:5"
      ],
      "a": 0,
      "e": "Match the common y part: scale 2:5 by 2 to make y:z=4:10. Since x:y=3:4, x:z=3:10. Correct answer: 3:10. | y का भाग समान करें: 2:5 को 2 से गुणा करके y:z=4:10 करें। x:y=3:4 से x:z=3:10 मिलता है। सही उत्तर: 3:10।"
    },
    {
      "q": "The headquarters of the World Bank is in: | विश्व बैंक का मुख्यालय कहाँ है?",
      "o": [
        "London",
        "Washington, D.C.",
        "Paris",
        "New York"
      ],
      "a": 1,
      "e": "The World Bank Group is headquartered in Washington, D.C., United States. Correct answer: Washington, D.C.. | विश्व बैंक समूह का मुख्यालय वॉशिंगटन, डी.सी., अमेरिका में है। सही उत्तर: Washington, D.C.।"
    },
    {
      "q": "Which account is generally used for frequent business transactions? | नियमित व्यावसायिक लेनदेन के लिए सामान्यतः कौन-सा खाता होता है?",
      "o": [
        "Fixed deposit",
        "Current account",
        "Recurring deposit",
        "PPF"
      ],
      "a": 1,
      "e": "A current account is designed for frequent business transactions and regular deposits and withdrawals; fees and interest depend on the bank. Correct answer: Current account. | चालू खाता बार-बार व्यावसायिक लेन-देन, जमा और निकासी के लिए बनाया गया है। शुल्क और ब्याज बैंक पर निर्भर करते हैं। सही उत्तर: Current account।"
    },
    {
      "q": "A value rises from 400 to 460. Percentage increase is: | मान 400 से 460 हुआ। प्रतिशत वृद्धि कितनी है?",
      "o": [
        "10%",
        "12%",
        "15%",
        "20%"
      ],
      "a": 2,
      "e": "Increase = 460−400 = 60. Percentage increase = (60÷400)×100 = 15%. / वृद्धि = 460−400 = 60। प्रतिशत वृद्धि = (60÷400)×100 = 15%।"
    },
    {
      "q": "The policy repo rate in India is decided by which body? | भारत में पॉलिसी रेपो रेट कौन-सी संस्था तय करती है?",
      "o": [
        "SEBI Board",
        "Monetary Policy Committee",
        "Finance Commission",
        "NITI Aayog"
      ],
      "a": 1,
      "e": "The Reserve Bank of India's Monetary Policy Committee (MPC) determines the policy repo rate under the monetary-policy framework. / RBI की मौद्रिक नीति समिति (MPC) मौद्रिक नीति ढाँचे के तहत पॉलिसी रेपो दर तय करती है।"
    },
    {
      "q": "A sum of ₹5,000 earns 8% simple interest for 1 year. Interest is: | ₹5,000 पर 8% वार्षिक साधारण ब्याज 1 वर्ष का कितना होगा?",
      "o": [
        "₹300",
        "₹350",
        "₹400",
        "₹450"
      ],
      "a": 2,
      "e": "Interest = (5,000×8×1)÷100 = ₹400. / ब्याज = (5,000×8×1)÷100 = ₹400।"
    },
    {
      "q": "Which financial statement shows a company's assets and liabilities? | कंपनी की संपत्ति और देनदारियाँ कौन-सा वित्तीय विवरण दिखाता है?",
      "o": [
        "Cash memo",
        "Balance sheet",
        "Invoice",
        "Passbook"
      ],
      "a": 1,
      "e": "A balance sheet reports a company's assets, liabilities and shareholders' equity as at a particular date. / बैलेंस शीट किसी निश्चित तारीख पर कंपनी की संपत्तियाँ, देनदारियाँ और शेयरधारकों की इक्विटी दिखाती है।"
    },
    {
      "q": "Choose the word closest in meaning to 'Mitigate'. | 'Mitigate' के निकट अर्थ वाला शब्द चुनें।",
      "o": [
        "Worsen / बिगाड़ना",
        "Alleviate / कम करना",
        "Intensify / तीव्र करना",
        "Provoke / उकसाना"
      ],
      "a": 1,
      "e": "Mitigate means to make something less severe or harmful; alleviate is a close synonym. / Mitigate का अर्थ किसी चीज़ की गंभीरता या हानि कम करना है; Alleviate इसका निकट समानार्थी है।"
    },
    {
      "q": "A marked price is ₹2,000 and discount is 15%. Find the selling price. | अंकित मूल्य ₹2,000 और छूट 15% है। विक्रय मूल्य ज्ञात करें।",
      "o": [
        "₹1,600",
        "₹1,650",
        "₹1,700",
        "₹1,750"
      ],
      "a": 2,
      "e": "Discount = ₹300; selling price = ₹2,000 − ₹300 = ₹1,700. / छूट ₹300; विक्रय मूल्य ₹1,700।"
    },
    {
      "q": "What does KYC stand for in banking? | बैंकिंग में KYC का पूरा नाम क्या है?",
      "o": [
        "Know Your Customer",
        "Keep Your Cash",
        "Know Your Credit",
        "Key Yield Certificate"
      ],
      "a": 0,
      "e": "KYC means Know Your Customer, a customer identity verification process. / KYC का अर्थ Know Your Customer है, यानी ग्राहक की पहचान सत्यापन प्रक्रिया।"
    },
    {
      "q": "A sum of ₹10,000 earns 8% compound interest annually for 2 years. Amount is: | ₹10,000 पर 8% वार्षिक चक्रवृद्धि ब्याज से 2 वर्ष बाद राशि?",
      "o": [
        "₹11,600",
        "₹11,664",
        "₹11,800",
        "₹12,000"
      ],
      "a": 1,
      "e": "Amount = 10,000 × 1.08² = ₹11,664. / राशि = 10,000 × 1.08² = ₹11,664।"
    },
    {
      "q": "Which body insures eligible bank deposits in India? | भारत में पात्र बैंक जमा का बीमा कौन-सी संस्था करती है?",
      "o": [
        "SEBI",
        "DICGC",
        "IRDAI",
        "NSE"
      ],
      "a": 1,
      "e": "DICGC provides deposit insurance subject to applicable rules and limits. / DICGC लागू नियमों और सीमाओं के अनुसार जमा बीमा देता है।"
    },
    {
      "q": "A and B share profit in the ratio 4:5. If total profit is ₹18,000, B's share is: | A और B लाभ 4:5 में बाँटते हैं। कुल लाभ ₹18,000 है। B का हिस्सा?",
      "o": [
        "₹8,000",
        "₹9,000",
        "₹10,000",
        "₹12,000"
      ],
      "a": 2,
      "e": "B receives 5/9 × 18,000 = ₹10,000. / B का हिस्सा 5/9 × 18,000 = ₹10,000।"
    },
    {
      "q": "What does CASA stand for in banking? | बैंकिंग में CASA का पूरा नाम क्या है?",
      "o": [
        "Cash and Savings Arrangement / कैश एंड सेविंग्स अरेंजमेंट",
        "Current Account and Savings Account / चालू खाता और बचत खाता",
        "Credit and Salary Account / क्रेडिट और वेतन खाता",
        "Customer Asset Security Agreement / ग्राहक संपत्ति सुरक्षा समझौता"
      ],
      "a": 1,
      "e": "CASA stands for Current Account and Savings Account; banks use the term for deposits held in these two types of accounts. / CASA का अर्थ Current Account और Savings Account है; बैंक इन दोनों प्रकार के खातों में जमा राशि के लिए इस शब्द का उपयोग करते हैं।"
    },
    {
      "q": "Which market deals mainly in newly issued securities? | नए जारी किए गए प्रतिभूति-पत्रों का कारोबार मुख्यतः किस बाजार में होता है?",
      "o": [
        "Primary market / प्राथमिक बाजार",
        "Secondary market / द्वितीयक बाजार",
        "Commodity market / जिंस बाजार",
        "Money exchange / मुद्रा विनिमय"
      ],
      "a": 0,
      "e": "The primary market is where new securities are issued to investors. / प्राथमिक बाजार में नई प्रतिभूतियाँ निवेशकों को जारी की जाती हैं।"
    }
  ],
  "sbiClerkQuestions": [
    {
      "q": "What is 15% of 800? | 800 का 15% कितना है?",
      "o": [
        "100",
        "110",
        "120",
        "130"
      ],
      "a": 2,
      "e": "15% of 800 = (15/100) × 800 = 120. | 800 का 15% = (15/100)×800 = 120।"
    },
    {
      "q": "Find the odd one out. | अलग विकल्प चुनें।",
      "o": [
        "Rupee",
        "Dollar",
        "Euro",
        "Kilogram"
      ],
      "a": 3,
      "e": "Rupee, Dollar, and Euro are currencies, while Kilogram is a unit of mass. Therefore, Kilogram is the odd one out. | रुपया, डॉलर और यूरो मुद्राएँ हैं, जबकि किलोग्राम द्रव्यमान की इकाई है। इसलिए किलोग्राम अलग है।"
    },
    {
      "q": "A sum of ₹3,000 is divided in the ratio 2:3. Larger share? | ₹3,000 को 2:3 में बाँटा गया। बड़ा हिस्सा?",
      "o": [
        "₹1,200",
        "₹1,500",
        "₹1,800",
        "₹2,000"
      ],
      "a": 2,
      "e": "Total ratio parts = 2+3 = 5. Larger share = 3/5 × ₹3,000 = ₹1,800. | अनुपात के कुल भाग 2+3=5 हैं। बड़ा हिस्सा = 3/5×₹3,000 = ₹1,800।"
    },
    {
      "q": "Which is the central bank of India? | भारत का केंद्रीय बैंक कौन-सा है?",
      "o": [
        "SBI",
        "RBI",
        "PNB",
        "Bank of Baroda"
      ],
      "a": 1,
      "e": "The Reserve Bank of India (RBI) is India's central bank. It regulates monetary policy and supervises the banking system. | भारतीय रिज़र्व बैंक (RBI) भारत का केंद्रीय बैंक है। यह मौद्रिक नीति और बैंकिंग व्यवस्था की निगरानी करता है।"
    },
    {
      "q": "Choose the antonym of 'Scarce'. | 'Scarce' का विलोम चुनें।",
      "o": [
        "Rare",
        "Limited",
        "Abundant",
        "Short"
      ],
      "a": 2,
      "e": "'Scarce' means limited or in short supply. Its opposite is 'Abundant', meaning plentiful or available in large quantity. | 'Scarce' का अर्थ कम या सीमित मात्रा में होना है। इसका विलोम 'Abundant' है, जिसका अर्थ प्रचुर मात्रा में होना है।"
    },
    {
      "q": "If 9 workers complete a task in 8 days, how many worker-days are required? | 9 मजदूर 8 दिन में काम करें तो कुल मजदूर-दिन?",
      "o": [
        "64",
        "72",
        "81",
        "90"
      ],
      "a": 1,
      "e": "Worker-days = number of workers × number of days = 9 × 8 = 72 worker-days. | मजदूर-दिन = मजदूरों की संख्या × दिनों की संख्या = 9×8 = 72 मजदूर-दिन।"
    },
    {
      "q": "Complete the series: AZ, BY, CX, DW, __ | श्रेणी पूरी करें।",
      "o": [
        "EV",
        "EU",
        "FV",
        "EX"
      ],
      "a": 0,
      "e": "In the first letters, the sequence moves forward: A, B, C, D, so next is E. In the second letters, it moves backward: Z, Y, X, W, so next is V. Hence, EV. | पहले अक्षर A, B, C, D के क्रम में आगे बढ़ते हैं, अगला E है। दूसरे अक्षर Z, Y, X, W के क्रम में पीछे जाते हैं, अगला V है। इसलिए EV।"
    },
    {
      "q": "Which card allows cash withdrawal from an ATM? | ATM से नकद निकालने के लिए सामान्यतः कौन-सा कार्ड उपयोग होता है?",
      "o": [
        "Debit card",
        "Visiting card",
        "PAN card",
        "Identity card"
      ],
      "a": 0,
      "e": "A debit card is linked to a bank account and generally allows the account holder to withdraw available funds from an ATM. | Debit Card बैंक खाते से जुड़ा होता है और सामान्यतः ATM से खाते में उपलब्ध राशि निकालने के लिए उपयोग किया जाता है।"
    },
    {
      "q": "A product marked ₹1,000 is sold at 10% discount. Selling price? | ₹1,000 अंकित मूल्य पर 10% छूट के बाद विक्रय मूल्य?",
      "o": [
        "₹800",
        "₹850",
        "₹900",
        "₹950"
      ],
      "a": 2,
      "e": "Discount = 10% of ₹1,000 = ₹100. Selling price = marked price − discount = ₹1,000−₹100 = ₹900. | छूट = ₹1,000 का 10% = ₹100। विक्रय मूल्य = ₹1,000−₹100 = ₹900।"
    },
    {
      "q": "Which day is observed as World Savings Day in India? | भारत में विश्व बचत दिवस कब मनाया जाता है?",
      "o": [
        "30 October",
        "31 October",
        "1 November",
        "15 August"
      ],
      "a": 0,
      "e": "In India, World Savings Day is observed on 30 October. Internationally, World Savings Day is commonly observed on 31 October. | भारत में विश्व बचत दिवस 30 अक्टूबर को मनाया जाता है। अंतरराष्ट्रीय स्तर पर यह सामान्यतः 31 अक्टूबर को मनाया जाता है।"
    },
    {
      "q": "₹5,000 at 8% simple interest for 3 years. Amount? | ₹5,000 पर 8% साधारण ब्याज से 3 वर्ष बाद राशि?",
      "o": [
        "₹5,800",
        "₹6,000",
        "₹6,200",
        "₹6,400"
      ],
      "a": 2,
      "e": "Simple interest = (P×R×T)/100 = (5,000×8×3)/100 = ₹1,200. Amount = principal + interest = ₹5,000+₹1,200 = ₹6,200. | साधारण ब्याज = (5,000×8×3)/100 = ₹1,200। कुल राशि = ₹5,000+₹1,200 = ₹6,200।"
    },
    {
      "q": "Find next term: 1, 4, 9, 16, 25, __ | अगला पद?",
      "o": [
        "30",
        "32",
        "36",
        "49"
      ],
      "a": 2,
      "e": "The terms are consecutive perfect squares: 1², 2², 3², 4², 5². The next term is 6² = 36. | ये क्रमशः पूर्ण वर्ग हैं: 1², 2², 3², 4², 5²। अगला पद 6² = 36 है।"
    },
    {
      "q": "Ravi is 12th from left and 18th from right. Total people? | रवि बाएँ से 12वें और दाएँ से 18वें स्थान पर है। कुल लोग?",
      "o": [
        "28",
        "29",
        "30",
        "31"
      ],
      "a": 1,
      "e": "Total people = position from left + position from right − 1, because Ravi is counted from both sides. Total = 12+18−1 = 29. | कुल लोग = बाएँ से स्थान + दाएँ से स्थान − 1, क्योंकि रवि दोनों ओर गिना गया है। कुल = 12+18−1 = 29।"
    },
    {
      "q": "She is good ____ mathematics. | She is good ____ mathematics.",
      "o": [
        "in",
        "at",
        "on",
        "for"
      ],
      "a": 1,
      "e": "The correct expression is 'good at' when describing skill or ability in a subject. Hence, 'She is good at mathematics.' | किसी विषय में योग्यता बताने के लिए 'good at' प्रयोग होता है। इसलिए सही वाक्य है: 'She is good at mathematics.'"
    },
    {
      "q": "A completes a task in 8 days. Work done in one day? | A काम 8 दिन में करता है। एक दिन का काम?",
      "o": [
        "1/6",
        "1/7",
        "1/8",
        "1/9"
      ],
      "a": 2,
      "e": "If A completes the whole task in 8 days, the one-day work is 1/8 of the total work, assuming a constant work rate. | यदि A पूरा काम 8 दिन में करता है, तो समान गति मानने पर एक दिन का काम कुल काम का 1/8 होगा।"
    },
    {
      "q": "Which organisation operates Aadhaar? | आधार का संचालन कौन करता है?",
      "o": [
        "UIDAI",
        "NPCI",
        "NABARD",
        "IRDAI"
      ],
      "a": 0,
      "e": "UIDAI is the statutory authority responsible for Aadhaar enrolment and administration. Correct answer: UIDAI. | UIDAI आधार नामांकन और प्रशासन के लिए जिम्मेदार वैधानिक संस्था है। सही उत्तर: UIDAI।"
    },
    {
      "q": "3 pencils cost ₹18. Cost of 8 pencils? | 3 पेंसिल ₹18 की हैं। 8 पेंसिल की कीमत?",
      "o": [
        "₹36",
        "₹42",
        "₹48",
        "₹54"
      ],
      "a": 2,
      "e": "One pencil costs ₹18 ÷ 3 = ₹6. Therefore 8 pencils cost 8 × ₹6 = ₹48. / एक पेंसिल की कीमत ₹18 ÷ 3 = ₹6 है। 8 पेंसिल की कीमत 8 × ₹6 = ₹48 होगी।"
    },
    {
      "q": "Synonym of 'Brief'. | 'Brief' का समानार्थी?",
      "o": [
        "Lengthy",
        "Concise",
        "Unclear",
        "Distant"
      ],
      "a": 1,
      "e": "Brief means short or concise; concise describes something expressed in few words, so it is the closest synonym. Correct answer: Concise. | Brief का अर्थ संक्षिप्त है। Concise का अर्थ कम शब्दों में बात कहना है, इसलिए यही सही समानार्थी है। सही उत्तर: Concise।"
    },
    {
      "q": "A clock is 10 minutes slow at 8 a.m. and loses 5 minutes per hour. At 11 a.m. it shows? | घड़ी 8 बजे 10 मिनट पीछे है और हर घंटे 5 मिनट पीछे होती है। 11 बजे क्या दिखाएगी?",
      "o": [
        "10:35",
        "10:40",
        "10:45",
        "10:50"
      ],
      "a": 0,
      "e": "From 8 to 11 a.m. is 3 hours, so it loses another 3×5=15 minutes. Add the initial 10-minute delay: total delay is 25 minutes, so it shows 10:35. Correct answer: 10:35. | सुबह 8 से 11 बजे तक 3 घंटे में 3×5=15 मिनट और पीछे होगी। शुरुआती 10 मिनट जोड़कर कुल 25 मिनट पीछे, इसलिए 10:35 दिखेगा। सही उत्तर: 10:35।"
    },
    {
      "q": "Safest internet banking practice? | इंटरनेट बैंकिंग की सबसे सुरक्षित आदत?",
      "o": [
        "Share OTP with callers",
        "Use public Wi-Fi for transfers",
        "Enable two-factor authentication",
        "Reuse one password everywhere"
      ],
      "a": 2,
      "e": "Two-factor authentication and unique passwords add protection. Never share OTPs, PINs or passwords, even with someone claiming to be from a bank. Correct answer: Enable two-factor authentication. | Two-factor authentication और अलग पासवर्ड सुरक्षा बढ़ाते हैं। OTP, PIN या पासवर्ड किसी से साझा न करें, चाहे वह बैंक से होने का दावा करे। सही उत्तर: Enable two-factor authentication।"
    },
    {
      "q": "Which payment system is operated by NPCI for instant interbank transfers? | तुरंत बैंक-से-बैंक भुगतान के लिए NPCI की कौन-सी प्रणाली है?",
      "o": [
        "UPI",
        "SWIFT only",
        "Demat",
        "CIBIL"
      ],
      "a": 0,
      "e": "UPI enables instant payments through NPCI. / UPI, NPCI के माध्यम से तुरंत भुगतान करता है।"
    },
    {
      "q": "A bill of ₹1,500 is reduced by 10%. Amount payable? | ₹1,500 के बिल पर 10% की कमी हो तो देय राशि?",
      "o": [
        "₹1,250",
        "₹1,300",
        "₹1,350",
        "₹1,400"
      ],
      "a": 2,
      "e": "1500 × 90/100 = ₹1,350. / 1500 × 90/100 = ₹1,350।"
    },
    {
      "q": "Which document is commonly used as proof of identity and tax identification in India? | भारत में पहचान और कर पहचान के लिए कौन-सा दस्तावेज़ उपयोग होता है?",
      "o": [
        "PAN card",
        "Ration coupon only",
        "Library card",
        "Bus pass"
      ],
      "a": 0,
      "e": "PAN is primarily a tax-identification document. It may be used for identity verification where permitted, but it is not proof of residential address and does not replace an officially valid document when one is required. / PAN मुख्यतः कर पहचान दस्तावेज़ है। जहाँ अनुमति हो वहाँ पहचान सत्यापन में उपयोग हो सकता है, लेकिन यह आवासीय पते का प्रमाण नहीं है और जहाँ आधिकारिक वैध दस्तावेज़ आवश्यक हो वहाँ उसका विकल्प नहीं है।"
    },
    {
      "q": "A person deposits ₹12,000 and earns 5% simple interest for 1 year. Total amount? | ₹12,000 पर 5% साधारण ब्याज से 1 वर्ष बाद कुल राशि?",
      "o": [
        "₹12,400",
        "₹12,500",
        "₹12,600",
        "₹13,000"
      ],
      "a": 2,
      "e": "Interest = ₹600; amount = ₹12,600. / ब्याज ₹600; कुल राशि ₹12,600।"
    },
    {
      "q": "What is 22% of 450? | 450 का 22% कितना है?",
      "o": [
        "89",
        "94",
        "99",
        "104"
      ],
      "a": 2,
      "e": "English: 22% of 450 = (22/100) × 450 = 99, so option 3 is correct. Hindi: 450 का 22% = (22/100) × 450 = 99। इसलिए विकल्प 3 सही है।"
    },
    {
      "q": "A product marked at ₹1,200 is sold at 15% discount. Selling price is: | ₹1,200 अंकित मूल्य पर 15% छूट के बाद विक्रय मूल्य?",
      "o": [
        "₹980",
        "₹1,000",
        "₹1,020",
        "₹1,050"
      ],
      "a": 2,
      "e": "English: Discount = 15% of ₹1,200 = ₹180. Selling price = ₹1,200 − ₹180 = ₹1,020, so option 3 is correct. Hindi: छूट = ₹1,200 का 15% = ₹180। विक्रय मूल्य = ₹1,200 − ₹180 = ₹1,020। इसलिए विकल्प 3 सही है।"
    },
    {
      "q": "Which payment system is designed for immediate 24x7 bank transfers in India? | भारत में तत्काल 24x7 बैंक हस्तांतरण के लिए कौन-सी प्रणाली है?",
      "o": [
        "NEFT",
        "RTGS",
        "IMPS",
        "Cheque"
      ],
      "a": 2,
      "e": "English: IMPS (Immediate Payment Service) supports instant, round-the-clock interbank transfers in India. Therefore, option 3 is correct. Hindi: IMPS (Immediate Payment Service) भारत में तुरंत और 24×7 बैंक-से-बैंक धन हस्तांतरण की सुविधा देता है। इसलिए विकल्प 3 सही है।"
    },
    {
      "q": "Find the missing term: 3, 6, 12, 24, __ | रिक्त पद ज्ञात करें।",
      "o": [
        "36",
        "42",
        "48",
        "54"
      ],
      "a": 2,
      "e": "English: Each term is double the previous term: 3, 6, 12, 24, 48. Therefore, option 3 is correct. Hindi: हर अगली संख्या पिछली संख्या की दोगुनी है: 3, 6, 12, 24, 48। इसलिए विकल्प 3 सही है।"
    },
    {
      "q": "Choose the correct plural of 'analysis'. | 'Analysis' का सही बहुवचन चुनें।",
      "o": [
        "Analysises",
        "Analyses",
        "Analysis",
        "Analys"
      ],
      "a": 1,
      "e": "English: The plural of “analysis” is “analyses”; the spelling changes from -is to -es. Therefore, option 2 is correct. Hindi: “Analysis” का सही बहुवचन “Analyses” होता है। इसमें -is बदलकर -es हो जाता है। इसलिए विकल्प 2 सही है।"
    },
    {
      "q": "What is 35% of 600? | 600 का 35% कितना है?",
      "o": [
        "180",
        "200",
        "210",
        "240"
      ],
      "a": 2,
      "e": "35% of 600 = 600×35÷100 = 210. / 600 का 35% = 600×35÷100 = 210।"
    },
    {
      "q": "A sum of ₹4,000 earns 5% simple interest for 3 years. Amount is: | ₹4,000 पर 5% साधारण ब्याज से 3 वर्ष बाद राशि?",
      "o": [
        "₹4,400",
        "₹4,500",
        "₹4,600",
        "₹4,800"
      ],
      "a": 2,
      "e": "Interest = (4,000×5×3)÷100 = ₹600. Amount = ₹4,000+₹600 = ₹4,600. / ब्याज = (4,000×5×3)÷100 = ₹600। कुल राशि = ₹4,000+₹600 = ₹4,600।"
    },
    {
      "q": "Find the next term: 8, 16, 32, 64, __ | अगला पद ज्ञात करें।",
      "o": [
        "96",
        "112",
        "128",
        "144"
      ],
      "a": 2,
      "e": "Each term is multiplied by 2: 8, 16, 32, 64; next is 64×2=128. / हर पद को 2 से गुणा किया गया है; अगला 64×2=128 है।"
    },
    {
      "q": "Which of these is not a negotiable instrument? | इनमें से कौन परक्राम्य लिखत नहीं है?",
      "o": [
        "Cheque",
        "Bill of exchange",
        "Promissory note",
        "Aadhaar card"
      ],
      "a": 3,
      "e": "Aadhaar is an identity document, not a negotiable instrument. Examples of negotiable instruments include cheques, bills of exchange and promissory notes. Correct answer: Aadhaar card. | आधार पहचान दस्तावेज़ है, परक्राम्य लिखत नहीं। चेक, विनिमय-पत्र और वचन-पत्र परक्राम्य लिखतों के उदाहरण हैं। सही उत्तर: Aadhaar card।"
    },
    {
      "q": "What does ATM stand for? | ATM का पूरा नाम क्या है?",
      "o": [
        "Automated Teller Machine",
        "Automatic Transfer Mode",
        "Any Time Money",
        "Account Transaction Method"
      ],
      "a": 0,
      "e": "ATM stands for Automated Teller Machine. It allows customers to perform basic banking transactions electronically, such as cash withdrawal. / ATM का पूरा नाम Automated Teller Machine है। इससे ग्राहक नकद निकासी जैसे बैंकिंग लेन-देन कर सकते हैं।"
    },
    {
      "q": "If 20% of a number is 54, the number is: | किसी संख्या का 20% 54 है। संख्या?",
      "o": [
        "240",
        "250",
        "270",
        "300"
      ],
      "a": 2,
      "e": "Let the number be x. 0.20x=54, so x=54÷0.20=270. / संख्या x मानें। 0.20x=54, इसलिए x=54÷0.20=270।"
    },
    {
      "q": "Which payment system settles high-value bank transfers individually in real time? | कौन-सी भुगतान प्रणाली उच्च-मूल्य के बैंक हस्तांतरण का अलग-अलग वास्तविक समय में निपटान करती है?",
      "o": [
        "RTGS",
        "Demand draft only",
        "Cheque clearing only",
        "Passbook"
      ],
      "a": 0,
      "e": "RTGS means Real Time Gross Settlement: transfers are settled individually in real time, rather than in batches. Correct answer: RTGS. | RTGS का अर्थ Real Time Gross Settlement है। इसमें भुगतान बैच के बजाय अलग-अलग वास्तविक समय में निपटते हैं। सही उत्तर: RTGS।"
    },
    {
      "q": "Choose the correctly spelt word. | सही वर्तनी चुनें।",
      "o": [
        "Receive",
        "Recieve",
        "Receeve",
        "Receve"
      ],
      "a": 0,
      "e": "The correct spelling is “Receive”: R-E-C-E-I-V-E. In this word, “ei” follows “c”. / सही वर्तनी “Receive” है: R-E-C-E-I-V-E। इस शब्द में “c” के बाद “ei” आता है।"
    },
    {
      "q": "A person buys 5 items for ₹750. Average price per item is: | 5 वस्तुएँ ₹750 में खरीदीं। प्रति वस्तु औसत कीमत?",
      "o": [
        "₹125",
        "₹140",
        "₹150",
        "₹175"
      ],
      "a": 2,
      "e": "Average price per item = ₹750 ÷ 5 = ₹150. / प्रति वस्तु औसत कीमत = ₹750 ÷ 5 = ₹150।"
    },
    {
      "q": "Which institution issues currency notes in India, except the one-rupee note? | भारत में एक रुपये के नोट को छोड़कर अन्य नोट कौन जारी करता है?",
      "o": [
        "State Bank of India",
        "Reserve Bank of India",
        "Ministry of Finance only",
        "SEBI"
      ],
      "a": 1,
      "e": "The RBI issues banknotes except the ₹1 note. The Government of India issues the ₹1 note, which bears the Finance Secretary's signature. Correct answer: Reserve Bank of India. | RBI ₹1 के नोट को छोड़कर अन्य बैंकनोट जारी करता है। ₹1 का नोट भारत सरकार जारी करती है और उस पर वित्त सचिव के हस्ताक्षर होते हैं। सही उत्तर: Reserve Bank of India।"
    },
    {
      "q": "Which number is used for India's unified emergency response? | भारत में एकीकृत आपातकालीन सहायता के लिए कौन-सा नंबर है?",
      "o": [
        "100",
        "101",
        "108",
        "112"
      ],
      "a": 3,
      "e": "112 is India's single emergency response number for police, fire, health and other emergency assistance. / 112 भारत का एकीकृत आपातकालीन नंबर है, जिससे पुलिस, अग्निशमन, स्वास्थ्य और अन्य आपात सहायता मिलती है।"
    },
    {
      "q": "What is 12.5% of 800? | 800 का 12.5% कितना है?",
      "o": [
        "80",
        "90",
        "100",
        "120"
      ],
      "a": 2,
      "e": "12.5% = 1/8, so 800÷8 = 100. / 12.5% = 1/8, इसलिए 800÷8 = 100।"
    },
    {
      "q": "Which bank deposit allows a customer to deposit a fixed amount regularly, usually every month, for a chosen period? | किस बैंक जमा योजना में ग्राहक चुनी गई अवधि तक सामान्यतः हर महीने निश्चित राशि जमा करता है?",
      "o": [
        "Current Account / चालू खाता",
        "Fixed Deposit / सावधि जमा",
        "Recurring Deposit / आवर्ती जमा",
        "Savings Account / बचत खाता"
      ],
      "a": 2,
      "e": "A recurring deposit allows regular fixed instalments, commonly monthly, for a specified tenure. / आवर्ती जमा में निर्धारित अवधि तक नियमित निश्चित किस्तें, सामान्यतः मासिक, जमा की जाती हैं।"
    },
    {
      "q": "Choose the correctly spelt word. | सही वर्तनी चुनें।",
      "o": [
        "Acquisition",
        "Aquisition",
        "Acquisiton",
        "Acquisation"
      ],
      "a": 0,
      "e": "The correct spelling is “Acquisition”: A-C-Q-U-I-S-I-T-I-O-N. / सही वर्तनी “Acquisition” है: A-C-Q-U-I-S-I-T-I-O-N।"
    },
    {
      "q": "If 5 clerks process 100 forms in 4 hours, forms per clerk per hour are: | 5 क्लर्क 4 घंटे में 100 फॉर्म करते हैं, तो प्रति क्लर्क प्रति घंटे कितने फॉर्म?",
      "o": [
        "4",
        "5",
        "6",
        "8"
      ],
      "a": 1,
      "e": "Total clerk-hours = 5×4 = 20. Forms per clerk per hour = 100÷20 = 5. / कुल क्लर्क-घंटे = 5×4=20; प्रति क्लर्क प्रति घंटे फॉर्म = 100÷20=5।"
    },
    {
      "q": "An item bought for ₹800 is sold for ₹920. Find profit percentage. | ₹800 में खरीदी वस्तु ₹920 में बेची गई। लाभ प्रतिशत ज्ञात करें।",
      "o": [
        "10%",
        "12%",
        "15%",
        "20%"
      ],
      "a": 2,
      "e": "Profit = ₹120; profit % = 120 ÷ 800 × 100 = 15%. / लाभ ₹120; लाभ प्रतिशत 15% है।"
    },
    {
      "q": "What is the full form of IFSC used in electronic bank transfers? | इलेक्ट्रॉनिक बैंक हस्तांतरण में उपयोग होने वाले IFSC का पूरा नाम क्या है?",
      "o": [
        "Indian Financial System Code / इंडियन फाइनेंशियल सिस्टम कोड",
        "International Fund Settlement Code / इंटरनेशनल फंड सेटलमेंट कोड",
        "Indian Finance Security Certificate / इंडियन फाइनेंस सिक्योरिटी सर्टिफिकेट",
        "Interbank Financial Service Code / इंटरबैंक फाइनेंशियल सर्विस कोड"
      ],
      "a": 0,
      "e": "IFSC stands for Indian Financial System Code. It is an 11-character alphanumeric code that identifies a bank branch for electronic transfers. / IFSC का पूरा नाम Indian Financial System Code है। यह 11 अक्षरों/अंकों का कोड है जो इलेक्ट्रॉनिक हस्तांतरण के लिए बैंक शाखा की पहचान करता है।"
    },
    {
      "q": "What is 18% of 750? | 750 का 18% कितना है?",
      "o": [
        "125",
        "130",
        "135",
        "140"
      ],
      "a": 2,
      "e": "EN: 18% means 18/100. Therefore, 750 × 18/100 = 135. | HI: 18% का अर्थ 18/100 है। इसलिए 750 × 18/100 = 135।"
    },
    {
      "q": "Choose the correct preposition: He is responsible ___ the project. | सही पूर्वसर्ग चुनें: He is responsible ___ the project.",
      "o": [
        "for / के लिए",
        "to / को",
        "at / पर",
        "with / के साथ"
      ],
      "a": 0,
      "e": "The adjective 'responsible' is normally followed by the preposition 'for' when naming the duty or task. / किसी कार्य या जिम्मेदारी का उल्लेख करते समय adjective 'responsible' के बाद सामान्यतः preposition 'for' आता है।"
    },
    {
      "q": "Choose the correct verb: Neither of the two answers ___ correct. | सही क्रिया चुनें: Neither of the two answers ___ correct.",
      "o": [
        "is / है",
        "are / हैं",
        "were / थे",
        "have / हैं"
      ],
      "a": 0,
      "e": "'Neither' is treated as singular in this sentence, so it takes the singular verb 'is'. / इस वाक्य में 'Neither' एकवचन माना जाता है, इसलिए इसके साथ एकवचन क्रिया 'is' आती है।"
    },
    {
      "q": "Find the average of 16, 20, 24 and 28. | 16, 20, 24 और 28 का औसत ज्ञात करें।",
      "o": [
        "20",
        "21",
        "22",
        "23"
      ],
      "a": 2,
      "e": "Average = (16 + 20 + 24 + 28) ÷ 4 = 22. / औसत = 88 ÷ 4 = 22।"
    },
    {
      "q": "Which payment system processes electronic fund transfers in half-hourly batches and is available 24×7? | कौन-सी भुगतान प्रणाली 24×7 उपलब्ध रहते हुए इलेक्ट्रॉनिक धन हस्तांतरण आधे-आधे घंटे के बैच में करती है?",
      "o": [
        "RTGS",
        "NEFT",
        "IMPS",
        "UPI"
      ],
      "a": 1,
      "e": "NEFT processes transactions in half-hourly batches and is available round the clock throughout the year. / NEFT लेन-देन को आधे-आधे घंटे के बैच में संसाधित करता है और पूरे वर्ष 24×7 उपलब्ध रहता है।"
    }
  ],
  "sharedPracticeQuestions": [
    {
      "q": "If 3x=81, find x. | यदि 3x=81, तो x ज्ञात करें।",
      "o": [
        "21",
        "24",
        "27",
        "30"
      ],
      "a": 2,
      "e": "Divide both sides by 3: x = 81 ÷ 3 = 27. / दोनों पक्षों को 3 से भाग दें: x = 81 ÷ 3 = 27।"
    },
    {
      "q": "A number is divided by 8 and gives quotient 14 and remainder 3. Find the number. | किसी संख्या को 8 से भाग देने पर भागफल 14 और शेष 3 है। संख्या?",
      "o": [
        "112",
        "113",
        "115",
        "117"
      ],
      "a": 2,
      "e": "Dividend = divisor × quotient + remainder = 8×14+3 = 112+3 = 115. / भाज्य = भाजक × भागफल + शेषफल = 8×14+3 = 115।"
    },
    {
      "q": "The ratio 24:36 in simplest form is: | 24:36 का सरलतम रूप है:",
      "o": [
        "2:3",
        "3:4",
        "4:5",
        "5:6"
      ],
      "a": 0,
      "e": "Divide both terms of 24:36 by their greatest common divisor, 12: 24÷12 : 36÷12 = 2:3. / 24:36 के दोनों पदों को उनके महत्तम समापवर्तक 12 से भाग दें: 24÷12 : 36÷12 = 2:3।"
    },
    {
      "q": "A product costing ₹600 is sold for ₹690. Find profit percent. | ₹600 की वस्तु ₹690 में बेची गई। लाभ प्रतिशत?",
      "o": [
        "10%",
        "12%",
        "15%",
        "18%"
      ],
      "a": 2,
      "e": "Profit = ₹690−₹600 = ₹90. Profit percentage = (90÷600)×100 = 15%. / लाभ = ₹690−₹600 = ₹90। लाभ प्रतिशत = (90÷600)×100 = 15%।"
    },
    {
      "q": "Find the simple interest on ₹4,000 at 5% per year for 3 years. | ₹4,000 पर 5% वार्षिक दर से 3 वर्षों का साधारण ब्याज ज्ञात करें।",
      "o": [
        "₹400",
        "₹500",
        "₹600",
        "₹700"
      ],
      "a": 2,
      "e": "Simple Interest = (Principal × Rate × Time) ÷ 100 = (4,000 × 5 × 3) ÷ 100 = ₹600. / साधारण ब्याज = (मूलधन × दर × समय) ÷ 100 = (4,000 × 5 × 3) ÷ 100 = ₹600।"
    },
    {
      "q": "A car travels 240 km in 4 hours. Its average speed is: | कार 4 घंटे में 240 किमी चलती है। औसत गति?",
      "o": [
        "50 km/h",
        "55 km/h",
        "60 km/h",
        "65 km/h"
      ],
      "a": 2,
      "e": "Average speed = 240÷4 = 60 km/h. / औसत गति = 240÷4 = 60 किमी/घंटा।"
    },
    {
      "q": "If 5 workers finish a job in 12 days, 10 workers take (same efficiency): | 5 मजदूर काम 12 दिन में करते हैं, तो 10 मजदूर कितने दिन लेंगे?",
      "o": [
        "4",
        "5",
        "6",
        "8"
      ],
      "a": 2,
      "e": "For the same work and efficiency, workers × days is constant: 5×12=60 worker-days. With 10 workers, days = 60÷10 = 6. / समान काम में मजदूर × दिन स्थिर: 5×12=60; 10 मजदूरों के लिए 60÷10=6 दिन।"
    },
    {
      "q": "A 20% discount on ₹1,500 gives a selling price of: | ₹1,500 पर 20% छूट के बाद विक्रय मूल्य?",
      "o": [
        "₹1,100",
        "₹1,200",
        "₹1,250",
        "₹1,300"
      ],
      "a": 1,
      "e": "Discount = 20% of ₹1,500 = ₹300. Selling price = ₹1,500−₹300 = ₹1,200. / छूट = ₹1,500 का 20% = ₹300। विक्रय मूल्य = ₹1,500−₹300 = ₹1,200।"
    },
    {
      "q": "What is the square root of 2025? | 2025 का वर्गमूल क्या है?",
      "o": [
        "35",
        "40",
        "45",
        "50"
      ],
      "a": 2,
      "e": "45×45 = 2025, so √2025 = 45. / 45×45 = 2025, इसलिए √2025 = 45।"
    },
    {
      "q": "Find the next number: 6, 12, 24, 48, __ | अगली संख्या ज्ञात करें।",
      "o": [
        "72",
        "84",
        "96",
        "108"
      ],
      "a": 2,
      "e": "Each term doubles: 6×2=12, 12×2=24, 24×2=48; next is 48×2=96. / हर पद दोगुना है; अगला 48×2=96 है।"
    },
    {
      "q": "Which number is different: 16, 25, 36, 48, 64? | अलग संख्या चुनें।",
      "o": [
        "16",
        "25",
        "48",
        "64"
      ],
      "a": 2,
      "e": "16, 25, 36 and 64 are perfect squares (4², 5², 6² and 8²); 48 is not a perfect square. / 16, 25, 36 और 64 पूर्ण वर्ग हैं (4², 5², 6² और 8²), जबकि 48 पूर्ण वर्ग नहीं है।"
    },
    {
      "q": "If MONDAY is coded as NPOEBZ (each letter +1), SUNDAY is coded as: | प्रत्येक अक्षर को +1 करने पर SUNDAY का कोड?",
      "o": [
        "TVOEBZ",
        "TVNEBZ",
        "TVOFCA",
        "RTOCZX"
      ],
      "a": 0,
      "e": "Each letter is shifted one place forward: S→T, U→V, N→O, D→E, A→B, Y→Z. Thus SUNDAY becomes TVOEBZ. / हर अक्षर को वर्णमाला में एक स्थान आगे करें: SUNDAY का कोड TVOEBZ है।"
    },
    {
      "q": "A person faces south and turns left. Which direction now? | दक्षिण की ओर मुँह करके खड़ा व्यक्ति बाएँ मुड़े तो दिशा?",
      "o": [
        "East",
        "West",
        "North",
        "South"
      ],
      "a": 0,
      "e": "When facing south, the left-hand side is east. After turning left, the person faces east. / दक्षिण की ओर मुँह होने पर बाईं ओर पूर्व दिशा होती है; बाएँ मुड़ने पर दिशा पूर्व होगी।"
    },
    {
      "q": "Rita is 9th from the left and 12th from the right. Total persons? | रीता बाएँ से 9वीं और दाएँ से 12वीं है। कुल व्यक्ति?",
      "o": [
        "19",
        "20",
        "21",
        "22"
      ],
      "a": 1,
      "e": "Total persons = 9 + 12 − 1 = 20; Rita is counted from both ends, so subtract one. / कुल व्यक्ति = 9 + 12 − 1 = 20; रीता दोनों ओर से गिनी गई है, इसलिए 1 घटाते हैं।"
    },
    {
      "q": "Which is the odd one out? | अलग विकल्प चुनें।",
      "o": [
        "Copper",
        "Iron",
        "Silver",
        "Plastic"
      ],
      "a": 3,
      "e": "Copper, iron and silver are metals and conduct electricity; plastic is generally an electrical insulator, so Plastic is the odd one out. / ताँबा, लोहा और चाँदी धातुएँ हैं तथा बिजली चलाती हैं; प्लास्टिक सामान्यतः कुचालक है, इसलिए Plastic अलग है।"
    },
    {
      "q": "Choose the synonym of 'Benevolent'. | 'Benevolent' का समानार्थी शब्द चुनें।",
      "o": [
        "Cruel / निर्दयी",
        "Kind / दयालु",
        "Selfish / स्वार्थी",
        "Harsh / कठोर"
      ],
      "a": 1,
      "e": "Benevolent means well-meaning and kindly; 'kind' is its closest synonym. / Benevolent का अर्थ भलाई चाहने वाला और दयालु है; 'Kind' इसका निकट समानार्थी है।"
    },
    {
      "q": "Choose the correctly spelt word. | सही वर्तनी वाला शब्द चुनें।",
      "o": [
        "Occurrence",
        "Occurence",
        "Occurrance",
        "Ocurrence"
      ],
      "a": 0,
      "e": "The correct spelling is “Occurrence”, with double c and double r. / सही वर्तनी “Occurrence” है, जिसमें c और r दोनों दो-दो बार आते हैं।"
    },
    {
      "q": "Fill in the blank: She has been waiting ___ two hours. | रिक्त स्थान भरें: She has been waiting ___ two hours.",
      "o": [
        "since",
        "for",
        "from",
        "by"
      ],
      "a": 1,
      "e": "Use 'for' with a duration such as two hours; use 'since' with a starting point. / दो घंटे जैसी अवधि के साथ 'for' और किसी निश्चित शुरुआत के समय के साथ 'since' प्रयोग होता है।"
    },
    {
      "q": "The passive form of 'They completed the work' is: | वाक्य का कर्मवाच्य रूप चुनें।",
      "o": [
        "The work completed them",
        "The work was completed by them",
        "The work is completed by them",
        "They were completed by the work"
      ],
      "a": 1,
      "e": "In the simple past passive, the object becomes the subject and takes 'was/were + past participle': 'The work was completed by them.' / Simple Past Passive में कर्म subject बनता है और 'was/were + past participle' लगता है: 'The work was completed by them.'"
    },
    {
      "q": "A person who studies plants is called a: | पौधों का अध्ययन करने वाला कहलाता है:",
      "o": [
        "Zoologist",
        "Botanist",
        "Geologist",
        "Astronomer"
      ],
      "a": 1,
      "e": "A botanist is a scientist who studies plants, including their structure, growth and classification. / वनस्पति वैज्ञानिक (Botanist) पौधों की संरचना, वृद्धि और वर्गीकरण का अध्ययन करता है।"
    },
    {
      "q": "Which gas is released by green plants during photosynthesis? | प्रकाश संश्लेषण के दौरान हरे पौधे कौन-सी गैस छोड़ते हैं?",
      "o": [
        "Nitrogen / नाइट्रोजन",
        "Oxygen / ऑक्सीजन",
        "Carbon dioxide / कार्बन डाइऑक्साइड",
        "Hydrogen / हाइड्रोजन"
      ],
      "a": 1,
      "e": "During photosynthesis, green plants release oxygen as a by-product when water is split using light energy. / प्रकाश संश्लेषण में प्रकाश ऊर्जा से पानी के विघटन के दौरान हरे पौधे उप-उत्पाद के रूप में ऑक्सीजन छोड़ते हैं।"
    },
    {
      "q": "Which is the basic structural unit of life? | जीवन की मूल संरचनात्मक इकाई क्या है?",
      "o": [
        "Tissue",
        "Cell",
        "Organ",
        "Atom"
      ],
      "a": 1,
      "e": "The cell is the basic structural and functional unit of living organisms. / कोशिका जीवों की मूल संरचनात्मक और क्रियात्मक इकाई है।"
    },
    {
      "q": "Which component of blood primarily carries oxygen? | रक्त का कौन-सा घटक मुख्य रूप से ऑक्सीजन पहुँचाता है?",
      "o": [
        "Platelets / प्लेटलेट्स",
        "Red blood cells / लाल रक्त कोशिकाएँ",
        "White blood cells / श्वेत रक्त कोशिकाएँ",
        "Plasma proteins / प्लाज़्मा प्रोटीन"
      ],
      "a": 1,
      "e": "Haemoglobin in red blood cells binds and transports most oxygen in the blood. / लाल रक्त कोशिकाओं में मौजूद हीमोग्लोबिन रक्त में अधिकांश ऑक्सीजन को बाँधकर पहुँचाता है।"
    },
    {
      "q": "The normal human body temperature is approximately: | मानव शरीर का सामान्य तापमान लगभग कितना है?",
      "o": [
        "35°C",
        "37°C",
        "39°C",
        "41°C"
      ],
      "a": 1,
      "e": "About 37°C is a commonly quoted average, but normal temperature varies with the person, time of day and measurement method. Correct answer: 37°C. | लगभग 37°C सामान्य औसत माना जाता है, लेकिन व्यक्ति, दिन के समय और मापने की विधि के अनुसार तापमान बदलता है। सही उत्तर: 37°C।"
    },
    {
      "q": "Which vitamin is essential for blood clotting? | रक्त का थक्का जमाने के लिए कौन-सा विटामिन आवश्यक है?",
      "o": [
        "Vitamin A",
        "Vitamin C",
        "Vitamin D",
        "Vitamin K"
      ],
      "a": 3,
      "e": "Vitamin K is required to make several blood-clotting proteins; deficiency can increase bleeding risk. Correct answer: Vitamin K. | विटामिन K कई रक्त-थक्का बनाने वाले प्रोटीनों के निर्माण के लिए आवश्यक है। इसकी कमी से रक्तस्राव का जोखिम बढ़ सकता है। सही उत्तर: Vitamin K।"
    },
    {
      "q": "Which organ filters blood to form urine? | मूत्र बनाने के लिए रक्त को कौन-सा अंग छानता है?",
      "o": [
        "Heart",
        "Kidney",
        "Liver",
        "Lung"
      ],
      "a": 1,
      "e": "Kidneys filter blood, remove wastes and excess water, and produce urine; they also help balance salts and fluids. Correct answer: Kidney. | गुर्दे रक्त छानकर अपशिष्ट और अतिरिक्त पानी हटाते हैं तथा मूत्र बनाते हैं। वे लवण और द्रव संतुलन भी रखते हैं। सही उत्तर: Kidney।"
    },
    {
      "q": "The SI unit of electric power is: | विद्युत शक्ति की SI इकाई है:",
      "o": [
        "Volt",
        "Ampere",
        "Watt",
        "Ohm"
      ],
      "a": 2,
      "e": "The SI unit of power is the watt (W); one watt equals one joule of energy transferred per second. / शक्ति की SI इकाई वाट (W) है; एक वाट प्रति सेकंड एक जूल ऊर्जा के स्थानांतरण के बराबर है।"
    },
    {
      "q": "Which instrument measures wind speed? | हवा की गति मापने का यंत्र कौन-सा है?",
      "o": [
        "Barometer / बैरोमीटर",
        "Anemometer / एनीमोमीटर",
        "Hygrometer / हाइग्रोमीटर",
        "Thermometer / थर्मामीटर"
      ],
      "a": 1,
      "e": "An anemometer is used to measure wind speed. / एनीमोमीटर का उपयोग हवा की गति मापने के लिए किया जाता है।"
    },
    {
      "q": "Which metal is the best conductor of electricity among these? | इनमें सबसे अच्छा विद्युत चालक कौन-सी धातु है?",
      "o": [
        "Iron",
        "Copper",
        "Silver",
        "Lead"
      ],
      "a": 2,
      "e": "Silver has the highest electrical conductivity among common metals, though copper is more widely used in wiring because it costs less. Correct answer: Silver. | सामान्य धातुओं में चाँदी की विद्युत चालकता सबसे अधिक है, लेकिन कम कीमत के कारण वायरिंग में ताँबा अधिक उपयोग होता है। सही उत्तर: Silver।"
    },
    {
      "q": "The chemical symbol of potassium is: | पोटैशियम का रासायनिक संकेत है:",
      "o": [
        "P",
        "Po",
        "K",
        "Pt"
      ],
      "a": 2,
      "e": "Potassium's symbol is K, derived from its Latin name kalium. Correct answer: K. | पोटैशियम का संकेत K है, जो इसके लैटिन नाम kalium से आया है। सही उत्तर: K।"
    },
    {
      "q": "A solution with pH 3 is: | pH 3 वाला विलयन कैसा होता है?",
      "o": [
        "Acidic",
        "Neutral",
        "Basic",
        "Saline only"
      ],
      "a": 0,
      "e": "A pH below 7 is acidic under ordinary conditions; since 3 is below 7, the solution is acidic. Correct answer: Acidic. | सामान्य परिस्थितियों में pH 7 से कम होने पर विलयन अम्लीय होता है। 3, 7 से कम है, इसलिए अम्लीय है। सही उत्तर: Acidic।"
    },
    {
      "q": "Which planet has the most prominent ring system? | किस ग्रह का वलय तंत्र सबसे प्रमुख है?",
      "o": [
        "Mars",
        "Venus",
        "Saturn",
        "Mercury"
      ],
      "a": 2,
      "e": "Saturn has the most prominent visible ring system, made mainly of ice particles with rocky and dusty material. Correct answer: Saturn. | शनि का वलय तंत्र सबसे प्रमुख दिखाई देता है। यह मुख्यतः बर्फ के कणों और कुछ चट्टानी/धूल पदार्थ से बना है। सही उत्तर: Saturn।"
    },
    {
      "q": "The largest layer of the Earth by volume is: | आयतन के आधार पर पृथ्वी की सबसे बड़ी परत है:",
      "o": [
        "Crust",
        "Mantle",
        "Outer core",
        "Inner core"
      ],
      "a": 1,
      "e": "The mantle is Earth's largest layer by volume and lies between the crust and the outer core. Correct answer: Mantle. | मेंटल आयतन के आधार पर पृथ्वी की सबसे बड़ी परत है और भूपर्पटी तथा बाहरी क्रोड के बीच स्थित है। सही उत्तर: Mantle।"
    },
    {
      "q": "Which is the longest major peninsular river whose entire course lies within India? | भारत में पूरी तरह बहने वाली सबसे लंबी प्रमुख प्रायद्वीपीय नदी कौन-सी है?",
      "o": [
        "Ganga",
        "Godavari",
        "Narmada",
        "Krishna"
      ],
      "a": 1,
      "e": "The Godavari is the longest major peninsular river with its entire course within India; it is also called the Dakshin Ganga. The Ganga is longer within India but is a transboundary river system. Correct answer: Godavari. | गोदावरी भारत में पूरी तरह बहने वाली सबसे लंबी प्रमुख प्रायद्वीपीय नदी है। इसे दक्षिण गंगा भी कहा जाता है। गंगा भारत के भीतर अधिक लंबी है, लेकिन इसका नदी तंत्र अंतरराष्ट्रीय सीमा पार करता है। सही उत्तर: Godavari."
    },
    {
      "q": "The headquarters of the Reserve Bank of India is in: | भारतीय रिज़र्व बैंक का मुख्यालय कहाँ है?",
      "o": [
        "New Delhi",
        "Mumbai",
        "Kolkata",
        "Chennai"
      ],
      "a": 1,
      "e": "The Reserve Bank of India's central office and headquarters are in Mumbai, Maharashtra. Correct answer: Mumbai. | भारतीय रिज़र्व बैंक का केंद्रीय कार्यालय और मुख्यालय मुंबई, महाराष्ट्र में है। सही उत्तर: Mumbai।"
    },
    {
      "q": "The Constitution of India came into force on: | भारत का संविधान कब लागू हुआ?",
      "o": [
        "15 August 1947",
        "26 November 1949",
        "26 January 1950",
        "2 October 1950"
      ],
      "a": 2,
      "e": "The Constitution was adopted on 26 November 1949 but came into force on 26 January 1950, which is celebrated as Republic Day. Correct answer: 26 January 1950. | संविधान 26 नवंबर 1949 को अंगीकृत हुआ, लेकिन 26 जनवरी 1950 को लागू हुआ। इसी दिन गणतंत्र दिवस मनाया जाता है। सही उत्तर: 26 January 1950।"
    },
    {
      "q": "Fundamental Duties are listed in which part of the Constitution? | मौलिक कर्तव्य संविधान के किस भाग में हैं?",
      "o": [
        "Part III",
        "Part IV",
        "Part IVA",
        "Part V"
      ],
      "a": 2,
      "e": "Fundamental Duties are in Part IVA, Article 51A; they were added by the 42nd Amendment in 1976. Correct answer: Part IVA. | मौलिक कर्तव्य भाग IVA, अनुच्छेद 51A में हैं। इन्हें 1976 के 42वें संशोधन से जोड़ा गया। सही उत्तर: Part IVA।"
    },
    {
      "q": "Find the average of 12, 18 and 24. | 12, 18 और 24 का औसत ज्ञात करें।",
      "o": [
        "16",
        "18",
        "20",
        "22"
      ],
      "a": 1,
      "e": "Average = (12 + 18 + 24) ÷ 3 = 54 ÷ 3 = 18. / औसत = (12 + 18 + 24) ÷ 3 = 54 ÷ 3 = 18।"
    },
    {
      "q": "The term of the Lok Sabha is normally: | लोकसभा का सामान्य कार्यकाल कितना है?",
      "o": [
        "4 years",
        "5 years",
        "6 years",
        "7 years"
      ],
      "a": 1,
      "e": "The Lok Sabha's normal term is five years from its first sitting unless dissolved earlier, subject to constitutional provisions. Correct answer: 5 years. | लोकसभा का सामान्य कार्यकाल पहली बैठक से पाँच वर्ष है, जब तक इसे पहले भंग न किया जाए; संवैधानिक अपवाद लागू हो सकते हैं। सही उत्तर: 5 years।"
    },
    {
      "q": "Which body conducts elections to Parliament and State Legislatures? | संसद और राज्य विधानसभाओं के चुनाव कौन कराता है?",
      "o": [
        "UPSC",
        "Election Commission of India",
        "Finance Commission",
        "NITI Aayog"
      ],
      "a": 1,
      "e": "The Election Commission of India conducts elections to Parliament and State Legislatures under Article 324. Correct answer: Election Commission of India. | भारत निर्वाचन आयोग अनुच्छेद 324 के तहत संसद और राज्य विधानसभाओं के चुनाव कराता है। सही उत्तर: Election Commission of India।"
    },
    {
      "q": "The first battle of Panipat was fought in: | पानीपत का प्रथम युद्ध कब हुआ?",
      "o": [
        "1526",
        "1556",
        "1761",
        "1857"
      ],
      "a": 0,
      "e": "The First Battle of Panipat took place in 1526 between Babur and Ibrahim Lodi; Babur's victory helped establish Mughal rule in North India. Correct answer: 1526. | पानीपत का प्रथम युद्ध 1526 में बाबर और इब्राहिम लोदी के बीच हुआ। बाबर की जीत से उत्तर भारत में मुगल शासन स्थापित हुआ। सही उत्तर: 1526।"
    },
    {
      "q": "Who founded the Brahmo Samaj? | ब्रह्म समाज की स्थापना किसने की?",
      "o": [
        "Swami Vivekananda",
        "Raja Ram Mohan Roy",
        "Dayanand Saraswati",
        "Ishwar Chandra Vidyasagar"
      ],
      "a": 1,
      "e": "Raja Ram Mohan Roy founded the Brahmo Sabha in 1828, later known as the Brahmo Samaj, to promote religious and social reform. Correct answer: Raja Ram Mohan Roy. | राजा राम मोहन राय ने 1828 में ब्रह्म सभा की स्थापना की, जो बाद में ब्रह्म समाज कहलाया। इसका उद्देश्य धार्मिक और सामाजिक सुधार था। सही उत्तर: Raja Ram Mohan Roy।"
    },
    {
      "q": "The Dandi March was associated with which movement? | दांडी मार्च किस आंदोलन से जुड़ा था?",
      "o": [
        "Non-Cooperation Movement",
        "Civil Disobedience Movement",
        "Quit India Movement",
        "Swadeshi Movement"
      ],
      "a": 1,
      "e": "The 1930 Dandi March protested the British salt tax and became a major action in Gandhi's Civil Disobedience Movement. Correct answer: Civil Disobedience Movement. | 1930 का दांडी मार्च ब्रिटिश नमक कर के विरोध में था और गांधीजी के सविनय अवज्ञा आंदोलन का प्रमुख कदम बना। सही उत्तर: Civil Disobedience Movement।"
    },
    {
      "q": "Which is the smallest Indian state by area? | क्षेत्रफल के आधार पर भारत का सबसे छोटा राज्य कौन-सा है?",
      "o": [
        "Sikkim / सिक्किम",
        "Tripura / त्रिपुरा",
        "Goa / गोवा",
        "Manipur / मणिपुर"
      ],
      "a": 2,
      "e": "Goa is the smallest Indian state by area. / क्षेत्रफल के आधार पर गोवा भारत का सबसे छोटा राज्य है।"
    },
    {
      "q": "Which is the smallest continent by land area? | क्षेत्रफल के आधार पर सबसे छोटा महाद्वीप कौन-सा है?",
      "o": [
        "Europe",
        "Australia",
        "South America",
        "Antarctica"
      ],
      "a": 1,
      "e": "Australia is the smallest continent by land area in the conventional seven-continent model. Correct answer: Australia. | सात-महाद्वीप मॉडल में क्षेत्रफल के आधार पर ऑस्ट्रेलिया सबसे छोटा महाद्वीप है। सही उत्तर: Australia।"
    },
    {
      "q": "Find three-eighths of 240. | 240 का तीन-बटा-आठ ज्ञात करें।",
      "o": [
        "60",
        "80",
        "90",
        "120"
      ],
      "a": 2,
      "e": "Three-eighths of 240 = 240 ÷ 8 × 3 = 30 × 3 = 90. / 240 का 3/8 = 240 ÷ 8 × 3 = 30 × 3 = 90।"
    },
    {
      "q": "Which organisation publishes the World Economic Outlook report? | विश्व आर्थिक परिदृश्य (World Economic Outlook) रिपोर्ट कौन-सा संगठन प्रकाशित करता है?",
      "o": [
        "World Bank / विश्व बैंक",
        "International Monetary Fund (IMF) / अंतरराष्ट्रीय मुद्रा कोष",
        "World Trade Organization (WTO) / विश्व व्यापार संगठन",
        "UNESCO / यूनेस्को"
      ],
      "a": 1,
      "e": "The International Monetary Fund publishes the World Economic Outlook, which analyses global economic developments and prospects. / अंतरराष्ट्रीय मुद्रा कोष World Economic Outlook प्रकाशित करता है, जिसमें वैश्विक आर्थिक स्थिति और संभावनाओं का विश्लेषण होता है।"
    },
    {
      "q": "The headquarters of WHO is located in: | WHO का मुख्यालय कहाँ है?",
      "o": [
        "Paris",
        "Geneva",
        "New York",
        "Rome"
      ],
      "a": 1,
      "e": "The World Health Organization is headquartered in Geneva, Switzerland. Correct answer: Geneva. | विश्व स्वास्थ्य संगठन का मुख्यालय जिनेवा, स्विट्ज़रलैंड में है। सही उत्तर: Geneva।"
    },
    {
      "q": "Which bank is India's central bank? | भारत का केंद्रीय बैंक कौन-सा है?",
      "o": [
        "SBI",
        "RBI",
        "NABARD",
        "SEBI"
      ],
      "a": 1,
      "e": "The Reserve Bank of India (RBI) is India's central bank and is responsible for key monetary and banking functions. / भारतीय रिज़र्व बैंक (RBI) भारत का केंद्रीय बैंक है और प्रमुख मौद्रिक व बैंकिंग कार्यों के लिए जिम्मेदार है।"
    },
    {
      "q": "A cheque is primarily an instruction to a bank to: | चेक बैंक को मुख्यतः क्या निर्देश देता है?",
      "o": [
        "Open an account",
        "Pay a specified amount",
        "Issue a loan",
        "Change interest rates"
      ],
      "a": 1,
      "e": "A cheque is a written instruction from an account holder directing the bank to pay a specified amount to the named payee or bearer, subject to validity and funds. Correct answer: Pay a specified amount. | चेक खाताधारक का लिखित निर्देश है, जिसमें बैंक को निर्दिष्ट प्राप्तकर्ता/धारक को तय राशि देने को कहा जाता है; यह वैधता और धन पर निर्भर है। सही उत्तर: Pay a specified amount।"
    },
    {
      "q": "KYC stands for: | KYC का पूरा नाम क्या है?",
      "o": [
        "Know Your Customer",
        "Keep Your Cash",
        "Know Your Credit",
        "Key Yearly Check"
      ],
      "a": 0,
      "e": "KYC means Know Your Customer. Banks verify customer identity to reduce fraud and meet regulatory requirements. Correct answer: Know Your Customer. | KYC का अर्थ Know Your Customer है। बैंक धोखाधड़ी रोकने और नियमों का पालन करने के लिए ग्राहक की पहचान सत्यापित करते हैं। सही उत्तर: Know Your Customer।"
    },
    {
      "q": "The full form of NEFT is: | NEFT का पूरा नाम है:",
      "o": [
        "National Electronic Funds Transfer",
        "National Exchange Finance Tool",
        "New Electronic Fund Transaction",
        "National Easy Finance Transfer"
      ],
      "a": 0,
      "e": "NEFT means National Electronic Funds Transfer, an electronic bank-to-bank transfer system settled in batches. Correct answer: National Electronic Funds Transfer. | NEFT का पूरा नाम National Electronic Funds Transfer है। यह इलेक्ट्रॉनिक बैंक-से-बैंक हस्तांतरण प्रणाली है जिसका निपटान बैचों में होता है। सही उत्तर: National Electronic Funds Transfer।"
    },
    {
      "q": "Which payment system uses a Virtual Payment Address (VPA)? | Virtual Payment Address (VPA) किस भुगतान प्रणाली में उपयोग होता है?",
      "o": [
        "UPI",
        "NEFT only",
        "RTGS only",
        "Cheque clearing"
      ],
      "a": 0,
      "e": "UPI uses a Virtual Payment Address (VPA) as a payment identifier, so users need not share their bank account number with the payer. Correct answer: UPI. | UPI में Virtual Payment Address (VPA) भुगतान पहचान के रूप में उपयोग होता है, इसलिए भुगतानकर्ता को बैंक खाता संख्या बताने की जरूरत नहीं। सही उत्तर: UPI।"
    },
    {
      "q": "If a bank's cash reserve ratio rises, banks generally have: | CRR बढ़ने पर बैंकों के पास सामान्यतः क्या होता है?",
      "o": [
        "More funds to lend",
        "Less funds available to lend",
        "No change in reserves",
        "No deposit liabilities"
      ],
      "a": 1,
      "e": "A higher CRR requires banks to keep a larger share of deposits as reserves with the RBI, leaving less money available for lending. / CRR बढ़ने पर बैंकों को जमा का अधिक हिस्सा RBI के पास रिज़र्व रखना पड़ता है, इसलिए ऋण देने के लिए कम धन बचता है।"
    },
    {
      "q": "Which document records a company's financial position on a date? | किसी तारीख पर कंपनी की वित्तीय स्थिति कौन-सा विवरण दिखाता है?",
      "o": [
        "Cash book",
        "Balance sheet",
        "Sales invoice",
        "Purchase order"
      ],
      "a": 1,
      "e": "A balance sheet reports assets, liabilities and equity on a particular date and follows the equation Assets = Liabilities + Equity. Correct answer: Balance sheet. | बैलेंस शीट किसी निश्चित तारीख पर संपत्ति, देनदारियाँ और इक्विटी दिखाती है। इसका समीकरण है: संपत्ति = देनदारियाँ + इक्विटी। सही उत्तर: Balance sheet।"
    }
  ]
};
  window.__FJI_QUESTION_BANK_DATA = data;
})();
