(function(){
 // Function declarations are hoisted within this IIFE; export the handler before UI setup.
 window.__fjiShowResource=showResource;
  let questionBanksPromise=null;
  function ensureQuestionBanksLoaded(){
    if(window.__FJI_QUESTION_BANKS_READY)return Promise.resolve();
    if(!questionBanksPromise){
      questionBanksPromise=new Promise((resolve,reject)=>{
        const script=document.createElement('script');
        script.src='assets/js/question-banks.js';
        script.async=true;
        script.onload=()=>{
          try{
            const data=window.__FJI_QUESTION_BANK_DATA;
            if(!data)throw new Error('Question bank data was not exposed');
            const targets={questions,sharedPracticeQuestions,opscPrelimsQuestions,osscCglQuestions,odishaPoliceQuestions,ctQuestions,sscCglQuestions,sscChslQuestions,sscMtsQuestions,sscGdQuestions,railNtpcQuestions,railGroupDQuestions,railAlpQuestions,railTechnicianQuestions,ibpsPoQuestions,ibpsClerkQuestions,sbiPoQuestions,sbiClerkQuestions};
            for(const name of Object.keys(targets)){
              if(!Array.isArray(data[name]))throw new Error('Invalid question bank: '+name);
              targets[name].splice(0,targets[name].length,...data[name]);
            }
            window.__FJI_QUESTION_BANKS_READY=true;
            resolve();
          }catch(error){questionBanksPromise=null;reject(error);}
        };
        script.onerror=()=>{questionBanksPromise=null;script.remove();reject(new Error('Could not load question banks'));};
        document.head.appendChild(script);
      });
    }
    return questionBanksPromise;
  }
 const body=document.body, themeBtn=document.getElementById('themeToggle');
 if(themeBtn){
  function applyTheme(mode){
   const dark=mode==='dark';
   body.classList.toggle('theme-dark',dark);
   document.documentElement.classList.toggle('theme-dark',dark);
   themeBtn.textContent=dark?'☀ Light Mode':'☾ Dark Mode';
   themeBtn.setAttribute('aria-label',dark?'Light Mode: switch to light theme':'Dark Mode: switch to dark theme');
   themeBtn.setAttribute('aria-pressed',String(dark));
   themeBtn.title=dark?'Switch to light theme':'Switch to dark theme';
   const themeMeta=document.querySelector('meta[name="theme-color"]');
   if(themeMeta)themeMeta.setAttribute('content',dark?'#101318':'#17365d');
   try{localStorage.setItem('fji-theme',mode)}catch(e){}
  }
  let saved='light';
  try{saved=localStorage.getItem('fji-theme')==='dark'?'dark':'light'}catch(e){}
  applyTheme(saved);
  themeBtn.addEventListener('click',function(){
   applyTheme(body.classList.contains('theme-dark')?'light':'dark');
  });
 }
 const eyeBtn=document.getElementById('eyeProtectionToggle');
 if(eyeBtn){
  function applyEyeProtection(enabled){
   document.documentElement.classList.toggle('eye-protection',enabled);
   eyeBtn.setAttribute('aria-pressed',String(enabled));
   eyeBtn.textContent=enabled?'👁 Eye Care On':'👁 Eye Care';
   eyeBtn.setAttribute('aria-label',enabled?'Eye Care On: turn off eye protection':'Eye Care: turn on eye protection');
   try{localStorage.setItem('fji-eye-protection',enabled?'on':'off')}catch(e){}
  }
  let eyeEnabled=false;try{eyeEnabled=localStorage.getItem('fji-eye-protection')==='on'}catch(e){}
  applyEyeProtection(eyeEnabled);
  eyeBtn.addEventListener('click',()=>applyEyeProtection(!document.documentElement.classList.contains('eye-protection')));
 }

 let questions=[];
 let sharedPracticeQuestions=[];
 let opscPrelimsQuestions=[];
 let osscCglQuestions=[];
 let odishaPoliceQuestions=[];
 let ctQuestions=[];
 let sscCglQuestions=[];
 let sscChslQuestions=[];
 let sscMtsQuestions=[];
 let sscGdQuestions=[];

 /* Combined question-bank expansion: original bilingual practice questions */
 
 
 
 
 
 
 
 
        
 const labels={en:{daily:"Daily Quiz",mock:"Free Mock Test"},hi:{daily:"डेली क्विज",mock:"मुफ्त मॉक टेस्ट"}};
 let currentLang=document.documentElement.lang||'hi', activeQuestions=[];
 document.addEventListener('fji-language-change',e=>{currentLang=e.detail.lang;});
 function t(k){const node=document.querySelector('[data-i18n="'+k+'"]');try{return (translations[currentLang]&&translations[currentLang][k])||(node?node.textContent:k)}catch(e){return node?node.textContent:k}}
 async function showResource(type){
    try{await ensureQuestionBanksLoaded();}catch(error){
      console.error('Free Job India question-bank load failed:',error);
      if(type==='mock'||type==='daily'){
        const title=document.getElementById('resourceTitle'),box=document.getElementById('resourceBody');
        document.getElementById('homePage').classList.add('hidden');
        document.getElementById('postPage').classList.add('hidden');
        document.getElementById('adminPage').classList.add('hidden');
        document.getElementById('resourcePage').classList.remove('hidden');
        document.querySelectorAll('[data-resource]').forEach(b=>b.classList.toggle('active',b.dataset.resource===type));
        title.textContent=labels[currentLang==='en'?'en':'hi'][type];
        if(typeof window.fjiEmergencyExam==='function')window.fjiEmergencyExam(box,type,true);
        else box.innerHTML='<p role="alert">'+(currentLang==='en'?'The full question bank could not load. Please refresh and try again.':'पूरा प्रश्न बैंक लोड नहीं हुआ। कृपया Refresh करके फिर प्रयास करें।')+'</p>';
      }else{
        alert(currentLang==='en'?'Practice questions could not be loaded. Please check your connection and try again.':'अभ्यास प्रश्न लोड नहीं हो सके। कृपया इंटरनेट कनेक्शन जाँचकर फिर प्रयास करें।');
      }
      return;
    }
   if(window.__fjiActiveExamTimer&&!confirm(currentLang==='en'?'Leave this test? Your answers are saved on this device and you can resume before the timer expires.':'क्या आप परीक्षा छोड़ना चाहते हैं? आपके उत्तर इसी डिवाइस में सेव रहेंगे और समय पूरा होने से पहले दोबारा शुरू कर सकते हैं।'))return;
   if(window.__fjiActiveExamTimer){clearInterval(window.__fjiActiveExamTimer);window.__fjiActiveExamTimer=null;}
   if(window.__fjiExamLanguageRefresh){document.removeEventListener('fji-language-change',window.__fjiExamLanguageRefresh);window.__fjiExamLanguageRefresh=null;}
   if('speechSynthesis' in window)window.speechSynthesis.cancel();
   document.getElementById('homePage').classList.add('hidden');
   document.getElementById('postPage').classList.add('hidden');
   document.getElementById('adminPage').classList.add('hidden');
   document.getElementById('resourcePage').classList.remove('hidden');
   document.querySelectorAll('[data-resource]').forEach(b=>b.classList.toggle('active',b.dataset.resource===type));
   const title=document.getElementById('resourceTitle'), box=document.getElementById('resourceBody');
   const content={
    eligibility:['Eligibility','योग्यता','eligibilityText'],
    syllabus:['Syllabus','सिलेबस','syllabusText'],
    pattern:['Exam Pattern','परीक्षा पैटर्न','patternText'],
    selection:['Selection Process','चयन प्रक्रिया','selectionText'],
    papers:['Previous Papers','पिछले प्रश्नपत्र','papersText']
   };
   if(type==='mock'||type==='daily'){title.textContent=labels[currentLang==='en'?'en':'hi'][type];renderQuiz(box,type);return;}
   const item=content[type];
   title.textContent=currentLang==='en'?item[0]:item[1];
   if(type==='eligibility'){
    const section=document.createElement('section');
    section.className='resource-pattern-directory';
    const heading=document.createElement('h3');
    heading.textContent=currentLang==='en'?'Job-wise eligibility from approved jobs':'स्वीकृत नौकरियों के अनुसार योग्यता';
    const intro=document.createElement('p');
    intro.className='resource-intro';
    intro.textContent=currentLang==='en'?'Eligibility is shown only when it is present in an approved job record. Missing details are not guessed; open the job notice to verify the official requirements.':'योग्यता वही दिखाई जाएगी जो स्वीकृत नौकरी के रिकॉर्ड में दी गई है। जो जानकारी उपलब्ध नहीं है, उसका अनुमान नहीं लगाया जाएगा; आधिकारिक शर्तों के लिए भर्ती नोटिस खोलें।';
    const status=document.createElement('p');
    status.className='resource-intro';status.setAttribute('role','status');
    status.textContent=currentLang==='en'?'Loading approved job eligibility…':'स्वीकृत नौकरियों की योग्यता लोड हो रही है…';
    const list=document.createElement('div');
    section.append(heading,intro,status,list);box.appendChild(section);
    try{
      const response=await fetch('https://steep-brook-6285free-job-india-spam-protection.anytasker1998.workers.dev/approved-jobs',{headers:{accept:'application/json'}});
      if(!response.ok)throw new Error('Approved jobs could not be loaded');
      const records=await response.json();
      const jobs=Object.entries(records&&typeof records==='object'?records:{})
       .filter(([id,job])=>job&&typeof job==='object'&&String(job.title||'').trim())
       .map(([id,job])=>({id,title:String(job.title).trim(),org:String(job.org||'').trim(),category:String(job.category||'Other').trim(),createdAt:Number(job.createdAt)||0,qualification:String(job.qualification||job.eligibility||'').trim(),ageLimit:String(job.ageLimit||job.age||'').trim(),details:String(job.details||job.description||'')}))
       .sort((a,b)=>b.createdAt-a.createdAt||a.title.localeCompare(b.title));
      if(!jobs.length){
       status.textContent=currentLang==='en'?'No approved jobs are available yet.':'अभी कोई स्वीकृत नौकरी उपलब्ध नहीं है।';
      }else{
       status.textContent=(currentLang==='en'?'Eligibility from approved job records: ':'स्वीकृत नौकरी रिकॉर्ड से योग्यता: ')+jobs.length;
       jobs.forEach(job=>{
        const card=document.createElement('article');card.className='job';
        const title=document.createElement('h4');title.textContent=job.title;card.appendChild(title);
        if(job.org){const org=document.createElement('p');org.className='small';org.textContent=job.org;card.appendChild(org);}
        const addDetail=(label,value)=>{
         if(!value)return;
         const line=document.createElement('p');
         const strong=document.createElement('strong');strong.textContent=label+' ';
         line.append(strong,document.createTextNode(value));card.appendChild(line);
        };
        let qualification=job.qualification;
        let ageLimit=job.ageLimit;
        if(!qualification){
         const match=job.details.match(/(?:eligibility(?:\s+criteria)?|educational\s+qualification|qualification|योग्यता|शैक्षणिक\s+योग्यता)\s*[:：-]?([\s\S]{1,1200}?)(?=\n\s*(?:age\s*limit|आयु\s*सीमा|application\s*fee|आवेदन\s*शुल्क|selection\s*process|चयन\s*प्रक्रिया|how\s+to\s+apply|आवेदन\s+प्रक्रिया|important\s+dates|महत्वपूर्ण\s+तिथियाँ)\s*[:：-]?|$)/i);
         if(match)qualification=match[1].trim();
        }
        if(!ageLimit){
         const match=job.details.match(/(?:age\s*limit|आयु\s*सीमा)\s*[:：-]?([\s\S]{1,500}?)(?=\n\s*(?:application\s*fee|आवेदन\s*शुल्क|selection\s*process|चयन\s*प्रक्रिया|how\s+to\s+apply|आवेदन\s+प्रक्रिया|important\s*dates|महत्वपूर्ण\s*तिथियाँ)\s*[:：-]?|$)/i);
         if(match)ageLimit=match[1].trim();
        }
        addDetail(currentLang==='en'?'Qualification / eligibility:':'योग्यता:',qualification||(currentLang==='en'?'Not specified in this approved job record.':'इस स्वीकृत नौकरी के रिकॉर्ड में उल्लेख नहीं है।'));
        if(ageLimit)addDetail(currentLang==='en'?'Age limit:':'आयु सीमा:',ageLimit);
        const link=document.createElement('a');link.href='jobs/'+encodeURIComponent(job.id)+'/';link.textContent=currentLang==='en'?'Open job details / official notice':'नौकरी का विवरण / आधिकारिक नोटिस खोलें';card.appendChild(link);
        list.appendChild(card);
       });
      }
    }catch(error){
      console.error('Free Job India eligibility directory failed:',error);
      status.textContent=currentLang==='en'?'Approved job eligibility could not be loaded. Please try again later.':'स्वीकृत नौकरियों की योग्यता लोड नहीं हो सकी। कृपया बाद में फिर प्रयास करें।';
    }
    return;
   }
   const categories=['sscCglCategory','sscChslCategory','sscMtsCategory','sscGdCategory','railNtpcCategory','railGroupDCategory','railAlpCategory','railTechnicianCategory','ibpsPoCategory','ibpsClerkCategory','sbiPoCategory','sbiClerkCategory','opscPrelimsCategory','osscCglCategory','odishaPoliceCategory','ctCategory','generalCategory'];
   const resourceSectors={ssc:['sscCglCategory','sscChslCategory','sscMtsCategory','sscGdCategory'],railway:['railNtpcCategory','railGroupDCategory','railAlpCategory','railTechnicianCategory'],banking:['ibpsPoCategory','ibpsClerkCategory','sbiPoCategory','sbiClerkCategory'],odisha:['ctCategory','opscPrelimsCategory','osscCglCategory','odishaPoliceCategory'],general:['generalCategory']};
   const resourceSectorNames=currentLang==='en'?{ssc:'SSC',railway:'Railway',banking:'Banking',odisha:'Odisha State Exams',general:'General Practice'}:{ssc:'SSC परीक्षाएँ',railway:'रेलवे परीक्षाएँ',banking:'बैंकिंग परीक्षाएँ',odisha:'ओडिशा राज्य परीक्षाएँ',general:'सामान्य अभ्यास'};
   const selectLabel=currentLang==='en'?'Select exam:':'परीक्षा चुनें:';
   const sectorLabel=currentLang==='en'?'Choose sector:':'सेक्टर चुनें:';
   const guidance=currentLang==='en'?'This is a general preparation guide. Exact rules, syllabus, marks and stages can change. Always verify the current official notification.':'यह सामान्य तैयारी मार्गदर्शिका है। सही नियम, सिलेबस, अंक और चरण बदल सकते हैं। हमेशा नवीनतम आधिकारिक नोटिफिकेशन से पुष्टि करें।';
   const detail={
    ctCategory:currentLang==='en'?'Odisha D.El.Ed / CT: practise English, Odia, education and general awareness, logical reasoning, teaching aptitude, mathematics, social science and science. Follow the current SCERT/SAMS admission prospectus for the applicable entrance pattern.':'ओडिशा D.El.Ed / CT: अंग्रेज़ी, ओड़िया, शिक्षा व सामान्य जागरूकता, तार्किक क्षमता, शिक्षण अभिरुचि, गणित, सामाजिक विज्ञान और विज्ञान का अभ्यास करें। लागू प्रवेश पैटर्न के लिए नवीनतम SCERT/SAMS प्रॉस्पेक्टस देखें।',
    sscCglCategory:currentLang==='en'?'SSC CGL: quantitative aptitude, reasoning, English comprehension, general awareness and applicable computer/statistical subjects.':'SSC CGL: गणितीय क्षमता, रीजनिंग, अंग्रेज़ी, सामान्य जागरूकता और लागू होने पर कंप्यूटर/सांख्यिकी विषय।',
    sscChslCategory:currentLang==='en'?'SSC CHSL: arithmetic, basic algebra and geometry, reasoning, English, general awareness and prescribed typing/skill-test practice.':'SSC CHSL: अंकगणित, बुनियादी बीजगणित व ज्यामिति, रीजनिंग, अंग्रेज़ी, सामान्य जागरूकता और निर्धारित टाइपिंग/स्किल टेस्ट।',
    sscMtsCategory:currentLang==='en'?'SSC MTS: numerical and mathematical ability, reasoning, general awareness and English.':'SSC MTS: संख्यात्मक/गणितीय क्षमता, रीजनिंग, सामान्य जागरूकता और अंग्रेज़ी।',
    sscGdCategory:currentLang==='en'?'SSC GD: general intelligence and reasoning, general knowledge, elementary mathematics, English or Hindi, plus separate physical-test preparation.':'SSC GD: सामान्य बुद्धिमत्ता व रीजनिंग, सामान्य ज्ञान, प्रारंभिक गणित, अंग्रेज़ी या हिंदी और अलग से शारीरिक परीक्षा की तैयारी।',
    railNtpcCategory:currentLang==='en'?'RRB NTPC: mathematics, general intelligence and reasoning, general awareness and current affairs.':'RRB NTPC: गणित, सामान्य बुद्धिमत्ता व रीजनिंग, सामान्य जागरूकता और करेंट अफेयर्स।',
    railGroupDCategory:currentLang==='en'?'RRB Group D: mathematics, reasoning, general science, general awareness and prescribed PET preparation.':'RRB Group D: गणित, रीजनिंग, सामान्य विज्ञान, सामान्य जागरूकता और निर्धारित PET की तैयारी।',
    railAlpCategory:currentLang==='en'?'RRB ALP: mathematics, reasoning, basic science and engineering, general awareness and trade-specific technical subjects.':'RRB ALP: गणित, रीजनिंग, बुनियादी विज्ञान व इंजीनियरिंग, सामान्य जागरूकता और ट्रेड-विशिष्ट तकनीकी विषय।',
    ibpsPoCategory:currentLang==='en'?'IBPS PO: English, quantitative aptitude, reasoning, banking/economy awareness and applicable computer/descriptive sections.':'IBPS PO: अंग्रेज़ी, गणितीय क्षमता, रीजनिंग, बैंकिंग/अर्थव्यवस्था जागरूकता और लागू कंप्यूटर/वर्णनात्मक भाग।',
    ibpsClerkCategory:currentLang==='en'?'IBPS Clerk: English, numerical ability, reasoning and applicable local-language requirements.':'IBPS Clerk: अंग्रेज़ी, संख्यात्मक क्षमता, रीजनिंग और लागू स्थानीय भाषा संबंधी नियम।',
    sbiPoCategory:currentLang==='en'?'SBI PO: English, quantitative aptitude, reasoning, data analysis, banking/economic awareness and descriptive communication as notified.':'SBI PO: अंग्रेज़ी, गणितीय क्षमता, रीजनिंग, डेटा विश्लेषण, बैंकिंग/आर्थिक जागरूकता और नोटिफिकेशन के अनुसार वर्णनात्मक संचार।',
    sbiClerkCategory:currentLang==='en'?'SBI Clerk: English, numerical ability, reasoning, general/financial awareness and local-language proficiency where required.':'SBI Clerk: अंग्रेज़ी, संख्यात्मक क्षमता, रीजनिंग, सामान्य/वित्तीय जागरूकता और जहाँ जरूरी हो स्थानीय भाषा दक्षता।',
    railTechnicianCategory:currentLang==='en'?'RRB Technician: mathematics, reasoning, general science, general awareness and post/grade-specific technical knowledge.':'RRB Technician: गणित, रीजनिंग, सामान्य विज्ञान, सामान्य जागरूकता और पद/ग्रेड के अनुसार तकनीकी ज्ञान।',
    opscPrelimsCategory:currentLang==='en'?'OPSC Prelims: general studies including history, geography, polity, economy, environment, science and current affairs; follow the specific OPSC notification.':'OPSC प्रारंभिक परीक्षा: इतिहास, भूगोल, राजव्यवस्था, अर्थव्यवस्था, पर्यावरण, विज्ञान और करेंट अफेयर्स सहित सामान्य अध्ययन; संबंधित OPSC नोटिफिकेशन देखें।',
    osscCglCategory:currentLang==='en'?'OSSC CGL: arithmetic, reasoning, English, Odia, general awareness and computer knowledge as prescribed for the post.':'OSSC CGL: पद के अनुसार अंकगणित, रीजनिंग, अंग्रेज़ी, ओड़िया, सामान्य जागरूकता और कंप्यूटर ज्ञान।',
    odishaPoliceCategory:currentLang==='en'?'Odisha Police: arithmetic, reasoning, general awareness, English/Odia and post-specific physical or skill requirements.':'Odisha Police: अंकगणित, रीजनिंग, सामान्य जागरूकता, अंग्रेज़ी/ओड़िया और पद के अनुसार शारीरिक या कौशल संबंधी आवश्यकताएँ।',
    generalCategory:currentLang==='en'?'General practice: mixed foundational questions for revision. This is separate from the dedicated exam banks.':'सामान्य अभ्यास: दोहराव के लिए बुनियादी मिश्रित प्रश्न। यह अलग-अलग परीक्षा प्रश्न-बैंकों से अलग है।',
    sscCategory:currentLang==='en'?'SSC exams commonly test reasoning, quantitative aptitude, English and general awareness. Check the exam-specific notice.':'SSC परीक्षाओं में सामान्यतः रीजनिंग, गणितीय क्षमता, अंग्रेज़ी और सामान्य जागरूकता पूछी जाती है। परीक्षा-विशिष्ट नोटिस देखें।',
    railCategory:currentLang==='en'?'Railway exam subjects and stages depend on the post and RRB notification. Verify the current CEN.':'रेलवे परीक्षा के विषय और चरण पद तथा RRB नोटिफिकेशन पर निर्भर हैं। नवीनतम CEN देखें।',
    bankCategory:currentLang==='en'?'Banking exams may include reasoning, quantitative aptitude, English and banking/general awareness. Check the exact IBPS or SBI notice.':'बैंकिंग परीक्षाओं में रीजनिंग, गणितीय क्षमता, अंग्रेज़ी और बैंकिंग/सामान्य जागरूकता हो सकती है। IBPS या SBI का नोटिस देखें।',
    policeCategory:currentLang==='en'?'Police recruitment may include a written exam, physical standards/test and document verification. Requirements vary by state and post.':'पुलिस भर्ती में लिखित परीक्षा, शारीरिक माप/दक्षता परीक्षा और दस्तावेज़ सत्यापन हो सकता है। नियम राज्य और पद के अनुसार बदलते हैं।',
    teachCategory:currentLang==='en'?'Teaching exams may assess child development, pedagogy, language and subject knowledge. Check the relevant board notification.':'शिक्षक परीक्षाओं में बाल विकास, शिक्षाशास्त्र, भाषा और विषय ज्ञान की जाँच हो सकती है। संबंधित बोर्ड का नोटिफिकेशन देखें।',
    pscCategory:currentLang==='en'?'UPSC and State PSC exams have exam-specific stages and syllabi. Use the official commission syllabus and notification.':'UPSC और State PSC की परीक्षाओं के चरण और सिलेबस अलग-अलग होते हैं। आधिकारिक आयोग का सिलेबस और नोटिफिकेशन देखें।',
    odishaCategory:currentLang==='en'?'Odisha recruitment rules differ by department and post. Use the official Odisha recruitment notice.':'ओडिशा की भर्तियों के नियम विभाग और पद के अनुसार अलग होते हैं। आधिकारिक भर्ती नोटिस देखें।',
    otherCategory:currentLang==='en'?'Choose the exact exam authority and read its latest notification before using a generic preparation plan.':'सामान्य तैयारी योजना अपनाने से पहले संबंधित परीक्षा प्राधिकरण का नवीनतम नोटिफिकेशन पढ़ें।'
   };
   const select='<div class="quiz-toolbar"><label>'+sectorLabel+' <select id="resourceSector">'+Object.keys(resourceSectors).map(k=>'<option value="'+k+'">'+resourceSectorNames[k]+'</option>').join('')+'</select></label><label>'+selectLabel+' <select id="resourceExam">'+categories.map(k=>'<option value="'+k+'">'+t(k)+'</option>').join('')+'</select></label></div><div id="resourceExamInfo" class="resource-intro"></div>';
   box.innerHTML='<p class="resource-intro">'+t(item[2])+'</p>'+select+'<p id="resourceExamCount" class="resource-intro"></p><p class="resource-intro">'+guidance+'</p><button type="button" id="resourceStartPractice" class="primary-button">'+(currentLang==='en'?'Practice this exam':'इस परीक्षा का अभ्यास करें')+'</button>';
   const examSelect=document.getElementById('resourceExam'), sectorSelect=document.getElementById('resourceSector'), info=document.getElementById('resourceExamInfo');
   const bankMap={sscCglCategory:sscCglQuestions,sscChslCategory:sscChslQuestions,sscMtsCategory:sscMtsQuestions,sscGdCategory:sscGdQuestions,railNtpcCategory:railNtpcQuestions,railGroupDCategory:railGroupDQuestions,railAlpCategory:railAlpQuestions,railTechnicianCategory:railTechnicianQuestions,ibpsPoCategory:ibpsPoQuestions,ibpsClerkCategory:ibpsClerkQuestions,sbiPoCategory:sbiPoQuestions,sbiClerkCategory:sbiClerkQuestions,opscPrelimsCategory:opscPrelimsQuestions,osscCglCategory:osscCglQuestions,odishaPoliceCategory:odishaPoliceQuestions,ctCategory:ctQuestions,generalCategory:sharedPracticeQuestions};
   const resourceCount=cat=>{const list=bankMap[cat]||[];return new Set(list.map(quizQuestionKey)).size;};
   const countLabel=currentLang==='en'?'Available practice questions: ':'उपलब्ध अभ्यास प्रश्न: ';
   function updateInfo(){
     const cat=examSelect.value;
     info.textContent=detail[cat]||detail.otherCategory;
     const count=document.getElementById('resourceExamCount');
     if(count)count.textContent=countLabel+resourceCount(cat);
     window.__fjiSelectedResourceExam=cat;
   }
   function filterResourceExams(){const group=resourceSectors[sectorSelect.value]||resourceSectors.odisha;const selected=examSelect.value;examSelect.innerHTML=group.map(key=>'<option value="'+key+'">'+t(key)+'</option>').join('');examSelect.value=group.includes(selected)?selected:group[0];updateInfo();}
   sectorSelect.value='odisha';examSelect.value='ctCategory';sectorSelect.addEventListener('change',filterResourceExams);examSelect.addEventListener('change',updateInfo);filterResourceExams();
   document.getElementById('resourceStartPractice').onclick=async()=>{
     const selected=examSelect.value;
     await showResource('mock');
     const mockSector=document.getElementById('examSector');
     const mockState=document.getElementById('examState');
     const sectorByCategory={
       sscCglCategory:'ssc',sscChslCategory:'ssc',sscMtsCategory:'ssc',sscGdCategory:'ssc',
       railNtpcCategory:'railway',railGroupDCategory:'railway',railAlpCategory:'railway',railTechnicianCategory:'railway',
       ibpsPoCategory:'banking',ibpsClerkCategory:'banking',sbiPoCategory:'banking',sbiClerkCategory:'banking',
       ctCategory:'teaching',odishaPoliceCategory:'police',
       opscPrelimsCategory:'odisha',osscCglCategory:'odisha',generalCategory:'general'
     };
     const targetSector=sectorByCategory[selected];
     if(mockSector&&targetSector){
       if(mockState)mockState.value=targetSector==='odisha'?'OD':'all';
       mockSector.value=targetSector;
       mockSector.dispatchEvent(new Event('change'));
     }
     const mockSelect=document.getElementById('examCategory');
     if(mockSelect){mockSelect.value=selected;mockSelect.dispatchEvent(new Event('change'));}
   };
   if(type==='syllabus'){
    const section=document.createElement('section');
    section.className='resource-pattern-directory';
    const heading=document.createElement('h3');
    heading.textContent=currentLang==='en'?'Approved jobs & syllabus links':'स्वीकृत नौकरियाँ और सिलेबस लिंक';
    const intro=document.createElement('p');
    intro.className='resource-intro';
    intro.textContent=currentLang==='en'?'This directory updates automatically from approved jobs. Open a recruitment notice and check its Syllabus section when available. Always confirm the subject-wise syllabus from the latest official notification.':'यह सूची स्वीकृत नौकरियों से अपने-आप अपडेट होती है। भर्ती नोटिस खोलें और उपलब्ध होने पर उसका Syllabus भाग देखें। विषयवार सिलेबस की पुष्टि हमेशा नवीनतम आधिकारिक नोटिफिकेशन से करें।';
    const status=document.createElement('p');
    status.className='resource-intro';
    status.setAttribute('role','status');
    status.textContent=currentLang==='en'?'Loading approved syllabus links…':'स्वीकृत सिलेबस लिंक लोड हो रहे हैं…';
    const list=document.createElement('div');
    section.append(heading,intro,status,list);
    box.appendChild(section);
    try{
      const response=await fetch('https://steep-brook-6285free-job-india-spam-protection.anytasker1998.workers.dev/approved-jobs',{headers:{accept:'application/json'}});
      if(!response.ok)throw new Error('Approved jobs could not be loaded');
      const records=await response.json();
      const jobs=Object.entries(records&&typeof records==='object'?records:{})
        .filter(([id,job])=>job&&typeof job==='object'&&String(job.title||'').trim())
        .map(([id,job])=>({id,title:String(job.title).trim(),org:String(job.org||'').trim(),category:String(job.category||'Other').trim(),createdAt:Number(job.createdAt)||0}))
        .sort((a,b)=>b.createdAt-a.createdAt||a.title.localeCompare(b.title));
      if(!jobs.length){
        status.textContent=currentLang==='en'?'No approved syllabus links are available yet.':'अभी कोई स्वीकृत सिलेबस लिंक उपलब्ध नहीं है।';
      }else{
        const groups=new Map();
        jobs.forEach(job=>{const key=job.category||'Other';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(job);});
        status.textContent=(currentLang==='en'?'Automatically listed from approved jobs: ':'स्वीकृत नौकरियों से अपने-आप जोड़े गए लिंक: ')+jobs.length;
        [...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0])).forEach(([category,items])=>{
          const group=document.createElement('section');
          group.className='resource-pattern-group';
          const subheading=document.createElement('h4');
          subheading.textContent=category;
          const ul=document.createElement('ul');
          items.forEach(job=>{
            const li=document.createElement('li');
            const link=document.createElement('a');
            link.href='jobs/'+encodeURIComponent(job.id)+'/';
            link.textContent=job.title;
            if(job.org){const org=document.createElement('span');org.textContent=' — '+job.org;li.append(link,org);}else li.appendChild(link);
            ul.appendChild(li);
          });
          group.append(subheading,ul);
          list.appendChild(group);
        });
      }
    }catch(error){
      console.error('Free Job India syllabus directory failed:',error);
      status.textContent=currentLang==='en'?'Approved syllabus links could not be loaded. Please try again later.':'स्वीकृत सिलेबस लिंक लोड नहीं हो सके। कृपया बाद में फिर प्रयास करें।';
    }
   }
   if(type==='pattern'){
    const section=document.createElement('section');
    section.className='resource-pattern-directory';
    const heading=document.createElement('h3');
    heading.textContent=currentLang==='en'?'Approved recruitment & exam pattern links':'स्वीकृत भर्ती और परीक्षा पैटर्न लिंक';
    const intro=document.createElement('p');
    intro.className='resource-intro';
    intro.textContent=currentLang==='en'?'This directory is refreshed from approved jobs. Open a recruitment notice to see its available exam-pattern information; exact stages, marks and duration must be verified from the official notification.':'यह सूची स्वीकृत नौकरियों से अपने-आप अपडेट होती है। भर्ती की जानकारी और उपलब्ध परीक्षा पैटर्न देखने के लिए लिंक खोलें; चरण, अंक और समय की पुष्टि आधिकारिक नोटिफिकेशन से करें।';
    const status=document.createElement('p');
    status.className='resource-intro';
    status.setAttribute('role','status');
    status.textContent=currentLang==='en'?'Loading approved recruitment links…':'स्वीकृत भर्ती लिंक लोड हो रहे हैं…';
    const list=document.createElement('div');
    section.append(heading,intro,status,list);
    box.appendChild(section);
    try{
      const response=await fetch('https://steep-brook-6285free-job-india-spam-protection.anytasker1998.workers.dev/approved-jobs',{headers:{accept:'application/json'}});
      if(!response.ok)throw new Error('Approved jobs could not be loaded');
      const records=await response.json();
      const jobs=Object.entries(records&&typeof records==='object'?records:{})
        .filter(([id,job])=>job&&typeof job==='object'&&String(job.title||'').trim())
        .map(([id,job])=>({id,title:String(job.title).trim(),org:String(job.org||'').trim(),category:String(job.category||'Other').trim(),createdAt:Number(job.createdAt)||0}))
        .sort((a,b)=>b.createdAt-a.createdAt||a.title.localeCompare(b.title));
      if(!jobs.length){
        status.textContent=currentLang==='en'?'No approved recruitment links are available yet.':'अभी कोई स्वीकृत भर्ती लिंक उपलब्ध नहीं है।';
      }else{
        const groups=new Map();
        jobs.forEach(job=>{const key=job.category||'Other';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(job);});
        status.textContent=(currentLang==='en'?'Automatically listed from approved jobs: ':'स्वीकृत नौकरियों से अपने-आप जोड़े गए लिंक: ')+jobs.length;
        [...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0])).forEach(([category,items])=>{
          const group=document.createElement('section');
          group.className='resource-pattern-group';
          const subheading=document.createElement('h4');
          subheading.textContent=category;
          const ul=document.createElement('ul');
          items.forEach(job=>{
            const li=document.createElement('li');
            const link=document.createElement('a');
            link.href='jobs/'+encodeURIComponent(job.id)+'/';
            link.textContent=job.title;
            if(job.org){const org=document.createElement('span');org.textContent=' — '+job.org;li.append(link,org);}else li.appendChild(link);
            ul.appendChild(li);
          });
          group.append(subheading,ul);
          list.appendChild(group);
        });
      }
    }catch(error){
      console.error('Free Job India exam-pattern directory failed:',error);
      status.textContent=currentLang==='en'?'Approved recruitment links could not be loaded. Please try again later.':'स्वीकृत भर्ती लिंक लोड नहीं हो सके। कृपया बाद में फिर प्रयास करें।';
    }
   }
   if(type==='selection'){
    const section=document.createElement('section');
    section.className='resource-pattern-directory';
    const heading=document.createElement('h3');
    heading.textContent=currentLang==='en'?'Exam-wise selection process':'परीक्षा के अनुसार चयन प्रक्रिया';
    const intro=document.createElement('p');
    intro.className='resource-intro';
    intro.textContent=currentLang==='en'?'Selection stages are shown from each approved recruitment record when supplied. Open the recruitment details for the official notification; stages differ by post and notification.':'जहाँ भर्ती रिकॉर्ड में चयन चरण दिए गए हैं, वे परीक्षा/पद के अनुसार दिखेंगे। आधिकारिक नोटिफिकेशन के लिए भर्ती विवरण खोलें; चयन चरण पद और नोटिफिकेशन के अनुसार अलग होते हैं।';
    const status=document.createElement('p');
    status.className='resource-intro';status.setAttribute('role','status');
    status.textContent=currentLang==='en'?'Loading approved recruitment selection details…':'स्वीकृत भर्तियों की चयन प्रक्रिया लोड हो रही है…';
    const list=document.createElement('div');
    section.append(heading,intro,status,list);box.appendChild(section);
    try{
      const response=await fetch('https://steep-brook-6285free-job-india-spam-protection.anytasker1998.workers.dev/approved-jobs',{headers:{accept:'application/json'}});
      if(!response.ok)throw new Error('Approved jobs could not be loaded');
      const records=await response.json();
      const jobs=Object.entries(records&&typeof records==='object'?records:{})
       .filter(([id,job])=>job&&typeof job==='object'&&String(job.title||'').trim())
       .map(([id,job])=>({id,title:String(job.title).trim(),org:String(job.org||'').trim(),category:String(job.category||'Other').trim(),createdAt:Number(job.createdAt)||0,details:String(job.details||job.description||''),selectionProcess:String(job.selectionProcess||job.selection||'').trim()}))
       .sort((a,b)=>b.createdAt-a.createdAt||a.title.localeCompare(b.title));
      if(!jobs.length){status.textContent=currentLang==='en'?'No approved recruitment records are available yet.':'अभी कोई स्वीकृत भर्ती उपलब्ध नहीं है।';}
      else{
       status.textContent=(currentLang==='en'?'Automatically updated from approved jobs: ':'स्वीकृत भर्तियों से अपने-आप अपडेट: ')+jobs.length;
       const groups=new Map();jobs.forEach(job=>{if(!groups.has(job.category))groups.set(job.category,[]);groups.get(job.category).push(job);});
       [...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0])).forEach(([category,items])=>{
        const group=document.createElement('section');group.className='resource-pattern-group';
        const sub=document.createElement('h4');sub.textContent=category;group.appendChild(sub);
        items.forEach(job=>{
         const card=document.createElement('article');card.className='job';
         const title=document.createElement('h4');title.textContent=job.title;card.appendChild(title);
         if(job.org){const org=document.createElement('p');org.className='small';org.textContent=job.org;card.appendChild(org);}
         let process=job.selectionProcess;
         if(!process){
          const match=job.details.match(/(?:selection process|चयन प्रक्रिया|चयन के चरण|चयन पद्धति)\s*[:：-]?([\s\S]{0,900}?)(?=\n\s*(?:eligibility|योग्यता|how to apply|आवेदन|important dates|महत्वपूर्ण तिथियाँ|\d+\s*[.)])\s*[:：-]?|$)/i);
          if(match)process=match[1].replace(/https?:\/\/\S+/g,'').trim();
         }
         const processLabel=document.createElement('strong');processLabel.textContent=currentLang==='en'?'Selection process:':'चयन प्रक्रिया:';card.appendChild(processLabel);
         const processText=document.createElement('p');processText.className='resource-intro';
         processText.textContent=process|| (currentLang==='en'?'Not specified in the approved job record. Open the official notification to confirm the stages.':'स्वीकृत भर्ती रिकॉर्ड में चरण उपलब्ध नहीं हैं। सही चरणों के लिए आधिकारिक नोटिफिकेशन खोलें।');
         card.appendChild(processText);
         const detailLink=document.createElement('a');detailLink.href='jobs/'+encodeURIComponent(job.id)+'/';detailLink.textContent=currentLang==='en'?'Open recruitment details / notification':'भर्ती विवरण / नोटिफिकेशन खोलें';card.appendChild(detailLink);
         group.appendChild(card);
        });
        list.appendChild(group);
       });
      }
    }catch(error){console.error('Free Job India selection-process directory failed:',error);status.textContent=currentLang==='en'?'Selection details could not be loaded. Please try again later.':'चयन प्रक्रिया लोड नहीं हो सकी। कृपया बाद में फिर प्रयास करें।';}
   }
   if(type==='papers'){
    const note=currentLang==='en'?'Use official portals first. Some authorities show a candidate’s own question paper and response sheet only for a limited period after an exam or after login. Not every past paper is publicly downloadable.':'पहले आधिकारिक पोर्टल देखें। कुछ संस्थाएँ उम्मीदवार का प्रश्नपत्र और Response Sheet परीक्षा के बाद सीमित समय या लॉगिन के जरिए दिखाती हैं। हर पुराना पेपर सार्वजनिक रूप से डाउनलोड नहीं होता।';
    const heading=currentLang==='en'?'Previous-year papers, answer keys and official archives':'पिछले वर्षों के प्रश्नपत्र, उत्तर-कुंजी और आधिकारिक आर्काइव';
    const links=[
     [['sscCglCategory','sscChslCategory','sscMtsCategory','sscGdCategory'],'SSC — Official Archives (question papers / answer keys when published)','https://ssc.gov.in/home/archives'],
     [['railNtpcCategory','railGroupDCategory','railAlpCategory','railTechnicianCategory'],'RRB Bhubaneswar — Official notices and CBT response-sheet updates','https://rrbbbs.gov.in/notice.php'],
     [['ibpsPoCategory','ibpsClerkCategory'],'IBPS — Official notifications and exam information handouts','https://www.ibps.in/'],
     [['sbiPoCategory','sbiClerkCategory'],'SBI Careers — Official recruitment notices and exam handouts','https://sbi.bank.in/web/careers/current-Openings'],
     [['ctCategory'],'Odisha SCERT / SAMS — D.El.Ed prospectus and entrance resources','https://scert.samsodisha.gov.in/Prospectus.aspx'],
     [['opscPrelimsCategory'],'OPSC — Official examination resources and question-paper notices','https://www.opsc.gov.in/Public/OPSC/Default.aspx'],
     [['osscCglCategory'],'OSSC — Official examination resources and notices','https://ossc.gov.in/Public/OSSC/Default.aspx'],
     [['odishaPoliceCategory'],'Odisha Police — Official recruitment and examination notices','https://police.odisha.gov.in/en/sun/recruitment'],
     [['sscCglCategory','sscChslCategory','sscMtsCategory','sscGdCategory','railNtpcCategory','railGroupDCategory','railAlpCategory','railTechnicianCategory','ibpsPoCategory','ibpsClerkCategory','sbiPoCategory','sbiClerkCategory','ctCategory','opscPrelimsCategory','osscCglCategory','odishaPoliceCategory'],'National Digital Library of India — supplementary previous-paper / study collections','https://ndl.iitkgp.ac.in/ndl_cd']
    ];
    const studyHeading=currentLang==='en'?'Study plan for selected exam':'चुनी हुई परीक्षा की तैयारी योजना';
    const noteEl=document.createElement('p');noteEl.className='resource-intro';noteEl.textContent=note;box.appendChild(noteEl);
    const headingEl=document.createElement('h3');headingEl.textContent=heading;box.appendChild(headingEl);
    const list=document.createElement('ul');list.className='resource-intro';
    function updatePaperLinks(){list.innerHTML='';const selected=examSelect.value;links.filter(([exams])=>exams.includes(selected)).forEach(([,label,url])=>{const li=document.createElement('li');const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=label;li.appendChild(link);list.appendChild(li);});if(!list.children.length){const li=document.createElement('li');li.textContent=currentLang==='en'?'No dedicated official archive link is listed yet. Check the exam authority notification.':'अभी इस परीक्षा का अलग आधिकारिक आर्काइव लिंक उपलब्ध नहीं है। परीक्षा प्राधिकरण का नोटिफिकेशन देखें।';list.appendChild(li);}}updatePaperLinks();examSelect.addEventListener('change',updatePaperLinks);box.appendChild(list);
    const studyTitle=document.createElement('h3');studyTitle.textContent=studyHeading;box.appendChild(studyTitle);
    const plan=document.createElement('p');plan.className='resource-intro';plan.textContent=detail[examSelect.value]||detail.otherCategory;box.appendChild(plan);
    examSelect.addEventListener('change',()=>{plan.textContent=detail[examSelect.value]||detail.otherCategory;});
    const practiceNote=document.createElement('p');practiceNote.className='resource-intro';practiceNote.textContent=currentLang==='en'?'Free Job India practice questions are original practice material, not official previous-year papers. Always match preparation to the latest official notification.':'Free Job India के अभ्यास प्रश्न स्वयं तैयार किए गए अभ्यास प्रश्न हैं, आधिकारिक पुराने प्रश्नपत्र नहीं। तैयारी नवीनतम आधिकारिक नोटिफिकेशन के अनुसार करें।';box.appendChild(practiceNote);
    const weeklyTitle=document.createElement('h3');weeklyTitle.textContent=currentLang==='en'?'7-day study cycle':'7 दिन का अध्ययन चक्र';box.appendChild(weeklyTitle);
    const weeklyList=document.createElement('ol');weeklyList.className='resource-intro';box.appendChild(weeklyList);
    const weeklyPlans={
     ssc:[['Day 1: Quantitative aptitude — percentages, ratio and averages.','Day 2: Reasoning — series, analogy and classification.','Day 3: English — grammar, vocabulary and comprehension.','Day 4: General awareness — polity, history and geography.','Day 5: Practise mixed SSC questions and review errors.','Day 6: Take a timed SSC mock and analyse accuracy.','Day 7: Revise formulas, vocabulary and your error notebook.'],['दिन 1: गणित — प्रतिशत, अनुपात और औसत।','दिन 2: रीजनिंग — श्रृंखला, समानता और वर्गीकरण।','दिन 3: अंग्रेज़ी — व्याकरण, शब्दावली और समझ।','दिन 4: सामान्य जागरूकता — संविधान, इतिहास और भूगोल।','दिन 5: SSC के मिश्रित प्रश्न हल करें और गलतियाँ देखें।','दिन 6: समय-सीमा में SSC मॉक टेस्ट दें और सटीकता जाँचें।','दिन 7: सूत्र, शब्दावली और अपनी गलती नोटबुक दोहराएँ।']],
     rail:[['Day 1: Mathematics — arithmetic, percentage and time-work.','Day 2: Reasoning — series, coding and directions.','Day 3: General science — physics, chemistry and biology basics.','Day 4: General awareness and important railway facts.','Day 5: Practise technical topics if your post requires them.','Day 6: Take a timed Railway mock and review wrong answers.','Day 7: Revise formulas, science facts and weak areas.'],['दिन 1: गणित — अंकगणित, प्रतिशत और समय-कार्य।','दिन 2: रीजनिंग — श्रृंखला, कोडिंग और दिशा।','दिन 3: सामान्य विज्ञान — भौतिकी, रसायन और जीवविज्ञान की मूल बातें।','दिन 4: सामान्य जागरूकता और रेलवे से जुड़े महत्वपूर्ण तथ्य।','दिन 5: पद के अनुसार तकनीकी विषयों का अभ्यास करें।','दिन 6: समय-सीमा में रेलवे मॉक टेस्ट दें और गलत उत्तर देखें।','दिन 7: सूत्र, विज्ञान के तथ्य और कमजोर विषय दोहराएँ।']],
     bank:[['Day 1: Quantitative aptitude — simplification, arithmetic and DI.','Day 2: Reasoning — puzzles, seating and logical reasoning.','Day 3: English — reading comprehension and grammar.','Day 4: Banking and financial awareness.','Day 5: Current affairs and computer awareness.','Day 6: Take a timed Banking mock and analyse speed and accuracy.','Day 7: Revise formulas, banking terms and your error notebook.'],['दिन 1: गणित — सरलीकरण, अंकगणित और डेटा इंटरप्रिटेशन।','दिन 2: रीजनिंग — पज़ल, बैठक व्यवस्था और तार्किक प्रश्न।','दिन 3: अंग्रेज़ी — रीडिंग कॉम्प्रिहेंशन और व्याकरण।','दिन 4: बैंकिंग और वित्तीय जागरूकता।','दिन 5: करेंट अफेयर्स और कंप्यूटर जागरूकता।','दिन 6: समय-सीमा में बैंकिंग मॉक दें और गति व सटीकता जाँचें।','दिन 7: सूत्र, बैंकिंग शब्द और गलती नोटबुक दोहराएँ।']],
     ct:[['Day 1: Child development and learning.','Day 2: Language skills and comprehension.','Day 3: Mathematics fundamentals and pedagogy.','Day 4: Environmental studies and classroom applications.','Day 5: Teaching aptitude and Odisha-specific syllabus topics.','Day 6: Take a timed CT / D.El.Ed mock and review each answer.','Day 7: Revise concepts, definitions and weak areas.'],['दिन 1: बाल विकास और अधिगम।','दिन 2: भाषा कौशल और बोध।','दिन 3: गणित की मूल बातें और शिक्षण पद्धति।','दिन 4: पर्यावरण अध्ययन और कक्षा में उपयोग।','दिन 5: शिक्षण अभिरुचि और ओडिशा सिलेबस के विषय।','दिन 6: समय-सीमा में CT / D.El.Ed मॉक दें और हर उत्तर देखें।','दिन 7: अवधारणाएँ, परिभाषाएँ और कमजोर विषय दोहराएँ।']]
    };
    function updateWeeklyPlan(){
     const v=examSelect.value,group=v==='ctCategory'?'ct':v.startsWith('ssc')?'ssc':v.startsWith('rail')?'rail':(['ibpsPoCategory','ibpsClerkCategory','sbiPoCategory','sbiClerkCategory','bankCategory'].includes(v)?'bank':'general');
     const general=currentLang==='en'?['Day 1: Follow the first subject in the official syllabus.','Day 2: Practise topic-wise questions and review mistakes.','Day 3: Study the second subject and revise notes.','Day 4: Practise reasoning, mathematics or technical topics.','Day 5: Cover general awareness and current affairs.','Day 6: Take a timed mock and analyse weak areas.','Day 7: Revise key facts and plan the next cycle.']:['दिन 1: आधिकारिक सिलेबस का पहला विषय पढ़ें।','दिन 2: विषयवार प्रश्न हल करें और गलतियाँ देखें।','दिन 3: दूसरा विषय पढ़ें और नोट्स दोहराएँ।','दिन 4: रीजनिंग, गणित या तकनीकी विषयों का अभ्यास करें।','दिन 5: सामान्य जागरूकता और करेंट अफेयर्स पढ़ें।','दिन 6: समय-सीमा में मॉक दें और कमजोर विषय पहचानें।','दिन 7: महत्वपूर्ण तथ्य दोहराएँ और अगले सप्ताह की योजना बनाएँ।'];
     const items=weeklyPlans[group]||[general,general];weeklyList.innerHTML='';items[currentLang==='en'?0:1].forEach(item=>{const li=document.createElement('li');li.textContent=item;weeklyList.appendChild(li);});
    }
    updateWeeklyPlan();examSelect.addEventListener('change',updateWeeklyPlan);
    const dailyTip=document.createElement('p');dailyTip.className='resource-intro';dailyTip.textContent=currentLang==='en'?'Suggested routine: 2 focused study sessions, 1 short revision session and 20–30 minutes of timed practice. Adjust the duration to your available time.':'सुझाया गया दैनिक रूटीन: 2 एकाग्र अध्ययन सत्र, 1 छोटा रिवीजन सत्र और 20–30 मिनट समय-सीमा वाला अभ्यास। समय अपनी सुविधा के अनुसार रखें।';box.appendChild(dailyTip);
   }
 }
 // Export only after showResource is defined; this script runs inside its own closure.
 window.__fjiShowResource=showResource;

 let railNtpcQuestions=[];


 let railGroupDQuestions=[];


 let railAlpQuestions=[];


 let railTechnicianQuestions=[];



 let ibpsPoQuestions=[];


 let ibpsClerkQuestions=[];


 let sbiPoQuestions=[];


 let sbiClerkQuestions=[];



 // Expanded bilingual practice banks for SSC, Railway and Banking.
 
 
 
 
 
 
 
 
 
 
 
 

 // Additional original bilingual practice questions (not claimed as official PYQs).
 
 
 
 
 /* Additional original bilingual practice sets for remaining exam categories */
 
 
 
 
 
 


 /* Bilingual explanations for the latest Railway and Banking practice sets */
 const addExplanations=(pool,items)=>pool.slice(-items.length).forEach((q,i)=>q.e=items[i]);
 addExplanations(railGroupDQuestions,["A speedometer measures speed. / स्पीडोमीटर गति मापता है।","18% of 500 = 90. / 500 का 18% = 90।","Steel is strong and durable, so it is widely used for railway tracks. / इस्पात मजबूत और टिकाऊ होता है, इसलिए पटरियों में उपयोग होता है।","Each term doubles; the next number is 48. / हर संख्या दोगुनी है; अगली संख्या 48 है।","Kidneys filter waste from blood. / गुर्दे रक्त से अपशिष्ट छानते हैं।"]);
 addExplanations(railAlpQuestions,["An electric motor converts electrical energy into mechanical motion. | इलेक्ट्रिक मोटर विद्युत ऊर्जा को यांत्रिक गति या ऊर्जा में बदलती है। / मोटर विद्युत ऊर्जा को यांत्रिक गति में बदलती है।","The SI unit of resistance is the ohm. / प्रतिरोध की SI इकाई ओम है।","Ohm's law is V = I × R. / ओम का नियम V = I × R है।","Energy = power × time = 2 × 3 = 6 kWh. / ऊर्जा = शक्ति × समय = 6 kWh।","A capacitor stores electric charge. / संधारित्र विद्युत आवेश संग्रहित करता है।"]);
 addExplanations(railTechnicianQuestions,["A voltmeter measures voltage. / वोल्टमीटर वोल्टेज मापता है।","A fuse is placed in the live wire to disconnect supply during excess current. / अधिक करंट पर सप्लाई काटने के लिए फ्यूज लाइव तार में लगाया जाता है।","Rubber is an electrical insulator. / रबर विद्युत कुचालक है।","India's standard AC mains frequency is 50 Hz. / भारत की मानक AC सप्लाई आवृत्ति 50 Hz है।","An RCCB trips when it detects leakage current. / लीकेज करंट मिलने पर RCCB ट्रिप करता है।"]);
 addExplanations(ibpsClerkQuestions,["ATM means Automated Teller Machine. / ATM का पूरा नाम Automated Teller Machine है।","The Reserve Bank of India regulates banks in India. / भारत में बैंकों का नियमन RBI करता है।","Simple interest = 2000 × 5 × 2 / 100 = ₹200. / साधारण ब्याज ₹200 है।","Debit is the opposite of credit in common banking usage. / बैंकिंग में Credit का विपरीत Debit है।","PAN is an accepted identity document for many KYC processes; follow current KYC rules. / PAN कई KYC प्रक्रियाओं में पहचान दस्तावेज़ है; वर्तमान KYC नियम देखें।"]);
 addExplanations(sbiPoQuestions,["The Monetary Policy Committee decides the policy repo rate. / पॉलिसी रेपो रेट मौद्रिक नीति समिति तय करती है।","NEFT means National Electronic Funds Transfer. / NEFT का पूरा नाम National Electronic Funds Transfer है।","Simple interest = 5000 × 8 × 1 / 100 = ₹400. / साधारण ब्याज ₹400 है।","A balance sheet reports assets, liabilities and equity. / बैलेंस शीट संपत्ति, देनदारियाँ और इक्विटी दिखाती है।","Prudent means wise and sensible. / Prudent का अर्थ समझदार और विवेकपूर्ण है।"]);
 addExplanations(sbiClerkQuestions,["112 is India's integrated emergency response number. / 112 भारत का एकीकृत आपातकालीन सहायता नंबर है।","12.5% is one-eighth; 800 ÷ 8 = 100. / 12.5% यानी 1/8; 800 ÷ 8 = 100।","A current account supports frequent business transactions. / चालू खाता नियमित व्यावसायिक लेन-देन के लिए होता है।","Acquisition is the correct spelling. / Acquisition की वर्तनी सही है।","100 ÷ (5 × 4) = 5 forms per clerk per hour. / प्रति क्लर्क प्रति घंटे 100 ÷ 20 = 5 फॉर्म।"]);
 addExplanations(sscCglQuestions,["An increase and decrease of 20% gives 1.2 × 0.8 = 0.96, a 4% net decrease. / 20% वृद्धि और फिर 20% कमी पर 1.2 × 0.8 = 0.96, यानी कुल 4% कमी।","Total work = 12 × 15 = 180 person-days; 180 ÷ 20 = 9 days. / कुल काम = 12 × 15 = 180 व्यक्ति-दिन; 180 ÷ 20 = 9 दिन।","Scarce means limited; its antonym is abundant. / Scarce का अर्थ कम या दुर्लभ है; इसका विलोम Abundant है।","The sum of the first n natural numbers is n(n+1)/2. / पहली n प्राकृतिक संख्याओं का योग n(n+1)/2 होता है।","The Eighth Schedule lists the languages recognised by the Constitution. / आठवीं अनुसूची में संविधान द्वारा मान्यता प्राप्त भाषाएँ हैं।","Speed = 150 ÷ 10 = 15 m/s; 15 × 3.6 = 54 km/h. / गति = 150 ÷ 10 = 15 मी/से; 15 × 3.6 = 54 किमी/घंटा।","x ÷ 5 = 7, so x = 7 × 5 = 35. / x ÷ 5 = 7, इसलिए x = 7 × 5 = 35।","Article 368 provides the procedure for constitutional amendments. / अनुच्छेद 368 संविधान संशोधन की प्रक्रिया बताता है।","Privilege is the correct spelling. / Privilege सही वर्तनी है।","Average = (14 + 18 + 22 + 26) ÷ 4 = 20. / औसत = (14 + 18 + 22 + 26) ÷ 4 = 20।"]);
 addExplanations(railNtpcQuestions,["Average speed = 360 ÷ 4.5 = 80 km/h. / औसत गति = 360 ÷ 4.5 = 80 किमी/घंटा।","An ammeter measures electric current. / एमीटर विद्युत धारा मापता है।","The SI unit of force is the newton. / बल की SI इकाई न्यूटन है।","One notebook costs ₹175 ÷ 5 = ₹35; 8 cost ₹280. / एक कॉपी ₹35 की है; 8 कॉपी ₹280 की होंगी।","Leaves contain chlorophyll and are the main site of photosynthesis. / पत्तियों में क्लोरोफिल होता है और प्रकाश संश्लेषण मुख्यतः वहीं होता है।","India's first passenger train ran between Mumbai (then Bombay) and Thane in 1853. / भारत की पहली यात्री रेल 1853 में मुंबई (तत्कालीन बॉम्बे) और ठाणे के बीच चली।","Each term is doubled and 1 added: 47 × 2 + 1 = 95. / हर पद को दोगुना करके 1 जोड़ते हैं: 47 × 2 + 1 = 95।","Sunlight helps the skin produce vitamin D. / सूर्य के प्रकाश से त्वचा में विटामिन D बनता है।","Total distance = 240 + 360 = 600 m; speed = 600 ÷ 30 = 20 m/s = 72 km/h. / कुल दूरी 600 मीटर; गति 20 मी/से = 72 किमी/घंटा।","The Railway Board is headquartered in New Delhi. / रेलवे बोर्ड का मुख्यालय नई दिल्ली में है।"]);
 addExplanations(sscChslQuestions,["3/5 × 250 = 150. / 250 का 3/5 = 150।","Mars is called the Red Planet because iron-rich dust gives it a reddish appearance. / लौह-युक्त धूल के कारण मंगल लाल दिखाई देता है।","Environment is the correct spelling. / Environment सही वर्तनी है।","38 × 38 = 1,444, so the square root is 38. / 38 × 38 = 1,444, इसलिए वर्गमूल 38 है।","The Vice-President of India is the ex-officio Chairperson of the Rajya Sabha. / भारत के उपराष्ट्रपति राज्यसभा के पदेन सभापति होते हैं।"]);
 addExplanations(sscMtsQuestions,["A hexagon has six sides. / षट्भुज की छह भुजाएँ होती हैं।","Plants absorb carbon dioxide during photosynthesis. / प्रकाश संश्लेषण में पौधे कार्बन डाइऑक्साइड लेते हैं।","15% of 200 = 0.15 × 200 = 30. / 200 का 15% = 30।","Victory means success; defeat is its opposite. / Victory का अर्थ जीत है; इसका विलोम Defeat है।","Australia is the smallest continent by land area. / क्षेत्रफल के अनुसार ऑस्ट्रेलिया सबसे छोटा महाद्वीप है।"]);
 addExplanations(sscGdQuestions,["The BSF guards India's borders with Pakistan and Bangladesh. / BSF पाकिस्तान और बांग्लादेश से लगी सीमाओं की रक्षा करता है।","O negative red cells are commonly called the universal red-cell donor type; clinical transfusion still requires compatibility checks. / O नेगेटिव को सामान्यतः सार्वभौमिक लाल-कोशिका दाता कहा जाता है; वास्तविक transfusion में compatibility जाँचना जरूरी है।","Speed = 400 ÷ 80 = 5 m/s. / गति = 400 ÷ 80 = 5 मीटर/सेकंड।","Kidneys filter blood and help produce urine. / गुर्दे रक्त छानकर मूत्र बनाने में मदद करते हैं।","Rabindranath Tagore wrote India's National Anthem, Jana Gana Mana. / भारत का राष्ट्रगान जन गण मन रवीन्द्रनाथ टैगोर ने लिखा।"]);
 addExplanations(ibpsPoQuestions,["At 10% compound interest for 2 years, amount = P × 1.1² = 1.21P; ₹12,100 ÷ 1.21 = ₹10,000. / 2 वर्ष में राशि = P × 1.1² = 1.21P; ₹12,100 ÷ 1.21 = ₹10,000।","The pattern is ×2 + 1; 39 × 2 + 1 = 79. / क्रम ×2 + 1 है; 39 × 2 + 1 = 79।","Combined rate = 1/12 + 1/18 = 5/36 job per day; time = 36/5 = 7.2 days. / संयुक्त दर = 1/12 + 1/18 = 5/36 काम प्रतिदिन; समय = 36/5 = 7.2 दिन।","The RBI regulates payment and settlement systems under the Payment and Settlement Systems Act. / भुगतान और निपटान प्रणाली का नियमन RBI करता है।","A 12.5% loss means selling price is 87.5% of ₹800: ₹700. / 12.5% हानि पर विक्रय मूल्य ₹800 का 87.5%, यानी ₹700 है।","Prudent means careful, wise and sensible. / Prudent का अर्थ सावधान, समझदार और विवेकपूर्ण है।","Simple interest = ₹5,000 × 8 × 3 ÷ 100 = ₹1,200; amount = ₹6,200. / साधारण ब्याज ₹1,200; कुल राशि ₹6,200।","Total persons = 7 + 11 − 1 = 17 (P is counted once). / कुल व्यक्ति = 7 + 11 − 1 = 17 (P को एक बार गिना जाता है)।","A current account is designed for frequent business transactions. / चालू खाता बार-बार होने वाले व्यावसायिक लेन-देन के लिए है।","40% = 240, so the number = 240 ÷ 0.4 = 600. / संख्या = 240 ÷ 0.4 = 600।"]);



