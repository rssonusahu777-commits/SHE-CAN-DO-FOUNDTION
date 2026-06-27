/* ============================================================
   SHE CAN FOUNDATION — Premium NGO Website JavaScript
   Author: She Can Foundation Frontend Team
   Version: 1.0.0
   ============================================================ */

'use strict';

/* ── 1. DOM References ── */
const navbar       = document.getElementById('navbar');
const hamburger    = document.getElementById('hamburger');
const navLinks     = document.getElementById('nav-links');
const backToTop    = document.getElementById('back-to-top');
const statEls      = document.querySelectorAll('.stat-number');
const barFills     = document.querySelectorAll('.stat-bar-fill');
const revealEls    = document.querySelectorAll('.reveal');
const allNavLinks  = document.querySelectorAll('.nav-link');
const sections     = document.querySelectorAll('section[id], footer[id]');
const newsletterForm = document.getElementById('newsletter-form');
const dots         = document.querySelectorAll('.dot');

/* ── 2. Utility Functions ── */
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/* ── 3. Navbar Scroll Behaviour ── */
let lastScrollY = 0;

function handleNavbarScroll() {
  const scrollY = window.scrollY;

  // Add/remove scrolled class
  if (scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top button visibility
  if (scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }

  lastScrollY = scrollY;
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll(); // run on load

/* ── 4. Back to Top ── */
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── 5. Hamburger / Mobile Menu ── */
function toggleMenu(open) {
  hamburger.classList.toggle('open', open);
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.contains('open');
  toggleMenu(!isOpen);
});

// Close menu when a link is clicked
navLinks.addEventListener('click', (e) => {
  if (e.target.classList.contains('nav-link')) {
    toggleMenu(false);
  }
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (
    navLinks.classList.contains('open') &&
    !navLinks.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    toggleMenu(false);
  }
});

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    toggleMenu(false);
  }
});

/* ── 6. Active Nav Link on Scroll ── */
const sectionObserverOptions = {
  root: null,
  rootMargin: '-50% 0px -50% 0px',
  threshold: 0,
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      allNavLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, sectionObserverOptions);

sections.forEach((section) => sectionObserver.observe(section));

/* ── 7. Animated Counters ── */
let countersStarted = false;

function animateCounter(el, target, duration = 2000) {
  const start = performance.now();

  function step(timestamp) {
    const elapsed = timestamp - start;
    const progress = clamp(elapsed / duration, 0, 1);
    const eased    = easeOutExpo(progress);
    const current  = Math.round(eased * target);

    el.textContent = current.toLocaleString('en-IN');

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target.toLocaleString('en-IN');
    }
  }

  requestAnimationFrame(step);
}

function startCounters() {
  if (countersStarted) return;
  countersStarted = true;

  statEls.forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    animateCounter(el, target, 2200);
  });

  // Animate bars after a short delay
  setTimeout(() => {
    barFills.forEach((bar) => bar.classList.add('animated'));
  }, 400);
}

/* ── 8. Intersection Observer — Reveal on Scroll ── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { rootMargin: '0px 0px -80px 0px', threshold: 0.08 }
);

revealEls.forEach((el) => revealObserver.observe(el));

/* ── 9. Impact Section Observer (triggers counters) ── */
const impactSection = document.getElementById('impact');
if (impactSection) {
  const impactObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        startCounters();
        impactObserver.disconnect();
      }
    },
    { threshold: 0.2 }
  );
  impactObserver.observe(impactSection);
}

/* ── 10. Add Reveal Classes Dynamically ── */
function addRevealClasses() {
  const revealTargets = [
    // About
    { selector: '.about-lead',      delay: 0 },
    { selector: '.about-body',      delay: 1 },
    { selector: '.pillars-grid',    delay: 2 },
    { selector: '.about-vision',    delay: 1 },
    // Impact
    { selector: '.impact-subtext',  delay: 0 },
    { selector: '.stats-grid',      delay: 1 },
    { selector: '.impact-cta',      delay: 2 },
    // Volunteer
    { selector: '.volunteer-hero-card', delay: 0 },
    { selector: '.ways-grid',       delay: 1 },
    { selector: '.donate-banner',   delay: 2 },
    // Testimonials
    { selector: '.testimonials-track', delay: 0 },
    // Footer brand
    { selector: '.footer-brand',    delay: 0 },
  ];

  revealTargets.forEach(({ selector, delay }) => {
    const el = document.querySelector(selector);
    if (!el) return;
    el.classList.add('reveal');
    if (delay > 0) el.classList.add(`reveal-delay-${delay}`);
    revealObserver.observe(el);
  });
}

addRevealClasses();

