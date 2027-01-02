// Build crawlable static pages from the public Firebase approvedJobs node.
// Sync the latest main branch in the workflow before generation to avoid stale-output push conflicts.
// If Firebase cannot be read, fail before changing the generated output.
const DEFAULT_SITE_BASE_URL = "https://freejobindia.online/";
const configuredSite = new URL(process.env.SITE_BASE_URL || DEFAULT_SITE_BASE_URL);
if (configuredSite.protocol !== "https:" || configuredSite.search || configuredSite.hash) {
  throw new Error("SITE_BASE_URL must be an HTTPS site base URL without query or hash.");
}
const SITE = configuredSite.origin + (configuredSite.pathname.endsWith("/") ? configuredSite.pathname : configuredSite.pathname + "/");
const APPROVED_JOBS_URL = "https://steep-brook-6285free-job-india-spam-protection.anytasker1998.workers.dev/approved-jobs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// GitHub-hosted runners can occasionally lose the TLS connection to the Worker.
// Retry only transient transport/HTTP failures; never replace generated output with partial data.
const RETRYABLE_NETWORK_CODES = new Set(["ECONNRESET", "ETIMEDOUT", "EAI_AGAIN", "ECONNREFUSED", "UND_ERR_CONNECT_TIMEOUT"]);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function fetchApprovedJobsWithRetry(url, options, maxAttempts = 4) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await fetch(url, options);
      if (response.ok) return response;
      if (![408, 429, 500, 502, 503, 504].includes(response.status) || attempt === maxAttempts) {
        throw new Error(`Approved jobs API read failed: HTTP ${response.status}`);
      }
      lastError = new Error(`Temporary approved jobs API response: HTTP ${response.status}`);
    } catch (error) {
      const code = error?.cause?.code || error?.code || "";
      const retryable = RETRYABLE_NETWORK_CODES.has(code) ||
        (error instanceof TypeError && /fetch failed|network|socket/i.test(error.message));
      if (!retryable || attempt === maxAttempts) throw error;
      lastError = error;
    }
    const delayMs = 1000 * (2 ** (attempt - 1));
    console.warn(`Approved jobs API transient failure (attempt ${attempt}/${maxAttempts}); retrying in ${delayMs}ms.`);
    await sleep(delayMs);
  }
  throw lastError || new Error("Approved jobs API read failed after retries.");
}
const response = await fetchApprovedJobsWithRetry(APPROVED_JOBS_URL, { headers: { accept: "application/json" } });
const jobs = await response.json();
if (!jobs || typeof jobs !== "object" || Array.isArray(jobs)) {
  throw new Error("Firebase approvedJobs returned no job object; refusing to replace sitemap.");
}

const esc = (v = "") => String(v).replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));
const clean = v => String(v ?? "").replace(/\s+/g, " ").trim();
const indiaToday = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
}).format(new Date());

function validIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value ?? ""))) return "";
  const [y, m, d] = String(value).split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d
    ? String(value) : "";
}

function getJobLastDate(job) {
  if (job && (job.lastDateStatus === 'awaited' || String(job.lastDate || '').trim().toUpperCase() === 'TBA')) return '';
  const stored = validIsoDate(job.lastDate);
  if (stored) return stored;
  const text = [job.details, job.detailsHi].filter(Boolean).join(" ");
  const label = /(?:last\s*date(?:\s*to\s*apply)?|closing\s*date|application\s+dates?|अंतिम\s+तिथि|आवेदन\s+की\s+अंतिम\s+तिथि|आवेदन\s+की\s+आखिरी\s+तारीख)/ig;
  let lastIndex = -1, match;
  while ((match = label.exec(text)) !== null) lastIndex = match.index;
  if (lastIndex < 0) return "";
  const segment = text.slice(lastIndex, lastIndex + 240);

  const iso = [...segment.matchAll(/\b(20\d{2}-\d{2}-\d{2})\b/g)];
  if (iso.length) return validIsoDate(iso[iso.length - 1][1]);

  const numeric = [...segment.matchAll(/\b(\d{1,2})[\/-](\d{1,2})[\/-](\d{2,4})\b/g)];
  if (numeric.length) {
    const [, day, month, yearRaw] = numeric[numeric.length - 1];
    const year = yearRaw.length === 2 ? "20" + yearRaw : yearRaw;
    return validIsoDate(year + "-" + String(month).padStart(2, "0") + "-" + String(day).padStart(2, "0"));
  }

  const monthNames = "Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?";
  const monthDates = [...segment.matchAll(new RegExp("\\b(\\d{1,2})\\s+(" + monthNames + ")\\.?[,]?\\s+(20\\d{2})\\b", "gi"))];
  if (monthDates.length) {
    const [, day, monthName, year] = monthDates[monthDates.length - 1];
    const month = ["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"].indexOf(monthName.slice(0, 3).toLowerCase()) + 1;
    return validIsoDate(year + "-" + String(month).padStart(2, "0") + "-" + String(day).padStart(2, "0"));
  }
  return "";
}

