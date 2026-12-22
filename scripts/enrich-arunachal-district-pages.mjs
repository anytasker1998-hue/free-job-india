import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  anjaw: ['Anjaw', 'anjaw.nic.in'],
  bichom: ['Bichom', null],
  changlang: ['Changlang', 'changlang.nic.in'],
  'dibang-valley': ['Dibang Valley', 'dibangvalley.nic.in'],
  'east-kameng': ['East Kameng', 'eastkameng.nic.in'],
  'east-siang': ['East Siang', 'eastsiang.nic.in'],
  'itanagar-capital-region': ['Itanagar Capital Region', 'itanagar.nic.in'],
  kamle: ['Kamle', null],
  'keyi-panyor': ['Keyi Panyor', null],
  'kra-daadi': ['Kra Daadi', 'kradaadi.nic.in'],
  'kurung-kumey': ['Kurung Kumey', 'kurungkumey.nic.in'],
  leparada: ['Leparada', null],
  lohit: ['Lohit', 'lohit.nic.in'],
  longding: ['Longding', 'longding.nic.in'],
  'lower-dibang-valley': ['Lower Dibang Valley', 'roing.nic.in'],
  'lower-siang': ['Lower Siang', null],
  'lower-subansiri': ['Lower Subansiri', 'lowersubansiri.nic.in'],
  namsai: ['Namsai', 'namsai.nic.in'],
  'pakke-kessang': ['Pakke-Kessang', null],
  'papum-pare': ['Papum Pare', 'papumpare.nic.in'],
  'shi-yomi': ['Shi Yomi', 'shiyomi.nic.in'],
  siang: ['Siang', 'siang.nic.in'],
  tawang: ['Tawang', 'tawang.nic.in'],
  tirap: ['Tirap', 'tirap.nic.in'],
  'upper-siang': ['Upper Siang', 'uppersiang.nic.in'],
  'upper-subansiri': ['Upper Subansiri', 'uppersubansiri.nic.in'],
  'west-kameng': ['West Kameng', 'westkameng.nic.in'],
  'west-siang': ['West Siang', 'westsiang.nic.in']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'arunachal-pradesh', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Arunachal Pradesh page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-arunachal-district-resources["']/.test(html)) { skipped++; continue; }

  const districtLink = domain
    ? `<a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · `
    : '';
  const section = `<section class="card" id="fji-arunachal-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district administration portal where available and the Government of Arunachal Pradesh district directory. Recruitment notices may be issued by district offices, state departments or recruitment boards. Always read the original advertisement and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p>${districtLink}<a href="https://ardistricts.nic.in/" target="_blank" rel="noopener">Government of Arunachal Pradesh District Directory</a> · <a href="https://arunachalpradesh.gov.in/" target="_blank" rel="noopener">Arunachal Pradesh State Portal</a></p>
<h3>Arunachal Pradesh employment and career services</h3>
<p>The Government of Arunachal Pradesh's <a href="https://cmeseva.arunachal.gov.in/all_services.php?category=Employment" target="_blank" rel="noopener">CM-SEVA Employment Services</a> provides access to job registration, government job applications, unemployment allowance and skill certification services. The <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is an additional resource for job search and career guidance.</p>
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
console.log('Arunachal Pradesh district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
