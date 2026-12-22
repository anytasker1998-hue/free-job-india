import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  chumoukedima: ['Chumoukedima', 'chumoukedima.nic.in'],
  dimapur: ['Dimapur', 'dimapur.nic.in'],
  kiphire: ['Kiphire', 'kiphire.nic.in'],
  kohima: ['Kohima', 'kohima.nic.in'],
  longleng: ['Longleng', 'longleng.nic.in'],
  meluri: ['Meluri', null],
  mokokchung: ['Mokokchung', 'mokokchung.nic.in'],
  mon: ['Mon', 'mon.nic.in'],
  niuland: ['Niuland', 'niuland.nic.in'],
  noklak: ['Noklak', 'noklak.nic.in'],
  peren: ['Peren', 'peren-district.nic.in'],
  phek: ['Phek', 'phek.nic.in'],
  shamator: ['Shamator', 'shamator.nic.in'],
  tseminyu: ['Tseminyu', 'tseminyu.nic.in'],
  tuensang: ['Tuensang', 'tuensang.nic.in'],
  wokha: ['Wokha', 'wokha.nic.in'],
  zunheboto: ['Zunheboto', 'zunheboto.nic.in']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'nagaland', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Nagaland page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-nagaland-district-resources["']/.test(html)) { skipped++; continue; }

  const districtLink = domain
    ? `<a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · `
    : '';
  const section = `<section class="card" id="fji-nagaland-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district administration portal where available and the Government of Nagaland district directory. Recruitment notices may be issued by district offices, state departments or recruitment boards. Always read the original advertisement and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p>${districtLink}<a href="https://nagaland.s3waas.gov.in/" target="_blank" rel="noopener">Government of Nagaland District Portal</a> · <a href="https://nagaland.gov.in/" target="_blank" rel="noopener">Nagaland State Portal</a></p>
<h3>Nagaland employment and career services</h3>
<p>The Government of Nagaland's <a href="https://joblinks.nagaland.gov.in/" target="_blank" rel="noopener">Nagaland Joblinks Portal</a> connects job seekers and employers. For employment exchange registration, vocational guidance and skill development services, consult the <a href="https://desd.nagaland.gov.in/" target="_blank" rel="noopener">Directorate of Employment, Skill Development and Entrepreneurship</a>. The <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is an additional resource for job search and career guidance.</p>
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

let crossLinksUpdated = 0;
for (const [slug] of Object.entries(districts)) {
  const file = path.join(root, 'nagaland', slug, 'index.html');
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, 'utf8');
  const pattern = /<h2>Other Nagaland Districts<\\/h2>\\s*<ul>[\\s\\S]*?<\\/ul>/i;
  if (!pattern.test(html)) continue;
  const links = Object.entries(districts)
    .filter(([otherSlug]) => otherSlug !== slug)
    .map(([otherSlug, [otherDistrict]]) => '<li><a href="../' + otherSlug + '/">' + otherDistrict + ' District Jobs in Nagaland</a></li>')
    .join('\\n');
  const replacement = '<h2>Other Nagaland Districts</h2><ul>\\n' + links + '\\n</ul>';
  const next = html.replace(pattern, replacement);
  if (next !== html) {
    fs.writeFileSync(file, next);
    crossLinksUpdated++;
  }
}
console.log('Nagaland cross-district links: ' + crossLinksUpdated + ' pages corrected.');

console.log('Nagaland district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
