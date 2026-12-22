import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = [
  [
    "alluri-sitharama-raju",
    "Alluri Sitharama Raju"
  ],
  [
    "anakapalli",
    "Anakapalli"
  ],
  [
    "ananthapuramu",
    "Ananthapuramu"
  ],
  [
    "annamayya",
    "Annamayya"
  ],
  [
    "bapatla",
    "Bapatla"
  ],
  [
    "chitoor",
    "Chittoor"
  ],
  [
    "dr-b-r-ambedkar-konaseema",
    "Dr. B. R. Ambedkar Konaseema"
  ],
  [
    "east-godavari",
    "East Godavari"
  ],
  [
    "eluru",
    "Eluru"
  ],
  [
    "guntur",
    "Guntur"
  ],
  [
    "kakinada",
    "Kakinada"
  ],
  [
    "krishna",
    "Krishna"
  ],
  [
    "kurnool",
    "Kurnool"
  ],
  [
    "markapuram",
    "Markapuram"
  ],
  [
    "nandyal",
    "Nandyal"
  ],
  [
    "ntr",
    "NTR"
  ],
  [
    "palnadu",
    "Palnadu"
  ],
  [
    "parvathipuram-manyam",
    "Parvathipuram Manyam"
  ],
  [
    "polavaram",
    "Polavaram"
  ],
  [
    "prakasam",
    "Prakasam"
  ],
  [
    "sri-potti-sriramulu-nellore",
    "Sri Potti Sriramulu Nellore"
  ],
  [
    "sri-sathya-sai",
    "Sri Sathya Sai"
  ],
  [
    "srikakulam",
    "Srikakulam"
  ],
  [
    "tirupati",
    "Tirupati"
  ],
  [
    "visakhapatnam",
    "Visakhapatnam"
  ],
  [
    "vizianagaram",
    "Vizianagaram"
  ],
  [
    "west-godavari",
    "West Godavari"
  ],
  [
    "ysr-kadapa",
    "Y.S.R. Kadapa"
  ]
];
let updated = 0;
let skipped = 0;

for (const [slug, district] of districts) {
  const file = path.join(root, 'andhra-pradesh', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Andhra Pradesh page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-andhra-pradesh-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-andhra-pradesh-district-resources">
<h2>Official ${district} District and Employment Resources</h2>
<p>For current district administration notices, departmental information and citizen services for ${district}, use the official Government of Andhra Pradesh district portal directory. The National Informatics Centre's Integrated Government Online Directory also lists the state's district administrations. Confirm the district name and jurisdiction shown in the original recruitment notice, especially where district boundaries or names have recently changed.</p>
<p><a href="https://andhrapradesh.s3waas.gov.in/" target="_blank" rel="noopener">Official Andhra Pradesh District Portal Directory</a> · <a href="https://igod.gov.in/sg/AP/E042/organizations" target="_blank" rel="noopener">NIC Integrated Government Online Directory – Andhra Pradesh Districts</a></p>
<h3>Andhra Pradesh employment and career services</h3>
<p>Job seekers can consult the Government of Andhra Pradesh <a href="https://employment.ap.gov.in/" target="_blank" rel="noopener">Directorate of Employment and Training portal</a> for employment-exchange services and the Government of India's <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> for job search and career support. District employment offices may also publish job-fair and career-guidance information through official district portals.</p>
<h3>Verify every vacancy before applying</h3>
<ul><li>Open the recruiting department's original notification and check its date and reference number.</li><li>Confirm district or local-cadre jurisdiction, eligibility, age limit, fees, selection process and closing date.</li><li>Apply only through the official application link stated in the notice; save the acknowledgement.</li></ul>
<p>Free Job India is an independent information portal and is not a government recruitment authority.</p>
</section>
`;
  const intro = html.match(/<section\b[^>]*class=["']card["'][^>]*>[\s\S]*?<h1\b[\s\S]*?<\/section>/i);
  if (!intro) { skipped++; console.log('Intro section not found: ' + slug); continue; }
  const at = intro.index + intro[0].length;
  html = html.slice(0, at) + section + html.slice(at);
  fs.writeFileSync(file, html);
  updated++;
}
console.log('Andhra Pradesh district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
