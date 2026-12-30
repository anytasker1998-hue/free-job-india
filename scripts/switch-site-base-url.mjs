import fs from "node:fs";
import path from "node:path";

const OLD_BASE = "https://anytasker1998-hue.github.io/free-job-india/";
const OLD_BASE_NO_SLASH = OLD_BASE.slice(0, -1);
const OLD_ORIGIN = new URL(OLD_BASE).origin;
const requested = process.env.SITE_BASE_URL;
if (!requested) throw new Error("Set SITE_BASE_URL, for example https://freejobindia.com/.");

const parsed = new URL(requested);
if (parsed.protocol !== "https:") throw new Error("SITE_BASE_URL must use HTTPS.");
if (parsed.pathname !== "/" || parsed.search || parsed.hash) {
  throw new Error("SITE_BASE_URL must be a root domain URL ending in /, with no path, query or hash.");
}
const newBase = parsed.origin + "/";
const root = process.cwd();
const protectedFiles = new Set([
  path.join(root, "scripts/switch-site-base-url.mjs"),
  path.join(root, "scripts/test-site-base-url-migration.mjs")
]);
const ignored = new Set([".git", ".github", "node_modules", ".next", "dist", "coverage"]);
const textExtensions = new Set([".html", ".js", ".mjs", ".css", ".xml", ".txt", ".json", ".yml", ".yaml", ".md", ".webmanifest"]);
let scanned = 0, changed = 0, replacements = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) walk(path.join(dir, entry.name));
      continue;
    }
    if (!entry.isFile() || !textExtensions.has(path.extname(entry.name).toLowerCase())) continue;
    const file = path.join(dir, entry.name);
    if (protectedFiles.has(file)) continue;
    let content = fs.readFileSync(file, "utf8");
    scanned++;
    const before = content;
    const baseMatches = content.split(OLD_BASE).length - 1;
    const bareMatches = content.split(OLD_BASE_NO_SLASH).length - 1;
    const originMatches = content.split(OLD_ORIGIN).length - 1;
    const rootRelativeMatches = (content.match(/"\/free-job-india\//g) || []).length + (content.match(/'\/free-job-india\//g) || []).length;
    content = content.split(OLD_BASE).join(newBase);
    content = content.split(OLD_BASE_NO_SLASH).join(newBase.slice(0, -1));
    // Worker CORS uses an origin-only allowlist, without the GitHub Pages project path.
    content = content.split(OLD_ORIGIN).join(parsed.origin);
    content = content.replace(/"\/free-job-india\//g, '"/').replace(/'\/free-job-india\//g, "'/");
    content = content.replace('const BASE_PATH = "/free-job-india/";', 'const BASE_PATH = "/";');
    replacements += baseMatches + bareMatches + originMatches + rootRelativeMatches;
    if (content !== before) {
      fs.writeFileSync(file, content);
      changed++;
    }
  }
}
walk(root);

let remaining = 0;
function verify(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) verify(path.join(dir, entry.name));
      continue;
    }
    if (!entry.isFile() || !textExtensions.has(path.extname(entry.name).toLowerCase())) continue;
    const file = path.join(dir, entry.name);
    if (protectedFiles.has(file)) continue;
    const content = fs.readFileSync(file, "utf8");
    if (content.includes(OLD_BASE) || content.includes(OLD_BASE_NO_SLASH) || content.includes(OLD_ORIGIN) || /"\/free-job-india\//.test(content) || /'\/free-job-india\//.test(content) || content.includes('const BASE_PATH = "/free-job-india/";')) remaining++;
  }
}
verify(root);
console.log("Site base URL migration summary:");
console.log("- New base URL: " + newBase);
console.log("- Text files scanned: " + scanned);
console.log("- Files changed: " + changed);
console.log("- Base/path references replaced: " + replacements);
console.log("- Old base references remaining: " + remaining);
if (remaining) {
  console.error("Migration incomplete: inspect files with remaining legacy URL references.");
  process.exitCode = 1;
}
