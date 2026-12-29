import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const config = JSON.parse(readFileSync(new URL("../.lighthouserc.json", import.meta.url), "utf8"));
const homepage = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const about = readFileSync(new URL("../about.html", import.meta.url), "utf8");
const locations = readFileSync(new URL("../location-pages.js", import.meta.url), "utf8");
const workflow = readFileSync(new URL("../.github/workflows/seo-mobile-audit.yml", import.meta.url), "utf8");

assert.ok(config.ci.collect.url.length >= 5, "Lighthouse must keep the key-page coverage.");
assert.ok(config.ci.collect.url.every(url => new URL(url).searchParams.get("fji_lighthouse") === "1"),
  "Every synthetic Lighthouse URL must opt out of GA4 collection.");
assert.match(homepage, /get\('fji_lighthouse'\) === '1'[\s\S]*?window\.fjiTrackEvent = function\(\)\{\};/,
  "Homepage GA4 must be disabled for synthetic Lighthouse runs.");
assert.match(about, /get\('fji_lighthouse'\) !== '1'[\s\S]*?gtag\('config'/,
  "About-page GA4 must be disabled for synthetic Lighthouse runs.");
assert.match(locations, /get\('fji_lighthouse'\)!=='1'/,
  "Location-page GA4 must be disabled for synthetic Lighthouse runs.");
assert.match(workflow, /workflow_run:[\s\S]*?workflows: \["pages build and deployment"\]/,
  "Lighthouse must be scheduled after GitHub Pages deployment.");
assert.match(workflow, /mobile-lighthouse:[\s\S]*?if: .*workflow_run.*workflow_dispatch.*schedule/,
  "Lighthouse must not run on pre-deployment pushes or pull requests.");

console.log("PASS: Lighthouse audits run after deployment and do not pollute GA4.");
