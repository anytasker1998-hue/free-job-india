import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  ariyalur: ['Ariyalur', 'ariyalur.nic.in'],
  chengalpattu: ['Chengalpattu', 'chengalpattu.nic.in'],
  chennai: ['Chennai', 'chennai.nic.in'],
  coimbatore: ['Coimbatore', 'coimbatore.nic.in'],
  cuddalore: ['Cuddalore', 'cuddalore.nic.in'],
  dharmapuri: ['Dharmapuri', 'dharmapuri.nic.in'],
  dindigul: ['Dindigul', 'dindigul.nic.in'],
  erode: ['Erode', 'erode.nic.in'],
  kallakurichi: ['Kallakurichi', 'kallakurichi.nic.in'],
  kancheepuram: ['Kancheepuram', 'kancheepuram.nic.in'],
  kanniyakumari: ['Kanniyakumari', 'kanniyakumari.nic.in'],
  karur: ['Karur', 'karur.nic.in'],
  krishnagiri: ['Krishnagiri', 'krishnagiri.nic.in'],
  madurai: ['Madurai', 'madurai.nic.in'],
  mayiladuthurai: ['Mayiladuthurai', 'mayiladuthurai.nic.in'],
  nagapattinam: ['Nagapattinam', 'www.nagapattinam.nic.in'],
  namakkal: ['Namakkal', 'namakkal.nic.in'],
  'the-nilgiris': ['The Nilgiris', 'nilgiris.nic.in'],
  perambalur: ['Perambalur', 'perambalur.nic.in'],
  pudukkottai: ['Pudukkottai', 'pudukkottai.nic.in'],
  ramanathapuram: ['Ramanathapuram', 'ramanathapuram.nic.in'],
  ranipet: ['Ranipet', 'ranipet.nic.in'],
  salem: ['Salem', 'salem.nic.in'],
  sivaganga: ['Sivaganga', 'sivaganga.nic.in'],
  tenkasi: ['Tenkasi', 'tenkasi.nic.in'],
  thanjavur: ['Thanjavur', 'thanjavur.nic.in'],
  theni: ['Theni', 'theni.nic.in'],
  thoothukudi: ['Thoothukudi', 'thoothukudi.nic.in'],
  tiruchirappalli: ['Tiruchirappalli', 'tiruchirappalli.nic.in'],
  tirunelveli: ['Tirunelveli', 'tirunelveli.nic.in'],
  tirupathur: ['Tirupathur', 'tirupathur.nic.in'],
  tiruppur: ['Tiruppur', 'tiruppur.nic.in'],
  tiruvallur: ['Tiruvallur', 'tiruvallur.nic.in'],
  tiruvannamalai: ['Tiruvannamalai', 'tiruvannamalai.nic.in'],
  tiruvarur: ['Tiruvarur', 'tiruvarur.nic.in'],
  vellore: ['Vellore', 'vellore.nic.in'],
  viluppuram: ['Viluppuram', 'viluppuram.nic.in'],
  virudhunagar: ['Virudhunagar', 'virudhunagar.nic.in']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'tamil-nadu', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Tamil Nadu page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-tamil-nadu-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-tamil-nadu-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district administration website. Recruitment notices may be issued by district offices, state departments or recruitment boards. Always read the original advertisement and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p><a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · <a href="https://www.tndistricts.nic.in/" target="_blank" rel="noopener">Government of Tamil Nadu District Portal (38 districts)</a> · <a href="https://www.tn.gov.in/" target="_blank" rel="noopener">Tamil Nadu State Portal</a></p>
<h3>Tamil Nadu employment and career services</h3>
<p>The Government of Tamil Nadu's <a href="https://employmentexchange.tn.gov.in/" target="_blank" rel="noopener">Department of Employment and Training</a> provides employment exchange registration, renewal, qualification updates and career guidance. Job seekers can use the <a href="https://tnvelaivaaippu.gov.in/Empower/" target="_blank" rel="noopener">TNVelaivaaippu Employment Portal</a> for online registration and renewal, and the <a href="https://www.tnprivatejobs.tn.gov.in/" target="_blank" rel="noopener">Tamil Nadu Private Jobs Portal</a> for private-sector opportunities. The <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is an additional resource.</p>
<h3>How to verify a district vacancy</h3>
<ul><li>Check the original notice on the recruiting department or official district administration website.</li><li>Confirm qualification, age limit, fee, reservation, selection stages and deadline from the complete advertisement.</li><li>Apply only through the official application link specified in the notification.</li></ul>
<p>Free Job India is an independent information portal. It does not conduct recruitment or guarantee selection.</p>
</section>
`;
  const intro = html.match(/<section\b[^>]*class=["']card["'][^>]*>[\s\S]*?<h1\b[\s\S]*?<\/section>/i);
  if (!intro) { skipped++; console.log('Intro section not found: ' + slug); continue; }
  const at = intro.index + intro[0].length;
  html = html.slice(0, at) + section + html.slice(at);
  fs.writeFileSync(file, html);
  updated++;
}
console.log('Tamil Nadu district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
