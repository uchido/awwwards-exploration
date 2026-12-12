/* =========================================================================
   core.js — shared utilities, data, easing, text, scroll, ruler, sound,
   clock, knockout pills. Ported from the original ES modules (ease.js,
   data.js, config.js, clock.js, text.js, scroll.js, ruler.js, sound.js,
   knockout.js, lines.js, smooth-scroll.js, mobile.js) to classic scripts.
   ========================================================================= */
(function () {
  const YH = (window.YH = window.YH || {});

  /* ------------------------------- ease ------------------------------- */
  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1;
    const bx = 3 * (x2 - x1) - cx;
    const ax = 1 - cx - bx;
    const cy = 3 * y1;
    const by = 3 * (y2 - y1) - cy;
    const ay = 1 - cy - by;
    const sx = (t) => ((ax * t + bx) * t + cx) * t;
    const sy = (t) => ((ay * t + by) * t + cy) * t;
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let lo = 0;
      let hi = 1;
      for (let i = 0; i < 24; i++) {
        const mid = (lo + hi) / 2;
        if (sx(mid) < x) lo = mid;
        else hi = mid;
      }
      return sy((lo + hi) / 2);
    };
  }
  const o6 = (t) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

  YH.bezier = bezier;
  YH.o6 = o6;
  YH.EASE_ZOOM = bezier(0.87, 0, 0.13, 1);
  YH.EASE_SPHERE = bezier(1, 0, 1, 1);
  YH.EASE_HIDE = bezier(0.15, 0, 0.65, 0);
  YH.EASE_SHOW = bezier(0.16, 1, 0.3, 1);
  YH.bell = (t) => {
    const i = Math.abs(t - 0.5) / 0.5;
    return i > 1 ? 0 : 1 - i * i * (3 - 2 * i);
  };
  YH.factor = function () {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const wh = w / h;
    if (wh > 1) {
      if (w >= 1200) return 16 / 9 < wh ? h / 810 : w / 1440;
      return 1125 / 675 < wh ? h / 675 : w / 1125;
    }
    if (w >= 700) return 750 / 1073 < wh ? h / 1073 : w / 750;
    return 375 / 629 < wh ? h / 629 : w / 375;
  };

  /* ------------------------------ config ------------------------------ */
  YH.PARAMS = {
    transition: { distortionStrength: 0.4, rgbShift: 0, distortionScale: 0.28 },
    scroll: { wheel: 0.8, touch: 4, snapDelay: 0.1, lerp: 0.1 },
    gallery: { ease: 0.07, wheel: 0.0252, wheelScale: 0.556, drag: 0.05, wheelEnd: 0.15, snap: 0.155, cameraZ: 600, segments: 100 },
    zoom: { duration: 1.8 },
    sound: { file: 'switch.wav', volume: 0.2 },
  };
  YH.OVERLAY = { color: [11 / 255, 11 / 255, 11 / 255], opacity: 0.4 };

  /* ------------------------------- data ------------------------------- */
  const pics = (name, n) =>
    Array.from({ length: n }, (_, i) => ({
      src: `assets/works/${name}/${String(i + 1).padStart(2, '0')}.avif`,
      width: 2799,
      height: 2016,
    }));

  const ZIRKA_PICTURES = pics('zirka', 9);
  const DARKNODE_PICTURES = pics('darknode', 8);
  const EVOQUE_PICTURES = pics('evoque', 8);
  const FITOSAUNA_PICTURES = pics('fitosauna', 9);
  const VALERANN_PICTURES = pics('valerann', 6);

  YH.SLIDES = [
    {
      id: 'zirka',
      title: ['Zirka', 'Interceptor'],
      category: 'Miltech',
      year: '2026',
      media: { type: 'video', src: 'assets/media/zirka.mp4', width: 2560, height: 1440 },
      zoom: 1,
      layout: { title: -85, meta: 133 },
      work: {
        overview: 'ZIRKA is a Ukrainian interceptor drone designed to counter Shahed-type strike UAVs.',
        cover: ZIRKA_PICTURES[0],
        info: [
          { key: 'A', label: 'Year', value: '2026' },
          { key: 'B', label: 'Deliverables', value: 'Website design' },
          { key: 'C', label: 'Agency', value: 'Qream®', arrow: true, href: 'https://theqream.com/' },
          { key: 'D', label: 'Recognition', value: 'FWA (x1), CSSDA (x1), Awwwards (x1)' },
          { key: 'E', label: 'Link', value: 'Visit site', arrow: true, href: 'https://www.zrk.technology/' },
        ],
        media: ZIRKA_PICTURES.slice(1),
      },
    },
    {
      id: 'evoque',
      title: ['Evoque'],
      category: 'Real Estate',
      year: '2025',
      media: { type: 'video', src: 'assets/media/evoque.mp4', width: 1600, height: 1200 },
      zoom: 1,
      layout: { title: -40.2, meta: 88.2 },
      work: {
        overview: 'Evoque is an architecture studio based in New York City.',
        cover: EVOQUE_PICTURES[0],
        info: [
          { key: 'A', label: 'Year', value: '2025' },
          { key: 'B', label: 'Deliverables', value: 'Website design' },
          { key: 'C', label: 'Agency', value: 'Qream®', arrow: true, href: 'https://theqream.com/' },
          { key: 'D', label: 'Link', value: 'Visit site', arrow: true, href: 'https://www.behance.net/gallery/239175159/Designing-the-architecture-studios-online-presence' },
        ],
        media: EVOQUE_PICTURES.slice(1),
      },
    },
    {
      id: 'darknode',
      title: ['Darknode'],
      category: 'Miltech',
      year: '2025',
      media: { type: 'video', src: 'assets/media/darknode.mp4', width: 1600, height: 1200 },
      zoom: 1,
      layout: { title: -40.2, meta: 88.2 },
      work: {
        overview: 'Darknode is a subdivision specializing in drone interceptors.',
        cover: DARKNODE_PICTURES[0],
        info: [
          { key: 'A', label: 'Year', value: '2025' },
          { key: 'B', label: 'Deliverables', value: 'Website design' },
          { key: 'C', label: 'Agency', value: 'Qream®', arrow: true, href: 'https://theqream.com/' },
          { key: 'D', label: 'Recognition', value: 'FWA (x1), CSSDA (x1), Awwwards (x1)' },
          { key: 'E', label: 'Link', value: 'Visit site', arrow: true, href: 'https://www.darknode.army/en' },
        ],
        media: DARKNODE_PICTURES.slice(1),
      },
    },
    {
      id: 'fitosauna',
      title: ['Fitosauna'],
      category: 'Wellness & Healthcare',
      year: '2026',
      media: { type: 'image', src: 'assets/media/fitosauna.jpg', width: 2560, height: 1412 },
      zoom: 908 / 800,
      layout: { title: -40.2, meta: 88.2 },
      work: {
        overview: 'Fitosauna builds compact, plug-and-play steam saunas designed for apartments, bedrooms, and other indoor spaces.',
        cover: FITOSAUNA_PICTURES[0],
        info: [
          { key: 'A', label: 'Year', value: '2026' },
          { key: 'B', label: 'Deliverables', value: 'Website design' },
          { key: 'C', label: 'Agency', value: 'Qream®', arrow: true, href: 'https://theqream.com/' },
          { key: 'D', label: 'Recognition', value: 'FWA (x1), CSSDA (x1)' },
          { key: 'E', label: 'Link', value: 'Visit site', arrow: true, href: 'https://fitosauna.com/' },
        ],
        media: FITOSAUNA_PICTURES.slice(1),
      },
    },
    {
      id: 'valerann',
      title: ['Valerann'],
      category: 'IT Services & Solutions',
      year: '2025',
      media: { type: 'image', src: 'assets/media/valerann.jpg', width: 2560, height: 1440 },
      zoom: 851 / 810,
      layout: { title: -40.2, meta: 88.2 },
      work: {
        overview: 'Valerann is a traffic intelligence company doing genuinely important work.',
        cover: VALERANN_PICTURES[0],
        info: [
          { key: 'A', label: 'Year', value: '2025' },
          { key: 'B', label: 'Deliverables', value: 'Website design' },
          { key: 'C', label: 'Agency', value: 'Qream®', arrow: true, href: 'https://theqream.com/' },
          { key: 'D', label: 'Link', value: 'Visit site', arrow: true, href: 'https://www.valerann.com/' },
        ],
        media: VALERANN_PICTURES.slice(1),
      },
    },
  ];

  YH.PRELOADER_TILES = Array.from({ length: 20 }, (_, i) => `assets/preloader/${String(i + 1).padStart(2, '0')}.avif`);
  YH.meta = (slide) => `${slide.category} / ${slide.year}`;

  /* ------------------------------ mobile ------------------------------ */
  const MOBILE = window.matchMedia('(max-width: 600px)');
  YH.isMobile = () => MOBILE.matches;

  /* ------------------------------- clock ------------------------------ */
  const format = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Kyiv',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });
  YH.startClock = function (el) {
    const tick = () => (el.textContent = `KYIV, UA_${format.format(new Date())}`);
    tick();
    setInterval(tick, 1000);
  };

  /* -------------------------------- text ------------------------------ */
  const kernCanvas = document.createElement('canvas').getContext('2d');
  function kerning(font, a, b) {
    kernCanvas.font = font;
    if ('fontKerning' in kernCanvas) kernCanvas.fontKerning = 'normal';
    const m = (s) => kernCanvas.measureText(s).width;
    return (m(a + b) - m(a) - m(b)) / 100;
  }

  YH.splitChars = function (parent, text, fontFamily) {
    const font = `700 100px "${fontFamily}"`;
    const chars = [...text.toUpperCase()];
    parent.textContent = '';
    return chars.map((char, i) => {
      const span = document.createElement('span');
      span.className = 'ch';
      span.textContent = char === ' ' ? ' ' : char;
      const next = chars[i + 1];
      if (next) {
        const k = kerning(font, char, next);
        if (Math.abs(k) > 0.0001) span.style.marginRight = `${k}em`;
      }
      parent.appendChild(span);
      return span;
    });
  };

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

  YH.ScrubText = class ScrubText {
    constructor(index, count) {
      this.index = index;
      this.count = count;
      this.titleChars = [];
      this.lines = [];
      this.lastU = null;
    }
    addTitleLine(chars) {
      this.titleChars.push(...chars);
    }
    addLine(el) {
      this.lines.push(el);
    }
    relative(position) {
      const n = this.count;
      let u = (((position - this.index) % n) + n) % n;
      if (u >= n / 2) u -= n;
      return u;
    }
    update(position) {
      const u = this.relative(position);
      const hidden = Math.abs(u) >= 0.5;
      if (hidden && this.lastU !== null && Math.abs(this.lastU) >= 0.5 && Math.sign(u) === Math.sign(this.lastU)) return;
      this.lastU = u;
      const lineY = Math.max(-200, Math.min(200, -u * 200));
      for (const el of this.lines) el.style.transform = `translate3d(0, ${lineY}%, 0)`;
      const titleY = u >= 0 ? -110 * clamp01(u / 0.5) : 110 * (1 - clamp01((u + 0.5) / 0.5));
      const t = `translate3d(0, ${titleY}%, 0)`;
      for (const el of this.titleChars) el.style.transform = t;
    }
  };

  /* ------------------------------ line split --------------------------- */
  function tokenize(el) {
    const tokens = [];
    let word = null;
    const close = () => (word = null);
    const wordNode = () => {
      if (!word) {
        word = document.createElement('span');
        word.style.whiteSpace = 'nowrap';
        tokens.push({ type: 'word', node: word });
      }
      return word;
    };
    [...el.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            close();
            tokens.push({ type: 'space', node: document.createTextNode(' ') });
          } else {
            wordNode().appendChild(document.createTextNode(part));
          }
        });
      } else if (child.nodeName === 'BR') {
        close();
        tokens.push({ type: 'br', node: child });
      } else if (child.hasAttribute && child.hasAttribute('data-line-attach')) {
        close();
        tokens.push({ type: 'attach', node: child });
      } else {
        wordNode().appendChild(child);
      }
    });
    return tokens;
  }

  YH.splitLines = function (el) {
    const tokens = tokenize(el);
    el.textContent = '';
    tokens.forEach((t) => t.type !== 'attach' && el.appendChild(t.node));
    const lines = [];
    let current = null;
    let lastTop = null;
    let forceBreak = true;
    tokens.forEach((t) => {
      if (t.type === 'br') {
        forceBreak = true;
        return;
      }
      if (t.type === 'word') {
        const top = t.node.offsetTop;
        if (forceBreak || top !== lastTop) {
          current = [];
          lines.push(current);
          forceBreak = false;
        }
        lastTop = top;
        if (current) current.push(t);
      } else if (current) current.push(t);
    });
    el.textContent = '';
    return lines.map((items) => {
      while (items.length && items[items.length - 1].type === 'space') items.pop();
      while (items.length && items[0].type === 'space') items.shift();
      const outer = document.createElement('span');
      outer.className = 'line';
      const inner = document.createElement('span');
      inner.className = 'line-inner';
      items.forEach((t) => inner.appendChild(t.node));
      outer.appendChild(inner);
      el.appendChild(outer);
      return inner;
    });
  };

  /* ------------------------------- scroll ----------------------------- */
  const lerp = (a, b, t) => (1 - t) * a + t * b;

  YH.SlideScroll = class SlideScroll {
    constructor(params, count) {
      this.params = params;
      this.count = count;
      this.target = 0;
      this.current = 0;
      this.enabled = true;
      this.touchY = null;
      this.timer = null;
      window.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });
      window.addEventListener('touchstart', (e) => this.onTouchStart(e), { passive: true });
      window.addEventListener('touchmove', (e) => this.onTouchMove(e), { passive: true });
      window.addEventListener('touchend', () => this.onTouchEnd());
    }
    get step() {
      return (window.innerHeight * this.count) / (this.count - 1);
    }
    onWheel(e) {
      e.preventDefault();
      if (!this.enabled) return;
      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 30;
      this.target += (dy * this.params.wheel) / this.step;
      this.scheduleSnap();
    }
    onTouchStart(e) {
      if (!this.enabled) return;
      this.touchY = e.touches[0].clientY;
    }
    onTouchMove(e) {
      if (!this.enabled || this.touchY === null) return;
      const y = e.touches[0].clientY;
      this.target -= ((y - this.touchY) * this.params.touch) / this.step;
      this.touchY = y;
    }
    onTouchEnd() {
      if (this.touchY === null) return;
      this.touchY = null;
      this.scheduleSnap();
    }
    scheduleSnap() {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => (this.target = Math.round(this.target)), this.params.snapDelay * 1000);
    }
    jump(index) {
      clearTimeout(this.timer);
      this.touchY = null;
      this.target = this.current = index;
    }
    update() {
      this.current = lerp(this.current, this.target, this.params.lerp);
      if (Math.abs(this.target - this.current) < 1e-4) this.current = this.target;
    }
    get position() {
      return this.current;
    }
  };

  /* --------------------------- smooth scroll -------------------------- */
  const clamp = (min, v, max) => Math.max(min, Math.min(v, max));

  YH.SmoothScroll = class SmoothScroll {
    constructor({ duration = 1.2, easing = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), wheelMultiplier = 1, normalizeWheel = true, limit = null, enabled = null } = {}) {
      this.options = { duration, easing, wheelMultiplier, normalizeWheel, limit, enabled };
      this.virtual = Boolean(limit);
      this.targetScroll = this.animatedScroll = this.virtual ? 0 : window.scrollY;
      this.isScrolling = false;
      this.isLocked = false;
      this.animation = null;
      this.time = null;
      window.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });
      if (!this.virtual) window.addEventListener('scroll', () => this.onScroll(), { passive: false });
    }
    get limit() {
      return this.virtual ? this.options.limit() : document.documentElement.scrollHeight - window.innerHeight;
    }
    get active() {
      return !this.options.enabled || this.options.enabled();
    }
    reset(value = 0) {
      this.targetScroll = this.animatedScroll = value;
      this.animation = null;
      this.time = null;
    }
    onWheel(e) {
      if (e.ctrlKey || !this.active) return;
      let dy = e.deltaY;
      if (this.options.normalizeWheel) dy = clamp(-100, dy, 100);
      dy *= this.options.wheelMultiplier;
      if (dy === 0) return;
      e.preventDefault();
      if (this.isLocked) return;
      this.scrollTo(this.targetScroll + dy, { programmatic: false });
    }
    onScroll() {
      if (this.isScrolling) return;
      this.animatedScroll = this.targetScroll = window.scrollY;
    }
    scrollTo(target, { programmatic = true } = {}) {
      const to = clamp(0, Math.round(target), this.limit);
      if (!programmatic) {
        if (to === this.targetScroll) return;
        this.targetScroll = to;
      }
      this.animation = { from: this.animatedScroll, to, time: 0, programmatic };
    }
    raf(now) {
      const dt = now - (this.time || now);
      this.time = now;
      const a = this.animation;
      if (!a) return;
      a.time += dt * 0.001;
      const p = clamp(0, a.time / this.options.duration, 1);
      const done = p >= 1;
      const value = a.from + (a.to - a.from) * (done ? 1 : this.options.easing(p));
      this.isScrolling = true;
      this.animatedScroll = value;
      if (!this.virtual) window.scrollTo(0, value);
      if (a.programmatic) this.targetScroll = value;
      if (done) {
        this.animation = null;
        requestAnimationFrame(() => (this.isScrolling = false));
      }
    }
  };

  /* -------------------------------- ruler ----------------------------- */
  const PITCH = 60;
  const SMALL = [12, 24, 36, 48];
  const REACH = 3;
  const LEFT = 0.6;
  const RIGHT = 0.4;
  const numberOpacity = (d) => Math.min(1, Math.max(0, d <= 0 ? 1 + d * (1 - LEFT) : 1 - d * (1 - RIGHT)));
  const pad = (n) => String(n).padStart(2, '0');
  const mod = (n, m) => ((n % m) + m) % m;

  YH.Ruler = class Ruler {
    constructor(root, count) {
      this.count = count;
      this.track = root.querySelector('[data-ruler-track]');
      this.items = new Map();
      this.current = null;
    }
    item(i) {
      let item = this.items.get(i);
      if (item) return item;
      const el = document.createElement('div');
      el.className = 'ruler-item';
      const number = document.createElement('span');
      number.className = 'mono ruler-number';
      number.textContent = pad(mod(i, this.count) + 1);
      el.appendChild(number);
      const numberEl = number;
      const tick = document.createElement('span');
      tick.className = 'ruler-tick ruler-tick--work';
      el.appendChild(tick);
      SMALL.forEach((x) => {
        const t = document.createElement('span');
        t.className = 'ruler-tick';
        t.style.setProperty('--x', x);
        el.appendChild(t);
      });
      this.track.appendChild(el);
      item = { el, number: numberEl };
      this.items.set(i, item);
      return item;
    }
    update(position) {
      const base = Math.floor(position);
      const keep = new Set();
      for (let i = base - REACH; i <= base + REACH + 1; i++) {
        keep.add(i);
        const item = this.item(i);
        item.el.style.setProperty('--pos', (i - position) * PITCH);
        item.number.style.opacity = numberOpacity(i - position);
      }
      this.items.forEach((item, i) => {
        if (keep.has(i)) return;
        item.el.remove();
        this.items.delete(i);
      });
      const current = Math.round(position);
      if (current !== this.current) {
        if (this.items.has(this.current)) this.items.get(this.current).el.classList.remove('is-current');
        this.items.get(current).el.classList.add('is-current');
        this.current = current;
      }
    }
  };

  /* --------------------------- ui mask / reveal ----------------------- */
  YH.maskUI = function (elements) {
    return elements.map((el) => {
      let inner = el.querySelector(':scope > .ui-in');
      if (!inner) {
        inner = document.createElement('span');
        inner.className = 'ui-in';
        while (el.firstChild) inner.appendChild(el.firstChild);
        el.appendChild(inner);
      }
      el.classList.add('ui-mask');
      window.gsap.set(inner, { yPercent: 110 });
      return inner;
    });
  };

  YH.revealUI = function (inners, delay, onDone) {
    const n = inners.length;
    const total = 1.5 / (1 - (n - 1) * 0.05);
    window.gsap.to(inners, {
      yPercent: 0,
      duration: 1.5,
      ease: 'expo.out',
      delay,
      stagger: total * 0.05,
      onComplete: () => {
        inners.forEach((inner) => {
          if (window.gsap.getProperty(inner, 'yPercent') === 0) inner.parentElement.classList.remove('ui-mask');
        });
        if (onDone) onDone();
      },
    });
  };

  /* -------------------------------- sound ----------------------------- */
  YH.SwitchSound = class SwitchSound {
    constructor(params) {
      this.params = params;
      this.audio = null;
      this.failed = false;
      try {
        this.audio = new Audio('assets/media/switch.wav');
        this.audio.preload = 'auto';
        this.audio.volume = params.volume;
      } catch (e) {
        this.failed = true;
      }
    }
    play() {
      if (!this.audio || this.failed) return;
      try {
        this.audio.currentTime = 0;
        const p = this.audio.play();
        if (p && p.catch) p.catch(() => {});
      } catch (e) {}
    }
  };

  YH.playOnClicks = function (sound) {
    document.addEventListener('click', (e) => {
      if (e.target.closest('a[href], button')) sound.play();
    });
  };

  /* ---------------------------- knockout pills ------------------------ */
  const NS = 'http://www.w3.org/2000/svg';
  let uid = 0;
  const ascents = new Map();

  function ascent(style) {
    const font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    if (!ascents.has(font)) {
      const ctx = document.createElement('canvas').getContext('2d');
      ctx.font = font;
      ascents.set(font, ctx.measureText('H').fontBoundingBoxAscent);
    }
    return ascents.get(font);
  }

  function svg(tag, attrs, parent) {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    if (parent) parent.appendChild(el);
    return el;
  }

  function knockBuild(pill) {
    const old = pill.querySelector(':scope > .pill-knock');
    if (old) old.remove();
    const box = pill.getBoundingClientRect();
    if (!box.width) return;
    const k = box.width / pill.offsetWidth || 1;
    const w = box.width / k;
    const h = box.height / k;
    const id = `pill-knock-${(uid += 1)}`;
    const root = svg('svg', { class: 'pill-knock', width: w, height: h, viewBox: `0 0 ${w} ${h}`, 'aria-hidden': 'true' });
    const mask = svg('mask', { id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: w, height: h }, svg('defs', {}, root));
    svg('rect', { width: w, height: h, fill: '#fff' }, mask);

    const walker = document.createTreeWalker(pill, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent.trim();
      if (!text || node.parentElement.closest('svg')) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const r = range.getBoundingClientRect();
      const style = getComputedStyle(node.parentElement);
      const t = svg('text', { x: (r.left - box.left) / k, y: (r.top - box.top) / k + ascent(style), fill: '#000' }, mask);
      t.style.fontFamily = style.fontFamily;
      t.style.fontWeight = style.fontWeight;
      t.style.fontSize = style.fontSize;
      t.style.letterSpacing = style.letterSpacing;
      t.style.fontFeatureSettings = style.fontFeatureSettings;
      t.textContent = style.textTransform === 'uppercase' ? text.toUpperCase() : text;
    }

    const dot = pill.querySelector('.pill-dot');
    if (dot && pill.classList.contains('is-active')) {
      const r = dot.getBoundingClientRect();
      const [, , vw, vh] = dot.getAttribute('viewBox').split(/\s+/).map(Number);
      const g = svg('g', { transform: `translate(${(r.left - box.left) / k} ${(r.top - box.top) / k}) scale(${r.width / k / vw} ${r.height / k / vh})` }, mask);
      dot.querySelectorAll('path').forEach((p) => svg('path', { d: p.getAttribute('d'), fill: '#000' }, g));
    }

    const radius = parseFloat(getComputedStyle(pill).borderTopLeftRadius) || 0;
    svg('rect', { class: 'pill-knock-fill', width: w, height: h, rx: radius, mask: `url(#${id})` }, root);
    pill.appendChild(root);
    pill.knockActive = pill.classList.contains('is-active');
    if (!pill.classList.contains('is-knocked')) pill.classList.add('is-knocked');
  }

  YH.knockoutPills = function (pills) {
    const all = () => pills.forEach(knockBuild);
    document.fonts.ready.then(all);
    window.addEventListener('resize', all);
    const observer = new MutationObserver((records) =>
      records.forEach(({ target }) => target.classList.contains('is-active') !== target.knockActive && knockBuild(target)),
    );
    pills.forEach((p) => observer.observe(p, { attributes: true, attributeFilter: ['class'] }));
    all();
  };
})();
