/* ═══════════════════════════════════════════════════
   Dr. Eduardo Yépez — Pediatra Neonatólogo
   Scripts — Enhanced interactions & animations
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Check for reduced motion preference ── */
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── DOM refs ── */
  var navbar = document.getElementById('navbar');
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  var navOverlay = document.getElementById('navOverlay');
  var allNavAnchors = navLinks.querySelectorAll('a');
  /* (appointment form removed — booking now via WhatsApp link) */

  /* ── Sticky navbar ── */
  var lastScroll = 0;
  function handleScroll() {
    var scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 30);
    lastScroll = scrollY;
    updateActiveLink();
  }
  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ── Mobile menu ── */
  function openMenu() {
    hamburger.classList.add('active');
    navLinks.classList.add('active');
    navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    navLinks.classList.contains('active') ? closeMenu() : openMenu();
  });
  navOverlay.addEventListener('click', closeMenu);

  /* Close on Escape key */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
      closeMenu();
      hamburger.focus();
    }
  });

  /* Close menu on link click */
  allNavAnchors.forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  /* ── Active nav link on scroll ── */
  var sections = document.querySelectorAll('section[id]');
  function updateActiveLink() {
    var scrollPos = window.scrollY + 220;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        allNavAnchors.forEach(function (a) {
          a.classList.remove('active');
          if (a.getAttribute('href') === '#' + id) {
            a.classList.add('active');
          }
        });
      }
    });
  }

  /* ── Scroll animations with stagger support ── */
  if (!prefersReduced) {
    var animatedEls = document.querySelectorAll('[data-animate]');
    var STAGGER_DELAY = 120; /* ms between staggered items */

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var stagger = el.getAttribute('data-stagger');
          var delay = stagger !== null ? parseInt(stagger, 10) * STAGGER_DELAY : 0;

          setTimeout(function () {
            el.classList.add('visible');
          }, delay);

          observer.unobserve(el);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    animatedEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ── Gentle parallax on hero background ── */
  if (!prefersReduced) {
    var heroBg = document.querySelector('.hero-bg img');
    if (heroBg) {
      var heroSection = document.querySelector('.hero');
      var heroHeight = heroSection ? heroSection.offsetHeight : 900;

      window.addEventListener('scroll', function () {
        if (window.scrollY < heroHeight) {
          var offset = window.scrollY * 0.25;
          heroBg.style.transform = 'translateY(' + offset + 'px) scale(1.08)';
        }
      }, { passive: true });

      /* Initial scale for parallax headroom */
      heroBg.style.transform = 'scale(1.08)';
    }
  }


  /* ── Initial call ── */
  handleScroll();
})();
