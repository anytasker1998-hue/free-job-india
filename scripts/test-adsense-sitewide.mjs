import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const root = process.cwd();
const excluded = new Set([
  "404.html", "privacy-policy.html", "terms.html", "cookies.html",
  "disclaimer.html", "contact.html"
]);
const client = "ca-pub-8942216085542562";
const pages = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", ".github"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) {
      pages.push({ path: path.relative(root, full).split(path.sep).join("/"), html: fs.readFileSync(full, "utf8") });
    }
  }
}
walk(root);
const eligible = pages.filter(p => /<\/head>/i.test(p.html) && !excluded.has(p.path.toLowerCase()) && !/^google[0-9a-f]+\.html$/i.test(path.basename(p.path)));
const missing = eligible.filter(p => !p.html.includes("adsbygoogle.js?client=" + client)).map(p => p.path);
const wronglyIncluded = pages.filter(p => /<\/head>/i.test(p.html) && (excluded.has(p.path.toLowerCase()) || /^google[0-9a-f]+\.html$/i.test(path.basename(p.path))) && p.html.includes("adsbygoogle.js?client=" + client)).map(p => p.path);
assert.equal(missing.length, 0, "Eligible content pages missing delayed AdSense loader: " + missing.join(", "));
assert.equal(wronglyIncluded.length, 0, "AdSense loader must not be installed on legal/contact/404/verification pages: " + wronglyIncluded.join(", "));
const adsTxt = fs.readFileSync(path.join(root, "ads.txt"), "utf8");
assert.match(adsTxt, /google\.com,\s*pub-8942216085542562,\s*DIRECT,\s*f08c47fec0942fa0/);
const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
const generator = fs.readFileSync(path.join(root, "scripts", "generate-job-pages.mjs"), "utf8");
assert.match(home, /justify-content:flex-start!important/);
assert.match(generator, /justify-content:flex-start!important/);
assert.match(home, /name="google-adsense-account" content="ca-pub-8942216085542562"/);\nassert.match(home, /requestIdleCallback/);
console.log("AdSense sitewide check passed: " + eligible.length + " eligible content pages; " + wronglyIncluded.length + " excluded pages with ad code; ads.txt publisher matches.");
console.log("Homepage and generated job-page display controls are left-aligned.");
