import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const states = {
  'himachal-pradesh': {
    label: 'Himachal Pradesh',
    directory: 'https://himachalpradesh.s3waas.gov.in/',
    employment: 'https://eemis.hp.nic.in/',
    employmentLabel: 'Himachal Pradesh Employment Exchange Job Portal',
    districts: {
      bilaspur: ['Bilaspur', 'hpbilaspur.nic.in'],
      chamba: ['Chamba', 'hpchamba.nic.in'],
      hamirpur: ['Hamirpur', 'hphamirpur.nic.in'],
      kangra: ['Kangra', 'hpkangra.nic.in'],
      kinnaur: ['Kinnaur', 'hpkinnaur.nic.in'],
      kullu: ['Kullu', 'hpkullu.nic.in'],
      'lahaul-and-spiti': ['Lahaul and Spiti', 'hplahaulspiti.nic.in'],
      mandi: ['Mandi', 'hpmandi.nic.in'],
      shimla: ['Shimla', 'hpshimla.nic.in'],
      sirmaur: ['Sirmaur', 'hpsirmaur.nic.in'],
      solan: ['Solan', 'hpsolan.nic.in'],
      una: ['Una', 'hpuna.nic.in']
    }
  },
  meghalaya: {
    label: 'Meghalaya',
    directory: 'https://www.megipr.gov.in/website-directory.html',
    employment: 'https://dectmeg.nic.in/dectnew/candreg/',
    employmentLabel: 'Meghalaya Directorate of Employment and Craftsmen Training',
    districts: {
      'east-garo-hills': ['East Garo Hills', 'eastgarohills.gov.in'],
      'east-jaintia-hills': ['East Jaintia Hills', 'eastjaintiahills.gov.in'],
      'east-khasi-hills': ['East Khasi Hills', 'eastkhasihills.gov.in'],
      'eastern-west-khasi-hills': ['Eastern West Khasi Hills', 'easternwestkhasihills.meghalaya.gov.in'],
      'north-garo-hills': ['North Garo Hills', 'northgarohills.gov.in'],
      'ri-bhoi': ['Ri Bhoi', 'ribhoi.gov.in'],
      'south-garo-hills': ['South Garo Hills', 'southgarohills.gov.in'],
      'south-west-garo-hills': ['South West Garo Hills', 'southwestgarohills.gov.in'],
      'south-west-khasi-hills': ['South West Khasi Hills', 'southwestkhasihills.gov.in'],
      'west-garo-hills': ['West Garo Hills', 'westgarohills.gov.in'],
      'west-jaintia-hills': ['West Jaintia Hills', 'westjaintiahills.gov.in'],
      'west-khasi-hills': ['West Khasi Hills', 'westkhasihills.gov.in']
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
<p>Job seekers can consult the ${state.employmentLabel} at <a href="${state.employment}" target="_blank" rel="noopener">the official state employment portal</a> for registration, employment assistance and related services. The <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is an additional resource for job search and career guidance.</p>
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
console.log('Himachal Pradesh and Meghalaya district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
