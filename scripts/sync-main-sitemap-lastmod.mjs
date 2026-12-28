import { readFile, writeFile } from "node:fs/promises";

const SITE = "https://anytasker1998-hue.github.io/free-job-india/";
const indexPath = "sitemap.xml";
const childPath = "main-pages-sitemap.xml";
const index = await readFile(indexPath, "utf8");
const child = await readFile(childPath, "utf8");

const childLastmods = [...child.matchAll(/<url>\s*[\s\S]*?<lastmod>([^<]+)<\/lastmod>[\s\S]*?<\/url>/g)]
  .map(match => match[1].trim())
  .filter(value => !Number.isNaN(Date.parse(value)));
if (!childLastmods.length) {
  throw new Error("main-pages-sitemap.xml has no valid URL lastmod values; refusing to alter sitemap.xml.");
}
const newestChildLastmod = childLastmods.reduce((latest, value) =>
  Date.parse(value) > Date.parse(latest) ? value : latest
);

const entries = [...index.matchAll(/<sitemap>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/sitemap>/g)];
const matches = entries.filter(match => match[1].trim() === SITE + "main-pages-sitemap.xml");
if (matches.length !== 1) {
  throw new Error("sitemap.xml must contain exactly one main-pages-sitemap.xml entry.");
}
const match = matches[0];
const existing = match[2].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() || "";
if (existing && !Number.isNaN(Date.parse(existing)) && Date.parse(existing) >= Date.parse(newestChildLastmod)) {
  console.log("Main-pages sitemap index lastmod is already current: " + existing);
} else {
  const metadata = match[2].replace(/\s*<lastmod>[^<]*<\/lastmod>/, "");
  const updatedEntry = match[0].replace(match[2], metadata + "<lastmod>" + newestChildLastmod + "</lastmod>");
  await writeFile(indexPath, index.replace(match[0], updatedEntry));
  console.log("Updated main-pages sitemap index lastmod to " + newestChildLastmod);
}
