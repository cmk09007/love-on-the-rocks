/* Love on the Rocks — v3 "Neon Social"
   Three jobs: mobile nav, accessible form validation, scroll reveal.
   No dependencies. Nothing here is required for the page to be usable. */
(function () {
  'use strict';

  var doc = document;
  /* the 'js' class is set inline in <head> so .reveal never flashes visible */

  /* ---------- 1. mobile nav ---------- */
  var toggle = doc.getElementById('navToggle');
  var nav = doc.getElementById('siteNav');

  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    // Desktop layout shows the nav unconditionally; drop the open state on resize.
    window.addEventListener('resize', function () {
      if (window.innerWidth > 880) setOpen(false);
    });
  }

  /* ---------- 2. quote form validation ---------- */
  var form = doc.getElementById('quoteForm');

  if (form) {
    form.setAttribute('novalidate', ''); // take over from the native bubbles
    var status = doc.getElementById('formStatus');

    var messageFor = function (input) {
      var value = input.value.trim();
      var label = (input.labels && input.labels[0] ? input.labels[0].textContent : 'This field')
        .replace('*', '').trim();

      if (input.required && !value) {
        return input.tagName === 'SELECT' ? 'Pick an event type.' : label + ' is required.';
      }
      if (!value) return '';
      if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        return 'That email address looks incomplete.';
      }
      if (input.type === 'tel' && value.replace(/\D/g, '').length < 10) {
        return 'Phone numbers need at least 10 digits.';
      }
      if (input.type === 'number') {
        var n = Number(value);
        if (!n || n < 1) return 'Give us a rough headcount — even a guess helps.';
      }
      return '';
    };

    var show = function (input, msg) {
      var box = doc.getElementById('err-' + input.id);
      if (box) box.textContent = msg;
      if (msg) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
      return !msg;
    };

    var fields = Array.prototype.slice.call(
      form.querySelectorAll('.field input[id], .field select[id], .field textarea[id]')
    );

    fields.forEach(function (input) {
      input.addEventListener('blur', function () { show(input, messageFor(input)); });
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') show(input, messageFor(input));
      });
    });

    form.addEventListener('submit', function (e) {
      // Honeypot: a filled hidden field means a bot. Drop it without feedback.
      var trap = form.querySelector('input[name="_gotcha"]');
      if (trap && trap.value) { e.preventDefault(); return; }

      var first = null;
      fields.forEach(function (input) {
        if (!show(input, messageFor(input)) && !first) first = input;
      });

      if (first) {
        e.preventDefault();
        if (status) status.textContent = 'Almost — fix the highlighted fields and send it again.';
        first.focus();
      } else if (status) {
        status.textContent = '';
      }
    });
  }

  /* ---------- 3. scroll reveal (skipped entirely under reduced motion) ---------- */
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!still && 'IntersectionObserver' in window) {
    var targets = doc.querySelectorAll(
      '.sec__head, .svc__item, .step, .block__in, .tier, .drink, .gal__slot, .about__body, .about__media, .about__facts, .qa, .quote__pitch, .form'
    );

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    Array.prototype.forEach.call(targets, function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 6) * 35 + 'ms';
      io.observe(el);
    });

    // Safety net: the reveal is a nicety, never a gate. If the page is still
    // sitting here after a couple of seconds (headless render, print, a tab that
    // never got scrolled), everything becomes visible regardless.
    window.setTimeout(function () {
      Array.prototype.forEach.call(doc.querySelectorAll('.reveal:not(.is-in)'), function (el) {
        el.classList.add('is-in');
      });
    }, 2500);
  }
})();
