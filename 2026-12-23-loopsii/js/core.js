/* core.js — namespace, smooth scroll, shared helpers, buttons, cookies */
(function () {
  'use strict';

  var LS = (window.LS = window.LS || {});

  LS.q = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  LS.qa = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  LS.clamp = function (v, a, b) { return a === undefined ? Math.max(0, Math.min(1, v)) : Math.max(a, Math.min(b, v)); };
  LS.lerp = function (a, b, t) { return a + (b - a) * t; };
  LS.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  LS.hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (LS.hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* ---------------------------------------------------------- smooth scroll */
  LS.scroll = null;
  LS.initSmoothScroll = function () {
    if (LS.reduced || typeof window.Lenis === 'undefined') return;
    try {
      var lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
      lenis.on('scroll', function () { if (LS.hasGsap) ScrollTrigger.update(); });
      if (LS.hasGsap) {
        gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
        gsap.ticker.lagSmoothing(0);
      } else {
        (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
      }
      LS.scroll = lenis;
      document.documentElement.classList.add('lenis', 'lenis-smooth');
    } catch (e) { /* fall back to native scroll */ }
  };

  LS.stopScroll = function () { if (LS.scroll) LS.scroll.stop(); };
  LS.startScroll = function () { if (LS.scroll) LS.scroll.start(); };

  /* --------------------------------------------------------------- measuring */
  LS.measureNav = function () {
    var body = LS.q('.nav_body');
    var bar = LS.q('.nav_bar');
    if (!body) return;
    var r = body.getBoundingClientRect();
    document.body.style.setProperty('--nav-height', r.height + 'px');
    document.body.style.setProperty('--nav-offset', (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--spacing')) || 1) * 20 + 'px');
    var inner = bar && bar.firstElementChild;
    if (inner) {
      var w = inner.scrollWidth;
      document.body.style.setProperty('--compact-fit', w + 'px');
    }
  };

  /* ---------------------------------------------------------------- buttons */
  /* the original drives hover colour sweeps with --progress / --next vars */
  LS.initButtons = function () {
    LS.qa('[data-module="Button"], a.btn, .pricing_cta').forEach(function (btn) {
      if (btn.dataset.btnReady) return;
      btn.dataset.btnReady = '1';

      var textWrap = LS.q('.btn_text-wrapper', btn) || (btn.classList.contains('btn_text-wrapper') ? btn : null);
      var items = LS.qa('.btn_bg-item', btn);
      items.forEach(function (it) { it.style.setProperty('--progress', 0); it.style.setProperty('--next', 0); });

      var arrow = LS.q('.btn_arrow-icon', btn);

      function to(on) {
        if (!LS.hasGsap) return;
        items.forEach(function (it, i) {
          gsap.killTweensOf(it);
          gsap.to(it, {
            '--progress': on ? 1 : 0,
            '--next': on ? 0 : 0,
            duration: on ? 0.55 : 0.4,
            delay: on ? i * 0.055 : (items.length - 1 - i) * 0.04,
            ease: on ? 'power3.out' : 'power2.inOut'
          });
        });
        if (textWrap) {
          gsap.killTweensOf(textWrap);
          gsap.to(textWrap, { '--progress': on ? 1 : 0, duration: 0.45, ease: 'power2.out' });
        }
        if (arrow) {
          gsap.killTweensOf(arrow);
          gsap.to(arrow, { x: on ? 3 : 0, y: on ? -3 : 0, duration: 0.4, ease: 'power3.out' });
        }
      }
      btn.addEventListener('mouseenter', function () { to(true); });
      btn.addEventListener('mouseleave', function () { to(false); });
      btn.addEventListener('focus', function () { to(true); });
      btn.addEventListener('blur', function () { to(false); });
    });

    /* the ring of colour lines around the dashboard CTA box */
    LS.qa('[data-button-frame]').forEach(function (frame) {
      if (frame.dataset.frameReady) return;
      frame.dataset.frameReady = '1';
      function set(p1, p2, p3, p4) {
        frame.style.setProperty('--p1', p1);
        frame.style.setProperty('--p2', p2);
        frame.style.setProperty('--p3', p3);
        frame.style.setProperty('--p4', p4);
      }
      set(1, 1, 1, 1);
      frame.addEventListener('mouseenter', function () {
        if (!LS.hasGsap) return;
        gsap.to({ v: 0 }, {
          v: 1, duration: 0.7, ease: 'power3.out',
          onUpdate: function () {
            var v = this.targets()[0].v;
            set(Math.min(1, v * 1.6), Math.min(1, Math.max(0, v * 1.6 - 0.35)),
                Math.min(1, Math.max(0, v * 1.6 - 0.7)), Math.min(1, Math.max(0, v * 1.6 - 1.05)));
          }
        });
      });
      frame.addEventListener('mouseleave', function () {
        if (!LS.hasGsap) return;
        gsap.to({ v: 1 }, {
          v: 0, duration: 0.5, ease: 'power2.inOut',
          onUpdate: function () {
            var v = this.targets()[0].v;
            set(Math.min(1, v * 1.6), Math.min(1, Math.max(0, v * 1.6 - 0.35)),
                Math.min(1, Math.max(0, v * 1.6 - 0.7)), Math.min(1, Math.max(0, v * 1.6 - 1.05)));
          }
        });
      });
    });
  };

  /* --------------------------------------------------------------- cookies */
  LS.initCookies = function () {
    var box = LS.q('.cookies_card');
    if (!box) return;
    var hidden = false;
    try { hidden = localStorage.getItem('ls-cookies') === '1'; } catch (e) {}
    if (hidden) return;
    setTimeout(function () {
      box.style.visibility = 'visible';
      if (LS.hasGsap) gsap.fromTo(box, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' });
      else box.style.opacity = 1;
    }, 1600);
    var ok = LS.q('.cookies_ok');
    if (ok) ok.addEventListener('click', function () {
      try { localStorage.setItem('ls-cookies', '1'); } catch (e) {}
      if (LS.hasGsap) gsap.to(box, { opacity: 0, y: 16, duration: 0.35, ease: 'power2.in', onComplete: function () { box.style.visibility = 'hidden'; } });
      else box.style.visibility = 'hidden';
    });
  };

  /* ----------------------------------------------------- generic text reveal */
  LS.reveal = function (targets, opts) {
    if (!LS.hasGsap || LS.reduced) return;
    opts = opts || {};
    LS.qa(targets).forEach(function (el) {
      gsap.from(el, {
        y: opts.y === undefined ? 46 : opts.y,
        opacity: 0,
        duration: opts.duration || 1,
        ease: 'power3.out',
        delay: opts.delay || 0,
        scrollTrigger: { trigger: el, start: opts.start || 'top 88%', once: true }
      });
    });
  };

  /* ---------------------------------------------------- dash grid (mock ui) */
  LS.drawDashGrid = function (root) {
    LS.qa('.dash-grid', root || document).forEach(function (grid) {
      var cv = LS.q('canvas', grid);
      if (!cv || cv.dataset.done) return;
      var gap = parseFloat(grid.dataset.gap || 44);
      var host = grid.parentElement;
      if (!host) return;
      var w = grid.offsetWidth, h = grid.offsetHeight;
      if (!w || !h) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = w * dpr; cv.height = h * dpr;
      cv.style.width = w + 'px'; cv.style.height = h + 'px';
      var ctx = cv.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.strokeStyle = 'rgba(0,0,0,.07)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 5]);
      for (var x = 0; x <= w; x += gap) { ctx.beginPath(); ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, h); ctx.stroke(); }
      for (var y = 0; y <= h; y += gap) { ctx.beginPath(); ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); ctx.stroke(); }
      cv.dataset.done = '1';
    });
  };
})();
