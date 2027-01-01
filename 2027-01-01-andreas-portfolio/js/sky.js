/* ------------------------------------------------------------------
   sky.js — dithered "sky" canvases
   Reverse-engineered from the original andreas.vision render engine:
   value-noise fBm -> 5 tone bands -> ordered (checkerboard) dither
   between the three palette colours (--sky-deep / mid / pale).
   ------------------------------------------------------------------ */
(function (global) {
  'use strict';

  /* ---------- deterministic hashing ---------- */
  function xt(x, y, s) {
    let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 982451653)) | 0;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }

  function rng(seed) {
    let t = seed >>> 0;
    return function () {
      t = (t + 1831565813) >>> 0;
      let n = Math.imul(t ^ (t >>> 15), 1 | t);
      n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
      return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* smooth value noise */
  function snoise(x, y, s) {
    const sx = Math.floor(x), sy = Math.floor(y);
    const fx = x - sx, fy = y - sy;
    const ax = fx * fx * (3 - 2 * fx), ay = fy * fy * (3 - 2 * fy);
    const a = xt(sx, sy, s) + (xt(sx + 1, sy, s) - xt(sx, sy, s)) * ax;
    const b = xt(sx, sy + 1, s) + (xt(sx + 1, sy + 1, s) - xt(sx, sy + 1, s)) * ax;
    return a + (b - a) * ay;
  }

  /* 3-octave fbm */
  function fbm(x, y, s) {
    return 0.6 * snoise(x, y, s) + 0.3 * snoise(x * 2, y * 2, s + 1) + 0.1 * snoise(x * 4, y * 4, s + 2);
  }

  var TONES = [0.42, 0.49, 0.55, 0.61];
  function tone(v, dither) {
    var t = dither || TONES, n = 0;
    for (var i = 0; i < t.length; i++) if (v >= t[i]) n++;
    return n;
  }

  /* ---------- field builder ---------- */
  function buildField(o) {
    var width = o.width, height = o.height, cell = o.cell, seed = o.seed;
    var shift = o.shift || 0;
    var w = width, h = height;
    var c = 2.4 / w;
    var cells = [];
    var r = rng(seed);

    for (var y = 0; y < h; y += cell) {
      for (var x = 0; x < w; x += cell) {
        var cw = Math.min(cell, w - x), ch = Math.min(cell, h - y);
        var cx = x + cw / 2, cy = y + ch / 2;
        var C = cx + shift, R = cy;
        var snapped = snoise(C * c * 1.3, R * c * 1.3, seed + 7) > 0.6;
        var D = cell * 3;
        var F = snapped ? Math.floor(C / D) * D + D / 2 : C;
        var I = snapped ? Math.floor(R / D) * D + D / 2 : R;
        var t = tone(fbm(F * c, I * c * 2.2, seed) - 0);
        cells.push({ x: x, y: y, w: cw, h: ch, tone: t, order: 0, cx: cx, cy: cy });
      }
    }
    return { cells: cells, rand: r };
  }

  /* horizon: cells below a noisy waterline are dropped (paper shows) */
  function applyHorizon(cells, cell, horizonY, spread, seed, shift) {
    var row = Math.floor(horizonY / cell);
    var depth = Math.max(1, Math.round(spread / cell));
    var l = shift / cell;
    function edge(col) {
      var d = col + l;
      var p = Math.min(1, Math.max(0,
        (fbm(d * 0.09, 0.5, seed) + 0.45 * xt(Math.floor(d / 3), 0, seed + 9) - 0.42) / 0.7));
      return row + Math.round((1 - p) * depth);
    }
    return cells.map(function (c) {
      var col = Math.round(c.x / cell), r = Math.round(c.y / cell);
      var f = edge(col);
      var m = l4(col * 0.35, r * 0.8, shift, seed + 4);
      if (r === f - 1) { c.tone = 4; return c; }
      if (r === f - 2 && xt(Math.floor(col / 2), r, seed + 7) < 0.5 + m) { c.tone = 3; return c; }
      if (r < f) return c;
      if (r < f + 3 && xt(col, r, seed + 5) < 0.05 + m) { c.tone = 4; return c; }
      return null;
    });
  }

  function l4(x, y, s, seed) {
    if (s === 0) return 0;
    var o = s / 48;
    return snoise(x + o, y, seed) - snoise(x, y, seed);
  }

  /* clear zone around the headline: bright halo that fades to the base tone */
  function makeClear(rects, cell, seed) {
    function dist(px, py) {
      var best = Infinity;
      for (var i = 0; i < rects.length; i++) {
        var n = rects[i];
        var dx = Math.max(n.x - px, 0, px - (n.x + n.w));
        var dy = Math.max(n.y - py, 0, py - (n.y + n.h));
        var d = Math.hypot(dx, dy);
        if (d < best) best = d;
      }
      return best;
    }
    var Tz = 2, Cz = 3, Rz = [4, 3, 2, 1];
    return function (px, py) {
      var i = dist(px, py) / cell;
      if (i === 0) return 4;
      var r = (fbm(px / (cell * 4), py / (cell * 3), seed + 21) - 0.5) * 2 * Cz;
      var a = Math.max(0, i - Tz + r);
      if (a === 0) return 4;
      return Rz[Math.ceil(a)] !== undefined ? Rz[Math.ceil(a)] : -1;
    };
  }

  function raiseTone(cell, clearFn) {
    if (!cell) return cell;
    var n = clearFn(cell.cx, cell.cy);
    return n > cell.tone ? Object.assign({}, cell, { tone: n }) : cell;
  }

  /* radial reveal order (distance from a point, plus noise) */
  function radialOrder(cells, cx, cy, seed) {
    var max = 1;
    cells.forEach(function (c) {
      if (!c) return;
      var d = Math.hypot(c.cx - cx, c.cy - cy);
      if (d > max) max = d;
    });
    var r = rng(seed);
    cells.forEach(function (c) {
      if (!c) return;
      c.order = Math.min(1, Math.hypot(c.cx - cx, c.cy - cy) / max * 0.82 + r() * 0.18);
    });
  }

  /* ---------- 2px checkerboard patterns ---------- */
  var patternCache = new WeakMap();
  function pattern(ctx, a, b, size) {
    var m = patternCache.get(ctx);
    if (!m) { m = new Map(); patternCache.set(ctx, m); }
    var key = a + '|' + b + '|' + size;
    if (m.has(key)) return m.get(key);
    var c = document.createElement('canvas');
    c.width = c.height = size * 2;
    var g = c.getContext('2d');
    g.fillStyle = a; g.fillRect(0, 0, size * 2, size * 2);
    g.fillStyle = b; g.fillRect(0, 0, size, size); g.fillRect(size, size, size, size);
    var p = ctx.createPattern(c, 'repeat');
    m.set(key, p);
    return p;
  }

  function palette(ctx, colours, dpr) {
    var s = Math.max(1, Math.round(2.2 * dpr));
    return [
      colours.deep,
      pattern(ctx, colours.deep, colours.mid, s),
      colours.mid,
      pattern(ctx, colours.mid, colours.pale, s),
      colours.pale
    ];
  }

  function draw(ctx, cells, fills, order, dpr) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    var paths = fills.map(function () { return new Path2D(); });
    for (var i = 0; i < cells.length; i++) {
      var c = cells[i];
      if (!c) continue;
      if (order !== undefined && c.order >= order) continue;
      paths[c.tone].rect(
        Math.round(c.x * dpr), Math.round(c.y * dpr),
        Math.ceil(c.w * dpr), Math.ceil(c.h * dpr));
    }
    for (var t = 0; t < paths.length; t++) {
      ctx.fillStyle = fills[t];
      ctx.fill(paths[t]);
    }
  }

  function readColours(el) {
    var cs = getComputedStyle(el);
    return {
      deep: (cs.getPropertyValue('--sky-deep') || '#0AF').trim() || '#0AF',
      mid: (cs.getPropertyValue('--sky-mid') || '#7CF').trim() || '#7CF',
      pale: (cs.getPropertyValue('--sky-pale') || '#FFF').trim() || '#FFF'
    };
  }

  function stepped(v, steps) {
    if (v <= 0) return 0;
    if (v >= 1) return 1;
    return Math.ceil(v * steps) / steps;
  }

  var reduceMotion = global.matchMedia &&
    global.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =================================================================
     HERO — radial reveal, headline clear-zone, horizon, scroll collapse
     ================================================================= */
  function HeroSky(canvas, opts) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.opts = opts || {};
    this.cell = opts.cell || 22;
    this.seed = opts.seed == null ? 12 : opts.seed;
    this.wind = opts.wind || 40;
    this.spreadMs = opts.spreadMs || 900;
    this.steps = opts.steps || 12;
    this.peek = opts.peek || 80;
    this.w = 0; this.h = 0; this.dpr = 1;
    this.started = performance.now();
    this.progress = 0;      // reveal 0..1
    this.collapse = 1;      // scroll collapse 0..1
    this.running = false;
    this.visible = true;
    this._last = 0;
    this._raf = null;
    this.reduced = reduceMotion;
    this._onResize = this.resize.bind(this);
    this._tick = this.tick.bind(this);
  }

  HeroSky.prototype.rects = function () {
    var sticky = this.canvas.parentElement;
    if (!sticky) return [{ x: 0, y: 0, w: 1, h: 1 }];
    var base = sticky.getBoundingClientRect();
    var out = [];
    var nodes = sticky.querySelectorAll('.title, .bio');
    for (var i = 0; i < nodes.length; i++) {
      var r = nodes[i].getBoundingClientRect();
      out.push({
        x: (r.left - base.left) * (base.width / sticky.clientWidth || 1),
        y: (r.top - base.top) * (base.width / sticky.clientWidth || 1),
        w: r.width * (base.width / sticky.clientWidth || 1),
        h: r.height * (base.width / sticky.clientWidth || 1)
      });
    }
    return out.length ? out : [{ x: base.width / 2, y: base.height / 2, w: 1, h: 1 }];
  };

  HeroSky.prototype.resize = function () {
    var c = this.canvas;
    var w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return false;
    var dpr = global.devicePixelRatio || 1;
    if (w === this.w && h === this.h && dpr === this.dpr) return false;
    this.w = w; this.h = h; this.dpr = dpr;
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
    return true;
  };

  HeroSky.prototype.render = function () {
    if (!this.w) { if (!this.resize()) return; }
    var shift = this.reduced ? 0 : (performance.now() - this.started) / 1000 * (this.w / this.wind);
    var rects = this.rects();
    var clear = makeClear(rects, this.cell, this.seed);

    var field = buildField({
      width: this.w, height: this.h, cell: this.cell, seed: this.seed, shift: shift
    });
    var cells = applyHorizon(field.cells, this.cell,
      this.h - this.peek - this.cell, this.cell * 3, this.seed, shift);
    cells = cells.map(function (c) { return raiseTone(c, clear); });

    var cx = this.w / 2, cy = rects[0].y + rects[0].h / 2;
    radialOrder(cells, cx, cy, this.seed);

    var order = this.reduced ? 2 : Math.min(this.progress, this.collapse) * 1.0001;
    var fills = palette(this.ctx, readColours(this.canvas), this.dpr);
    draw(this.ctx, cells, fills, order, this.dpr);
  };

  HeroSky.prototype.tick = function () {
    this._raf = null;
    if (!this.visible) { this.running = false; return; }
    var now = performance.now();
    var reveal = this.reduced ? 1 :
      stepped(Math.min(1, Math.max(0, (now - this.started) / this.spreadMs)), this.steps);
    this.progress = reveal;
    if (now - this._last >= 1000 / 24) {
      this._last = now;
      this.render();
    }
    if (reveal < 1 || !this.reduced) {
      this.running = true;
      this._raf = requestAnimationFrame(this._tick);
    } else {
      this.running = false;
    }
  };

  HeroSky.prototype.start = function () {
    if (this.running) return;
    this.running = true;
    this._raf = requestAnimationFrame(this._tick);
  };

  HeroSky.prototype.kick = function () {
    this.render();
    this.start();
  };

  /* =================================================================
     TILE — simple drifting field (study cards, menu thumbnails)
     ================================================================= */
  function TileSky(canvas, opts) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.opts = opts || {};
    this.cell = opts.cell || 22;
    this.seed = opts.seed == null ? 12 : opts.seed;
    this.wind = opts.wind || 40;
    this.clouds = opts.clouds !== false;
    this.started = performance.now();
    this.w = 0; this.h = 0; this.dpr = 1;
    this._raf = null; this._last = 0; this.visible = true;
    this.reduced = reduceMotion;
    this._tick = this.tick.bind(this);
  }

  TileSky.prototype.resize = function () {
    var c = this.canvas;
    var w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return false;
    var dpr = global.devicePixelRatio || 1;
    if (w === this.w && h === this.h && dpr === this.dpr) return false;
    this.w = w; this.h = h; this.dpr = dpr;
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    return true;
  };

  TileSky.prototype.render = function () {
    if (!this.w) { if (!this.resize()) return; }
    var shift = this.reduced ? 0 : (performance.now() - this.started) / 1000 * (this.w / this.wind);
    var field = buildField({
      width: this.w, height: this.h, cell: this.cell, seed: this.seed, shift: shift
    });
    radialOrder(field.cells, this.w / 2, this.h / 2, this.seed + 3);
    var fills = palette(this.ctx, readColours(this.canvas), this.dpr);
    draw(this.ctx, field.cells, fills, this.reduced ? 2 : 1, this.dpr);
  };

  TileSky.prototype.tick = function () {
    this._raf = null;
    if (!this.visible) return;
    var now = performance.now();
    if (now - this._last >= 1000 / 24) { this._last = now; this.render(); }
    this._raf = requestAnimationFrame(this._tick);
  };

  TileSky.prototype.start = function () {
    if (this._raf || this.reduced) { if (this.reduced) this.render(); return; }
    this._raf = requestAnimationFrame(this._tick);
  };

  global.Sky = { HeroSky: HeroSky, TileSky: TileSky, buildField: buildField, draw: draw, palette: palette };
})(window);
