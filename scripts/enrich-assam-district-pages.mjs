import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  bajali: ['Bajali', 'bajali.assam.gov.in'],
  baksa: ['Baksa', 'baksa.assam.gov.in'],
  barpeta: ['Barpeta', 'barpeta.assam.gov.in'],
  biswanath: ['Biswanath', 'biswanath.gov.in'],
  bongaigaon: ['Bongaigaon', 'bongaigaon.gov.in'],
  cachar: ['Cachar', 'cachar.gov.in'],
  charaideo: ['Charaideo', 'charaideo.gov.in'],
  chirang: ['Chirang', 'chirang.gov.in'],
  darrang: ['Darrang', 'darrang.nic.in'],
  dhemaji: ['Dhemaji', 'dhemaji.gov.in'],
  dhubri: ['Dhubri', 'dhubri.assam.gov.in'],
  dibrugarh: ['Dibrugarh', 'dibrugarh.gov.in'],
  'dima-hasao': ['Dima Hasao', 'dimahasao.assam.gov.in'],
  goalpara: ['Goalpara', 'goalpara.gov.in'],
  golaghat: ['Golaghat', 'golaghat.gov.in'],
  hailakandi: ['Hailakandi', 'hailakandi.gov.in'],
  hojai: ['Hojai', 'hojai.assam.gov.in'],
  jorhat: ['Jorhat', 'jorhat.gov.in'],
  kamrup: ['Kamrup', 'kamrup.assam.gov.in'],
  'kamrup-metropolitan': ['Kamrup Metropolitan', 'kamrupmetro.assam.gov.in'],
  'karbi-anglong': ['Karbi Anglong', 'karbianglong.gov.in'],
  kokrajhar: ['Kokrajhar', 'kokrajhar.assam.gov.in'],
  lakhimpur: ['Lakhimpur', 'lakhimpur.nic.in'],
  majuli: ['Majuli', 'majuli.gov.in'],
  morigaon: ['Morigaon', 'morigaon.gov.in'],
  nagaon: ['Nagaon', 'nagaon.gov.in'],
  nalbari: ['Nalbari', 'nalbari.gov.in'],
  sivasagar: ['Sivasagar', 'sivasagar.assam.gov.in'],
  sonitpur: ['Sonitpur', 'sonitpur.gov.in'],
  'south-salmara-mankachar': ['South Salmara-Mankachar', 'southsalmaramankachar.assam.gov.in'],
  sribhumi: ['Sribhumi (formerly Karimganj)', 'sribhumi.assam.gov.in'],
  tamulpur: ['Tamulpur', 'tamulpur.assam.gov.in'],
  tinsukia: ['Tinsukia', 'tinsukia.assam.gov.in'],
  udalguri: ['Udalguri', 'udalguri.assam.gov.in'],
  'west-karbi-anglong': ['West Karbi Anglong', 'westkarbianglong.assam.gov.in']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'assam', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Assam page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-assam-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-assam-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district administration website. Recruitment notices may be issued by district offices, state departments or recruitment boards. Always read the original advertisement and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p><a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · <a href="https://gad.assam.gov.in/index.php/information-and-services/district-websites" target="_blank" rel="noopener">Government of Assam District Websites Directory</a> · <a href="https://assam.gov.in/" target="_blank" rel="noopener">Assam State Portal</a></p>
<h3>Assam employment and career services</h3>
<p>The Government of Assam's <a href="https://employment.assam.gov.in/" target="_blank" rel="noopener">Employment Exchange Portal</a> provides online employment registration and renewal for job seekers. For government recruitment notices, also check the relevant recruiting department and the <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> for wider job search and career guidance.</p>
<h3>How to verify a district vacancy</h3>
<ul><li>Confirm the advertisement on the recruiting department or official district administration website.</li><li>Check qualification, age limit, fee, reservation, selection stages and deadline in the complete notice.</li><li>Apply only through the official application link specified in the notification.</li></ul>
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
console.log('Assam district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
