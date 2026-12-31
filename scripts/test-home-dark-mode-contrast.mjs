import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile("index.html", "utf8");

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

const pairs = [
  ["team intro", "#b0bac8", "#101318"],
  ["team role", "#edf0f4", "#1b2028"],
  ["form label", "#edf0f4", "#1b2028"],
  ["post aside heading", "#f3f5f7", "#1b2028"]
];

for (const [name, foreground, background] of pairs) {
  assert.ok(contrastRatio(foreground, background) >= 4.5, name + " contrast is below WCAG AA 4.5:1");
}

const selectors = [
  ".theme-dark .team-intro{color:#b0bac8}",
  ".theme-dark .team-role{color:#edf0f4!important}",
  ".theme-dark .form-grid label{color:#edf0f4}",
  ".theme-dark .post-aside h3{color:#f3f5f7}"
];
for (const selector of selectors) assert.ok(html.includes(selector), "Missing dark-mode contrast rule: " + selector);

console.log("PASS: four homepage dark-mode text pairs meet WCAG AA 4.5:1.");
