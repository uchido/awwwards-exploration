/* Orchestrated clone — preloader sequence */
(function () {
  "use strict";
  var OS = window.OS;

  OS.runPreloader = function () {
    return new Promise(function (resolve) {
      var page = document.querySelector(".pageRoot");
      var root = OS.$("[data-preloader]");
      var loading = OS.$("[data-preloader-loading]");
      var count = OS.$("[data-preloader-count]");
      var progress = root ? root.querySelector("progress") : null;
      var live = root ? root.querySelector('[aria-live="polite"]') : null;
      var logo = OS.$("[data-preloader-logo]");
      var layer = OS.$("[data-logo-layer]");
      var soundLine = OS.$("[data-sound-line]");

      if (!root || !OS.gsap || OS.reduce) {
        if (page) page.style.opacity = "1";
        if (root) root.setAttribute("data-done", "");
        if (soundLine) { soundLine.style.opacity = "1"; soundLine.style.visibility = "visible"; }
        resolve();
        return;
      }

      var gsap = OS.gsap;
      gsap.set(page, { opacity: 1 });

      var state = { v: 0 };
      var setCount = function () {
        var n = Math.round(state.v);
        if (count) count.textContent = String(n);
        if (progress) { progress.value = n; progress.setAttribute("aria-valuenow", String(n)); }
        if (live) live.textContent = n + "%";
      };

      var tl = gsap.timeline({ onComplete: resolve });

      tl.set(loading, { autoAlpha: 1 }, 0);
      tl.fromTo(
        layer,
        { yPercent: 40, scale: 0.55 },
        { yPercent: 0, scale: 1, duration: 1.15, ease: "power3.out" },
        0.1
      );
      tl.set(logo, { autoAlpha: 1 }, 0.1);
      tl.to(
        state,
        { v: 100, duration: 1.7, ease: "power1.inOut", onUpdate: setCount },
        0
      );
      tl.to(loading, { autoAlpha: 0, duration: 0.4, ease: "power2.out" }, 1.75);
      tl.to(
        logo,
        { autoAlpha: 0, scale: 1.14, duration: 0.75, ease: "power2.inOut" },
        2.15
      );
      tl.to(
        soundLine,
        { autoAlpha: 1, duration: 0.6, ease: "power2.out" },
        2.35
      );
      tl.set(root, { attr: { "data-done": "" } }, 2.95);
    });
  };
})();
