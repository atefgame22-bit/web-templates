"use strict";
(function () {
  "use strict";

  /* ---- language toggle (EN / AR) ---- */
  var langBtn = document.getElementById("langBtn");
  var html = document.documentElement;
  var current = "en";

  function applyLang(lang) {
    current = lang;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    var nodes = document.querySelectorAll("[data-" + lang + "]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var value = el.getAttribute("data-" + lang);
      if (value === null) continue;
      if (/[<>]/.test(value)) {
        el.innerHTML = value; /* only static template strings, never user input */
      } else {
        el.textContent = value;
      }
    }
    langBtn.textContent = lang === "ar" ? "English" : "العربية";
    try { localStorage.setItem("nour-lang", lang); } catch (e) {}
  }

  langBtn.addEventListener("click", function () {
    applyLang(current === "en" ? "ar" : "en");
  });

  try {
    var saved = localStorage.getItem("nour-lang");
    if (saved === "ar") applyLang("ar");
  } catch (e) {}

  /* ---- sticky nav ---- */
  var nav = document.querySelector(".nav");
  function onScroll() {
    if (window.scrollY > 40) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- mobile nav ---- */
  var burger = document.getElementById("burger");
  var primary = document.getElementById("primary-nav");
  burger.addEventListener("click", function () {
    var open = primary.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  primary.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      primary.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  /* ---- menu tabs ---- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute("aria-selected", selected ? "true" : "false");
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { selectTab(tab); });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(index + 1) % tabs.length];
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); next.focus(); selectTab(next); }
    });
  });

  /* ---- reveal on scroll ---- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }
})();
