/* SAC — progressive enhancement, no framework or server required. */
(() => {
  'use strict';
  const doc = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress');
  const nav = document.querySelector('#navigation');
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu');
  };
  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  });
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); toggle.focus(); }
  });
  document.addEventListener('click', e => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) closeMenu();
  });
  window.matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);

  const visibleSections = navLinks.map(a => document.querySelector(a.hash)).filter(Boolean);
  let ticking = false;
  const updateScroll = () => {
    const top = window.scrollY;
    const max = doc.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, top / max) : 0) + ')';
    header.classList.toggle('scrolled', top > 12);
    let current = visibleSections[0].id;
    visibleSections.forEach(s => { if (s.getBoundingClientRect().top <= 150) current = s.id; });
    navLinks.forEach(a => {
      const active = a.hash === '#' + current;
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(updateScroll); ticking = true; }
  }, {passive:true});
  updateScroll();

  // Content is visible by default (including with JS disabled and reduced motion).
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    doc.classList.add('js');
    document.querySelectorAll('[data-stagger]').forEach(group => {
      [...group.querySelectorAll('[data-reveal]')].forEach((el, i) => el.style.setProperty('--reveal-delay', Math.min(i,5) * 65 + 'ms'));
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
      });
    },{threshold:0.08,rootMargin:'0px 0px 0px 0px'});
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    reducedMotion.addEventListener('change', e => {
      if (e.matches) { doc.classList.remove('js'); observer.disconnect(); }
    });
  }

  // Show today's Jakarta-time schedule; do not claim that a session is available.
  const now = new Date();
  try {
    const weekday = new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Jakarta',weekday:'short'}).format(now);
    const day = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(weekday);
    const row = document.querySelector('.schedule-row[data-day="' + day + '"]');
    if (row) {
      row.classList.add('is-today');
      row.setAttribute('aria-label', row.textContent.trim() + ', hari ini');
      document.querySelector('#today-note').textContent = 'Jadwal hari ini ditandai. Pastikan slot latihan dengan admin.';
    }
    document.querySelector('#year').textContent = new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',year:'numeric'}).format(now);
  } catch (_) {/* Static schedule remains available. */}

  // Single-question accordion. Native details/summary provides keyboard support.
  const questions = [...document.querySelectorAll('.faq-list details')];
  questions.forEach(question => question.addEventListener('toggle', () => {
    if (question.open) questions.forEach(other => { if (other !== question) other.open = false; });
  }));

  // Booking dialog uses native focus trapping and Escape handling.
  const dialog = document.querySelector('#booking-dialog');
  const form = document.querySelector('#booking-form');
  const select = document.querySelector('#program-select');
  let opener = null;
  const wa = 'https://wa.me/6285222235305?text=';
  document.querySelectorAll('[data-booking]').forEach(el => {
    el.addEventListener('click', e => {
      if (typeof dialog.showModal !== 'function') {
        if (el.tagName === 'BUTTON') window.location.href = wa + encodeURIComponent('Halo SAC, saya ingin bertanya tentang ' + (el.dataset.program || 'les renang') + '.');
        return;
      }
      e.preventDefault();
      closeMenu();
      opener = el;
      if (el.dataset.program) select.value = el.dataset.program;
      else select.value = '';
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      document.querySelector('#name').focus();
    });
  });
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    if (opener && document.contains(opener)) opener.focus();
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      'Halo SAC! Saya ingin konsultasi / daftar latihan renang.',
      '',
      'Nama: ' + String(data.get('name')).trim(),
      'Usia: ' + data.get('age'),
      'Program: ' + data.get('program'),
      ...(String(data.get('message')).trim() ? ['Catatan: ' + String(data.get('message')).trim()] : []),
      '',
      'Mohon informasi jadwal, lokasi kolam, dan biaya terbaru. Terima kasih.'
    ].join('\n');
    window.location.href = wa + encodeURIComponent(message);
  });
})();
