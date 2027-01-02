import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const config = JSON.parse(readFileSync(new URL("../.lighthouserc.json", import.meta.url), "utf8"));
const homepage = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const about = readFileSync(new URL("../about.html", import.meta.url), "utf8");
const locations = readFileSync(new URL("../location-pages.js", import.meta.url), "utf8");
const workflow = readFileSync(new URL("../.github/workflows/seo-mobile-audit.yml", import.meta.url), "utf8");
const clarityPages = [
  "contact.html", "disclaimer.html", "cookies.html", "terms.html", "india/index.html",
  "admit-card-results.html", "government-jobs-india.html", "job-categories.html",
  "privacy-policy.html", "jobs/index.html", "about.html", "career-guides.html",
  "scripts/generate-job-pages.mjs"
].map(path => [path, readFileSync(new URL(`../${path}`, import.meta.url), "utf8")]);

assert.ok(config.ci.collect.url.length >= 5, "Lighthouse must keep key-page coverage.");
assert.ok(config.ci.collect.url.every(url => new URL(url).searchParams.get("fji_lighthouse") === "1"),
  "Every synthetic Lighthouse URL must opt out of GA4 collection.");
assert.match(homepage, /get\('fji_lighthouse'\) === '1'[\s\S]*?window\.fjiTrackEvent = function\(\)\{\};/,
  "Homepage GA4 must be disabled for synthetic Lighthouse runs.");
assert.match(homepage, /Microsoft Clarity[\s\S]*?get\("fji_lighthouse"\) === "1"[\s\S]*?return;/,
  "Homepage Clarity must be disabled for synthetic Lighthouse runs.");
assert.match(about, /get\('fji_lighthouse'\) !== '1'[\s\S]*?gtag\('config'/,
  "About-page GA4 must be disabled for synthetic Lighthouse runs.");
assert.match(locations, /get\('fji_lighthouse'\)!=='1'/,
  "Location-page GA4 must be disabled for synthetic Lighthouse runs.");
for (const [path, source] of clarityPages) {
  assert.match(source, /get\("fji_lighthouse"\) !== "1"[\s\S]*?\(function\(c,l,a,r,i,t,y\)/,
    `Clarity must be disabled for synthetic Lighthouse runs in ${path}.`);
}
assert.match(workflow, /deployment_status:/,
  "Lighthouse must listen for GitHub Pages deployment status events.");
assert.match(workflow, /deployment_status\.state == 'success'[\s\S]*?deployment\.environment == 'github-pages'/,
  "Lighthouse must run only after a successful GitHub Pages deployment.");
const lighthouseJob = workflow.split("  mobile-lighthouse:")[1].split("\n# Re-run")[0];
assert.match(lighthouseJob, /if: [\s\S]*?deployment_status[\s\S]*?workflow_dispatch[\s\S]*?schedule/,
  "Lighthouse must support post-deploy, manual and scheduled audits.");
assert.doesNotMatch(lighthouseJob, /github\.event_name == 'push'/,
  "Lighthouse must not run on pre-deployment pushes.");
assert.match(workflow, /github\.event\.deployment\.sha/,
  "Lighthouse must inspect the exact deployed commit.");

console.log("PASS: Lighthouse audits run after deployment and do not pollute GA4.");
