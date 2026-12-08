/* ==========================================================================
   شفط البيارات بالكمبروسر — main.js
   Vanilla JS, no dependencies
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var header = doc.getElementById('siteHeader');
  var menuToggle = doc.getElementById('menuToggle');
  var mobileNav = doc.getElementById('mobileNav');
  var mobileBar = doc.getElementById('mobileBar');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header state + mobile bar ---------- */
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 18);
    if (mobileBar) {
      var show = y > 420;
      // hide the sticky bar while scrolling up fast near the top
      if (y < 240) show = false;
      mobileBar.classList.toggle('is-visible', show);
    }
    lastY = y;
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  function closeNav() {
    doc.body.classList.remove('nav-open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
  }
  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      var open = doc.body.classList.toggle('nav-open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  if (mobileNav) {
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
  }
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  /* ---------- reveal on scroll ---------- */
  var revealItems = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealItems.forEach(function (el) { io.observe(el); });
  }

  /* ---------- lightbox ---------- */
  var lightbox = doc.getElementById('lightbox');
  var lbImage = doc.getElementById('lbImage');
  var triggers = Array.prototype.slice.call(doc.querySelectorAll('[data-lightbox]'));
  var current = 0;

  function openAt(index) {
    if (!lightbox || !lbImage || !triggers.length) return;
    current = (index + triggers.length) % triggers.length;
    var link = triggers[current];
    lbImage.src = link.getAttribute('href');
    var inner = link.querySelector('img');
    lbImage.alt = inner ? inner.alt : '';
    lightbox.classList.add('is-open');
    doc.body.style.overflow = 'hidden';
  }
  function closeLb() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    doc.body.style.overflow = '';
  }
  triggers.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      openAt(i);
    });
  });
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      var action = e.target.closest('[data-lb]');
      if (action) {
        var kind = action.getAttribute('data-lb');
        if (kind === 'close') closeLb();
        if (kind === 'prev') openAt(current - 1);
        if (kind === 'next') openAt(current + 1);
        return;
      }
      if (e.target === lightbox) closeLb();
    });
  }
  doc.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') openAt(current + 1);   // RTL: left arrow = next
    if (e.key === 'ArrowRight') openAt(current - 1);
  });

  /* ---------- year ---------- */
  var year = doc.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- close the menu when a desktop layout returns ---------- */
  var mq = window.matchMedia('(min-width: 1000px)');
  function handleMq(e) { if (e.matches) closeNav(); }
  if (mq.addEventListener) mq.addEventListener('change', handleMq);
})();
