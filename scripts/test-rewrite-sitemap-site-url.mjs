import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { rewriteSitemapUrls } from "./rewrite-sitemap-site-url.mjs";

const root = await mkdtemp(path.join(os.tmpdir(), "fji-domain-migration-"));
const oldBase = "https://anytasker1998-hue.github.io/free-job-india/";
const newBase = "https://freejobindia.online/";
try {
  const rootXml = '<?xml version="1.0"?><sitemapindex><sitemap><loc>' + oldBase + 'odisha-sitemap.xml</loc></sitemap><sitemap><loc>' + oldBase + 'jobs-sitemap.xml</loc></sitemap><sitemap><loc>' + oldBase + 'main-pages-sitemap.xml</loc></sitemap></sitemapindex>';
  await writeFile(path.join(root, "sitemap.xml"), rootXml);
  await writeFile(path.join(root, "odisha-sitemap.xml"), '<?xml version="1.0"?><urlset><url><loc>' + oldBase + 'odisha/</loc></url></urlset>');
  await writeFile(path.join(root, "jobs-sitemap.xml"), '<?xml version="1.0"?><urlset><url><loc>' + oldBase + 'jobs/job-1/</loc></url></urlset>');
  await writeFile(path.join(root, "main-pages-sitemap.xml"), '<?xml version="1.0"?><urlset><url><loc>' + oldBase + '</loc></url></urlset>');
  await writeFile(path.join(root, "robots.txt"),
    "User-agent: *\nAllow: /\nSitemap: " + oldBase + "sitemap.xml\nSitemap: " + oldBase + "jobs-sitemap.xml\n");

  const result = await rewriteSitemapUrls(root, oldBase, newBase);
  assert.equal(result.sitemapFiles.length, 4);
  assert.equal(result.rewrittenLocs, 6);
  assert.equal(result.sitemapDeclarations, 2);
  for (const name of result.sitemapFiles) {
    const xml = await readFile(path.join(root, name), "utf8");
    assert.ok(xml.includes(newBase), name + " must use the destination domain");
    assert.ok(!xml.includes(oldBase), name + " must not retain the GitHub Pages URL");
  }
  const robots = await readFile(path.join(root, "robots.txt"), "utf8");
  assert.equal((robots.match(/freejobindia\.online/g) || []).length, 2);
  assert.ok(!robots.includes(oldBase));

  await assert.rejects(rewriteSitemapUrls(root, oldBase, "http://freejobindia.online/"), /valid HTTPS base URL/);
  await assert.rejects(rewriteSitemapUrls(root, oldBase, "https://freejobindia.online/subpath"), /must end with a slash/);
  await assert.rejects(rewriteSitemapUrls(root, oldBase, oldBase), /must be different/);
  console.log("PASS: all sitemap URLs and robots declarations migrate to the custom domain");
  console.log("PASS: HTTP, malformed base URL, and no-op migration inputs are rejected");
} finally {
  await rm(root, { recursive: true, force: true });
}
