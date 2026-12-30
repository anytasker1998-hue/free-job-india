import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const enrichScript = readFileSync(path.join(root, "scripts/enrich-odisha-district-pages.mjs"), "utf8");
const districtSlugs = [...enrichScript.matchAll(/^  ([a-z]+): \[/gm)].map((match) => match[1]);

assert.equal(districtSlugs.length, 30, "Expected all 30 Odisha district pages in the enrichment map.");

const requiredLinks = [
  ["e-Nijukti / Employment Exchange", "https://empmission.odisha.gov.in/Exchange/Entry.jsp"],
  ["Odisha Directorate employment guidance", "https://dsde.odisha.gov.in/en/faqs"],
  ["National Career Service", "https://www.ncs.gov.in/"],
  ["Government of Odisha District Directory", "https://district.odisha.gov.in/"],
  ["Odisha State District Information", "https://odisha.gov.in/en/about-us/districts"],
];

for (const slug of districtSlugs) {
  const file = path.join(root, "odisha", slug, "index.html");
  assert.ok(existsSync(file), `Missing district page: odisha/${slug}/index.html`);
  const html = readFileSync(file, "utf8");
  assert.match(html, /id=["']fji-odisha-district-resources["']/, `${slug}: missing district resources section`);
  for (const [label, url] of requiredLinks) {
    assert.ok(html.includes(url), `${slug}: missing ${label} link`);
  }
  assert.match(html, /Official [^<]+ District Administration Website/, `${slug}: missing district administration link label`);
}

console.log(`PASS: all ${districtSlugs.length} Odisha district pages include official district, e-Nijukti, Directorate and National Career Service resources.`);
