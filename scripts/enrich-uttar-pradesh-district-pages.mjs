import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const districts = {
  agra: ['Agra', 'agra.nic.in'],
  aligarh: ['Aligarh', 'aligarh.nic.in'],
  'ambedkar-nagar': ['Ambedkar Nagar', 'ambedkarnagar.nic.in'],
  amethi: ['Amethi', 'amethi.nic.in'],
  amroha: ['Amroha', 'amroha.nic.in'],
  auraiya: ['Auraiya', 'auraiya.nic.in'],
  ayodhya: ['Ayodhya', 'ayodhya.nic.in'],
  azamgarh: ['Azamgarh', 'azamgarh.nic.in'],
  baghpat: ['Baghpat', 'bagpat.nic.in'],
  bahraich: ['Bahraich', 'bahraich.nic.in'],
  ballia: ['Ballia', 'ballia.nic.in'],
  balrampur: ['Balrampur', 'balrampur.nic.in'],
  banda: ['Banda', 'banda.nic.in'],
  barabanki: ['Barabanki', 'barabanki.nic.in'],
  bareilly: ['Bareilly', 'bareilly.nic.in'],
  basti: ['Basti', 'basti.nic.in'],
  bhadohi: ['Bhadohi', 'bhadohi.nic.in'],
  bijnor: ['Bijnor', 'bijnor.nic.in'],
  budaun: ['Budaun', 'budaun.nic.in'],
  bulandshahr: ['Bulandshahr', 'bulandshahar.nic.in'],
  chandauli: ['Chandauli', 'chandauli.nic.in'],
  chitrakoot: ['Chitrakoot', 'chitrakoot.nic.in'],
  deoria: ['Deoria', 'deoria.nic.in'],
  etah: ['Etah', 'etah.nic.in'],
  etawah: ['Etawah', 'etawah.nic.in'],
  farrukhabad: ['Farrukhabad', 'farrukhabad.nic.in'],
  fatehpur: ['Fatehpur', 'fatehpur.nic.in'],
  firozabad: ['Firozabad', 'firozabad.nic.in'],
  'gautam-buddha-nagar': ['Gautam Buddha Nagar', 'gbnagar.nic.in'],
  ghaziabad: ['Ghaziabad', 'ghaziabad.nic.in'],
  ghazipur: ['Ghazipur', 'ghazipur.nic.in'],
  gonda: ['Gonda', 'gonda.nic.in'],
  gorakhpur: ['Gorakhpur', 'gorakhpur.nic.in'],
  hamirpur: ['Hamirpur', 'hamirpur.nic.in'],
  hapur: ['Hapur', 'hapur.nic.in'],
  hardoi: ['Hardoi', 'hardoi.nic.in'],
  hathras: ['Hathras', 'hathras.nic.in'],
  jalaun: ['Jalaun', 'jalaun.nic.in'],
  jaunpur: ['Jaunpur', 'jaunpur.nic.in'],
  jhansi: ['Jhansi', 'jhansi.nic.in'],
  kannauj: ['Kannauj', 'kannauj.nic.in'],
  'kanpur-dehat': ['Kanpur Dehat', 'kanpurdehat.nic.in'],
  'kanpur-nagar': ['Kanpur Nagar', 'kanpurnagar.nic.in'],
  kasganj: ['Kasganj', 'kasganj.nic.in'],
  kaushambi: ['Kaushambi', 'kaushambi.nic.in'],
  kushinagar: ['Kushinagar', 'kushinagar.nic.in'],
  'lakhimpur-kheri': ['Lakhimpur Kheri', 'kheri.nic.in'],
  lalitpur: ['Lalitpur', 'lalitpur.nic.in'],
  lucknow: ['Lucknow', 'lucknow.nic.in'],
  maharajganj: ['Maharajganj', 'maharajganj.nic.in'],
  mahoba: ['Mahoba', 'mahoba.nic.in'],
  mainpuri: ['Mainpuri', 'mainpuri.nic.in'],
  mathura: ['Mathura', 'mathura.nic.in'],
  mau: ['Mau', 'mau.nic.in'],
  meerut: ['Meerut', 'meerut.nic.in'],
  mirzapur: ['Mirzapur', 'mirzapur.nic.in'],
  moradabad: ['Moradabad', 'moradabad.nic.in'],
  muzaffarnagar: ['Muzaffarnagar', 'muzaffarnagar.nic.in'],
  pilibhit: ['Pilibhit', 'pilibhit.nic.in'],
  pratapgarh: ['Pratapgarh', 'pratapgarh.nic.in'],
  prayagraj: ['Prayagraj', 'prayagraj.nic.in'],
  raebareli: ['Raebareli', 'raebareli.nic.in'],
  rampur: ['Rampur', 'rampur.nic.in'],
  saharanpur: ['Saharanpur', 'saharanpur.nic.in'],
  sambhal: ['Sambhal', 'sambhal.nic.in'],
  'sant-kabir-nagar': ['Sant Kabir Nagar', 'sknagar.nic.in'],
  sitapur: ['Sitapur', 'sitapur.nic.in'],
  shahjahanpur: ['Shahjahanpur', 'shahjahanpur.nic.in'],
  shamli: ['Shamli', 'shamli.nic.in'],
  shravasti: ['Shravasti', 'shravasti.nic.in'],
  siddharthnagar: ['Siddharthnagar', 'siddharthnagar.nic.in'],
  sonbhadra: ['Sonbhadra', 'sonbhadra.nic.in'],
  sultanpur: ['Sultanpur', 'sultanpur.nic.in'],
  unnao: ['Unnao', 'unnao.nic.in'],
  varanasi: ['Varanasi', 'varanasi.nic.in']
};

