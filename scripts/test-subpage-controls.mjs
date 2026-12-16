import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const css=await readFile("assets/css/subpage-controls.css","utf8");
const js=await readFile("assets/js/subpage-controls.js","utf8");
const generator=await readFile("scripts/generate-job-pages.mjs","utf8");
assert.ok(js.includes("var language='hi';")&&js.includes("localStorage.getItem(languageKey)||'hi'"),"Subpage default language must match the homepage Hindi default");
for(const key of ["fji-theme","fji-language"])assert.ok(js.includes(key),`Missing preference key ${key}`);
assert.ok(css.includes("html.fji-dark body"),"Theme styles must activate from the head-applied root class");
assert.ok(css.includes("html.fji-language-hi .fji-lang-en")&&css.includes("html.fji-language-en .fji-lang-hi"),"Language mode must hide the opposite language");
assert.ok(js.includes("createTreeWalker")&&js.includes("fji-lang-hi")&&js.includes("fji-lang-en"),"Language toggle must split bilingual policy text into switchable language spans");
const hindiSegments="Free Job India / हमारे बारे में".match(/[\u0900-\u097F][\u0900-\u097F\s.,;:!?()]*|[^\u0900-\u097F]+/gu);
assert.deepEqual(hindiSegments.map(part=>/[\u0900-\u097F]/u.test(part)?"hi":"en"),["en","hi"],"Language segmentation must identify Devanagari text as Hindi and Latin text as English");
assert.ok(js.includes("span.className=/[\\u0900-\\u097F]/u.test(part)?'fji-lang-hi':'fji-lang-en';"),"Runtime language span classification must use a real Devanagari Unicode range");
assert.ok(js.includes("document.querySelector('main')")&&js.includes("node.nodeValue.trim()?NodeFilter.FILTER_ACCEPT"),"Language toggle must also hide English-only paragraphs when Hindi is selected");
assert.doesNotThrow(()=>new Function(js),"Shared subpage controls JavaScript must parse without syntax errors");
assert.ok(js.includes("DOMContentLoaded")&&js.includes("aria-label"),"Language wrapping must initialize after policy content loads and expose an accessible toggle");
assert.ok(generator.includes("assets/css/subpage-controls.css")&&generator.includes("assets/js/subpage-controls.js"),"Job generator includes shared assets");
assert.ok(generator.includes("data-fji-theme-toggle")&&generator.includes("data-fji-language-toggle"),"Generated job header contains both controls");
for(const file of ["about.html","contact.html","privacy-policy.html","terms.html","disclaimer.html","cookies.html"]){
 const html=await readFile(file,"utf8");
 assert.ok(html.includes("data-fji-theme-toggle")&&html.includes("data-fji-language-toggle"),`${file} missing controls`);
 assert.ok(!/OWNER TO CONFIRM|मर्ज से पहले मालिक द्वारा पुष्टि आवश्यक/.test(html),`${file} contains an unresolved owner-confirmation placeholder`);
 assert.match(html,/[ऀ-ॿ]/,`${file} should include Hindi policy content`);
}
console.log("PASS: shared theme/language assets and all six policy pages plus job generator are wired");
