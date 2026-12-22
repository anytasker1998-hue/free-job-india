import fs from 'node:fs';
import path from 'node:path';

const file = path.join(process.cwd(), 'gujarat', 'chhota-udepur', 'index.html');
if (!fs.existsSync(file)) throw new Error('Chhota Udepur district page is missing.');
let html = fs.readFileSync(file, 'utf8');
if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
    /id=["']fji-chhota-udepur-official-resources["']/.test(html)) {
  console.log('Chhota Udepur official resources already present or page is noindex; skipped.');
} else {
  const section = `<section class="card" id="fji-chhota-udepur-official-resources">
<h2>Official Chhota Udepur District and Employment Resources</h2>
<p>Use the Government of Gujarat's official Chhota Udepur district website for current district notices, administration details, public services and departmental information. The district portal also provides administrative information about its talukas. Recruitment candidates should verify the latest notice from the issuing department and confirm the actual work location before applying.</p>
<p><a href="https://chhotaudepur.nic.in/" target="_blank" rel="noopener">Official Chhota Udepur District Administration</a> · <a href="https://chhotaudepur.nic.in/administrative-setup/" target="_blank" rel="noopener">District Administrative Setup</a> · <a href="https://revenuedepartment.gujarat.gov.in/maps" target="_blank" rel="noopener">Gujarat Revenue Department District Maps</a></p>
<h3>Employment and career support</h3>
<p>For wider job search and career guidance, consult the Government of India's <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a>. Check Gujarat government department recruitment pages and the recruiting organisation's official notification for state or district vacancies.</p>
<h3>Recruitment verification</h3>
<ul><li>Check the recruiting authority, notification number and publication date.</li><li>Verify qualification, age limit, local or domicile conditions, fees and application deadline.</li><li>Use only the official application link and keep the submitted acknowledgement.</li></ul>
<p>Free Job India is an independent information portal and does not conduct recruitment or guarantee selection.</p>
</section>
`;
  const intro = html.match(/<section\b[^>]*class=["']card["'][^>]*>[\s\S]*?<h1\b[\s\S]*?<\/section>/i);
  if (!intro) throw new Error('Chhota Udepur intro section not found.');
  const at = intro.index + intro[0].length;
  html = html.slice(0, at) + section + html.slice(at);
  fs.writeFileSync(file, html);
  console.log('Chhota Udepur official resources added.');
}
