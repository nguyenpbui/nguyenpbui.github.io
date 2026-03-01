/* ============================================================
   main.js — Phuoc-Nguyen Bui Personal Website
   ============================================================ */

// ── LIGHTBOX ──────────────────────────────────────────────────
function openLightbox(thumbEl, event) {
  event.stopPropagation();
  const img = thumbEl.querySelector('img');
  if (!img) return; // no image loaded (placeholder), do nothing

  const lightbox  = document.getElementById('lightbox');
  const lbImg     = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');

  lbImg.src             = img.src;
  lbImg.alt             = img.alt;
  lbCaption.textContent = thumbEl.dataset.caption || img.alt;

  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden'; // prevent background scroll
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// ── SCROLL REVEAL ANIMATION ───────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(el => {
  el.classList.add('animate');
  observer.observe(el);
});

window.addEventListener('load', () => {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) el.classList.add('visible');
  });
});

// ── ACTIVE NAV HIGHLIGHT ON SCROLL ───────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--navy)' : '';
  });
});
