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
const BROWSER_UA = "Mozilla/5.0 (Linux; Android 15; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36";

async function request(url, method, userAgent) {
  return fetch(url, {
    method,
    redirect: "follow",
    headers: { "user-agent": userAgent, accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8" },
    signal: AbortSignal.timeout(8000)
  });
}

async function probe(url, userAgent) {
  let response = await request(url, "HEAD", userAgent);
  // Some government/NIC hosts reject HEAD while serving the same page to browsers.
  // Confirm 403/404/410/405/501 responses with a lightweight GET before classifying.
  if (![200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 307, 308].includes(response.status)) {
    try { await response.body?.cancel(); } catch {}
    response = await request(url, "GET", userAgent);
    try { await response.body?.cancel(); } catch {}
  }
  return response;
}

async function check(url) {
  try {
    let response;
    try {
      response = await probe(url, "undici");
    } catch {
      // Retry transient network failures once with a normal mobile browser user-agent.
      response = await probe(url, BROWSER_UA);
    }

    if ([408, 425, 429, 500, 502, 503, 504].includes(response.status)) {
      response = await probe(url, BROWSER_UA);
    }

    if ([404, 410].includes(response.status)) {
      // A single 404/410 is not enough to remove or condemn an official link.
      const retry = await probe(url, BROWSER_UA);
      if ([404, 410].includes(retry.status)) {
        broken.push({ url, status: retry.status, finalUrl: retry.url });
      } else if (retry.status >= 200 && retry.status < 400) {
        reachable++;
      } else {
        unknown.push({ url, status: retry.status, finalUrl: retry.url });
      }
    } else if (response.status >= 200 && response.status < 400) {
      reachable++;
    } else {
      unknown.push({ url, status: response.status, finalUrl: response.url });
    }
  } catch (error) {
    // Network/DNS errors remain manual-review items; never label a link broken from one timeout.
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
await Promise.all(Array.from({ length: 8 }, () => worker()));
console.log("# Official government external-link audit");
console.log("- District pages scanned: " + pageCount);
console.log("- Unique HTTPS .gov.in/.nic.in URLs: " + list.length);
console.log("- Reachable (2xx/3xx): " + reachable);
console.log("- Confirmed missing (repeated 404/410): " + broken.length);
console.log("- Blocked / rate-limited / server or network errors: " + unknown.length);
for (const item of broken) console.log("BROKEN " + item.status + " " + item.url + " -> " + item.finalUrl);
for (const item of unknown) console.log("MANUAL REVIEW " + item.status + " " + item.url);
if (broken.length) process.exitCode = 1;
