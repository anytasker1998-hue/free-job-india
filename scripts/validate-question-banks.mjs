import fs from "node:fs";

const source = fs.readFileSync("index.html", "utf8");
const banks = [
  "sscCglQuestions", "sscChslQuestions", "sscMtsQuestions", "sscGdQuestions",
  "railNtpcQuestions", "railGroupDQuestions", "railAlpQuestions", "railTechnicianQuestions",
  "ibpsPoQuestions", "ibpsClerkQuestions", "sbiPoQuestions", "sbiClerkQuestions",
  "opscPrelimsQuestions", "osscCglQuestions", "odishaPoliceQuestions", "ctQuestions"
];

function extractArray(name) {
  const re = new RegExp("(?:const|let|var)\\s+" + name + "\\s*=\\s*\\[");
  const match = re.exec(source);
  if (!match) throw new Error("Missing question bank: " + name);
  const open = source.indexOf("[", match.index);
  let depth = 0, quote = null, escaped = false;
  for (let i = open; i < source.length; i++) {
    const c = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (c === "\\\\") escaped = true;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === "'" || c === '"' || c === "`") { quote = c; continue; }
    if (c === "[") depth++;
    if (c === "]" && --depth === 0) return source.slice(open + 1, i);
  }
  throw new Error("Unclosed question bank: " + name);
}

function splitTopLevel(text) {
  const parts = [];
  let start = 0, depth = 0, quote = null, escaped = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (c === "\\\\") escaped = true;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === "'" || c === '"' || c === "`") { quote = c; continue; }
    if (c === "[" || c === "{" || c === "(") depth++;
    else if (c === "]" || c === "}" || c === ")") depth--;
    else if (c === "," && depth === 0) { parts.push(text.slice(start, i).trim()); start = i + 1; }
  }
  if (text.slice(start).trim()) parts.push(text.slice(start).trim());
  return parts;
}

let failed = false;
for (const name of banks) {
  const body = extractArray(name);
  const objects = body.match(/\{\\s*q\\s*:/g) || [];
  const prompts = [...body.matchAll(/\\bq\\s*:\\s*(["'`])([\\s\\S]*?)\\1\\s*,\\s*o\\s*:\\s*\\[([\\s\\S]*?)\\]\\s*,\\s*a\\s*:\\s*(\\d+)/g)];
  const errors = [];
  if (objects.length !== prompts.length) errors.push("could not fully parse every question object");
  const seen = new Set();
  for (const m of prompts) {
    const prompt = m[2].trim();
    const options = splitTopLevel(m[3]);
    const answer = Number(m[4]);
    if (!prompt.includes("|")) errors.push("question missing English/Hindi separator");
    if (options.length !== 4) errors.push("question does not have exactly 4 options");
    if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) errors.push("answer index outside option range");
    const normalized = prompt.toLowerCase();
    if (seen.has(normalized)) errors.push("duplicate prompt: " + prompt.slice(0, 65));
    seen.add(normalized);
  }
  const count = prompts.length;
  console.log((errors.length ? "FAIL " : "PASS ") + name + ": " + count + " questions" + (errors.length ? " — " + errors.slice(0, 5).join("; ") : ""));
  if (errors.length || count === 0) failed = true;
}
if (failed) process.exit(1);
console.log("All declared bilingual question banks passed structural checks.");
