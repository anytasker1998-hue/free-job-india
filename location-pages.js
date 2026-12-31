// Defer analytics until after the page's initial render to reduce mobile main-thread contention.
if(typeof window!=='undefined'&&!window.__fjiAnalyticsScheduled&&new URLSearchParams(window.location.search).get('fji_lighthouse')!=='1'){
 window.__fjiAnalyticsScheduled=true;
 const loadAnalytics=()=>{
  if(window.__fjiAnalyticsLoaded)return;
  window.__fjiAnalyticsLoaded=true;
  window.dataLayer=window.dataLayer||[];
  window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
  window.gtag('js',new Date());
  window.gtag('config','G-9BD370Z2PW',{allow_google_signals:false,allow_ad_personalization_signals:false});
  const locationContext=window.__fjiLocationPageContext;
  if(locationContext&&locationContext.stateCode&&!locationContext.isDistrict){
   window.gtag('event','state_page_view',{state_code:locationContext.stateCode,state_name:locationContext.stateName});
  }
  const gaScript=document.createElement('script');
  gaScript.async=true;
  gaScript.src='https://www.googletagmanager.com/gtag/js?id=G-9BD370Z2PW';
  document.head.appendChild(gaScript);
 };
 const schedule=callback=>window.requestIdleCallback?window.requestIdleCallback(callback,{timeout:4000}):window.setTimeout(callback,1800);
 if(document.readyState==='complete')schedule(loadAnalytics);
 else window.addEventListener('load',()=>schedule(loadAnalytics),{once:true});
}

