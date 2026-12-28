(function () {
  var d = document, $ = function (s) { return d.querySelector(s); };

  // 18+
  var modal = $("#ageModal"), yes = $("#yesBtn"), no = $("#noBtn");
  if (!modal.hidden) { yes.focus(); d.body.style.overflow = "hidden"; }
  yes.addEventListener("click", function () {
    try { localStorage.setItem("ageConfirmed", "true"); } catch (_) {}
    modal.hidden = true; d.body.style.overflow = "";
  });
  no.addEventListener("click", function () { location.href = "https://www.google.es"; });
  modal.addEventListener("keydown", function (e) {
    if (e.key === "Tab") { e.preventDefault(); (d.activeElement === yes ? no : yes).focus(); }
  });

  // menú
  var burger = $("#hamburger"), nav = $("#nav");
  function menu(open) { nav.classList.toggle("active", open); burger.classList.toggle("active", open); burger.setAttribute("aria-expanded", open); }
  burger.addEventListener("click", function () { menu(!nav.classList.contains("active")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
  d.addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });

  // portada
  var slider = $("#hero-slider");
  if (slider) {
    var wrap = slider.querySelector(".slides"), slides = [].slice.call(wrap.children), dots = [].slice.call(slider.querySelectorAll(".indicator"));
    var cur = 0, timer = null, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var go = function (i) {
      cur = (i + slides.length) % slides.length;
      wrap.style.transform = "translateX(-" + cur * 100 + "%)";
      slides.forEach(function (s, k) { s.inert = k !== cur; if (k === cur) s.removeAttribute("aria-hidden"); else s.setAttribute("aria-hidden", "true"); });
      dots.forEach(function (b, k) { b.classList.toggle("active", k === cur); });
    };
    var stop = function () { clearInterval(timer); timer = null; };
    var play = function () { stop(); if (!still) timer = setInterval(function () { go(cur + 1); }, 5000); };
    slider.querySelector(".prev").addEventListener("click", function () { go(cur - 1); });
    slider.querySelector(".next").addEventListener("click", function () { go(cur + 1); });
    dots.forEach(function (b, i) { b.addEventListener("click", function () { go(i); }); });
    slider.addEventListener("mouseenter", stop); slider.addEventListener("mouseleave", play);
    slider.addEventListener("focusin", stop); slider.addEventListener("focusout", play);
    var x = null;
    slider.addEventListener("touchstart", function (e) { x = e.touches[0].clientX; stop(); }, { passive: true });
    slider.addEventListener("touchend", function (e) { var m = e.changedTouches[0].clientX - x; if (Math.abs(m) > 40) go(cur + (m < 0 ? 1 : -1)); play(); });
    play();
  }

  // filtros
  d.querySelectorAll("[data-filter-for]").forEach(function (bar) {
    var items = [].slice.call(d.querySelectorAll(bar.dataset.filterFor + " > [data-cat]")), tabs = [].slice.call(bar.children);
    function set(tab) {
      tabs.forEach(function (t) { t.classList.toggle("active", t === tab); t.setAttribute("aria-pressed", t === tab); });
      items.forEach(function (i) { i.hidden = !!tab.dataset.f && i.dataset.cat.split(" ").indexOf(tab.dataset.f) < 0; });
    }
    tabs.forEach(function (t) { t.addEventListener("click", function () { set(t); }); });
    set(tabs[0]); bar.hidden = false;
  });

  // fotos de la ficha
  var box = $(".prod-img");
  if (box) {
    var big = box.querySelector("img"), alts = JSON.parse(box.dataset.alts);
    box.querySelectorAll(".thumbs button").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = "/images/web/" + box.dataset.id + "-" + b.dataset.n;
        big.srcset = p + "-400.webp 400w, " + p + "-720.webp 720w"; big.src = p + "-720.webp"; big.alt = alts[b.dataset.n - 1];
        box.querySelectorAll(".thumbs button").forEach(function (o) { o.classList.toggle("active", o === b); });
      });
    });
  }
})();
