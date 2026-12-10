/* Dr. Nahid Al Bashar – Portfolio interactions */
(function () {
  'use strict';

  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');
  var toTop = document.querySelector('.to-top');

  /* Active page highlighting */
  var current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav-links a[href]').forEach(function (a) {
    var href = a.getAttribute('href').split('#')[0].toLowerCase();
    if (href === current) a.setAttribute('aria-current', 'page');
  });

  /* Mobile navigation */
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) setMenu(false); });
  }

  /* Sticky navbar shadow + back-to-top */
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('scrolled', y > 10);
    if (toTop) toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* Smooth scrolling for same-page anchors (offset handled by CSS scroll-padding) */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', id);
    });
  });

  /* Scroll reveal */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* Contact form validation (front-end demonstration only) */
  var form = document.getElementById('contact-form');
  if (form) {
    var rules = {
      name: {
        test: function (v) { return v.trim().length >= 3 && /[A-Za-z\u0980-\u09FF]/.test(v); },
        msg: 'Please enter your full name (at least 3 characters).'
      },
      phone: {
        test: function (v) { return /^(?:\+?88)?01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, '')); },
        msg: 'Enter a valid Bangladeshi mobile number, for example 01XXXXXXXXX.'
      },
      message: {
        test: function (v) { return v.trim().length >= 10; },
        msg: 'Please write a message of at least 10 characters.'
      }
    };

    function check(field) {
      var input = form.elements[field];
      var wrap = input.closest('.field');
      var ok = rules[field].test(input.value);
      wrap.classList.toggle('invalid', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      wrap.querySelector('.err').textContent = ok ? '' : rules[field].msg;
      return ok;
    }

    Object.keys(rules).forEach(function (f) {
      form.elements[f].addEventListener('blur', function () { check(f); });
      form.elements[f].addEventListener('input', function () {
        if (form.elements[f].closest('.field').classList.contains('invalid')) check(f);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var result = document.getElementById('form-result');
      var valid = Object.keys(rules).map(check).every(Boolean);
      if (!valid) {
        result.classList.remove('show');
        var first = form.querySelector('.invalid input, .invalid textarea');
        if (first) first.focus();
        return;
      }
      /* No backend exists: nothing is transmitted or stored. */
      result.classList.add('show');
      result.focus();
      form.reset();
    });
  }
})();
