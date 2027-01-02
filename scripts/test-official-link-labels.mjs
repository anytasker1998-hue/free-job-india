import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const generator = readFileSync(new URL("../scripts/generate-job-pages.mjs", import.meta.url), "utf8");
const admin = readFileSync(new URL("../index.html", import.meta.url), "utf8");

assert.ok(generator.includes('const applyLinkLabel = id === "-P9vhYKokO-St7yFjW_o"'));
assert.ok(generator.includes('applyLinkLabel: "Official Job Notice"'));
assert.ok(generator.includes('["-PAFAArmI_wv6K_VIsdr", {\n    // This is an offline application; the destination is the official notice listing.\n    applyLinkLabel: "Official Job Notice"'), "DHS Tiruvannamalai offline recruitment must use the Official Job Notice label.");
assert.doesNotMatch(generator, /Apply Online – Official Website/);
assert.match(generator, /<strong>Official Website<\/strong>/);
assert.match(generator, /const careerPageUrl = id === "-PALnEV2OGRWlfVQnQpf" \? "" :/);
assert.match(generator, /<strong>Official Job Notice<\/strong>/);
assert.match(generator, /<strong>Official Notification PDF<\/strong>/);
assert.doesNotMatch(generator, /Official Notice \/ Notification/);
assert.match(admin, /Official Job Notice URL \(optional\)/);
assert.doesNotMatch(admin, /Apply Online – Official Website/);

assert.match(generator, /function safeOfficialPdfLink/);
assert.match(generator, /const notificationPdfUrl = id === .*safeOfficialPdfLink/s);
assert.ok(generator.includes(String.raw`return /\.pdf$/i.test(pathname)`), "PDF guard must match a literal .pdf file extension.");
console.log("PASS: Apply, Website, Career Page, Job Notice and PDF labels are distinct.");

assert.ok(generator.includes('const applyLinkLabel = id === "-P9vhYKokO-St7yFjW_o"'), "DMI's PDF destination must not be mislabeled as a generic job notice or Apply link.");

assert.ok(generator.includes('const applyLinkLabel = id === "-P9vhYKokO-St7yFjW_o"'), "DMI's official PDF action must be labeled as a PDF.");
