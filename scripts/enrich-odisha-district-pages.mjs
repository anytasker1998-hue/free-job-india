import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  angul: ['Angul', 'anugola'],
  balangir: ['Balangir', 'balangir'],
  balasore: ['Balasore', 'baleshwar'],
  bargarh: ['Bargarh', 'baragada'],
  bhadrak: ['Bhadrak', 'bhadrak'],
  boudh: ['Boudh', 'boudh'],
  cuttack: ['Cuttack', 'kataka'],
  deogarh: ['Deogarh', 'debagada'],
  dhenkanal: ['Dhenkanal', 'dhenkanal'],
  gajapati: ['Gajapati', 'gajapati'],
  ganjam: ['Ganjam', 'ganjam'],
  jagatsinghpur: ['Jagatsinghpur', 'jagatsinghpur'],
  jajpur: ['Jajpur', 'jajpur'],
  jharsuguda: ['Jharsuguda', 'jharsuguda'],
  kalahandi: ['Kalahandi', 'kalahandi'],
  kandhamal: ['Kandhamal', 'kandhamala'],
  kendrapara: ['Kendrapara', 'kendrapada'],
  keonjhar: ['Keonjhar', 'kendujhar'],
  khordha: ['Khordha', 'khordha'],
  koraput: ['Koraput', 'koraput'],
  malkangiri: ['Malkangiri', 'malkangiri'],
  mayurbhanj: ['Mayurbhanj', 'mayurbhanj'],
  nabarangpur: ['Nabarangpur', 'nabarangpur'],
  nayagarh: ['Nayagarh', 'nayagada'],
  nuapada: ['Nuapada', 'nuapada'],
  puri: ['Puri', 'puri'],
  rayagada: ['Rayagada', 'rayagada'],
  sambalpur: ['Sambalpur', 'sambalpur'],
  subarnapur: ['Subarnapur', 'subarnapur'],
  sundargarh: ['Sundargarh', 'sundaragada']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, portalSlug]] of Object.entries(districts)) {
  const file = path.join(root, 'odisha', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Odisha page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html)) { skipped++; continue; }
  const existingSection = html.match(/<section\b[^>]*id=["']fji-odisha-district-resources["'][^>]*>[\s\S]*?<\/section>/i);
  if (existingSection) {
    const corrected = existingSection[0].replace(/href=["']https:\/\/[^/"']+\.odisha\.gov\.in\//i, 'href="https://' + portalSlug + '.odisha.gov.in/');
    if (corrected !== existingSection[0]) {
      html = html.replace(existingSection[0], corrected);
      fs.writeFileSync(file, html);
      updated++;
    } else skipped++;
    continue;
  }

  const section = `<section class="card" id="fji-odisha-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For current administration information, public notices, department contacts and district-level announcements in ${district}, consult the official Government of Odisha district administration portal. Check the recruiting department's original advertisement before relying on any vacancy summary. Verify the post name, eligibility, age limit, fee, selection process, application dates and official application link.</p>
<p><a href="https://${portalSlug}.odisha.gov.in/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · <a href="https://district.odisha.gov.in/" target="_blank" rel="noopener">Government of Odisha District Directory</a> · <a href="https://odisha.gov.in/en/about-us/districts" target="_blank" rel="noopener">Odisha State District Information</a></p>
<h3>Odisha employment and career services</h3>
<p>The Government of Odisha Directorate of Skill Development-cum-Employment provides employment exchange, placement assistance and vocational guidance. Eligible job seekers can review the <a href="https://empmission.odisha.gov.in/Exchange/Entry.jsp" target="_blank" rel="noopener">official e-Nijukti / Employment Exchange portal</a> and the <a href="https://dsde.odisha.gov.in/en/faqs" target="_blank" rel="noopener">Directorate's employment guidance</a>. The Government of India's <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is an additional career resource.</p>
<h3>How to verify a district vacancy</h3>
<ul><li>Confirm the notice on the recruiting department or district administration website.</li><li>Read the complete advertisement, including qualification, age limit, fees, reservation, selection stages and deadlines.</li><li>Apply only through the official application link named in the notification.</li></ul>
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
console.log('Odisha district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
