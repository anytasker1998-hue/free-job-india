import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

function normalizeBase(value, label) {
  const parsed = new URL(value);
  if (parsed.protocol !== "https:" || parsed.username || parsed.password || parsed.search || parsed.hash) {
    throw new Error(label + " must be a valid HTTPS base URL without credentials, query, or hash.");
  }
  if (parsed.pathname !== "/" && !parsed.pathname.endsWith("/")) {
    throw new Error(label + " must end with a slash.");
  }
  return parsed.href;
}

export async function rewriteSitemapUrls(root, fromValue, toValue) {
  const fromBase = normalizeBase(fromValue, "SOURCE_SITE_BASE_URL");
  const toBase = normalizeBase(toValue, "SITE_BASE_URL");
  if (fromBase === toBase) throw new Error("Source and destination site URLs must be different.");

  const names = (await readdir(root, { withFileTypes: true }))
    .filter(entry => entry.isFile() && (entry.name === "sitemap.xml" || /^[a-z0-9-]+-sitemap\\.xml$/.test(entry.name)))
    .map(entry => entry.name)
    .sort();
  if (!names.includes("sitemap.xml")) throw new Error("Root sitemap.xml is missing.");
  if (!names.includes("jobs-sitemap.xml")) throw new Error("jobs-sitemap.xml is missing.");
  if (!names.includes("main-pages-sitemap.xml")) throw new Error("main-pages-sitemap.xml is missing.");

  let rewrittenLocs = 0;
  for (const name of names) {
    const file = path.join(root, name);
    const original = await readFile(file, "utf8");
    if (!original.includes("<loc>") || !original.includes("</loc>")) {
      throw new Error(name + " does not contain sitemap loc elements.");
    }
    const updated = original.replaceAll(fromBase, toBase);
    if (updated.includes(fromBase)) throw new Error("Old site URL remains in " + name + ".");
    const locs = [...updated.matchAll(/<loc>([^<]+)<\\/loc>/g)].map(match => match[1].trim());
    if (!locs.length) throw new Error(name + " contains no loc URLs.");
    for (const loc of locs) {
      if (!loc.startsWith(toBase)) throw new Error(name + " contains a URL outside the destination site: " + loc);
      rewrittenLocs++;
    }
    await writeFile(file, updated, "utf8");
  }

  const robotsPath = path.join(root, "robots.txt");
  const robots = await readFile(robotsPath, "utf8");
  const sitemapLines = robots.split(/\\r?\\n/).filter(line => /^\\s*Sitemap:/i.test(line));
  if (!sitemapLines.length) throw new Error("robots.txt has no Sitemap declarations.");
  const updatedRobots = robots.replace(/^([ \\t]*Sitemap:[ \\t]*)\\S+/gim, (line, prefix, url) => {
    if (!url.startsWith(fromBase)) throw new Error("robots.txt contains an unexpected sitemap URL: " + url);
    return prefix + toBase + url.slice(fromBase.length);
  });
  if (updatedRobots.includes(fromBase)) throw new Error("Old site URL remains in robots.txt.");
  const rewrittenLines = updatedRobots.split(/\\r?\\n/).filter(line => /^\\s*Sitemap:/i.test(line));
  if (rewrittenLines.length !== sitemapLines.length) throw new Error("Sitemap declaration count changed unexpectedly.");
  await writeFile(robotsPath, updatedRobots, "utf8");
  return { fromBase, toBase, sitemapFiles: names, rewrittenLocs, sitemapDeclarations: rewrittenLines.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const [root, fromBase, toBase] = process.argv.slice(2);
  if (!root || !fromBase || !toBase) {
    throw new Error("Usage: node scripts/rewrite-sitemap-site-url.mjs <publish-root> <source-base-url> <destination-base-url>");
  }
  const result = await rewriteSitemapUrls(root, fromBase, toBase);
  console.log("PASS: rewrote " + result.rewrittenLocs + " sitemap URLs across " +
    result.sitemapFiles.length + " sitemap files and " + result.sitemapDeclarations +
    " robots.txt declarations for " + result.toBase);
}
