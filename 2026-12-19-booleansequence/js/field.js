const Noise = (() => {
  const perm = new Uint8Array(512);

  function seed(s) {
    let i = s >>> 0;
    const rnd = () => {
      i |= 0;
      i = (i + 1831565813) | 0;
      let t = Math.imul(i ^ (i >>> 15), 1 | i);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const p = Array.from({ length: 256 }, (_, k) => k);
    for (let k = 255; k > 0; k--) {
      const j = Math.floor(rnd() * (k + 1));
      [p[k], p[j]] = [p[j], p[k]];
    }
    for (let k = 0; k < 512; k++) perm[k] = p[k & 255];
  }

  const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (t, a, b) => a + t * (b - a);

  function grad(h, x, y, z) {
    h &= 15;
    const u = h < 8 ? x : y;
    const v = h < 4 ? y : (h === 12 || h === 14 ? x : z);
    return ((h & 1) ? -u : u) + ((h & 2) ? -v : v);
  }

  function noise3(x, y, z) {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const Z = Math.floor(z) & 255;
    x -= Math.floor(x);
    y -= Math.floor(y);
    z -= Math.floor(z);
    const u = fade(x);
    const v = fade(y);
    const w = fade(z);
    const A = perm[X] + Y, AA = perm[A] + Z, AB = perm[A + 1] + Z;
    const B = perm[X + 1] + Y, BA = perm[B] + Z, BB = perm[B + 1] + Z;

    return lerp(w,
      lerp(v,
        lerp(u, grad(perm[AA], x, y, z), grad(perm[BA], x - 1, y, z)),
        lerp(u, grad(perm[AB], x, y - 1, z), grad(perm[BB], x - 1, y - 1, z))),
      lerp(v,
        lerp(u, grad(perm[AA + 1], x, y, z - 1), grad(perm[BA + 1], x - 1, y, z - 1)),
        lerp(u, grad(perm[AB + 1], x, y - 1, z - 1), grad(perm[BB + 1], x - 1, y - 1, z - 1))));
  }

  function fbm(x, y, z) {
    let sum = 0;
    let amp = 0.5;
    let freq = 1;
    for (let o = 0; o < 4; o++) {
      sum += amp * noise3(x * freq, y * freq, z * freq);
      amp *= 0.5;
      freq *= 2;
    }
    const v = 0.5 + sum * 0.82;
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  seed(1);
  return { noise: fbm, seed };
})();

const MODES = {
  plus: { key: 'plus', tag: '+/-', t: '+', f: '-', tc: '#ff0000', fc: '#000000', scale: 0.0065 },
  bin: { key: 'bin', tag: '0/1', t: '1', f: '0', tc: '#ffffff', fc: '#000000', scale: 0.016 },
  cmp: { key: 'cmp', tag: '></<', t: '>', f: '<', tc: '#0000ff', fc: '#ffffff', scale: 0.0022 }
};

const hash = (d, e) => {
  const h = Math.sin(d * 127.1 + e * 311.7) * 43758.5453;
  return h - Math.floor(h);
};

class Field {
  constructor(canvas, opts = {}) {
    this.c = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.cell = opts.cell || 28;
    this.mode = opts.mode || 'cmp';
    this.prev = null;
    this.mix = 1;
    this.t = opts.t0 || 0;
    this.speed = opts.speed ?? 0.6;
    this.scaleMul = opts.scaleMul ?? 1;
    this.lens = { x: -1e5, y: -1e5, r: 0 };
    this.ripples = [];
    this.visible = true;
    this.frozen = false;
    this.tiles = new Map();
    this.onResize = opts.onResize || null;
    this.resize();
    this.dirtySize = false;
    if (window.ResizeObserver) new ResizeObserver(() => { this.dirtySize = true; }).observe(canvas);
  }

  resize() {
    const r = this.c.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(1, r.width);
    this.h = Math.max(1, r.height);
    this.c.width = Math.round(this.w * this.dpr);
    this.c.height = Math.round(this.h * this.dpr);
    this.grid();
  }

  setCell(v) {
    const c = Math.max(8, Math.round(v));
    if (c !== this.cell) {
      this.cell = c;
      this.grid();
    }
  }

  grid() {
    this.cp = Math.max(2, Math.round(this.cell * this.dpr));
    this.cw = this.ch = this.cp / this.dpr;
    this.cols = Math.max(1, Math.ceil(this.w / this.cw));
    this.rows = Math.max(1, Math.ceil(this.h / this.ch));
    this.ox = Math.floor((this.c.width - this.cols * this.cp) / 2);
    this.oy = Math.floor((this.c.height - this.rows * this.cp) / 2);
    this.drawn = new Int32Array(this.cols * this.rows).fill(-1);
    if (this.tiles.size > 60) this.tiles.clear();
  }

  
  tile(mode, v) {
    const size = this.cp;
    const key = mode.key + v + size;
    let tile = this.tiles.get(key);
    if (tile) return tile;
    tile = document.createElement('canvas');
    tile.width = size;
    tile.height = size;
    tile._id = ++Field.tid;
    const g = tile.getContext('2d');
    g.fillStyle = v ? mode.tc : mode.fc;
    g.fillRect(0, 0, size, size);
    g.fillStyle = v ? mode.fc : mode.tc;
    g.font = `500 ${size * 0.62}px "JetBrains Mono", ui-monospace, monospace`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(v ? mode.t : mode.f, size / 2, size / 2 + size * 0.03);
    this.tiles.set(key, tile);
    return tile;
  }

  setMode(m) {
    if (m === this.mode) return;
    this.prev = this.mode;
    this.mode = m;
    this.mix = 0;
    gsap.killTweensOf(this, 'mix');
    gsap.to(this, {
      mix: 1,
      duration: 1.15,
      ease: 'power2.inOut',
      onComplete: () => { this.prev = null; }
    });
  }

  restyle() {
    this.tiles.clear();
    this.drawn.fill(-1);
  }

  ripple(x, y) {
    this.ripples.push({ x, y, t0: performance.now() });
    if (this.ripples.length > 6) this.ripples.shift();
  }

  sample(x, y) {
    const mode = MODES[this.mode];
    const ox = this.ox / this.dpr;
    const oy = this.oy / this.dpr;
    const i = Math.floor((x - ox) / this.cw);
    const j = Math.floor((y - oy) / this.ch);
    const cx = ox + (i + 0.5) * this.cw;
    const cy = oy + (j + 0.5) * this.ch;
    const s = mode.scale * this.scaleMul;
    const n = Noise.noise(cx * s, cy * s, this.t);
    return { n, v: n > 0.5, i, j, x: ox + i * this.cw, y: oy + j * this.ch, w: this.cw, h: this.ch };
  }

  frame(dt) {
    if (this.dirtySize) {
      this.dirtySize = false;
      const r = this.c.getBoundingClientRect();
      if (Math.abs(r.width - this.w) > 0.5 || Math.abs(r.height - this.h) > 0.5 ||
          Math.min(devicePixelRatio || 1, 2) !== this.dpr) {
        this.resize();
        if (this.onResize) this.onResize(this);
      }
    }
    if (!this.visible) return;
    if (!this.frozen) this.t += dt * this.speed;

    const { ctx, cols, rows, cw, ch, dpr, cp, ox, oy } = this;
    const offX = ox / dpr;
    const offY = oy / dpr;
    const cur = MODES[this.mode];
    const old = this.prev ? MODES[this.prev] : null;
    const now = performance.now();
    const lens = this.lens;
    const lensR2 = lens.r * lens.r;

    this.ripples = this.ripples.filter(r => now - r.t0 < 2200);
    const waves = this.ripples.map(r => ({
      x: r.x,
      y: r.y,
      rad: (now - r.t0) * 0.9,
      band: Math.max(cw, ch) * 1.4
    }));

    for (let j = 0; j < rows; j++) {
      const cy = offY + (j + 0.5) * ch;
      for (let i = 0; i < cols; i++) {
        const cx = offX + (i + 0.5) * cw;

        let mode = cur;
        if (old && ((i / cols * 0.55 + j / rows * 0.45 + hash(i, j) * 0.18) / 1.18) > this.mix) {
          mode = old;
        }

        const scale = mode.scale * this.scaleMul;
        let v = Noise.noise(cx * scale, cy * scale, this.t) > 0.5;

        if (lensR2 > 0) {
          const dx = cx - lens.x;
          const dy = cy - lens.y;
          if (dx * dx + dy * dy < lensR2) v = !v;
        }

        for (let w = 0; w < waves.length; w++) {
          const wave = waves[w];
          const dist = Math.hypot(cx - wave.x, cy - wave.y);
          if (Math.abs(dist - wave.rad) < wave.band) v = !v;
        }

        const tile = this.tile(mode, v ? 1 : 0);
        const idx = j * cols + i;
        if (this.drawn[idx] !== tile._id) {
          ctx.drawImage(tile, ox + i * cp, oy + j * cp);
          this.drawn[idx] = tile._id;
        }
      }
    }
  }
}
Field.tid = 0;

window.BS = { Noise, MODES, Field, hash };