// These two deadlines were checked against the recruiting authorities' official notices.
// Keep the generated pages and JobPosting validThrough values aligned even if an older
// approved Firebase record still contains the superseded 31 December date.
const OFFICIAL_LAST_DATE_OVERRIDES = new Map([
  ["-P8sFFz1s_VX2neho065", "2026-12-30"], // A&N Police ITI Trade Apprentices
  ["-P8sH4S0WS2zG2QC98B4", "2026-12-30"], // ANIIMS Senior Resident / Demonstrator
  ["-P8sw0gyPk--QUkz8QV6", "2026-12-31"], // Munger PDS Shop Licences: official district notice
  ["-P8yKCu2v-HsnJbhljxu", "2026-12-31"], // CAPF SI LDCE: BSF official advertisement closes 31 Dec 2026
  ["-P9DgBYZTMdhNiwi5Ktt", "2027-01-21"]  // Eastern Railway Apprentices: official application portal closes 21 Jan 2027
]);
// Structured JobPosting facts verified against the recruiting authority's official notice.
// SI-MET lists three work campuses, a one-year contract and a consolidated monthly remuneration.
// The Director's correspondence address is deliberately NOT reused as a work-site address.
// Source: https://simet.in/storage/2026/12/IKERPSU0000548236_1798112030121-1.pdf
const OFFICIAL_JOBPOSTING_OVERRIDES = new Map([
  // BISAG-N applications are submitted offline by post; never mark this as directApply.
  ["-PALnEV2OGRWlfVQnQpf", {
    employmentType: "CONTRACTOR",
    directApply: false
  }],
  ["-P9mRW7nOAgLaZZ27NeA", {
    employmentType: "CONTRACTOR",
    salary: "₹24,590/month",
    addressRegion: "Kerala",
    jobLocations: ["Neyyattinkara", "Muttathara", "Varkala"]
  }],
  // BSF's detailed advertisement No. A.8/Pers-Rectt/DC(Pilot)/Air Wing/BSF/2026
  // specifies Pay Matrix Level-11: INR 67,700–2,08,700 per month.
  ["-P9XqT5KW0bSESXfE7qo", {
    salaryRange: { minValue: 67700, maxValue: 208700, unitText: "MONTH" }
  }],
  // BOBCAPS describes this role as full-time, on-site and off-roll; compensation
  // and a specific street address are not disclosed, so do not invent them.
  ["-P85vs-N1BrDQ6RS6vkd", {
    employmentType: "FULL_TIME"
  }]
]);
// These active job pages received verified official-link/application updates on 28 Dec 2026.
// Bump only their sitemap lastmod values so the new-only Indexing API workflow sends one
// URL_UPDATED notification for each changed page instead of re-notifying all sitemap URLs.
const OFFICIAL_LASTMOD_OVERRIDES = new Map([
  ["-P8sVqp4Cj9Pz9CsSLTv", "2026-12-28"], // RITES Group GM / GM Civil
  ["-P9mRW7nOAgLaZZ27NeA", "2026-12-31T08:28:15Z"], // SI-MET JobPosting schema updated from official notice; timestamp ensures a fresh Indexing API notification
  ["-PAFAArmI_wv6K_VIsdr", "2027-01-02"], // DHS Tiruvannamalai verified official notification PDF added
  ["-PAAZ0fcEK5gqHVQnzDK", "2027-01-02"], // OICL incorrect PDF destination suppressed; official links corrected
  ["-P9kHhVP_dXSPOWunh2O", "2027-01-02"], // RRC Western Railway location snippet and official links corrected
  ["-P9boTM0gmjxd64fKZTN", "2026-12-28"], // CRPF Paramedical Staff
  ["-P9knFaLFLgGDZYCJmNy", "2026-12-28"], // JKSSB Warder
  ["-P9km6Tvc8WpS7vRAV0F", "2026-12-28"], // JKSSB Junior Assistant
  ["-P9kfdAP37-YGB88mbWk", "2026-12-31"], // OSSC CTSRE official link destinations verified
  ["-P9XqT5KW0bSESXfE7qo", "2026-12-31"], // BSF JobPosting salary range verified from the detailed advertisement
  ["-P9DgBYZTMdhNiwi5Ktt", "2027-01-02"], // RRC Eastern Railway Apprentice: links/deadline verified and page refreshed
  ["-P9DDB3-aAHFhB3gdWP1", "2026-12-28"], // IIM Sambalpur Non-Teaching
  ["-P9D2HCnGak3Poc7vdsp", "2026-12-28"], // AFT Chandigarh
  ["-P8t1VcaAiJwcL1lITOx", "2026-12-28"], // BPSC AGEQD: corrected official title, details and links
  ["-P9Cla7CvfyDAx2cxQpg", "2026-12-28"], // Anand Agricultural University: corrected official institution and PDF
  ["-P8t0F7Uq9o7YAMDYTnv", "2026-12-28"], // Sheikhpura Vikas Mitra: official district notice and PDF
  ["-P8ssiMsKgcLaacchub4", "2026-12-28"], // BIADA 92 posts: corrected official portal and notice PDF
  ["-P8yKCu2v-HsnJbhljxu", "2026-12-28"], // CAPF SI LDCE
  ["-P9D7_FPXecqvf3nnxwb", "2026-12-28"], // RITES Site Engineer
  ["-P8t30VrTeNCk0ZNGUjh", "2026-12-28"], // RRC SECR Sports Quota
  ["-P7gNj2vBc_fX0ui_RoX", "2026-12-28"], // BHEL Trainees
  ["-P8t5WoLPiRKqaTLmC4x", "2026-12-28"], // WCD Kabirdham
  ["-P7W6AfWr_5bNxfPYU9b", "2026-12-28"], // RRC Northern Railway Sports Quota
  ["-P9D0uwkCay0RFWK8bFO", "2026-12-28"], // WAPCOS 184 technical manpower
  ["-P9DEIYhQnAE6aD-6hyn", "2026-12-28"], // NFSU Bhubaneswar
  ["-P9D6RjpP82VqG90yM9y", "2026-12-28"], // IIIT Sonepat Senior Consultant / OSD
  ["-P9D-T0aCYT4H2MOwxKW", "2026-12-28"], // DLSA Narnaul PLV
  ["-P8ypnVF6fGFME6eLSY3", "2026-12-28"], // GRID-INDIA Graduate Apprentices
  ["-P9kxjvrB-bYQwd0WNlG", "2026-12-28"], // JERC-JKL Independent Member: exact official vacancy PDF
  ["-P9Cr3-kUNiPMHaNdun-", "2026-12-28"], // HPRCA Fireman official portal
  ["-P8t50XOek43msK_lMbj", "2026-12-28"], // Mandi Samiti Sakti official recruitment portal
  ["-P8sw0gyPk--QUkz8QV6", "2026-12-28"], // Munger PDS: exact official district notice PDF
  ["-P7VmJfnph6pVqfXQEM8", "2026-12-28"], // OSSC CHSL Specialist official portal
  ["-P9CmSOdC3La_TbOTwYe", "2026-12-28"], // IIMA Postdoctoral Fellow: current official December 2026 PDF
  ["-P9D3h71A9sz7gFQHu_B", "2026-12-28"], // MHU Karnal: current Advt. 06/2026 PDF
  ["-P9ClB4syKZGFWeU2IGx", "2026-12-28"], // Kachchh Additional Public Prosecutor: exact district PDF
  ["-P8t2VEmkTmFrC9FzDXw", "2026-12-28"], // Narayanpur Gram Rozgar Sahayak: exact district PDF
  ["-P85vs-N1BrDQ6RS6vkd", "2027-01-02"], // BOBCAPS JobPosting employment type corrected; refresh sitemap and Indexing API
  ["-P9vYvimPgjz9AKT_Cjd", "2026-12-31"], // SAMEER official website link confirmed
  ["-P9Df2KM4HZO87ufFh_U", "2026-12-29"], // Indian Navy 10+2 B.Tech,
  ["-P9D95J_MnWG0p5gLyxw", "2026-12-29"], // RITES GGM/GM Civil,
  ["-P9Cxi9vYBUBgQ0dRytw", "2026-12-29"], // ECHS Shimla,
  ["-P8t12cCyUCmvtOJLX0f", "2026-12-29"], // BPSC Associate Professor,
  ["-P8t-mb1VHdCUoETwLnw", "2026-12-29"], // BPSC Exploration and Excavation Officer,
  ["-P8tl94Kkhz5juNJAgtW", "2026-12-29"], // Orissa High Court Law Reporter,
  ["-P8tjhYgFr4mSSV-tq5q", "2026-12-29"], // Samagra Shiksha Kalahandi SRP,
  ["-P8sFFz1s_VX2neho065", "2026-12-29"], // A&N Police ITI Apprentice,
  ["-P7qarEzj-XcgWwKTM3j", "2026-12-29"], // SVNIRTAR recruitment
  ["-P9CumAlV3tEeUgyvEbH", "2026-12-29"], // CSKHPKV Vice-Chancellor
  ["-P8srO6rlUhFvXXy5GRK", "2026-12-29"], // SMHA Assam Member nominations
  ["-P8t4ave509JlJlWYVCr", "2026-12-29"], // Mahasamund Forest Produce Cooperative Manager
  ["-P8Q-cbYb5H8uEqXJjip", "2026-12-29"] // Sainik School Kapurthala
]);
const OFFICIAL_JOB_OVERRIDES = new Map([
  // BISAG-N Young Professionals 2027: offline application; official notice board is the verified destination.
  ["-PALnEV2OGRWlfVQnQpf", {
    applyUrl: "https://www.bisag-n.gov.in/notice",
    applyLinkLabel: "Official Job Notice",
    officialWebsiteUrl: "https://www.bisag-n.gov.in/",
    officialJobUrl: "https://www.bisag-n.gov.in/notice",
    officialJobLinkLabel: "Official Job Notice",
    careerPageUrl: "",
    notificationPdfUrl: ""
  }],
  ["-P8-1gyrpvVzrdLbXHov", {
    officialWebsiteUrl: "https://slprb.ap.gov.in/"
  }],
  ["-P8sVqp4Cj9Pz9CsSLTv", {
    title: "RITES Group General Manager / General Manager (Civil) Deputation 2026 – Gurugram / All India",
    location: "Gurugram, Haryana (posting may be anywhere in India or abroad)"
  }],
  ["-P8t1VcaAiJwcL1lITOx", {
    title: "BPSC Assistant Government Examiner of Questioned Documents (AGEQD) Recruitment 2026-27 – 06 Posts",
    officialJobUrl: "https://bpsc.bihar.gov.in/",
    careerPageUrl: "https://bpsc.bihar.gov.in/advertisement/",
    notificationPdfUrl: "https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Advertisement-222026-Assistant-Govt.-Sandigdha-lekhya-Parikshak_BPSC-20261127-5vos9t.pdf",
    applyUrl: "https://bpsconline.bihar.gov.in/",
    qualification: "Postgraduate degree in Chemistry, Physics, Mathematics or Forensic Science, or an equivalent qualification accepted under BPSC Advertisement No. 22/2026.",
    details: `OVERVIEW & VACANCY DETAILS
Bihar Public Service Commission (BPSC), Patna, issued Advertisement No. 22/2026 dated 27 November 2026 for 06 posts of Assistant Government Examiner of Questioned Documents (AGEQD) under the Home (Police) Department, Government of Bihar.

VACANCIES & PAY
- Total vacancies: 06 (UR 02, EWS 01, SC 01, EBC 01 and BC 01).
- Pay scale: Pay Level-8.

EDUCATIONAL QUALIFICATION
- Postgraduate degree in Chemistry, Physics, Mathematics or Forensic Science from a recognised university, or an equivalent qualification as defined in the official advertisement.

AGE LIMIT (AS ON 01-08-2026)
- Minimum age: 21 years.
- Maximum age: 37 years for unreserved men; 40 years for unreserved women and BC/EBC men and women; 42 years for SC/ST men and women.
- Additional relaxations and eligibility conditions are governed by the official notification.

IMPORTANT DATES
- Online application starts: 15 December 2026.
- Fee payment deadline: 13 January 2027.
- Final online application deadline: 14 January 2027.

APPLICATION FEE & SELECTION
- Application fee: ₹100. Candidates not providing Aadhaar number must pay an additional ₹200 biometric fee.
- Selection: academic qualification marks up to 80 plus interview marks up to 20.

HOW TO APPLY
Apply online through the official BPSC application portal at https://bpsconline.bihar.gov.in/. Read the complete official Advertisement No. 22/2026 for the detailed eligibility, equivalent qualification routes, reservation rules, required certificates and instructions.`
  }],
  // Verified against the recruiting authority's live notice page and matching PDF on 28 Dec 2026.
  ["-P9mRW7nOAgLaZZ27NeA", {
    officialJobUrl: "https://simet.in/",
    careerPageUrl: "https://simet.in/notification-for-the-post-of-confidential-assisstant-at-trivandrum/",
    notificationPdfUrl: "https://simet.in/storage/2026/12/IKERPSU0000548236_1798112030121-1.pdf"
  }],
  // Official DHS Tiruvannamalai NHM recruitment notice, posted on the
  // district administration's Recruitment page on 30 Dec 2026.
  ["-PAFAArmI_wv6K_VIsdr", {
    // This is an offline application; the destination is the official notice listing.
    applyLinkLabel: "Official Job Notice",
    officialWebsiteUrl: "https://tiruvannamalai.nic.in/",
    officialJobUrl: "https://tiruvannamalai.nic.in/notice_category/recruitment-en/",
    careerPageUrl: "https://tiruvannamalai.nic.in/notice_category/recruitment-en/",
    notificationPdfUrl: "https://cdn.s3waas.gov.in/s318997733ec258a9fcaf239cc55d53363/uploads/2026/12/17987268989682.pdf"
  }],
  // Official RRC-WR 2026-27 Apprentice notification, No. RRC/WR/02/2026 dated 23 Dec 2026.
  ["-P9kHhVP_dXSPOWunh2O", {
    officialWebsiteUrl: "https://www.rrc-wr.com/",
    officialJobUrl: "https://www.rrc-wr.com/Home/Notifications",
    careerPageUrl: "https://www.rrc-wr.com/Home/Notifications",
    notificationPdfUrl: "https://www.rrc-wr.com/rrwc/Files/60928f4f-87b3-45ae-b9de-21b00af013b4.pdf",
    applyUrl: "https://www.rrc-wr.com/tradeapp/Login/index"
  }],
  // OICL DR-AO Exercise 2026: keep the official Careers page as the
  // career destination. The source record previously held that HTML page in
  // notificationPdfUrl; suppress it rather than mislabel a webpage as a PDF.
  // BRIC-CDFD Advertisement 06/2026: official notification PDF verified on the institute website.
  ["-PAFZhqdiMzmfqDjvD7E", {
    applyUrl: "https://cdfd.org.in/APPS/Advt06_2026/",
    notificationPdfUrl: "https://cdfd.org.in/APPS/Advt06_2026/admin_28112026.pdf"
  }],
  ["-PAAZ0fcEK5gqHVQnzDK", {
    officialWebsiteUrl: "https://orientalinsurance.org.in/",
    officialJobUrl: "https://orientalinsurance.org.in/Careers",
    careerPageUrl: "",
    notificationPdfUrl: ""
  }],
  // Official CRPF Paramedical Staff Recruitment 2027 notice, 502 posts.
  ["-P9boTM0gmjxd64fKZTN", {
    officialJobUrl: "https://rect.crpf.gov.in/",
    careerPageUrl: "https://rect.crpf.gov.in/",
    notificationPdfUrl: "https://rect.crpf.gov.in/Upload/Recruitment/NOTICE_FOR_RECRUITMENT_OF_PARA_MEDICAL_STAFF_IN_CRPF_340122026-630.pdf"
  }],
  // JKSSB revised Warder application notice dated 23 Dec 2026; official board PDF.
  ["-P9knFaLFLgGDZYCJmNy", {
    officialJobUrl: "https://jkssb.nic.in/",
    careerPageUrl: "https://jkssb.nic.in/Advertisement.html",
    notificationPdfUrl: "https://jkssb.nic.in/Pdf/Online_Applications_Warder_23122026.pdf"
  }],
  // JKSSB official recruitment portal for the Junior Assistant / JSA notice.
  ["-P9km6Tvc8WpS7vRAV0F", {
    officialJobUrl: "https://jkssb.nic.in/",
    careerPageUrl: "https://jkssb.nic.in/Advertisement.html"
  }],
  // OSSC official site: the Apply Online link opens Post_detail_information.aspx;
  // its Advertisements menu opens the official advertisement register. No PDF URL is
  // added until the exact first-party CTSRE PDF link is verified.
  ["-P9kfdAP37-YGB88mbWk", {
    officialWebsiteUrl: "https://www.ossc.gov.in/Public/OSSC/Default.aspx",
    officialJobUrl: "https://www.ossc.gov.in/Public/Pages/View_Content.aspx?id=MeNGKau42B9VX4Nn6oZfXA%3D%3D",
    careerPageUrl: "https://www.ossc.gov.in/Public/Pages/View_Content.aspx?id=MeNGKau42B9VX4Nn6oZfXA%3D%3D",
    applyUrl: "https://www.ossc.gov.in/Public/Pages/Post_detail_information.aspx"
  }],
  // BSF Pilot notice: use the official recruitment portal; suppress the unrelated legacy DGR PDF.
  ["-P9XqT5KW0bSESXfE7qo", {
    officialJobUrl: "https://rectt.bsf.gov.in/",
    careerPageUrl: "https://rectt.bsf.gov.in/",
    notificationPdfUrl: ""
  }],
  // RRC Eastern Railway Act Apprentices 2026-27: first-party application portal, notice board and PDF.
  ["-P9DgBYZTMdhNiwi5Ktt", {
    officialWebsiteUrl: "https://www.rrcer.org/",
    officialJobUrl: "https://rrcer.org/notice_board.html",
    notificationPdfUrl: "https://rrcrecruit.co.in/ActAprt2627Lv01/Notification_2627.pdf",
    applyUrl: "https://rrcrecruit.co.in/ActAprt2627Lv01/howtoapply_er.aspx"
  }],
  // IIM Sambalpur Non-Teaching Recruitment 2026: official recruitment details and 30-page notice.
  ["-P9DDB3-aAHFhB3gdWP1", {
    officialJobUrl: "https://iimsambalpur.ac.in/",
    careerPageUrl: "https://application.iimsambalpur.ac.in/careers/non-teaching-staff-recruitment-2026",
    notificationPdfUrl: "https://bi.iimsambalpur.ac.in/uploads/documents/20261218055755_08dedc48fae70446.pdf"
  }],
  // RITES Group General Manager / General Manager (Civil) deputation circular, VC 25/26 (D).
  ["-P8sVqp4Cj9Pz9CsSLTv", {
    officialJobUrl: "https://www.rites.com/",
    notificationPdfUrl: "https://www.rites.com/Upload/Career/GGM-GM-_Civil_pdf-2026-Dec-03-16-12-26.pdf"
  }],
  // Armed Forces Tribunal official vacancies register for the Chandigarh Bench recruitment.
  ["-P9D2HCnGak3Poc7vdsp", {
    officialJobUrl: "https://aft.gov.in/",
    careerPageUrl: "https://aft.gov.in/other-updates/Vacancies",
    notificationPdfUrl: "https://aft.gov.in/public/upload_document/1795670671.pdf"
  }],
  // BSF official recruitment portal for the departmental CAPF SI LDCE notice.
  ["-P8yKCu2v-HsnJbhljxu", {
    officialJobUrl: "https://bsf.gov.in/",
    careerPageUrl: "https://rectt.bsf.gov.in/",
    notificationPdfUrl: "https://rectt.bsf.gov.in/static/pdf/6c5388f1-8561-43f0-ac41-ae51432b3b8b.pdf?rel=2026-11-12"
  }],
  // RITES official notification for VC Nos. YP/26-R5/25 and YP/32-R4/25 (Site Engineer / Section Engineer QA/QC), hosted on rites.com.
  ["-P9D7_FPXecqvf3nnxwb", {
    officialJobUrl: "https://www.rites.com/",
    careerPageUrl: "https://www.rites.com/Career",
    notificationPdfUrl: "https://www.rites.com/Upload/Career/Final_Advertiesment_%284%29_pdf-2026-Dec-16-15-48-50.pdf"
  }],
  // South East Central Railway official zone website. The older generic Sports Quota page
  // at /view/427 does not contain the current 2026-27 notice, so do not label it as this notice.
  // No first-party PDF URL has been verified; the third-party mirror is deliberately omitted.
  ["-P8t30VrTeNCk0ZNGUjh", {
    officialJobUrl: "https://secr.indianrailways.gov.in/"
  }],
  // BHEL official recruitment portal and official Engineer/Executive Trainee advertisement PDF.
  // Supervisor Trainee advertisement is also listed on the same official careers portal.
  ["-P7gNj2vBc_fX0ui_RoX", {
    officialJobUrl: "https://careers.bhel.in/",
    careerPageUrl: "https://careers.bhel.in/et_st_2027/",
    notificationPdfUrl: "https://careers.bhel.in/et_st_2027/ET%20Detailed%20AD%202026.pdf"
  }],
  // WCD Kabirdham Sakhi One Stop Centre: district recruitment register and exact district-hosted notice.
  ["-P8t5WoLPiRKqaTLmC4x", {
    officialJobUrl: "https://kawardha.gov.in/en/notice_category/recruitment/",
    careerPageUrl: "https://kawardha.gov.in/en/notice_category/recruitment/",
    notificationPdfUrl: "https://cdn.s3waas.gov.in/s328dd2c7955ce926456240b2ff0100bde/uploads/2026/12/17969761304145.pdf"
  }],
  // Northern Railway official RRC portal and Sports Quota 2026-27 notice PDF hosted on rrcnr.org.
  ["-P7W6AfWr_5bNxfPYU9b", {
    officialJobUrl: "https://rrcnr.org/",
    careerPageUrl: "https://sq.rrcnr.org/",
    notificationPdfUrl: "https://www.rrcnr.org/downloads/Sports_QuotaNotification_2026.pdf",
    applyUrl: "https://sq.rrcnr.org/"
  }],
  // WAPCOS 184 technical manpower vacancies: official recruitment portal and exact advertisement PDF.
  ["-P9D0uwkCay0RFWK8bFO", {
    officialJobUrl: "https://www.wapcos.co.in/",
    careerPageUrl: "https://rep.wapcos.co.in/careers/WAPCOS/HR/TPI%20%26%20RDSS/TECH/2026//",
    notificationPdfUrl: "https://rep.wapcos.co.in/careers/documents/a88b6e35-897f-4511-b860-34613a91891f/download/",
    applyUrl: "https://rep.wapcos.co.in/careers/WAPCOS/HR/TPI%20%26%20RDSS/TECH/2026//"
  }],
  // NFSU Bhubaneswar JSO, Senior Scientific Assistant and Laboratory Assistant: exact university notice PDF.
  ["-P9DEIYhQnAE6aD-6hyn", {
    officialJobUrl: "https://nfsu.ac.in/",
    careerPageUrl: "https://nfsu.ac.in/Contractual_Recruitment",
    notificationPdfUrl: "https://beta.nfsu.ac.in/data/pdfs/Contarctual_Recruitment/NFSUB_JSO_LA_SSA_Advertisement.pdf",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdiBoPgBPGoUfwPzyd3n8uHmqnKjhm6DNc9p9fxqxBXJmXjmw/viewform"
  }],
  // IIIT Sonepat Senior Consultant / OSD: replace aggregator career URL with institute's official jobs page and exact PDF.
  ["-P9D6RjpP82VqG90yM9y", {
    officialJobUrl: "https://iiitsonepat.ac.in/",
    careerPageUrl: "https://iiitsonepat.ac.in/jobs",
    notificationPdfUrl: "https://iiitsonepat.ac.in/uploads/6704dac6c73891b8753875995df4e09d.pdf"
  }],
  // DLSA Narnaul PLV: replace incorrect Jhajjar aggregator URLs with the official Narnaul District Court notice and PDF.
  ["-P9D-T0aCYT4H2MOwxKW", {
    officialJobUrl: "https://narnaul.dcourts.gov.in/",
    careerPageUrl: "https://narnaul.dcourts.gov.in/notice/notice-inviting-applications-for-selection-of-50-posts-of-plv-under-the-national-legal-services-authority-scheme-for-para-legal-volunteers-at-district-leqal-services-authority-narna/",
    notificationPdfUrl: "https://cdnbbsr.s3waas.gov.in/s3ec03706608cfdbcc1886bb7eea5513f9/uploads/2026/12/2026121862.pdf"
  }],
  // GRID-INDIA is distinct from POWERGRID. Replace the unrelated POWERGRID link with GRID-INDIA's own site and official CDN-hosted 2026-27 apprenticeship notice.
  ["-P8ypnVF6fGFME6eLSY3", {
    officialJobUrl: "https://grid-india.in/",
    notificationPdfUrl: "https://webcdn.grid-india.in/files/grdw/2026/12/Advt%20Apprentice%202026-27%20-%20FINAL_196.pdf"
  }],
  // Anand Agricultural University (Gujarat), not Assam Agricultural University: exact careers page and revised walk-in PDF.
  ["-P9Cla7CvfyDAx2cxQpg", {
    officialJobUrl: "https://aau.in/",
    careerPageUrl: "https://aau.in/careers-list",
    notificationPdfUrl: "https://aau.in/sites/default/files/walkin_revised_ra_srf_agri_assi_career_dec_2026_0.pdf"
  }],
  // Sheikhpura Vikas Mitra: official district recruitment page and exact district-hosted Kosara Panchayat notice.
  ["-P8t0F7Uq9o7YAMDYTnv", {
    title: "Collectorate Sheikhpura Vikas Mitra Recruitment 2026-27 – Apply Offline for Kosara Panchayat",
    officialJobUrl: "https://sheikhpura.nic.in/",
    careerPageUrl: "https://sheikhpura.nic.in/notice_category/recruitment/",
    notificationPdfUrl: "https://cdn.s3waas.gov.in/s30bb4aec1710521c12ee76289d9440817/uploads/2026/11/17960211614653.pdf",
    applyUrl: "https://sheikhpura.nic.in/notice_category/recruitment/"
  }],
  // BIADA 92-post recruitment: replace the outdated 2023 IDABIHAR page with the live BIADA portal and exact Dec 2026 notice PDF.
  ["-P8ssiMsKgcLaacchub4", {
    officialJobUrl: "https://biada1.bihar.gov.in/Recruitment.aspx",
    careerPageUrl: "https://biada1.bihar.gov.in/Recruitment.aspx",
    notificationPdfUrl: "https://biada1.bihar.gov.in/UploadFile/LatestNews/2026/Dec/09-Dec-2026/IMG_c740dc4e-4cf1-4d54-831e-3c78c0174d4e.pdf",
    applyUrl: "https://biada1.bihar.gov.in/Recruitment.aspx"
  }],
  // JERC-JKL Independent Member: exact official vacancy PDF hosted on the JERC notice CDN.
  ["-P9kxjvrB-bYQwd0WNlG", {
    officialJobUrl: "https://jercjkl.jk.gov.in/vacancies.html",
    careerPageUrl: "https://jercjkl.jk.gov.in/vacancies.html",
    notificationPdfUrl: "https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2026/11/202611231758560871.pdf"
  }],
  // OSSC Nursing Tutor: official commission notification listing, which lists Advt. No. 4668/OSSC.
  ["-P9bmi65FiR7iwAh5fwv", {
    officialJobUrl: "https://www.ossc.gov.in/Public/OSSC/Default.aspx",
    careerPageUrl: "https://www.ossc.gov.in/Public/OSSC/Default.aspx"
  }],
  // OSSC CGLRE-2026: official commission notification listing, which lists Advt. No. 4674/OSSC.
  ["-P9bknxQ7O-D0llo0Y3Y", {
    officialJobUrl: "https://www.ossc.gov.in/Public/OSSC/Default.aspx",
    careerPageUrl: "https://www.ossc.gov.in/Public/OSSC/Default.aspx"
  }],
  // HPRCA Sub Fire Officer / Fireman recruitment: official state selection commission portal.
  ["-P9Cr3-kUNiPMHaNdun-", {
    officialJobUrl: "https://hprca.hp.gov.in/",
    careerPageUrl: "https://hprca.hp.gov.in/"
  }],
  // Mandi Samiti Sakti: official Chhattisgarh Agriculture recruitment portal.
  ["-P8t50XOek43msK_lMbj", {
    officialJobUrl: "https://agriportal.cg.nic.in/PortEn/Recruitmant.aspx",
    careerPageUrl: "https://agriportal.cg.nic.in/PortEn/Recruitmant.aspx",
    notificationPdfUrl: "https://agriportal.cg.nic.in/MANDI/%E0%A4%A8%E0%A4%B5%E0%A5%80%E0%A4%A8%E0%A4%A4%E0%A4%AE%20%E0%A4%98%E0%A4%9F%E0%A4%A8%E0%A4%BELatestUpcomming%20Events/202612/docHi20261211111820.pdf"
  }],
  // Munger PDS dealer licence notice: exact district-hosted PDF and recruitment notices page.
  ["-P8sw0gyPk--QUkz8QV6", {
    officialJobUrl: "https://munger.nic.in/notice_category/recruitment/",
    careerPageUrl: "https://munger.nic.in/notice_category/recruitment/",
    notificationPdfUrl: "https://cdn.s3waas.gov.in/s3e0c641195b27425bb056ac56f8953d24/uploads/2026/12/17962049322282.pdf",
    applyUrl: "https://munger.nic.in/notice_category/recruitment/"
  }],
  // OSSC CHSL Specialist: official commission notification listing.
  ["-P7VmJfnph6pVqfXQEM8", {
    officialJobUrl: "https://www.ossc.gov.in/Public/OSSC/Default.aspx",
    careerPageUrl: "https://www.ossc.gov.in/Public/OSSC/Default.aspx"
  }],
  // Suppress mismatched legacy PDFs; keep verified official recruitment/application pages.
  ["-P9DAT39nBjbinFIO1EN", { notificationPdfUrl: "" }], // Old Civil Hospital Ambala: stored PDF is from 2024.
  ["-P9D2oGh911ME57pzBK6", { notificationPdfUrl: "" }], // DCPU Panchkula: stored PDF is a Delhi WCD notice.
  ["-P9kkquJEWX6--sl24CH", { notificationPdfUrl: "" }], // CSIR-CIMFR: stored PDF is an unrelated technician advertisement.
  ["-P9D5udcqB35iia9ouR1", { notificationPdfUrl: "https://iica.nic.in/Images/Vacancy-2026/Consultant-Procurement-Assistant.pdf" }], // IICA Procurement Assistant: exact current official circular, 12 Dec 2026.
  ["-P9D5SUbEWNWWrxIdXer", { notificationPdfUrl: "https://iica.nic.in/Images/Vacancy-2026/Vacancy-Circular-18.12.2026.pdf" }], // IICA Research Associate: exact current official circular, 18 Dec 2026.
  ["-P9CkVaXCutKKeLHBuF3", { notificationPdfUrl: "" }], // AIIMS Rajkot: stored PDF is an older R-3/2026 walk-in notice, not current R-4/2026 98-post notice.
  // IIMA NSECBS Postdoctoral Fellows: replace the older September draft with the current December 2026 official notice.
  ["-P9CmSOdC3La_TbOTwYe", {
    officialJobUrl: "https://www.iima.ac.in",
    careerPageUrl: "https://www.iima.ac.in",
    notificationPdfUrl: "https://www.iima.ac.in/sites/default/files/2026-12/PDF_NSECBS-IIMA.pdf"
  }],
  // MHU Karnal Advt. 06/2026: replace the mismatched Advt. 05/2026 PDF with the current official notice.
  ["-P9D3h71A9sz7gFQHu_B", {
    officialJobUrl: "https://www.mhu.ac.in",
    careerPageUrl: "https://www.mhu.ac.in",
    notificationPdfUrl: "https://mhu.ac.in/downloads/nimages/Adv_06-2026.pdf"
  }],
  // Kachchh District Magistrate: link to the exact notice page and its actual PDF, not the HTML page in the PDF field.
  ["-P9ClB4syKZGFWeU2IGx", {
    officialJobUrl: "https://kachchh.nic.in/notice/additional-public-prosecutor-advertisement-2026/",
    careerPageUrl: "https://kachchh.nic.in/notice/additional-public-prosecutor-advertisement-2026/",
    notificationPdfUrl: "https://cdn.s3waas.gov.in/s32dace78f80bc92e6d7493423d729448e/uploads/2026/12/17976637041579.pdf"
  }],
  // Narayanpur Janpad Panchayat Orchha: link to the official district notice and the actual linked PDF file.
  ["-P8t2VEmkTmFrC9FzDXw", {
    officialJobUrl: "https://narayanpur.gov.in/en/notice/office-of-the-janpad-panchayat-orchha-district-narayanpur-chhattisgarh-advertisement-for-the-recruitment-of-33-gram-rozgar-sahayak-village-employment-assistant-posts-in-rural-areas/",
    careerPageUrl: "https://narayanpur.gov.in/en/notice_category/recruitment/",
    notificationPdfUrl: "https://cdn.s3waas.gov.in/s32afe4567e1bf64d32a5527244d104cea/uploads/2026/12/17973130018313.pdf"
  }],
  // BOBCAPS Business Development Manager: the official careers page lists this exact opening and its current deadline.
  ["-P85vs-N1BrDQ6RS6vkd", {
    officialJobUrl: "https://www.bobcaps.in/careers",
    careerPageUrl: "https://www.bobcaps.in/careers"
  }],
  ["-P9vYvimPgjz9AKT_Cjd", {
    officialWebsiteUrl: "https://sameer.gov.in/",
    officialJobUrl: "https://sameer.gov.in/recruitment_training",
    careerPageUrl: "https://sameer.gov.in/recruitment_training",
    applyUrl: "https://recruitment.sameer.gov.in/"
  }],
  ["-P9Df2KM4HZO87ufFh_U", {
    officialJobUrl: "https://www.joinindiannavy.gov.in/",
    careerPageUrl: "https://www.joinindiannavy.gov.in/"
  }], // Indian Navy 10+2 B.Tech
  ["-P9D95J_MnWG0p5gLyxw", {
    officialJobUrl: "https://rites.com/Career",
    careerPageUrl: "https://rites.com/Career"
  }], // RITES GGM/GM Civil
  ["-P9Cxi9vYBUBgQ0dRytw", {
    officialJobUrl: "https://www.echs.gov.in/",
    careerPageUrl: "https://www.echs.gov.in/"
  }], // ECHS Shimla
  ["-P8t12cCyUCmvtOJLX0f", {
    officialJobUrl: "https://bpsc.bihar.gov.in/",
    careerPageUrl: "https://bpsc.bihar.gov.in/advertisement/"
  }], // BPSC Associate Professor
  ["-P8t-mb1VHdCUoETwLnw", {
    officialJobUrl: "https://bpsc.bihar.gov.in/",
    careerPageUrl: "https://bpsc.bihar.gov.in/advertisement/"
  }], // BPSC Exploration and Excavation Officer
  ["-P8tl94Kkhz5juNJAgtW", {
    officialJobUrl: "https://www.orissahighcourt.nic.in/",
    careerPageUrl: "https://www.orissahighcourt.nic.in/recruitment-corner/"
  }], // Orissa High Court Law Reporter
  ["-P8tjhYgFr4mSSV-tq5q", {
    officialJobUrl: "https://kalahandi.odisha.gov.in/en/notice/recruitment",
    careerPageUrl: "https://kalahandi.odisha.gov.in/en/notice/recruitment"
  }], // Samagra Shiksha Kalahandi SRP
  ["-P8sFFz1s_VX2neho065", {
    officialJobUrl: "https://police.andamannicobar.gov.in/",
    careerPageUrl: "https://police.andamannicobar.gov.in/"
  }], // A&N Police ITI Apprentice
  ["-P7qarEzj-XcgWwKTM3j", {
    officialJobUrl: "https://www.svnirtar.nic.in/document-category/recruitment/",
    careerPageUrl: "https://www.svnirtar.nic.in/document-category/recruitment/"
  }], // SVNIRTAR recruitment
  ["-P9CumAlV3tEeUgyvEbH", {
    officialJobUrl: "https://www.hillagric.ac.in/",
    careerPageUrl: "https://www.hillagric.ac.in/"
  }], // CSKHPKV Vice-Chancellor
  ["-P8srO6rlUhFvXXy5GRK", {
    officialJobUrl: "https://smha.assam.gov.in/",
    careerPageUrl: "https://smha.assam.gov.in/"
  }], // SMHA Assam Member nominations
  ["-P8t4ave509JlJlWYVCr", {
    officialJobUrl: "https://mahasamund.gov.in/en/notice/publication-of-an-advertisement-for-the-recruitment-of-a-manager-a-vacant-position-at-the-primary-minor-forest-produce-cooperative-societies-in-tendukona-and-bhithidih/",
    careerPageUrl: "https://mahasamund.gov.in/en/notice_category/recruitment/"
  }], // Mahasamund Forest Produce Cooperative Manager
  ["-P8Q-cbYb5H8uEqXJjip", {
    officialJobUrl: "https://www.sskapurthala.com/",
    careerPageUrl: "https://www.sskapurthala.com/"
  }], // Sainik School Kapurthala
  // Latest active-job link completeness: use first-party authority pages only; PDF links remain optional.
  ["-PA-fDVHo4FCMrCgbgfb", {
    careerPageUrl: "https://punjab.nalsa.gov.in/notice/advertisement-for-05-posts-of-chairpersons-permanent-lok-adalats-for-public-utility-services-in-the-state-of-punjab/"
  }], // PSLSA Chairperson notice
  ["-PA-eVajOM50Mxvv10E7", {
    careerPageUrl: "https://www.iimamritsar.ac.in/quick-links/careers"
  }], // IIM Amritsar careers listing
  ["-PA-bYzel1HZTL6YjRg4", {
    careerPageUrl: "https://www.pspcl.in/otherlinks/CRA-319-2026.aspx"
  }], // PSPCL CRA 319/2026 recruitment listing
  ["-PA-YDL7yPFV3uspNK_3", {
    officialWebsiteUrl: "https://www.jkssb.nic.in/",
    careerPageUrl: "https://www.jkssb.nic.in/Whatsnew.html"
  }], // JKSSB Constable official board and notices
  ["-PA-Vv1o3bgvcnMjmLd0", {
    officialWebsiteUrl: "https://www.apsgopalpur.in/"
  }], // Army Public School Gopalpur
  ["-PA-6GCM_lL_Yt4FsTQP", {
    officialWebsiteUrl: "https://nalcoindia.com/",
    applyUrl: "https://nalcoindia.com/career/careers/",
    careerPageUrl: "https://nalcoindia.com/career/careers/",
    officialJobUrl: "https://nalcoindia.com/career/careers/",
    notificationPdfUrl: "https://nalcoindia.com/wp-content/uploads/2026/12/Advertisement-No_10260613_Bilingual.pdf"
  }], // NALCO careers and verified Advt 10260613 PDF
  ["-P9viMR8T-7dxCIXoB8X", {
    officialWebsiteUrl: "https://www.iiti.ac.in/"
  }], // IIT Indore, project hub
  ["-P9vcZUw1GDRObcRrpfm", {
    officialWebsiteUrl: "https://mppsc.mp.gov.in/",
    applyUrl: "https://mponline.gov.in/",
    careerPageUrl: "https://mppsc.mp.gov.in/",
    officialJobUrl: "https://mppsc.mp.gov.in/",
    notificationPdfUrl: "https://mppsc.mp.gov.in/uploads/advertisement/Advt_State_Forest_Service_Examination_2027_Dated_24_12_2026.pdf"
  }], // MPPSC State Forest Service Examination 2027 official advertisement
  ["-P9vc4Xo4QZBMAxXx7zL", {
    officialWebsiteUrl: "https://mppsc.mp.gov.in/",
    applyUrl: "https://mponline.gov.in/",
    careerPageUrl: "https://mppsc.mp.gov.in/",
    officialJobUrl: "https://mppsc.mp.gov.in/",
    notificationPdfUrl: "https://mppsc.mp.gov.in/uploads/advertisement/Advt_State_Service_Exam_2027_Dated_24_12_2026.pdf"
  }], // MPPSC State Service Examination 2027 official advertisement
  ["-P9vhYKokO-St7yFjW_o", {
    officialWebsiteUrl: "https://dmibhopal.mp.gov.in/",
    applyUrl: "https://dmibhopal.mp.gov.in/uploads/events/b77c2b6dbf973b31c2c045cb321e6e81.pdf",
    applyLinkLabel: "Official Job Notice",
    careerPageUrl: "https://dmibhopal.mp.gov.in/",
    officialJobUrl: "https://dmibhopal.mp.gov.in/",
    notificationPdfUrl: "https://dmibhopal.mp.gov.in/uploads/events/b77c2b6dbf973b31c2c045cb321e6e81.pdf"
  }] // DMI Bhopal current official deputation notification
]);

