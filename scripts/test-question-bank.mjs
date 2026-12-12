import { readFile } from "node:fs/promises";
import vm from "node:vm";

const source = await readFile(new URL("../assets/js/question-banks.js", import.meta.url), "utf8");
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { timeout: 2000 });
const banks = sandbox.window.__FJI_QUESTION_BANK_DATA;

if (!banks || typeof banks !== "object") {
  throw new Error("Question-bank export was not created.");
}

const names = [
  "questions",
  "sharedPracticeQuestions",
  "opscPrelimsQuestions",
  "osscCglQuestions",
  "odishaPoliceQuestions",
  "ctQuestions",
  "sscCglQuestions",
  "sscChslQuestions",
  "sscMtsQuestions",
  "sscGdQuestions",
  "railNtpcQuestions",
  "railGroupDQuestions",
  "railAlpQuestions",
  "railTechnicianQuestions",
  "ibpsPoQuestions",
  "ibpsClerkQuestions",
  "sbiPoQuestions",
  "sbiClerkQuestions"
];

const errors = [];
const report = [];
const globalSeen = new Map();
for (const name of names) {
  const list = banks[name];
  if (!Array.isArray(list)) {
    errors.push(`${name}: bank is missing or is not an array`);
    continue;
  }

  const seen = new Set();
  let duplicates = 0;
  for (let index = 0; index < list.length; index++) {
    const item = list[index];
    const label = `${name}[${index}]`;
    if (!item || typeof item !== "object") {
      errors.push(`${label}: question must be an object`);
      continue;
    }
    if (typeof item.q !== "string" || !item.q.trim()) {
      errors.push(`${label}: missing question text`);
    }
    if (!Array.isArray(item.o) || item.o.length !== 4 || item.o.some(x => typeof x !== "string" || !x.trim())) {
      errors.push(`${label}: expected exactly four non-empty options`);
    }
    if (!Number.isInteger(item.a) || !Array.isArray(item.o) || item.a < 0 || item.a >= item.o.length) {
      errors.push(`${label}: answer index is invalid`);
    }
    if (typeof item.e !== "string" || !item.e.trim()) {
      errors.push(`${label}: missing explanation`);
    }

    const key = [
      String(item.q || "").trim().toLowerCase().replace(/\s+/g, " "),
      ...(Array.isArray(item.o) ? item.o.map(x => String(x).trim().toLowerCase()).sort() : [])
    ].join("|");
    if (seen.has(key)) duplicates++;
    seen.add(key);
    if (globalSeen.has(key)) {
      errors.push(`${label}: exact duplicate also exists at ${globalSeen.get(key)}`);
    } else {
      globalSeen.set(key, label);
    }
  }

  report.push({ bank: name, questions: list.length, exactDuplicates: duplicates });
  if (duplicates) errors.push(`${name}: ${duplicates} exact duplicate question(s)`);
}

console.log("Question-bank audit:");
for (const row of report) {
  console.log(`- ${row.bank}: ${row.questions} questions; ${row.exactDuplicates} exact duplicates`);
}
console.log(`Total question records: ${report.reduce((sum, row) => sum + row.questions, 0)}`);

if (errors.length) {
  console.error("\nAudit failures:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("PASS: all banks have valid question structure, four options, valid answers, explanations and no exact duplicates.");
}
