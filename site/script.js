/* ═══════════════════════════════════════════
   Dr. Eduardo Yépez — Pediatra Neonatólogo
   Scripts
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── DOM refs ── */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');
  const allNavAnchors = navLinks.querySelectorAll('a');
  const form = document.getElementById('appointmentForm');

  /* ── Sticky navbar shadow ── */
  function handleScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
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

  /* Close menu on link click */
  allNavAnchors.forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  /* ── Active nav link on scroll ── */
  const sections = document.querySelectorAll('section[id]');
  function updateActiveLink() {
    var scrollPos = window.scrollY + 120;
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

  /* ── Scroll animations ── */
  var animatedEls = document.querySelectorAll('[data-animate]');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  animatedEls.forEach(function (el) {
    observer.observe(el);
  });

  /* ── Form submission ── */
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nombre = form.nombre.value.trim();
      var correo = form.correo.value.trim();
      var fecha = form.fecha.value;
      var hora = form.hora.value;

      /* Build WhatsApp message */
      var msg = 'Hola Dr. Eduardo Yépez, me gustaría agendar una cita.\n\n'
        + 'Nombre: ' + nombre + '\n'
        + 'Correo: ' + correo + '\n'
        + 'Fecha: ' + fecha + '\n'
        + 'Hora: ' + hora;

      var waUrl = 'https://wa.me/593982557886?text=' + encodeURIComponent(msg);
      window.open(waUrl, '_blank');

      form.reset();
    });
  }

  /* ── Set min date for appointment ── */
  var fechaInput = document.getElementById('fecha');
  if (fechaInput) {
    var today = new Date().toISOString().split('T')[0];
    fechaInput.setAttribute('min', today);
  }

  /* ── Initial call ── */
  handleScroll();
})();
