(() => {
  const { Noise, MODES, Field, hash } = window.BS;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const smooth = t => t * t * (3 - 2 * t);
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  const ORDER = ['cmp', 'plus', 'bin'];
  const NAMES = { plus: 'Plus and minus', bin: 'Zero and one', cmp: 'Greater and less than' };
  const VERBS = ['enter', 'attract', 'exclude', 'leave'];

  const state = {
    mode: ORDER[(Math.random() * ORDER.length) | 0],
    userPicked: false,
    heroActive: true,
    paused: false
  };

  const live = $('[data-live]');
  const main = $('#main');
  let fsEl = null;
  let fsReturn = null;
  let marqueeTween = null;

  {
    const m = MODES[state.mode];
    root.style.setProperty('--t', m.tc);
    root.style.setProperty('--f', m.fc);
    $('meta[name="theme-color"]').setAttribute('content', m.fc);
    $$('.tag').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.set === state.mode)));
    $$('[data-glyph]').forEach(el => { el.textContent = el.dataset.glyph === 't' ? m.t : m.f; });
  }

  const lenis = reduced ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 1, touchMultiplier: 1.4 });
  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
    window.__lenis = lenis;
  }

  const bar = document.createElement('div');
  bar.className = 'sbar';
  bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = '<i></i>';
  document.body.appendChild(bar);
  const thumb = bar.firstChild;
  let dragFrom = null;

  const syncBar = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.hidden = max <= 1;
    if (bar.hidden) return;
    const h = Math.max(48, innerHeight * innerHeight / document.documentElement.scrollHeight);
    thumb.style.height = h + 'px';
    thumb.style.transform = `translateY(${scrollY / max * (innerHeight - h)}px)`;
  };
  addEventListener('scroll', syncBar, { passive: true });
  addEventListener('resize', syncBar);
  new ResizeObserver(syncBar).observe(document.body);

  const barTo = clientY => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const h = thumb.offsetHeight;
    const p = clamp((clientY - dragFrom) / (innerHeight - h));
    const top = p * max;
    if (lenis) lenis.scrollTo(top, { immediate: true });
    else scrollTo(0, top);
  };
  bar.addEventListener('pointerdown', e => {
    const r = thumb.getBoundingClientRect();
    dragFrom = e.target === thumb ? e.clientY - r.top : r.height / 2;
    bar.setPointerCapture(e.pointerId);
    bar.classList.add('is-drag');
    barTo(e.clientY);
  });
  bar.addEventListener('pointermove', e => { if (dragFrom !== null) barTo(e.clientY); });
  const endDrag = () => { dragFrom = null; bar.classList.remove('is-drag'); };
  bar.addEventListener('pointerup', endDrag);
  bar.addEventListener('pointercancel', endDrag);
  syncBar();

  const goTo = href => {
    if (lenis) return lenis.scrollTo(href === '#top' ? 0 : href, { duration: 1.6 });
    if (href === '#top') window.scrollTo({ top: 0 });
    else $(href)?.scrollIntoView();
  };

  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href.length < 2) return;
    e.preventDefault();
    goTo(href);
    const target = $(href === '#top' ? '.hud__logo' : href);
    if (target) {
      if (!target.hasAttribute('tabindex') && !/^(A|BUTTON)$/.test(target.tagName)) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }));

  const TICK = 1 / 6;
  function scramble(el, final, charset, duration = 0.6, delay = 0) {
    if (reduced) {
      el.textContent = final;
      return gsap.delayedCall(0, () => {});
    }
    const proxy = { p: 0 };
    let lastTick = -1;
    return gsap.to(proxy, {
      p: 1,
      duration,
      delay,
      ease: 'none',
      onUpdate() {
        const tick = Math.floor(proxy.p * duration / TICK);
        if (tick === lastTick) return;
        lastTick = tick;
        const len = final.length;
        const settled = Math.floor(proxy.p * len);
        let out = final.slice(0, settled);
        for (let i = settled; i < len; i++) {
          out += final[i] === ' ' ? ' ' : charset[(Math.random() * charset.length) | 0];
        }
        el.textContent = out;
      },
      onComplete() { el.textContent = final; }
    });
  }

  const heroCellBase = () => innerWidth < 600 ? 22 : innerWidth < 1400 ? 28 : 32;
  const heroField = new Field($('.hero__field'), { cell: reduced ? heroCellBase() : 140, mode: state.mode, speed: 0.6 });
  const heroCells = { intro: reduced ? heroCellBase() : 140, scroll: 0 };
  const syncHeroCell = () => heroField.setCell(heroCells.intro * (1 + heroCells.scroll * 3.2));

  new IntersectionObserver(entries => {
    const e = entries[entries.length - 1];
    heroField.visible = e.isIntersecting;
    state.heroActive = e.isIntersecting;
  }).observe($('.hero'));

  let aboveProgress = 0;
  const aboveField = new Field($('.above__field'), {
    cell: 14,
    mode: state.mode,
    speed: 0.35,
    t0: 40,
    onResize: () => syncAbove(aboveProgress)
  });
  const aboveBase = 32;
  const syncAbove = p => {
    aboveProgress = p;
    aboveField.setCell(Math.max(12, Math.round(innerWidth / 110)) + p * p * (innerWidth < 700 ? 34 : 54));
    aboveField.scaleMul = aboveBase / aboveField.cell;
  };
  syncAbove(0);
  aboveField.visible = false;
  new IntersectionObserver(entries => {
    aboveField.visible = entries[entries.length - 1].isIntersecting;
  }).observe(aboveField.c);

  const pairFields = $$('.pair__field').map((canvas, i) => {
    const f = new Field(canvas, {
      cell: 20,
      mode: canvas.dataset.field,
      speed: 0.6,
      t0: i * 40,
      onResize: pairResize
    });
    f.visible = false;
    new IntersectionObserver(entries => {
      f.visible = entries[entries.length - 1].isIntersecting;
    }).observe(canvas);
    return f;
  });

  function pairResize(f) {
    const w = fsEl && fsEl.contains(f.c) ? Math.min(f.w, f.h * 9 / 16) : f.w;
    f.setCell(w / 24);
    f.scaleMul = 1080 / w;
  }

  const resizePairs = () => {
    pairFields.forEach(f => { f.resize(); pairResize(f); });
  };

  const form = $('.play__ctl');
  const custom = MODES.custom = { key: 'custom', tag: '', t: '/', f: '\\', tc: '#ff0000', fc: '#0000ff', scale: 0.0057 };
  const grainDomain = [0.0012, 0.03];
  const grainAt = v => grainDomain[0] * Math.pow(grainDomain[1] / grainDomain[0], v / 100);
  let playCols = 40;
  const playField = new Field($('.play__field'), { cell: 24, mode: 'custom', speed: 0.6, t0: 160, onResize: playResize });
  playField.visible = false;
  new IntersectionObserver(entries => {
    playField.visible = entries[entries.length - 1].isIntersecting;
  }).observe(playField.c);

  function playResize(f) {
    f.setCell(f.w / playCols);
    f.scaleMul = 1080 / f.w;
  }

  const sig = $('[data-play-sig]');
  const outs = Object.fromEntries($$('[data-out]', form).map(o => [o.dataset.out, o]));

  function syncPlay() {
    const el = form.elements;
    custom.tc = el.tc.value;
    custom.fc = el.fc.value;
    custom.t = el.t.value || ' ';
    custom.f = el.f.value || ' ';
    custom.scale = grainAt(+el.grain.value);
    playCols = +el.cols.value;
    playField.speed = +el.speed.value / 50;
    for (const k in outs) outs[k].textContent = el[k].value;
    sig.textContent = `${custom.t} / ${custom.f}`;
    form.style.setProperty('--pt', custom.tc);
    form.style.setProperty('--pf', custom.fc);
    playResize(playField);
    playField.restyle();
  }

  const applyPlay = values => {
    const el = form.elements;
    for (const k in values) el[k].value = values[k];
    syncPlay();
  };

  form.addEventListener('input', syncPlay);
  form.addEventListener('submit', e => e.preventDefault());

  const toHex = (hue, sat, light) => {
    const a = sat * Math.min(light, 1 - light);
    const part = n => {
      const k = (n + hue / 30) % 12;
      const c = light - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
      return Math.round(255 * c).toString(16).padStart(2, '0');
    };
    return '#' + part(0) + part(8) + part(4);
  };

  const SIGN_PAIRS = [
    ['/', '\\'], ['x', 'o'], ['#', '.'], ['(', ')'],
    ['[', ']'], ['^', 'v'], ['T', 'F'], ['*', '\u00b7'], ['|', '_']
  ];

  const randomPlay = () => {
    const rnd = Math.random;
    const hue = rnd() * 360;
    const [t, f] = SIGN_PAIRS[(rnd() * SIGN_PAIRS.length) | 0];
    const fc = rnd() < 0.35 ? '#000000' : rnd() < 0.55 ? '#ffffff' : toHex((hue + 140 + rnd() * 80) % 360, 1, rnd() < 0.5 ? 0.12 : 0.88);
    return { tc: toHex(hue, 1, 0.5), fc, t, f };
  };

  $('[data-random]', form).addEventListener('click', () => {
    const cfg = randomPlay();
    applyPlay({ ...cfg, grain: Math.round(4 + Math.random() * 86), cols: Math.round(16 + Math.random() * 48) });
    live.textContent = `Playground: ${cfg.t} and ${cfg.f}`;
  });

  $('[data-swap]', form).addEventListener('click', () => {
    const el = form.elements;
    applyPlay({ tc: el.fc.value, fc: el.tc.value, t: el.f.value, f: el.t.value });
  });

  $('[data-save]', form).addEventListener('click', () => {
    playField.c.toBlob(blob => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `booleanSequence-${custom.tc.slice(1)}-${custom.fc.slice(1)}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }, 'image/png');
    live.textContent = 'Image saved';
  });

  applyPlay(randomPlay());

  const supportsFs = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  const activeFs = () => document.fullscreenElement || document.webkitFullscreenElement;

  function setFs(el, on) {
    if (on) {
      if (fsEl === el) return;
      fsEl = el;
      el.classList.add('is-fs');
      root.classList.add('has-fs');
      if (lenis) lenis.stop();
      $('[data-fs-exit]', el).focus({ preventScroll: true });
    } else {
      el.classList.remove('is-fs');
      root.classList.remove('has-fs');
      fsEl = null;
      if (lenis) lenis.start();
      if (fsReturn) fsReturn.focus({ preventScroll: true });
    }
  }

  function requestFs(el) {
    if (!supportsFs) return setFs(el, true);
    const p = (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
    if (p && p.catch) p.catch(() => setFs(el, true));
  }

  function leaveFs() {
    if (activeFs()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else if (fsEl) setFs(fsEl, false);
  }

  const syncFs = () => {
    const el = activeFs();
    if (el) setFs(el, true);
    else if (fsEl) setFs(fsEl, false);
  };
  document.addEventListener('fullscreenchange', syncFs);
  document.addEventListener('webkitfullscreenchange', syncFs);

  $$('[data-fs]').forEach(btn => btn.addEventListener('click', () => {
    fsReturn = btn;
    requestFs($('#' + btn.dataset.fs));
  }));
  $$('[data-fs-exit]').forEach(btn => btn.addEventListener('click', leaveFs));
  addEventListener('keydown', e => { if (e.key === 'Escape' && fsEl && !activeFs()) leaveFs(); });

  const ruleCanvas = $('.rule__canvas');
  const ruleCtx = ruleCanvas.getContext('2d', { alpha: false });
  const ruleStage = { stage: 0, target: 0, t: 3.3, visible: false, size: 0, dpr: 1 };

  function sizeRule() {
    const r = ruleCanvas.getBoundingClientRect();
    ruleStage.dpr = Math.min(devicePixelRatio || 1, 2);
    ruleStage.size = Math.max(10, r.width);
    ruleCanvas.width = ruleCanvas.height = Math.round(ruleStage.size * ruleStage.dpr);
  }

  function drawRule() {
    const { size, dpr, stage, t } = ruleStage;
    const mode = MODES[state.mode];
    const px = size * dpr;
    const div = size > 460 ? 14 : 10;
    const cellPx = px / div;
    const enter = clamp(stage);
    const attract = clamp(stage - 1);
    const exclude = clamp(stage - 2);
    const leave = clamp(stage - 3);
    const noiseScale = 0.95 + (0.16 - 0.95) * smooth(attract);
    const value = (x, y) => Noise.noise(x * noiseScale + 3.1, y * noiseScale + 7.7, t) > 0.5;
    const exitX = smooth(leave) * div * 0.8;
    const exitY = smooth(leave) * div * 0.35;
    const shiftX = Math.floor(exitX);
    const shiftY = Math.floor(exitY);
    const subX = (exitX - shiftX) * cellPx;
    const subY = (exitY - shiftY) * cellPx;

    ruleCtx.fillStyle = mode.fc;
    ruleCtx.fillRect(0, 0, px, px);
    ruleCtx.textAlign = 'center';
    ruleCtx.textBaseline = 'middle';
    ruleCtx.font = `500 ${cellPx * 0.58}px "JetBrains Mono", monospace`;

    for (let row = 0; row <= div; row++) {
      const ry = row + shiftY;
      const slide = smooth(clamp(enter * 1.7 - hash(ry + 11, 5) * 0.7));
      if (slide <= 0) continue;
      const dy = (ry % 2 ? 1 : -1) * (1 - slide) * (px + cellPx);
      const y = row * cellPx - subY;
      for (let col = 0; col <= div; col++) {
        const cx = col + shiftX;
        const x = col * cellPx - subX + dy;
        if (x > px || x + cellPx < 0) continue;
        const v = value(cx, ry);
        const border = exclude > 0 && (
          value(cx - 1, ry) !== v || value(cx + 1, ry) !== v ||
          value(cx, ry - 1) !== v || value(cx, ry + 1) !== v
        );
        ruleCtx.fillStyle = v ? mode.tc : mode.fc;
        ruleCtx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(cellPx) + 1, Math.ceil(cellPx) + 1);
        const alpha = border ? 1 : 1 - smooth(exclude);
        if (alpha > 0.02) {
          ruleCtx.globalAlpha = alpha;
          ruleCtx.fillStyle = v ? mode.fc : mode.tc;
          ruleCtx.fillText(v ? mode.t : mode.f, x + cellPx / 2, y + cellPx / 2 + cellPx * 0.03);
          ruleCtx.globalAlpha = 1;
        }
      }
    }
  }

  new IntersectionObserver(entries => {
    ruleStage.visible = entries[entries.length - 1].isIntersecting;
  }).observe(ruleCanvas);
  if (window.ResizeObserver) new ResizeObserver(() => sizeRule()).observe(ruleCanvas);

  const bitsCells = $$('.bits i');
  const bitsNum = $('.bits__n');
  let tickCount = 0;

  gsap.ticker.add((time, deltaMS) => {
    const dt = Math.min(deltaMS, 50) / 1000;
    tickCount++;
    heroField.frame(dt);
    aboveField.frame(dt);
    pairFields.forEach(f => f.frame(dt));
    playField.frame(dt);
    if (ruleStage.visible) {
      ruleStage.stage += (ruleStage.target - ruleStage.stage) * (reduced ? 1 : 0.14);
      if (!state.paused) ruleStage.t += dt * 0.12;
      drawRule();
    }
  });

  const paintBits = progress => {
    const n = Math.round(clamp(progress) * 100);
    const bits = n.toString(2).padStart(7, '0');
    bitsCells.forEach((cell, i) => cell.classList.toggle('on', bits[i] === '1'));
    bitsNum.textContent = String(n).padStart(3, '0');
  };

  if (lenis) lenis.on('scroll', t => paintBits(t.progress));
  else addEventListener('scroll', () => paintBits(scrollY / (root.scrollHeight - innerHeight)), { passive: true });

  const glyphEls = $$('[data-glyph]');
  const tags = $$('.tag');

  function setMode(next, { user = false } = {}) {
    if (user) state.userPicked = true;
    if (!MODES[next] || next === state.mode) return;
    state.mode = next;
    const m = MODES[next];
    gsap.to(root, {
      '--t': m.tc,
      '--f': m.fc,
      duration: reduced ? 0 : 0.85,
      ease: 'power2.inOut',
      overwrite: true
    });
    $('meta[name="theme-color"]').setAttribute('content', m.fc);
    heroField.setMode(next);
    aboveField.setMode(next);
    if (reduced) [heroField, aboveField].forEach(f => {
      gsap.killTweensOf(f, 'mix');
      f.mix = 1;
      f.prev = null;
    });
    tags.forEach(t => t.setAttribute('aria-pressed', String(t.dataset.set === next)));
    glyphEls.forEach(el => scramble(el, el.dataset.glyph === 't' ? m.t : m.f, m.t + m.f, 0.5));
    if (user) live.textContent = 'Alphabet: ' + NAMES[next];
    if (state.heroActive && heroChars.length) {
      heroChars.forEach((c, i) => scramble(c, c.dataset.c, m.t + m.f, 0.45, i * 0.025));
    }
  }

  tags.forEach(t => t.addEventListener('click', () => setMode(t.dataset.set, { user: true })));

  setInterval(() => {
    if (state.userPicked || state.paused || reduced || !state.heroActive || document.hidden || scrollY > innerHeight * 0.4) return;
    setMode(ORDER[(ORDER.indexOf(state.mode) + 1) % ORDER.length]);
  }, 6500);

  const pauseBtn = $('[data-pause]');
  const videos = $$('video[data-src]');

  function setPaused(v) {
    state.paused = v;
    heroField.frozen = v;
    aboveField.frozen = v;
    pairFields.forEach(f => { f.frozen = v; });
    playField.frozen = v;
    pauseBtn.setAttribute('aria-pressed', String(v));
    pauseBtn.setAttribute('aria-label', v ? 'Play animations' : 'Pause animations');
    $('.pause__t', pauseBtn).textContent = v ? 'play' : 'pause';
    root.classList.toggle('is-paused', v);
    videos.forEach(vid => {
      if (v) vid.pause();
      else if (vid.dataset.inview === '1') vid.play().catch(() => {});
    });
    if (marqueeTween) { if (v) marqueeTween.pause(); else marqueeTween.resume(); }
  }

  pauseBtn.addEventListener('click', () => {
    setPaused(!state.paused);
    live.textContent = state.paused ? 'Animations paused' : 'Animations playing';
  });

  let lastRipple = -1e9;
  $('.hero').addEventListener('pointerdown', e => {
    if (e.target.closest('a, button')) return;
    const now = performance.now();
    if (now - lastRipple < 400) return;
    lastRipple = now;
    const r = $('.hero__field').getBoundingClientRect();
    heroField.ripple(e.clientX - r.left, e.clientY - r.top);
  });

  if (finePointer && !reduced) {
    $$('[data-magnetic], .tag, .pause').forEach(el => {
      const toX = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
      const toY = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        toX((e.clientX - r.left - r.width / 2) * 0.25);
        toY((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener('pointerleave', () => { toX(0); toY(0); });
    });
  }

  const videoIO = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    target.dataset.inview = isIntersecting ? '1' : '0';
    if (isIntersecting) {
      if (!target.src && target.dataset.src) target.src = target.dataset.src;
      if (!state.paused) target.play().catch(() => {});
    } else target.pause();
  }), { rootMargin: '25% 0px' });
  videos.forEach(v => videoIO.observe(v));

  const loader = $('.loader');
  const loaderBits = $('.loader__bits');
  const loaderPct = $('.loader__pct span');
  const loaderBin = $('.loader__bin');
  let bitsClock = 0;
  let loaderRunning = true;

  function paintLoaderBits() {
    if (!loaderRunning) return;
    const advance = 13 * 0.6 + 13 * 0.35;
    const lineH = 13 * 1.08;
    const cols = Math.ceil(innerWidth / advance);
    const rows = Math.ceil(innerHeight / lineH);
    const m = MODES[state.mode];
    let out = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        out += Noise.noise(c * 0.09, r * 0.16, bitsClock) > 0.5 ? m.t : m.f;
      }
      out += '\n';
    }
    loaderBits.textContent = out;
    bitsClock += 0.05;
    if (!reduced) setTimeout(paintLoaderBits, 50);
  }
  paintLoaderBits();

  const pct = { p: 0 };
  function renderPct() {
    const v = Math.round(pct.p);
    loaderPct.textContent = String(v).padStart(3, '0');
    const m = MODES[state.mode];
    loaderBin.textContent = v.toString(2).padStart(7, '0').replace(/1/g, m.t).replace(/0/g, m.f);
  }
  renderPct();

  const wait = ms => new Promise(res => setTimeout(res, ms));
  const fontsReady = Promise.all([document.fonts.ready, wait(reduced ? 100 : 900)]);
  main.setAttribute('aria-busy', 'true');

  gsap.to(pct, { p: 72, duration: reduced ? 0.2 : 1.1, ease: 'power2.inOut', onUpdate: renderPct });
  fontsReady.then(() => {
    gsap.to(pct, {
      p: 100,
      duration: reduced ? 0.1 : 0.7,
      ease: 'power3.inOut',
      onUpdate: renderPct,
      delay: reduced ? 0 : 0.9,
      onComplete: boot
    });
  });

  let heroChars = [];

  function splitAll() {
    const splitChars = el => {
      const split = new SplitText(el, { type: 'chars', charsClass: 'char' });
      const size = parseFloat(getComputedStyle(el).fontSize);
      split.chars.forEach(c => {
        c.dataset.c = c.textContent;
        c.style.width = (c.getBoundingClientRect().width / size) + 'em';
      });
      return split.chars;
    };
    $$('.hero__word').forEach(w => heroChars.push(...splitChars(w)));
    $$('.trip__title [data-split]').forEach(el => splitChars(el));
    if (!reduced) {
      $$('[data-lines]').forEach(el => new SplitText(el, { type: 'lines', linesClass: 'line', mask: 'lines', aria: 'none' }));
      $$('[data-reveal]').forEach(el => new SplitText(el, { type: 'lines', linesClass: 'line', mask: 'lines', aria: 'none' }));
      $$('[data-words]').forEach(el => {
        new SplitText(el, { type: 'words', wordsClass: 'word', aria: 'none' })
          .words.forEach(w => { w.dataset.w = w.textContent; });
      });
    }
  }

  function buildPhotoMasks() {
    if (reduced) return;
    $$('[data-ph]').forEach(fig => {
      const inner = $('.ph__in', fig);
      const mask = document.createElement('div');
      mask.className = 'ph__mask';
      mask.setAttribute('aria-hidden', 'true');
      const cols = innerWidth < 700 ? 8 : 14;
      const rows = innerWidth < 700 ? 6 : 9;
      mask.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
      mask.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
      for (let i = 0; i < cols * rows; i++) {
        const cell = document.createElement('i');
        cell.textContent = hash(i, 9) > 0.5 ? '1' : '0';
        mask.appendChild(cell);
      }
      inner.appendChild(mask);
    });
  }

  function buildMarquee() {
    const row = $('.foot__row');
    const items = ['NICEUNDERGROUND.XYZ', '+/-', '0/1', '><']
      .map(s => `<span>${s.replace('<', '&lt;').replace('>', '&gt;')}</span>`)
      .join('');
    row.innerHTML = items + items + items + items;
    marqueeTween = gsap.to(row, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    if (lenis) {
      lenis.on('scroll', e => {
        if (state.paused) return;
        const v = e.velocity || 0;
        gsap.to(marqueeTween, {
          timeScale: (v < 0 ? -1 : 1) * (1 + Math.min(Math.abs(v) * 0.12, 6)),
          duration: 0.3,
          overwrite: true
        });
      });
    }
  }

  function intro() {
    const m = MODES[state.mode];
    const tl = gsap.timeline();
    tl.fromTo(heroCells, { intro: 150 }, {
      intro: heroCellBase(),
      duration: 1.8,
      ease: 'expo.out',
      onUpdate: syncHeroCell
    }, 0);
    tl.from(heroChars, { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: 0.04 }, 0.1);
    heroChars.forEach((c, i) => tl.add(scramble(c, c.dataset.c, m.t + m.f, 0.8), 0.1 + i * 0.04));
    tl.from(
      '.hero__kicker span, .hero__lede, .hero__hint span, .hero__foot > *, .hud__logo, .tags, .pause, .bits',
      {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.9,
        ease: 'expo.inOut',
        stagger: 0.05,
        clearProps: 'clipPath'
      },
      0.35
    );
    tl.fromTo(
      '.hero__scroll i',
      { scaleY: 0, transformOrigin: '50% 0' },
      { scaleY: 1, duration: 1, repeat: -1, yoyo: true, ease: 'power2.inOut' },
      1.2
    );
    return tl;
  }

  function boot() {
    heroField.resize();
    syncHeroCell();
    aboveField.resize();
    syncAbove(0);
    resizePairs();
    playField.resize();
    playResize(playField);
    sizeRule();
    splitAll();
    buildPhotoMasks();
    buildMarquee();
    if (reduced) setPaused(true);

    const done = () => {
      loaderRunning = false;
      loader.remove();
      document.body.classList.remove('is-loading');
      main.removeAttribute('aria-busy');
      if (lenis) lenis.start();
      ScrollTrigger.refresh();
    };

    if (reduced) {
      gsap.to(loader, { autoAlpha: 0, duration: 0.3, onComplete: done });
    } else {
      gsap.timeline()
        .to('.loader__core', { scaleY: 0, duration: 0.35, ease: 'power3.in' })
        .to(loader, { scaleY: 0.004, duration: 0.5, ease: 'power4.in' }, '-=0.05')
        .to(loader, { scaleX: 0, duration: 0.32, ease: 'power3.in' })
        .call(done)
        .add(intro(), '-=0.35');
    }
    setupScroll();
  }

  const modeTriggers = [];

  function setupScroll() {
    gsap.timeline({
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: '+=75%',
        pin: true,
        scrub: reduced ? true : 0.6,
        onUpdate: self => {
          heroCells.scroll = self.progress;
          syncHeroCell();
          if (heroField.frozen) heroField.drawn.fill(-1);
        }
      }
    })
      .to('.hero__line:first-child', { xPercent: -14, ease: 'none' }, 0)
      .to('.hero__line--2', { xPercent: 10, ease: 'none' }, 0)
      .to('.hero__title', { yPercent: -18, ease: 'none' }, 0)
      .to('.hero__aside, .hero__kicker, .hero__foot', { autoAlpha: 0, y: -40, ease: 'power1.in' }, 0);

    const alt = $('[data-alt]');
    ScrollTrigger.create({
      trigger: '.above',
      start: 'top top',
      end: '+=160%',
      pin: '.above__pin',
      scrub: true,
      onUpdate: self => {
        syncAbove(self.progress);
        alt.textContent = Math.round(1200 * Math.pow(1 - self.progress, 2) + 8) + ' m';
      }
    });

    if (!reduced) {
      gsap.from('.above__copy', {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.1,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: '.above', start: 'top 40%' }
      });
    }

    const steps = $$('.step');
    const verbEl = $('[data-rule-verb]');
    const countEl = $('[data-rule-n]');
    let activeStep = -1;

    ScrollTrigger.create({
      trigger: '.rule',
      start: 'top top',
      end: '+=280%',
      pin: '.rule__pin',
      scrub: true,
      onUpdate: self => {
        ruleStage.target = self.progress * 4.1;
        const active = Math.min(3, Math.floor(ruleStage.target));
        steps.forEach((s, i) => {
          s.classList.toggle('is-active', i === active);
          s.classList.toggle('is-done', ruleStage.target > i + 1);
          gsap.set($('.step__bar i', s), { scaleX: clamp(ruleStage.target - i) });
        });
        if (active !== activeStep) {
          activeStep = active;
          const m = MODES[state.mode];
          scramble(verbEl, VERBS[active], m.t + m.f, 0.4);
          countEl.textContent = `0${active + 1} / 04`;
        }
      }
    });

    if (!reduced) {
      gsap.from('.rule__canvas', {
        clipPath: 'inset(50% 50% 50% 50%)',
        duration: 1.4,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: '.rule', start: 'top 60%' }
      });
    }

    const pairs = $$('.pair');

    function activatePair(pair) {
      if (pair.dataset.on === '1' || (pairs.forEach(p => { p.dataset.on = p === pair ? '1' : '0'; }), reduced)) return;
      const m = MODES[pair.dataset.pair];
      const glyphs = [$('.g--t', pair), $('.g--f', pair)];
      gsap.fromTo(
        glyphs,
        { yPercent: i => (i ? -60 : 60), opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.06 }
      );
      glyphs.forEach((g, i) => scramble(g, i ? m.f : m.t, m.t + m.f, 0.5, i * 0.1));
      gsap.fromTo(
        $$('.pair__dl dd', pair),
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'expo.out', stagger: 0.06 }
      );
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const track = $('.pairs__track');
      const distance = () => track.scrollWidth - innerWidth;
      const lead = () => Math.round(innerHeight * 0.45);
      const pin = ScrollTrigger.create({
        trigger: '.pairs',
        start: 'top top',
        end: () => '+=' + (lead() + distance()),
        pin: true,
        invalidateOnRefresh: true
      });
      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          start: () => pin.start + lead(),
          end: () => pin.end,
          scrub: 0.8,
          invalidateOnRefresh: true
        }
      });
      const triggers = [];
      pairs.forEach(pair => {
        const st = ScrollTrigger.create({
          trigger: pair,
          containerAnimation: slide,
          start: 'left 60%',
          end: 'right 60%',
          onToggle: self => { if (self.isActive) activatePair(pair); }
        });
        triggers.push({ st, mode: pair.dataset.pair });

        gsap.fromTo($('.pair__tag', pair), { xPercent: 40 }, {
          xPercent: -45,
          ease: 'none',
          scrollTrigger: {
            trigger: pair,
            containerAnimation: slide,
            start: 'left right',
            end: 'right left',
            scrub: true
          }
        });
        gsap.fromTo($('.pair__frame', pair), { y: 50, rotate: 1.5 }, {
          y: -50,
          rotate: -1.5,
          ease: 'none',
          scrollTrigger: {
            trigger: pair,
            containerAnimation: slide,
            start: 'left right',
            end: 'right left',
            scrub: true
          }
        });
        gsap.fromTo($('.pair__meta', pair), { xPercent: 14 }, {
          xPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: pair,
            containerAnimation: slide,
            start: 'left right',
            end: 'right left',
            scrub: true
          }
        });
      });
      modeTriggers.push(...triggers);

      ScrollTrigger.create({
        trigger: '.pairs',
        start: 'top top',
        onLeaveBack: () => pairs.forEach(p => { p.dataset.on = '0'; })
      });

      const onFocusIn = e => {
        const panel = e.target.closest('.pair, .pairs__intro');
        if (!panel) return;
        const st = slide.scrollTrigger;
        const top = st.start + panel.offsetLeft / distance() * (st.end - st.start);
        if (lenis) lenis.scrollTo(top, { immediate: true });
        else window.scrollTo(0, top);
      };
      track.addEventListener('focusin', onFocusIn);

      return () => {
        track.removeEventListener('focusin', onFocusIn);
        triggers.forEach(t => modeTriggers.splice(modeTriggers.indexOf(t), 1));
      };
    });

    mm.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
      const triggers = pairs.map(pair => ({
        mode: pair.dataset.pair,
        st: ScrollTrigger.create({
          trigger: pair,
          start: 'top 60%',
          end: 'bottom 40%',
          onToggle: self => { if (self.isActive) activatePair(pair); }
        })
      }));
      modeTriggers.push(...triggers);
      if (!reduced) {
        pairs.forEach(pair => {
          gsap.from($('.pair__frame', pair), {
            clipPath: 'inset(50% 0 50% 0)',
            duration: 1.2,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: pair, start: 'top 70%' }
          });
        });
      }
      return () => triggers.forEach(t => modeTriggers.splice(modeTriggers.indexOf(t), 1));
    });

    if (!reduced) {
      const tripChars = $$('.trip__title .char');
      gsap.from(tripChars, {
        yPercent: 100,
        duration: 1.3,
        ease: 'expo.out',
        stagger: 0.07,
        scrollTrigger: { trigger: '.trip__title', start: 'top 80%' },
        onStart: () => tripChars.forEach((c, i) => scramble(c, c.dataset.c, '01', 0.9, i * 0.07))
      });

      gsap.fromTo('.trip__title', { xPercent: 0 }, {
        xPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: '.trip__head', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      gsap.from('.trip__sub', {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.trip__sub', start: 'top 88%' }
      });

      gsap.timeline({
        scrollTrigger: { trigger: '.trip__film', start: 'top top', end: '+=130%', pin: true, scrub: 0.6 }
      })
        .fromTo('.trip__clip', { clipPath: 'inset(34% 38% 34% 38%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'power2.inOut'
        }, 0)
        .fromTo('.trip__clip video', { scale: 1.6 }, { scale: 1, ease: 'power2.inOut' }, 0)
        .from('.trip__rec', { autoAlpha: 0, duration: 0.2 }, 0.75);

      $$('[data-ph]').forEach(fig => {
        const cells = $$('.ph__mask i', fig);
        gsap.to(cells, {
          autoAlpha: 0,
          duration: 0.001,
          stagger: { amount: 0.9, from: 'random' },
          scrollTrigger: { trigger: fig, start: 'top 78%', toggleActions: 'play none none reverse' }
        });
        gsap.fromTo($('img', fig), { yPercent: -7 }, {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      });

      $$('.specs').forEach(list => {
        gsap.from($$('div', list), {
          y: 30,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'expo.out',
          stagger: 0.05,
          scrollTrigger: { trigger: list, start: 'top 85%' }
        });
      });
    }

    $$('[data-mode]').forEach(section => {
      modeTriggers.push({
        mode: section.dataset.mode,
        st: ScrollTrigger.create({ trigger: section, start: 'top 55%', end: 'bottom 45%' })
      });
    });

    if (!reduced) {
      $$('[data-lines]').forEach(el => {
        gsap.from($$('.line', el), {
          yPercent: 110,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 85%' }
        });
      });

      $$('[data-reveal]').forEach(el => {
        gsap.from($$('.line', el), {
          yPercent: 105,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: 'top 88%' }
        });
      });

      $$('.label').forEach(el => {
        gsap.from(el, {
          clipPath: 'inset(0 100% 0 0)',
          duration: 0.9,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: el, start: 'top 90%' }
        });
      });

      $$('[data-words]').forEach(el => {
        gsap.fromTo($$('.word', el), { opacity: 0.18 }, {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true }
        });
      });

      $$('.chip').forEach(chip => {
        ScrollTrigger.create({
          trigger: chip,
          start: 'top 75%',
          onEnter: () => {
            const m = MODES[state.mode];
            $$('.word', chip).forEach((w, i) => scramble(w, w.dataset.w, m.t + m.f, 0.9, i * 0.1));
          }
        });
      });

      gsap.from('.foot__big, .foot__cred div, .foot__top', {
        y: 40,
        autoAlpha: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.06,
        scrollTrigger: { trigger: '.foot__grid', start: 'top 90%' }
      });
    }
  }

  gsap.ticker.add(() => {
    if (tickCount % 6) return;
    let mode = null;
    for (const t of modeTriggers) if (t.st.isActive) mode = t.mode;
    if (mode && mode !== state.mode) setMode(mode);
  });

  $('.foot__top').addEventListener('click', () => {
    gsap.to(heroField, {
      t: 0,
      duration: reduced ? 0 : 1.4,
      ease: 'power3.inOut',
      onUpdate: () => { if (heroField.frozen) heroField.drawn.fill(-1); }
    });
  });

  let resizeTimer;
  let lastWidth = innerWidth;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      heroField.resize();
      syncHeroCell();
      aboveField.resize();
      syncAbove(aboveProgress);
      resizePairs();
      sizeRule();
      if (!fsEl && innerWidth !== lastWidth) {
        lastWidth = innerWidth;
        ScrollTrigger.refresh();
      }
    }, 180);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) gsap.ticker.sleep();
    else gsap.ticker.wake();
  });
})();
