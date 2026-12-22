import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  balod: ['Balod', 'balod.gov.in'],
  'baloda-bazar': ['Baloda Bazar-Bhatapara', 'balodabazar.gov.in'],
  balrampur: ['Balrampur', 'balrampur.gov.in'],
  bastar: ['Bastar', 'bastar.gov.in'],
  bemetara: ['Bemetara', 'bemetara.gov.in'],
  bijapur: ['Bijapur', 'bijapur.gov.in'],
  bilaspur: ['Bilaspur', 'bilaspur.gov.in'],
  dantewada: ['Dantewada', 'dantewada.nic.in'],
  dhamtari: ['Dhamtari', 'dhamtari.gov.in'],
  durg: ['Durg', 'durg.gov.in'],
  gariaband: ['Gariaband', 'gariaband.gov.in'],
  'gaurela-pendra-marwahi': ['Gaurela-Pendra-Marwahi', 'gaurela-pendra-marwahi.cg.gov.in'],
  'janjgir-champa': ['Janjgir-Champa', 'janjgir-champa.gov.in'],
  jashpur: ['Jashpur', 'jashpur.nic.in'],
  kabirdham: ['Kabirdham (Kawardha)', 'kawardha.gov.in'],
  kanker: ['Kanker', 'kanker.gov.in'],
  'khairagarh-chhuikhadan-gandai': ['Khairagarh-Chhuikhadan-Gandai', 's351ef186e18dc00c2d31982567235c559.s3waas.gov.in'],
  kondagaon: ['Kondagaon', 'kondagaon.gov.in'],
  korba: ['Korba', 'korba.gov.in'],
  korea: ['Korea', 'korea.gov.in'],
  mahasamund: ['Mahasamund', 'mahasamund.gov.in'],
  'manendragarh-chirmiri-bharatpur': ['Manendragarh-Chirmiri-Bharatpur', 'manendragarh-chirmiri-bharatpur.cg.gov.in'],
  'mohla-manpur-ambagarh-chowki': ['Mohla-Manpur-Ambagarh Chowki', 'mohla-manpur-ambagarhchowki.cg.gov.in'],
  mungeli: ['Mungeli', 'mungeli.gov.in'],
  narayanpur: ['Narayanpur', 'narayanpur.gov.in'],
  raigarh: ['Raigarh', 'raigarh.gov.in'],
  raipur: ['Raipur', 'raipur.gov.in'],
  rajnandgaon: ['Rajnandgaon', 'rajnandgaon.gov.in'],
  sakti: ['Sakti', 'sakti.cg.gov.in'],
  'sarangarh-bilaigarh': ['Sarangarh-Bilaigarh', 'sarangarh-bilaigarh.cg.gov.in'],
  sukma: ['Sukma', 'sukma.gov.in'],
  surajpur: ['Surajpur', 'surajpur.gov.in'],
  surguja: ['Surguja', 'surguja.gov.in']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'chhattisgarh', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Chhattisgarh page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-chhattisgarh-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-chhattisgarh-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district website. Chhattisgarh's Employment Department also maintains district recruitment links. For every vacancy, read the original notification and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p><a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Website</a> · <a href="https://chhattisgarh.s3waas.gov.in/" target="_blank" rel="noopener">Government of Chhattisgarh District Portal</a> · <a href="https://erojgar.cg.gov.in/LandingSite/en/Dist_Recruitments.aspx" target="_blank" rel="noopener">Official District Recruitment Website Directory (33 districts)</a></p>
<h3>Chhattisgarh employment and career services</h3>
<p>The Government of Chhattisgarh's <a href="https://erojgar.cg.gov.in/" target="_blank" rel="noopener">Employment Department / e-Rojgar portal</a> provides job-seeker registration, renewal and employment assistance through district employment and self-employment guidance centres. Job seekers can also check the <a href="https://vyapam.cgstate.gov.in/" target="_blank" rel="noopener">Chhattisgarh Professional Examination Board (Vyapam)</a> for examination notices and the <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> for wider job search and career guidance.</p>
<h3>How to verify a district vacancy</h3>
<ul><li>Check the original notice on the recruiting department or district administration website.</li><li>Confirm qualification, age limit, fee, reservation, selection stages and deadline from the complete advertisement.</li><li>Apply only through the official application link specified in the notification.</li></ul>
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
console.log('Chhattisgarh district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