function lastDate(job, id = "") {
  return OFFICIAL_LAST_DATE_OVERRIDES.get(id) || getJobLastDate(job);
}
function formatDetails(value) {
  let raw = String(value ?? "").replace(/\r\n?/g, "\n").trim();
  if (!raw) return "";
  raw = raw.replace(/^\s*#{1,6}\s*/gm, "").replace(/\*\*(.*?)\*\*/g, "$1").replace(/__(.*?)__/g, "$1");
  const labels = ["Recruitment Overview","Overview","Important Dates & Schedule","Important Dates","Available Posts & Grade Structure","Vacancy Details","Post-wise Eligibility & Experience Criteria","Eligibility Criteria","Educational Qualification","Qualification","Age Limit","Application Fee","Application Fees","Selection Process","Selection Process & Exam Schedule","How to Apply Online","How to Apply","Application Process","Documents Required","Salary","Pay Scale","Exam Pattern","Syllabus","Important Links","Important Note","Key Points Candidates Should Check Before Applying","Eligibility & Qualification (as on 01.11.2026)","Eligibility, Qualification, Age Limit & Fee","ADVERTISEMENT / NOTIFICATION NUMBER","TOTAL POSTS / VACANCIES","POST-WISE / CATEGORY-WISE VACANCY BREAKDOWN","DETAILED EDUCATIONAL QUALIFICATION","AGE LIMIT & RELAXATION","NOTIFICATION RELEASE DATE","APPLICATION START DATE","FEE PAYMENT LAST DATE","APPLICATION MODE","EXAM / CBT DATE OR SCHEDULE","ADMIT CARD RELEASE DATE","INTERVIEW / SKILL TEST / DOCUMENT VERIFICATION DATE","RESERVATION / DOMICILE / CATEGORY RULES","POSTING / TRANSFER / WORK LOCATION DETAILS","APPLICATION FEE & PAYMENT RULES","EMPLOYMENT TYPE / JOB NATURE","CONTRACT PERIOD / TRAINING DURATION","EXPERIENCE / OTHER ELIGIBILITY CONDITIONS","SELECTION PROCESS / MERIT CRITERIA","EXAM PATTERN / SYLLABUS / SKILL TEST","DOCUMENTS REQUIRED","HOW TO APPLY / APPLICATION INSTRUCTIONS","OTHER IMPORTANT INFORMATION / OFFICIAL NOTES","आवेदन प्रक्रिया","महत्वपूर्ण तिथियां","योग्यता","आयु सीमा","चयन प्रक्रिया"];
  raw = raw.replace(/\s*\|\s*/g, "\n");
  raw = raw.replace(/\s+(?=\d{1,2}[.)]\s+)/g, "\n");
  raw = raw.replace(/(?<!&)\s+(?=(?:Detailed Notification & Online Application Start Date|Last Date to Apply Online & Fee Payment|Employment News \/ Rozgar Samachar Date|Online Computer-Based Test \(CBT\) Date|Short Notification Released|Notification Release Date|Eligibility, Qualification, Age Limit & Fee|Selection Process & Exam Schedule|Post-wise Vacancies|Post Name|Cadre & Panel Year|Total Vacancies|Advertisement No\.?|Application Mode|Important Dates & Schedule|Important Dates|Educational Qualification|Category-wise Reservation|Application Fee|Age Cut-Off Date|Age Relaxation|Preferred Qualifications|Contract Terms & Conditions|Contract Period|Exam \/ Interview Date|Selection Process|How to Apply Online|How to Apply|Important Links|Note)\s*[:：])/g, "\n");
  raw = raw.replace(/\s*[•●▪◆]\s*/g, "\n• ");
  return raw.split(/\n+/).map(x => x.trim()).filter(x => x && !/^[-*•●▪◆]$/.test(x)).map(block => {
    const bullet = /^(?:[-*•●▪◆])\s+/.test(block);
    const numbered = /^\d{1,2}[.)]\s+/.test(block);
    const item = block.replace(/^(?:[-*•●▪◆])\s+/, "");
    let pair = !numbered ? item.match(/^([^:：]{2,65})\s*[:：]\s*(.+)$/) : null;
    if (pair && /\bhttps?$/i.test(pair[1].trim())) pair = null;
    if (labels.some(x => x.toLowerCase() === block.replace(/[:：]$/,"").trim().toLowerCase())) {
      return '<h3 class="detail-heading">' + esc(block.replace(/[:：]$/,"")) + '</h3>';
    }
    if (pair && labels.some(x => x.toLowerCase() === pair[1].trim().toLowerCase())) {
      return '<h3 class="detail-heading">' + esc(pair[1].trim()) + '</h3><p>' + esc(pair[2].trim()) + '</p>';
    }
    if (pair) return '<p><strong>' + esc(pair[1].trim()) + ':</strong> ' + esc(pair[2].trim()) + '</p>';
    if (bullet) return '<p class="detail-bullet">• ' + esc(item) + '</p>';
    if (numbered) return '<p class="detail-step">' + esc(block) + '</p>';
    return '<p>' + esc(block) + '</p>';
  }).join("");
}

