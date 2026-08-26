(function () {
  "use strict";

  var wrapper = document.getElementById("quiltWrapper");
  var header = document.querySelector("header");
  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function clamp01(n) {
    return Math.min(Math.max(n, 0), 1);
  }

  function update() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    }

    if (!wrapper || reduceMotion) return;

    var rect = wrapper.getBoundingClientRect();
    var scrollable = wrapper.offsetHeight - window.innerHeight;
    var progress = scrollable > 0 ? clamp01(-rect.top / scrollable) : 1;
    root.style.setProperty("--quilt-progress", progress.toFixed(4));
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      update();
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
