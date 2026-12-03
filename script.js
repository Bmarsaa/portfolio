/* =========================================
   BAPTISTE MARSAA — PORTFOLIO JS
   ========================================= */

/* === 1. LANGUAGE SYSTEM === */
const LANG_KEY = 'portfolio_lang';
let currentLang = 'en';
try { currentLang = localStorage.getItem(LANG_KEY) || 'en'; } catch (e) {}

const langBtn   = document.getElementById('lang-btn');
const langLabel = document.getElementById('lang-label');

function applyLang(lang) {
  document.querySelectorAll('[data-en]').forEach(el => {
    const val = el.getAttribute(`data-${lang}`);
    if (val) el.textContent = val;
  });
  langLabel.textContent = lang === 'en' ? 'FR' : 'EN';
  document.documentElement.lang = lang;
}

langBtn.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'fr' : 'en';
  try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) {}
  applyLang(currentLang);
  // Restart typewriter after lang change
  startTypewriter();
});

// Init on load
applyLang(currentLang);


/* === 2. TYPEWRITER EFFECT === */
const phrases = {
  en: [
    'Full-Stack Developer in Training',
    'C++ · Python · JavaScript · SQL',
    'WinDev → Angular porting · GitHub Copilot · BMAD Method',
    'Oracle → MariaDB migration · WinDev app overhaul',
  ],
  fr: [
    'Développeur Full-Stack en formation',
    'C++ · Python · JavaScript · SQL',
    'Portage WinDev → Angular · GitHub Copilot · Méthode BMAD',
    'Migration Oracle → MariaDB · Refonte application WinDev',
  ],
};

let twIndex   = 0;
let twCharIdx = 0;
let twDeleting  = false;
let twTimeout = null;

function startTypewriter() {
  clearTimeout(twTimeout);
  twIndex   = 0;
  twCharIdx = 0;
  twDeleting = false;
  const el = document.getElementById('typewriter');
  if (el) el.textContent = '';
  tick();
}

function tick() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const list = phrases[currentLang];
  const word = list[twIndex];

  if (!twDeleting) {
    el.textContent = word.slice(0, ++twCharIdx);
    if (twCharIdx === word.length) {
      twDeleting = true;
      twTimeout  = setTimeout(tick, 2200);
      return;
    }
  } else {
    el.textContent = word.slice(0, --twCharIdx);
    if (twCharIdx === 0) {
      twDeleting = false;
      twIndex    = (twIndex + 1) % list.length;
    }
  }
  twTimeout = setTimeout(tick, twDeleting ? 45 : 80);
}

startTypewriter();


/* === 3. REVEAL ON SCROLL === */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el    = entry.target;
    const delay = parseInt(el.dataset.delay || '0', 10);
    setTimeout(() => el.classList.add('visible'), delay);
    revealObserver.unobserve(el);
  });
}, {
  threshold:  0.12,
  rootMargin: '0px 0px -40px 0px',
});

revealEls.forEach(el => revealObserver.observe(el));


/* === 4. FLOATING CTA (show after scroll) === */
const ctaFloat = document.getElementById('cta-float');

const ctaObserver = new IntersectionObserver((entries) => {
  // Hide CTA when hero is visible, show once scrolled past
  const heroVisible = entries[0].isIntersecting;
  ctaFloat.classList.toggle('visible', !heroVisible);
}, { threshold: 0.3 });

const hero = document.getElementById('hero');
if (hero) ctaObserver.observe(hero);


/* === 5. ACTIVE NAV HIGHLIGHT (optional) === */
// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* === 6. SKILL CARDS STAGGER ON HOVER AREA === */
// Adds extra delight: when the skills section enters viewport,
// stagger each card's appear with its data-delay attribute
const skillCards = document.querySelectorAll('.skill-card');
const skillObserver = new IntersectionObserver((entries) => {
  if (!entries[0].isIntersecting) return;
  skillCards.forEach((card, i) => {
    setTimeout(() => card.classList.add('visible'), i * 55);
  });
  skillObserver.disconnect();
}, { threshold: 0.2 });

const skillsSection = document.getElementById('skills');
if (skillsSection) skillObserver.observe(skillsSection);

/* === 7. SLIDE LIGHTBOX === */
const thumbs   = Array.from(document.querySelectorAll('.slide-thumb'));
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lb-img');
const lbCap    = document.getElementById('lb-cap');
let lbIndex    = 0;
let lastFocus  = null;

function showSlide(i) {
  lbIndex = (i + thumbs.length) % thumbs.length;
  const t = thumbs[lbIndex];
  lbImg.src = t.dataset.full;
  const capEl = t.querySelector('.slide-cap');
  lbImg.alt = capEl.textContent;
  lbCap.textContent = capEl.textContent;
}
function openLightbox(i) {
  lastFocus = document.activeElement;
  showSlide(i);
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('lb-close').focus();
}
function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
thumbs.forEach((t, i) => t.addEventListener('click', () => openLightbox(i)));
document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => showSlide(lbIndex - 1));
document.getElementById('lb-next').addEventListener('click', () => showSlide(lbIndex + 1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showSlide(lbIndex - 1);
  if (e.key === 'ArrowRight') showSlide(lbIndex + 1);
});
