import { readFile } from "node:fs/promises";

const [bankSource, appSource] = await Promise.all([
  readFile(new URL("../assets/js/question-banks.js", import.meta.url), "utf8"),
  readFile(new URL("../assets/js/main.js", import.meta.url), "utf8")
]);
const marker = "const data = ";
const start = bankSource.indexOf(marker);
const end = bankSource.indexOf(";\n  window.__FJI_QUESTION_BANK_DATA", start);
if (start < 0 || end < 0) throw new Error("Could not locate the embedded question-bank data.");
const data = JSON.parse(bankSource.slice(start + marker.length, end));
const ct = data.ctQuestions;
if (!Array.isArray(ct)) throw new Error("CT question bank is missing.");

const pattern = appSource.match(/ctCategory:\{questions:(\d+),minutes:(\d+),marksPerQuestion:(\d+),negative:([0-9.]+)/);
if (!pattern || Number(pattern[1]) !== 90 || Number(pattern[2]) !== 90 ||
    Number(pattern[3]) !== 1 || Number(pattern[4]) !== 0.25) {
  throw new Error("CT mock pattern must remain 90 questions, 90 minutes, +1 correct and -0.25 incorrect.");
}

const classifiers = [
  ["odia", /[\u0B00-\u0B7F]|odia word|odia language/],
  ["english", /synonym|antonym|vocabulary|rapid|grammar|reported speech|past tense|plural|punctuat|phoneme|sound unit|conjunction|preposition|subject and a verb|part of speech|adjective|passive voice|correctly spelt|fill in the blank|closest in meaning|word is called|english language|article|comparative form|grammatically correct/],
  ["math", /percent|\d+%|hcf|lcm|ratio|average|simple interest|perimeter|area of|\d+\/\d+|cost of|speed|arithmetic mean|fraction|exponent|equation|angle measuring|square root|notebooks cost|how long is the class|\d+ cm|₹|multiplied|multiply|solve:|calculate|product of|sum of/],
  ["pedagogy", /child|teacher|classroom|piaget|vygotsky|erikson|learning|assessment|inclusive|pedagog|curriculum|bloom|motivation|dyslexia|learner|education|rte act|constructiv|development|facilitator|teaching|student|multiple intelligences|metacognition|moral development|psychosocial|zone of proximal|child.centred|lesson objective/],
  ["evs", /plant|photosynthesis|gas|heart|blood|vitamin|kidney|gravity|renewable|solar|water from soil|environment|science|force|energy|animal|bird|river|lake|dam|national park|temple|planet|earth|hemisphere|boiling point|cell|water vapour|mineral|steel city|district|state animal|state bird|flower|highest peak|tropic of cancer|structural and functional unit of life|sense organ/],
  ["social", /odisha|kalinga|constitution|independence|province|india|war|assembly|utkal|paika|bali jatra|konark|similipal|chilika|hirakud|lingaraj|tara tarini|president|governor|movement|freedom|capital of|first war|legislative|adikabi|chha mana|udayagiri|khandagiri/]
];
const counts = { odia: 0, english: 0, math: 0, pedagogy: 0, evs: 0, social: 0, reasoning: 0 };
for (const item of ct) {
  const question = String(item.q || "").toLowerCase();
  const section = classifiers.find(([, regex]) => regex.test(question))?.[0] || "reasoning";
  counts[section] += 1;
}
const minimums = { odia: 15, english: 10, math: 15, pedagogy: 10, evs: 15, social: 20, reasoning: 5 };
for (const [section, minimum] of Object.entries(minimums)) {
  if (counts[section] < minimum) {
    throw new Error("CT subject pool " + section + " has " + counts[section] +
      " questions; at least " + minimum + " are required by the configured 90-question balance.");
  }
}
console.log("PASS: " + ct.length + " CT questions; 90-minute mock pattern and all subject minimums met.");
console.log("Classified subject pool counts:", counts);
console.log("Note: automated keyword classification is a guardrail, not a human syllabus or factual review.");
