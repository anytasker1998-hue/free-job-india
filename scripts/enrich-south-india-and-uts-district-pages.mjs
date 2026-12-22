import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const states = {
  'tamil-nadu': {
    state: 'Tamil Nadu',
    portal: 'https://tamilnadu.s3waas.gov.in/',
    employment: 'https://employmentexchange.tn.gov.in/',
    employmentLabel: 'Tamil Nadu Department of Employment and Training',
    career: 'https://tnvelaivaaippu.gov.in/Empower/',
    careerLabel: 'TNVelaivaaippu Employment Exchange',
    districts: {
      ariyalur:['Ariyalur','ariyalur.nic.in'], chengalpattu:['Chengalpattu','chengalpattu.nic.in'], chennai:['Chennai','chennai.nic.in'],
      coimbatore:['Coimbatore','coimbatore.nic.in'], cuddalore:['Cuddalore','cuddalore.nic.in'], dharmapuri:['Dharmapuri','dharmapuri.nic.in'],
      dindigul:['Dindigul','dindigul.nic.in'], erode:['Erode','erode.nic.in'], kallakurichi:['Kallakurichi','kallakurichi.nic.in'],
      kancheepuram:['Kancheepuram','kancheepuram.nic.in'], kanniyakumari:['Kanniyakumari','kanniyakumari.nic.in'], karur:['Karur','karur.nic.in'],
      krishnagiri:['Krishnagiri','krishnagiri.nic.in'], madurai:['Madurai','madurai.nic.in'], mayiladuthurai:['Mayiladuthurai','mayiladuthurai.nic.in'],
      nagapattinam:['Nagapattinam','www.nagapattinam.nic.in'], namakkal:['Namakkal','namakkal.nic.in'], perambalur:['Perambalur','perambalur.nic.in'],
      pudukkottai:['Pudukkottai','pudukkottai.nic.in'], ramanathapuram:['Ramanathapuram','ramanathapuram.nic.in'], ranipet:['Ranipet','ranipet.nic.in'],
      salem:['Salem','salem.nic.in'], sivaganga:['Sivaganga','sivaganga.nic.in'], tenkasi:['Tenkasi','tenkasi.nic.in'],
      thanjavur:['Thanjavur','thanjavur.nic.in'], theni:['Theni','theni.nic.in'], thoothukudi:['Thoothukudi','thoothukudi.nic.in'],
      tiruchirappalli:['Tiruchirappalli','tiruchirappalli.nic.in'], tirunelveli:['Tirunelveli','tirunelveli.nic.in'],
      tirupathur:['Tirupathur','tirupathur.nic.in'], tiruppur:['Tiruppur','tiruppur.nic.in'], tiruvallur:['Tiruvallur','tiruvallur.nic.in'],
      tiruvannamalai:['Tiruvannamalai','tiruvannamalai.nic.in'], tiruvarur:['Tiruvarur','tiruvarur.nic.in'], vellore:['Vellore','vellore.nic.in'],
      viluppuram:['Viluppuram','viluppuram.nic.in'], virudhunagar:['Virudhunagar','virudhunagar.nic.in'], 'the-nilgiris':['The Nilgiris','nilgiris.nic.in']
    }
  },
  'kerala': {
    state: 'Kerala',
    portal: 'https://kerala.s3waas.gov.in/',
    employment: 'https://www.eemployment.kerala.gov.in/',
    employmentLabel: 'Employment@KERALA official job and employment services',
    career: 'https://employment.kerala.gov.in/en/help/',
    careerLabel: 'Kerala Employment Department registration guidance',
    districts: {
      alappuzha:['Alappuzha','alappuzha.nic.in'], ernakulam:['Ernakulam','ernakulam.nic.in'], idukki:['Idukki','idukki.nic.in'],
      kannur:['Kannur','kannur.nic.in'], kasaragod:['Kasaragod','kasargod.nic.in'], kollam:['Kollam','kollam.nic.in'],
      kottayam:['Kottayam','kottayam.nic.in'], kozhikode:['Kozhikode','kozhikode.nic.in'], malappuram:['Malappuram','malappuram.nic.in'],
      palakkad:['Palakkad','palakkad.nic.in'], pathanamthitta:['Pathanamthitta','pathanamthitta.nic.in'],
      thrissur:['Thrissur','thrissur.nic.in'], thiruvananthapuram:['Thiruvananthapuram','trivandrum.nic.in'], wayanad:['Wayanad','wayanad.gov.in']
    }
  },
  'delhi': {
    state: 'Delhi',
    portal: 'https://delhi.s3waas.gov.in/',
    employment: 'https://employment.delhi.gov.in/',
    employmentLabel: 'Directorate of Employment, Government of NCT of Delhi',
    career: 'https://ncs.gov.in/',
    careerLabel: 'National Career Service',
    districts: {
      central:['Central Delhi',''], 'central-north':['Central-North Delhi',''], east:['East Delhi','dmeast.delhi.gov.in'],
      'new-delhi':['New Delhi','dmnewdelhi.delhi.gov.in'], north:['North Delhi','dmnorth.delhi.gov.in'],
      'north-east':['North East Delhi','dmnortheast.delhi.gov.in'], 'north-west':['North West Delhi','dmnorthwest.delhi.gov.in'],
      'old-delhi':['Old Delhi',''], 'outer-north':['Outer North Delhi',''], south:['South Delhi','dmsouth.delhi.gov.in'],
      'south-east':['South East Delhi','dmsoutheast.delhi.gov.in'], 'south-west':['South West Delhi','dmsouthwest.delhi.gov.in'],
      west:['West Delhi','dmwest.delhi.gov.in']
    }
  },
  'andaman-nicobar': {
    state: 'Andaman and Nicobar Islands',
    portal: 'https://andaman.s3waas.gov.in/',
    employment: 'https://erecruitment.andamannicobar.gov.in/',
    employmentLabel: 'Andaman and Nicobar Administration e-Recruitment Portal',
    career: 'https://www.ncs.gov.in/',
    careerLabel: 'National Career Service',
    districts: {
      nicobar:['Nicobar','nicobars.andaman.nic.in'],
      'north-middle-andaman':['North and Middle Andaman','northmiddle.andaman.nic.in'],
      'south-andaman':['South Andaman','southandaman.nic.in']
    }
  }
};

