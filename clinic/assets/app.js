"use strict";
(function () {
  "use strict";

  /* language */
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
      if (/[<>]/.test(value)) el.innerHTML = value; /* static template strings only */
      else el.textContent = value;
    }
    var ph = document.querySelectorAll("[data-" + lang + "-ph]");
    for (var j = 0; j < ph.length; j++) {
      ph[j].placeholder = ph[j].getAttribute("data-" + lang + "-ph");
    }
    langBtn.textContent = lang === "ar" ? "English" : "العربية";
    try { localStorage.setItem("verdant-lang", lang); } catch (e) {}
  }
  langBtn.addEventListener("click", function () { applyLang(current === "en" ? "ar" : "en"); });
  try { if (localStorage.getItem("verdant-lang") === "ar") applyLang("ar"); } catch (e) {}

  /* mobile nav */
  var burger = document.getElementById("burger");
  var primary = document.getElementById("primary-nav");
  burger.addEventListener("click", function () {
    var open = primary.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  primary.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { primary.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  });

  /* booking form -> WhatsApp, nothing stored */
  var form = document.getElementById("bookForm");
  var msg = document.getElementById("formMsg");
  var CLINIC_WHATSAPP = "2030000000"; /* replace with the clinic's number, country code, no + */

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    var name = f["name"].value.trim();
    var phone = f["phone"].value.trim();
    var service = f["service"].value;
    var when = f["when"].value;
    var note = f["note"].value.trim();

    if (name.length < 2 || name.length > 80) {
      showError(html.lang === "ar" ? "اكتب الاسم صح (حرفين على الأقل)." : "Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[0-9+\s()-]{8,20}$/.test(phone)) {
      showError(html.lang === "ar" ? "رقم التليفون مش صحيح." : "That phone number does not look right.");
      return;
    }

    var lines = [
      html.lang === "ar" ? "طلب حجز موعد" : "Appointment request",
      (html.lang === "ar" ? "الاسم: " : "Name: ") + name,
      (html.lang === "ar" ? "التليفون: " : "Phone: ") + phone,
      (html.lang === "ar" ? "الخدمة: " : "Treatment: ") + service,
      (html.lang === "ar" ? "الوقت المفضل: " : "Preferred time: ") + when
    ];
    if (note) lines.push((html.lang === "ar" ? "ملاحظات: " : "Notes: ") + note);

    var url = "https://wa.me/" + CLINIC_WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
    msg.className = "msg";
    msg.textContent = "";
  });

  function showError(text) {
    msg.className = "msg err";
    msg.textContent = text;
  }

  /* reveal */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }
})();
