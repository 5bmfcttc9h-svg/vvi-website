// VvI — Main JavaScript

// --- Site loader + text scramble (runs immediately on parse) ---
(function () {
  const loader = document.getElementById('siteLoader');
  if (!loader) return;

  document.body.style.overflow = 'hidden';

  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

  function scramble(el, target, duration, onDone) {
    const totalFrames = Math.round(duration / 16);
    let frame = 0;
    function tick() {
      const progress = frame / totalFrames;
      const revealed = Math.floor(progress * target.length);
      let out = '';
      for (let i = 0; i < target.length; i++) {
        if (i < revealed || target[i] === ' ') {
          out += target[i];
        } else {
          out += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }
      el.textContent = out;
      if (++frame <= totalFrames) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target;
        if (onDone) onDone();
      }
    }
    requestAnimationFrame(tick);
  }

  const vviEl = document.getElementById('loaderVVI');
  const barEl = document.getElementById('loaderBar');
  const isMobile = window.innerWidth <= 768;

  // On desktop: scramble VVI. On mobile: just show it cleanly (CSS handles fade-in)
  if (vviEl && !isMobile) scramble(vviEl, 'VVI', 540);

  // Fill progress bar + show subtitle
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (barEl) barEl.style.width = '100%';
    loader.classList.add('active');
  }));

  function dismiss() {
    loader.classList.add('done');
    document.body.style.overflow = '';
    // Scramble hero h1 only on desktop (mobile: too slow, not needed)
    if (!isMobile) {
      const h1 = document.querySelector('.hero h1');
      if (h1) {
        const orig = h1.textContent.trim();
        scramble(h1, orig, 820);
      }
    }
  }

  const dismissTimer = setTimeout(dismiss, 1250);

  // Click anywhere on loader to skip
  loader.addEventListener('click', () => {
    clearTimeout(dismissTimer);
    dismiss();
  }, { once: true });

  loader.addEventListener('transitionend', () => loader.remove(), { once: true });
})();

document.addEventListener('DOMContentLoaded', () => {

  // --- Hero slideshow ---
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1) {
    let current = 0;
    slides[0].classList.add('active');
    setInterval(() => {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 5000);
  } else if (slides.length === 1) {
    slides[0].classList.add('active');
  }

  // --- Cursor spotlight on hero ---
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
      const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
      hero.style.setProperty('--mouse-x', x + '%');
      hero.style.setProperty('--mouse-y', y + '%');
    });

    hero.addEventListener('mouseleave', () => {
      hero.style.setProperty('--mouse-x', '50%');
      hero.style.setProperty('--mouse-y', '42%');
    });
  }

  // --- Mobile nav toggle ---
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.nav-mobile');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Nav scroll border ---
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.style.borderBottomColor = window.scrollY > 10
        ? 'rgba(0,0,0,0.1)'
        : 'rgba(0,0,0,0.07)';
    }, { passive: true });
  }

  // --- Intersection Observer: fade-in on scroll ---
  const fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(el => observer.observe(el));
  }

  // --- Active nav link ---
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

});
