import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { rewriteSiteUrls } from "./rewrite-sitemap-site-url.mjs";
const root = await mkdtemp(path.join(os.tmpdir(), "fji-sitemap-test-"));
const oldSite = "https://anytasker1998-hue.github.io/free-job-india/";
const newSite = "https://freejobindia.online/";
try {
  await writeFile(path.join(root, "sitemap.xml"), `<sitemapindex><loc>${oldSite}odisha-sitemap.xml</loc><loc>${oldSite}jobs-sitemap.xml</loc></sitemapindex>`);
  await writeFile(path.join(root, "odisha-sitemap.xml"), `<urlset><loc>${oldSite}odisha/</loc></urlset>`);
  await writeFile(path.join(root, "jobs-sitemap.xml"), `<urlset><loc>${oldSite}jobs/job1/</loc></urlset>`);
  await writeFile(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${oldSite}sitemap.xml\n`);
  const result = await rewriteSiteUrls(root, newSite);
  assert.equal(result.sitemapFiles.length, 3);
  for (const name of ["sitemap.xml", "odisha-sitemap.xml", "jobs-sitemap.xml"]) {
    const content = await readFile(path.join(root, name), "utf8");
    assert.ok(content.includes(newSite), name + " must use custom domain");
    assert.ok(!content.includes(oldSite), name + " must not retain GitHub Pages URL");
  }
  const robots = await readFile(path.join(root, "robots.txt"), "utf8");
  assert.ok(robots.includes("Sitemap: " + newSite + "sitemap.xml"));
  assert.ok(!robots.includes(oldSite));
  await assert.rejects(rewriteSiteUrls(root, "http://freejobindia.online"), /valid HTTPS URL/);
  console.log("PASS: root, state, and job sitemaps plus robots.txt use configured canonical domain");
} finally { await rm(root, { recursive: true, force: true }); }