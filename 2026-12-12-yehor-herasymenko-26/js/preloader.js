/* =========================================================================
   preloader.js — loading counter + "tile wall" reveal.
   The original renders the wall with a custom WebGL cylinder shader
   (js/preloader.js). This is a DOM/CSS-3D reconstruction of the same
   choreography: 16 x 5 grid of viewport-sized tiles, cylindrical bend,
   sweep + zoom from 0.18 -> 1 scale, non-centre tiles fading to black,
   the centre tile ending fullscreen and handing over to the live stage.
   ========================================================================= */
(function () {
  const YH = (window.YH = window.YH || {});
  const gsap = () => window.gsap;

  const PARAMS = {
    duration: 2.2,
    wall: { cols: 16, rows: 2, gapX: 0.3, gapY: 0.4 },
    camera: { focal: 0.65, sweep: 4, yaw: -0.12 },
    size: { wall: 0.18, open: 0.45, straight: 0.75 },
    timing: { appear: 0.2, sweepEnd: 1.03, approachStart: 0.6, fadeStart: 1, fadeEnd: 1.5 },
    ease: { sweep: [0.3, 0.45, 0.45, 1], approach: [0.4, 0.02, 0.4, 1], fade: [0.4, 0, 0.2, 1] },
    cues: { title: 0.87, ui: 1, unlock: 1 },
  };
  YH.PRELOADER = PARAMS;

  const TILE_ORDER = [20, 19, 2, 12, 8, 18, 3, 9, 14, 13, 5, 16, 10, 1, 6, 11, 4, 17, 15, 7];
  const WORK_CELLS = { '0,0': 0, '-1,-1': 1, '2,1': 2, '1,-2': 3, '-2,2': 4 };

  const iLerp = (a, b, v) => Math.min(Math.max((v - a) / (b - a), 0), 1);
  const lerp = (a, b, t) => a * (1 - t) + b * t;

  YH.shouldPreload = function () {
    return !document.documentElement.classList.contains('is-preloaded');
  };

  /* Load media + tiles, report progress 0..1. Works from file:// (no fetch). */
  YH.loadAssets = function (srcs, onProgress) {
    const total = srcs.length;
    let done = 0;
    const results = new Array(total);
    const MIN = 2.6;
    const t0 = performance.now();

    const items = srcs.map((src, i) => {
      const isVideo = /\.(mp4|webm|mov)(\?|$)/i.test(src);
      const el = isVideo ? document.createElement('video') : new Image();
      if (isVideo) {
        el.muted = true;
        el.loop = true;
        el.playsInline = true;
        el.preload = 'auto';
        el.setAttribute('muted', '');
        el.setAttribute('playsinline', '');
        el.src = src;
      } else {
        el.decoding = 'async';
        el.src = src;
      }
      const finish = () => {
        if (el.__done) return;
        el.__done = true;
        done += 1;
        results[i] = src;
      };
      if (isVideo) {
        el.addEventListener('loadeddata', finish, { once: true });
        el.addEventListener('error', finish, { once: true });
        setTimeout(finish, 8000);
      } else {
        el.addEventListener('load', finish, { once: true });
        el.addEventListener('error', finish, { once: true });
        setTimeout(finish, 8000);
      }
      return el;
    });

    return new Promise((resolve) => {
      const tick = () => {
        const elapsed = (performance.now() - t0) / 1000;
        const byTime = elapsed / MIN;
        const p = done === total ? Math.min(byTime, 1) : Math.min(byTime, 0.99);
        onProgress(p);
        if (done === total && byTime >= 1) {
          onProgress(1);
          resolve(items);
        } else {
          requestAnimationFrame(tick);
        }
      };
      requestAnimationFrame(tick);
    });
  };

  function cloneMedia(m) {
    if (m.isVideo) {
      const v = document.createElement('video');
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.preload = 'auto';
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.src = m.src;
      v.addEventListener('loadeddata', () => v.play().catch(() => {}), { once: true });
      return { el: v, width: m.width, height: m.height, zoom: m.zoom, isVideo: true };
    }
    const img = new Image();
    img.decoding = 'async';
    img.src = m.src;
    return { el: img, width: m.width, height: m.height, zoom: m.zoom, isVideo: false };
  }

  YH.Preloader = class Preloader {
    constructor({ root, media, slides }) {
      this.root = root;
      this.no = root.querySelector('[data-load-no]');
      this.bg = root.querySelector('[data-load-bg]');
      this.wallEl = root.querySelector('[data-load-wall]');
      this.media = media;
      this.slides = slides;
      this.active = false;
      this.progress = 0;
      this.shown = -1;
      this.cols = new Map();
      this.tiles = [];
      this.build();
      gsap().set(this.no, { y: 0, yPercent: 0 });
    }

    setProgress(p) {
      const value = Math.max(Math.round(p * 100), this.shown);
      if (value === this.shown) return;
      this.shown = value;
      this.no.textContent = `${value}%`;
    }

    poolItem(src, width, height, zoom, isVideo) {
      let el;
      if (isVideo) {
        el = document.createElement('video');
        el.muted = true;
        el.loop = true;
        el.playsInline = true;
        el.preload = 'auto';
        el.setAttribute('muted', '');
        el.setAttribute('playsinline', '');
        el.src = src;
        el.addEventListener('loadeddata', () => el.play().catch(() => {}), { once: true });
      } else {
        el = new Image();
        el.decoding = 'async';
        el.src = src;
      }
      return { el, width, height, zoom, isVideo };
    }

    build() {
      const { cols, rows } = PARAMS.wall;
      const half = Math.floor(cols / 2);
      this.inner = document.createElement('div');
      this.inner.className = 'load-wall-inner';
      this.wallEl.appendChild(this.inner);
      this.cells = [];
      for (let r = -rows; r <= rows; r++) {
        for (let c = -half; c < cols - half; c++) {
          const key = `${c},${r}`;
          const col = this.column(c);
          const tile = document.createElement('div');
          tile.className = 'load-tile';
          tile.style.top = `${(r * (1 + PARAMS.wall.gapY) - 0.5) * 100}vh`;
          const fade = document.createElement('div');
          fade.className = 'load-tile-fade';
          tile.appendChild(fade);
          col.el.appendChild(tile);
          this.cells.push({ c, r, key, tile, fade, col, work: 0, centre: c === 0 && r === 0 });
        }
      }
    }

    column(c) {
      let col = this.cols.get(c);
      if (col) return col;
      const el = document.createElement('div');
      el.className = 'load-col';
      el.style.left = `${c * (1 + PARAMS.wall.gapX) * 100}vw`;
      this.inner.appendChild(el);
      col = { el, c };
      this.cols.set(c, col);
      return col;
    }

    assign() {
      const n = this.media.length;
      this.pool = this.media.map((m, i) =>
        i === 0 ? { el: m.el, width: m.width, height: m.height, zoom: m.zoom, isVideo: m.isVideo, shared: true } : cloneMedia(m),
      );
      YH.PRELOADER_TILES.forEach((src) => this.pool.push(this.poolItem(src, 1440, 900, 1, false)));
      let free = 0;
      this.cells.forEach((cell) => {
        cell.work = cell.key in WORK_CELLS ? WORK_CELLS[cell.key] : n + TILE_ORDER[free++ % TILE_ORDER.length] - 1;
        const m = this.pool[cell.work];
        if (cell.tile.__item === m) return;
        cell.tile.__item = m;
        if (m.shared) return; /* centre cell keeps the live element */
        const old = cell.tile.querySelector('img, video');
        if (old) old.remove();
        cell.tile.insertBefore(m.el, cell.fade);
      });
    }

    layout() {
      const W = window.innerWidth;
      const H = window.innerHeight;
      this.W = W;
      this.H = H;
      this.pitch = { x: 1 + PARAMS.wall.gapX, y: (1 + PARAMS.wall.gapY) * (H / W) };
      this.radius = (PARAMS.wall.cols * this.pitch.x * W) / (2 * Math.PI);
      this.focal = PARAMS.camera.focal * W;
      this.wallEl.style.perspective = `${this.focal}px`;
      this.cols.forEach((col) => {
        col.u0 = col.c * this.pitch.x * W;
        col.el.style.left = `${col.u0 - W / 2}px`;
      });
      this.cells.forEach((cell) => {
        cell.tile.style.left = `${-W / 2}px`;
        cell.tile.style.width = `${W}px`;
        cell.tile.style.height = `${H}px`;
      });
    }

    releaseCentre() {
      const cell = this.cells.find((c) => c.centre);
      if (cell && cell.tile.contains(this.media[0].el)) cell.tile.removeChild(this.media[0].el);
    }

    play(onDone, cues = []) {
      this.assign();
      this.layout();
      this.active = true;
      this.progress = 0;
      this.root.style.pointerEvents = 'none';
      const centre = this.cells.find((c) => c.centre);
      if (centre && !centre.tile.contains(this.media[0].el)) centre.tile.insertBefore(this.media[0].el, centre.fade);

      this.timeline = gsap().timeline({
        onComplete: () => {
          this.active = false;
          onDone();
        },
      });
      this.timeline.to(this.no, { autoAlpha: 0, duration: 1, ease: 'power2' }, 0);
      this.timeline.to(this, { progress: 1, duration: PARAMS.duration, ease: 'none' }, 0);
      cues.forEach(([at, fn]) => this.timeline.call(fn, null, at * PARAMS.duration));
    }

    render() {
      if (!this.active) return;
      const { duration, camera, size: sizes, timing, ease } = PARAMS;
      const s = this.progress * duration;
      const phase = (a, b) => iLerp(a, b, s);

      const appear = phase(0, timing.appear);
      const sweep = YH.bezier(...ease.sweep)(phase(0, timing.sweepEnd));
      const approach = YH.bezier(...ease.approach)(phase(timing.approachStart, duration));
      const fade = YH.bezier(...ease.fade)(phase(timing.fadeStart, timing.fadeEnd));

      const size = lerp(sizes.wall, 1, approach);
      const zoom = iLerp(sizes.open, 1, size);
      const bend = 1 - iLerp(sizes.open, Math.max(sizes.straight, sizes.open + 0.01), size);
      const yaw = camera.yaw * (1 - sweep);
      const pan = (1 - sweep) * camera.sweep * this.pitch.x;

      const W = this.W;
      const H = this.H;
      const R = this.radius;
      const panPx = pan * W;

      this.inner.style.transform = `rotateY(${-yaw}rad) scale(${size})`;

      const colReach = Math.ceil(1 / (2 * this.pitch.x * size)) + 1;
      const rowReach = Math.ceil(1 / (2 * this.pitch.y * (W / H) * size)) + 1;

      this.cols.forEach((col) => {
        const visible = Math.abs(col.c) <= colReach;
        col.el.style.visibility = visible ? 'visible' : 'hidden';
        if (!visible) return;
        const u = col.u0 + panPx;
        const a = u / R;
        const x = u * (1 - bend) + bend * R * Math.sin(a);
        const z = bend * R * (1 - Math.cos(a));
        const th = bend * a;
        col.el.style.transform = `translate3d(${x - col.u0}px, 0, ${z}px) rotateY(${th}rad)`;
        const centreCol = col.c === 0;
        col.el.style.opacity = centreCol ? 1 : Math.min(appear, 1 - fade);
      });

      this.cells.forEach((cell) => {
        if (cell.centre) {
          cell.tile.style.opacity = appear;
          const img = cell.tile.firstElementChild;
          if (img && img.tagName !== 'DIV') {
            img.style.transform = `scale(${lerp(1, this.pool[cell.work].zoom, zoom)})`;
          }
          cell.fade.style.opacity = lerp(0, YH.OVERLAY.opacity, zoom);
          return;
        }
        if (cell.c === 0) cell.fade.style.opacity = Math.min(1 - appear, fade);
      });

      /* cull rows that are off screen */
      this.cells.forEach((cell) => {
        if (cell.centre) return;
        cell.tile.style.visibility = Math.abs(cell.r) <= rowReach ? 'visible' : 'hidden';
      });
    }
  };
})();
