import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../assets/js/question-banks.js", import.meta.url), "utf8");
const marker = "const data = ";
const start = source.indexOf(marker);
const endMarker = ";\n  window.__FJI_QUESTION_BANK_DATA";
const end = source.indexOf(endMarker, start);
if (start < 0 || end < 0) throw new Error("Could not locate the embedded question-bank data.");
const data = JSON.parse(source.slice(start + marker.length, end));
const banks = Object.entries(data);
if (banks.length !== 18) throw new Error(\`Expected 18 question banks; found \${banks.length}.\`);

let total = 0;
for (const [name, questions] of banks) {
  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error(\`\${name}: bank is missing or empty.\`);
  }
  const seen = new Set();
  for (let index = 0; index < questions.length; index += 1) {
    const item = questions[index];
    const label = \`\${name}[\${index}]\`;
    if (!item || typeof item.q !== "string" || !item.q.trim()) {
      throw new Error(\`\${label}: question text is missing.\`);
    }
    if (!Array.isArray(item.o) || item.o.length !== 4 || item.o.some(option => typeof option !== "string" || !option.trim())) {
      throw new Error(\`\${label}: expected four non-empty answer options.\`);
    }
    if (!Number.isInteger(item.a) || item.a < 0 || item.a >= item.o.length) {
      throw new Error(\`\${label}: answer index is outside the option range.\`);
    }
    if (typeof item.e !== "string" || !item.e.trim()) {
      throw new Error(\`\${label}: explanation is missing.\`);
    }
    const normalize = value => String(value).toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    const signature = JSON.stringify([normalize(item.q), item.o.map(normalize), item.a]);
    if (seen.has(signature)) {
      throw new Error(\`\${label}: duplicate question/options/answer found within \${name} after punctuation and spacing normalization.\`);
    }
    seen.add(signature);
    total += 1;
  }
}
console.log(\`PASS: \${banks.length} banks and \${total} questions have valid structure, four options, an in-range answer, an explanation, and no normalized exact within-bank duplicates.\`);
console.log("Note: this is a structural audit only; it does not verify factual correctness or official-source accuracy.");