let updated=0, skipped=0;
for (const [stateSlug, config] of Object.entries(states)) {
  for (const [slug, [district, domain]] of Object.entries(config.districts)) {
    const file=path.join(root,stateSlug,slug,'index.html');
    if(!fs.existsSync(file)){skipped++;console.log('Missing '+stateSlug+'/'+slug);continue;}
    let html=fs.readFileSync(file,'utf8');
    if(/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
       html.includes('id="fji-state-employment-resources"')){skipped++;continue;}
    const districtLink=domain
      ? '<a href="https://'+domain+'/" target="_blank" rel="noopener">Official '+district+' District Website</a>'
      : '<a href="'+config.portal+'" target="_blank" rel="noopener">Official '+config.state+' District Portal</a>';
    const section=`<section class="card" id="fji-state-employment-resources">
<h2>${district} District Profile and Government Resources</h2>
<p>Use the official district administration source for local government notices, department contacts, public services and district announcements in ${district}. District recruitment notices can be issued by the Collectorate, district departments, local bodies, courts, hospitals or other recruiting authorities. Check the issuing authority's original notice rather than relying only on a vacancy summary.</p>
<p>${districtLink} · <a href="${config.portal}" target="_blank" rel="noopener">Official ${config.state} District Directory</a> · <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a></p>
<h3>Local employment and career services</h3>
<p>${config.state} job seekers can use the ${config.employmentLabel} at <a href="${config.employment}" target="_blank" rel="noopener">${config.employmentLabel}</a>. Additional guidance is available through <a href="${config.career}" target="_blank" rel="noopener">${config.careerLabel}</a>. Check the service's current registration, eligibility and application instructions before submitting personal details.</p>
<h3>How to verify a district vacancy</h3>
<ul><li>Confirm the notification on the recruiting department or official district administration website.</li><li>Read the full advertisement for qualification, age limit, fee, reservation, selection stages and closing date.</li><li>Apply only through the official application link stated in the notification; never pay an intermediary for a government job.</li></ul>
<p>Free Job India is an independent information portal. It does not conduct recruitment or guarantee selection.</p>
</section>
`;
    const intro=html.match(/<section\b[^>]*class=["']card["'][^>]*>[\s\S]*?<h1\b[\s\S]*?<\/section>/i);
    if(!intro){skipped++;console.log('Intro section not found: '+stateSlug+'/'+slug);continue;}
    const at=intro.index+intro[0].length;
    html=html.slice(0,at)+section+html.slice(at);
    fs.writeFileSync(file,html);updated++;
  }
}
console.log('Tamil Nadu, Kerala, Delhi and Andaman district enrichment: '+updated+' pages updated; '+skipped+' skipped.');
