// ── SIDEBAR TOGGLE ──
function toggleSidebar() {
  const open = document.getElementById('sidebar').classList.toggle('open');
  document.querySelector('.hamburger').setAttribute('aria-expanded', String(open));
  document.getElementById('overlay').classList.toggle('open');
}
function closeSidebar() {
  document.querySelector('.hamburger').setAttribute('aria-expanded', 'false');
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
}

// ── ACTIVE SIDEBAR LINK ──
document.querySelector('.hamburger').addEventListener('click', toggleSidebar);
document.getElementById('overlay').addEventListener('click', closeSidebar);
const sidebarLinks = document.querySelectorAll('.sidebar-link');
sidebarLinks.forEach(link => link.addEventListener('click', closeSidebar));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeSidebar(); });
function showGuide(lang) {
  const vi = lang === 'vi';
  const title = document.getElementById('guide-title');
  title.lang = vi ? 'vi' : 'en';
  title.textContent = vi ? 'Buổi luyện tập đầu tiên' : 'Your first practice session';
  document.querySelectorAll('[data-guide]').forEach(panel => panel.hidden = panel.lang !== title.lang);
  document.querySelectorAll('.languages button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.lang === title.lang));
  });
}
showGuide(new URLSearchParams(location.search).get('lang'));
document.querySelectorAll('.languages button').forEach(button => {
  button.addEventListener('click', () => {
    showGuide(button.lang);
    const url = new URL(location.href);
    url.searchParams.set('lang', button.lang);
    url.hash = 'start-here';
    history.replaceState(null, '', url);
  });
});
function setActive(href) {
  sidebarLinks.forEach(l => l.classList.remove('active'));
  const found = [...sidebarLinks].find(l => l.getAttribute('href') === href);
  if (found) found.classList.add('active');
}

// Highlight the section crossing the lower edge of the fixed header.
const sections = [...document.querySelectorAll('section[id]')];
const header = document.querySelector('header');
let activeSection;
function updateSection() {
  const edge = header.offsetHeight + 50;
  const current = sections.filter(section => section.getBoundingClientRect().top <= edge).at(-1);
  const href = current ? '#' + current.id : '#home';
  if (href !== activeSection) {
    activeSection = href;
    setActive(href);
  }
}
window.addEventListener('scroll', updateSection, { passive: true });
window.addEventListener('resize', updateSection);
updateSection();

const searchData = [
  { label: 'Getting started', href: '#start-here' },
  { label: 'Hướng dẫn tiếng Việt', href: '?lang=vi#start-here' },
  { label: 'Exam simulator', href: 'simulator/index.html' },
  { label: 'Module 01 — AWS Fundamentals', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/01-AWS-Fundamentals/README.md' },
  { label: 'Module 02 — IAM', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/02-IAM/README.md' },
  { label: 'Module 03 — Compute (EC2, Lambda)', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/03-Compute/README.md' },
  { label: 'Module 04 — Storage (S3, EBS, EFS)', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/04-Storage/README.md' },
  { label: 'Module 05 — Databases', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/05-Database/README.md' },
  { label: 'Module 06 — Networking (VPC)', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/06-Networking/README.md' },
  { label: 'Module 07 — Security', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/07-Security/README.md' },
  { label: 'Module 08 — Application Integration', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/08-Application-Integration/README.md' },
  { label: 'Module 09 — Monitoring', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/09-Monitoring/README.md' },
  { label: 'Module 10 — Migration & Transfer', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/10-Migration/README.md' },
  { label: 'Module 11 — Analytics', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/11-Analytics/README.md' },
  { label: 'Module 12 — Architecture Patterns', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/12-Architecture-Patterns/README.md' },
  { label: 'Module 13 — Cost Optimization', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/13-Cost-Optimization/README.md' },
  { label: 'Module 14 — Practice & Exam Prep', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/14-Practice/README.md' },
  { label: 'Ultra-Fast Learning Index', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/docs/study-guides/ULTRA-FAST-LEARNING-INDEX.md' },
  { label: 'Fast-Learn Guide', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/docs/study-guides/FAST-LEARN-GUIDE.md' },
  { label: 'Diagrams Index (217)', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/docs/reference/DIAGRAMS-INDEX.md' },
  { label: 'Flashcards', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/docs/study-guides/FLASHCARDS.md' },
  { label: 'Quick Reference', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/docs/reference/QUICK-REFERENCE.md' },
  { label: 'Exam Reviews Dashboard', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/exam-reviews/README.md' },
  { label: '65 Reinforcement Questions', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/exam-reviews/REINFORCEMENT-QUESTIONS-ALL-TESTS.md' },
  { label: '8-Week Study Roadmap', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/docs/study-guides/STUDY-ROADMAP.md' },
  { label: 'Official References (AWS docs, whitepapers, FAQs)', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/docs/REFERENCES.md' },
  { label: 'Quick Study Notes (Mnemonics)', href: 'https://github.com/vanhoangkha/aws-saa-c03-study-guide-/blob/master/docs/study-guides/QUICK-STUDY-NOTES.md' },
];

const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

searchResults.addEventListener('click', () => { searchResults.style.display = 'none'; });
searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase().trim();
  if (!q) { searchResults.style.display = 'none'; return; }
  const matches = searchData.filter(d => d.label.toLowerCase().includes(q)).slice(0, 8);
  if (!matches.length) { searchResults.style.display = 'none'; return; }
  searchResults.innerHTML = matches.map(m =>
    `<a class="search-item" href="${m.href}">${m.label}</a>`
  ).join('');
  searchResults.style.display = 'block';
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-bar')) searchResults.style.display = 'none';
});

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') searchResults.style.display = 'none';
});
