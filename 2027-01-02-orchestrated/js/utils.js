/* Orchestrated clone — shared utilities, data, ticker builders */
(function () {
  "use strict";

  var OS = (window.OS = window.OS || {});

  OS.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  OS.coarse = window.matchMedia("(pointer: coarse)").matches;

  OS.$ = function (sel, root) { return (root || document).querySelector(sel); };
  OS.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  OS.clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  OS.lerp = function (a, b, t) { return a + (b - a) * t; };

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  } else {
    document.documentElement.classList.add("no-gsap");
  }
  OS.gsap = window.gsap;
  OS.ST = window.ScrollTrigger;

  /* ---------- text splitting ---------- */
  OS.splitChars = function (el) {
    if (el.dataset.split === "chars") return OS.$$(".splitChar", el);
    var chars = [];
    var walk = function (node) {
      if (node.nodeType === 3) {
        var frag = document.createDocumentFragment();
        var text = node.nodeValue;
        for (var i = 0; i < text.length; i++) {
          var c = text[i];
          if (c === " ") {
            frag.appendChild(document.createTextNode(" "));
          } else {
            var s = document.createElement("span");
            s.className = "splitChar";
            s.textContent = c;
            s.style.display = "inline-block";
            frag.appendChild(s);
            chars.push(s);
          }
        }
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        var kids = Array.prototype.slice.call(node.childNodes);
        kids.forEach(walk);
      }
    };
    Array.prototype.slice.call(el.childNodes).forEach(walk);
    el.dataset.split = "chars";
    return chars;
  };

  OS.splitWords = function (el) {
    if (el.dataset.split === "words") return OS.$$(".splitWord", el);
    var words = [];
    var walk = function (node) {
      if (node.nodeType === 3) {
        var frag = document.createDocumentFragment();
        var parts = node.nodeValue.split(/(\s+)/);
        parts.forEach(function (p) {
          if (!p) return;
          if (/^\s+$/.test(p)) {
            frag.appendChild(document.createTextNode(p));
          } else {
            var s = document.createElement("span");
            s.className = "splitWord";
            s.textContent = p;
            s.style.display = "inline-block";
            frag.appendChild(s);
            words.push(s);
          }
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        Array.prototype.slice.call(node.childNodes).forEach(walk);
      }
    };
    Array.prototype.slice.call(el.childNodes).forEach(walk);
    el.dataset.split = "words";
    return words;
  };

  /* ---------- reveal on scroll ---------- */
  OS.reveal = function (el, opts) {
    opts = opts || {};
    if (!OS.gsap || OS.reduce) return;
    var targets = opts.words ? OS.splitWords(el) : [el];
    OS.gsap.set(targets, { y: opts.y == null ? 26 : opts.y, opacity: 0 });
    OS.ST.create({
      trigger: opts.trigger || el,
      start: opts.start || "top 85%",
      once: true,
      onEnter: function () {
        OS.gsap.to(targets, {
          y: 0,
          opacity: 1,
          duration: opts.duration || 1,
          stagger: opts.stagger == null ? 0.03 : opts.stagger,
          ease: opts.ease || "power3.out",
          overwrite: true
        });
      }
    });
  };

  /* ---------- clipboard ---------- */
  OS.copyText = function (text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return OS.copyFallback(text); });
    }
    return Promise.resolve(OS.copyFallback(text));
  };
  OS.copyFallback = function (text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  };

  /* ---------- glass spotlight hover ---------- */
  OS.initGlass = function (root) {
    OS.$$("[data-glass-surface]", root || document).forEach(function (surface) {
      if (surface.dataset.glassInit) return;
      surface.dataset.glassInit = "1";
      var move = function (e) {
        var r = surface.getBoundingClientRect();
        surface.style.setProperty("--spot-x", (e.clientX - r.left) + "px");
        surface.style.setProperty("--spot-y", (e.clientY - r.top) + "px");
        surface.dataset.hover = "true";
      };
      var leave = function () { surface.dataset.hover = "false"; };
      surface.addEventListener("pointermove", move);
      surface.addEventListener("pointerleave", leave);
      surface.addEventListener("focusin", function () { surface.dataset.hover = "true"; });
      surface.addEventListener("focusout", leave);
    });
  };

  /* ---------- clients / awards data (from original) ---------- */
  var LOGO = "assets/images/svg/";
  OS.CLIENTS = [
    { id: "bmw", name: "BMW", src: LOGO + "clients/bmw.svg", h: 27 },
    { id: "vast", name: "Vast", src: LOGO + "clients/vast.svg", h: 11 },
    { id: "nike", name: "Nike", src: LOGO + "clients/nike.svg", h: 16, nx: 4, ny: -1 },
    { id: "lucid", name: "Lucid", src: LOGO + "clients/lucid.svg", h: 6 },
    { id: "moncler", name: "Moncler", src: LOGO + "clients/moncler.svg", h: 27, nx: 0, ny: -1 },
    { id: "gucci", name: "Gucci", src: LOGO + "clients/gucci.svg", h: 11.5 },
    { id: "koeningsegg", name: "Koenigsegg", src: LOGO + "clients/koeningsegg.svg", h: 24 },
    { id: "porsche", name: "Porsche", src: LOGO + "clients/porsche.svg", h: 28, nx: 0, ny: 1 },
    { id: "coach", name: "Coach", src: LOGO + "clients/coach.svg", h: 10 },
    { id: "fortnite", name: "Fortnite", src: LOGO + "clients/fortnite.svg", h: 14 },
    { id: "getty", name: "Getty", src: LOGO + "clients/getty.svg", h: 20 }
  ];
  OS.AWARDS = [
    { id: "awwwards", name: "Awwwards", src: LOGO + "awards/awwwards.svg", h: 17, nx: 0, ny: -2, stats: [["20", "D"], ["3", "M"], ["1", "Y"]] },
    { id: "fwa", name: "FWA", src: LOGO + "awards/fwa.svg", h: 16, nx: 0, ny: -1, stats: [["36", "D"], ["2", "M"], ["2", "Y"]] },
    { id: "cssda", name: "CSS Design Awards", src: LOGO + "awards/cssda.svg", h: 25.5, nx: 0, ny: 2.5, stats: [["10", "D"], ["1", "Y"]] },
    { id: "webby", name: "The Webby Awards", src: LOGO + "awards/webby.svg", h: 27.5, nx: 0, ny: 3, stats: [["6", ""]] },
    { id: "lovie", name: "The Lovie Awards", src: LOGO + "awards/lovie.svg", h: 16, nx: 0.5, ny: -0.5, stats: [["14", ""]] }
  ];

  function logoStyle(it) {
    var s = "--logo-height:" + it.h + "px;";
    if (it.nx != null) s += "--logo-x:" + it.nx + "px;--logo-y:" + it.ny + "px;";
    return s;
  }

  function clientGroup() {
    var g = document.createElement("div");
    g.className = "TickerPanel_group__CG8zF TickerPanel_groupCentered__O0g_3";
    OS.CLIENTS.forEach(function (c) {
      var item = document.createElement("div");
      item.className = "TickerPanel_clientItem__wuTde";
      var img = document.createElement("img");
      img.className = "TickerPanel_logo__QTZGq";
      img.src = c.src;
      img.alt = c.name;
      img.style.cssText = logoStyle(c);
      item.appendChild(img);
      g.appendChild(item);
    });
    return g;
  }

  function awardGroup() {
    var g = document.createElement("div");
    g.className = "TickerPanel_group__CG8zF";
    OS.AWARDS.forEach(function (a, i) {
      var item = document.createElement("div");
      item.className = "TickerPanel_awardItem__wOOK1";
      var img = document.createElement("img");
      img.className = "TickerPanel_logo__QTZGq";
      img.src = a.src;
      img.alt = a.name;
      img.style.cssText = logoStyle(a);
      item.appendChild(img);
      a.stats.forEach(function (st) {
        var stat = document.createElement("span");
        stat.className = "TickerPanel_stat__zNVov";
        var v = document.createElement("span");
        v.className = "TickerPanel_statValue__o9OhK";
        v.textContent = st[0];
        stat.appendChild(v);
        if (st[1]) {
          var l = document.createElement("span");
          l.className = "TickerPanel_statLabel__n_VHw";
          l.textContent = st[1];
          stat.appendChild(l);
        }
        item.appendChild(stat);
      });
      g.appendChild(item);
      if (i < OS.AWARDS.length - 1) {
        var d = document.createElement("span");
        d.className = "TickerPanel_divider__8R02g";
        g.appendChild(d);
      }
    });
    return g;
  }

  OS.buildTicker = function (panel, variant) {
    var mask = document.createElement("div");
    mask.className = "TickerPanel_tickerMask__gLAoK";
    var strip = document.createElement("div");
    strip.className = "TickerPanel_strip__oFSAQ";
    for (var i = 0; i < 2; i++) {
      strip.appendChild(variant === "awards" ? awardGroup() : clientGroup());
    }
    mask.appendChild(strip);
    panel.appendChild(mask);
  };

  OS.EMAIL = "info@orchestrated.nl";
})();
