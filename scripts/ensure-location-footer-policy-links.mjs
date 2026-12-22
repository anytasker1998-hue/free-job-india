import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const stateRoots = new Set([
  "andaman-nicobar","andhra-pradesh","arunachal-pradesh","assam","bihar","chandigarh","chhattisgarh",
  "dadra-nagar-haveli-daman-diu","delhi","goa","gujarat","haryana","himachal-pradesh","jammu-and-kashmir",
  "jharkhand","karnataka","kerala","ladakh","lakshadweep","madhya-pradesh","maharashtra","manipur",
  "meghalaya","mizoram","nagaland","odisha","puducherry","punjab","rajasthan","sikkim","tamil-nadu",
  "telangana","tripura","uttar-pradesh","uttarakhand","west-bengal"
]);
const links = [
  ["about.html","About"],["contact.html","Contact"],["privacy-policy.html","Privacy Policy"],
  ["terms.html","Terms"],["disclaimer.html","Disclaimer"],["cookies.html","Cookie Policy"]
];
let scanned = 0, updated = 0, skipped = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (![".git","node_modules","jobs","india"].includes(entry.name)) walk(path.join(dir, entry.name));
      continue;
    }
    if (!entry.isFile() || entry.name.toLowerCase() !== "index.html") continue;
    const file = path.join(dir, entry.name);
    const relative = path.relative(root, file).split(path.sep).join("/");
    const parts = relative.split("/");
    if (!stateRoots.has(parts[0]) || (parts.length !== 2 && parts.length !== 3)) continue;
    scanned++;
    let html = fs.readFileSync(file, "utf8");
    const rootRelative = path.relative(path.dirname(file), root).split(path.sep).join("/") || ".";
    const prefix = rootRelative === "." ? "" : rootRelative + "/";
    const navPattern = /<nav\b(?=[^>]*\bclass=["'][^"']*\bfji-policy-footer\b[^"']*["'])[^>]*>[\s\S]*?<\/nav>/gi;
    const cleanedHtml = html.replace(navPattern, "");
    const footerMatch = /<\/footer>/i.exec(cleanedHtml);
    if (!footerMatch) {
      const nav = '<nav class="fji-policy-footer" aria-label="Website policies" style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:12px;font-size:13px">' +
        links.map(([target,label]) => '<a href="' + prefix + target + '">' + label + '</a>').join(' · ') +
        '</nav>';
      const footer = '<footer><p>Free Job India · State and District Employment Updates</p>' + nav + '</footer>';
      html = /<\/body>/i.test(cleanedHtml) ? cleanedHtml.replace(/<\/body>/i, footer + '</body>') : cleanedHtml + footer;
      console.log("Created missing footer: " + relative);
    } else {
      const footerStart = cleanedHtml.lastIndexOf("<footer", footerMatch.index);
      const footerHtml = footerStart >= 0 ? cleanedHtml.slice(footerStart, footerMatch.index) : "";
      const existingHrefs = [...footerHtml.matchAll(/href=["']([^"']+)["']/gi)].map(match => match[1]);
      const missing = links.filter(([target]) => !existingHrefs.some(href => href.endsWith(target)));
      if (!missing.length && cleanedHtml === html) { skipped++; continue; }
      const nav = missing.length
        ? '<nav class="fji-policy-footer" aria-label="Website policies" style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:12px;font-size:13px">' +
          missing.map(([target,label]) => '<a href="' + prefix + target + '">' + label + '</a>').join(' · ') +
          '</nav>'
        : "";
      html = cleanedHtml.slice(0, footerMatch.index) + nav + cleanedHtml.slice(footerMatch.index);
    }
    if (html !== fs.readFileSync(file, "utf8")) {
      fs.writeFileSync(file, html);
      updated++;
    } else {
      skipped++;
    }
  }
}
walk(root);
console.log("Location footer policy links: " + updated + " pages updated; " + skipped + " already complete or no footer; " + scanned + " state/district pages scanned.");