/* Batch 2: original bilingual practice questions with answer explanations. */
















/* Additional verified bilingual practice set: batch 2 */
















function quizQuestionKey(q){const question=String(q&&q.q||'').trim().toLowerCase().replace(/\s+/g,' ');const options=Array.isArray(q&&q.o)?q.o.map(x=>String(x).trim().toLowerCase().replace(/\s+/g,' ')).sort().join('|'):'';return question+'|'+options;}
// Original replacements for repeated question-and-option sets; keeps each bank's usable size unchanged.




function renderQuiz(box,type){
  const keys=['sscCglCategory','sscChslCategory','sscMtsCategory','sscGdCategory','railNtpcCategory','railGroupDCategory','railAlpCategory','railTechnicianCategory','ibpsPoCategory','ibpsClerkCategory','sbiPoCategory','sbiClerkCategory','opscPrelimsCategory','osscCglCategory','odishaPoliceCategory','ctCategory','generalCategory'];
  let en=currentLang==='en';
  const sectorGroups={ssc:['sscCglCategory','sscChslCategory','sscMtsCategory','sscGdCategory'],railway:['railNtpcCategory','railGroupDCategory','railAlpCategory','railTechnicianCategory'],banking:['ibpsPoCategory','ibpsClerkCategory','sbiPoCategory','sbiClerkCategory'],teaching:['ctCategory'],police:['odishaPoliceCategory'],odisha:['opscPrelimsCategory','osscCglCategory'],general:['generalCategory']};
  const sectorNames=en=>en?{ssc:'Central Government — SSC',railway:'Railway',banking:'Banking',teaching:'Teaching — CT / D.El.Ed',police:'Police',odisha:'Odisha State Government',general:'General Practice'}:{ssc:'केंद्र सरकार — SSC',railway:'रेलवे',banking:'बैंकिंग',teaching:'शिक्षा — CT / D.El.Ed',police:'पुलिस',odisha:'ओडिशा राज्य सरकार',general:'सामान्य अभ्यास'};
  const opts=keys.map(k=>'<option value="'+k+'">'+t(k)+'</option>').join('');
  const sectorOptions=Object.entries(sectorGroups).map(([key])=>'<option value="'+key+'">'+sectorNames(en)[key]+'</option>').join('');
  const labelsFor=lang=>lang==='en'?{intro:'Computer-based practice examination',rules:'Candidate Instructions',start:'Start Exam',time:'Time',questions:'Questions',marks:'Total Marks',q:'Question',prev:'Previous',next:'Save & Next',mark:'Mark for Review',unmark:'Remove Review',submit:'Submit Test',confirm:'Submit your test now?',answered:'Answered',blank:'Not Answered',review:'Marked for Review',done:'Test Submitted',correct:'Correct',wrong:'Incorrect',unanswered:'Unanswered',accuracy:'Accuracy',your:'Your answer',right:'Correct answer',none:'Not answered',retry:'Try Again',back:'Back to Resources'}:{intro:'कंप्यूटर आधारित अभ्यास परीक्षा',rules:'परीक्षार्थी के लिए निर्देश',start:'परीक्षा शुरू करें',time:'समय',questions:'प्रश्न',marks:'कुल अंक',q:'प्रश्न',prev:'पिछला',next:'सेव करें और आगे बढ़ें',mark:'Review के लिए रखें',unmark:'Review हटाएँ',submit:'परीक्षा जमा करें',confirm:'क्या आप परीक्षा जमा करना चाहते हैं?',answered:'उत्तर दिए',blank:'बिना उत्तर',review:'Review के लिए चिह्नित',done:'परीक्षा जमा हो गई',correct:'सही',wrong:'गलत',unanswered:'बिना उत्तर',accuracy:'सटीकता',your:'आपका उत्तर',right:'सही उत्तर',none:'उत्तर नहीं दिया',retry:'फिर से प्रयास करें',back:'संसाधनों पर जाएँ'};
  let L=labelsFor(currentLang);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const baseTotal=100;
  const examPatterns={
    sscCglCategory:{questions:100,minutes:60,marksPerQuestion:2,negative:0.5,label:'SSC CGL Tier-I 2026 practice sample; sectional timing not modelled'},
    sscChslCategory:{questions:100,minutes:60,marksPerQuestion:2,negative:0.5,label:'SSC CHSL Tier-I 2026 practice sample; sectional timing not modelled'},
    sscGdCategory:{questions:80,minutes:60,marksPerQuestion:2,negative:0.25,label:'SSC GD practice sample'},
    sscMtsCategory:{questions:20,minutes:20,marksPerQuestion:1,negative:0,label:'SSC MTS practice sample; official two-session pattern not modelled'},
    railNtpcCategory:{questions:100,minutes:90,marksPerQuestion:1,negative:1/3,label:'RRB NTPC CBT-I practice sample'},
    railGroupDCategory:{questions:100,minutes:90,marksPerQuestion:1,negative:1/3,label:'RRB Group D CBT practice sample'},
    railAlpCategory:{questions:75,minutes:60,marksPerQuestion:1,negative:1/3,label:'RRB ALP CBT-I practice sample'},
    railTechnicianCategory:{questions:100,minutes:90,marksPerQuestion:1,negative:1/3,label:'RRB Technician practice sample; check post-specific CEN'},
    ibpsPoCategory:{questions:100,minutes:60,marksPerQuestion:1,negative:0.25,label:'IBPS PO Prelims practice sample; sectional timing not modelled'},
    ibpsClerkCategory:{questions:100,minutes:60,marksPerQuestion:1,negative:0.25,label:'IBPS Clerk Prelims practice sample; sectional timing not modelled'},
    sbiPoCategory:{questions:100,minutes:60,marksPerQuestion:1,negative:0.25,label:'SBI PO Prelims practice sample; sectional timing not modelled'},
    sbiClerkCategory:{questions:100,minutes:60,marksPerQuestion:1,negative:0.25,label:'SBI Clerk Prelims practice sample; sectional timing not modelled'},
    ctCategory:{questions:90,minutes:90,marksPerQuestion:1,negative:0.25,label:'Odisha CT / D.El.Ed 2026 practice sample; 0.25 mark deducted per wrong answer'},
    opscPrelimsCategory:{questions:20,minutes:20,marksPerQuestion:1,negative:0,label:'OPSC practice sample; official paper pattern varies by recruitment'},
    osscCglCategory:{questions:20,minutes:20,marksPerQuestion:1,negative:0,label:'OSSC CGL practice sample; verify current recruitment notice'},
    odishaPoliceCategory:{questions:20,minutes:20,marksPerQuestion:1,negative:0,label:'Odisha Police practice sample; verify current recruitment notice'}
  };
  const getPattern=cat=>examPatterns[cat]||{questions:20,minutes:20,marksPerQuestion:1,negative:0,label:'Practice sample'};
  // Classify CT / D.El.Ed questions by subject. Odia-script questions are
  // detected directly so Odia grammar is not incorrectly placed in Reasoning.
  ctQuestions.forEach(q=>{
   const v=String(q.q||'').toLowerCase();
   q.practiceSection=/[\u0B00-\u0B7F]|odia word|odia language/.test(v)?'odia':
    /synonym|antonym|vocabulary|rapid|grammar|reported speech|past tense|plural|punctuat|phoneme|sound unit|conjunction|preposition|subject and a verb|part of speech|adjective|passive voice|correctly spelt|fill in the blank|closest in meaning|word is called|english language|article|comparative form|grammatically correct/.test(v)?'english':
    /right to education act|national curriculum framework|first president of india|capital of odisha|constitutional body conducts elections|election commission|national anthem|national song|national animal|national bird|national flower|parliament|lok sabha|rajya sabha|prime minister|general information|education commission|educational commission|ncte|ncert|scert|nep 2020|mid day meal|samagra shiksha/.test(v)?'ega':
    /percent|\d+%|hcf|lcm|ratio|average|simple interest|perimeter|area of|\d+\/\d+|cost of|speed|arithmetic mean|fraction|exponent|equation|angle measuring|square root|notebooks cost|how long is the class|\d+ cm|₹|multiplied|multiply|solve:|calculate|product of|sum of/.test(v)?'math':
    /child|teacher|classroom|piaget|vygotsky|erikson|learning|assessment|inclusive|pedagog|curriculum|bloom|motivation|dyslexia|learner|education|rte act|constructiv|development|facilitator|teaching|student|multiple intelligences|metacognition|moral development|psychosocial|zone of proximal|child.centred|lesson objective/.test(v)?'pedagogy':
    /plant|photosynthesis|gas|heart|blood|vitamin|kidney|gravity|renewable|solar|water from soil|environment|science|force|energy|animal|bird|river|lake|dam|national park|temple|planet|earth|hemisphere|boiling point|cell|water vapour|mineral|steel city|district|state animal|state bird|flower|highest peak|tropic of cancer|structural and functional unit of life|sense organ/.test(v)?'evs':
    /odisha|kalinga|constitution|independence|province|india|war|assembly|utkal|paika|bali jatra|konark|similipal|chilika|hirakud|lingaraj|tara tarini|president|governor|movement|freedom|capital of|first war|legislative|adikabi|chha mana|udayagiri|khandagiri/.test(v)?'social':'reasoning';
  });
  // Each exam uses its own dedicated question bank; no cross-sector mixing.
  const getPool=(cat,section='all')=>{const pools={
    sscCglCategory:sscCglQuestions,sscChslCategory:sscChslQuestions,sscMtsCategory:sscMtsQuestions,sscGdCategory:sscGdQuestions,
    railNtpcCategory:railNtpcQuestions,railGroupDCategory:railGroupDQuestions,railAlpCategory:railAlpQuestions,railTechnicianCategory:railTechnicianQuestions,
    ibpsPoCategory:ibpsPoQuestions,ibpsClerkCategory:ibpsClerkQuestions,sbiPoCategory:sbiPoQuestions,sbiClerkCategory:sbiClerkQuestions,
    ctCategory:ctQuestions,opscPrelimsCategory:opscPrelimsQuestions,osscCglCategory:osscCglQuestions,odishaPoliceCategory:odishaPoliceQuestions,
    generalCategory:sharedPracticeQuestions
  };const pool=pools[cat]||questions;const seen=new Set();const unique=pool.filter(q=>{const key=quizQuestionKey(q);if(seen.has(key))return false;seen.add(key);return true;});return cat==='ctCategory'&&section!=='all'?unique.filter(q=>q.practiceSection===section):unique;};
  // Full CT mocks take questions evenly across available subject groups. If a
  // group has fewer unseen questions, its remaining places are shared by others.
  const selectBalancedCtQuestions=(pool,count)=>{
    const sections=['pedagogy','odia','english','math','evs','social','reasoning','ega'];
    // SCERT's 90-question scheme: English 10, EGA 5, Reasoning 5,
    // Teaching Aptitude 10, and Odia, Mathematics, Social Science and Science 15 each.
    const weights=[10,15,10,15,15,15,5,5],totalWeight=weights.reduce((a,b)=>a+b,0);
    const buckets=sections.map(section=>pool.filter(q=>q.practiceSection===section));
    buckets.forEach(bucket=>{for(let i=bucket.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bucket[i],bucket[j]]=[bucket[j],bucket[i]];}});
    const raw=weights.map(weight=>count*weight/totalWeight);
    const quotas=raw.map(Math.floor);
    let remainder=count-quotas.reduce((a,b)=>a+b,0);
    const priority=raw.map((value,index)=>({index,fraction:value-quotas[index]})).sort((a,b)=>b.fraction-a.fraction);
    for(let i=0;i<priority.length&&remainder>0;i++,remainder--)quotas[priority[i].index]++;
    const selected=[],positions=buckets.map(()=>0);
    buckets.forEach((bucket,index)=>{
      const take=Math.min(quotas[index],bucket.length);
      selected.push(...bucket.slice(0,take));
      positions[index]=take;
    });
    let remaining=count-selected.length;
    while(remaining>0){
      let added=false;
      for(let i=0;i<buckets.length&&remaining>0;i++){
        if(positions[i]<buckets[i].length){selected.push(buckets[i][positions[i]++]);remaining--;added=true;}
      }
      if(!added)break;
    }
    return selected;
  };
  const requestedExamLength=()=>Number(document.getElementById('examLength')?.value||50);
  const getTotal=(cat,section='all')=>Math.min(cat==='ctCategory'?102:getPattern(cat).questions,getPool(cat,section).length,requestedExamLength());
  // Share the existing dedicated exam banks with the emergency UI; never replace them with a fixed demo set.
  window.__fjiGetExamPool=(cat,section='all')=>getPool(cat,section);
  window.__fjiGetExamPattern=cat=>getPattern(cat);
  box.innerHTML='<p class="resource-intro">'+L.intro+'</p><div class="quiz-toolbar"><label>'+(en?'Choose state for state-level exams:':'राज्य स्तरीय परीक्षा के लिए राज्य चुनें:')+' <select id="examState"><option value="all">'+(en?'All India — national exams':'अखिल भारतीय — राष्ट्रीय परीक्षाएँ')+'</option><option value="OD">Odisha — ओडिशा</option><option value="CG">Chhattisgarh — छत्तीसगढ़</option></select></label><label>'+(en?'Choose sector:':'सेक्टर चुनें:')+' <select id="examSector">'+sectorOptions+'</select></label><label>'+t('chooseExam')+' <select id="examCategory">'+opts+'</select></label><label>'+(en?'Paper length:':'प्रश्न-पत्र की लंबाई:')+' <select id="examLength"><option value="25">25 '+(en?'questions':'प्रश्न')+'</option><option value="50" selected>50 '+(en?'questions':'प्रश्न')+'</option><option value="90">90 '+(en?'questions':'प्रश्न')+'</option><option value="102">102 '+(en?'questions':'प्रश्न')+'</option></select></label><label id="ctSubjectWrap" hidden>'+(en?'CT / D.El.Ed subject:':'CT / D.El.Ed विषय:')+' <select id="ctSubject"><option value="all">'+(en?'All subjects — full mock':'सभी विषय — पूर्ण मॉक')+'</option><option value="pedagogy">'+(en?'Child Development & Pedagogy':'बाल विकास एवं शिक्षाशास्त्र')+'</option><option value="odia">'+(en?'Odia Language':'ओड़िया भाषा')+'</option><option value="english">'+(en?'English Language':'अंग्रेज़ी भाषा')+'</option><option value="math">'+(en?'Mathematics':'गणित')+'</option><option value="evs">'+(en?'Science & EVS':'विज्ञान एवं पर्यावरण')+'</option><option value="social">'+(en?'Social Science':'सामाजिक विज्ञान')+'</option><option value="ega">'+(en?'Education & General Awareness':'शिक्षा एवं सामान्य जागरूकता')+'</option><option value="reasoning">'+(en?'Reasoning':'तर्कशक्ति')+'</option></select></label></div><div id="examStart" class="exam-instructions"><h3>📋 '+L.rules+'</h3><ul><li>'+(en?'Read each question carefully.':'हर प्रश्न ध्यान से पढ़ें।')+'</li><li>'+(en?'Choose one option for each question.':'हर प्रश्न के लिए एक विकल्प चुनें।')+'</li><li>'+(en?'Use the palette to move between questions.':'Question Palette से प्रश्न बदलें।')+'</li><li>'+(en?'Mark questions for review and return later.':'बाद में देखने के लिए प्रश्न को Review में रखें।')+'</li><li id="examNegativeNote"></li><li>'+(en?'The test auto-submits when time ends.':'समय पूरा होने पर परीक्षा अपने आप जमा होगी।')+'</li></ul><p class="small">'+(en?'Practice only. Check the latest SCERT Odisha 2026–28 admission brochure for the current official pattern.':'यह केवल अभ्यास टेस्ट है। वर्तमान आधिकारिक पैटर्न के लिए SCERT Odisha का नवीनतम 2026–28 प्रवेश ब्रोशर देखें।')+'</p><div class="exam-meta"><div><b id="examQuestionCount">'+baseTotal+'</b>'+L.questions+'</div><div><b id="examTimeCount">'+baseTotal+'</b> min</div><div><b id="examMarkCount">'+baseTotal+'</b>'+L.marks+'</div></div><button id="startQuiz" type="button">'+L.start+'</button></div><div id="quizQuestions"></div><div id="quizFeedback" aria-live="polite"></div>';
  const stateSelect=document.getElementById('examState'),sectorSelect=document.getElementById('examSector'),examSelect=document.getElementById('examCategory'),ctSubject=document.getElementById('ctSubject'),ctSubjectWrap=document.getElementById('ctSubjectWrap');
  const stateNotice=document.createElement('p');stateNotice.id='examStateNotice';stateNotice.className='resource-intro';stateNotice.setAttribute('aria-live','polite');examSelect.parentElement.parentElement.after(stateNotice);
  const selectedSection=()=>examSelect.value==='ctCategory'&&ctSubject?ctSubject.value:'all';
  function filterExamsForSector(){
    const isStateSector=sectorSelect.value==='odisha';
    const state=stateSelect.value;
    const group=isStateSector?(state==='OD'?sectorGroups.odisha:[]):(sectorGroups[sectorSelect.value]||sectorGroups.ssc);
    const selected=examSelect.value;
    const stateUnavailable=isStateSector&&!group.length;
    stateNotice.textContent=stateUnavailable?(en?'A separate Chhattisgarh question bank is not available yet. Choose All India for SSC, Railway or Banking practice.':'छत्तीसगढ़ का अलग प्रश्न बैंक अभी उपलब्ध नहीं है। SSC, रेलवे या बैंकिंग अभ्यास के लिए अखिल भारतीय विकल्प चुनें।'):'';
    examSelect.disabled=stateUnavailable;
    document.getElementById('startQuiz').disabled=stateUnavailable;
    // Rebuild the native select with only this sector's exams. This is more
    // reliable on Android browsers than hiding individual <option> elements.
    examSelect.innerHTML=group.map(key=>'<option value="'+key+'">'+t(key)+'</option>').join('');
    examSelect.value=group.includes(selected)?selected:group[0];
    updateExamMeta();
  }
  sectorSelect.value='teaching';examSelect.value='ctCategory';stateSelect.value='all';
  stateSelect.addEventListener('change',()=>{if(stateSelect.value==='OD'||stateSelect.value==='CG')sectorSelect.value='odisha';else if(sectorSelect.value==='odisha')sectorSelect.value='teaching';filterExamsForSector();});
  sectorSelect.addEventListener('change',filterExamsForSector);
  const updateExamMeta=()=>{const cat=document.getElementById('examCategory').value,section=selectedSection();ctSubjectWrap.hidden=cat!=='ctCategory';const p=getPattern(cat),n=getTotal(cat,section),available=getPool(cat,section).length,startButton=document.getElementById('startQuiz');startButton.disabled=n===0;document.getElementById('examQuestionCount').textContent=n;document.getElementById('examStart').dataset.patternLabel=p.label||'Practice sample';document.getElementById('examTimeCount').textContent=cat==='ctCategory'&&n>=90?90:Math.max(1,Math.ceil(p.minutes*n/p.questions));document.getElementById('examMarkCount').textContent=n*(type==='daily'?1:p.marksPerQuestion);document.getElementById('examNegativeNote').textContent=(p.label?(en?'Mode: ':'मोड: ')+p.label+'. ':'')+(type==='daily'?(en?'Daily quiz has no negative marking. ':'डेली क्विज़ में नेगेटिव मार्किंग नहीं है। '):(p.negative>0?(en?'Negative marking: −'+p.negative+' per wrong answer. ':'नेगेटिव मार्किंग: हर गलत उत्तर पर '+p.negative+' अंक कटेंगे। '):(en?'No negative marking. ':'नेगेटिव मार्किंग नहीं है। ')))+(n===0?(en?'Questions for this subject are being added. Please choose another subject for now.':'इस विषय के प्रश्न अभी जोड़े जा रहे हैं। फिलहाल दूसरा विषय चुनें।'):(cat==='sscMtsCategory'?(en?'Sample practice only: official SSC MTS has two separately timed sessions with different marking rules.':'यह केवल अभ्यास नमूना है: आधिकारिक SSC MTS में अलग समय और अलग मार्किंग वाले दो सत्र होते हैं।'):(type!=='daily'&&n<p.questions?(en?'Question bank currently has '+available+' unique questions; this practice attempt uses the available questions, not the full official paper.':'अभी प्रश्न बैंक में '+available+' अलग प्रश्न हैं; यह अभ्यास टेस्ट उपलब्ध प्रश्नों से बनेगा, पूरा आधिकारिक पेपर नहीं।'):'')));};
  examSelect.addEventListener('change',()=>{if(ctSubject)ctSubject.value='all';updateExamMeta();});if(ctSubject)ctSubject.addEventListener('change',updateExamMeta);document.getElementById('examLength').addEventListener('change',updateExamMeta);filterExamsForSector();
  document.getElementById('startQuiz').onclick=()=>{
    const cat=document.getElementById('examCategory').value,section=selectedSection(),pattern=getPattern(cat),negativeMark=type==='daily'?0:pattern.negative,marksPerQuestion=type==='daily'?1:pattern.marksPerQuestion;
    let pool=getPool(cat,section);
    if(!pool.length){alert(en?'No questions are available in this selection yet. Please choose another exam or subject.':'इस चयन में अभी प्रश्न उपलब्ध नहीं हैं। कृपया दूसरी परीक्षा या विषय चुनें।');return;}
    window.fjiTrackEvent?.(type==='daily'?'daily_quiz_start':'mock_test_start', {exam_category:cat, subject:section, question_count:Math.min(getPattern(cat).questions,pool.length,requestedExamLength())});
    const seenByExam=window.__fjiUsedExamQuestions||(window.__fjiUsedExamQuestions={});
    const usageKey=type+':'+cat+':'+section;
    let savedSeen=[];try{savedSeen=JSON.parse(localStorage.getItem('fji_seen_exam_'+usageKey)||'[]');}catch(_){}
    const qKey=q=>String(q.q||'').trim().toLowerCase()+'|'+(q.o||[]).map(x=>String(x).trim().toLowerCase()).sort().join('|');
    // Migrate earlier history keys: option order was randomized before saving.
    const migratedSeen=savedSeen.map(key=>{
      const match=pool.find(q=>{
        const prefix=String(q.q||'').trim().toLowerCase()+'|';
        if(!key.startsWith(prefix))return false;
        const priorOptions=key.slice(prefix.length).split('|').map(x=>x.trim().toLowerCase()).sort();
        const currentOptions=(q.o||[]).map(x=>String(x).trim().toLowerCase()).sort();
        return priorOptions.length===currentOptions.length&&priorOptions.every((option,i)=>option===currentOptions[i]);
      });
      return match?qKey(match):key;
    });
    const seen=seenByExam[usageKey]||(seenByExam[usageKey]=new Set(migratedSeen));
    let fresh=pool.filter(q=>!seen.has(qKey(q)));
    // Use the remaining unseen questions first. Reset the cycle only when every
    // question in this exam/subject bank has already been attempted.
    if(!fresh.length){seen.clear();fresh=pool.slice();}
    // If fewer unseen questions remain than the requested paper size, top up with
    // previously attempted questions so every new paper still has its full length.
    if(fresh.length>0&&fresh.length<getTotal(cat,section)){const freshKeys=new Set(fresh.map(qKey));fresh=fresh.concat(pool.filter(q=>!freshKeys.has(qKey(q))));}
    const draftKey='fji_exam_draft_v1_'+usageKey;
    let restored=null;
    try{
      const candidate=JSON.parse(localStorage.getItem(draftKey)||'null');
      const valid=candidate&&candidate.version===1&&candidate.usageKey===usageKey&&Array.isArray(candidate.paper)&&candidate.paper.length>0&&candidate.paper.length<=getTotal(cat,section)&&Array.isArray(candidate.answers)&&candidate.answers.length===candidate.paper.length&&Array.isArray(candidate.marked)&&candidate.marked.length===candidate.paper.length&&Number.isInteger(candidate.idx)&&candidate.idx>=0&&candidate.idx<candidate.paper.length&&Number.isFinite(candidate.deadline)&&candidate.deadline>Date.now()&&candidate.paper.every((q,i)=>q&&typeof q.q==='string'&&Array.isArray(q.o)&&q.o.length===4&&q.o.every(x=>typeof x==='string')&&Number.isInteger(q.a)&&q.a>=0&&q.a<4&&pool.some(base=>qKey(base)===qKey(q))&&(candidate.answers[i]===null||(Number.isInteger(candidate.answers[i])&&candidate.answers[i]>=0&&candidate.answers[i]<4))&&typeof candidate.marked[i]==='boolean');
      if(valid&&confirm(en?'An unfinished test was found. Resume it with your saved answers?':'आपकी अधूरी परीक्षा मिली है। क्या सहेजे गए उत्तरों के साथ वहीं से शुरू करें?'))restored=candidate;
      else if(candidate)localStorage.removeItem(draftKey);
    }catch(_){try{localStorage.removeItem(draftKey);}catch(__){}}
    const shuffled=cat==='ctCategory'&&section==='all'?selectBalancedCtQuestions(fresh,getTotal(cat,section)):fresh.slice();for(let k=shuffled.length-1;k>0;k--){const z=Math.floor(Math.random()*(k+1));[shuffled[k],shuffled[z]]=[shuffled[z],shuffled[k]];}
    let paper=restored?restored.paper:shuffled.slice(0,getTotal(cat,section)).map(q=>{const order=q.o.map((_,i)=>i);for(let k=order.length-1;k>0;k--){const z=Math.floor(Math.random()*(k+1));[order[k],order[z]]=[order[z],order[k]];}return {...q,o:order.map(i=>q.o[i]),a:order.indexOf(q.a)};}),answers=restored?restored.answers:Array(paper.length).fill(null),marked=restored?restored.marked:Array(paper.length).fill(false);
    const allottedMinutes=cat==='ctCategory'&&paper.length>=90?90:Math.max(1,Math.ceil(pattern.minutes*paper.length/pattern.questions));let idx=restored?restored.idx:0,left=allottedMinutes*60,ended=false,timer=null,deadline=restored?restored.deadline:Date.now()+left*1000,lastAutoSubmit=false;
    left=Math.max(0,Math.ceil((deadline-Date.now())/1000));
    const qbox=document.getElementById('quizQuestions'),fb=document.getElementById('quizFeedback');
    function saveExamDraft(){try{localStorage.setItem(draftKey,JSON.stringify({version:1,usageKey,paper,answers,marked,idx,deadline}));}catch(_){}}
    saveExamDraft();
    const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
    document.getElementById('examStart').classList.add('hidden');
    function drawPalette(){
      const p=document.getElementById('examPalette');if(!p)return;
      p.innerHTML=paper.map((q,i)=>'<button type="button" data-index="'+i+'" class="'+(i===idx?'current ':'')+(answers[i]!==null?'answered ':'')+(marked[i]?'review':'')+'">'+(i+1)+'</button>').join('');
      p.querySelectorAll('button').forEach(b=>b.onclick=()=>{idx=Number(b.dataset.index);saveExamDraft();drawQuestion();});
      const st=document.getElementById('examStats');if(st)st.textContent=L.answered+': '+answers.filter(x=>x!==null).length+' · '+L.blank+': '+answers.filter(x=>x===null).length+' · '+L.review+': '+marked.filter(Boolean).length;
    }
    function finish(auto){
      if(ended)return;ended=true;lastAutoSubmit=!!auto;try{localStorage.removeItem(draftKey);}catch(_){}
      // Persist question history only after a completed/submitted attempt. An abandoned
      // attempt does not consume unseen questions. Keep each exam/subject history separate.
      paper.forEach(q=>seen.add(qKey(q)));
      try{localStorage.setItem('fji_seen_exam_'+usageKey,JSON.stringify([...seen]));}catch(_){}
      if('speechSynthesis' in window)window.speechSynthesis.cancel();if(timer)clearInterval(timer);if(window.__fjiActiveExamTimer===timer)window.__fjiActiveExamTimer=null;
      const right=answers.filter((v,i)=>v===paper[i].a).length,wrong=answers.filter((v,i)=>v!==null&&v!==paper[i].a).length,blank=paper.length-right-wrong,attempted=right+wrong,pct=attempted?Math.round(right/attempted*100):0,penalty=wrong*negativeMark,score=right*marksPerQuestion-penalty,maxScore=paper.length*marksPerQuestion,scoreText=Number.isInteger(score)?String(score):score.toFixed(2),maxScoreText=Number.isInteger(maxScore)?String(maxScore):maxScore.toFixed(2),penaltyText=Number.isInteger(penalty)?String(penalty):penalty.toFixed(2);
      window.fjiTrackEvent?.(type==='daily'?'daily_quiz_complete':'mock_test_complete', {exam_category:cat, subject:section, question_count:paper.length, correct_answers:right, incorrect_answers:wrong, unanswered:blank, score:score});
      const feedbackTip=wrong>0?(en?'Focus next on the '+wrong+' incorrect answer(s): read the explanation, note the concept, then retry a fresh mock.':wrong+' गलत उत्तरों पर ध्यान दें: व्याख्या पढ़ें, विषय का नोट बनाएँ और फिर नया मॉक टेस्ट दें।'):blank>0?(en?'Attempt the '+blank+' unanswered question(s) after revising the related topics.':blank+' बिना उत्तर वाले प्रश्नों के विषय दोहराकर अगली बार उन्हें हल करने का प्रयास करें।'):(en?'Excellent attempt. Revise briefly and try another mock to retain accuracy.':'बहुत अच्छा प्रयास। सटीकता बनाए रखने के लिए थोड़ा रिवीजन करें और अगला मॉक टेस्ट दें।');
      qbox.innerHTML='<div class="exam-instructions"><h2>'+L.done+'</h2><p>'+(auto?(en?'Time is over. Your test was submitted automatically.':'समय पूरा हुआ, परीक्षा अपने आप जमा हो गई।'):'')+'</p><div class="exam-summary"><div><b>'+right+'/'+paper.length+'</b>'+L.correct+'</div><div><b>'+wrong+'</b>'+L.wrong+'</div><div><b>'+blank+'</b>'+L.unanswered+'</div></div><p><b>'+(en?'Final score: ':'अंतिम अंक: ')+scoreText+'/'+maxScoreText+'</b><br>'+(en?'Negative marking penalty: ':'नेगेटिव मार्किंग कटौती: ')+penaltyText+'<br>'+L.accuracy+': '+pct+'%</p><p class="resource-intro"><b>'+(en?'Next step: ':'आगे की तैयारी: ')+'</b>'+esc(feedbackTip)+'</p><button id="retryExam">'+L.retry+'</button> <button id="backExam">'+L.back+'</button></div>'+(en?'<h3>Answer Review & Explanations</h3>':'<h3>उत्तर समीक्षा और व्याख्या</h3>')+'<button type="button" id="toggleWrongReview">'+(en?'Show incorrect / unanswered only':'केवल गलत / बिना उत्तर वाले दिखाएँ')+'</button><p class="small">'+(en?'Incorrect and unanswered questions are highlighted below.':'गलत और बिना उत्तर वाले प्रश्न नीचे अलग से दिखाए जाएँगे।')+'</p>'+paper.map((q,i)=>{const prompt=q.q.includes('|')?q.q.split('|')[en?0:1]:q.q;return '<div class="exam-review '+(answers[i]===q.a?'good':'bad')+'" data-review-correct="'+(answers[i]===q.a?'yes':'no')+'"><b>'+(i+1)+'. '+esc(prompt)+'</b><p>'+L.your+': '+esc(answers[i]===null?L.none:(/(?: \/ | \| )/.test(String(q.o[answers[i]]))?String(q.o[answers[i]]).split(/\s(?:\/|\|)\s/)[en?0:1]:q.o[answers[i]]))+'</p><p>'+L.right+': <b>'+esc(/(?: \/ | \| )/.test(String(q.o[q.a]))?String(q.o[q.a]).split(/\s(?:\/|\|)\s/)[en?0:1]:q.o[q.a])+'</b></p>'+'<p class="small"><b>'+(en?'Explanation: ':'व्याख्या: ')+'</b>'+esc(q.e?(/(?: \/ | \| )/.test(String(q.e))?String(q.e).split(/\s(?:\/|\|)\s/)[en?0:1]:q.e):(en?'Explanation not added yet.':'व्याख्या अभी जोड़ी नहीं गई है।'))+'</p>'+'</div>';}).join('');
      document.getElementById('retryExam').onclick=()=>renderQuiz(box,type);document.getElementById('backExam').onclick=()=>{if(window.__fjiExamLanguageRefresh){document.removeEventListener('fji-language-change',window.__fjiExamLanguageRefresh);window.__fjiExamLanguageRefresh=null;}showResource(type);};const reviewToggle=document.getElementById('toggleWrongReview');let wrongOnly=false;reviewToggle.onclick=()=>{wrongOnly=!wrongOnly;document.querySelectorAll('#quizQuestions .exam-review').forEach(el=>{el.style.display=wrongOnly&&el.dataset.reviewCorrect==='yes'?'none':'';});reviewToggle.textContent=wrongOnly?(en?'Show all questions':'सभी प्रश्न दिखाएँ'):(en?'Show incorrect / unanswered only':'केवल गलत / बिना उत्तर वाले दिखाएँ');};
    }
    function drawQuestion(){
      if('speechSynthesis' in window)window.speechSynthesis.cancel();
      const q=paper[idx],prompt=q.q.includes('|')?q.q.split('|')[en?0:1].trim():q.q;
      qbox.innerHTML='<div class="exam-workspace"><section class="exam-main"><div class="exam-head"><b>'+L.q+' '+(idx+1)+' / '+paper.length+'</b><span id="examTimer" class="exam-timer">'+clock(left)+'</span></div><p class="exam-question">'+esc(prompt)+'</p><div class="exam-actions"><button type="button" id="listenExamQuestion">🔊 '+(en?'Listen to question and options':'प्रश्न और विकल्प सुनें')+'</button><button type="button" id="stopExamAudio">⏹ '+(en?'Stop audio':'ऑडियो रोकें')+'</button></div>'+q.o.map((op,j)=>{const shown=/(?: \/ | \| )/.test(String(op))?String(op).split(/\s(?:\/|\|)\s/)[en?0:1]:op;return '<label class="exam-option"><input type="radio" name="examAnswer" value="'+j+'" '+(answers[idx]===j?'checked':'')+'><span><b>'+String.fromCharCode(65+j)+'.</b> '+esc(shown||op)+'</span></label>';}).join('')+'<div class="exam-actions"><button id="prevExam" '+(idx===0?'disabled':'')+'>'+L.prev+'</button><button id="markExam">'+(marked[idx]?L.unmark:L.mark)+'</button><button id="nextExam">'+(idx===paper.length-1?L.submit:L.next)+'</button></div></section><aside class="exam-side"><h3>Question Palette</h3><div id="examPalette" class="exam-palette"></div><p class="exam-legend">🟩 '+L.answered+'<br>⬜ '+L.blank+'<br>🟨 '+L.review+'</p><p id="examStats" class="small"></p><button id="submitExam" class="danger">'+L.submit+'</button></aside></div>';
      document.getElementById('listenExamQuestion').onclick=()=>{
        if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){alert(en?'Audio reading is not supported by this browser.':'इस ब्राउज़र में ऑडियो सुविधा उपलब्ध नहीं है।');return;}
        window.speechSynthesis.cancel();
        const spokenOptions=q.o.map((option,j)=>{const shown=/(?: \/ | \| )/.test(String(option))?String(option).split(/\s(?:\/|\|)\s/)[en?0:1]:option;return (en?'Option ':'विकल्प ')+String.fromCharCode(65+j)+': '+(shown||option);});const utterance=new SpeechSynthesisUtterance([prompt,...spokenOptions].join('. '));
        utterance.lang=en?'en-IN':'hi-IN';utterance.rate=0.9;
        window.speechSynthesis.speak(utterance);
      };
      document.getElementById('stopExamAudio').onclick=()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();};
      qbox.querySelectorAll('input[name="examAnswer"]').forEach(r=>r.onchange=()=>{answers[idx]=Number(r.value);drawPalette();saveExamDraft();});
      document.getElementById('prevExam').onclick=()=>{if(idx>0){idx--;saveExamDraft();drawQuestion();}};
      document.getElementById('markExam').onclick=()=>{marked[idx]=!marked[idx];drawPalette();saveExamDraft();document.getElementById('markExam').textContent=marked[idx]?L.unmark:L.mark;};
      document.getElementById('nextExam').onclick=()=>{if(idx===paper.length-1){if(confirm(L.confirm))finish(false);}else{idx++;saveExamDraft();drawQuestion();}};
      document.getElementById('submitExam').onclick=()=>{if(confirm(L.confirm))finish(false);};
      drawPalette();
    }
    document.getElementById('startQuiz').disabled=true;drawQuestion();
    timer=setInterval(()=>{if(ended)return;left=Math.max(0,Math.ceil((deadline-Date.now())/1000));const el=document.getElementById('examTimer');if(el)el.textContent=clock(left);if(left===0)finish(true);},250);
    window.__fjiActiveExamTimer=timer;
    const languageRefresh=event=>{if(!box.isConnected)return;en=event.detail.lang==='en';currentLang=event.detail.lang;L=labelsFor(currentLang);if(ended){ended=false;finish(lastAutoSubmit);}else{drawQuestion();}};
    if(window.__fjiExamLanguageRefresh)document.removeEventListener('fji-language-change',window.__fjiExamLanguageRefresh);window.__fjiExamLanguageRefresh=languageRefresh;document.addEventListener('fji-language-change',languageRefresh);
  };
}
 window.__fjiShowResource=showResource;
 document.getElementById('backHome').addEventListener('click',()=>{
  if(window.__fjiActiveExamTimer&&!confirm(currentLang==='en'?'Leave this test? Your answers are saved on this device and you can resume before the timer expires.':'क्या आप परीक्षा छोड़ना चाहते हैं? आपके उत्तर इसी डिवाइस में सेव रहेंगे और समय पूरा होने से पहले दोबारा शुरू कर सकते हैं।'))return;
  if(window.__fjiActiveExamTimer){clearInterval(window.__fjiActiveExamTimer);window.__fjiActiveExamTimer=null;}
  if(window.__fjiExamLanguageRefresh){document.removeEventListener('fji-language-change',window.__fjiExamLanguageRefresh);window.__fjiExamLanguageRefresh=null;}
  document.getElementById('resourcePage').classList.add('hidden');document.getElementById('homePage').classList.remove('hidden');
  document.querySelectorAll('[data-resource]').forEach(b=>b.classList.remove('active'));
 });
 // Resource language is synchronized by the fji-language-change event above.
})();
