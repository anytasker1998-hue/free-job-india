import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
for(const file of ["india/index.html","career-guides.html","404.html"]){
 const html=await readFile(file,"utf8");
 assert.ok(html.includes("assets/css/subpage-controls.css"),file+" missing shared theme CSS");
 assert.ok(html.includes("assets/js/subpage-controls.js"),file+" missing shared controls JS");
 assert.ok(html.includes("data-fji-theme-toggle")&&html.includes("data-fji-language-toggle"),file+" missing buttons");
}
const notFound=await readFile("404.html","utf8");
assert.ok(notFound.includes('name="robots" content="noindex,follow"'),"404 noindex must remain intact");
console.log("PASS: India directory, career guides and 404 have both controls; 404 remains noindex");
