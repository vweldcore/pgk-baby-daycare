const SITE_CONFIG = {
  centreName: 'PGK Baby Day Care Centre',
  address: 'Oteyi Town, Ilaro–Papa Expressway, Ogun State, Nigeria',
  hours: 'Monday – Friday · 7:00 AM – 6:00 PM',
  phoneDisplay: '+234 906 877 1239 (09068771239)',
  whatsappDigits: '2349068771239'
};

function makeKidsIllustration(type) {
  const scenes = {
    hero: `
      <rect width="800" height="520" fill="#bceeff"/>
      <circle cx="680" cy="95" r="55" fill="#ffd166"/>
      <path d="M90 360 A260 260 0 0 1 610 360" fill="none" stroke="#ff6b6b" stroke-width="22"/>
      <path d="M115 360 A235 235 0 0 1 585 360" fill="none" stroke="#ffd166" stroke-width="22"/>
      <path d="M140 360 A210 210 0 0 1 560 360" fill="none" stroke="#06d6a0" stroke-width="22"/>
      <path d="M165 360 A185 185 0 0 1 535 360" fill="none" stroke="#4cc9f0" stroke-width="22"/>
      <ellipse cx="160" cy="110" rx="58" ry="30" fill="#ffffff"/>
      <ellipse cx="205" cy="115" rx="45" ry="24" fill="#ffffff"/>
      <rect y="360" width="800" height="160" fill="#06d6a0"/>
      <rect x="260" y="210" width="280" height="170" rx="16" fill="#fffdf7" stroke="#232946" stroke-width="4"/>
      <polygon points="240,215 400,120 560,215" fill="#ff6b6b" stroke="#232946" stroke-width="4"/>
      <rect x="365" y="290" width="70" height="90" rx="8" fill="#ffd166" stroke="#232946" stroke-width="4"/>
      <rect x="290" y="245" width="52" height="52" rx="8" fill="#4cc9f0"/>
      <rect x="458" y="245" width="52" height="52" rx="8" fill="#4cc9f0"/>
      <text x="400" y="455" text-anchor="middle" font-family="sans-serif" font-size="28" font-weight="800" fill="#232946">PGK Happy Learning &amp; Play</text>`,
    infants: `
      <rect width="800" height="520" fill="#fff3d6"/>
      <circle cx="130" cy="110" r="45" fill="#ffd166"/>
      <circle cx="670" cy="400" r="70" fill="#ffccd5"/>
      <rect x="220" y="210" width="360" height="150" rx="22" fill="#ffffff" stroke="#4cc9f0" stroke-width="6"/>
      <line x1="270" y1="210" x2="270" y2="360" stroke="#4cc9f0" stroke-width="6"/>
      <line x1="335" y1="210" x2="335" y2="360" stroke="#4cc9f0" stroke-width="6"/>
      <line x1="400" y1="210" x2="400" y2="360" stroke="#4cc9f0" stroke-width="6"/>
      <line x1="465" y1="210" x2="465" y2="360" stroke="#4cc9f0" stroke-width="6"/>
      <line x1="530" y1="210" x2="530" y2="360" stroke="#4cc9f0" stroke-width="6"/>
      <polygon points="400,75 415,115 458,115 423,140 436,180 400,155 364,180 377,140 342,115 385,115" fill="#ffd166"/>
      <text x="400" y="445" text-anchor="middle" font-family="sans-serif" font-size="28" font-weight="800" fill="#232946">Infant Nursery Suite (3–12 Months)</text>`,
    toddlers: `
      <rect width="800" height="520" fill="#e6f9ff"/>
      <rect x="190" y="250" width="110" height="110" rx="16" fill="#ff6b6b"/>
      <text x="245" y="322" text-anchor="middle" font-family="sans-serif" font-size="54" font-weight="800" fill="#fff">A</text>
      <rect x="345" y="250" width="110" height="110" rx="16" fill="#ffd166"/>
      <text x="400" y="322" text-anchor="middle" font-family="sans-serif" font-size="54" font-weight="800" fill="#232946">B</text>
      <rect x="500" y="250" width="110" height="110" rx="16" fill="#06d6a0"/>
      <text x="555" y="322" text-anchor="middle" font-family="sans-serif" font-size="54" font-weight="800" fill="#fff">C</text>
      <circle cx="400" cy="145" r="52" fill="#9b5de5"/>
      <text x="400" y="445" text-anchor="middle" font-family="sans-serif" font-size="28" font-weight="800" fill="#232946">Curious Toddlers Studio (12–24 Months)</text>`,
    explorers: `
      <rect width="800" height="520" fill="#f3ebff"/>
      <circle cx="240" cy="230" r="85" fill="#ff6b6b"/>
      <circle cx="400" cy="200" r="95" fill="#ffd166"/>
      <circle cx="560" cy="230" r="85" fill="#06d6a0"/>
      <circle cx="320" cy="290" r="75" fill="#4cc9f0"/>
      <circle cx="480" cy="290" r="75" fill="#9b5de5"/>
      <text x="400" y="445" text-anchor="middle" font-family="sans-serif" font-size="28" font-weight="800" fill="#232946">Early Explorers Art &amp; Play (2–3 Years)</text>`,
    prek: `
      <rect width="800" height="520" fill="#e8fff6"/>
      <rect x="210" y="130" width="380" height="220" rx="20" fill="#232946" stroke="#ffd166" stroke-width="8"/>
      <text x="400" y="220" text-anchor="middle" font-family="sans-serif" font-size="40" font-weight="800" fill="#ffd166">1 + 2 = 3  ★  ABC</text>
      <text x="400" y="285" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="700" fill="#4cc9f0">Ready for Primary School!</text>
      <text x="400" y="445" text-anchor="middle" font-family="sans-serif" font-size="28" font-weight="800" fill="#232946">Kindergarten Readiness Lab (3–5 Years)</text>`,
    safety: `
      <rect width="800" height="520" fill="#fff5d6"/>
      <path d="M400 95 L540 155 V265 C540 345 480 400 400 425 C320 400 260 345 260 265 V155 Z" fill="#06d6a0" stroke="#232946" stroke-width="6"/>
      <polyline points="345,260 385,300 465,215" fill="none" stroke="#ffffff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="400" y="480" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="800" fill="#232946">100% Safe, Sanitized &amp; Verified Care</text>`
  };
  const body = scenes[type] || scenes.hero;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">${body}</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function applySmartImages() {
  document.querySelectorAll('img[data-img]').forEach((img) => {
    img.src = makeKidsIllustration(img.dataset.img);
  });
}

