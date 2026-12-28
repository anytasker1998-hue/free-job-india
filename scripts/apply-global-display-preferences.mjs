import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const siteBase = (process.env.SITE_BASE_URL || "https://anytasker1998-hue.github.io/free-job-india/").replace(/\/$/, "") + "/";
const ignored = new Set([".git", "node_modules", ".github"]);
let scanned = 0, updated = 0, skipped = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(full); continue; }
    if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".html")) continue;
    scanned++;
    let html = fs.readFileSync(full, "utf8");
    if (/site-preferences\.js/i.test(html)) { skipped++; continue; }
    if (!/<\/head>/i.test(html)) { skipped++; continue; }
    const relative = path.relative(path.dirname(full), path.join(root, "assets", "js", "site-preferences.js")).split(path.sep).join("/");
    const src = relative.startsWith(".") ? relative : "./" + relative;
    const tag = '<script src="' + src + '" defer></script>\n';
    html = html.replace(/<\/head>/i, tag + "</head>");
    fs.writeFileSync(full, html);
    updated++;
  }
}
walk(root);
console.log("Global display preferences: " + updated + " pages enabled; " + skipped + " already enabled or skipped; " + scanned + " HTML pages scanned.");
if (!fs.existsSync(path.join(root, "assets", "css", "site-preferences.css"))) throw new Error("Shared heading stylesheet is missing.");