function upgradeKnownOfficialHttps(url) {
  // JERC Jammu & Kashmir serves its official recruitment portal over HTTPS.
  // Upgrade legacy HTTP records so Apply and official recruitment links avoid insecure URLs.
  if (url.protocol === "http:" && url.hostname.toLowerCase() === "jercjkl.jk.gov.in") {
    url.protocol = "https:";
  }
  return url.href;
}
function safeApply(value) {
  try {
    const u = new URL(String(value ?? ""));
    return ["http:", "https:"].includes(u.protocol) && !!u.hostname && !u.username && !u.password
      ? upgradeKnownOfficialHttps(u) : "";
  } catch { return ""; }
}
function safeOfficialLink(value) {
  try {
    const u = new URL(String(value ?? ""));
    return ["http:", "https:"].includes(u.protocol) && !!u.hostname && !u.username && !u.password
      ? upgradeKnownOfficialHttps(u) : "";
  } catch { return ""; }
}
function safeOfficialPdfLink(value) {
  const safe = safeOfficialLink(value);
  if (!safe) return "";
  try {
    const pathname = decodeURIComponent(new URL(safe).pathname);
    return /\.pdf$/i.test(pathname) ? safe : "";
  } catch { return ""; }
}
function officialLinkHost(value) {
  try { return new URL(value).hostname.replace(/^www\./i, ""); }
  catch { return ""; }
}
function officialDestinationKey(value) {
  try {
    const url = new URL(String(value ?? ""));
    const host = url.hostname.toLowerCase().replace(/^www\./i, "");
    const path = url.pathname.replace(/\/+$/, "") || "/";
    return host + path + url.search;
  } catch { return ""; }
}
function sameOfficialDestination(a, b) {
  const left = officialDestinationKey(a);
  return !!left && left === officialDestinationKey(b);
}
function pageFor(id, job, duplicateOf = "") {
  const overrides = OFFICIAL_JOB_OVERRIDES.get(id) || {};
  let title = clean(overrides.title || job.title) || "Job Details";
  if (id === "-P8t12cCyUCmvtOJLX0f") {
    title = title.replace(/Assistant\s*\/\s*Associate Professor/gi, "Associate Professor");
  }
  const org = clean(job.org);
  const location = clean(overrides.location || job.location);
  let detailsRaw = String(overrides.details ?? job.details ?? "").replace(/\r\n?/g, "\n").trim();
  // The JERC-JKL source record also mentions its legacy HTTP URL in the instructions text.
  if (id === "-P9kxjvrB-bYQwd0WNlG") {
    detailsRaw = detailsRaw.replace(/http:\/\/jercjkl\.jk\.gov\.in/gi, "https://jercjkl.jk.gov.in");
  }
  if (id === "-P8tjhYgFr4mSSV-tq5q") {
    detailsRaw = detailsRaw.replace(
      /engaging 120 Secondary Stage Resource Persons \(SRPs\) across all blocks of Kalahandi district\./,
      "engaging 120 Secondary Stage Resource Persons (SRPs) across all blocks of Kalahandi district. IMPORTANT: These are block-wise SRP engagements for existing eligible Government Secondary School TGTs taking additional responsibility; the official notification states that no new permanent or temporary posts are created."
    );
  }
  if (id === "-P8t12cCyUCmvtOJLX0f") {
    title = title.replace(/Assistant\s*\/\s*Associate Professor/gi, "Associate Professor");
    detailsRaw = detailsRaw
      .replace(/Assistant \/ Associate Professor/gi, "Associate Professor")
      .replace(/from 22 December 2026 to 21 January 2027/g, "from 22 December 2026 to 22 January 2027")
      .replace(/Last Date to Apply:<\/strong> 21-01-2027 \(Check official portal for final registration\/fee window\)/g, "Last Date to Apply:</strong> 22-01-2027 (online application deadline; fee payment deadline is 21-01-2027)")
      .replace(/Last Date for Online Application Submission:<\/strong> 21-01-2027/g, "Last Date for Online Application Submission:</strong> 22-01-2027")
      .replace(/SUBJECT-WISE & CATEGORY-WISE VACANCY BREAKDOWN[\s\S]*?(?=IMPORTANT DATES)/, "SUBJECT-WISE VACANCY BREAKDOWN\n1. Physics: 05 Posts (UR: 02, SC: 01, EBC: 01, EWS: 01)\n2. Chemistry: 04 Posts (UR: 01, SC: 01, EBC: 01, BC: 01)\n3. Mathematics: 03 Posts (UR: 01, SC: 01, EBC: 01)\nTotal: 12 Posts. Reservation benefits are subject to Bihar domicile requirements. The official subject-wise rows are shown; the printed grand-total UR cell in the notice is inconsistent with those rows.\n");
  }
  if (id === "-P8t12cCyUCmvtOJLX0f") {
    detailsRaw = detailsRaw
      .replace(/(Last Date to Apply:(?:<\/strong>)?\s*)21-01-2027(?:\s*\(Check official portal for final registration\/fee window\))?/g, "$1 22-01-2027 (online application deadline; fee payment deadline is 21-01-2027)")
      .replace(/(Last Date for Online Application Submission:(?:<\/strong>)?\s*)21-01-2027/g, "$1 22-01-2027");
  }
  if (id === "-P8t12cCyUCmvtOJLX0f") {
    detailsRaw = detailsRaw.replace(
      /submit the form on or before 21 January 2027/gi,
      "submit the form on or before 22 January 2027"
    );
  }
  if (id === "-P8t-mb1VHdCUoETwLnw") {
    detailsRaw = detailsRaw.replace(
      /(Last Date for Online Application & Fee Payment:)(?:<\/strong>|&lt;\/strong&gt;)?\s*22-01-2027(?:\s*\(Note: Check official fee gateway timeline carefully; complete payment by 21\/22 January 2027\))?/g,
      "Last Date for Online Fee Payment: 21-01-2027\nLast Date for Online Application Submission: 22-01-2027"
    );
  }
  if (id === "-P8ssiMsKgcLaacchub4") {
    detailsRaw = detailsRaw.replace(
      /Specific upper age limits, application fees \(if any\), and detailed selection stages are available in the general instructions section on the official BIADA recruitment portal\./i,
      "Maximum Age: 45 years as on 30-11-2026. BIADA employees receive 5 years of age relaxation. Application Fee: ₹1,000 (online, non-refundable)."
    );
  }
  if (id === "-P8stFNwXtHauafKOl39") {
    detailsRaw = detailsRaw.replace(
      /As per Bihar Social Welfare Department guidelines, the empanelment panel will include representation from the following categories\s*\(with 40% mandatory reservation for women across all groups\):/i,
      "The official notice lists the following representation categories, with 40% mandatory reservation for women across all groups:"
    );
    detailsRaw = detailsRaw.replace(
      /Unreserved \/ General:\s*35% \(14 Posts\)\s*/i,
      "The official notice does not specify a separate Unreserved/General percentage. "
    );
  }
  if (id === "-P8t1VcaAiJwcL1lITOx") {
    detailsRaw = detailsRaw
      .replace(/Assistant State Architectural Auditor/gi, "Assistant Government Questioned Document Examiner (Sandigdha Lekhya Parikshak)")
      .replace(/Postgraduate qualification in relevant subjects may also apply where applicable per notification\.?/i, "")
      .replace(/₹100\/- \(General \/ Applicable candidates; check official notification for category-specific fee and gateway charges\)\./i,
        "₹100/- examination fee per candidate, plus applicable bank charges. Additional ₹200/- biometric fee applies if Aadhaar number is not entered as identity proof.");
  }
  if (id === "-P8yKCu2v-HsnJbhljxu") {
    detailsRaw = detailsRaw.replace(
      /Medium: English or Hindi/g,
      "Medium: Hindi/English for all sections except Comprehension and Communication Skill, which will be tested in English only"
    );
  }
  if (id === "-P8sVqp4Cj9Pz9CsSLTv") {
    detailsRaw = detailsRaw
      .replace(/Vacancy Circular No\. 24\/26 \(D\)/g, "Vacancy Circular No. 25/26 (D)")
      .replace(/24\/26 \(D\) \(Dated 19-10-2026\)/g, "25/26 (D) (Dated 03-12-2026)")
      .replace(/for Guwahati/g, "at Gurugram, with possible posting anywhere in India or abroad as per requirement")
      .replace(/Place of Posting: Guwahati, Assam/g, "Location: Gurugram; posting may be anywhere in India or abroad as per requirement")
      .replace(/Extended Last Date to Apply:/g, "Last Date to Apply:")
      .replace(/The application deadline has been extended up to 16 January 2027\./g, "The application deadline is 16 January 2027.")
      .replace(/No application fee is required for this deputation recruitment\./g, "The official vacancy circular does not specify an application fee.");
  }
  // Apply the university's 02.12.2026 corrigendum to the two affected VDU
  // qualifications so an older approved record cannot publish superseded criteria.
  if (id === "-P8YaV4Oh92ji51sKAFC") {
    detailsRaw = detailsRaw
      .replace(/Assistant Professor\s*\(Computer Science\)\s*:\s*[^\n]+/gi,
        "Assistant Professor (Master of Computer Science): A Master's degree with at least 55% marks in the concerned subject, plus NET qualification or a Ph.D. in the concerned subject, as per official corrigendum dated 02.12.2026.")
      .replace(/Assistant Professor\s*\(MBA\)\s*:\s*[^\n]+/gi,
        "Assistant Professor (MBA): A Master's degree with at least 55% marks in the concerned subject, plus NET qualification or a Ph.D. in the concerned subject, as per official corrigendum dated 02.12.2026.");
  }
  const details = clean(detailsRaw);
  const structuredOverride = OFFICIAL_JOBPOSTING_OVERRIDES.get(id) || {};
  const salary = clean(structuredOverride.salary || job.salary);
  const apply = safeApply(overrides.applyUrl || job.applyUrl || job.apply);
  const last = lastDate(job, id);
  const expired = !!last && last < indiaToday;
  const applyVisible = !expired && !!apply;
  const applyLinkLabel = id === "-P9vhYKokO-St7yFjW_o"
    ? "Official Notification PDF"
    : clean(overrides.applyLinkLabel || "Apply Online");
  const officialJobLinkLabel = clean(overrides.officialJobLinkLabel || "Official Career Page");
  const officialWebsiteUrl = id === "-PALnEV2OGRWlfVQnQpf"
    ? safeOfficialLink(overrides.officialWebsiteUrl)
    : (safeOfficialLink(job.officialWebsiteUrl || job.officialWebsite) || safeOfficialLink(overrides.officialWebsiteUrl));
  const officialJobUrlSource = id === "-PALnEV2OGRWlfVQnQpf"
    ? safeOfficialLink(overrides.officialJobUrl)
    : (safeOfficialLink(job.officialJobUrl || job.officialCareerPageUrl || job.officialCareerUrl) || safeOfficialLink(overrides.officialJobUrl));
  // ANIIMS migrated its official recruitment notices to the new aniims.andamannicobar.gov.in domain in 2026.
  // Render the current official notice centre instead of the retired andssw1.and.nic.in URL.
  const officialJobUrl = id === "-PAAZ0fcEK5gqHVQnzDK"
    ? "https://orientalinsurance.org.in/Careers"
    : (id === "-P8sH4S0WS2zG2QC98B4" && /andssw1\.and\.nic\.in/i.test(officialJobUrlSource)
      ? "https://aniims.andamannicobar.gov.in/notices.html"
      : officialJobUrlSource);
  // A blank legacy override must never erase a URL manually saved in Firebase.
  const careerPageUrl = id === "-PALnEV2OGRWlfVQnQpf" ? "" : (safeOfficialLink(job.careerPageUrl || job.officialJobNoticeUrl || job.officialNoticeUrl) || safeOfficialLink(overrides.careerPageUrl));
  // The optional PDF field must point to a PDF file, not a homepage or notice listing.
  const notificationPdfUrl = id === "-P9vhYKokO-St7yFjW_o"
    ? "https://dmibhopal.mp.gov.in/uploads/events/b77c2b6dbf973b31c2c045cb321e6e81.pdf"
    : (safeOfficialPdfLink(job.notificationPdfUrl || job.officialNotificationPdfUrl || job.officialPdfUrl) || safeOfficialPdfLink(overrides.notificationPdfUrl));
  // Prefer the most general website label when two fields resolve to the same
  // destination, then keep only distinct career, notice and PDF destinations.
  // Do not hide manually entered official links just because their URL is also
  // used by Apply or another official field. Each field has its own user-facing label.
  const distinctOfficialWebsiteUrl = officialWebsiteUrl;
  const distinctOfficialJobUrl = officialJobUrl;
  // Suppress only an exact duplicate between Career and Notice; preserve all distinct manual URLs.
  const distinctCareerPageUrl = id === "-PAAZ0fcEK5gqHVQnzDK" ? "" : careerPageUrl;
  const distinctNotificationPdfUrl = notificationPdfUrl;
  const created = Number(job.createdAt);
  const posted = Number.isFinite(created) && created > 0 ? new Date(created).toISOString() : "";
  const url = SITE + "jobs/" + encodeURIComponent(id) + "/";
  // Keep useful job facts visible in search snippets, even for long recruitment titles.
  const qualification = clean(overrides.qualification || job.qualification || job.qualificationHi);
  const employmentTypeRaw = clean(structuredOverride.employmentType || job.employmentType || job.employment_type).toLowerCase();
  // Schema.org/Google accepts only its documented JobPosting employment enum values.
  // Keep unknown source wording visible elsewhere, but omit it from structured data.
  const employmentTypeAliases = new Map([
    ["full time", "FULL_TIME"], ["full-time", "FULL_TIME"], ["full_time", "FULL_TIME"],
    ["part time", "PART_TIME"], ["part-time", "PART_TIME"], ["part_time", "PART_TIME"],
    ["contract", "CONTRACTOR"], ["contractual", "CONTRACTOR"], ["contractor", "CONTRACTOR"],
    ["temporary", "TEMPORARY"], ["intern", "INTERN"], ["internship", "INTERN"],
    ["volunteer", "VOLUNTEER"], ["per diem", "PER_DIEM"], ["other", "OTHER"]
  ]);
  const employmentType = ["FULL_TIME", "PART_TIME", "CONTRACTOR", "TEMPORARY", "INTERN", "VOLUNTEER", "PER_DIEM", "OTHER"].includes(employmentTypeRaw.toUpperCase())
    ? employmentTypeRaw.toUpperCase()
    : (employmentTypeAliases.get(employmentTypeRaw) || "");
  // Keep snippets readable: truncate only at whole-word boundaries and never
  // leave a trailing ellipsis or a half word in the search description.
  const shorten = (value, limit) => {
    const text = clean(value);
    const clipped = text.length <= limit
      ? text
      : (text.slice(0, limit + 1).replace(/\s+\S*$/, "").trimEnd() || text.slice(0, limit).trimEnd());
    // Avoid search snippets and title tags ending in dangling prepositions,
    // conjunctions or separators after a whole-word truncation.
    return clipped
      .replace(/[\s&/|,:;–—-]+$/, "")
      .replace(/\s+(?:for|to|of|and|or|with|in|on|at|by|from|the|a|an|as|via)$/i, "")
      .trimEnd();
  };
  // Keep search snippets concise: omit parenthetical location qualifiers
  // while preserving the complete location on the job page and in JobPosting.
  const snippetLocation = location.replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
  const descParts = [
    (expired ? "Archived: " : "Apply: ") + shorten(title, 50),
    org ? "Org: " + shorten(org, 20) : "",
    snippetLocation ? "Location: " + shorten(snippetLocation, 28) : "",
    last ? "Last date: " + last : ""
  ].filter(Boolean);
  let desc = "";
  for (const part of descParts) {
    const candidate = desc ? desc + " | " + part : part;
    if (candidate.length <= 155) desc = candidate;
  }
  if (!desc) desc = "Free Job India recruitment update: " + shorten(title, 125);
  const paragraphs = formatDetails(detailsRaw || "Official notification details have not been provided.");
  const district = id === "-P8sVqp4Cj9Pz9CsSLTv" ? "Gurugram" : clean(job.districtName || job.district);
  const state = structuredOverride.addressRegion || (id === "-P8sVqp4Cj9Pz9CsSLTv" ? "Haryana" : clean(job.stateName || job.state));
  const jobLocation = Array.isArray(structuredOverride.jobLocations) && structuredOverride.jobLocations.length
    ? structuredOverride.jobLocations.map(addressLocality => ({
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality,
        ...(state ? { addressRegion: state } : {}),
        addressCountry: "IN"
      }
    }))
    : { "@type": "Place", address: {
      "@type": "PostalAddress",
      addressLocality: district || location,
      ...(state ? { addressRegion: state } : {}),
      addressCountry: "IN"
    } };
  // Structured-data descriptions use the same escaped HTML as the visible job details.
  const schema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title,
    description: paragraphs || `<p>${esc(title)}</p>`,
    hiringOrganization: { "@type": "Organization", name: org },
    identifier: { "@type": "PropertyValue", name: org, value: id },
    ...(employmentType ? { employmentType } : {}),
    jobLocation,
    // Keep free-text qualification in the visible job description; Google rich results
    // flags arbitrary strings here as invalid enum values. Emit this optional property
    // only after a future source provides a validated EducationalOccupationalCredential.
    ...(apply && structuredOverride.directApply !== false ? { directApply: true } : {}),
    url
  };
  if (posted) schema.datePosted = posted;
  if (last) schema.validThrough = last + "T23:59:00+05:30";
  // Emit machine-readable salary only from verified numeric notice facts.
  // Explicit ranges use minValue/maxValue; single unambiguous amounts retain value.
  const salaryRange = structuredOverride.salaryRange;
  if (salaryRange &&
      Number.isFinite(Number(salaryRange.minValue)) &&
      Number.isFinite(Number(salaryRange.maxValue)) &&
      Number(salaryRange.minValue) > 0 &&
      Number(salaryRange.maxValue) >= Number(salaryRange.minValue) &&
      ["HOUR", "DAY", "WEEK", "MONTH", "YEAR"].includes(String(salaryRange.unitText || "MONTH").toUpperCase())) {
    schema.baseSalary = {
      "@type": "MonetaryAmount",
      currency: "INR",
      value: {
        "@type": "QuantitativeValue",
        minValue: Number(salaryRange.minValue),
        maxValue: Number(salaryRange.maxValue),
        unitText: String(salaryRange.unitText || "MONTH").toUpperCase()
      }
    };
  } else {
    const salaryMatch = salary.match(/^\s*(?:₹|Rs\.?\s*)([\d,]+)\s*(?:\/\s*(month|year|hour))?\s*$/i);
    if (salaryMatch) {
      schema.baseSalary = {
        "@type": "MonetaryAmount",
        currency: "INR",
        value: {
          "@type": "QuantitativeValue",
          value: Number(salaryMatch[1].replace(/,/g, "")),
          unitText: (salaryMatch[2] || "MONTH").toUpperCase()
        }
      };
    }
  }
  if (apply && structuredOverride.directApply !== false) schema.directApply = true;
  // JobPosting markup needs a valid posting date; validThrough is added only when a closing date is known.
  // Google requires validThrough when a closing date is known; omit it when expiry is unknown or the job does not expire.
  const schemaAllowed = !!(title && org && location && detailsRaw && posted && !expired && !duplicateOf);
  const siteHeader = `
<div class="job-site-header">
  <div class="job-flag-strip" aria-hidden="true"></div>
  <header id="jobBrandArea" class="job-brand-header">
    <a class="job-brand-link" href="${SITE}" aria-label="Free Job India Home">
      <img src="${SITE}assets/free-job-india-logo.svg" width="76" height="76" alt="Free Job India logo">
      <span>FREE JOB INDIA</span>
    </a>
    <p>Latest Government &amp; Private Jobs | Admit Card | Results | Employment Updates</p>
    <div class="job-header-controls"><button id="jobThemeToggle" type="button">☾ Dark Mode</button><button id="jobEyeToggle" type="button" aria-pressed="false">👁 Eye Care</button><div class="job-language-links"><button type="button" data-job-lang="en">English</button><button type="button" data-job-lang="hi">हिंदी</button></div></div>
  </header>
  <nav class="job-category-nav" aria-label="Job categories">
    <a href="${SITE}?fjiCategory=Government">All India Govt Jobs</a>
    <a href="${SITE}?fjiCategory=State%20Government">State Govt Jobs</a>
    <a href="${SITE}?fjiCategory=Bank">Bank Jobs</a>
    <a href="${SITE}?fjiCategory=Teaching">Teaching Jobs</a>
    <a href="${SITE}?fjiCategory=Engineering">Engineering Jobs</a>
    <a href="${SITE}?fjiCategory=Railway">Railway Jobs</a>
    <a href="${SITE}?fjiCategory=Police%20Defence">Police/Defence Jobs</a>
    <a href="${SITE}career-guides.html">Career Guides / करियर गाइड</a>
  </nav>
  <nav class="job-qualification-nav" aria-label="Qualification-wise jobs">
    <strong>Qualification Jobs:</strong>
    <a href="${SITE}?fjiQualification=8th">8th Pass</a><a href="${SITE}?fjiQualification=10th">10th Pass</a><a href="${SITE}?fjiQualification=12th">12th Pass</a><a href="${SITE}?fjiQualification=Graduation">Graduation</a><a href="${SITE}?fjiQualification=BA">BA</a><a href="${SITE}?fjiQualification=BSc">BSc</a><a href="${SITE}?fjiQualification=BCom">BCom</a><a href="${SITE}?fjiQualification=ITI">ITI</a><a href="${SITE}?fjiQualification=Diploma">Diploma</a><a href="${SITE}?fjiQualification=BTech">BTech / BE</a><a href="${SITE}?fjiQualification=BEd">B.Ed</a><a href="${SITE}?fjiQualification=Postgraduate">Post Graduate</a><a href="${SITE}">All Jobs</a>
  </nav>
  <nav class="job-main-nav" aria-label="Main menu">
    <a href="${SITE}">Home</a><a href="${SITE}?fjiSection=Latest%20Jobs">Latest Jobs</a><a href="${SITE}?fjiSection=Admit%20Card">Admit Card</a><a href="${SITE}?fjiSection=Results">Results</a><a href="${SITE}?fjiSection=Answer%20Key">Answer Key</a><a href="${SITE}?fjiSection=Syllabus">Syllabus</a><a href="${SITE}?fjiSection=Exam%20Dates">Exam Dates</a><a href="${SITE}?fjiSection=Last%20Date%20Reminder">Last Date Reminder</a><a href="${SITE}?fjiSection=Jobs%20by%20Category">Jobs by Category</a><a href="${SITE}?fjiSection=Tools">Tools</a><a href="${SITE}?fjiSection=Job%20Archive">Job Archive</a><a href="${SITE}?fjiSection=Post%20Job">Post Job</a><a href="${SITE}?fjiSection=Admin">Admin</a>
  </nav>
  <section class="job-daily-banner" aria-label="Daily message">
    <div><strong>🌟 आज की प्रेरणा</strong><span>आज की मेहनत, कल की सफलता बनेगी।</span></div>
    <div id="jobFestivalGreeting" aria-live="polite"><span class="job-greeting-message">आपका दिन मंगलमय हो! मेहनत करते रहें, आगे बढ़ते रहें।</span></div>
  </section>
  <nav class="job-state-nav" aria-label="Jobs by state">
    ${["AN","AP","AR","AS","BR","CH","CG","DN","DL","GA","GJ","HR","HP","JK","JH","KA","KL","LA","LD","MH","MN","ML","MZ","NL","OD","PY","PB","RJ","SK","TN","TS","TR","UP","UK","WB","MP"].map(code => `<a href="${SITE}?fjiState=${code}">${code}</a>`).join("")}
  </nav>
</div>`;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(shorten(title, 68))} | Free Job India</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${duplicateOf ? "noindex,follow" : "index,follow,max-image-preview:large"}">
<!-- Google Analytics 4: basic measurement only; advertising signals disabled. -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-9BD370Z2PW"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-9BD370Z2PW', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  document.addEventListener('click', function(event) {
    const link = event.target && event.target.closest ? event.target.closest('a.job-apply-link') : null;
    if (!link) return;
    let applyUrl = '', linkDomain = 'unknown';
    try { applyUrl = new URL(link.href, window.location.href).href; linkDomain = new URL(applyUrl).hostname; } catch (_) {}
    const params = { job_id: link.dataset.jobId || '', job_title: link.dataset.jobTitle || '', link_domain: linkDomain, link_text: (link.textContent || '').trim().slice(0, 100) };
    gtag('event', 'job_apply_click', params);
  });
