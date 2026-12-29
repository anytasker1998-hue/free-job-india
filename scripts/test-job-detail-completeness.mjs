import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const html = read("index.html");
const worker = read("cloudflare/worker.js");
const generator = read("scripts/generate-job-pages.mjs");

const fields = [
  "advertisementNo", "totalPosts", "postWiseVacancies", "qualificationDetails",
  "ageLimit", "ageCutoffDate", "notificationDate", "applicationStartDate", "feePaymentLastDate",
  "applicationMode", "examDate", "admitCardDate", "interviewSkillTestDate", "reservationDomicileRules", "postingTransferDetails",
  "applicationFee", "employmentTypeDetail", "jobDuration", "experienceRequired",
  "selectionProcess", "examPattern", "documentsRequired", "howToApply",
  "otherImportantInfo"
];
for (const id of fields) {
  assert.ok(html.includes('id="' + id + '"'), "Job post form is missing A-to-Z field: " + id);
}
assert.ok(html.includes("const structuredSections=["), "Job post submit handler must compose structured facts into the complete description.");
assert.ok(html.includes("details:composedDetails,"), "The composed full description must be sent to the Worker.");
assert.ok(html.includes("composedDetails.length>15000"), "The browser must enforce the server's maximum combined description length.");
assert.ok(html.includes("maxlength=\"9000\"") && html.includes('id="detailsHi" rows="10" maxlength="5000"'),
  "English and Hindi descriptions must stay within the request-size budget.");
assert.ok(worker.includes("const details = clean(payload.details, 15000);"),
  "The Worker must preserve the expanded A-to-Z description length.");
const headings = [
  "ADVERTISEMENT / NOTIFICATION NUMBER", "TOTAL POSTS / VACANCIES",
  "POST-WISE / CATEGORY-WISE VACANCY BREAKDOWN", "DETAILED EDUCATIONAL QUALIFICATION",
  "AGE LIMIT & RELAXATION", "NOTIFICATION RELEASE DATE", "APPLICATION START DATE", "FEE PAYMENT LAST DATE",
  "APPLICATION MODE", "EXAM / CBT DATE OR SCHEDULE", "ADMIT CARD RELEASE DATE",
  "INTERVIEW / SKILL TEST / DOCUMENT VERIFICATION DATE", "RESERVATION / DOMICILE / CATEGORY RULES",
  "POSTING / TRANSFER / WORK LOCATION DETAILS",
  "APPLICATION FEE & PAYMENT RULES", "EMPLOYMENT TYPE / JOB NATURE",
  "CONTRACT PERIOD / TRAINING DURATION", "EXPERIENCE / OTHER ELIGIBILITY CONDITIONS",
  "SELECTION PROCESS / MERIT CRITERIA", "EXAM PATTERN / SYLLABUS / SKILL TEST",
  "DOCUMENTS REQUIRED", "HOW TO APPLY / APPLICATION INSTRUCTIONS",
  "OTHER IMPORTANT INFORMATION / OFFICIAL NOTES"
];
for (const heading of headings) {
  assert.ok(generator.includes('"' + heading + '"'), "Generated job detail renderer is missing heading: " + heading);
}
assert.ok(generator.includes("description: paragraphs"), "JobPosting description must use the same full, visible details as the job page.");
assert.ok(generator.includes("return '<h3 class=\"detail-heading\">'"), "Recognized A-to-Z sections must render as separate headings.");
console.log("PASS: Job Post form, Worker limits and generated job pages support complete A-to-Z recruitment details.");
