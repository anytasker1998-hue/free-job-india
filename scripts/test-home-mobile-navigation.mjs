import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile("index.html", "utf8");
assert.match(html, /<meta name="viewport" content="width=device-width,initial-scale=1">/,
  "homepage must declare a mobile viewport");
assert.match(html, /<nav class="mainnav"[^>]*aria-label=/,
  "primary navigation must be a labelled nav landmark");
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
console.log("PASS: homepage navigation landmarks, mobile grids and 44px touch targets");
