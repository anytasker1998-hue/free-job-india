import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const states = {
  manipur: {
    label: 'Manipur',
    directory: 'https://manipur.s3waas.gov.in/',
    employment: 'https://esebamanipur.mn.gov.in/',
    employmentLabel: 'Manipur e-Seba Portal',
    districts: {
      bishnupur: ['Bishnupur', 'bishnupur.nic.in'],
      chandel: ['Chandel', 'chandel.nic.in'],
      churachandpur: ['Churachandpur', 'churachandpur.nic.in'],
      'imphal-east': ['Imphal East', 'imphaleast.nic.in'],
      'imphal-west': ['Imphal West', 'imphalwest.nic.in'],
      jiribam: ['Jiribam', 'jiribam.nic.in'],
      kakching: ['Kakching', 'kakching.nic.in'],
      kamjong: ['Kamjong', 'kamjong.nic.in'],
      kangpokpi: ['Kangpokpi', 'kangpokpi.nic.in'],
      noney: ['Noney', 'noney.nic.in'],
      pherzawl: ['Pherzawl', 'pherzawl.nic.in'],
      senapati: ['Senapati', 'senapati.nic.in'],
      tamenglong: ['Tamenglong', 'tamenglong.nic.in'],
      tengnoupal: ['Tengnoupal', 'tengnoupal.nic.in'],
      thoubal: ['Thoubal', 'thoubal.nic.in'],
      ukhrul: ['Ukhrul', 'ukhrul.nic.in']
    }
  },
  mizoram: {
    label: 'Mizoram',
    directory: 'https://mizoram.s3waas.gov.in/',
    employment: 'https://empex.mizoram.gov.in/',
    employmentLabel: 'Mizoram Employment Exchange (EmpEx) Portal',
    districts: {
      aizawl: ['Aizawl', 'aizawl.nic.in'],
      champhai: ['Champhai', 'champhai.nic.in'],
      hnahthial: ['Hnahthial', 'dchnahthial.mizoram.gov.in'],
      khawzawl: ['Khawzawl', 'dckhawzawl.mizoram.gov.in'],
      kolasib: ['Kolasib', 'kolasib.nic.in'],
      lawngtlai: ['Lawngtlai', 'lawngtlai.nic.in'],
      lunglei: ['Lunglei', 'lunglei.nic.in'],
      mamit: ['Mamit', 'mamit.nic.in'],
      saitual: ['Saitual', 's3fc490ca45c00b1249bbe3554a4fdf6fb.s3waas.gov.in'],
      serchhip: ['Serchhip', 'serchhip.nic.in'],
      siaha: ['Siaha', 'siaha.nic.in']
    }
  }
};

let updated = 0;
let skipped = 0;
for (const [stateSlug, state] of Object.entries(states)) {
  for (const [slug, [district, domain]] of Object.entries(state.districts)) {
    const file = path.join(root, stateSlug, slug, 'index.html');
    if (!fs.existsSync(file)) { skipped++; console.log('Missing ' + state.label + ' page: ' + slug); continue; }
    let html = fs.readFileSync(file, 'utf8');
    const marker = 'fji-' + stateSlug + '-district-resources';
    if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
        html.includes('id="' + marker + '"')) { skipped++; continue; }

    const section = `<section class="card" id="${marker}">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district administration website. Recruitment notices may be issued by district offices, state departments or recruitment boards. Always read the original advertisement and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p><a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · <a href="${state.directory}" target="_blank" rel="noopener">Government of ${state.label} Official District Directory</a></p>
<h3>${state.label} employment and career services</h3>
<p>Job seekers can consult the ${state.employmentLabel} at <a href="${state.employment}" target="_blank" rel="noopener">the official state employment portal</a> for registration, renewal and vacancy-related services. The <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is an additional resource for job search and career guidance.</p>
<h3>How to verify a district vacancy</h3>
<ul><li>Check the original notice on the recruiting department or official district administration website.</li><li>Confirm qualification, age limit, fee, reservation, selection stages and deadline from the complete advertisement.</li><li>Apply only through the official application link specified in the notification.</li></ul>
<p>Free Job India is an independent information portal. It does not conduct recruitment or guarantee selection.</p>
</section>
`;
    const intro = html.match(/<section\b[^>]*class=["']card["'][^>]*>[\s\S]*?<h1\b[\s\S]*?<\/section>/i);
    if (!intro) { skipped++; console.log('Intro section not found: ' + stateSlug + '/' + slug); continue; }
    const at = intro.index + intro[0].length;
    html = html.slice(0, at) + section + html.slice(at);
    fs.writeFileSync(file, html);
    updated++;
  }
}
console.log('Manipur and Mizoram district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
