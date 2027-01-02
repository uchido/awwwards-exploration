/* Orchestrated clone — boot: cursor, credits, orchestration */
(function () {
  "use strict";
  var OS = window.OS;
  var gsap = OS.gsap;

  /* ================= custom cursor ================= */
  function initCursor() {
    var root = OS.$("[data-cursor]");
    var dot = OS.$("[data-cursor-dot]");
    if (!root || !dot || OS.coarse) return;
    var tx = -100, ty = -100, x = -100, y = -100, scale = 1, targetScale = 1;

    window.addEventListener("pointermove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      document.documentElement.setAttribute("data-pointer-seen", "");
      var t = e.target instanceof Element ? e.target.closest("a,button,[data-hover-panel]") : null;
      targetScale = t ? 2.1 : 1;
    }, { passive: true });

    (function loop() {
      x = OS.lerp(x, tx, 0.2);
      y = OS.lerp(y, ty, 0.2);
      scale = OS.lerp(scale, targetScale, 0.16);
      dot.style.transform =
        "translate3d(" + (x - 7) + "px," + (y - 7) + "px,0) scale(" + scale.toFixed(3) + ")";
      requestAnimationFrame(loop);
    })();
  }

  /* ================= credits overlay ================= */
  function initCredits() {
    var overlay = OS.$("[data-credits]");
    var openBtn = OS.$("[data-credits-open]");
    if (!overlay || !openBtn) return;
    var closeBtn = OS.$("[data-credits-close]", overlay);
    var content = OS.$("[data-credits-content]", overlay);
    var open = false;

    function show() {
      if (open) return;
      open = true;
      overlay.hidden = false;
      document.documentElement.setAttribute("data-credits-open", "");
      document.body.style.overflow = "hidden";
      requestAnimationFrame(function () { overlay.setAttribute("data-open", ""); });
      if (gsap && content && !OS.reduce) {
        gsap.fromTo(
          OS.$$(".CreditsOverlay_title, .CreditsOverlay_row, .CreditsOverlay_note", overlay),
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "power3.out", delay: 0.12 }
        );
      }
    }

    function hide() {
      if (!open) return;
      open = false;
      overlay.removeAttribute("data-open");
      document.documentElement.removeAttribute("data-credits-open");
      document.body.style.overflow = "";
      setTimeout(function () { overlay.hidden = true; }, 450);
    }

    openBtn.addEventListener("click", show);
    if (closeBtn) closeBtn.addEventListener("click", hide);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) hide();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && open) hide();
    });
  }

  /* ================= boot ================= */
  function boot() {
    OS.initGlass();
    initCursor();
    initCredits();
    OS.initHero();
    OS.initSections();
    OS.initGallery();

    // refresh ScrollTrigger once fonts / layout settle
    if (OS.ST) {
      window.addEventListener("load", function () { OS.ST.refresh(); });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { OS.ST.refresh(); });
      }
    }

    OS.runPreloader().then(function () {
      OS.playHeroIntro();
      OS.updateIndicator();
      if (OS.ST) OS.ST.refresh();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
