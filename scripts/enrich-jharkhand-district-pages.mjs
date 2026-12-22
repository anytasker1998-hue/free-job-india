import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  bokaro: ['Bokaro', 'bokaro.nic.in'],
  chatra: ['Chatra', 'chatra.nic.in'],
  deoghar: ['Deoghar', 'deoghar.nic.in'],
  dhanbad: ['Dhanbad', 'dhanbad.nic.in'],
  dumka: ['Dumka', 'dumka.nic.in'],
  'east-singhbhum': ['East Singhbhum (Jamshedpur)', 'jamshedpur.nic.in'],
  garhwa: ['Garhwa', 'garhwa.nic.in'],
  giridih: ['Giridih', 'giridih.nic.in'],
  godda: ['Godda', 'godda.nic.in'],
  gumla: ['Gumla', 'gumla.nic.in'],
  hazaribagh: ['Hazaribagh', 'hazaribag.nic.in'],
  jamtara: ['Jamtara', 'jamtara.nic.in'],
  khunti: ['Khunti', 'khunti.nic.in'],
  koderma: ['Koderma', 'koderma.nic.in'],
  latehar: ['Latehar', 'latehar.nic.in'],
  lohardaga: ['Lohardaga', 'lohardaga.nic.in'],
  pakur: ['Pakur', 'pakur.nic.in'],
  palamu: ['Palamu', 'palamu.nic.in'],
  ramgarh: ['Ramgarh', 'ramgarh.nic.in'],
  ranchi: ['Ranchi', 'ranchi.nic.in'],
  sahibganj: ['Sahibganj', 'sahibganj.nic.in'],
  'saraikela-kharsawan': ['Seraikela-Kharsawan', 'seraikela.nic.in'],
  simdega: ['Simdega', 'simdega.nic.in'],
  'west-singhbhum': ['West Singhbhum (Chaibasa)', 'chaibasa.nic.in']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'jharkhand', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Jharkhand page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-jharkhand-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-jharkhand-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district administration website. For recruitment, read the original notice issued by the recruiting department and verify eligibility, age limit, fee, selection process, application dates and the official application link before applying.</p>
<p><a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · <a href="https://jharkhand.s3waas.gov.in/" target="_blank" rel="noopener">Government of Jharkhand District Portal (24 districts)</a> · <a href="https://jharkhand.gov.in/labour" target="_blank" rel="noopener">Jharkhand Labour, Employment, Training and Skill Development Department</a></p>
<h3>Jharkhand employment and career services</h3>
<p>Job seekers can consult the Government of Jharkhand's <a href="https://jharniyojan.jharkhand.gov.in/" target="_blank" rel="noopener">Jharniyojan employment registration portal</a>, the <a href="https://jssc.nic.in/" target="_blank" rel="noopener">Jharkhand Staff Selection Commission</a> for its official recruitment notices, and the <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> for job search and career guidance. The state Labour Department also provides information about employment exchanges, model career centres and job fairs.</p>
<h3>How to verify a district vacancy</h3>
<ul><li>Confirm the notice on the recruiting department or official district administration website.</li><li>Read the complete advertisement and check eligibility, age limit, reservation, fee, selection stages and deadline.</li><li>Apply only through the official application link named in the notification.</li></ul>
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
console.log('Jharkhand district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
