import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const states = {
  delhi: {
    label: 'Delhi',
    directory: 'https://delhi.s3waas.gov.in/',
    employment: 'https://employment.delhi.gov.in/',
    employmentLabel: 'Directorate of Employment, Government of NCT of Delhi',
    districts: {
      central: ['Central', null],
      'central-north': ['Central North', null],
      east: ['East', 'dmeast.delhi.gov.in'],
      'new-delhi': ['New Delhi', 'dmnewdelhi.delhi.gov.in'],
      north: ['North', 'dmnorth.delhi.gov.in'],
      'north-east': ['North East', 'dmnortheast.delhi.gov.in'],
      'north-west': ['North West', 'dmnorthwest.delhi.gov.in'],
      'old-delhi': ['Old Delhi', null],
      'outer-north': ['Outer North', null],
      south: ['South', 'dmsouth.delhi.gov.in'],
      'south-east': ['South East', 'dmsoutheast.delhi.gov.in'],
      'south-west': ['South West', 'dmsouthwest.delhi.gov.in'],
      west: ['West', 'dmwest.delhi.gov.in']
    }
  },
  'andaman-nicobar': {
    label: 'Andaman and Nicobar Islands',
    directory: 'https://andamannicobar.s3waas.gov.in/',
    employment: 'http://labour.and.nic.in/EmploymentExchange.html',
    employmentLabel: 'Department of Labour, Employment and Training, Andaman and Nicobar Administration',
    districts: {
      nicobar: ['Nicobar', 'nicobars.andaman.nic.in'],
      'north-middle-andaman': ['North and Middle Andaman', 'northmiddle.andaman.nic.in'],
      'south-andaman': ['South Andaman', 'southandaman.nic.in']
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

    const districtLink = domain
      ? `<a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · `
      : '';
    const extra = stateSlug === 'andaman-nicobar'
      ? ` The Administration's <a href="https://anieseva.andamannicobar.gov.in/services_list_all.php" target="_blank" rel="noopener">e-Service Portal</a> lists job-seeker registration, employer registration and government recruitment application services.`
      : ` The Directorate provides online job-seeker registration, profile updates, employer vacancy notifications, job fairs and career guidance.`;
    const section = `<section class="card" id="${marker}">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district administration website where available and the Government of ${state.label} district directory. Recruitment notices may be issued by district offices, state departments or recruitment boards. Always read the original advertisement and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p>${districtLink}<a href="${state.directory}" target="_blank" rel="noopener">Official ${state.label} District Portal</a></p>
<h3>${state.label} employment and career services</h3>
<p>Job seekers can consult the ${state.employmentLabel} at <a href="${state.employment}" target="_blank" rel="noopener">the official employment service</a> for registration and employment-related assistance.${extra} The <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is an additional resource for job search and career guidance.</p>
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
console.log('Delhi and Andaman district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
