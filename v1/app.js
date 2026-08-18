/* Love on the Rocks — v1 "Midnight Velvet"
   Three jobs: the mobile nav toggle, the scroll reveal, the quote-form validation.
   No dependencies. Nothing here is required for the page to be readable. */

(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------- nav ---- */

  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");

  if (burger && nav) {
    var setNav = function (open) {
      nav.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    };

    burger.addEventListener("click", function () {
      setNav(burger.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { setNav(false); }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
        setNav(false);
        burger.focus();
      }
    });

    // Desktop layout shows the nav regardless; drop the open state so it can't
    // come back mid-flight when the window is narrowed again.
    // Guarded: MediaQueryList.addEventListener is Safari 14+. Throwing here would
    // abort the IIFE and leave every .reveal stuck at opacity 0 — a blank page.
    var wide = window.matchMedia("(min-width: 900px)");
    var onWide = function (e) { if (e.matches) { setNav(false); } };
    if (wide.addEventListener) { wide.addEventListener("change", onWide); }
    else if (wide.addListener) { wide.addListener(onWide); }
  }

  /* ------------------------------------------------------------- reveal ---- */

  var revealables = document.querySelectorAll(".reveal");

  var showAll = function () {
    for (var i = 0; i < revealables.length; i++) {
      revealables[i].classList.add("is-in");
    }
  };

  if (reduced || !("IntersectionObserver" in window)) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });

    revealables.forEach(function (el) { io.observe(el); });
  }

  /* --------------------------------------------------------------- form ---- */

  var form = document.getElementById("quote-form");
  if (!form) { return; }

  form.setAttribute("novalidate", "novalidate");

  var status = document.getElementById("form-status");
  var fields = form.querySelectorAll("input[required], select[required]");
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var errorFor = function (field) {
    var id = field.getAttribute("aria-describedby");
    return id ? document.getElementById(id) : null;
  };

  var problem = function (field) {
    var value = field.value.trim();
    if (!value) { return true; }
    if (field.type === "email") { return !emailRe.test(value); }
    if (field.type === "number") {
      var n = Number(value);
      return !isFinite(n) || n < 1;
    }
    return false;
  };

  var mark = function (field, bad) {
    var err = errorFor(field);
    if (bad) {
      field.setAttribute("aria-invalid", "true");
      if (err) { err.hidden = false; }
    } else {
      field.removeAttribute("aria-invalid");
      if (err) { err.hidden = true; }
    }
  };

  fields.forEach(function (field) {
    var recheck = function () {
      if (field.getAttribute("aria-invalid") === "true") { mark(field, problem(field)); }
    };
    field.addEventListener("input", recheck);
    field.addEventListener("change", recheck);
    field.addEventListener("blur", function () {
      if (field.value.trim()) { mark(field, problem(field)); }
    });
  });

  form.addEventListener("submit", function (e) {
    var first = null;

    fields.forEach(function (field) {
      var bad = problem(field);
      mark(field, bad);
      if (bad && !first) { first = field; }
    });

    if (first) {
      e.preventDefault();
      if (status) {
        status.textContent = "A few details are still missing — they are marked below.";
      }
      first.focus();
      return;
    }

    if (status) { status.textContent = ""; }
  });

})();
