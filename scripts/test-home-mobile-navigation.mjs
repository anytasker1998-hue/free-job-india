import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile("index.html", "utf8");
assert.match(html, /<meta name="viewport" content="width=device-width,initial-scale=1">/,
  "homepage must declare a mobile viewport");
assert.match(html, /<nav class="mainnav"[^>]*aria-label=/,
  "primary navigation must be a labelled nav landmark");
assert.match(html, /navs\\.home\\.onclick\\s*=/, "Home navigation button must have a working click handler");
assert.match(html, /navs\\.post\\.onclick\\s*=\\s*\\(\\)=>showPage\\('post'\\)/, "Post Job button must open the post form");
assert.match(html, /navs\\.admin\\.onclick\\s*=\\s*\\(\\)=>showPage\\('admin'\\)/, "Admin button must open the admin page");
assert.match(html, /querySelectorAll\\('\\[data-info\\]'\\)\\.forEach/, "information navigation buttons must have delegated handlers");
for (const id of ["homeNav", "postNav", "adminNav"]) {
  assert.match(html, new RegExp('id="' + id + '"[^>]*type="button"|type="button"[^>]*id="' + id + '"'),
    "primary navigation must retain " + id + " as a real button");
}
assert.ok(html.includes("nav.mainnav{background:var(--navy);display:grid;grid-template-columns:repeat(6,minmax(0,1fr))"),
  "desktop primary navigation should use a six-column grid");
assert.ok(html.includes("@media(max-width:600px){nav.mainnav{grid-template-columns:repeat(2,minmax(0,1fr))"),
  "mobile primary navigation should collapse to two columns");
assert.ok(html.includes("nav.mainnav button{min-height:44px"),
  "mobile navigation buttons must meet the 44px touch-target minimum");
assert.ok(html.includes("@media(max-width:600px){.fji-category-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))"),
  "category links should reflow into a two-column mobile grid");
assert.ok(html.includes("@media(max-width:600px){.fji-qualification-nav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))"),
  "qualification links should reflow into a three-column mobile grid");
const footerStart = html.indexOf('<footer class="site-footer">');
assert.ok(footerStart >= 0, "homepage must retain its site footer");
const footer = html.slice(footerStart);
assert.doesNotMatch(html, /data-info-page|id="infoPages"/,
  "legacy hidden in-page policy views and handlers must remain removed");
for (const page of ["about.html", "contact.html", "privacy-policy.html", "disclaimer.html", "terms.html", "cookies.html"]) {
  assert.ok(footer.includes('href="' + page + '"'), "footer must link to standalone " + page);
  await readFile(page, "utf8");
}
console.log("PASS: homepage navigation, policy footer links, and standalone policy files");
