import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  alipurduar: ['Alipurduar', 'https://alipurduar.gov.in/'],
  bankura: ['Bankura', 'https://bankura.gov.in/'],
  birbhum: ['Birbhum', 'https://birbhum.gov.in/'],
  'cooch-behar': ['Cooch Behar', 'https://coochbehar.gov.in/'],
  'dakshin-dinajpur': ['Dakshin Dinajpur', 'https://ddinajpur.nic.in/'],
  darjeeling: ['Darjeeling', 'https://darjeeling.gov.in/'],
  hooghly: ['Hooghly', 'https://hooghly.nic.in/'],
  howrah: ['Howrah', 'https://howrah.gov.in/'],
  jalpaiguri: ['Jalpaiguri', 'https://jalpaiguri.gov.in/'],
  jhargram: ['Jhargram', 'https://jhargram.gov.in/'],
  kalimpong: ['Kalimpong', 'https://kalimpong.gov.in/'],
  kolkata: ['Kolkata', 'https://www.kmcgov.in/'],
  malda: ['Malda', 'https://www.malda.gov.in/'],
  murshidabad: ['Murshidabad', 'https://murshidabad.gov.in/'],
  nadia: ['Nadia', 'https://nadia.gov.in/'],
  'north-24-parganas': ['North 24 Parganas', 'https://north24parganas.gov.in/'],
  'paschim-bardhaman': ['Paschim Bardhaman', 'https://paschimbardhaman.gov.in/'],
  'paschim-medinipur': ['Paschim Medinipur', 'https://www.paschimmedinipur.gov.in/'],
  'purba-bardhaman': ['Purba Bardhaman', 'https://purbabardhaman.nic.in/'],
  'purba-medinipur': ['Purba Medinipur', 'https://purbamedinipur.gov.in/'],
  purulia: ['Purulia', 'https://purulia.gov.in/'],
  'south-24-parganas': ['South 24 Parganas', 'https://s24pgs.gov.in/'],
  'uttar-dinajpur': ['Uttar Dinajpur', 'https://uttardinajpur.gov.in/']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, officialUrl]] of Object.entries(districts)) {
  const file = path.join(root, 'west-bengal', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing West Bengal page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-west-bengal-district-resources["']/.test(html)) { skipped++; continue; }

  const section = [
    '<section class="card" id="fji-west-bengal-district-resources">',
    '<h2>' + district + ' District Government and Employment Resources</h2>',
    '<p>For current administration information, public notices, department contacts and district-level announcements in ' + district + ', consult the official district administration website listed by the Government of West Bengal. Check the recruiting department\\'s original advertisement before relying on any vacancy summary. Verify the post name, eligibility, age limit, fee, selection process, application dates and official application link.</p>',
    '<p><a href="' + officialUrl + '" target="_blank" rel="noopener">Official ' + district + ' District Website</a> · <a href="https://wb.gov.in/government-district-and-localgovt.aspx" target="_blank" rel="noopener">Government of West Bengal District Directory</a></p>',
    '<h3>West Bengal employment and career services</h3>',
    '<p>Job seekers can review the Government of West Bengal\\'s <a href="https://employmentbankwb.gov.in/" target="_blank" rel="noopener">Employment Bank</a> and the <a href="https://tetsd.wb.gov.in/rojgar_sewa/" target="_blank" rel="noopener">Rojgar Seva portal</a> for employment services, job-seeker registration and job-fair information. Read the relevant portal\\'s current eligibility and registration rules before applying. The Government of India\\'s <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is an additional career resource.</p>',
    '<h3>How to verify a district vacancy</h3>',
    '<ul><li>Confirm the notice on the recruiting department or district administration website.</li><li>Read the complete advertisement, including qualification, age limit, fees, reservation, selection stages and deadlines.</li><li>Apply only through the official application link named in the notification.</li></ul>',
    '<p>Free Job India is an independent information portal. It does not conduct recruitment or guarantee selection.</p>',
    '</section>'
  ].join('\\n') + '\\n';
  const intro = html.match(/<section\b[^>]*class=["']card["'][^>]*>[\s\S]*?<h1\b[\s\S]*?<\/section>/i);
  if (!intro) { skipped++; console.log('Intro section not found: ' + slug); continue; }
  const at = intro.index + intro[0].length;
  html = html.slice(0, at) + section + html.slice(at);
  fs.writeFileSync(file, html);
  updated++;
}
console.log('West Bengal district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