</script>
<link rel="canonical" href="${esc(duplicateOf || url)}">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Organization","@id":"${SITE}#organization","name":"Free Job India","url":"${SITE}","logo":{"@type":"ImageObject","url":"${SITE}assets/free-job-india-icon-192.png"},"founder":{"@type":"Person","name":"Rinu Behera"},"description":"Free Job India shares government and private job updates, recruitment notifications, admit cards, results and employment information across India."}
</script>\n<script src="${SITE}assets/js/site-preferences.js" defer></script>
<link rel="icon" type="image/png" sizes="192x192" href="${SITE}assets/free-job-india-icon-192.png">
<link rel="icon" type="image/svg+xml" href="${SITE}assets/free-job-india-logo.svg">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Free Job India">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(title)} | Free Job India">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${SITE}assets/free-job-india-social-card.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)} | Free Job India">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}assets/free-job-india-social-card.png">
${schemaAllowed ? '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, "\\u003c") + "</script>" : ""}
<style>
:root{font-family:Arial,sans-serif;color:#172033;background:#f5f7fa}
.job-site-header{background:#fff;border-bottom:1px solid #dce3eb}
.job-flag-strip{height:7px;background:linear-gradient(to bottom,#ff9933 0 33.33%,#fff 33.33% 66.66%,#138808 66.66% 100%)}
.job-brand-header{position:relative;text-align:center;padding:12px 14px 10px}
.job-brand-header.festival-logo-active .job-brand-link{display:inline-flex;padding:5px 16px;border-radius:18px;background:linear-gradient(120deg,var(--festival-bg),transparent 50%,var(--festival-bg));outline:2px solid var(--festival-border);outline-offset:2px;box-shadow:0 0 0 5px rgba(23,54,93,.07),0 5px 18px rgba(20,35,59,.10)}
.job-brand-header.festival-logo-active:before,.job-brand-header.festival-logo-active:after{position:absolute;top:5px;z-index:1;pointer-events:none;line-height:1}
.job-brand-header.festival-logo-active:before{content:attr(data-festival-emoji);right:calc(50% - 190px);font-size:24px}
.job-brand-header.festival-logo-active:after{content:"✦  ✧";left:calc(50% - 190px);font-size:17px;letter-spacing:5px;color:var(--festival-accent)}
.theme-dark .job-brand-header.festival-logo-active .job-brand-link{background:linear-gradient(120deg,#252c36,#1b2028,#252c36)}
.job-brand-link{gap:4px}.job-brand-link img{width:68px;height:68px}.job-header-controls{position:absolute;right:12px;top:10px;display:flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:flex-end}.job-header-controls button{border:1px solid #cbd5e1;border-radius:6px;padding:6px 8px;background:#17365d;color:#fff;font-size:11px;font-weight:700;cursor:pointer}.job-language-links{position:static;display:flex;gap:4px}.job-language-links button{background:#fff;color:#17365d}
.job-brand-link{display:flex;align-items:center;justify-content:center;gap:10px;text-decoration:none;color:#17365d;font-size:clamp(21px,4vw,32px);font-weight:800;letter-spacing:.4px}
.job-brand-link img{width:76px;height:76px;object-fit:contain}
.job-brand-header p{margin:4px 0 0;color:#475467;font-size:13px;font-weight:600}
.job-language-links{position:absolute;right:14px;top:12px;display:flex;gap:6px;font-size:12px}
.job-language-links a{color:#17365d;font-weight:700}.job-brand-link{gap:4px}.job-brand-link img{width:68px;height:68px}.job-language-links{position:static;display:flex;gap:4px}.job-language-links button{border:1px solid #cbd5e1;border-radius:6px;padding:6px 8px;background:#fff;color:#17365d;font-size:11px;font-weight:700;cursor:pointer}
.job-category-nav,.job-qualification-nav{display:flex;justify-content:center;align-items:center;gap:6px;flex-wrap:wrap;padding:8px 10px;background:#fff;border-bottom:1px solid #dce3eb}
.job-category-nav a,.job-qualification-nav a{display:inline-block;padding:7px 10px;border:1px solid #d7e1ec;border-radius:6px;background:#f8fafc;color:#174b87;text-decoration:none;font-size:12px;font-weight:700}
.job-qualification-nav{background:#f8fafc}
.job-qualification-nav strong{font-size:12px;color:#17365d}
.job-qualification-nav a{border-color:#cfe0d2;background:#f0f8f1;color:#17613a}
.job-main-nav{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;padding:7px;background:#17365d;border-top:4px solid #ff9933;border-bottom:4px solid #138808}
.job-main-nav a{display:block;text-align:center;padding:9px 4px;border-radius:5px;color:#fff;text-decoration:none;font-size:12px;font-weight:700}
.job-main-nav a:hover{background:#0e2746}
.job-daily-banner{max-width:1180px;margin:12px auto;padding:0 14px;display:grid;grid-template-columns:1fr 1fr;gap:10px}
.job-daily-banner>div{min-height:88px;border-radius:12px;padding:14px;background:linear-gradient(120deg,#fff7e8,#fff 55%,#edf8ef);border:1px solid #f3d6a8;text-align:center;display:flex;flex-direction:column;justify-content:center;gap:5px}
.job-daily-banner>div+div{background:linear-gradient(120deg,#fff0d9,#fff 48%,#e9f8e8);border-bottom:4px solid #138808}
.job-daily-banner strong{color:#17365d;font-size:14px}.job-daily-banner span{font-size:13px;color:#475467}.job-greeting-message{font-size:13px;color:#475467;font-weight:700}
.job-state-nav{display:flex;gap:4px;overflow-x:auto;white-space:nowrap;padding:7px 10px;background:#fff;border-bottom:1px solid #dce3eb}
.job-state-nav a{flex:0 0 auto;padding:5px 9px;background:#fff;color:#174b87;border:1px solid #c9d6e6;border-radius:5px;font-size:12px;font-weight:700;text-decoration:none}
.job-state-nav a:hover{background:#e9f5e8;border-color:#138808}
@media(max-width:650px){.job-brand-header{padding:58px 10px 10px}.job-brand-header.festival-logo-active .job-brand-link{padding:4px 9px}.job-brand-header.festival-logo-active:before{right:5px;top:5px;font-size:20px}.job-brand-header.festival-logo-active:after{left:5px;top:5px;font-size:14px}.job-brand-link{font-size:20px}.job-brand-link img{width:58px;height:58px}.job-header-controls{left:8px;right:8px;top:8px;justify-content:center}.job-language-links{position:static;justify-content:center;margin:0}.job-category-nav{display:flex;justify-content:center;flex-wrap:wrap}.job-category-nav a{text-align:center;padding:9px 4px}.job-qualification-nav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.job-qualification-nav strong{grid-column:1/-1;text-align:center}.job-qualification-nav a{text-align:center;padding:8px 3px;font-size:11px}.job-main-nav{grid-template-columns:repeat(2,minmax(0,1fr))}.job-daily-banner{grid-template-columns:1fr;padding:0 10px}.job-daily-banner>div{min-height:76px}}
.theme-dark{color-scheme:dark;background:#101318!important;color:#edf0f4!important}.theme-dark .job-site-header,.theme-dark .job-category-nav,.theme-dark .job-qualification-nav,.theme-dark .job-state-nav{background:#1b2028;border-color:#46505e}.theme-dark .job-site-header .job-brand-header{background:#1b2028!important;border-color:#46505e!important}.theme-dark .job-brand-link,.theme-dark .job-brand-header p,.theme-dark .job-qualification-nav strong,.theme-dark .job-greeting-message{color:#edf0f4}
/* Keep the shared brand name and subtitle readable in dark mode on every generated job page. */
html.theme-dark .job-site-header .job-brand-link,html.theme-dark .job-site-header .job-brand-link span{color:#fff!important;-webkit-text-fill-color:#fff!important;opacity:1!important;text-shadow:none!important}
html.theme-dark .job-site-header .job-brand-header>p{color:#e3e8ef!important;opacity:1!important}.theme-dark .job-category-nav a,.theme-dark .job-qualification-nav a,.theme-dark .job-state-nav a{background:#252c36;color:#e7eef8;border-color:#596579}.theme-dark .job{background:#1b2028;border-color:#46505e;color:#edf0f4}.theme-dark .job-head,.theme-dark .overview,.theme-dark .description,.theme-dark .overview-item{background:#252c36;border-color:#46505e;color:#edf0f4}.theme-dark .job h1,.theme-dark .overview h2,.theme-dark .description h2,.theme-dark .details .detail-heading{color:#edf0f4}.theme-dark .org,.theme-dark .muted,.theme-dark .location,.theme-dark .details,.theme-dark .overview-item span,.theme-dark .overview-item strong{color:#e3e8ef}.theme-dark footer{color:#cbd5e1}.eye-protection:after{content:"";position:fixed;inset:0;pointer-events:none;z-index:2147483000;background:rgba(255,177,74,.12)}*{box-sizing:border-box}.skip-to-content{position:absolute;left:8px;top:-60px;z-index:10000;padding:12px 16px;background:#fff;color:#17365d;border:2px solid #17365d;border-radius:6px;font-weight:bold}.skip-to-content:focus{top:8px}:focus-visible{outline:3px solid #ff9933!important;outline-offset:3px}body{margin:0}.flag{height:7px;background:linear-gradient(to bottom,#ff9933 0 33.33%,#fff 33.33% 66.66%,#138808 66.66%)}header{background:#fff;padding:18px;text-align:center;border-bottom:1px solid #dce3eb}header a{color:#17365d;text-decoration:none;font-size:25px;font-weight:bold}.job-brand{display:flex;align-items:center;justify-content:center;gap:10px}.job-brand img{width:58px;height:58px;object-fit:contain}.wrap{max-width:900px;margin:24px auto;padding:0 14px}.job{background:#fff;border:1px solid #dce3eb;border-radius:12px;padding:20px}.job-head{padding:20px;background:linear-gradient(135deg,#f4f8fc,#fff8ef);border:1px solid #dce3eb;border-top:5px solid #ff9933;border-radius:11px;margin-bottom:15px}.kicker{font-size:11px;letter-spacing:.8px;font-weight:800;color:#147044}.job h1{font-size:clamp(22px,4vw,30px);line-height:1.3;color:#17365d;margin:10px 0}.org{font-weight:bold;color:#17365d;font-size:16px}.muted{color:#667085}.location{margin:8px 0 12px}.status{display:inline-block;padding:6px 10px;border-radius:20px;font-size:11px;font-weight:800}.open{background:#e8f5e9;color:#176b38}.closed{background:#fff0ef;color:#b42318}.overview,.description{border:1px solid #dce3eb;border-radius:10px;padding:16px;margin:14px 0}.overview h2,.description h2{font-size:18px;margin:0 0 12px;color:#17365d}.overview-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.overview-item{padding:11px;border:1px solid #dce3eb;border-radius:8px;background:#f8fafc;min-width:0}.overview-item span{display:block;font-size:11px;color:#667085;margin-bottom:5px}.overview-item strong{display:block;font-size:14px;line-height:1.4;overflow-wrap:anywhere}.details{line-height:1.75;overflow-wrap:anywhere}.details .detail-heading{font-size:17px;color:#17365d;margin:20px 0 8px;padding-bottom:6px;border-bottom:1px solid #dce3eb}.details p{margin:0 0 12px}.details .detail-bullet{padding-left:4px}.applybar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:14px;background:#edf7f0;border:1px solid #b8dfc4;border-radius:10px;margin:14px 0}.apply{display:inline-block;background:#138808;color:#fff;padding:12px 18px;border-radius:7px;text-decoration:none;font-weight:bold}.apply-note{font-size:12px;color:#475467}
.official-links{margin:18px 0;padding:16px;background:#f8fafc;border:1px solid #d7e0ea;border-radius:12px}.official-link-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}.official-link{display:flex;flex-direction:column;gap:5px;padding:13px;border:1px solid #cbd5e1;border-radius:9px;background:#fff;color:#0752a4;text-decoration:none}.official-link strong{font-size:15px}.official-link span{font-size:13px;color:#475467}.official-link .official-link-host{font-size:11px;color:#667085;overflow-wrap:anywhere}.official-link:focus-visible{outline:3px solid #2563eb;outline-offset:2px}.notice{background:#fff4e5;padding:12px;border-radius:8px}.theme-dark .official-links{background:#1b2028;border-color:#46505e;color:#edf0f4}.theme-dark .official-link{background:#252c36;border-color:#596579;color:#a9cfff}.theme-dark .official-link span,.theme-dark .official-link .official-link-host{color:#d0d8e4}.eye-protection .official-links{background:#fff9e9;border-color:#e7d7b0}.eye-protection .official-link{background:#fffdf5;border-color:#e7d7b0;color:#174b87}.eye-protection .official-link span,.eye-protection .official-link .official-link-host{color:#62563e}.job-footer{border-top:1px solid #dce3eb;margin-top:16px;padding-top:14px}.job-footer p{margin:6px 0}
.site-footer{margin-top:30px;background:#17365d;color:#fff;border-top:3px solid #294f7e;text-align:left;padding:0}
.site-footer .footer-inner{max-width:1100px;margin:auto;padding:28px 20px;display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:24px}
.site-footer h3{font-size:16px;margin:0 0 12px;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,.22)}
.site-footer p{font-size:14px;line-height:1.7;margin:6px 0}
.site-footer a{color:#fff;text-decoration:none}.site-footer a:hover{text-decoration:underline}
.site-footer .fji-footer-brandline{display:flex;align-items:center;gap:8px;font-size:18px}
.site-footer .fji-mini-mark{width:38px;height:38px;object-fit:contain}
.site-footer .policy-links{display:flex;justify-content:flex-start;align-items:center;gap:8px;flex-wrap:wrap;margin:0;padding:4px 0}
.site-footer .policy-links a{font-size:11px}
.site-footer .footer-bottom{text-align:center;background:#0b2d57;padding:14px 12px;border-top:1px solid rgba(255,255,255,.15)}
.site-footer .footer-bottom p{font-size:12px;margin:4px}
.theme-dark .site-footer{background:#111d2c;border-color:#46505e}
@media(max-width:600px){.site-footer .footer-inner{grid-template-columns:minmax(0,1fr);padding:22px 16px;gap:18px}.site-footer .footer-inner>*{min-width:0;max-width:100%;overflow-wrap:anywhere}}
a{color:#0752a4}@media(max-width:600px){.job{padding:13px}.job-head{padding:15px}.overview,.description{padding:12px}.overview-grid{grid-template-columns:1fr 1fr}.overview-item{padding:9px}.overview-item strong{font-size:12px}}

/* Free Job India — premium festival treatment for generated job detail pages */
.job-daily-banner{max-width:1120px!important;margin:16px auto!important;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr)!important;gap:14px!important}
.job-daily-banner>div{min-height:112px!important;padding:19px 22px!important;border:1px solid #e4eaf1!important;border-radius:16px!important;background:linear-gradient(135deg,#fff,#f5f8fc)!important;box-shadow:0 9px 25px rgba(18,38,63,.07)!important;text-align:left!important;align-items:flex-start!important;justify-content:center!important}
.job-daily-banner>div:first-child{border-top:3px solid #d79a35!important}
.job-daily-banner>div:first-child strong{font-size:11px!important;letter-spacing:.08em!important;text-transform:uppercase!important;color:#9a6418!important}
.job-daily-banner>div:first-child span{font-size:17px!important;line-height:1.45!important;color:#183451!important;font-weight:750!important}
.job-daily-banner>div+div{position:relative!important;isolation:isolate!important;overflow:hidden!important;background:linear-gradient(115deg,#102944 0%,#173e5e 58%,#1d5660 100%)!important;border:1px solid rgba(222,184,112,.7)!important}
.job-daily-banner>div+div:before{content:""!important;position:absolute!important;width:170px!important;height:170px!important;right:-52px!important;top:-75px!important;border:1px solid rgba(255,255,255,.13)!important;border-radius:50%!important;box-shadow:0 0 0 17px rgba(255,255,255,.035),0 0 0 35px rgba(255,255,255,.025)!important;z-index:-1!important}
.job-daily-banner>div+div strong{font-size:clamp(17px,2vw,22px)!important;line-height:1.35!important;color:#fff!important;font-weight:800!important}
.job-daily-banner>div+div span,.job-daily-banner>div+div .job-greeting-message{font-size:13px!important;line-height:1.55!important;color:#e3edf5!important;font-weight:500!important}
.job-brand-header.festival-logo-active .job-brand-link{padding:5px 12px!important;border-radius:14px!important;background:linear-gradient(135deg,rgba(255,255,255,.94),rgba(248,244,232,.96))!important;outline:1px solid rgba(190,145,65,.55)!important;outline-offset:3px!important;box-shadow:0 5px 18px rgba(16,41,68,.08)!important}
.job-brand-header.festival-logo-active:before{content:none!important}
.job-brand-header.festival-logo-active:after{content:"NEW YEAR 2027"!important;top:3px!important;right:12px!important;left:auto!important;padding:4px 9px!important;border-radius:999px!important;background:#173e5e!important;color:#fff!important;font-size:9px!important;font-weight:800!important;letter-spacing:.12em!important;line-height:1.2!important}
.theme-dark .job-daily-banner>div:first-child{background:linear-gradient(135deg,#202a36,#1b2028)!important;border-color:#3a4656!important;border-top-color:#d5a24b!important}
.theme-dark .job-daily-banner>div:first-child strong{color:#f1c879!important}
.theme-dark .job-daily-banner>div:first-child span{color:#edf2f8!important}
.theme-dark .job-daily-banner>div+div{background:linear-gradient(115deg,#101d2d,#172d43 58%,#173f45)!important;border-color:#8d7549!important}
.theme-dark .job-brand-header.festival-logo-active .job-brand-link{background:linear-gradient(135deg,#252c36,#1b2028)!important}
.theme-dark .job-brand-header.festival-logo-active:after{background:#d6a84e!important;color:#142238!important}
.eye-protection .job-daily-banner>div:first-child{background:#fffaf0!important;border-color:#e8d9b7!important}
.eye-protection .job-daily-banner>div:first-child span{color:#28384b!important}
.eye-protection .job-daily-banner>div+div{background:linear-gradient(115deg,#24364a,#2e4b5c)!important}
@media(max-width:650px){.job-daily-banner{grid-template-columns:minmax(0,1fr)!important;gap:9px!important;margin:12px auto!important;padding:0 12px!important}.job-daily-banner>div{min-height:88px!important;padding:15px 17px!important;border-radius:14px!important}.job-daily-banner>div+div strong{font-size:18px!important}.job-daily-banner>div+div span{font-size:12px!important}.job-brand-header.festival-logo-active:after{top:4px!important;right:8px!important;font-size:8px!important}}

/* New Year 2027 — matching gold sparkle treatment on every generated job page */
.job-daily-banner.festival-active{gap:14px!important}
.job-daily-banner.festival-active>div:first-child{
 background:radial-gradient(circle at 12% 15%,rgba(255,205,92,.2),transparent 32%),linear-gradient(135deg,#fff8e8,#fff 55%,#f4f9ff)!important;
 border:1px solid #d9b45d!important;border-top:4px solid #e3ad3f!important;
 box-shadow:0 8px 24px rgba(113,76,17,.13)!important
}
.job-daily-banner.festival-active>div+div{
 background-color:#102b4b!important;
 background-image:radial-gradient(circle at 9% 22%,#ffe9a6 0 1px,transparent 2px),radial-gradient(circle at 20% 76%,rgba(255,255,255,.9) 0 1px,transparent 2px),radial-gradient(circle at 78% 20%,#ffd36e 0 1.5px,transparent 2.5px),radial-gradient(circle at 91% 72%,rgba(255,255,255,.85) 0 1px,transparent 2px),radial-gradient(ellipse at 88% 12%,rgba(38,151,160,.55),transparent 44%),linear-gradient(115deg,#102747 0%,#174d70 55%,#11656a 100%)!important;
 border:1px solid #e5bd67!important;border-bottom:4px solid #e7b84f!important;
 box-shadow:0 10px 28px rgba(11,35,65,.24),inset 0 0 0 1px rgba(255,255,255,.14)!important
}
.job-daily-banner.festival-active>div+div:after{content:"✦  ✧  ✦"!important;position:absolute!important;right:18px!important;top:10px!important;color:#ffdf8a!important;font-size:17px!important;letter-spacing:9px!important;text-shadow:0 0 12px rgba(255,218,132,.9)!important;pointer-events:none!important}
.job-daily-banner.festival-active>div+div strong{color:#fff8e7!important;font-size:clamp(19px,2.3vw,25px)!important;text-shadow:0 2px 14px rgba(255,205,104,.25)!important}
.job-daily-banner.festival-active>div+div span,.job-daily-banner.festival-active>div+div .job-greeting-message{color:#e9f5ff!important;font-size:14px!important}
.job-brand-header.festival-logo-active .job-brand-link{outline:2px solid #d9ad4f!important;outline-offset:4px!important;box-shadow:0 0 0 7px rgba(217,173,79,.15),0 7px 22px rgba(23,54,93,.16)!important}
@media(max-width:650px){.job-daily-banner.festival-active{gap:10px!important}.job-daily-banner.festival-active>div{min-height:104px!important;padding:16px 14px!important}.job-daily-banner.festival-active>div+div strong{font-size:19px!important}.job-daily-banner.festival-active>div+div span{font-size:12px!important}}
@media(prefers-reduced-motion:no-preference){.job-daily-banner.festival-active>div+div{animation:fjiJobNewYearGlow 4.5s ease-in-out infinite alternate}@keyframes fjiJobNewYearGlow{from{box-shadow:0 8px 22px rgba(11,35,65,.2)}to{box-shadow:0 10px 30px rgba(11,35,65,.28),0 0 18px rgba(231,184,79,.22)}}}
.theme-dark .job-daily-banner.festival-active>div:first-child{background:linear-gradient(135deg,#292a27,#222b34)!important;border-color:#9d8048!important}
.theme-dark .job-daily-banner.festival-active>div+div{background-color:#102b4b!important}
.eye-protection .job-daily-banner.festival-active>div+div{background-color:#102b4b!important}



/* Premium festival treatment on generated job detail pages. */
.job-daily-banner.festival-active{gap:14px!important;display:grid!important;visibility:visible!important;opacity:1!important;position:relative!important;z-index:4!important;isolation:isolate!important;clear:both!important}
.job-daily-banner.festival-active>div:first-child{background:radial-gradient(circle at 12% 15%,rgba(255,205,92,.2),transparent 32%),linear-gradient(135deg,#fff8e8,#fff 55%,#f4f9ff)!important;border:1px solid #d9b45d!important;border-top:4px solid #e3ad3f!important;box-shadow:0 8px 24px rgba(113,76,17,.13)!important}
.job-daily-banner.festival-active>div+div{position:relative!important;z-index:1!important;display:flex!important;visibility:visible!important;opacity:1!important;min-width:0!important;background-color:#102b4b!important;background-image:radial-gradient(circle at 9% 22%,#ffe9a6 0 1px,transparent 2px),radial-gradient(circle at 20% 76%,rgba(255,255,255,.9) 0 1px,transparent 2px),radial-gradient(circle at 78% 20%,#ffd36e 0 1.5px,transparent 2.5px),radial-gradient(circle at 91% 72%,rgba(255,255,255,.85) 0 1px,transparent 2px),radial-gradient(ellipse at 88% 12%,rgba(38,151,160,.55),transparent 44%),linear-gradient(115deg,#102747 0%,#174d70 55%,#11656a 100%)!important;border:1px solid #e5bd67!important;border-bottom:4px solid #e7b84f!important;box-shadow:0 10px 28px rgba(11,35,65,.24),inset 0 0 0 1px rgba(255,255,255,.14)!important}
.job-daily-banner.festival-active>div+div:after{content:"✦  ✧  ✦"!important;position:absolute!important;right:18px!important;top:10px!important;color:#ffdf8a!important;font-size:17px!important;letter-spacing:9px!important;text-shadow:0 0 12px rgba(255,218,132,.9)!important;pointer-events:none!important}
.job-daily-banner.festival-active>div+div strong{position:relative!important;z-index:2!important;display:block!important;color:#fff8e7!important;font-size:clamp(19px,2.3vw,25px)!important;text-shadow:0 2px 14px rgba(255,205,104,.25)!important}
.job-daily-banner.festival-active>div+div span{position:relative!important;z-index:2!important;display:block!important;color:#e9f5ff!important;font-size:14px!important}
.theme-dark .job-daily-banner.festival-active>div:first-child,.eye-protection .job-daily-banner.festival-active>div:first-child{background:linear-gradient(135deg,#292a27,#222b34)!important;border-color:#9d8048!important}
.theme-dark .job-daily-banner.festival-active>div+div,.eye-protection .job-daily-banner.festival-active>div+div{background-color:#102b4b!important;color:#fff8e7!important;border-color:#e5bd67!important}
.theme-dark .job-daily-banner.festival-active>div+div strong,.eye-protection .job-daily-banner.festival-active>div+div strong{color:#fff8e7!important}
.theme-dark .job-daily-banner.festival-active>div+div span,.eye-protection .job-daily-banner.festival-active>div+div span{color:#e9f5ff!important}
@media(max-width:650px){.job-daily-banner.festival-active{grid-template-columns:1fr!important;gap:10px!important}.job-daily-banner.festival-active>div{min-height:104px!important;padding:16px 14px!important}.job-daily-banner.festival-active>div+div strong{font-size:19px!important}.job-daily-banner.festival-active>div+div span{font-size:12px!important}}
@media(prefers-reduced-motion:no-preference){.job-daily-banner.festival-active>div+div{animation:fjiJobNewYearGlow 4.5s ease-in-out infinite alternate}@keyframes fjiJobNewYearGlow{from{box-shadow:0 8px 22px rgba(11,35,65,.2)}to{box-shadow:0 10px 30px rgba(11,35,65,.28),0 0 18px rgba(231,184,79,.22)}}}


/* Priority visibility: keep festival banner above theme widgets and readable in all modes. */
.job-daily-banner.festival-active{display:grid!important;grid-template-columns:1fr 1fr!important;position:relative!important;z-index:20!important;isolation:isolate!important;visibility:visible!important;opacity:1!important;overflow:visible!important;clear:both!important}
.job-daily-banner.festival-active>div{display:flex!important;visibility:visible!important;opacity:1!important;position:relative!important;z-index:1!important;min-width:0!important}
.job-daily-banner.festival-active #jobFestivalGreeting{display:flex!important;flex-direction:column!important;justify-content:center!important;visibility:visible!important;opacity:1!important;position:relative!important;z-index:2!important;min-width:0!important;overflow:visible!important}
.job-daily-banner.festival-active #jobFestivalGreeting strong,.job-daily-banner.festival-active #jobFestivalGreeting span{display:block!important;visibility:visible!important;opacity:1!important;position:relative!important;z-index:3!important}
.theme-dark .job-daily-banner.festival-active #jobFestivalGreeting,.eye-protection .job-daily-banner.festival-active #jobFestivalGreeting{background-color:#102b4b!important;color:#fff8e7!important;border:1px solid #e5bd67!important}
.theme-dark .job-daily-banner.festival-active #jobFestivalGreeting strong,.eye-protection .job-daily-banner.festival-active #jobFestivalGreeting strong{color:#fff8e7!important}
.theme-dark .job-daily-banner.festival-active #jobFestivalGreeting span,.eye-protection .job-daily-banner.festival-active #jobFestivalGreeting span{color:#e9f5ff!important}
@media(max-width:650px){.job-daily-banner.festival-active{grid-template-columns:1fr!important;gap:10px!important}.job-daily-banner.festival-active>div{min-height:104px!important;padding:16px 14px!important}}

/* FINAL MOBILE HEADER FIX: reserve a dedicated control row above the job-page brand. */
.job-brand-header{padding-top:58px!important}
.job-header-controls{
 position:absolute!important;top:8px!important;left:8px!important;right:8px!important;
 z-index:2147482500!important;display:flex!important;flex-wrap:wrap!important;
 align-items:center!important;justify-content:flex-start!important;text-align:left!important;gap:6px!important;
}
.job-header-controls button{
 display:inline-flex!important;align-items:center!important;justify-content:center!important;
 min-height:38px!important;margin:0!important;padding:7px 10px!important;
 border:1px solid #8da3bd!important;border-radius:9px!important;
 background:#17365d!important;color:#fff!important;font-size:12px!important;
 font-weight:800!important;line-height:1.15!important;white-space:nowrap!important;
 touch-action:manipulation!important;box-shadow:0 2px 7px rgba(0,0,0,.16)!important;
}
.job-language-links{position:static!important;display:flex!important;gap:5px!important}
.job-language-links button{background:#fff!important;color:#17365d!important;border-color:#cbd5e1!important}
.job-brand-link{position:relative!important;z-index:1!important}
@media(max-width:650px){
 .job-brand-header{padding:104px 9px 12px!important}
 .job-header-controls{top:7px!important;left:6px!important;right:6px!important;gap:5px!important}
 .job-header-controls button{min-height:40px!important;padding:7px 9px!important;font-size:11px!important}
}
.theme-dark .job-header-controls button{background:#263b56!important;color:#f7faff!important;border-color:#7188a5!important}
.eye-protection .job-header-controls button{background:#fff2dc!important;color:#50351d!important;border-color:#b77935!important}

</style>
<!-- Microsoft Clarity: visitor behaviour insights; project 1025omfda9s. -->
<script type="text/javascript">
if (new URLSearchParams(window.location.search).get("fji_lighthouse") !== "1") {
(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "1025omfda9s");
}
</script>
</head>
<body><a class="skip-to-content" href="#main-content">Skip to main content</a>${siteHeader}
<main id="main-content" class="wrap" tabindex="-1"><article class="job">
<header class="job-head"><span class="kicker">🇮🇳 FREE JOB INDIA · RECRUITMENT NOTIFICATION</span><h1>${esc(title)}</h1><p class="org">${esc(org)}</p><p class="location">📍 ${esc(location)}</p><span class="status ${expired?'closed':'open'}">${expired?'APPLICATION CLOSED':'APPLICATION DETAILS'}</span></header>
<section class="overview"><h2>Recruitment Overview</h2><div class="overview-grid">
<div class="overview-item"><span>Qualification</span><strong>${esc(qualification||'See official notification')}</strong></div>
<div class="overview-item"><span>Department / Sector</span><strong>${esc(clean(job.category||job.categoryHi)||'Not specified')}</strong></div>
<div class="overview-item"><span>Salary</span><strong>${esc(salary||'As per notification')}</strong></div>
<div class="overview-item"><span>Last Date</span><strong class="last-date">${esc(job.lastDateStatus === "awaited" || String(job.lastDate || "").trim().toUpperCase() === "TBA" ? "To be announced (Detailed notification awaited)" : (last || "Check notification"))}</strong></div>
</div></section>
${!expired&&apply?`<div class="applybar"><a class="apply job-apply-link" href="${esc(apply)}" data-job-id="${esc(id)}" data-job-title="${esc(title)}" target="_blank" rel="noopener noreferrer">${esc(applyLinkLabel)} ↗</a><span class="apply-note">Read the official notification before applying.</span></div>`:''}


${distinctOfficialWebsiteUrl||distinctOfficialJobUrl||distinctCareerPageUrl||distinctNotificationPdfUrl?'<section class="official-links"><h2>Official Recruitment Links / आधिकारिक लिंक</h2><div class="official-link-grid">'+
(distinctOfficialWebsiteUrl?'<a class="official-link job-apply-link" href="'+esc(distinctOfficialWebsiteUrl)+'" aria-label="Open official website at '+esc(officialLinkHost(officialWebsiteUrl))+'" data-job-id="'+esc(id)+'" data-job-title="'+esc(title)+'" target="_blank" rel="noopener noreferrer"><strong>Official Website</strong><span>Recruiting authority official website ↗</span><small class="official-link-host">Source website: '+esc(officialLinkHost(officialWebsiteUrl))+'</small></a>':'')+
(distinctOfficialJobUrl?'<a class="official-link job-apply-link" href="'+esc(distinctOfficialJobUrl)+'" aria-label="Open official recruitment website at '+esc(officialLinkHost(officialJobUrl))+'" data-job-id="'+esc(id)+'" data-job-title="'+esc(title)+'" target="_blank" rel="noopener noreferrer"><strong>'+esc(officialJobLinkLabel)+'</strong><span>संस्था का आधिकारिक करियर पेज ↗</span><small class="official-link-host">Source website: '+esc(officialLinkHost(officialJobUrl))+'</small></a>':'')+
(distinctCareerPageUrl?'<a class="official-link job-apply-link" href="'+esc(distinctCareerPageUrl)+'" aria-label="Open official notification page at '+esc(officialLinkHost(careerPageUrl))+'" data-job-id="'+esc(id)+'" data-job-title="'+esc(title)+'" target="_blank" rel="noopener noreferrer"><strong>Official Job Notice</strong><span>भर्ती की आधिकारिक सूचना ↗</span><small class="official-link-host">Source website: '+esc(officialLinkHost(careerPageUrl))+'</small></a>':'')+
(distinctNotificationPdfUrl?'<a class="official-link job-apply-link" href="'+esc(distinctNotificationPdfUrl)+'" aria-label="Open official notification PDF at '+esc(officialLinkHost(distinctNotificationPdfUrl))+'" data-job-id="'+esc(id)+'" data-job-title="'+esc(title)+'" target="_blank" rel="noopener noreferrer"><strong>Official Notification PDF</strong><span>मूल PDF देखें / डाउनलोड करें ↗</span><small class="official-link-host">PDF source: '+esc(officialLinkHost(distinctNotificationPdfUrl))+'</small></a>':'')+
'</div><p class="apply-note">Links open the recruiting authority website. Check the official notice before applying.</p></section>':''}
<section class="description"><h2>Detailed Recruitment Information</h2><div class="details">${paragraphs}</div></section>
${expired?'<p class="notice">इस भर्ती की अंतिम तिथि समाप्त हो चुकी है। आवेदन से पहले आधिकारिक वेबसाइट पर स्थिति जाँचें।</p>':''}
<div class="job-footer"><p class="muted">Job ID: ${esc(id)}</p><p><button type="button" id="shareJobBtn" style="padding:8px 12px;border:1px solid #d0d5dd;border-radius:8px;background:#fff;color:#174b87;font-weight:700;cursor:pointer">Share Job ↗</button> <a href="${SITE}">← Home / Free Job India</a></p></div>
</article></main>
<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand"><div class="fji-footer-brandline"><img class="fji-mini-mark" src="${SITE}assets/free-job-india-logo.svg" width="38" height="38" alt=""><strong>FREE JOB INDIA</strong></div><p>Government &amp; Private Job Updates, Admit Cards, Results and Career Resources.</p><p>🇮🇳 नौकरी की जानकारी सबके लिए</p></div>
    <div><h3>Website Team</h3><p><strong>Developer:</strong> Saroj Naik</p><p><strong>Director:</strong> Saroj Naik</p><p><strong>Founder:</strong> Rinu Behera</p></div>
    <div><h3>Contact &amp; Location</h3><p><strong>Current Location:</strong> Bhubaneswar, Odisha</p><p><strong>Home District:</strong> Bargarh, Odisha</p><p><a href="https://wa.me/918018733114" target="_blank" rel="noopener noreferrer">WhatsApp: 8018733114</a></p><p><a href="mailto:anytasker1998@gmail.com">Email: anytasker1998@gmail.com</a></p></div>
    <div><h3>Follow Us</h3><p><a href="https://www.instagram.com/sarojnaik175?bqrl=MTRnbzBqczVld3YxdA==" target="_blank" rel="noopener noreferrer">Instagram</a></p><p><a href="https://www.facebook.com/share/19qm1trZ8v/" target="_blank" rel="noopener noreferrer">Facebook</a></p><h3 style="margin-top:16px">Website Policies</h3><div class="policy-links"><a href="${SITE}">Home</a><span>·</span><a href="${SITE}about.html">About</a><span>·</span><a href="${SITE}contact.html">Contact</a><span>·</span><a href="${SITE}privacy-policy.html">Privacy Policy</a><span>·</span><a href="${SITE}disclaimer.html">Disclaimer</a><span>·</span><a href="${SITE}terms.html">Terms</a><span>·</span><a href="${SITE}cookies.html">Cookie Policy</a></div></div>
  </div>
  <div class="footer-bottom"><p>© 2026 Free Job India. All Rights Reserved.</p><p>Disclaimer: Please verify recruitment details on the official website.</p></div>
</footer>
<script>
(function(){
 const root=document.documentElement,theme=document.getElementById('jobThemeToggle'),eye=document.getElementById('jobEyeToggle');
 // Festival calendar matches the homepage and uses India Standard Time.
  const festivalParts=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const festivalPart=type=>festivalParts.find(item=>item.type===type)?.value||'';
  const festivalKey=festivalPart('year')+'-'+festivalPart('month')+'-'+festivalPart('day');
  const festivalMonthDay=festivalPart('month')+'-'+festivalPart('day');
  // Keep each festival visible for three India dates: day before, festival day, and day after.
  const festivalDateInfo=offset=>{const d=new Date(Date.UTC(Number(festivalPart('year')),Number(festivalPart('month'))-1,Number(festivalPart('day'))+offset)),k=d.toISOString().slice(0,10);return {key:k,monthDay:k.slice(5)};};
  const festivalWindow=[festivalDateInfo(-1),festivalDateInfo(0),festivalDateInfo(1)];
  const festivals={
   '2026-12-25':['🎄','क्रिसमस की हार्दिक शुभकामनाएँ!','आपके जीवन में प्रेम, शांति और खुशियाँ बनी रहें।','#e8f5e9','#138808','#16713a'],
   '2027-01-01':['🎉','नववर्ष 2027 की हार्दिक शुभकामनाएँ!','नया साल आपके सपनों को नई उड़ान दे।','#fff3d6','#f0a000','#a64b00'],
   '2027-01-14':['🌾','मकर संक्रांति और माघ बिहू की हार्दिक शुभकामनाएँ!','फसल, खुशहाली और नई ऊर्जा का उत्सव मंगलमय हो।','#fff0d9','#ff9933','#b45b00'],
   '2027-01-15':['🌞','पोंगल की हार्दिक शुभकामनाएँ!','फसल, खुशहाली और समृद्धि का उत्सव मंगलमय हो।','#fff4dc','#e4a11b','#9a5b00'],
   '2027-01-26':['🇮🇳','गणतंत्र दिवस की हार्दिक शुभकामनाएँ!','आइए, एक मजबूत और शिक्षित भारत का निर्माण करें।','#fff0e4','#138808','#17365d'],
   '2027-03-06':['🔱','महाशिवरात्रि की हार्दिक शुभकामनाएँ!','आपके जीवन में शांति, शक्ति और सद्भाव बना रहे।','#f0ebff','#7652b5','#49317c'],
   '2027-03-10':['🌙','ईद की हार्दिक शुभकामनाएँ!','आपके घर में अमन, खुशियाँ और बरकत रहे।','#e8f7ee','#138808','#176b3a'],
   '2027-03-23':['🎨','होली की हार्दिक शुभकामनाएँ!','रंगों का यह त्योहार आपके जीवन को खुशियों से भर दे।','#ffe8f1','#e83e8c','#9a245c'],
   '2027-04-07':['🌸','उगादी और नववर्ष की शुभकामनाएँ!','नई शुरुआत आपके लिए सफलता और समृद्धि लाए।','#fff0f5','#d65b91','#8a3158'],
   '2027-04-14':['🇮🇳','अंबेडकर जयंती, बैसाखी, विषु और तमिल नववर्ष की शुभकामनाएँ!','शिक्षा, समानता, नई शुरुआत और समृद्धि का उत्सव मंगलमय हो।','#eaf2ff','#2563eb','#17365d'],
   '2027-04-15':['🏹','राम नवमी और बोहाग बिहू की हार्दिक शुभकामनाएँ!','सत्य, साहस, नई फसल और असमिया नववर्ष का उत्सव मंगलमय हो।','#fff2dc','#ff9933','#9a4e00'],
   '2027-05-17':['🌙','ईद-उल-अजहा की शुभकामनाएँ!','त्याग, दया और भाईचारे का संदेश सब तक पहुँचे।','#e8f7ee','#138808','#176b3a'],
   '2027-07-05':['🚩','जगन्नाथ रथ यात्रा की हार्दिक शुभकामनाएँ!','जय जगन्नाथ! सभी के जीवन में मंगल और खुशहाली हो।','#fff1df','#d97706','#8a3d08'],
   '2027-08-15':['🇮🇳','स्वतंत्रता दिवस, ईद-ए-मिलाद और पारसी नववर्ष की शुभकामनाएँ!','गर्व से कहें — जय हिंद, जय भारत! देश में अमन और भाईचारा बना रहे।','#fff0e4','#138808','#17365d'],
   '2027-08-25':['🦚','जन्माष्टमी की हार्दिक शुभकामनाएँ!','श्रीकृष्ण की कृपा से जीवन में प्रेम और आनंद बना रहे।','#eef5ff','#3b82f6','#174b87'],
   '2027-09-04':['🐘','गणेश चतुर्थी की हार्दिक शुभकामनाएँ!','गणपति बप्पा आपके सभी शुभ कार्य सफल करें।','#fff0df','#e58a16','#934c00'],
   '2027-10-02':['🕊️','गांधी जयंती पर शुभकामनाएँ!','सत्य और अहिंसा के मार्ग पर आगे बढ़ें।','#f2f7ed','#138808','#23613b'],
   '2027-10-09':['🏹','दशहरा की हार्दिक शुभकामनाएँ!','अच्छाई की हमेशा बुराई पर जीत हो।','#fff0df','#ff9933','#9a4e00'],
   '2027-10-29':['🪔','दीपावली की हार्दिक शुभकामनाएँ!','आपके घर-आँगन में सुख, समृद्धि और रोशनी आए। शुभ दीपावली!','#fff1cc','#f59e0b','#a34b00'],
   '2027-11-14':['🙏','गुरु नानक जयंती की शुभकामनाएँ!','सेवा, समानता और प्रेम का संदेश फैलाएँ।','#eef6ff','#2563eb','#17365d'],
   '2027-12-25':['🎄','क्रिसमस की हार्दिक शुभकामनाएँ!','आपके जीवन में प्रेम, शांति और खुशियाँ बनी रहें।','#e8f5e9','#138808','#16713a'],
  '2027-01-13':['🔥','लोहड़ी की हार्दिक शुभकामनाएँ!','फसल, खुशहाली और एकता का यह पर्व मंगलमय हो।','#fff0d9','#ff9933','#9a4e00'],
  '2027-02-11':['🌼','बसंत पंचमी की हार्दिक शुभकामनाएँ!','ज्ञान, कला और नई शुरुआत का उत्सव मंगलमय हो।','#fff8d8','#e0a000','#8a5b00'],
  '2027-03-22':['🔥','होलिका दहन और डोल जात्रा की शुभकामनाएँ!','बुराई पर अच्छाई की जीत और प्रेम का संदेश फैले।','#fff0df','#ff9933','#9a4e00'],
  '2027-03-26':['✝️','गुड फ्राइडे की शुभकामनाएँ!','करुणा, क्षमा और शांति का संदेश सबके जीवन में रहे।','#f0f2f7','#52627a','#27364a'],
  '2027-03-28':['🐣','ईस्टर की हार्दिक शुभकामनाएँ!','आशा, प्रेम और नई शुरुआत का संदेश आपके साथ रहे।','#fff4e8','#d97706','#8a3d08'],
  '2027-04-07':['🌸','चैत्र नवरात्रि, उगादी, गुड़ी पड़वा और चेती चांद की शुभकामनाएँ!','भारतीय नववर्ष और नई शुरुआत आपके जीवन में सुख-समृद्धि लाए।','#fff0f5','#d65b91','#8a3158'],
  '2027-04-19':['🙏','महावीर जयंती की शुभकामनाएँ!','अहिंसा, सत्य और करुणा के मार्ग पर आगे बढ़ें।','#f2f7ed','#138808','#23613b'],
  '2027-05-01':['🤝','मजदूर दिवस की शुभकामनाएँ!','हर श्रमिक के सम्मान, सुरक्षा और उज्ज्वल भविष्य की कामना।','#eef6ff','#2563eb','#17365d'],
  '2027-05-09':['📚','रवीन्द्रनाथ टैगोर जयंती पर नमन!','साहित्य, शिक्षा और मानवता की प्रेरणा सदैव बनी रहे।','#eef6ff','#2563eb','#17365d'],
  '2027-05-20':['☸️','बुद्ध पूर्णिमा की हार्दिक शुभकामनाएँ!','शांति, करुणा और सद्भाव का प्रकाश सबके जीवन में फैले।','#f2f7ed','#138808','#23613b'],
  '2027-06-16':['🌙','मुहर्रम के अवसर पर शांति और सद्भाव की शुभकामनाएँ।','त्याग, धैर्य और इंसानियत का संदेश सब तक पहुँचे।','#e8f7ee','#138808','#176b3a'],
  '2027-08-17':['🧵','रक्षाबंधन की हार्दिक शुभकामनाएँ!','प्यार, विश्वास और भाई-बहन का बंधन हमेशा मजबूत रहे।','#fff0f5','#d65b91','#8a3158'],
  '2027-09-12':['🌼','ओणम की हार्दिक शुभकामनाएँ!','केरल की समृद्ध परंपरा और खुशहाली का यह पर्व मंगलमय हो।','#fff4dc','#e4a11b','#9a5b00'],
  '2027-09-30':['🌺','शारदीय नवरात्रि की हार्दिक शुभकामनाएँ!','माँ दुर्गा की आराधना, शक्ति और भक्ति का पर्व मंगलमय हो।','#fff0f5','#d65b91','#8a3158'],
  '2027-10-05':['🌺','दुर्गा पूजा उत्सव की शुभकामनाएँ!','भक्ति, शक्ति और सांस्कृतिक एकता का यह पर्व मंगलमय हो।','#fff0f5','#d65b91','#8a3158'],
  '2027-10-06':['🌺','दुर्गा पूजा महासप्तमी की शुभकामनाएँ!','माँ दुर्गा सबको शक्ति और सुख प्रदान करें।','#fff0f5','#d65b91','#8a3158'],
  '2027-10-07':['🔱','दुर्गा महाअष्टमी की हार्दिक शुभकामनाएँ!','माँ दुर्गा सबको शक्ति, साहस और सुख प्रदान करें।','#fff0f5','#d65b91','#8a3158'],
  '2027-10-08':['🙏','दुर्गा महानवमी की हार्दिक शुभकामनाएँ!','माँ दुर्गा की कृपा सभी पर बनी रहे।','#fff0f5','#d65b91','#8a3158'],
  '2027-10-18':['🌙','करवा चौथ की शुभकामनाएँ!','प्रेम, विश्वास और सुखी जीवन की मंगलकामनाएँ।','#fff0f5','#d65b91','#8a3158'],
  '2027-10-28':['🪔','नरक चतुर्दशी की शुभकामनाएँ!','प्रकाश और सकारात्मकता आपके जीवन में बनी रहे।','#fff1cc','#f59e0b','#a34b00'],
  '2027-10-30':['🪔','गोवर्धन पूजा की हार्दिक शुभकामनाएँ!','प्रकृति, अन्न और समृद्धि के प्रति आभार का पर्व मंगलमय हो।','#fff1cc','#f59e0b','#a34b00'],
  '2027-10-31':['🌸','भाई दूज की हार्दिक शुभकामनाएँ!','भाई-बहन का स्नेह और विश्वास हमेशा बना रहे।','#fff0f5','#d65b91','#8a3158'],
  '2027-11-04':['☀️','छठ पूजा की हार्दिक शुभकामनाएँ!','सूर्य उपासना का यह पावन पर्व सुख, स्वास्थ्य और समृद्धि लाए।','#fff4dc','#e4a11b','#9a5b00'],
  '2027-11-24':['🕊️','गुरु तेग बहादुर जी के शहीदी दिवस पर नमन!','साहस, त्याग और धार्मिक स्वतंत्रता के आदर्शों को याद करें।','#eef6ff','#2563eb','#17365d'],
  };
  const recurringFestivals={
   '01-01':['🎉','नववर्ष की हार्दिक शुभकामनाएँ!','नया साल आपके सपनों को नई उड़ान दे।','#fff3d6','#f0a000','#a64b00'],
   '01-26':['🇮🇳','गणतंत्र दिवस की हार्दिक शुभकामनाएँ!','आइए, एक मजबूत और शिक्षित भारत का निर्माण करें।','#fff0e4','#138808','#17365d'],
   '08-15':['🇮🇳','स्वतंत्रता दिवस की हार्दिक शुभकामनाएँ!','गर्व से कहें — जय हिंद, जय भारत!','#fff0e4','#138808','#17365d'],
   '10-02':['🕊️','गांधी जयंती पर शुभकामनाएँ!','सत्य और अहिंसा के मार्ग पर आगे बढ़ें।','#f2f7ed','#138808','#23613b'],
   '12-25':['🎄','क्रिसमस की हार्दिक शुभकामनाएँ!','आपके जीवन में प्रेम, शांति और खुशियाँ बनी रहें।','#e8f5e9','#138808','#16713a']
  };
  // Show a greeting throughout the three-day festival window.
  const festivalEntries=festivalWindow.map(d=>festivals[d.key]||recurringFestivals[d.monthDay]).filter(Boolean);
  const uniqueFestivalEntries=[...new Set(festivalEntries)];
  const festival=uniqueFestivalEntries.length
   ? [uniqueFestivalEntries.map(x=>x[0]).join(' '),uniqueFestivalEntries.map(x=>x[1]).join(' | '),uniqueFestivalEntries.map(x=>x[2]).join(' '),uniqueFestivalEntries[0][3],uniqueFestivalEntries[0][4],uniqueFestivalEntries[0][5]]
   : null;
  const banner=document.querySelector('.job-daily-banner');if(banner)banner.classList.toggle('festival-active',Boolean(festival));
  const brand=document.getElementById('jobBrandArea'),greeting=document.getElementById('jobFestivalGreeting');
  if(brand){
   brand.classList.toggle('festival-logo-active',Boolean(festival));
   if(festival){
    brand.dataset.festivalEmoji=festival[0];
    brand.style.setProperty('--festival-bg',festival[3]);
    brand.style.setProperty('--festival-border',festival[4]);
    brand.style.setProperty('--festival-accent',festival[5]);
   }else{
    delete brand.dataset.festivalEmoji;
    brand.style.removeProperty('--festival-bg');brand.style.removeProperty('--festival-border');brand.style.removeProperty('--festival-accent');
   }
  }
  if(greeting&&festival)greeting.innerHTML='<strong>'+festival[1]+'</strong><span class="job-greeting-message">'+festival[2]+'</span>';
  const langKey='fji-language';
 let lang='en';try{lang=localStorage.getItem(langKey)||'en'}catch(e){}
 const displayMode=()=>{try{return localStorage.getItem('fji-display-mode')||(localStorage.getItem('fji-eye-protection')==='on'?'eye':localStorage.getItem('fji-theme')==='dark'?'dark':'light')}catch(e){return 'light'}};
 const syncMode=()=>{const mode=displayMode();root.classList.toggle('theme-dark',mode==='dark');root.classList.toggle('eye-protection',mode==='eye');if(theme){theme.textContent=mode==='dark'?'☀ Light Mode':'☾ Dark Mode';theme.setAttribute('aria-pressed',String(mode==='dark'));}if(eye){eye.textContent=mode==='eye'?'👁 Eye Care On':'👁 Eye Care';eye.setAttribute('aria-pressed',String(mode==='eye'));}};
 syncMode();
 if(typeof window.gtag==='function')window.gtag('event','job_view',{job_id:'${esc(id)}',job_title:'${esc(title)}'});
 const shareButton=document.getElementById('shareJobBtn');
 if(shareButton)shareButton.addEventListener('click',async()=>{
  if(typeof window.gtag==='function')window.gtag('event','share_click',{job_id:'${esc(id)}',job_title:'${esc(title)}'});
  try{if(navigator.share){await navigator.share({title:'${esc(title)}',text:'Free Job India recruitment update',url:location.href});}
  else if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(location.href);alert('Job link copied!');}
  else{window.prompt('Copy this job link:',location.href);}}
  catch(error){if(error&&error.name!=='AbortError')alert('Share नहीं हो सका। इस लिंक को कॉपी करें।');}
 });
 if(theme)theme.addEventListener('click',()=>{const mode=displayMode()==='dark'?'light':'dark';try{localStorage.setItem('fji-display-mode',mode);localStorage.setItem('fji-theme',mode);localStorage.setItem('fji-eye-protection','off')}catch(e){}syncMode();});
 if(eye)eye.addEventListener('click',()=>{const mode=displayMode()==='eye'?'light':'eye';try{localStorage.setItem('fji-display-mode',mode);localStorage.setItem('fji-theme','light');localStorage.setItem('fji-eye-protection',mode==='eye'?'on':'off')}catch(e){}syncMode();});
 window.addEventListener('storage',e=>{if(['fji-display-mode','fji-theme','fji-eye-protection'].includes(e.key))syncMode();});
 const categories={en:['All India Govt Jobs','State Govt Jobs','Bank Jobs','Teaching Jobs','Engineering Jobs','Railway Jobs','Police/Defence Jobs','Career Guides / करियर गाइड'],hi:['अखिल भारतीय सरकारी नौकरियाँ','राज्य सरकारी नौकरियाँ','बैंक नौकरियाँ','शिक्षण नौकरियाँ','इंजीनियरिंग नौकरियाँ','रेलवे नौकरियाँ','पुलिस/रक्षा नौकरियाँ','करियर गाइड']};
 const qualifications={en:['Qualification Jobs:','8th Pass','10th Pass','12th Pass','Graduation','BA','BSc','BCom','ITI','Diploma','BTech / BE','B.Ed','Post Graduate','All Jobs'],hi:['योग्यता के अनुसार नौकरियाँ:','8वीं पास','10वीं पास','12वीं पास','स्नातक','कला स्नातक','विज्ञान स्नातक','वाणिज्य स्नातक','आईटीआई','डिप्लोमा','बीटेक / बीई','बी.एड.','स्नातकोत्तर','सभी नौकरियाँ']};
 const main={en:['Home','Latest Jobs','Admit Card','Results','Answer Key','Syllabus','Exam Dates','Last Date Reminder','Jobs by Category','Tools','Job Archive','Post Job','Admin'],hi:['होम','नवीनतम नौकरियाँ','एडमिट कार्ड','रिजल्ट','उत्तर कुंजी','सिलेबस','परीक्षा तिथि','अंतिम तिथि रिमाइंडर','श्रेणी के अनुसार नौकरी','टूल्स','नौकरी संग्रह','नौकरी पोस्ट करें','एडमिन']};
 function language(code){lang=code;try{localStorage.setItem('fji-language',code)}catch(e){}root.lang=code;
  document.querySelectorAll('.job-category-nav a').forEach((el,i)=>el.textContent=categories[code][i]||el.textContent);
  document.querySelectorAll('.job-qualification-nav>*').forEach((el,i)=>el.textContent=qualifications[code][i]||el.textContent);
  document.querySelectorAll('.job-main-nav a').forEach((el,i)=>el.textContent=main[code][i]||el.textContent);
  const tagline=document.querySelector('.job-brand-header p');if(tagline)tagline.textContent=code==='hi'?'नवीनतम सरकारी और निजी नौकरियाँ | एडमिट कार्ड | रिजल्ट | रोजगार अपडेट':'Latest Government & Private Jobs | Admit Card | Results | Employment Updates';
  document.querySelectorAll('[data-job-lang]').forEach(el=>el.style.fontWeight=el.dataset.jobLang===code?'800':'600');
  const daily=document.querySelector('.job-daily-banner>div:first-child');if(daily){daily.innerHTML=code==='hi'?'<strong>🌟 आज की प्रेरणा</strong><span>आज की मेहनत, कल की सफलता बनेगी।</span>':'<strong>🌟 Today’s Motivation</strong><span>Today’s effort builds tomorrow’s success.</span>';}
 }
 document.querySelectorAll('[data-job-lang]').forEach(el=>el.addEventListener('click',()=>language(el.dataset.jobLang)));
  language(lang);
 window.addEventListener('storage',event=>{if(event.key==='fji-language'&&['en','hi'].includes(event.newValue)&&event.newValue!==lang)language(event.newValue);});
})();
</script></body></html>`;
  return { url, html, expired, schemaAllowed, title };
}

const entries = Object.entries(jobs).filter(([id, job]) =>
  /^[A-Za-z0-9_-]+$/.test(id) && job && typeof job === "object" && !Array.isArray(job)
);
if (!entries.length) throw new Error("No valid approved job records found; refusing to replace jobs-sitemap.xml.");

// Keep the oldest record as the canonical SEO page when the same recruitment
// was submitted more than once. Firebase records are not changed or deleted.
const orderedEntries = [...entries].sort((a, b) =>
  (Number(a[1].createdAt) || 0) - (Number(b[1].createdAt) || 0)
);
const canonicalByKey = new Map();
const canonicalByAdvertisement = new Map();
const duplicateOfById = new Map();
function advertisementKey(job) {
  const details = [job.details, job.detailsHi].filter(Boolean).join(" ");
  const ad = details.match(/(?:advertisement\s*(?:number|no\.?)?|advt\.?\s*no\.?)\s*[:#-]?\s*([A-Z0-9][A-Z0-9/_-]{2,})/i)?.[1]?.toUpperCase();
  const total = details.match(/total\s+(?:vacancies|posts)\s*[:(]?\s*(\d{1,5})/i)?.[1];
  let host = "";
  try { host = new URL(safeApply(job.applyUrl || job.apply)).hostname.toLowerCase().replace(/^www\./, ""); } catch {}
  // A notice number, official destination and total vacancy count together
  // provide a stronger identity than title wording alone.
  return ad && total && host ? [ad, host, total].join("|") : "";
}
for (const [id, job] of orderedEntries) {
  const parts = [
    clean(job.title).toLowerCase(),
    clean(job.org).toLowerCase(),
    clean(job.location).toLowerCase(),
    lastDate(job, id),
    safeApply(job.applyUrl || job.apply)
  ];
  if (!parts[0] || !parts[1] || !parts[2]) continue;
  const exactKey = parts.join("|");
  const adKey = advertisementKey(job);
  const originalId = canonicalByKey.get(exactKey) || (adKey ? canonicalByAdvertisement.get(adKey) : "");
  if (originalId) {
    duplicateOfById.set(id, SITE + "jobs/" + encodeURIComponent(originalId) + "/");
  } else {
    canonicalByKey.set(exactKey, id);
    if (adKey) canonicalByAdvertisement.set(adKey, id);
  }
}

// These record pairs were manually verified against their respective
// official recruitment notices. Keep the more complete record as canonical;
// retain duplicate records but mark them noindex without deleting source data.
const verifiedDuplicatePairs = new Map([
  ["-P8Yh4tP54uMGXKHjz83", "-P8YaV4Oh92ji51sKAFC"],
  ["-P7gPNnVcfOA2aJd0_Fs", "-P8E-BlMU4RbGrcWn6qI"],
  ["-P7gQqNG7qnM1iOK5Vmt", "-P7W6AfWr_5bNxfPYU9b"]
]);
for (const [duplicateId, primaryId] of verifiedDuplicatePairs) {
  if (entries.some(([id]) => id === duplicateId) && entries.some(([id]) => id === primaryId)) {
    duplicateOfById.set(duplicateId, SITE + "jobs/" + encodeURIComponent(primaryId) + "/");
  }
}

const urls = [];
const expiredIds = new Set();
for (const [id, job] of entries) {
  const page = pageFor(id, job, duplicateOfById.get(id) || "");
  const dir = path.join("jobs", id);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), page.html, "utf8");
  // Keep canonical job detail pages discoverable as archive pages after the application deadline too. Expired pages omit JobPosting schema and the Apply button; duplicate pages remain noindex.
  // Expiry changes the rendered page (closed status, no Apply button, no JobPosting schema).
  // Reflect that actual page change in sitemap lastmod on the day it expires.
  const explicitLastmod = validIsoDate(OFFICIAL_LASTMOD_OVERRIDES.get(id));
  const lastmodValue = Number(job.updatedAt) || Number(job.createdAt);
  const dynamicLastmod = Number.isFinite(lastmodValue) && lastmodValue > 0
    ? new Date(lastmodValue).toISOString().slice(0,10)
    : "";
  // Keep the newest real update: a later automatic official-link correction
  // must supersede an older hand-maintained sitemap lastmod override.
  const latestLastmod = [explicitLastmod, dynamicLastmod].filter(Boolean).sort().pop() || "";
  const lastmod = page.expired ? indiaToday : latestLastmod;
  if (page.expired) expiredIds.add(id);
  if (!duplicateOfById.has(id) && !page.expired) urls.push({ url: page.url, lastmod });
}
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(x => `  <url><loc>${esc(x.url)}</loc>${x.lastmod ? `<lastmod>${x.lastmod}</lastmod>` : ""}</url>`),
  '</urlset>', ''
].join("\n");
const previousJobsSitemap = await readFile("jobs-sitemap.xml", "utf8").catch(() => "");
await writeFile("jobs-sitemap.xml", sitemap, "utf8");

// Keep the sitemap-index lastmod synchronized with the actual child sitemap
// content change. Avoid touching sitemap.xml on no-op scheduled runs.
if (previousJobsSitemap !== sitemap) {
  const indexPath = "sitemap.xml";
  const indexText = await readFile(indexPath, "utf8");
  const jobsSitemapUrl = SITE + "jobs-sitemap.xml";
  const escapedUrl = jobsSitemapUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const entryPattern = new RegExp(
    `(<sitemap>\\s*<loc>${escapedUrl}<\\/loc>)(?:\\s*<lastmod>[^<]*<\\/lastmod>)?(\\s*<\\/sitemap>)`,
    "g"
  );
  const matches = [...indexText.matchAll(entryPattern)];
  if (matches.length !== 1) {
    throw new Error(`Expected exactly one ${jobsSitemapUrl} entry in sitemap.xml; found ${matches.length}.`);
  }
  const updatedIndex = indexText.replace(entryPattern, `$1<lastmod>${new Date().toISOString()}</lastmod>$2`);
  await writeFile(indexPath, updatedIndex, "utf8");
}

const directoryJobs = entries
  .filter(([id, job]) => !duplicateOfById.has(id) && clean(job.title))
  .sort((a, b) => (Number(b[1].approvedAt) || Number(b[1].createdAt) || 0) - (Number(a[1].approvedAt) || Number(a[1].createdAt) || 0));
await writeFile("approved-jobs-snapshot.json", JSON.stringify({
  generatedAt: new Date().toISOString(),
  jobs: directoryJobs.map(([id, job]) => ({ id, job }))
}) + "\n", "utf8");
const directoryStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "All Government & Private Job Listings | Free Job India",
  "url": SITE + "jobs/",
  "description": "Latest government and private jobs in India. Check eligibility, qualifications, dates and official notices, then apply online with Free Job India.",
  "isPartOf": { "@type": "WebSite", "name": "Free Job India", "url": SITE },
  "mainEntity": {
    "@type": "ItemList",
    "itemListOrder": "https://schema.org/ItemListOrderDescending",
    "numberOfItems": directoryJobs.length,
    "itemListElement": directoryJobs.map(([id, job], index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": clean(job.title),
      "url": SITE + "jobs/" + encodeURIComponent(id) + "/"
    }))
  }
};
// Escape HTML-significant characters before embedding JSON-LD in a script element.
const directoryStructuredDataJson = JSON.stringify(directoryStructuredData)
  .replace(/</g, "\\u003c")
  .replace(/>/g, "\\u003e")
  .replace(/&/g, "\\u0026");
const directoryItems = directoryJobs.map(([id, job]) => {
  const title = esc(clean(job.title));
  const org = esc(clean(job.org));
  const location = esc(clean(job.location));
  const date = esc(lastDate(job, id));
  const href = SITE + "jobs/" + encodeURIComponent(id) + "/";
  return `<li><a href="${esc(href)}">${title}</a><p>${org}${location ? " · " + location : ""}${date ? " · Last date: " + date : ""}</p></li>`;
}).join("\n");
const jobsDirectoryHtml = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>All Government & Private Job Listings | Free Job India</title>
<meta name="description" content="Latest government and private jobs in India. Check eligibility, qualifications, dates and official notices, then apply online with Free Job India.">
<script type="application/ld+json">${directoryStructuredDataJson}</script>
<meta name="robots" content="index,follow"><link rel="canonical" href="${SITE}jobs/">\n<link rel="icon" type="image/svg+xml" href="${SITE}assets/free-job-india-logo.svg"><link rel="icon" type="image/png" sizes="192x192" href="${SITE}assets/free-job-india-icon-192.png"><link rel="apple-touch-icon" sizes="192x192" href="${SITE}assets/free-job-india-icon-192.png"><meta name="theme-color" content="#17365d">\n<style>*{box-sizing:border-box}body{font:16px/1.6 Arial,sans-serif;max-width:900px;margin:24px auto;padding:0 16px;color:#172033}.site-brand{display:flex;align-items:center;gap:10px;padding:10px 0 16px;border-bottom:3px solid #138808;margin-bottom:20px}.site-brand img{width:52px;height:52px;object-fit:contain}.site-brand span{font-size:22px;font-weight:800;color:#17365d}h1{color:#17365d}li{padding:12px 0;border-bottom:1px solid #ddd}li a{font-weight:700;color:#174b87}li p{margin:3px 0;color:#555;font-size:14px}@media(max-width:600px){body{margin:12px auto}.site-brand img{width:44px;height:44px}.site-brand span{font-size:19px}}

/* Keep festival greeting prominent and readable on job pages in all modes. */
.job-daily-banner.festival-active{display:grid!important;visibility:visible!important;opacity:1!important;position:relative!important;z-index:4!important;isolation:isolate!important;clear:both!important}
.job-daily-banner.festival-active>div+div{position:relative!important;z-index:1!important;display:flex!important;visibility:visible!important;opacity:1!important;min-width:0!important}
.job-daily-banner.festival-active>div+div strong,.job-daily-banner.festival-active>div+div span{position:relative!important;z-index:2!important;display:block!important;visibility:visible!important;opacity:1!important}
.theme-dark .job-daily-banner.festival-active>div+div,.eye-protection .job-daily-banner.festival-active>div+div{background-color:#102b4b!important;color:#fff8e7!important;border-color:#e5bd67!important}
.theme-dark .job-daily-banner.festival-active>div+div strong,.eye-protection .job-daily-banner.festival-active>div+div strong{color:#fff8e7!important}
.theme-dark .job-daily-banner.festival-active>div+div span,.eye-protection .job-daily-banner.festival-active>div+div span{color:#e9f5ff!important}

</style></head>\n<body><header class="site-brand"><a href="${SITE}" aria-label="Free Job India Home"><img src="${SITE}assets/free-job-india-logo.svg" width="52" height="52" alt="Free Job India official logo" decoding="async"></a><span>FREE JOB INDIA</span></header><p><a href="${SITE}">← Free Job India Home</a></p>\n<h1>All Government & Private Job Listings</h1>\n<p>Browse ${directoryJobs.length} recruitment pages. Open a job title for full notification details, eligibility, important dates and official apply information.</p>
<ul aria-label="Government and private job listings">${directoryItems}</ul></body></html>`;
await mkdir("jobs", { recursive: true });
await writeFile(path.join("jobs", "index.html"), jobsDirectoryHtml, "utf8");

// The homepage snapshot must link only to canonical pages. Duplicate records
// remain in Firebase and their own noindex pages, but must not surface as
// fresh homepage links that point searchers to a duplicate URL.
const latestJobs = directoryJobs
  .filter(([id]) => !expiredIds.has(id))
  .slice(0, 21)
  .map(([id, job]) => ({ id, job }));
await writeFile("latest-jobs.json", JSON.stringify({
  generatedAt: new Date().toISOString(),
  hasOlderJobsPage: directoryJobs.length > 21,
  jobs: latestJobs
}) + "\n", "utf8");
await writeFile("approved-job-manifest.json", JSON.stringify({ generatedAt: new Date().toISOString(), approvedJobIds: entries.map(([id]) => id).sort() }, null, 2) + "\n", "utf8");
console.log(`Generated ${entries.length} job pages; ${urls.length} canonical job URLs added to sitemap; ${duplicateOfById.size} duplicate pages set to noindex.`);