let updated = 0;
let skipped = 0;
for (const [slug, [district, domain]] of Object.entries(districts)) {
  const file = path.join(root, 'uttar-pradesh', slug, 'index.html');
  if (!fs.existsSync(file)) { skipped++; console.log('Missing Uttar Pradesh page: ' + slug); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["'][^"']*noindex)/i.test(html) ||
      /id=["']fji-uttar-pradesh-district-resources["']/.test(html)) { skipped++; continue; }

  const section = `<section class="card" id="fji-uttar-pradesh-district-resources">
<h2>${district} District Government and Employment Resources</h2>
<p>For district administration notices, public information, department contacts and local announcements in ${district}, consult the official district administration website. Recruitment notices may be issued by district offices, state departments or recruitment boards. Always read the original advertisement and verify eligibility, age limit, fee, selection process, application dates and official application link before applying.</p>
<p><a href="https://${domain}/" target="_blank" rel="noopener">Official ${district} District Administration Website</a> · <a href="https://uttarpradesh.s3waas.gov.in/" target="_blank" rel="noopener">Government of Uttar Pradesh District Portal (75 districts)</a> · <a href="https://up.gov.in/" target="_blank" rel="noopener">Uttar Pradesh State Portal</a></p>
<h3>Uttar Pradesh employment and career services</h3>
<p>The Government of Uttar Pradesh's <a href="https://rojgaarsangam.up.gov.in/home" target="_blank" rel="noopener">Rojgaar Sangam / Sewayojan Portal</a> provides online job-seeker registration, job search, employment exchange services, job-fair information and employer connections across the state. For skill development and training, consult the <a href="https://www.upsdm.gov.in/" target="_blank" rel="noopener">Uttar Pradesh Skill Development Mission</a>. The <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener">National Career Service</a> is an additional resource for job search and career guidance.</p>
<h3>How to verify a district vacancy</h3>
<ul><li>Check the original notice on the recruiting department or official district administration website.</li><li>Confirm qualification, age limit, fee, reservation, selection stages and deadline from the complete advertisement.</li><li>Apply only through the official application link specified in the notification.</li></ul>
<p>Free Job India is an independent information portal. It does not conduct recruitment or guarantee selection.</p>
</section>
`;
  const intro = html.match(/<section\b[^>]*class=["']card["'][^>]*>[\s\S]*?<h1\b[\s\S]*?<\/section>/i);
  if (!intro) { skipped++; console.log('Intro section not found: ' + slug); continue; }
  const at = intro.index + intro[0].length;
  html = html.slice(0, at) + section + html.slice(at);
  fs.writeFileSync(file, html);
  updated++;
}

// Bhadohi and Sant Ravidas Nagar are aliases for the same district; keep the Bhadohi URL canonical.
const aliasFile = path.join(root, 'uttar-pradesh', 'sant-ravidas-nagar', 'index.html');
if (fs.existsSync(aliasFile)) {
  let html = fs.readFileSync(aliasFile, 'utf8');
  html = html.replace(/<meta\b[^>]*name=["']robots["'][^>]*>/i, '<meta name="robots" content="noindex,follow">');
  if (!/<meta\b[^>]*name=["']robots["']/.test(html)) html = html.replace('</head>', '<meta name="robots" content="noindex,follow">\n</head>');
  const canonical = 'https://anytasker1998-hue.github.io/free-job-india/uttar-pradesh/bhadohi/';
  if (/<link\b[^>]*rel=["']canonical["'][^>]*>/i.test(html)) {
    html = html.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/i, '<link rel="canonical" href="' + canonical + '">');
  } else {
    html = html.replace('</head>', '<link rel="canonical" href="' + canonical + '">\n</head>');
  }
  fs.writeFileSync(aliasFile, html);
  console.log('Sant Ravidas Nagar alias set to noindex with Bhadohi canonical.');
}
console.log('Uttar Pradesh district enrichment: ' + updated + ' pages updated; ' + skipped + ' skipped.');