/* ── 11. Hero Particle System ── */
function createParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;

  const COUNT = 22;

  for (let i = 0; i < COUNT; i++) {
    const particle = document.createElement('span');

    const size    = Math.random() * 5 + 2;      // 2–7px
    const left    = Math.random() * 100;          // 0–100%
    const top     = Math.random() * 100;          // 0–100%
    const delay   = Math.random() * 6;            // 0–6s
    const dur     = Math.random() * 8 + 6;        // 6–14s
    const opacity = Math.random() * 0.25 + 0.05; // 0.05–0.30

    particle.style.cssText = `
      position: absolute;
      left: ${left}%;
      top: ${top}%;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: rgba(255,255,255,${opacity});
      animation: particleFloat ${dur}s ease-in-out ${delay}s infinite alternate;
      pointer-events: none;
    `;

    container.appendChild(particle);
  }

  // Inject keyframes
  if (!document.getElementById('particle-keyframes')) {
    const style = document.createElement('style');
    style.id = 'particle-keyframes';
    style.textContent = `
      @keyframes particleFloat {
        0%   { transform: translate(0, 0) scale(1);        opacity: var(--p-op, 0.12); }
        33%  { transform: translate(15px, -20px) scale(1.2); }
        66%  { transform: translate(-10px, 10px) scale(0.9); }
        100% { transform: translate(20px, -30px) scale(1.1); opacity: var(--p-op, 0.06); }
      }
    `;
    document.head.appendChild(style);
  }
}

createParticles();

/* ── 12. Newsletter Form ── */
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletter-email');
    const email = emailInput.value.trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      shakeEl(emailInput);
      return;
    }

    const btn = document.getElementById('newsletter-submit');
    btn.textContent = '✓ Subscribed!';
    btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
    btn.disabled = true;
    emailInput.value = '';

    setTimeout(() => {
      btn.textContent = 'Subscribe';
      btn.style.background = '';
      btn.disabled = false;
    }, 3500);
  });
}

function shakeEl(el) {
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'inputShake 0.4s ease';
  el.style.borderColor = 'hsl(350, 75%, 55%)';

  if (!document.getElementById('shake-keyframes')) {
    const style = document.createElement('style');
    style.id = 'shake-keyframes';
    style.textContent = `
      @keyframes inputShake {
        0%, 100% { transform: translateX(0); }
        20%       { transform: translateX(-6px); }
        40%       { transform: translateX(6px); }
        60%       { transform: translateX(-4px); }
        80%       { transform: translateX(4px); }
      }
    `;
    document.head.appendChild(style);
  }

  setTimeout(() => {
    el.style.borderColor = '';
    el.style.animation   = '';
  }, 1500);
}

/* ── 13. Testimonial Dots (Desktop hint) ── */
if (dots.length > 0) {
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      dots.forEach((d) => {
        d.classList.remove('dot--active');
        d.setAttribute('aria-selected', 'false');
      });
      dot.classList.add('dot--active');
      dot.setAttribute('aria-selected', 'true');
    });
  });

  // Auto-rotate dots every 4s
  let currentDot = 0;
  setInterval(() => {
    dots[currentDot].classList.remove('dot--active');
    dots[currentDot].setAttribute('aria-selected', 'false');
    currentDot = (currentDot + 1) % dots.length;
    dots[currentDot].classList.add('dot--active');
    dots[currentDot].setAttribute('aria-selected', 'true');
  }, 4000);
}

/* ── 14. Smooth Scroll for Anchor Links ── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const navHeight  = navbar.offsetHeight;
    const targetTop  = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});

/* ── 15. Pillar Card Keyboard Focus Glow ── */
document.querySelectorAll('.pillar-card, .way-card, .stat-card').forEach((card) => {
  card.addEventListener('focus', () => {
    card.style.outline = '2px solid hsl(330,80%,55%)';
    card.style.outlineOffset = '3px';
  });
  card.addEventListener('blur', () => {
    card.style.outline = '';
    card.style.outlineOffset = '';
  });
});

/* ── 16. Hero CTA Button ripple effect ── */
document.querySelectorAll('.btn').forEach((btn) => {
  btn.addEventListener('click', function (e) {
    const rect   = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size   = Math.max(rect.width, rect.height) * 2;

    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.25);
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top: ${e.clientY - rect.top - size / 2}px;
      transform: scale(0);
      animation: rippleAnim 0.55s var(--ease-out) forwards;
      pointer-events: none;
    `;

    this.appendChild(ripple);

    if (!document.getElementById('ripple-keyframes')) {
      const style = document.createElement('style');
      style.id = 'ripple-keyframes';
      style.textContent = `
        @keyframes rippleAnim {
          to { transform: scale(1); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    setTimeout(() => ripple.remove(), 600);
  });
});

/* ── 17. Prefers Reduced Motion ── */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  document.documentElement.style.setProperty('--dur-fast', '0ms');
  document.documentElement.style.setProperty('--dur-mid', '0ms');
  document.documentElement.style.setProperty('--dur-slow', '0ms');
  // Still run counters, just instantly
  startCounters();
}

/* ── 18. Page Load Fade-in ── */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';

  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});

/* ── 19. Console Easter Egg ── */
console.log(
  '%c♀ She Can Foundation',
  'color: #dc3c78; font-size: 18px; font-weight: bold; font-family: serif;'
);
console.log(
  '%cEmpowering Women. Transforming Communities.',
  'color: #9333ea; font-size: 12px;'
);
console.log(
  '%cBuilt with ❤️ for a better world.',
  'color: #6b7280; font-size: 11px;'
);
