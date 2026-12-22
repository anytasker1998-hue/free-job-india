import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const ignored = new Set([".git", "node_modules", "jobs", "india"]);
const titleCase = value => value.split("-").map(part => part ? part[0].toUpperCase() + part.slice(1) : part).join(" ");
let scanned = 0, updated = 0, skipped = 0;

function walk(dir, depth = 0) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) walk(path.join(dir, entry.name), depth + 1);
      continue;
    }
    if (!entry.isFile() || entry.name.toLowerCase() !== "index.html") continue;
    const relative = path.relative(root, path.join(dir, entry.name)).split(path.sep).join("/");
    const parts = relative.split("/");
    if (parts.length !== 3) continue;
    scanned++;
    const file = path.join(dir, entry.name);
    let html = fs.readFileSync(file, "utf8");
    const match = /<div\b(?=[^>]*\bid=["']districtApprovedJobs["'])[^>]*>/i.exec(html);
    if (!match) { skipped++; continue; }
    const sectionStart = html.lastIndexOf("<section", match.index);
    const previousSectionEnd = html.lastIndexOf("</section>", match.index);
    const start = Math.max(sectionStart, previousSectionEnd + "</section>".length);
    const preceding = html.slice(start < 0 ? 0 : start, match.index);
    if (/<h[23]\b[^>]*>[^<]*(?:latest|approved|job|recruitment)/i.test(preceding)) { skipped++; continue; }
    const district = titleCase(parts[1]);
    const heading = "<h2>Latest Approved Jobs in " + district + "</h2>";
    html = html.slice(0, match.index) + heading + html.slice(match.index);
    fs.writeFileSync(file, html);
    updated++;
    console.log("Added approved-jobs heading: " + relative);
  }
}
walk(root);
console.log("District approved-jobs headings: " + updated + " added; " + skipped + " already present or no job container; " + scanned + " pages scanned.");
