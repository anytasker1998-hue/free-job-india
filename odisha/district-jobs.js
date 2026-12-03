import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getDatabase, ref, onValue } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js';

const firebaseConfig = {
  apiKey: 'AIzaSyAy4xmG4l3A-6Scmb2HplUtuDpNOjN0_PM',
  authDomain: 'free-job-india-e8971.firebaseapp.com',
  databaseURL: 'https://free-job-india-e8971-default-rtdb.firebaseio.com',
  projectId: 'free-job-india-e8971',
  storageBucket: 'free-job-india-e8971.firebasestorage.app',
  messagingSenderId: '195035148870',
  appId: '1:195035148870:web:211c38b79f35937f9c5047'
};

const districtAliases = {
  khordha: ['khordha', 'khurda'],
  subarnapur: ['subarnapur', 'sonepur'],
  balasore: ['balasore', 'baleswar'],
  kaimur: ['kaimur', 'bhabua'],
  purnia: ['purnia', 'purnea'],
  'east-champaran': ['east champaran', 'purbi champaran', 'purba champaran'],
  'west-champaran': ['west champaran', 'pashchim champaran', 'paschim champaran']
};

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));

const slug = location.pathname.replace(/\/+$/, '').split('/').pop().toLowerCase();
const district = slug.replace(/-/g, ' ');
const aliases = districtAliases[slug] || [district];
const clean = value => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date());

function renderJobs(data) {
  const target = document.getElementById('districtApprovedJobs');
  if (!target) return;
  const jobs = Object.entries(data || {})
    .filter(([id, job]) => {
      const locationText = clean(job.location);
      const districtMatch = aliases.some(alias => locationText.includes(clean(alias)));
      const lastDate = String(job.lastDate || '');
      const notExpired = !/^\d{4}-\d{2}-\d{2}$/.test(lastDate) || lastDate >= today;
      return districtMatch && notExpired;
    })
    .sort((a, b) => Number(b[1]?.createdAt || 0) - Number(a[1]?.createdAt || 0));

  target.innerHTML = jobs.length ? jobs.map(([id, job]) => {
    const title = escapeHtml(job.title || 'Job notification');
    const org = escapeHtml(job.org || '');
    const locationText = escapeHtml(job.location || '');
    const salary = job.salary ? '<p><b>Salary:</b> ' + escapeHtml(job.salary) + '</p>' : '';
    const lastDate = job.lastDate ? '<p><b>Last Date:</b> ' + escapeHtml(job.lastDate) + '</p>' : '';
    const apply = /^https?:\/\/\S+$/i.test(String(job.apply || ''))
      ? '<a class="district-apply" href="' + escapeHtml(job.apply) + '" target="_blank" rel="noopener noreferrer">Official Apply Link</a>' : '';
    return '<article class="district-job"><h3><a href="https://anytasker1998-hue.github.io/free-job-india/?job=' +
      encodeURIComponent(id) + '">' + title + '</a></h3><p><b>' + org +
      '</b></p><p>📍 ' + locationText + '</p>' + salary + lastDate + apply + '</article>';
  }).join('') : '<p class="district-empty">अभी इस जिले के लिए कोई approved और active job उपलब्ध नहीं है। नई नौकरी approve होने पर यहाँ अपने-आप दिखाई देगी।</p>';
}

const main = document.querySelector('main');
if (main && !document.getElementById('districtApprovedJobs')) {
  const section = document.createElement('section');
  section.className = 'card';
  section.innerHTML = '<h2>Latest Approved Jobs in ' + escapeHtml(district.replace(/\b\w/g, c => c.toUpperCase())) +
    '</h2><p>यहाँ केवल Free Job India पर admin द्वारा approved और active jobs दिखाई जाएँगी।</p>' +
    '<div id="districtApprovedJobs" aria-live="polite">Jobs लोड हो रही हैं...</div>';
  const firstCard = main.querySelector('.card');
  if (firstCard) firstCard.insertAdjacentElement('afterend', section);
  else main.prepend(section);
  const style = document.createElement('style');
  style.textContent = '.district-job{border:1px solid #dce3eb;border-radius:9px;padding:14px;margin:12px 0;background:#fff}.district-job h3{margin:0 0 8px;font-size:18px}.district-job p{margin:6px 0}.district-apply{display:inline-block;margin-top:8px;padding:8px 12px;background:#17365d;color:#fff;border-radius:6px;text-decoration:none;font-weight:bold}.district-empty{background:#fff8ef;padding:12px;border-radius:7px}';
  document.head.append(style);
}

try {
  const app = initializeApp(firebaseConfig, 'fji-district-' + slug);
  const db = getDatabase(app);
  onValue(ref(db, 'approvedJobs'), snapshot => renderJobs(snapshot.val()), error => {
    const target = document.getElementById('districtApprovedJobs');
    if (target) target.textContent = 'Jobs load नहीं हो पाए। कृपया थोड़ी देर बाद दोबारा खोलें।';
    console.error('District jobs load error:', error);
  });
} catch (error) {
  const target = document.getElementById('districtApprovedJobs');
  if (target) target.textContent = 'Jobs load नहीं हो पाए। कृपया थोड़ी देर बाद दोबारा खोलें।';
  console.error(error);
}
