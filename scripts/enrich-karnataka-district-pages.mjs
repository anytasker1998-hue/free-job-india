import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = [
  [
    "bagalkote",
    "Bagalkote"
  ],
  [
    "ballari",
    "Ballari"
  ],
  [
    "belagavi",
    "Belagavi"
  ],
  [
    "bengaluru-rural",
    "Bengaluru Rural"
  ],
  [
    "bengaluru-south",
    "Bengaluru South"
  ],
  [
    "bengaluru-urban",
    "Bengaluru Urban"
  ],
  [
    "bidar",
    "Bidar"
  ],
  [
    "chamarajanagar",
    "Chamarajanagar"
  ],
  [
    "chikkaballapura",
    "Chikkaballapura"
  ],
  [
    "chikkamagaluru",
    "Chikkamagaluru"
  ],
  [
    "chitradurga",
    "Chitradurga"
  ],
  [
    "dakshina-kannada",
    "Dakshina Kannada"
  ],
  [
    "davanagere",
    "Davanagere"
  ],
  [
    "dharwad",
    "Dharwad"
  ],
  [
    "gadag",
    "Gadag"
  ],
  [
    "hassan",
    "Hassan"
  ],
  [
    "haveri",
    "Haveri"
  ],
  [
    "kalaburagi",
    "Kalaburagi"
  ],
  [
    "kodagu",
    "Kodagu"
  ],
  [
    "kolar",
    "Kolar"
  ],
  [
    "koppal",
    "Koppal"
  ],
  [
    "mandya",
    "Mandya"
  ],
  [
    "mysuru",
    "Mysuru"
  ],
  [
    "raichur",
    "Raichur"
  ],
  [
    "shivamogga",
    "Shivamogga"
  ],
  [
    "tumakuru",
    "Tumakuru"
  ],
  [
    "udupi",
    "Udupi"
  ],
  [
    "uttara-kannada",
    "Uttara Kannada"
  ],
  [
    "vijayanagara",
    "Vijayanagara"
  ],
  [
    "vijayapura",
    "Vijayapura"
  ],
  [
    "yadgir",
    "Yadgir"
  ]
];
let updated = 0;
let skipped = 0;

for (const [slug, district] of districts) {
  const file = path.join(root, 'karnataka', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Karnataka page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\\b(?=[^>]*\\bname=["']robots["'])(?=[^>]*\\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-karnataka-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-karnataka-district-resources">
<h2>${district} District Profile and Local Employment Context</h2>
<p>${district} is one of Karnataka's district-level administrative areas. District boundaries, public services, local notices and departmental contacts can change; use the district administration's official portal and the Government of Karnataka district directory for current information. This page groups Free Job India vacancy updates by the district name and is not an official government recruitment website.</p>
<p><a href="https://karnataka.s3waas.gov.in/" target="_blank" rel="noopener">Official Government of Karnataka District Portal</a> · <a href="https://igod.gov.in/sg/KA/E042/organizations" target="_blank" rel="noopener">NIC Integrated Government Online Directory – Karnataka Districts</a></p>
<h3>Karnataka government employment and skill services</h3>
<p>Job seekers can use the Government of Karnataka's <a href="https://udyogasethu.karnataka.gov.in/en/job-portal" target="_blank" rel="noopener">Yuva Udyoga Sethu job portal</a> for candidate registration and employment opportunities. The Department of Employment and Training also provides services through the <a href="https://itiemp.karnataka.gov.in/en" target="_blank" rel="noopener">Karnataka Employment and Training portal</a>. For wider opportunities, consult the Government of India's <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a>.</p>
<h3>How to verify a Karnataka district vacancy</h3>
<ul><li>Check the recruiting department's official notification and the relevant district administration portal.</li><li>Verify the post, district or work location, qualification, age limit, fees, selection stages and application deadline.</li><li>Apply only through the official employer or department link stated in the notification; never pay an agent or share OTPs.</li></ul>
<p>Free Job India is an independent job-information portal. It does not conduct recruitment, collect application fees or guarantee selection.</p>
</section>
`;
  const intro = html.match(/<section\\b[^>]*class=["']card["'][^>]*>[\\s\\S]*?<h1\\b[\\s\\S]*?<\\/section>/i);
  if (!intro) { skipped++; console.log('Intro section not found: ' + slug); continue; }
  const at = intro.index + intro[0].length;
  html = html.slice(0, at) + section + html.slice(at);
  fs.writeFileSync(file, html);
  updated++;
}
console.log('Karnataka district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
