import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const markers = [
  'districtOfficialResources',
  'fji-official-district-resources',
  'fji-odisha-district-resources',
  'fji-bihar-district-resources',
  'fji-jharkhand-district-resources',
  'fji-chhattisgarh-district-resources',
  'fji-assam-district-resources',
  'fji-rajasthan-district-resources',
  'fji-punjab-district-resources',
  'fji-haryana-district-resources',
  'fji-goa-district-resources',
  'fji-tripura-district-resources',
  'fji-himachal-pradesh-district-resources',
  'fji-meghalaya-district-resources',
  'fji-manipur-district-resources',
  'fji-mizoram-district-resources',
  'fji-arunachal-district-resources',
  'fji-nagaland-district-resources',
  'fji-jammu-and-kashmir-district-resources',
  'fji-ladakh-district-resources',
  'fji-telangana-district-resources',
  'fji-uttar-pradesh-district-resources',
  'fji-maharashtra-district-resources',
  'fji-tamil-nadu-district-resources',
  'fji-west-bengal-district-resources'
];
let updated = 0;
let skipped = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.toLowerCase() === 'index.html') {
      const rel = path.relative(root, full).split(path.sep).join('/');
      const parts = rel.split('/');
      if (parts.length !== 3) continue;
      let html = fs.readFileSync(full, 'utf8');
      if (!markers.some(marker => html.includes('id="' + marker + '"'))) continue;
      if (/<h[23]\b[^>]*>[^<]*local employment/i.test(html)) { skipped++; continue; }
      const heading = /<h3\b[^>]*>[^<]*employment[^<]*<\/h3>/i;
      if (heading.test(html)) {
        html = html.replace(heading, '<h3>Local employment and career services</h3>');
      } else {
        const h2 = /<h2\b[^>]*>[^<]*<\/h2>/i;
        if (!h2.test(html)) { skipped++; console.log('Resource heading not found: ' + rel); continue; }
        html = html.replace(h2, match => match + '\n<h3>Local employment and career services</h3>');
      }
      fs.writeFileSync(full, html);
      updated++;
    }
  }
}
walk(root);
console.log('District local-employment heading normalization: ' + updated + ' pages updated; ' + skipped + ' skipped.');
