import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const html=await readFile("index.html","utf8");
function luminance(hex){
 const c=hex.replace("#","").match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);
 return .2126*c[0]+.7152*c[1]+.0722*c[2];
}
function ratio(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
const pairs=[
 ["team intro","#b0bac8","#101318"],
 ["team role","#edf0f4","#1b2028"],
 ["form label","#edf0f4","#1b2028"],
 ["post aside heading","#f3f5f7","#1b2028"]
];
for(const [name,fg,bg] of pairs)assert.ok(ratio(fg,bg)>=4.5,`${name} contrast below 4.5:1`);
for(const selector of [".theme-dark .team-intro{color:#b0bac8}",".theme-dark .team-role{color:#edf0f4!important}",".theme-dark .form-grid label{color:#edf0f4}",".theme-dark .post-aside h3{color:#f3f5f7}"])assert.ok(html.includes(selector),`Missing CSS fix: ${selector}`);
console.log("PASS: four homepage dark-mode text pairs meet WCAG AA 4.5:1");
