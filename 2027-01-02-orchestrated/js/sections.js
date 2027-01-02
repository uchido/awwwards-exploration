/* Orchestrated clone — sections: reveals, collaborations ticker follower, copy actions */
(function () {
  "use strict";
  var OS = window.OS;
  var gsap = OS.gsap;

  /* ================= generic reveals ================= */
  function initReveals() {
    OS.$$("[data-reveal]").forEach(function (el) {
      var bigText =
        el.classList.contains("AboutSection_content__iWHE5") ||
        el.classList.contains("BottomSpacer_text__Ancpu");
      OS.reveal(el, bigText ? { words: true, y: 30, stagger: 0.02, duration: 1.1, start: "top 88%" } : {});
    });

    // gallery header pieces
    var header = OS.$("[data-case-header]");
    if (header) {
      OS.$$("[data-client],[data-title],[data-description]", header).forEach(function (el, i) {
        OS.reveal(el, { y: 30, duration: 1, stagger: 0, start: "top 88%", trigger: el });
        void i;
      });
    }
  }

  /* ================= collaborations: char proximity ================= */
  function initCollabChars() {
    var text = OS.$(".CollaborationsSection_text__KyuP5");
    if (!text || OS.coarse) return;
    var chars = OS.splitChars(text).filter(function (c) {
      return !c.closest("[data-hover-panel]");
    });
    // the link words stay untouched — re-split inside links too but exclude them above
    chars.forEach(function (c) { c.style.transition = "color 1.2s ease 0.3s"; });
    var active = new Set();
    var raf = 0, mx = -9999, my = -9999;

    function tick() {
      raf = 0;
      for (var i = 0; i < chars.length; i++) {
        var c = chars[i];
        var r = c.getBoundingClientRect();
        if (r.bottom < -40 || r.top > window.innerHeight + 40) {
          if (active.has(c)) {
            active.delete(c);
            c.style.transition = "color 1.2s ease 0.3s";
            c.style.color = "";
          }
          continue;
        }
        var cx = r.left + r.width / 2;
        var cy = r.top + r.height / 2;
        var d = Math.hypot(mx - cx, my - cy);
        if (d < 100) {
          if (!active.has(c)) {
            active.add(c);
            c.style.transition = "none";
          }
          var a = Math.round(255 - 128 * (1 - d / 100));
          c.style.color = "rgb(" + a + "," + a + "," + a + ")";
        } else if (active.has(c)) {
          active.delete(c);
          c.style.transition = "color 1.2s ease 0.3s";
          c.style.color = "rgb(255,255,255)";
        }
      }
    }

    window.addEventListener("pointermove", function (e) {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
  }

  /* ================= ticker follower ================= */
  function initFollower() {
    var follower = OS.$("[data-follower]");
    if (!follower) return;
    var tickers = {
      awards: OS.$('[data-ticker="awards"]', follower),
      clients: OS.$('[data-ticker="clients"]', follower)
    };
    var copyPanel = OS.$("[data-copy-panel]", follower);
    if (tickers.awards) OS.buildTicker(tickers.awards, "awards");
    if (tickers.clients) OS.buildTicker(tickers.clients, "clients");
    if (copyPanel) copyPanel.textContent = "Click to copy";

    var current = null;
    var lastX = 0, lastT = performance.now();

    function show(kind) {
      if (current === kind) return;
      current = kind;
      Object.keys(tickers).forEach(function (k) {
        var p = tickers[k];
        if (!p) return;
        var on = k === kind;
        if (gsap) {
          gsap.to(p, {
            autoAlpha: on ? 1 : 0,
            duration: on ? 0.35 : 0.25,
            ease: "power2.out",
            overwrite: true
          });
        } else {
          p.style.opacity = on ? 1 : 0;
          p.style.visibility = on ? "visible" : "hidden";
        }
      });
      if (copyPanel) {
        var onCopy = kind === "copy";
        if (gsap) {
          gsap.to(copyPanel, {
            autoAlpha: onCopy ? 1 : 0,
            duration: onCopy ? 0.35 : 0.25,
            ease: "power2.out",
            overwrite: true
          });
        } else {
          copyPanel.style.opacity = onCopy ? 1 : 0;
          copyPanel.style.visibility = onCopy ? "visible" : "hidden";
        }
      }
      if (gsap) {
        gsap.to(follower, {
          autoAlpha: kind ? 1 : 0,
          duration: kind ? 0.3 : 0.25,
          ease: "power2.out",
          overwrite: true
        });
      } else {
        follower.style.opacity = kind ? 1 : 0;
        follower.style.visibility = kind ? "visible" : "hidden";
      }
    }

    if (!OS.coarse) {
      window.addEventListener("pointermove", function (e) {
        var now = performance.now();
        var dt = Math.max(8, now - lastT);
        var vx = (e.clientX - lastX) / dt * 10;
        lastX = e.clientX;
        lastT = now;
        var rot = OS.clamp(vx, -5, 5);
        if (gsap) {
          gsap.to(follower, {
            x: e.clientX - 96,
            y: e.clientY - 30 - 50,
            rotation: current ? rot : 0,
            duration: 0.3,
            ease: "power3.out",
            overwrite: "auto"
          });
        } else {
          follower.style.transform =
            "translate(" + (e.clientX - 96) + "px," + (e.clientY - 80) + "px)";
        }
      }, { passive: true });

      document.addEventListener("pointerover", function (e) {
        var t = e.target instanceof Element ? e.target.closest("[data-hover-panel]") : null;
        if (t) show(t.getAttribute("data-hover-panel"));
      });
      document.addEventListener("pointerout", function (e) {
        var t = e.target instanceof Element ? e.target.closest("[data-hover-panel]") : null;
        var to = e.relatedTarget instanceof Element ? e.relatedTarget.closest("[data-hover-panel]") : null;
        if (t && !to) show(null);
      });
      document.addEventListener("focusin", function (e) {
        var t = e.target instanceof Element ? e.target.closest("[data-hover-panel]") : null;
        if (t) show(t.getAttribute("data-hover-panel"));
      });
      document.addEventListener("focusout", function () { show(null); });

      // hash links are decorative here — don't jump the page
      OS.$$("[data-hover-panel][href]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          if (a.getAttribute("href").charAt(0) === "#") e.preventDefault();
        });
      });
    }

    /* mobile: inline panel above the text */
    if (OS.coarse) {
      var block = OS.$(".CollaborationsSection_block__k_KI_");
      var textEl = OS.$(".CollaborationsSection_text__KyuP5");
      if (block && textEl) {
        var inline = document.createElement("div");
        inline.className = "CollaborationsSection_mobilePanel__uQNL5";
        var inlinePanel = document.createElement("div");
        inlinePanel.className = "TickerPanel_panel__M0XdI TickerPanel_fullWidth__nhrFH";
        inlinePanel.style.opacity = "0";
        inlinePanel.style.visibility = "hidden";
        inline.appendChild(inlinePanel);
        block.insertBefore(inline, textEl);
        var inlineKind = "clients";
        OS.buildTicker(inlinePanel, inlineKind);

        OS.$$("[data-hover-panel]", textEl).forEach(function (a) {
          a.addEventListener("click", function (e) {
            e.preventDefault();
            var kind = a.getAttribute("data-hover-panel");
            var on = inlinePanel.style.visibility !== "visible";
            inlinePanel.className =
              "TickerPanel_panel__M0XdI TickerPanel_fullWidth__nhrFH" + (on ? "" : "");
            if (on) {
              inlineKind = kind;
              inlinePanel.innerHTML = "";
              OS.buildTicker(inlinePanel, kind);
            }
            inlinePanel.style.opacity = on ? "1" : "0";
            inlinePanel.style.visibility = on ? "visible" : "hidden";
          });
        });
      }
    }
  }

  /* ================= copy actions ================= */
  function initCopy() {
    var btn = OS.$("[data-copy-email]");
    if (btn) {
      btn.addEventListener("click", function () {
        OS.copyText(OS.EMAIL);
        btn.setAttribute("data-copied", "");
        setTimeout(function () { btn.removeAttribute("data-copied"); }, 2600);
      });
    }

    var contact = OS.$("[data-contact-email]");
    var status = OS.$("[data-copied-status]");
    if (contact) {
      contact.addEventListener("click", function () {
        OS.copyText(OS.EMAIL);
        if (status) {
          status.textContent = "Copied to your clipboard";
          setTimeout(function () { status.textContent = ""; }, 2600);
        }
      });
    }
  }

  /* ================= misc ================= */
  function initMisc() {
    var year = OS.$("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  OS.initSections = function () {
    initReveals();
    initCollabChars();
    initFollower();
    initCopy();
    initMisc();
  };
})();
