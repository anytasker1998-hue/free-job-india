import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const css=await readFile("assets/css/subpage-controls.css","utf8");
const js=await readFile("assets/js/subpage-controls.js","utf8");
const generator=await readFile("scripts/generate-job-pages.mjs","utf8");
for(const key of ["fji-theme","fji-language"])assert.ok(js.includes(key),`Missing preference key ${key}`);
assert.ok(css.includes("html.fji-dark body"),"Theme styles must activate from the head-applied root class");
assert.ok(generator.includes("assets/css/subpage-controls.css")&&generator.includes("assets/js/subpage-controls.js"),"Job generator includes shared assets");
assert.ok(generator.includes("data-fji-theme-toggle")&&generator.includes("data-fji-language-toggle"),"Generated job header contains both controls");
for(const file of ["about.html","contact.html","privacy-policy.html","terms.html","disclaimer.html","cookies.html"]){
 const html=await readFile(file,"utf8");
 assert.ok(html.includes("data-fji-theme-toggle")&&html.includes("data-fji-language-toggle"),`${file} missing controls`);
 assert.ok(!/OWNER TO CONFIRM|मर्ज से पहले मालिक द्वारा पुष्टि आवश्यक/.test(html),`${file} contains an unresolved owner-confirmation placeholder`);
 assert.match(html,/[ऀ-ॿ]/,`${file} should include Hindi policy content`);
}
console.log("PASS: shared theme/language assets and all six policy pages plus job generator are wired");
