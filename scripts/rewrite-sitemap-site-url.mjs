import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
const DEFAULT_SITE = "https://anytasker1998-hue.github.io/free-job-india/";
export async function rewriteSiteUrls(root, configuredUrl) {
  const parsed = new URL(configuredUrl || DEFAULT_SITE);
  if (parsed.protocol !== "https:" || parsed.username || parsed.password || parsed.search || parsed.hash) throw new Error("FJI_SITE_URL must be a valid HTTPS URL without embedded credentials.");
  const site = parsed.href.endsWith("/") ? parsed.href : parsed.href + "/";
  const names = await readdir(root);
  const sitemapFiles = names.filter(name => name === "sitemap.xml" || /^[a-z0-9-]+-sitemap\.xml$/.test(name));
  if (!sitemapFiles.includes("sitemap.xml")) throw new Error("Root sitemap.xml is missing from the publish artifact.");
  for (const name of sitemapFiles) {
    const file = path.join(root, name);
    const updated = (await readFile(file, "utf8")).replaceAll(DEFAULT_SITE, site);
    if (updated.includes(DEFAULT_SITE)) throw new Error(`Old site URL remains in ${name}.`);
    await writeFile(file, updated, "utf8");
  }
  const robotsPath = path.join(root, "robots.txt");
  const robots = await readFile(robotsPath, "utf8");
  const updatedRobots = robots.replace(/^Sitemap:\s*https:\/\/anytasker1998-hue\.github\.io\/free-job-india\/sitemap\.xml\s*$/m, `Sitemap: ${site}sitemap.xml`);
  if (updatedRobots === robots && !robots.includes(`Sitemap: ${site}sitemap.xml`)) throw new Error("robots.txt does not contain the expected sitemap declaration.");
  await writeFile(robotsPath, updatedRobots, "utf8");
  return { site, sitemapFiles };
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const root = process.argv[2];
  if (!root) throw new Error("Usage: node scripts/rewrite-sitemap-site-url.mjs <publish-directory>");
  const result = await rewriteSiteUrls(root, process.env.FJI_SITE_URL || DEFAULT_SITE);
  console.log(`Rewrote ${result.sitemapFiles.length} sitemap files and robots.txt for ${result.site}`);
}