import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  ambala: ['Ambala', 'ambala.gov.in'],
  bhiwani: ['Bhiwani', 'bhiwani.gov.in'],
  'charkhi-dadri': ['Charkhi Dadri', 'charkhidadri.gov.in'],
  faridabad: ['Faridabad', 'faridabad.nic.in'],
  fatehabad: ['Fatehabad', 'fatehabad.gov.in'],
  gurugram: ['Gurugram', 'gurugram.gov.in'],
  hisar: ['Hisar', 'hisar.gov.in'],
  hansi: ['Hansi', 'hansi.haryana.gov.in'],
  jhajjar: ['Jhajjar', 'jhajjar.nic.in'],
  jind: ['Jind', 'jind.gov.in'],
  kaithal: ['Kaithal', 'kaithal.gov.in'],
  karnal: ['Karnal', 'karnal.gov.in'],
  kurukshetra: ['Kurukshetra', 'kurukshetra.gov.in'],
  mahendragarh: ['Mahendragarh', 'mahendragarh.gov.in'],
  nuh: ['Nuh', 'nuh.gov.in'],
  palwal: ['Palwal', 'palwal.gov.in'],
  panchkula: ['Panchkula', 'panchkula.nic.in'],
  panipat: ['Panipat', 'panipat.gov.in'],
  rewari: ['Rewari', 'rewari.gov.in'],
  rohtak: ['Rohtak', 'rohtak.gov.in'],
  sirsa: ['Sirsa', 'sirsa.gov.in'],
  sonipat: ['Sonipat', 'sonipat.nic.in'],
  yamunanagar: ['Yamunanagar', 'yamunanagar.nic.in']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'haryana', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Haryana page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-haryana-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-haryana-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district administration website. Recruitment notices may be issued by district offices, state departments or recruitment boards. Always read the original advertisement and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p><a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · <a href="https://www.haryana.gov.in/districts/" target="_blank" rel="noopener">Government of Haryana District Directory</a> · <a href="https://www.haryana.gov.in/" target="_blank" rel="noopener">Haryana State Portal</a></p>
<h3>Haryana employment and career services</h3>
<p>The Government of Haryana's <a href="https://hrex.gov.in/" target="_blank" rel="noopener">Directorate of Employment portal</a> provides job-seeker registration, renewal, transfer requests, qualification updates, job-fair information and employer services. For wider job search and career guidance, consult the <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a>.</p>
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
console.log('Haryana district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
