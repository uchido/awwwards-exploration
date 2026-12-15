/* Smooth scroll + pointer state — mirrors the original site's scroller:
   native scroll is read into a damped 0..1 story value, footer reveal is
   measured past the story spacer, pointer energy feeds the scene. */
(function () {
  'use strict';

  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var damp = function (a, b, lambda, dt) { return b + (a - b) * Math.exp(-lambda * dt); };

  var scrollEl = document.getElementById('scroll');
  var footerEl = document.getElementById('footer');

  var S = {
    storyMax: function () { return Math.max(1, scrollEl.offsetHeight - innerHeight); },
    footer: 0, footerS: 0,
    target: { x: 0, y: 0 }, ndc: { x: 0, y: 0 }, fast: { x: 0, y: 0 },
    px: { x: innerWidth / 2, y: innerHeight / 2 },
    energy: 0, energyS: 0, clickPulse: 0,
    moved: false, down: false, coarse: matchMedia('(pointer: coarse)').matches,
    scrollTarget: 0, scroll: 0, scrollVel: 0,
    lastMove: 0,
    readScroll: readScroll,
    update: update
  };

  function readScroll() {
    var max = S.storyMax();
    S.scrollTarget = clamp(scrollY / max, 0, 1);
    var fh = (footerEl && footerEl.offsetHeight) || innerHeight;
    S.footer = clamp((scrollY - max) / Math.max(1, fh), 0, 1);
  }

  function move(x, y) {
    var nx = x / innerWidth * 2 - 1;
    var ny = -(y / innerHeight * 2 - 1);
    var d = Math.hypot(nx - S.target.x, ny - S.target.y);
    S.energy = Math.min(1, S.energy + d * 2.2);
    S.target.x = nx; S.target.y = ny;
    S.px.x = x; S.px.y = y;
    S.lastMove = performance.now();
    S.moved = true;
  }

  addEventListener('pointermove', function (e) { move(e.clientX, e.clientY); }, { passive: true });
  addEventListener('pointerdown', function (e) {
    S.down = true; S.clickPulse = 1; move(e.clientX, e.clientY);
  }, { passive: true });
  addEventListener('pointerup', function () { S.down = false; }, { passive: true });
  addEventListener('touchmove', function (e) {
    var t = e.touches[0]; if (t) move(t.clientX, t.clientY);
  }, { passive: true });
  addEventListener('scroll', function () { S.readScroll(); }, { passive: true });
  addEventListener('resize', function () { S.readScroll(); });
  S.readScroll();
  S.scroll = S.scrollTarget;

  function update(dt) {
    if (S.coarse && (performance.now() - S.lastMove) / 1000 > 2.5) {
      S.target.x *= Math.max(0, 1 - dt * 1.5);
      S.target.y *= Math.max(0, 1 - dt * 1.5);
    }
    S.ndc.x = damp(S.ndc.x, S.target.x, 3.2, dt);
    S.ndc.y = damp(S.ndc.y, S.target.y, 3.2, dt);
    S.fast.x = damp(S.fast.x, S.target.x, 14, dt);
    S.fast.y = damp(S.fast.y, S.target.y, 14, dt);
    S.energy = damp(S.energy, 0, 1.6, dt);
    S.energyS = damp(S.energyS, S.energy, 5, dt);
    S.clickPulse = damp(S.clickPulse, 0, 3.5, dt);

    var prev = S.scroll;
    S.scroll = damp(S.scroll, S.scrollTarget, 2.6, dt);
    if (Math.abs(S.scroll - S.scrollTarget) < 1e-6) S.scroll = S.scrollTarget;
    S.scrollVel = (S.scroll - prev) / Math.max(dt, 1e-4);
    S.footerS = damp(S.footerS, S.footer, 2.6, dt);
  }

  window.OTScroll = S;
})();
