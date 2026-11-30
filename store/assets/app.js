"use strict";
(function () {
  "use strict";
  var html = document.documentElement;
  var langBtn = document.getElementById("langBtn");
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
      if (/[<>]/.test(value)) el.innerHTML = value; /* static strings only */
      else el.textContent = value;
    }
    langBtn.textContent = lang === "ar" ? "English" : "العربية";
    try { localStorage.setItem("circuit-lang", lang); } catch (e) {}
  }
  langBtn.addEventListener("click", function () { applyLang(current === "en" ? "ar" : "en"); });
  try { if (localStorage.getItem("circuit-lang") === "ar") applyLang("ar"); } catch (e) {}

  var burger = document.getElementById("burger");
  var primary = document.getElementById("primary-nav");
  burger.addEventListener("click", function () {
    var open = primary.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  primary.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { primary.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  });

  /* category filter */
  var cats = Array.prototype.slice.call(document.querySelectorAll(".cat"));
  var cards = Array.prototype.slice.call(document.querySelectorAll("#productGrid .card"));
  cats.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      cats.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      cards.forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-cat") === filter;
        card.style.display = show ? "" : "none";
      });
    });
  });

  /* search: simple prompt-free jump to the shop */
  document.getElementById("searchBtn").addEventListener("click", function () {
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });

  /* reveal */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }
})();
