import assert from "node:assert/strict";
import { normalizeSiteUrl, sitemapUrlsForSite } from "./submit-google-sitemaps.mjs";

assert.equal(normalizeSiteUrl("https://freejobindia.online"), "https://freejobindia.online/");
assert.equal(normalizeSiteUrl("https://example.org/jobs-site?old=1#top"), "https://example.org/jobs-site/");

assert.deepEqual(
  sitemapUrlsForSite("https://anytasker1998-hue.github.io/free-job-india/"),
  [
    "https://anytasker1998-hue.github.io/free-job-india/sitemap.xml",
    "https://anytasker1998-hue.github.io/free-job-india/main-pages-sitemap.xml",
    "https://anytasker1998-hue.github.io/free-job-india/jobs-sitemap.xml"
  ]
);

assert.deepEqual(
  sitemapUrlsForSite("https://freejobindia.online"),
  [
    "https://freejobindia.online/sitemap.xml",
    "https://freejobindia.online/main-pages-sitemap.xml",
    "https://freejobindia.online/jobs-sitemap.xml"
  ]
);

assert.deepEqual(
  sitemapUrlsForSite("https://example.org/jobs-site/"),
  [
    "https://example.org/jobs-site/sitemap.xml",
    "https://example.org/jobs-site/main-pages-sitemap.xml",
    "https://example.org/jobs-site/jobs-sitemap.xml"
  ]
);

console.log("Domain-aware sitemap URL tests passed.");
