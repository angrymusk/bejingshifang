/* =========================================
   SHIFANG TIANCHENG — MAIN JS
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

  // --- Nav scroll effect ---
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Mobile nav toggle ---
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    // Close on link click
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Scroll reveal ---
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // --- Smooth anchor scrolling with nav offset ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // --- Active nav link highlight on scroll ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav__links a');
  const navH      = () => parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav__links a[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: `-${navH()}px 0px -60% 0px` });

  sections.forEach(s => sectionObserver.observe(s));

  // --- Hero title stagger on load ---
  const heroTitle = document.querySelector('.hero__title');
  if (heroTitle) {
    const spans = heroTitle.querySelectorAll('span, em');
    spans.forEach((s, i) => {
      s.style.opacity = '0';
      s.style.transform = 'translateY(24px)';
      s.style.transition = `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${0.3 + i * 0.15}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${0.3 + i * 0.15}s`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          s.style.opacity = '1';
          s.style.transform = 'none';
        });
      });
    });
  }

  // --- Icon grid hover ripple ---
  document.querySelectorAll('.icon-cell').forEach((cell, i) => {
    cell.addEventListener('mouseenter', () => {
      cell.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1.12)' },
        { transform: 'scale(1)' }
      ], { duration: 400, easing: 'cubic-bezier(0.16,1,0.3,1)' });
    });
  });

});
