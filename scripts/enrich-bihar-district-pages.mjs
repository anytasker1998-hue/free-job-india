import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  araria: ['Araria', 'araria.nic.in'],
  arwal: ['Arwal', 'arwal.nic.in'],
  aurangabad: ['Aurangabad', 'aurangabad.bih.nic.in'],
  banka: ['Banka', 'banka.nic.in'],
  begusarai: ['Begusarai', 'begusarai.nic.in'],
  bhagalpur: ['Bhagalpur', 'bhagalpur.nic.in'],
  bhojpur: ['Bhojpur', 'bhojpur.nic.in'],
  buxar: ['Buxar', 'buxar.nic.in'],
  darbhanga: ['Darbhanga', 'darbhanga.nic.in'],
  'east-champaran': ['East Champaran', 'eastchamparan.nic.in'],
  gaya: ['Gaya', 'gaya.nic.in'],
  gopalganj: ['Gopalganj', 'gopalganj.nic.in'],
  jamui: ['Jamui', 'jamui.nic.in'],
  jehanabad: ['Jehanabad', 'jehanabad.nic.in'],
  kaimur: ['Kaimur', 'kaimur.nic.in'],
  katihar: ['Katihar', 'katihar.nic.in'],
  khagaria: ['Khagaria', 'khagaria.nic.in'],
  kishanganj: ['Kishanganj', 'kishanganj.nic.in'],
  lakhisarai: ['Lakhisarai', 'lakhisarai.nic.in'],
  madhepura: ['Madhepura', 'madhepura.nic.in'],
  madhubani: ['Madhubani', 'madhubani.nic.in'],
  munger: ['Munger', 'munger.nic.in'],
  muzaffarpur: ['Muzaffarpur', 'muzaffarpur.nic.in'],
  nalanda: ['Nalanda', 'nalanda.nic.in'],
  nawada: ['Nawada', 'nawada.nic.in'],
  patna: ['Patna', 'patna.nic.in'],
  purnia: ['Purnia', 'purnea.nic.in'],
  rohtas: ['Rohtas', 'rohtas.nic.in'],
  saharsa: ['Saharsa', 'saharsa.nic.in'],
  samastipur: ['Samastipur', 'samastipur.nic.in'],
  saran: ['Saran', 'saran.nic.in'],
  sheikhpura: ['Sheikhpura', 'sheikhpura.nic.in'],
  sheohar: ['Sheohar', 'sheohar.nic.in'],
  sitamarhi: ['Sitamarhi', 'sitamarhi.nic.in'],
  siwan: ['Siwan', 'siwan.nic.in'],
  supaul: ['Supaul', 'supaul.nic.in'],
  vaishali: ['Vaishali', 'vaishali.nic.in'],
  'west-champaran': ['West Champaran', 'westchamparan.nic.in']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'bihar', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Bihar page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-bihar-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-bihar-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, use the official district administration website. Before acting on any vacancy information, read the original notification issued by the recruiting department and confirm the application link, eligibility, age limit, fee, selection process and closing date.</p>
<p><a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · <a href="https://bihar.s3waas.gov.in/" target="_blank" rel="noopener">Government of Bihar District Portal (all 38 districts)</a> · <a href="https://state.bihar.gov.in/yesd/CitizenHome.html" target="_blank" rel="noopener">Bihar Youth, Employment and Skill Development Department</a></p>
<h3>Bihar employment and career services</h3>
<p>The Government of Bihar's <a href="https://detjob.bihar.gov.in/" target="_blank" rel="noopener">Bihar Rojgar Setu / DETJOB portal</a> provides job-seeker registration, job search, applications, job-fair participation and employment assistance. For skill training, consult the <a href="https://biharskilldevelopmentmission.in/" target="_blank" rel="noopener">Bihar Skill Development Mission</a>. The Government of India's <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is an additional job-search and career-guidance resource.</p>
<h3>How to verify a district vacancy</h3>
<ul><li>Check the original notice on the recruiting department or official district administration website.</li><li>Confirm qualification, age limit, fee, reservation, selection stages and application deadline from the complete advertisement.</li><li>Submit applications only through the official link specified in the notification.</li></ul>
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
console.log('Bihar district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
