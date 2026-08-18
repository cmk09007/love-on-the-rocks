/* ==========================================================================
   Love on the Rocks — v2 "Coastal Citrus"
   Vanilla JS, no dependencies. Everything here is progressive enhancement:
   with JS off the page still reads, the FAQ still opens, and the form still
   posts (native browser validation takes over).
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  var reduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- nav --- */
  var toggle = document.getElementById('navToggle');
  var panel = document.getElementById('navPanel');

  if (toggle && panel) {
    var setNav = function (open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.classList.toggle('open', open);
    };

    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // close after jumping to a section
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setNav(false); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setNav(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (toggle.getAttribute('aria-expanded') !== 'true') { return; }
      if (!panel.contains(e.target) && !toggle.contains(e.target)) { setNav(false); }
    });

    // the desktop layout shows the nav inline; drop the open state on resize
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) { setNav(false); }
    });
  }

  /* ------------------------------------------------------- current year --- */
  var yr = document.getElementById('yr');
  if (yr) { yr.textContent = String(new Date().getFullYear()); }

  /* ------------------------------------------------------------- form ---- */
  var form = document.getElementById('quoteForm');

  if (form) {
    var status = document.getElementById('formStatus');

    // take over validation so the messages are ours and stay on-page
    form.setAttribute('novalidate', 'novalidate');

    var rules = [
      { id: 'q-name',   err: 'e-name',   msg: 'Please tell us your name.' },
      { id: 'q-email',  err: 'e-email',  msg: 'We need an email to send your proposal to.' },
      { id: 'q-phone',  err: 'e-phone',  msg: 'A phone number helps us sort details fast.' },
      { id: 'q-date',   err: 'e-date',   msg: 'Which date are you planning for?' },
      { id: 'q-type',   err: 'e-type',   msg: 'Pick the closest event type.' },
      { id: 'q-guests', err: 'e-guests', msg: 'Roughly how many guests?' },
      { id: 'q-city',   err: 'e-city',   msg: 'Where is it? A city is plenty.' }
    ];

    var problem = function (field) {
      var v = (field.el.value || '').trim();

      if (!v) { return field.msg; }

      if (field.id === 'q-email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        return 'That email looks off — mind checking it?';
      }

      if (field.id === 'q-phone' && (v.replace(/\D/g, '').length < 10)) {
        return 'Please include the area code.';
      }

      if (field.id === 'q-guests') {
        var n = Number(v);
        if (!isFinite(n) || n < 1) { return 'Give us a number — a rough guess is fine.'; }
        if (n > 2000) { return 'Over 2,000 guests? Call us, that one needs a conversation.'; }
      }

      if (field.id === 'q-date') {
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        var picked = new Date(v + 'T00:00:00');
        if (!isNaN(picked.getTime()) && picked < today) {
          return 'That date has already passed.';
        }
      }

      return null;
    };

    var mark = function (field) {
      var msg = problem(field);
      field.el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      field.box.textContent = msg || '';
      field.box.classList.toggle('show', !!msg);
      return !msg;
    };

    var fields = [];
    rules.forEach(function (r) {
      var el = document.getElementById(r.id);
      var box = document.getElementById(r.err);
      if (!el || !box) { return; }
      var field = { id: r.id, msg: r.msg, el: el, box: box, touched: false };
      fields.push(field);

      el.addEventListener('blur', function () {
        field.touched = true;
        mark(field);
      });

      // once a field has been flagged, clear the flag as soon as it's fixed
      el.addEventListener('input', function () {
        if (field.touched && field.el.getAttribute('aria-invalid') === 'true') { mark(field); }
      });
      el.addEventListener('change', function () {
        if (field.touched) { mark(field); }
      });
    });

    form.addEventListener('submit', function (e) {
      var bad = [];

      fields.forEach(function (field) {
        field.touched = true;
        if (!mark(field)) { bad.push(field); }
      });

      if (!bad.length) {
        if (status) {
          status.className = 'form-status is-ok show';
          status.textContent = 'Sending your request…';
        }
        return; // let it post to Formspree
      }

      e.preventDefault();

      if (status) {
        // class first: the node must be in the a11y tree before the text lands,
        // or the polite announcement can be dropped
        status.className = 'form-status is-error show';
        status.textContent = bad.length === 1
          ? 'One field still needs a look. It is marked below.'
          : bad.length + ' fields still need a look. They are marked below.';
      }

      bad[0].el.focus();
      if (bad[0].el.scrollIntoView) {
        bad[0].el.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
      }
    });
  }

  /* ----------------------------------------------------------- reveal ---- */
  /* Content is visible by default. Only when JS runs AND motion is welcome do
     we opt elements into a gentle rise, so nothing can ship blank. */
  if (!reduced && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.svc, .step, .tier, .drink, .shot, .savings, .about-copy, .about-art, .qa, .qform, .quote-side'
    );

    if (targets.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) { return; }
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

      targets.forEach(function (el, i) {
        el.classList.add('reveal');
        // stagger within a group, capped so nothing waits long
        el.style.transitionDelay = ((i % 4) * 60) + 'ms';
        io.observe(el);
      });
    }
  }

})();
