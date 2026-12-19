import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const main = await readFile("assets/js/main.js", "utf8");
const html = await readFile("index.html", "utf8");
const fallbackStart = html.indexOf("function fjiAdvancedExamFallback");
assert.notEqual(fallbackStart, -1, "fallback mock engine must remain present");
const fallback = html.slice(fallbackStart);
const checks = [
  ["main mock engine persists a versioned draft", /const draftKey='fji_exam_draft_v1_'/],
  ["draft restoration validates exam, paper, answers, review flags and deadline", /candidate\.version===1[\s\S]*?candidate\.usageKey===usageKey[\s\S]*?candidate\.paper\.length[\s\S]*?candidate\.answers\.length===candidate\.paper\.length[\s\S]*?candidate\.marked\.length===candidate\.paper\.length[\s\S]*?candidate\.deadline>Date\.now\(\)/],
  ["unfinished tests ask before resuming saved answers", /An unfinished test was found[\s\S]*?restored=candidate/],
  ["answers and review marks are saved as the user moves", /function saveExamDraft\(\)[\s\S]*?paper,answers,marked,idx,deadline/],
  ["the exam timer is tied to a fixed deadline and auto-submits at zero", /deadline-Date\.now\(\)[\s\S]*?if\(left===0\)finish\(true\)/],
  ["CT full mock keeps the 90-minute duration for 90+ questions", /cat==='ctCategory'&&paper\.length>=90\?90/],
  ["CT full mock question selection uses balanced subject quotas", /cat==='ctCategory'&&section==='all'\?selectBalancedCtQuestions/],
  ["negative marking is deducted from the final score", /penalty=wrong\*negativeMark[\s\S]*?score=right\*marksPerQuestion-penalty/],
  ["question history is saved only after finishing the attempt", /paper\.forEach\(q=>seen\.add\(qKey\(q\)\)\)[\s\S]*?localStorage\.setItem\('fji_seen_exam_'/],
  ["completed attempts clear the saved draft", /function finish\(auto\)[\s\S]*?localStorage\.removeItem\(draftKey\)/]
];
for (const [label, pattern] of checks) {
  assert.match(main, pattern, label);
  console.log("PASS: " + label);
}
const fallbackChecks = [
  ["fallback mock timer calculates negative marking", "penalty=type==='daily'?0:wrong*(pattern.negative||0)"],
  ["fallback mock timer auto-submits at zero", "if(left===0)finish();"],
  ["fallback mock test records history only after a completed attempt", "function finish(){clearInterval(timer);paper.forEach(q=>seen.add(qKey(q)));"]
];
for (const [label, fragment] of fallbackChecks) {
  assert.ok(fallback.includes(fragment), label);
  console.log("PASS: " + label);
}
console.log("Mock-test regression checks passed: " + (checks.length + fallbackChecks.length));