const ROOT='https://freejobindia.online/';
const STATE_CODES={"andaman-nicobar":"AN","andhra-pradesh":"AP","arunachal-pradesh":"AR","assam":"AS","bihar":"BR","chandigarh":"CH","chhattisgarh":"CG","dadra-nagar-haveli-daman-diu":"DN","delhi":"DL","goa":"GA","gujarat":"GJ","haryana":"HR","himachal-pradesh":"HP","jammu-and-kashmir":"JK","jharkhand":"JH","karnataka":"KA","kerala":"KL","ladakh":"LA","lakshadweep":"LD","madhya-pradesh":"MP","maharashtra":"MH","manipur":"MN","meghalaya":"ML","mizoram":"MZ","nagaland":"NL","odisha":"OD","puducherry":"PY","punjab":"PB","rajasthan":"RJ","sikkim":"SK","tamil-nadu":"TN","telangana":"TS","tripura":"TR","uttar-pradesh":"UP","uttarakhand":"UK","west-bengal":"WB"};
const STATE_NAMES={"AN":"Andaman and Nicobar Islands","AP":"Andhra Pradesh","AR":"Arunachal Pradesh","AS":"Assam","BR":"Bihar","CH":"Chandigarh","CG":"Chhattisgarh","DN":"Dadra and Nagar Haveli and Daman and Diu","DL":"Delhi","GA":"Goa","GJ":"Gujarat","HR":"Haryana","HP":"Himachal Pradesh","JK":"Jammu and Kashmir","JH":"Jharkhand","KA":"Karnataka","KL":"Kerala","LA":"Ladakh","LD":"Lakshadweep","MP":"Madhya Pradesh","MH":"Maharashtra","MN":"Manipur","ML":"Meghalaya","MZ":"Mizoram","NL":"Nagaland","OD":"Odisha","PY":"Puducherry","PB":"Punjab","RJ":"Rajasthan","SK":"Sikkim","TN":"Tamil Nadu","TS":"Telangana","TR":"Tripura","UP":"Uttar Pradesh","UK":"Uttarakhand","WB":"West Bengal"};
const STATE_DISTRICTS={"andaman-nicobar":["nicobar","north-middle-andaman","south-andaman"],"andhra-pradesh":["alluri-sitharama-raju","anakapalli","ananthapuramu","annamayya","bapatla","chitoor","dr-b-r-ambedkar-konaseema","east-godavari","eluru","guntur","kakinada","krishna","kurnool","markapuram","nandyal","ntr","palnadu","parvathipuram-manyam","polavaram","prakasam","sri-potti-sriramulu-nellore","sri-sathya-sai","srikakulam","tirupati","visakhapatnam","vizianagaram","west-godavari","ysr-kadapa"],"arunachal-pradesh":["anjaw","bichom","changlang","dibang-valley","east-kameng","east-siang","kamle","keyi-panyor","kra-daadi","kurung-kumey","leparada","lohit","longding","lower-dibang-valley","lower-siang","lower-subansiri","namsai","pakke-kessang","papum-pare","shi-yomi","siang","tawang","tirap","upper-siang","upper-subansiri","west-kameng","west-siang"],"assam":["bajali","baksa","barpeta","biswanath","bongaigaon","cachar","charaideo","chirang","darrang","dhemaji","dhubri","dibrugarh","dima-hasao","goalpara","golaghat","hailakandi","hojai","jorhat","kamrup-metropolitan","kamrup","karbi-anglong","kokrajhar","lakhimpur","majuli","morigaon","nagaon","nalbari","sivasagar","sonitpur","south-salmara-mankachar","sribhumi","tamulpur","tinsukia","udalguri","west-karbi-anglong"],"bihar":["araria","arwal","aurangabad","banka","begusarai","bhagalpur","bhojpur","buxar","darbhanga","east-champaran","gaya","gopalganj","jamui","jehanabad","kaimur","katihar","khagaria","kishanganj","lakhisarai","madhepura","madhubani","munger","muzaffarpur","nalanda","nawada","patna","purnia","rohtas","saharsa","samastipur","saran","sheikhpura","sheohar","sitamarhi","siwan","supaul","vaishali","west-champaran"],"chandigarh":["chandigarh"],"chhattisgarh":["balod","baloda-bazar","balrampur","bastar","bemetara","bijapur","bilaspur","dantewada","dhamtari","durg","gariaband","gaurela-pendra-marwahi","janjgir-champa","jashpur","kabirdham","kanker","khairagarh-chhuikhadan-gandai","kondagaon","korba","korea","mahasamund","manendragarh-chirmiri-bharatpur","mohla-manpur-ambagarh-chowki","mungeli","narayanpur","raigarh","raipur","rajnandgaon","sakti","sarangarh-bilaigarh","sukma","surajpur","surguja"],"dadra-nagar-haveli-daman-diu":["dadra-and-nagar-haveli","daman","diu"],"delhi":["central-north","central","east","new-delhi","north-east","north-west","north","old-delhi","outer-north","south-east","south-west","south","west"],"goa":["kushavati","north-goa","south-goa"],"gujarat":["ahmedabad","amreli","anand","aravalli","banaskantha","bharuch","bhavnagar","botad","chhota-udepur","dahod","dang","devbhumi-dwarka","gandhinagar","gir-somnath","jamnagar","junagadh","kachchh","kheda","mahisagar","mehsana","morbi","narmada","navsari","panchmahal","patan","porbandar","rajkot","sabarkantha","surat","surendranagar","tapi","vadodara","valsad","vav-tharad"],"haryana":["ambala","bhiwani","charkhi-dadri","faridabad","fatehabad","gurugram","hansi","hisar","jhajjar","jind","kaithal","karnal","kurukshetra","mahendragarh","nuh","palwal","panchkula","panipat","rewari","rohtak","sirsa","sonipat","yamunanagar"],"himachal-pradesh":["bilaspur","chamba","hamirpur","kangra","kinnaur","kullu","lahaul-and-spiti","mandi","shimla","sirmaur","solan","una"],"jammu-and-kashmir":["anantnag","bandipora","baramulla","budgam","doda","ganderbal","jammu","kathua","kishtwar","kulgam","kupwara","poonch","pulwama","rajouri","ramban","reasi","samba","shopian","srinagar","udhampur"],"jharkhand":["bokaro","chatra","deoghar","dhanbad","dumka","east-singhbhum","garhwa","giridih","godda","gumla","hazaribagh","jamtara","khunti","koderma","latehar","lohardaga","pakur","palamu","ramgarh","ranchi","sahibganj","saraikela-kharsawan","simdega","west-singhbhum"],"karnataka":["bagalkote","ballari","belagavi","bengaluru-rural","bengaluru-south","bengaluru-urban","bidar","chamarajanagar","chikkaballapura","chikkamagaluru","chitradurga","dakshina-kannada","davanagere","dharwad","gadag","hassan","haveri","kalaburagi","kodagu","kolar","koppal","mandya","mysuru","raichur","shivamogga","tumakuru","udupi","uttara-kannada","vijayanagara","vijayapura","yadgir"],"kerala":["alappuzha","ernakulam","idukki","kannur","kasaragod","kollam","kottayam","kozhikode","malappuram","palakkad","pathanamthitta","thiruvananthapuram","thrissur","wayanad"],"ladakh":["changthang","drass","kargil","leh","nubra","sankoo","sham","zanskar"],"lakshadweep":["lakshadweep-district"],"madhya-pradesh":["agar-malwa","alirajpur","anuppur","ashoknagar","balaghat","barwani","betul","bhind","bhopal","burhanpur","chhatarpur","chhindwara","damoh","datia","dewas","dhar","dindori","guna","gwalior","harda","indore","jabalpur","jhabua","katni","khandwa","khargone","maihar","mandla","mandsaur","mauganj","morena","narmadapuram","narsinghpur","neemuch","niwari","pandhurna","panna","raisen","rajgarh","ratlam","rewa","sagar","satna","sehore","seoni","shahdol","shajapur","sheopur","shivpuri","sidhi","singrauli","tikamgarh","ujjain","umaria","vidisha"],"maharashtra":["ahilyanagar","akola","amravati","beed","bhandara","buldhana","chandrapur","chhatrapati-sambhajinagar","dharashiv","dhule","gadchiroli","gondia","hingoli","jalgaon","jalna","kolhapur","latur","mumbai-city","mumbai-suburban","nagpur","nanded","nandurbar","nashik","palghar","parbhani","pune","raigad","ratnagiri","sangli","satara","sindhudurg","solapur","thane","wardha","washim","yavatmal"],"manipur":["bishnupur","chandel","churachandpur","imphal-east","imphal-west","jiribam","kakching","kamjong","kangpokpi","noney","pherzawl","senapati","tamenglong","tengnoupal","thoubal","ukhrul"],"meghalaya":["east-garo-hills","east-jaintia-hills","east-khasi-hills","eastern-west-khasi-hills","north-garo-hills","ri-bhoi","south-garo-hills","south-west-garo-hills","south-west-khasi-hills","west-garo-hills","west-jaintia-hills","west-khasi-hills"],"mizoram":["aizawl","champhai","hnahthial","khawzawl","kolasib","lawngtlai","lunglei","mamit","saitual","serchhip","siaha"],"nagaland":["chumoukedima","dimapur","kiphire","kohima","longleng","meluri","mokokchung","mon","niuland","noklak","peren","phek","shamator","tseminyu","tuensang","wokha","zunheboto"],"odisha":["angul","balangir","balasore","bargarh","bhadrak","boudh","cuttack","deogarh","dhenkanal","gajapati","ganjam","jagatsinghpur","jajpur","jharsuguda","kalahandi","kandhamal","kendrapara","keonjhar","khordha","koraput","malkangiri","mayurbhanj","nabarangpur","nayagarh","nuapada","puri","rayagada","sambalpur","subarnapur","sundargarh"],"puducherry":["karaikal","mahe","puducherry","yanam"],"punjab":["amritsar","barnala","bathinda","faridkot","fatehgarh-sahib","fazilka","ferozepur","gurdaspur","hoshiarpur","jalandhar","kapurthala","ludhiana","malerkotla","mansa","moga","pathankot","patiala","rupnagar","sangrur","sas-nagar","shaheed-bhagat-singh-nagar","sri-muktsar-sahib","tarn-taran"],"rajasthan":["ajmer","alwar","balotra","banswara","baran","barmer","beawar","bharatpur","bhilwara","bikaner","bundi","chittorgarh","churu","dausa","deeg","dholpur","didwana-kuchaman","dungarpur","hanumangarh","jaipur","jaisalmer","jalore","jhalawar","jhunjhunu","jodhpur","karauli","khairthal-tijara","kota","kotputli-behror","nagaur","pali","phalodi","pratapgarh","rajsamand","salumbar","sawai-madhopur","sikar","sirohi","sri-ganganagar","tonk","udaipur"],"sikkim":["gangtok","gyalshing","mangan","namchi","pakyong","soreng"],"tamil-nadu":["ariyalur","chengalpattu","chennai","coimbatore","cuddalore","dharmapuri","dindigul","erode","kallakurichi","kancheepuram","kanniyakumari","karur","krishnagiri","madurai","mayiladuthurai","nagapattinam","namakkal","perambalur","pudukkottai","ramanathapuram","ranipet","salem","sivaganga","tenkasi","thanjavur","the-nilgiris","theni","thoothukudi","tiruchirappalli","tirunelveli","tirupathur","tiruppur","tiruvallur","tiruvannamalai","tiruvarur","vellore","viluppuram","virudhunagar"],"telangana":["adilabad","bhadradri-kothagudem","hanumakonda","hyderabad","jagtial","jangaon","jayashankar-bhupalpally","jogulamba-gadwal","kamareddy","karimnagar","khammam","kumuram-bheem","mahabubabad","mahabubnagar","mancherial","medak","medchal-malkajgiri","mulugu","nagarkurnool","nalgonda","narayanpet","nirmal","nizamabad","peddapalli","rajanna-sircilla","rangareddy","sangareddy","siddipet","suryapet","vikarabad","wanaparthy","warangal","yadadri-bhuvanagiri"],"tripura":["dhalai","gomati","khowai","north-tripura","sepahijala","south-tripura","unakoti","west-tripura"],"uttar-pradesh":["agra","aligarh","ambedkar-nagar","amethi","amroha","auraiya","ayodhya","azamgarh","baghpat","bahraich","ballia","balrampur","banda","barabanki","bareilly","basti","bhadohi","bijnor","budaun","bulandshahr","chandauli","chitrakoot","deoria","etah","etawah","farrukhabad","fatehpur","firozabad","gautam-buddha-nagar","ghaziabad","ghazipur","gonda","gorakhpur","hamirpur","hapur","hardoi","hathras","jalaun","jaunpur","jhansi","kannauj","kanpur-dehat","kanpur-nagar","kasganj","kaushambi","kushinagar","lakhimpur-kheri","lalitpur","lucknow","maharajganj","mahoba","mainpuri","mathura","mau","meerut","mirzapur","moradabad","muzaffarnagar","pilibhit","pratapgarh","prayagraj","raebareli","rampur","saharanpur","sambhal","sant-kabir-nagar","shahjahanpur","shamli","shravasti","siddharthnagar","sitapur","sonbhadra","sultanpur","unnao","varanasi"],"uttarakhand":["almora","bageshwar","chamoli","champawat","dehradun","haridwar","nainital","pauri-garhwal","pithoragarh","rudraprayag","tehri-garhwal","udham-singh-nagar","uttarkashi"],"west-bengal":["alipurduar","bankura","birbhum","cooch-behar","dakshin-dinajpur","darjeeling","hooghly","howrah","jalpaiguri","jhargram","kalimpong","kolkata","malda","murshidabad","nadia","north-24-parganas","paschim-bardhaman","paschim-medinipur","purba-bardhaman","purba-medinipur","purulia","south-24-parganas","uttar-dinajpur"]};
const config={apiKey:'AIzaSyAy4xmG4l3A-6Scmb2HplUtuDpNOjN0_PM',authDomain:'free-job-india-e8971.firebaseapp.com',databaseURL:'https://free-job-india-e8971-default-rtdb.firebaseio.com',projectId:'free-job-india-e8971',storageBucket:'free-job-india-e8971.firebasestorage.app',messagingSenderId:'195035148870',appId:'1:195035148870:web:211c38b79f35937f9c5047'};
const basePath=new URL(ROOT).pathname;const relativePath=location.pathname.startsWith(basePath)?location.pathname.slice(basePath.length):location.pathname.replace(/^\/+/, '');const parts=relativePath.split('/').filter(Boolean),stateSlug=parts[0]||'',isJobPage=stateSlug==='jobs',isIndiaDirectory=stateSlug==='india',districtSlug=(isJobPage||isIndiaDirectory)?'':(parts[1]||'');
const stateCode=STATE_CODES[stateSlug]||'',stateName=STATE_NAMES[stateCode]||stateSlug.replace(/-/g,' ');
window.__fjiLocationPageContext=stateCode?{stateCode,stateName,isDistrict:!!districtSlug}:null;
const districtAliases={'khordha':['khordha','khurda','bhubaneswar','bbsr'],'papum-pare':['papum pare','itanagar','itanagar capital region'],'bhadohi':['bhadohi','sant ravidas nagar'],'sant-ravidas-nagar':['bhadohi','sant ravidas nagar'],'subarnapur':['subarnapur','sonepur'],'balasore':['balasore','baleswar'],'kaimur':['kaimur','bhabua'],'purnia':['purnia','purnea'],'east-champaran':['east champaran','purbi champaran','purba champaran'],'west-champaran':['west champaran','pashchim champaran','paschim champaran'],'sundargarh':['sundargarh','rourkela'],'ganjam':['ganjam','berhampur','brahmapur'],'mayurbhanj':['mayurbhanj','baripada'],'koraput':['koraput','jeypore'],'kalahandi':['kalahandi','bhawanipatna'],'jagatsinghpur':['jagatsinghpur','paradip'],'keonjhar':['keonjhar','kendujhar'],'balangir':['balangir','bolangir'],'jajpur':['jajpur','jajpur road'],'bargarh':['bargarh','baragarh']};
const districtName=districtSlug.replace(/-/g,' ');
const normalize=v=>{
 const hindiMap=[[/ओडिशा|उड़ीसा|उड़िसा/g,' odisha '],[/बिहार/g,' bihar '],[/झारखंड/g,' jharkhand '],[/पश्चिम बंगाल/g,' west bengal '],[/उत्तर प्रदेश/g,' uttar pradesh '],[/उत्तराखंड/g,' uttarakhand '],[/मध्य प्रदेश/g,' madhya pradesh '],[/राजस्थान/g,' rajasthan '],[/महाराष्ट्र/g,' maharashtra '],[/गुजरात/g,' gujarat '],[/हरियाणा/g,' haryana '],[/पंजाब/g,' punjab '],[/दिल्ली/g,' delhi '],[/छत्तीसगढ़|छत्तीसगढ़/g,' chhattisgarh '],[/कर्नाटक/g,' karnataka '],[/केरल/g,' kerala '],[/तमिलनाडु/g,' tamil nadu '],[/तेलंगाना/g,' telangana '],[/आंध्र प्रदेश/g,' andhra pradesh '],[/असम/g,' assam '],[/मणिपुर/g,' manipur '],[/मेघालय/g,' meghalaya '],[/मिजोरम/g,' mizoram '],[/नागालैंड/g,' nagaland '],[/त्रिपुरा/g,' tripura '],[/सिक्किम/g,' sikkim '],[/गोवा/g,' goa '],[/अरुणाचल प्रदेश/g,' arunachal pradesh '],[/हिमाचल प्रदेश/g,' himachal pradesh '],[/जम्मू और कश्मीर|जम्मू कश्मीर/g,' jammu and kashmir '],[/लद्दाख/g,' ladakh '],[/पुडुचेरी|पुदुचेरी/g,' puducherry ']];
 let value=String(v||'');for(const [re,replacement] of hindiMap)value=value.replace(re,replacement);value=value.replace(/\borissa\b/gi,'odisha');
 return value.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const qs=new URLSearchParams();
if(stateCode)qs.set('fjiState',stateCode);
if(districtSlug)qs.set('fjiDistrict',districtSlug);
const targetUrl=ROOT+(qs.toString()?'?'+qs.toString():'');

function ensureLocationFavicons(){
 const links=[
  {rel:'icon',type:'image/svg+xml',href:ROOT+'assets/free-job-india-logo.svg'},
  {rel:'icon',type:'image/png',sizes:'192x192',href:ROOT+'assets/free-job-india-icon-192.png'}
 ];
 for(const item of links){
  const exists=[...document.querySelectorAll('link[rel="icon"]')].some(link=>link.href===item.href);
  if(!exists){const link=document.createElement('link');Object.assign(link,item);document.head.append(link);}
 }
 if(!document.querySelector('meta[name="theme-color"]')){
  const meta=document.createElement('meta');meta.name='theme-color';meta.content='#17365d';document.head.append(meta);
 }
}
function installOrganizationSchema(){
 if(document.querySelector('script[data-fji-organization-schema]'))return;
 const script=document.createElement('script');
 script.type='application/ld+json';
 script.dataset.fjiOrganizationSchema='true';
 script.textContent=JSON.stringify({
  "@context":"https://schema.org","@type":"Organization",
  "@id":ROOT+"#organization","name":"Free Job India","url":ROOT,
  "logo":{"@type":"ImageObject","url":ROOT+"assets/free-job-india-icon-192.png"},
  "founder":{"@type":"Person","name":"Rinu Behera"},
  "description":"Free Job India shares government and private job updates, recruitment notifications, admit cards, results and employment information across India."
 });
 document.head.appendChild(script);
}
function installBrand(){
 const header=document.querySelector('header');if(!header)return;
 ensureLocationFavicons();
 header.innerHTML='<a class="fji-loc-brand" href="'+ROOT+'" aria-label="Free Job India Home"><img src="'+ROOT+'assets/free-job-india-logo.svg" width="62" height="62" alt="FreeJobsIndia logo" decoding="async"><span>FREE JOB INDIA</span></a><p class="fji-loc-tagline">Latest Government &amp; Private Jobs | Admit Card | Results | Employment Updates</p><button type="button" class="fji-loc-menu-toggle" aria-expanded="false" aria-controls="fji-loc-nav">☰ Menu</button>';
 const nav=document.createElement('nav');nav.id='fji-loc-nav';nav.className='fji-loc-nav';nav.innerHTML='<div class="fji-loc-row"><a href="'+ROOT+'">Home</a><a href="'+ROOT+'?fjiSection=Latest%20Jobs">Latest Jobs</a><a href="'+ROOT+'?fjiSection=Admit%20Card">Admit Card</a><a href="'+ROOT+'?fjiSection=Results">Results</a><a href="'+ROOT+'?fjiSection=Answer%20Key">Answer Key</a><a href="'+ROOT+'?fjiSection=Syllabus">Syllabus</a><a href="'+ROOT+'?fjiSection=Exam%20Dates">Exam Dates</a><a href="'+ROOT+'?fjiSection=Last%20Date%20Reminder">Last Date Reminder</a><a href="'+ROOT+'?fjiSection=Job%20Archive">Job Archive</a><a href="'+ROOT+'?fjiSection=Tools">Tools</a><a href="'+ROOT+'india/">All States &amp; Districts</a><a href="'+ROOT+'?fjiSection=Post%20Job">Post Job</a><a href="'+ROOT+'?fjiSection=Admin">Admin</a></div><div class="fji-loc-row fji-loc-cats"><a href="'+ROOT+'?fjiCategory=Government">All India Govt Jobs</a><a href="'+ROOT+'?fjiCategory=State%20Government">State Govt Jobs</a><a href="'+ROOT+'?fjiCategory=Bank">Bank Jobs</a><a href="'+ROOT+'?fjiCategory=Teaching">Teaching Jobs</a><a href="'+ROOT+'?fjiCategory=Engineering">Engineering Jobs</a><a href="'+ROOT+'?fjiCategory=Railway">Railway Jobs</a><a href="'+ROOT+'?fjiCategory=Police%20Defence">Police/Defence Jobs</a></div><div class="fji-loc-row fji-loc-quals"><strong>Qualification Jobs:</strong><a href="'+ROOT+'?fjiQualification=8th">8th Pass</a><a href="'+ROOT+'?fjiQualification=10th">10th Pass</a><a href="'+ROOT+'?fjiQualification=12th">12th Pass</a><a href="'+ROOT+'?fjiQualification=Graduation">Graduation</a><a href="'+ROOT+'?fjiQualification=BA">BA</a><a href="'+ROOT+'?fjiQualification=BSc">BSc</a><a href="'+ROOT+'?fjiQualification=BCom">BCom</a><a href="'+ROOT+'?fjiQualification=ITI">ITI</a><a href="'+ROOT+'?fjiQualification=Diploma">Diploma</a><a href="'+ROOT+'?fjiQualification=BTech">BTech / BE</a><a href="'+ROOT+'?fjiQualification=BEd">B.Ed</a><a href="'+ROOT+'?fjiQualification=Postgraduate">Post Graduate</a><a href="'+ROOT+'">All Jobs</a></div>';
 const style=document.createElement('style');style.textContent='header{padding:14px 10px!important}.fji-loc-brand{display:inline-flex;align-items:center;gap:10px;color:#fff!important;text-decoration:none;font-size:clamp(21px,4vw,30px);font-weight:900}.fji-loc-brand img{width:62px;height:62px;flex:none}.fji-loc-tagline{margin:5px 0 0;color:#fff;font-size:clamp(12px,2vw,16px);font-weight:700}.fji-loc-menu-toggle{display:none;margin-top:8px;padding:8px 14px;border:1px solid #d7e1ec;border-radius:7px;background:#fff;color:#17365d;font:700 13px Arial,sans-serif;cursor:pointer}.fji-loc-nav[hidden]{display:none!important}.fji-loc-nav{background:#fff;border-bottom:1px solid #dce3eb;padding:7px;display:grid;gap:6px}.fji-loc-row{display:flex;flex-wrap:wrap;justify-content:center;gap:5px}.fji-loc-row a{display:inline-block;padding:7px 9px;border:1px solid #d7e1ec;border-radius:6px;background:#f7fafc;color:#174b87;text-decoration:none;font-size:12px;font-weight:700}.fji-loc-quals{background:#f0f8f1;padding:7px;border-radius:7px}.fji-loc-quals strong{font-size:12px;align-self:center}@media(max-width:600px){.fji-loc-menu-toggle{display:inline-block}.fji-loc-nav{max-height:65vh;overflow-y:auto}.fji-loc-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.fji-loc-row a{text-align:center;padding:8px 3px;font-size:11px}.fji-loc-brand img{width:52px;height:52px}}';
 document.head.append(style);header.insertAdjacentElement('afterend',nav);const menuToggle=header.querySelector('.fji-loc-menu-toggle');const mobileNav=window.matchMedia('(max-width:600px)');const syncNav=()=>{if(mobileNav.matches){nav.hidden=true;menuToggle.hidden=false;}else{nav.hidden=false;menuToggle.hidden=true;menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰ Menu';}};syncNav();menuToggle.addEventListener('click',()=>{nav.hidden=!nav.hidden;const expanded=!nav.hidden;menuToggle.setAttribute('aria-expanded',String(expanded));menuToggle.textContent=expanded?'✕ Close Menu':'☰ Menu';});if(mobileNav.addEventListener)mobileNav.addEventListener('change',syncNav);else mobileNav.addListener(syncNav);
}
function matchesLocation(job){
 if(isIndiaDirectory)return true;
 const locationText=normalize([job.location,job.locationHi].join(' '));
 const explicitState=normalize([job.state,job.stateName,job.stateCode].join(' '));
 const explicitDistrict=normalize([job.district,job.districtName].join(' '));
 const allText=normalize([locationText,explicitState,explicitDistrict].join(' '));
 const contains=(text,terms)=>terms.filter(Boolean).some(term=>(' '+text+' ').includes(' '+normalize(term)+' '));
 const nationalPattern=/(^| )(all india|all states|across india|across all states|pan india|india wide|nationwide|all over india|anywhere in india|central government|central govt|government of india|govt of india)( |$)/;
 if(nationalPattern.test(allText))return true;

 const stateNameTerm=normalize(stateName);
 const explicitStateTokens=explicitState.split(' ');
 const explicitStateCode=explicitStateTokens.includes(stateCode.toLowerCase())||(stateCode==='OD'&&explicitStateTokens.includes('or'));
 const explicitStateMatch=!!stateNameTerm&&(' '+explicitState+' ').includes(' '+stateNameTerm+' ');
 const explicitOtherState=Object.entries(STATE_NAMES).some(([code,name])=>code!==stateCode&&(explicitStateTokens.includes(code.toLowerCase())||(' '+explicitState+' ').includes(' '+normalize(name)+' ')));
 if(explicitOtherState)return false;
 const locationStateMatch=!!stateNameTerm&&(' '+locationText+' ').includes(' '+stateNameTerm+' ');
 const locationCodeMatch=locationText.split(' ').includes(stateCode.toLowerCase());
 const districtSlugs=STATE_DISTRICTS[stateSlug]||[];
 const districtTerms=districtSlugs.flatMap(slug=>[slug.replace(/-/g,' '),...(districtAliases[slug]||[])]);
 const stateCityAliases={AN:['port blair'],AP:['amaravati','visakhapatnam','vijayawada','tirupati'],AR:['itanagar'],AS:['guwahati','dispur'],BR:['patna'],CH:['chandigarh'],CG:['raipur'],DN:['silvassa','daman','diu'],DL:['delhi','new delhi'],GA:['panaji'],GJ:['ahmedabad','gandhinagar','surat','vadodara'],HR:['gurugram','gurgaon','faridabad','hisar'],HP:['shimla','dharamshala'],JK:['srinagar','jammu'],JH:['ranchi','jamshedpur','dhanbad'],KA:['bengaluru','bangalore','mysuru','mysore'],KL:['thiruvananthapuram','trivandrum','kochi','ernakulam'],LA:['leh','kargil'],LD:['kavaratti'],MP:['bhopal','indore','jabalpur','gwalior'],MH:['mumbai','pune','nagpur','thane'],MN:['imphal'],ML:['shillong'],MZ:['aizawl'],NL:['kohima','dimapur'],OD:['bhubaneswar','bbsr','cuttack','rourkela'],PY:['puducherry','pondicherry'],PB:['amritsar','ludhiana','jalandhar','patiala'],RJ:['jaipur','jodhpur','udaipur'],SK:['gangtok'],TN:['chennai','coimbatore','madurai'],TS:['hyderabad','secunderabad'],TR:['agartala'],UP:['lucknow','kanpur','noida','prayagraj','varanasi'],UK:['dehradun','haridwar','haldwani'],WB:['kolkata','howrah','siliguri','durgapur']};

 if(!districtSlug){
  return explicitStateMatch||explicitStateCode||locationStateMatch||locationCodeMatch||contains(allText,districtTerms)||contains(locationText,stateCityAliases[stateCode]||[]);
 }

 const selectedNames=districtAliases[districtSlug]||[districtName];
 const selectedTerms=[districtName,...selectedNames];
 if(contains(explicitDistrict,selectedTerms)||contains(locationText,selectedTerms))return true;

 const otherDistrictTerms=districtSlugs.filter(slug=>slug!==districtSlug).flatMap(slug=>[slug.replace(/-/g,' '),...(districtAliases[slug]||[])]);
 if(contains(explicitDistrict,otherDistrictTerms)||contains(locationText,otherDistrictTerms))return false;

 const statewideMarker=/(^| )(statewide|state wide|all districts|every district|entire state|throughout (the )?state)( |$)/.test(allText);
 const districtFieldIsState=!!stateNameTerm&&(explicitDistrict===stateNameTerm||explicitDistrict===stateCode.toLowerCase());
 const explicitDistrictIsGeneric=!explicitDistrict||districtFieldIsState||/(^| )(state|statewide|all districts|every district|entire state)( |$)/.test(explicitDistrict);
 if(statewideMarker)return explicitStateMatch||explicitStateCode||locationStateMatch||locationCodeMatch;
 if(!explicitDistrictIsGeneric)return false;
 // A state-only vacancy belongs on every district page in that state.
 return explicitStateMatch||explicitStateCode||locationStateMatch||locationCodeMatch;
}
function normalizedLegacyJob(j){
 const x={...(j||{})};x.applyUrl=String(x.applyUrl||x.apply||'').trim();if(!x.apply)x.apply=x.applyUrl;
 if(!x.qualification){const m=String(x.details||'').match(/(?:educational\s+)?qualification\s*[:：-]\s*([\s\S]*?)(?=\s+(?:age\s+limit|application\s+dates?|last\s+date|selection\s+process|application\s+fee)\s*[:：-]|$)/i);if(m)x.qualification=m[1].replace(/\s+/g,' ').trim().slice(0,260);}
 if(!x.category){const t=[x.title,x.org,x.details].join(' '),rules=[['Bank',/\b(bank|banking|ibps|sbi|rbi|nabard)\b/i],['Railway',/\b(railway|railways|rrb|r[.]r[.]c[.])\b/i],['Teaching',/\b(teacher|teaching|faculty|professor|lecturer|ctet|tet|pgt|tgt)\b/i],['Police Defence',/\b(police|army|navy|air force|constable|crpf|bsf)\b/i],['Engineering',/\b(engineer|engineering|technical trainee)\b/i],['State Government',/\b(ossc|osssc|opsc|bpsc|uppsc|mppsc|rpsc|tnpsc|state govt)\b/i],['Government',/\b(upsc|ssc|staff selection|public service commission|government of india|central govt)\b/i]];const found=rules.find(r=>r[1].test(t));if(found)x.category=found[0];}
 if(!/^\d{4}-\d{2}-\d{2}$/.test(String(x.lastDate||''))){const t=String(x.details||''),m=t.match(/(?:last\s*date|closing\s*date|application\s+dates?)[^:：-]{0,35}[:：-]?([\s\S]{0,140})/i);if(m){const dates=[...m[1].matchAll(/\b(\d{1,2})\s+(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?,?\s+(20\d{2})\b/gi)];if(dates.length){const d=dates[dates.length-1],mo=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].indexOf(d[2].slice(0,3).toLowerCase())+1;x.lastDate=d[3]+'-'+String(mo).padStart(2,'0')+'-'+String(d[1]).padStart(2,'0');}}}
 return x;
}
function showApprovedJobs(data){
 const jobs=Object.entries(data||{}).map(([id,j])=>[id,normalizedLegacyJob(j)]).filter(([id,j])=>matchesLocation(j)).sort((a,b)=>Number(b[1]?.createdAt||0)-Number(a[1]?.createdAt||0));
 const main=document.querySelector('main');if(!main)return;
 let section=document.getElementById('districtApprovedJobs')||document.getElementById('fjiLocationJobs');
 if(!section){section=document.createElement('section');section.className='card';main.append(section);}
 section.id='fjiLocationJobs';
 const place=districtSlug?districtName.replace(/\b\w/g,c=>c.toUpperCase()):stateName;
 const heading=section.parentElement&&Array.from(section.parentElement.children).find(el=>el!==section&&el.tagName==='H2');
 const headingText='Latest Approved Jobs in '+place;
 if(heading)heading.textContent=headingText;
 section.innerHTML=(heading?'':'<h2>'+esc(headingText)+'</h2>')+'<p>Latest Government &amp; Private Jobs | Admit Card | Results | Employment Updates</p><p><a class="cta" href="'+targetUrl+'">See only '+esc(place)+' jobs on main portal</a> <a href="'+ROOT+'">Home</a></p>'+(jobs.length?jobs.map(([id,j])=>'<article class="fji-location-job"><h3><a href="'+ROOT+'?job='+encodeURIComponent(id)+'">'+esc(j.title||'Job Notification')+'</a></h3><p><b>'+esc(j.org||'')+'</b></p><p>📍 '+esc(j.location||'')+'</p>'+(j.qualification?'<p><b>Qualification:</b> '+esc(j.qualification)+'</p>':'')+(j.category?'<p><b>Sector:</b> '+esc(j.category)+'</p>':'')+(j.salary?'<p><b>Salary:</b> '+esc(j.salary)+'</p>':'')+(j.lastDate?'<p><b>Last Date:</b> '+esc(j.lastDate)+'</p>':'')+(/^\d{4}-\d{2}-\d{2}$/.test(String(j.lastDate||''))&&j.lastDate<new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())?'<p><b>Status:</b> APPLICATION CLOSED</p>':'')+(/^https?:\/\/\S+$/i.test(String(j.applyUrl||j.apply||''))?'<p><a class="cta" href="'+esc(j.applyUrl||j.apply)+'" target="_blank" rel="noopener">Official Apply Link</a></p>':'')+'</article>').join(''):'<p class="note">अभी इस '+(districtSlug?'जिले':'राज्य')+' के लिए कोई approved और active job उपलब्ध नहीं है। नौकरी approve होने पर यहाँ अपने-आप दिखाई देगी।</p>');
 const css=document.getElementById('fji-location-css');if(!css){const st=document.createElement('style');st.id='fji-location-css';st.textContent='.fji-location-job{border:1px solid #dce3eb;border-radius:9px;padding:14px;margin:12px 0;background:#fff}.fji-location-job h3{margin:0 0 8px;font-size:18px}.fji-location-job p{margin:6px 0}';document.head.append(st);}
}
function ensureLocationPagePreferences(){
 const cssHref=ROOT+'assets/css/site-preferences.css';
 if(![...document.querySelectorAll('link[rel="stylesheet"]')].some(link=>link.href===cssHref)){
  const link=document.createElement('link');link.rel='stylesheet';link.href=cssHref;document.head.append(link);
 }
 if(!document.getElementById('fji-page-preferences')&&!document.querySelector('script[data-fji-page-preferences]')){
  const script=document.createElement('script');script.src=ROOT+'assets/js/site-preferences.js';script.dataset.fjiPagePreferences='true';script.defer=true;document.head.append(script);
 }
}
ensureLocationPagePreferences();

function installDistrictResources(){
 if(stateSlug!=='madhya-pradesh'||!districtSlug||document.getElementById('fji-mp-district-resources')||Array.from(document.querySelectorAll('main h2')).some(h=>/district profile/i.test(h.textContent)))return;
 const portals={"agar-malwa":"agarmalwa.nic.in","alirajpur":"alirajpur.nic.in","anuppur":"anuppur.nic.in","ashoknagar":"ashoknagar.nic.in","balaghat":"balaghat.nic.in","barwani":"barwani.nic.in","betul":"betul.nic.in","bhind":"bhind.nic.in","bhopal":"bhopal.nic.in","burhanpur":"burhanpur.nic.in","chhatarpur":"chhatarpur.nic.in","chhindwara":"chhindwara.nic.in","damoh":"damoh.nic.in","datia":"datia.nic.in","dewas":"dewas.nic.in","dhar":"dhar.nic.in","dindori":"dindori.nic.in","guna":"guna.nic.in","gwalior":"gwalior.nic.in","harda":"harda.nic.in","indore":"indore.nic.in","jabalpur":"jabalpur.nic.in","jhabua":"jhabua.nic.in","katni":"katni.nic.in","khandwa":"khandwa.nic.in","khargone":"khargone.nic.in","maihar":"maihar.nic.in","mandla":"mandla.nic.in","mandsaur":"mandsaur.nic.in","mauganj":"mauganj.nic.in","morena":"morena.nic.in","narmadapuram":"narmadapuram.nic.in","narsinghpur":"narsinghpur.nic.in","neemuch":"neemuch.nic.in","niwari":"niwari.nic.in","panna":"panna.nic.in","pandhurna":"pandhurna.nic.in","raisen":"raisen.nic.in","rajgarh":"rajgarh.nic.in","ratlam":"ratlam.nic.in","rewa":"rewa.nic.in","sagar":"sagar.nic.in","satna":"satna.nic.in","sehore":"sehore.nic.in","seoni":"seoni.nic.in","shahdol":"shahdol.nic.in","shajapur":"shajapur.nic.in","sheopur":"sheopur.nic.in","shivpuri":"shivpuri.nic.in","sidhi":"sidhi.nic.in","singrauli":"singrauli.nic.in","tikamgarh":"tikamgarh.nic.in","ujjain":"ujjain.nic.in","umaria":"umaria.nic.in","vidisha":"vidisha.nic.in"};
 const host=portals[districtSlug];if(!host)return;
 const main=document.querySelector('main');if(!main)return;
 const jobs=document.getElementById('districtApprovedJobs');if(!jobs)return;
 const place=districtSlug.split('-').map(word=>word.charAt(0).toUpperCase()+word.slice(1)).join(' ');
 const section=document.createElement('section');section.className='card';section.id='fji-mp-district-resources';
 section.innerHTML='<h2>'+esc(place)+' District Profile and Local Employment Information</h2>'+
 '<p>For district-level administration, public notices and department information, consult the official '+esc(place)+' district website. Check its current notices and department pages for local recruitment announcements. A vacancy should be treated as official only when the recruiting department publishes a notification with the post, eligibility, dates and application method.</p>'+
 '<p><a href="https://'+host+'/" target="_blank" rel="noopener">Official '+esc(place)+' District Administration Portal</a> · <a href="https://mpdistricts.nic.in/" target="_blank" rel="noopener">Madhya Pradesh Government District Directory</a></p>'+
 '<h3>Employment and career services</h3><p>The Government of Madhya Pradesh’s <a href="https://www.merayuva.mp.gov.in/" target="_blank" rel="noopener">Mera Yuva Madhya Pradesh portal</a> provides employment, skill-development and career-guidance information. The Government of India’s <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is another job-search resource. These services do not replace the official recruitment notice.</p>'+
 '<h3>Before applying</h3><ul><li>Confirm the notice on the district administration or recruiting department website.</li><li>Check qualification, age limit, fees, selection process and application dates.</li><li>Apply only through the official application link stated in the notification.</li></ul>'+
 '<p>Free Job India is an independent information portal; it does not conduct recruitment or guarantee selection.</p>';
 jobs.parentNode.insertBefore(section,jobs);
}

// Ensure state and district pages share the same persistent display controls.
if(!document.querySelector('script[src*="assets/js/site-preferences.js"]')){
 const preferencesScript=document.createElement('script');
 preferencesScript.src=ROOT+'assets/js/site-preferences.js';
 preferencesScript.defer=true;
 document.head.appendChild(preferencesScript);
}
installOrganizationSchema();
installBrand();
installDistrictResources();
async function loadApprovedJobsFallback(){
 try{
  const response=await fetch('https://steep-brook-6285free-job-india-spam-protection.anytasker1998.workers.dev/approved-jobs',{headers:{accept:'application/json'},cache:'no-store'});
  if(!response.ok)throw new Error('Worker API HTTP '+response.status);
  const data=await response.json();
  if(!data||typeof data!=='object'||Array.isArray(data))throw new Error('Worker API returned invalid data');
  // An empty Worker payload is not proof that the public database is empty.
  // Treat it as a failed primary read so the Firebase listener can try next.
  if(Object.keys(data).length===0)throw new Error('Worker API returned an empty approvedJobs feed');
  showApprovedJobs(data);
  return true;
 }catch(error){
  console.error('Free Job India approvedJobs Worker load failed:',error);
  return false;
 }
}
function showLocationLoadError(){
 let target=document.getElementById('districtApprovedJobs')||document.getElementById('fjiLocationJobs');
 if(!target){
  const main=document.querySelector('main');
  if(main){target=document.createElement('section');target.className='card';main.append(target);}
 }
 if(target){
  target.id='fjiLocationJobs';
  const heading=target.parentElement&&Array.from(target.parentElement.children).find(el=>el!==target&&el.tagName==='H2');
  if(heading)heading.textContent='Latest Approved Jobs';
  target.innerHTML=(heading?'':'<h2>Latest Approved Jobs</h2>')+'<p class="note">Jobs डेटा लोड नहीं हो पाया। कृपया कुछ देर बाद पुनः प्रयास करें।</p>';
 }
}
if(!isJobPage){
 (async()=>{
  // Use the same server-side approvedJobs feed as the SEO generator first.
  // Firebase client access is only a fallback, so a stale/empty client read
  // cannot hide jobs that the server can read.
  const workerLoaded=await loadApprovedJobsFallback();
  if(workerLoaded)return;
  try{
   const [{initializeApp},{getDatabase,ref,onValue}]=await Promise.all([
    import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js')
   ]);
   const app=initializeApp(config,'fji-location-'+stateSlug+'-'+districtSlug);
   const db=getDatabase(app);
   onValue(ref(db,'approvedJobs'),snap=>{
    const data=snap.val();
    if(data&&Object.keys(data).length)showApprovedJobs(data);
    else showApprovedJobs({});
   },err=>{
    console.error('Free Job India approvedJobs Firebase fallback failed:',err);
    showLocationLoadError();
   });
  }catch(error){
   console.error('Free Job India location jobs initialization failed:',error);
   showLocationLoadError();
  }
 })();
}
