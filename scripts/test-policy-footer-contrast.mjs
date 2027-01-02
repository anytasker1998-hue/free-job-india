import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

function luminance(hex) {
  const channels = hex.replace("#", "").match(/../g).map(value => parseInt(value, 16) / 255);
  const linear = channels.map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(foreground, background) {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

const cases = [
  { file: "career-guides.html", background: "#102b49" },
  { file: "india/index.html", background: "#17365d" }
];

for (const { file, background } of cases) {
  const html = await readFile(file, "utf8");
  const nav = html.match(/<nav\\b[^>]*class=["'][^"']*\\bfji-policy-footer[^"']*["'][^>]*>[\\s\\S]*?<\\/nav>/i)?.[0];
  assert.ok(nav, file + " is missing its policy footer navigation.");
  const links = [...nav.matchAll(/<a\\b([^>]*)>/gi)];
  assert.ok(links.length > 0, file + " has no policy footer links.");
  for (const [, attrs] of links) {
    const color = attrs.match(/style=["'][^"']*color\\s*:\\s*(#[0-9a-f]{6})/i)?.[1];
    assert.equal(color?.toLowerCase(), "#ffffff", file + " policy footer link must use white text on its dark footer.");
    assert.ok(contrastRatio(color, background) >= 4.5, file + " policy footer contrast is below WCAG AA 4.5:1.");
  }
  assert.ok(!nav.includes("#0752a4"), file + " still has the low-contrast blue policy-link color.");
}

const repairScript = await readFile("scripts/fix-main-page-analytics-and-footer.mjs", "utf8");
assert.ok(repairScript.includes('const darkFooterTargets = new Set(["career-guides.html","india/index.html"]);'));
assert.ok(repairScript.includes('const footerLinkColor = darkFooterTargets.has(relative) ? "#fff" : "#0752a4";'));

console.log("PASS: Career Guides and India directory policy footer links meet WCAG AA contrast.");
