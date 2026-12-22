import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const EXCLUDED = new Set([".git", "node_modules", "jobs", "india"]);
const urls = new Set();
const broken = [];
const unknown = [];
let pageCount = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (EXCLUDED.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.toLowerCase() === "index.html") {
      const rel = path.relative(ROOT, full).split(path.sep).join("/");
      if (rel.split("/").length !== 3) continue;
      pageCount++;
      const html = fs.readFileSync(full, "utf8");
      for (const match of html.matchAll(/\bhref\s*=\s*(?:"([^"]+)"|'([^']+)')/gi)) {
        const href = (match[1] || match[2] || "").replace(/&amp;/g, "&").trim();
        try {
          const url = new URL(href, "https://site.invalid");
          if (url.protocol !== "https:" || url.hostname === "site.invalid") continue;
          const host = url.hostname.toLowerCase();
          if (!(host === "gov.in" || host.endsWith(".gov.in") || host === "nic.in" || host.endsWith(".nic.in"))) continue;
          url.hash = "";
          urls.add(url.toString());
        } catch {}
      }
    }
  }
}
walk(ROOT);

const list = [...urls];
let cursor = 0, reachable = 0;
async function check(url) {
  let response;
  try {
    response = await fetch(url, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(10000) });
    if ([405, 501].includes(response.status)) {
      response = await fetch(url, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(10000) });
    }
    if (response.status === 404 || response.status === 410) {
      broken.push({ url, status: response.status, finalUrl: response.url });
    } else if (response.status >= 200 && response.status < 400) {
      reachable++;
    } else {
      unknown.push({ url, status: response.status, finalUrl: response.url });
    }
  } catch (error) {
    unknown.push({ url, status: "network/timeout", error: error.message });
  }
}
async function worker() {
  while (true) {
    const index = cursor++;
    if (index >= list.length) return;
    await check(list[index]);
  }
}
await Promise.all(Array.from({ length: 4 }, () => worker()));
console.log("# Official government external-link audit");
console.log("- District pages scanned: " + pageCount);
console.log("- Unique HTTPS .gov.in/.nic.in URLs: " + list.length);
console.log("- Reachable (2xx/3xx): " + reachable);
console.log("- Confirmed missing (404/410): " + broken.length);
console.log("- Blocked / rate-limited / server or network errors: " + unknown.length);
for (const item of broken) console.log("BROKEN " + item.status + " " + item.url + " -> " + item.finalUrl);
for (const item of unknown) console.log("MANUAL REVIEW " + item.status + " " + item.url);
if (broken.length) process.exitCode = 1;
