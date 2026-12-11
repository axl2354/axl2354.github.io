import { initGallery } from './gallery.js';
import { initShowcase } from './3d-showcase.js';

/**
 * Main site interactions.
 * - Mobile navigation
 * - Header scroll state
 * - Smooth anchor scrolling
 * - Section reveal animations (respects prefers-reduced-motion)
 * - Active nav link highlighting
 */
document.documentElement.classList.add('js');

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));

  const setOpen = (open) => {
    toggle.classList.toggle('is-open', open);
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.classList.contains('is-open');
    setOpen(!isOpen);
  });

  // Close menu when a nav link is clicked
  links.forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Close when clicking outside the header
  document.addEventListener('click', (e) => {
    const header = document.getElementById('site-header');
    if (!header) return;
    const isOpen = toggle.classList.contains('is-open');
    if (isOpen && !header.contains(e.target)) {
      setOpen(false);
    }
  });

  // Reset menu state when resizing to desktop
  let resizeTimer;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (window.innerWidth > 980) {
        setOpen(false);
      }
    }, 100);
  });
}

function initSmoothAnchors() {
  const anchors = Array.from(document.querySelectorAll('a[href^="#"]'));

  anchors.forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const header = document.getElementById('site-header');
      const headerH = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;

      window.scrollTo({
        top: Math.max(top, 0),
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });

      // Update hash without jumping
      history.pushState(null, '', href);

      // Move focus for accessibility (if target isn't naturally focusable)
      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });
    });
  });
}

function initReveal() {
  const items = Array.from(document.querySelectorAll('.reveal'));
  if (!items.length) return;

  // If reduced motion is preferred, show everything immediately.
  if (prefersReducedMotion()) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  items.forEach((el) => observer.observe(el));
}

function initActiveNav() {
  const links = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = links
    .map((link) => {
      const id = link.getAttribute('href');
      const section = id ? document.querySelector(id) : null;
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  if (!sections.length) return;

  const setActive = () => {
    const headerH = (document.getElementById('site-header')?.offsetHeight || 0) + 120;
    let current = null;

    sections.forEach(({ link, section }) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= headerH && rect.bottom > headerH) {
        current = link;
      }
    });

    sections.forEach(({ link }) => {
      const isActive = link === current;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  setActive();
  window.addEventListener('scroll', setActive, { passive: true });
  window.addEventListener('resize', setActive);
}

function init() {
  initHeader();
  initNav();
  initSmoothAnchors();
  initReveal();
  initActiveNav();
  initGallery();
  initShowcase();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