const FAQS = [
  {
    q: 'What ages do you accept at PGK Baby Day Care Centre?',
    a: 'We welcome infants from 3 months old through Pre-K children up to 5 years old, grouped into age-specific suites so babies and active toddlers each have safe, tailored spaces.'
  },
  {
    q: 'How do you keep parents updated during the workday?',
    a: 'Caregivers log meals, bottle feeds, naps, diaper changes, and daily activities, and share milestone updates so you always know how your child is doing.'
  },
  {
    q: 'What should I pack in my child’s daily bag?',
    a: 'Please pack labeled formula or expressed breastmilk/meals, diapers and wipes, two extra changes of clothes, a light blanket, and any comfort item your child loves.'
  },
  {
    q: 'Are your classrooms shoeless and sanitized daily?',
    a: 'Yes. All infant and toddler suites are strictly shoeless zones, with toys, cribs, and play mats sanitized multiple times every day.'
  },
  {
    q: 'Can we visit before enrolling?',
    a: 'Yes—we encourage every family to schedule a private tour so you can inspect our classrooms, nap suites, and safety protocols firsthand.'
  }
];

function initFaqs() {
  const list = document.getElementById('faqList');
  if (!list) return;

  list.innerHTML = FAQS.map(
    (item, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="faq-q" aria-expanded="${idx === 0}">
          <span>${item.q}</span>
          <span>${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="faq-a">${item.a}</div>
      </div>
    `
  ).join('');

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-q');
    if (!btn) return;
    const item = btn.parentElement;
    const isOpen = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
    btn.lastElementChild.textContent = isOpen ? '−' : '+';
  });
}

function initTourForm() {
  const form = document.getElementById('tourForm');
  const feedback = document.getElementById('formFeedback');
  const tourDate = document.getElementById('tourDate');

  if (tourDate) tourDate.min = new Date().toISOString().split('T')[0];
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const parentName = form.parentName.value.trim();
    const parentPhone = form.parentPhone.value.trim();
    const childAge = form.childAge.value;
    const date = form.tourDate.value;
    const startMonth = form.startMonth.value.trim() || 'Not specified';
    const notes = form.notes.value.trim() || 'None';

    if (!parentName || !parentPhone || !childAge || !date) {
      if (feedback) feedback.textContent = 'Please complete all required (*) fields before booking.';
      return;
    }

    const digits = String(SITE_CONFIG.whatsappDigits || '').replace(/\D+/g, '');
    if (!digits) {
      if (feedback) feedback.textContent = 'WhatsApp number is not configured yet.';
      return;
    }

    if (feedback) feedback.textContent = 'Opening WhatsApp with your tour request...';
    const message = [
      `Hello ${SITE_CONFIG.centreName}, I would like to book a private tour.`,
      `• Parent Name: ${parentName}`,
      `• Phone: ${parentPhone}`,
      `• Child Age Group: ${childAge}`,
      `• Preferred Tour Date: ${date}`,
      `• Target Start Month: ${startMonth}`,
      `• Notes: ${notes}`
    ].join('\n');

    window.open(`https://wa.me/${digits}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}

function initSite() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const addr = document.getElementById('displayAddress');
  const hrs = document.getElementById('displayHours');
  const ph = document.getElementById('displayPhone');
  if (addr) addr.textContent = SITE_CONFIG.address;
  if (hrs) hrs.textContent = SITE_CONFIG.hours;
  if (ph) ph.textContent = SITE_CONFIG.phoneDisplay;

  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? '✕' : '☰';
    });
    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && e.target !== navToggle) {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '☰';
      }
    });
  }

  applySmartImages();
  initFaqs();
  initTourForm();
}

document.addEventListener('DOMContentLoaded', initSite);
