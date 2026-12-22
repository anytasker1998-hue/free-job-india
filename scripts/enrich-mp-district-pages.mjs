import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districtRoot = path.join(root, 'madhya-pradesh');
const portals = {"agar-malwa":"agarmalwa.nic.in","alirajpur":"alirajpur.nic.in","anuppur":"anuppur.nic.in","ashoknagar":"ashoknagar.nic.in","balaghat":"balaghat.nic.in","barwani":"barwani.nic.in","betul":"betul.nic.in","bhind":"bhind.nic.in","bhopal":"bhopal.nic.in","burhanpur":"burhanpur.nic.in","chhatarpur":"chhatarpur.nic.in","chhindwara":"chhindwara.nic.in","damoh":"damoh.nic.in","datia":"datia.nic.in","dewas":"dewas.nic.in","dhar":"dhar.nic.in","dindori":"dindori.nic.in","guna":"guna.nic.in","gwalior":"gwalior.nic.in","harda":"harda.nic.in","indore":"indore.nic.in","jabalpur":"jabalpur.nic.in","jhabua":"jhabua.nic.in","katni":"katni.nic.in","khandwa":"khandwa.nic.in","khargone":"khargone.nic.in","maihar":"maihar.nic.in","mandla":"mandla.nic.in","mandsaur":"mandsaur.nic.in","mauganj":"mauganj.nic.in","morena":"morena.nic.in","narmadapuram":"narmadapuram.nic.in","narsinghpur":"narsinghpur.nic.in","neemuch":"neemuch.nic.in","niwari":"niwari.nic.in","panna":"panna.nic.in","pandhurna":"pandhurna.nic.in","raisen":"raisen.nic.in","rajgarh":"rajgarh.nic.in","ratlam":"ratlam.nic.in","rewa":"rewa.nic.in","sagar":"sagar.nic.in","satna":"satna.nic.in","sehore":"sehore.nic.in","seoni":"seoni.nic.in","shahdol":"shahdol.nic.in","shajapur":"shajapur.nic.in","sheopur":"sheopur.nic.in","shivpuri":"shivpuri.nic.in","sidhi":"sidhi.nic.in","singrauli":"singrauli.nic.in","tikamgarh":"tikamgarh.nic.in","ujjain":"ujjain.nic.in","umaria":"umaria.nic.in","vidisha":"vidisha.nic.in"};

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
let updated = 0;
let skipped = 0;

for (const slug of Object.keys(portals)) {
  const file = path.join(districtRoot, slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html)) { skipped++; continue; }
  if (/id=["']districtOfficialResources["']|id=["']fji-mp-district-resources["']|<h2[^>]*>[^<]*District Profile/i.test(html)) { skipped++; continue; }

  const district = slug.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  const host = portals[slug];
  const section = `<section class="card" id="districtOfficialResources">
<h2>${district} District Profile and Local Employment Information</h2>
<p>For district-level administration, public notices and department information, consult the official ${district} district website. Review its current notices and relevant department pages for local recruitment announcements. Treat a vacancy as official only when the recruiting department publishes a notification stating the post, eligibility, dates, selection process and application method.</p>
<p><a href="https://${host}/" target="_blank" rel="noopener">Official ${district} District Administration Portal</a> · <a href="https://mpdistricts.nic.in/" target="_blank" rel="noopener">Madhya Pradesh Government District Directory</a></p>
<h3>Employment and career services</h3>
<p>The Government of Madhya Pradesh's <a href="https://www.merayuva.mp.gov.in/" target="_blank" rel="noopener">Mera Yuva Madhya Pradesh portal</a> provides employment, skill-development and career-guidance information. The Government of India's <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is another job-search resource. These services are supplementary and do not replace the recruiting department's official notification.</p>
<h3>How to verify a district vacancy</h3>
<ul><li>Confirm the notice on the district administration or recruiting department website.</li><li>Check qualification, age limit, fees, selection process, application dates and required documents.</li><li>Apply only through the official application link stated in the notification.</li></ul>
<p>Free Job India is an independent information portal; it does not conduct recruitment or guarantee selection.</p>
</section>
`;
  const jobsHeading = new RegExp('<section class="card"><h2>Latest Approved Jobs in ' + district.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '<\\/h2>');
  if (!jobsHeading.test(html)) { skipped++; continue; }
  html = html.replace(jobsHeading, section + '<section class="card"><h2>Latest Approved Jobs in ' + district + '</h2>');
  fs.writeFileSync(file, html);
  updated++;
}

console.log('Madhya Pradesh district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
