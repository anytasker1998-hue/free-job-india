import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const states = {
  uttarakhand: {
    name: 'Uttarakhand',
    directory: 'https://uttarakhand.s3waas.gov.in/',
    districts: {
      almora: ['Almora', 'https://almora.nic.in/'],
      bageshwar: ['Bageshwar', 'https://bageshwar.nic.in/'],
      chamoli: ['Chamoli', 'https://chamoli.gov.in/'],
      champawat: ['Champawat', 'https://champawat.nic.in/'],
      dehradun: ['Dehradun', 'https://dehradun.nic.in/'],
      haridwar: ['Haridwar', 'https://haridwar.nic.in/'],
      nainital: ['Nainital', 'https://nainital.nic.in/'],
      'pauri-garhwal': ['Pauri Garhwal', 'https://pauri.nic.in/'],
      pithoragarh: ['Pithoragarh', 'https://pithoragarh.nic.in/'],
      rudraprayag: ['Rudraprayag', 'https://rudraprayag.gov.in/'],
      'tehri-garhwal': ['Tehri Garhwal', 'https://tehri.nic.in/'],
      'udham-singh-nagar': ['Udham Singh Nagar', 'https://usnagar.nic.in/'],
      uttarkashi: ['Uttarkashi', 'https://uttarkashi.nic.in/']
    }
  },
  sikkim: {
    name: 'Sikkim',
    directory: 'https://sikkim.s3waas.gov.in/',
    districts: {
      gangtok: ['Gangtok', 'https://gangtokdistrict.nic.in/'],
      gyalshing: ['Gyalshing', 'https://gyalshing.nic.in/'],
      mangan: ['Mangan', 'https://mangan.nic.in/'],
      namchi: ['Namchi', 'https://namchi.nic.in/'],
      pakyong: ['Pakyong', 'https://pakyongdistrict.nic.in/'],
      soreng: ['Soreng', 'https://soreng.nic.in/']
    }
  }
};

let updated = 0;
let skipped = 0;
for (const [stateSlug, state] of Object.entries(states)) {
  for (const [districtSlug, [district, officialUrl]] of Object.entries(state.districts)) {
    const file = path.join(root, stateSlug, districtSlug, 'index.html');
    if (!fs.existsSync(file)) { skipped++; console.log('Missing page: ' + stateSlug + '/' + districtSlug); continue; }
    let html = fs.readFileSync(file, 'utf8');
    if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
        /id=["']fji-official-district-resources["']/.test(html)) { skipped++; continue; }

    const section = `<section class="card" id="fji-official-district-resources">
<h2>${district} District Profile and Employment Resources</h2>
<p>Use the official district administration website for current public notices, administration updates and department information for ${district}, ${state.name}. Check the relevant recruiting department's own notification before relying on any vacancy summary. Recruitment notices can change, so verify the publication date, post name, eligibility, age limit, fees, selection method, application dates and official apply link.</p>
<p><a href="${officialUrl}" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · <a href="${state.directory}" target="_blank" rel="noopener">Official ${state.name} District Directory</a></p>
<h3>Employment and career guidance</h3>
<p>The Government of India's <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> provides job-search and career services. Also check the relevant state government and recruiting department portals for state-specific employment notices, skill programmes and recruitment updates. These resources do not replace the official recruitment advertisement.</p>
<h3>How to verify local recruitment</h3>
<ul><li>Match the vacancy with a notice on the recruiting department or district administration website.</li><li>Read the full advertisement, including qualifications, reservation rules, age limits, fees and deadlines.</li><li>Submit applications only through the official portal named in the advertisement.</li></ul>
<p>Free Job India is an independent information portal. It does not conduct recruitment or guarantee selection.</p>
</section>
`;
    const introEnd = html.match(/<section\b[^>]*class=["']card["'][^>]*>[\s\S]*?<h1\b[\s\S]*?<\/section>/i);
    if (!introEnd) { skipped++; console.log('Intro section not found: ' + stateSlug + '/' + districtSlug); continue; }
    const insertAt = introEnd.index + introEnd[0].length;
    html = html.slice(0, insertAt) + section + html.slice(insertAt);
    fs.writeFileSync(file, html);
    updated++;
  }
}
console.log('Uttarakhand and Sikkim district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
