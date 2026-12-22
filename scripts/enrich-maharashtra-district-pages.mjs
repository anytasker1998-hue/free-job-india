import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  ahilyanagar: ['Ahilyanagar', 'ahilyanagar.maharashtra.gov.in'],
  akola: ['Akola', 'akola.gov.in'],
  amravati: ['Amravati', 'amravati.gov.in'],
  beed: ['Beed', 'beed.gov.in'],
  bhandara: ['Bhandara', 'bhandara.gov.in'],
  buldhana: ['Buldhana', 'buldhana.nic.in'],
  chandrapur: ['Chandrapur', 'chanda.nic.in'],
  'chhatrapati-sambhajinagar': ['Chhatrapati Sambhajinagar', 'chhatrapatisambhajinagar.maharashtra.gov.in'],
  dharashiv: ['Dharashiv', 'dharashiv.maharashtra.gov.in'],
  dhule: ['Dhule', 'dhule.gov.in'],
  gadchiroli: ['Gadchiroli', 'gadchiroli.gov.in'],
  gondia: ['Gondia', 'gondia.gov.in'],
  hingoli: ['Hingoli', 'hingoli.nic.in'],
  jalgaon: ['Jalgaon', 'jalgaon.gov.in'],
  jalna: ['Jalna', 'jalna.gov.in'],
  kolhapur: ['Kolhapur', 'kolhapur.gov.in'],
  latur: ['Latur', 'latur.gov.in'],
  'mumbai-city': ['Mumbai City', 'mumbaicity.gov.in'],
  'mumbai-suburban': ['Mumbai Suburban', 'mumbaisuburban.gov.in'],
  nagpur: ['Nagpur', 'nagpur.gov.in'],
  nanded: ['Nanded', 'nanded.gov.in'],
  nandurbar: ['Nandurbar', 'nandurbar.gov.in'],
  nashik: ['Nashik', 'nashik.gov.in'],
  palghar: ['Palghar', 'palghar.gov.in'],
  parbhani: ['Parbhani', 'parbhani.gov.in'],
  pune: ['Pune', 'pune.gov.in'],
  raigad: ['Raigad', 'raigad.gov.in'],
  ratnagiri: ['Ratnagiri', 'ratnagiri.gov.in'],
  sangli: ['Sangli', 'sangli.nic.in'],
  satara: ['Satara', 'www.satara.gov.in'],
  sindhudurg: ['Sindhudurg', 'sindhudurg.nic.in'],
  solapur: ['Solapur', 'solapur.gov.in'],
  thane: ['Thane', 'thane.nic.in'],
  wardha: ['Wardha', 'wardha.gov.in'],
  washim: ['Washim', 'washim.gov.in'],
  yavatmal: ['Yavatmal', 'yavatmal.gov.in']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'maharashtra', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Maharashtra page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-maharashtra-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-maharashtra-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district administration website. Recruitment notices may be issued by district offices, state departments or recruitment boards. Always read the original advertisement and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p><a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · <a href="https://maharashtra.s3waas.gov.in/" target="_blank" rel="noopener">Government of Maharashtra District Portal (36 districts)</a> · <a href="https://www.maharashtra.gov.in/" target="_blank" rel="noopener">Maharashtra State Portal</a></p>
<h3>Maharashtra employment and career services</h3>
<p>The Government of Maharashtra's <a href="https://rojgar.mahaswayam.gov.in/" target="_blank" rel="noopener">Mahaswayam Employment Exchange Portal</a> provides online job-seeker registration, renewal, profile updates and vacancy information. The integrated <a href="https://www.mahaswayam.gov.in/" target="_blank" rel="noopener">Mahaswayam portal</a> also connects users with skill development, job opportunities and entrepreneurship support. The <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is an additional resource for job search and career guidance.</p>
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
console.log('Maharashtra district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
