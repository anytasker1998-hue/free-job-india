import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  adilabad: ['Adilabad', 'adilabad.telangana.gov.in'],
  'bhadradri-kothagudem': ['Bhadradri Kothagudem', 'kothagudem.telangana.gov.in'],
  hanumakonda: ['Hanumakonda', 'hanumakonda.telangana.gov.in'],
  hyderabad: ['Hyderabad', 'hyderabad.telangana.gov.in'],
  jagtial: ['Jagtial', 'jagtial.telangana.gov.in'],
  jangaon: ['Jangaon', 'jangaon.telangana.gov.in'],
  'jayashankar-bhupalpally': ['Jayashankar Bhupalpally', 'bhoopalapally.telangana.gov.in'],
  'jogulamba-gadwal': ['Jogulamba Gadwal', 'gadwal.telangana.gov.in'],
  kamareddy: ['Kamareddy', 'kamareddy.telangana.gov.in'],
  karimnagar: ['Karimnagar', 'karimnagar.telangana.gov.in'],
  khammam: ['Khammam', 'khammam.telangana.gov.in'],
  'kumuram-bheem': ['Kumuram Bheem Asifabad', 'asifabad.telangana.gov.in'],
  mahabubabad: ['Mahabubabad', 'mahabubabad.telangana.gov.in'],
  mahabubnagar: ['Mahabubnagar', 'mahabubnagar.telangana.gov.in'],
  mancherial: ['Mancherial', 'mancherial.telangana.gov.in'],
  medak: ['Medak', 'medak.telangana.gov.in'],
  'medchal-malkajgiri': ['Medchal-Malkajgiri', 'medchal-malkajgiri.telangana.gov.in'],
  mulugu: ['Mulugu', 'mulugu.telangana.gov.in'],
  nagarkurnool: ['Nagarkurnool', 'nagarkurnool.telangana.gov.in'],
  nalgonda: ['Nalgonda', 'nalgonda.telangana.gov.in'],
  narayanpet: ['Narayanpet', 'narayanpet.telangana.gov.in'],
  nirmal: ['Nirmal', 'nirmal.telangana.gov.in'],
  nizamabad: ['Nizamabad', 'nizamabad.telangana.gov.in'],
  peddapalli: ['Peddapalli', 'peddapalli.telangana.gov.in'],
  'rajanna-sircilla': ['Rajanna Sircilla', 'rajannasircilla.telangana.gov.in'],
  rangareddy: ['Rangareddy', 'rangareddy.telangana.gov.in'],
  sangareddy: ['Sangareddy', 'sangareddy.telangana.gov.in'],
  siddipet: ['Siddipet', 'siddipet.telangana.gov.in'],
  suryapet: ['Suryapet', 'suryapet.telangana.gov.in'],
  vikarabad: ['Vikarabad', 'vikarabad.telangana.gov.in'],
  wanaparthy: ['Wanaparthy', 'wanaparthy.telangana.gov.in'],
  warangal: ['Warangal', 'warangal.telangana.gov.in'],
  'yadadri-bhuvanagiri': ['Yadadri Bhuvanagiri', 'yadadri.telangana.gov.in']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'telangana', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Telangana page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-telangana-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-telangana-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district website. Recruitment notices may be issued by district offices, state departments or recruitment boards. Always read the original advertisement and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p><a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · <a href="https://www.telangana.gov.in/district-web-directory/" target="_blank" rel="noopener">Government of Telangana District Web Directory (33 districts)</a> · <a href="https://www.telangana.gov.in/" target="_blank" rel="noopener">Telangana State Portal</a></p>
<h3>Telangana employment and career services</h3>
<p>The Government of Telangana's <a href="https://deet.telangana.gov.in/" target="_blank" rel="noopener">Digital Employment Exchange of Telangana (DEET)</a> connects job seekers with employers and lists opportunities across industries. Job seekers can register based on their district of residence; the portal states that registration is free and does not charge for applications. For employment exchange services, also consult the <a href="https://employment.telangana.gov.in/" target="_blank" rel="noopener">Telangana Employment Exchange portal</a> and the <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a>.</p>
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
console.log('Telangana district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
