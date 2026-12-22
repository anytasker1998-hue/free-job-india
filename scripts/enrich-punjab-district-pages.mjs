import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  amritsar: ['Amritsar', 'amritsar.nic.in'],
  barnala: ['Barnala', 'barnala.gov.in'],
  bathinda: ['Bathinda', 'bathinda.nic.in'],
  faridkot: ['Faridkot', 'faridkot.nic.in'],
  'fatehgarh-sahib': ['Fatehgarh Sahib', 'fatehgarhsahib.nic.in'],
  fazilka: ['Fazilka', 'fazilka.nic.in'],
  ferozepur: ['Ferozepur', 'ferozepur.nic.in'],
  gurdaspur: ['Gurdaspur', 'gurdaspur.nic.in'],
  hoshiarpur: ['Hoshiarpur', 'hoshiarpur.nic.in'],
  jalandhar: ['Jalandhar', 'jalandhar.nic.in'],
  kapurthala: ['Kapurthala', 'kapurthala.gov.in'],
  ludhiana: ['Ludhiana', 'ludhiana.nic.in'],
  malerkotla: ['Malerkotla', 'malerkotla.nic.in'],
  mansa: ['Mansa', 'mansa.nic.in'],
  moga: ['Moga', 'moga.nic.in'],
  pathankot: ['Pathankot', 'pathankot.nic.in'],
  patiala: ['Patiala', 'patiala.nic.in'],
  rupnagar: ['Rupnagar', 'rupnagar.nic.in'],
  sangrur: ['Sangrur', 'sangrur.nic.in'],
  'sas-nagar': ['S.A.S. Nagar (Mohali)', 'sasnagar.nic.in'],
  'shaheed-bhagat-singh-nagar': ['Shahid Bhagat Singh Nagar', 'nawanshahr.nic.in'],
  'sri-muktsar-sahib': ['Sri Muktsar Sahib', 'muktsar.nic.in'],
  'tarn-taran': ['Tarn Taran', 'tarntaran.nic.in']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'punjab', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Punjab page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-punjab-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-punjab-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district administration website. Recruitment notices may be issued by district offices, state departments or recruitment boards. Always read the original advertisement and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p><a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · <a href="https://punjab.s3waas.gov.in/" target="_blank" rel="noopener">Government of Punjab District Portal (23 districts)</a> · <a href="https://punjab.gov.in/" target="_blank" rel="noopener">Government of Punjab State Portal</a></p>
<h3>Punjab employment and career services</h3>
<p>The Government of Punjab's <a href="https://pbemployment.punjab.gov.in/" target="_blank" rel="noopener">Department of Employment Generation, Skill Development and Training</a> provides job-seeker registration and employment services. Job seekers can also consult the <a href="https://pgrkam.com/" target="_blank" rel="noopener">Punjab Ghar Ghar Rozgar and Karobar Mission</a> for employment opportunities, career guidance and related services, and the <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> for wider job search.</p>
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
console.log('Punjab district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
