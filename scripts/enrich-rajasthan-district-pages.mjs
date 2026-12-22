import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  ajmer: ['Ajmer', 'ajmer'],
  alwar: ['Alwar', 'alwar'],
  balotra: ['Balotra', 'balotra'],
  banswara: ['Banswara', 'banswara'],
  baran: ['Baran', 'baran'],
  barmer: ['Barmer', 'barmer'],
  beawar: ['Beawar', 'beawar'],
  bharatpur: ['Bharatpur', 'bharatpur'],
  bhilwara: ['Bhilwara', 'bhilwara'],
  bikaner: ['Bikaner', 'bikaner'],
  bundi: ['Bundi', 'bundi'],
  chittorgarh: ['Chittorgarh', 'chittorgarh'],
  churu: ['Churu', 'churu'],
  dausa: ['Dausa', 'dausa'],
  deeg: ['Deeg', 'deeg'],
  dholpur: ['Dholpur', 'dholpur'],
  'didwana-kuchaman': ['Didwana-Kuchaman', 'didwana-kuchaman'],
  dungarpur: ['Dungarpur', 'dungarpur'],
  hanumangarh: ['Hanumangarh', 'hanumangarh'],
  jaipur: ['Jaipur', 'jaipur'],
  jaisalmer: ['Jaisalmer', 'jaisalmer'],
  jalore: ['Jalore', 'jalore'],
  jhalawar: ['Jhalawar', 'jhalawar'],
  jhunjhunu: ['Jhunjhunu', 'jhunjhunu'],
  jodhpur: ['Jodhpur', 'jodhpur'],
  karauli: ['Karauli', 'karauli'],
  'khairthal-tijara': ['Khairthal-Tijara', 'khairthaltijara'],
  kota: ['Kota', 'kota'],
  'kotputli-behror': ['Kotputli-Behror', 'kotputlibehror'],
  nagaur: ['Nagaur', 'nagaur'],
  pali: ['Pali', 'pali'],
  phalodi: ['Phalodi', 'phalodi'],
  pratapgarh: ['Pratapgarh', 'pratapgarh'],
  rajsamand: ['Rajsamand', 'rajsamand'],
  salumbar: ['Salumbar', 'salumber'],
  'sawai-madhopur': ['Sawai Madhopur', 'sawaimadhopur'],
  sikar: ['Sikar', 'sikar'],
  sirohi: ['Sirohi', 'sirohi'],
  'sri-ganganagar': ['Sri Ganganagar', 'sriganganagar'],
  tonk: ['Tonk', 'tonk'],
  udaipur: ['Udaipur', 'udaipur']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'rajasthan', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Rajasthan page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-rajasthan-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-rajasthan-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district collectorate website. Rajasthan government recruitments are published by the relevant departments and recruitment boards. Always read the original advertisement and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p><a href="https://${domain}.rajasthan.gov.in/" target="_blank" rel="noopener">Official ${district} District Collectorate Website</a> · <a href="https://rajasthan.gov.in/" target="_blank" rel="noopener">Government of Rajasthan State Portal</a></p>
<h3>Rajasthan employment and recruitment services</h3>
<p>The Government of Rajasthan's <a href="https://employment.rajasthan.gov.in/" target="_blank" rel="noopener">Department of Skill, Employment and Entrepreneurship (Employment Wing)</a> provides employment exchange registration information, job-seeker services and job-fair updates. For state government vacancies, use the <a href="https://recruitment.rajasthan.gov.in/" target="_blank" rel="noopener">Rajasthan Recruitment Portal</a>, which coordinates recruitment notices and candidate applications. The <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is an additional job-search and career-guidance resource.</p>
<h3>How to verify a district vacancy</h3>
<ul><li>Check the original notice on the recruiting department, district collectorate or official recruitment board website.</li><li>Confirm qualification, age limit, fee, reservation, selection stages and deadline from the complete advertisement.</li><li>Apply only through the official application link specified in the notification.</li></ul>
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
console.log('Rajasthan district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
