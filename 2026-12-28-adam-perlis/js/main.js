(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Intro ----------
  const intro = $('#intro');
  const typedCmd = $('#typed-cmd');
  const introOutput = $('#intro-output');
  const lines = $$('.hidden-line', introOutput);
  const skipIntro = $('#skip-intro');
  const headerSkip = $('#header-skip');
  const replayBtn = $('#replay-btn');
  const soundBtns = $$('.pill-btn[data-sound]');
  const soundBtn = $('#sound-btn');
  let soundOn = false;
  let introDone = false;
  let introTimers = [];

  function setSound(on) {
    soundOn = on;
    soundBtns.forEach(b => {
      const active = (b.dataset.sound === 'on') === on;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    if (soundBtn) soundBtn.setAttribute('aria-pressed', String(on));
  }

  soundBtns.forEach(btn => btn.addEventListener('click', () => setSound(btn.dataset.sound === 'on')));
  if (soundBtn) soundBtn.addEventListener('click', () => setSound(!soundOn));

  function clearIntroTimers() {
    introTimers.forEach(clearTimeout);
    introTimers = [];
  }

  function finishIntro(immediate) {
    if (introDone) return;
    introDone = true;
    clearIntroTimers();
    document.body.classList.remove('intro-lock');
    if (intro) intro.classList.add('hidden');
    if (headerSkip) headerSkip.classList.add('hidden');
    runHeroReveal(immediate);
  }

  function typeCommand(text, cb) {
    let i = 0;
    const tick = () => {
      if (introDone) return;
      if (i < text.length) {
        typedCmd.textContent += text.charAt(i);
        i++;
        introTimers.push(setTimeout(tick, 42 + Math.random() * 35));
      } else {
        introTimers.push(setTimeout(cb, 220));
      }
    };
    tick();
  }

  function showLines(cb) {
    let i = 0;
    const next = () => {
      if (introDone) return;
      if (i < lines.length) {
        lines[i].classList.add('show');
        i++;
        introTimers.push(setTimeout(next, i === 4 ? 260 : 420));
      } else {
        introTimers.push(setTimeout(cb, 700));
      }
    };
    introTimers.push(setTimeout(next, 250));
  }

  function startIntro() {
    introDone = false;
    typedCmd.textContent = '';
    lines.forEach(l => l.classList.remove('show'));
    document.body.classList.add('intro-lock');
    intro.classList.remove('hidden');
    headerSkip.classList.remove('hidden');
    typeCommand('npx start @adamperlis', () => {
      showLines(() => finishIntro(false));
    });
    // Fallback: never trap the user
    introTimers.push(setTimeout(() => finishIntro(false), 7000));
  }

  function skip() { finishIntro(true); }
  skipIntro.addEventListener('click', skip);
  headerSkip.addEventListener('click', skip);
  replayBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    startIntro();
  });
  $('#home-btn').addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  // ---------- Hero reveal ----------
  function runHeroReveal(immediate) {
    const items = [
      ...$$('.hero .reveal-line'),
      $('#hero-frame'),
      ...$$('.hero .reveal'),
      ...$$('.hero-footer .reveal')
    ].filter(Boolean);

    if (reduce || immediate || typeof gsap === 'undefined') {
      items.forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
      return;
    }
    gsap.killTweensOf(items);
    gsap.set(items, { opacity: 0, y: 24 });
    gsap.set('#hero-frame', { opacity: 0, y: 18, scale: 0.985 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to($$('.hero .reveal-line'), { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, 0)
      .to('#hero-frame', { opacity: 1, y: 0, scale: 1, duration: 1.1 }, 0.15)
      .to($$('.hero-right .reveal'), { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 0.35)
      .to($$('.hero-footer .reveal'), { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0.55);
  }

  // ---------- Magnetic buttons ----------
  function initMagnetic() {
    if (reduce || window.matchMedia('(pointer: coarse)').matches) return;
    $$('.magnetic').forEach(btn => {
      const strength = parseFloat(btn.dataset.magnetic || '0.2');
      let rect;
      const onMove = (e) => {
        rect = rect || btn.getBoundingClientRect();
        const x = e.clientX - (rect.left + rect.width / 2);
        const y = e.clientY - (rect.top + rect.height / 2);
        btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      };
      const onLeave = () => {
        rect = null;
        btn.style.transform = 'translate(0,0)';
      };
      btn.addEventListener('mouseenter', () => { rect = btn.getBoundingClientRect(); });
      btn.addEventListener('mousemove', onMove);
      btn.addEventListener('mouseleave', onLeave);
    });
  }

  // ---------- Scroll reveals ----------
  function initReveals() {
    const revealEls = $$('.reveal:not(.hero .reveal):not(.hero-footer .reveal), .buddy-seat, .pill-label, .section-eyebrow, .explore-card, .contact-section .reveal');
    // hero reveals handled separately
    if (reduce || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      revealEls.forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
      return;
    }
    revealEls.forEach(el => {
      if (el.closest('.hero')) return;
      gsap.set(el, { opacity: 0, y: 26 });
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });
  }

  // ---------- Hero metal gentle float ----------
  function initHeroFloat() {
    if (reduce || typeof gsap === 'undefined') return;
    const a = $('.liquid-a');
    const b = $('.liquid-b');
    if (a) {
      gsap.to(a, { y: -10, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.to(a, { rotate: -2, duration: 4.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    }
    if (b) {
      gsap.to(b, { y: -8, duration: 3.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    }

    // Swap A/icon subtly on scroll
    if (typeof ScrollTrigger !== 'undefined' && a && b) {
      ScrollTrigger.create({
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          const p = self.progress;
          const swap = Math.min(1, Math.max(0, (p - 0.25) * 2.2));
          a.style.opacity = String(1 - swap * 0.9);
          a.style.transform = `scale(${1 - swap * 0.08}) translateY(${swap * -10}px)`;
          b.style.opacity = String(swap * 0.95);
          b.style.transform = `scale(${0.9 + swap * 0.1})`;
        }
      });
    }
  }

  // ---------- Dial ----------
  function initDial() {
    const section = $('#dial-section');
    const itemsWrap = $('#dial-items');
    const wheel = $('#dial-wheel');
    const logos = $$('.dial-logo');
    const cards = $$('.dial-card');
    const detail = $('#dial-detail');
    if (!section || !itemsWrap || !wheel) return;

    const items = $$('.dial-item', itemsWrap);
    const ticks = $$('.dial-tick', itemsWrap);
    const details = $$('.sr-only [data-detail]').map(li => li.getAttribute('data-detail') || '');
    const count = items.length;
    const step = 360 / count; // degrees between labels
    const radius = Math.min(window.innerWidth * 0.46, 640);
    const labelRadius = radius;
    const tickRadius = radius;

    function layout() {
      const r = Math.min(window.innerWidth * 0.46, 640);
      // position labels around a circle, starting at top (-90deg)
      const all = $$('.dial-item, .dial-tick', itemsWrap);
      // Interleave: item, tick, item, tick...
      // Build an ordered list matching DOM: [item0, tick0, item1, tick1, ...]
      let angleIndex = 0;
      all.forEach((el) => {
        const isTick = el.classList.contains('dial-tick');
        // each item occupies one slot, each tick sits between items
        // angle for item i = i*step; angle for tick i = i*step + step/2
        const slot = Math.floor(angleIndex / 2);
        const angle = isTick ? (slot * step + step / 2) : (slot * step);
        const rad = (angle - 90) * Math.PI / 180;
        const rr = isTick ? r : r;
        const x = Math.cos(rad) * rr;
        const y = Math.sin(rad) * rr;
        const rot = angle; // tangent-ish / radial
        if (isTick) {
          el.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg) translate(-0.75px, -9px)`;
        } else {
          // place label so its baseline sits on circle, rotated
          el.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg) translate(-50%, -28px)`;
        }
        angleIndex++;
      });
    }
    layout();
    window.addEventListener('resize', () => { layout(); positionDial(0); });

    let active = 0;
    function setActive(index) {
      const i = Math.max(0, Math.min(count - 1, index));
      if (i === active) return;
      cards.forEach((c, idx) => {
        c.classList.toggle('active', idx === i);
        c.classList.toggle('prev', idx < i);
      });
      logos.forEach((l, idx) => l.classList.toggle('active', idx === i));
      detail.textContent = details[i] || '';
      active = i;
    }

    function positionDial(progress) {
      // rotate wheel so active item is at top
      const angle = -progress * (count - 1) * step;
      wheel.style.transform = `rotate(${angle}deg)`;
      // counter-rotate labels so they stay readable? original keeps them rotated around circle
      // keep as-is for the dial feel
    }

    // initial
    cards.forEach((c, idx) => { c.classList.toggle('active', idx === 0); });
    logos.forEach((l, idx) => l.classList.toggle('active', idx === 0));
    detail.textContent = details[0] || '';

    if (reduce || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      // simple scroll fallback
      const onScroll = () => {
        const rect = section.getBoundingClientRect();
        const total = section.offsetHeight - window.innerHeight;
        const p = Math.min(1, Math.max(0, -rect.top / total));
        const idx = Math.round(p * (count - 1));
        positionDial(p);
        setActive(idx);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      return;
    }

    const state = { p: 0 };
    gsap.to(state, {
      p: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          const p = self.progress;
          positionDial(p);
          const idx = Math.min(count - 1, Math.round(p * (count - 1)));
          setActive(idx);
        }
      }
    });
  }

  // ---------- Logo train ----------
  function initTrain() {
    const track = $('#train-track');
    if (!track) return;
    if (reduce || typeof gsap === 'undefined') {
      // CSS fallback animation
      track.style.animation = 'none';
      return;
    }
    // measure one row width
    const row = track.querySelector('.train-row');
    if (!row) return;
    const distance = row.getBoundingClientRect().width;
    gsap.to(track, {
      x: -distance,
      duration: 38,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize(x => parseFloat(x) % distance)
      }
    });
  }

  // ---------- Quotes carousel ----------
  function initQuotes() {
    const panels = $$('.quote-panel');
    const visuals = $$('.quote-visual');
    const prev = $('#quote-prev');
    const next = $('#quote-next');
    const countEl = $('#quote-count');
    if (!panels.length) return;
    let index = 0;
    let timer = null;

    function go(i) {
      index = (i + panels.length) % panels.length;
      panels.forEach((p, idx) => p.classList.toggle('active', idx === index));
      visuals.forEach((v, idx) => v.classList.toggle('active', idx === index));
      countEl.textContent = `${index + 1} / ${panels.length}`;
    }
    function start() {
      stop();
      timer = setInterval(() => go(index + 1), 5000);
    }
    function stop() { if (timer) clearInterval(timer); timer = null; }

    prev.addEventListener('click', () => { go(index - 1); start(); });
    next.addEventListener('click', () => { go(index + 1); start(); });

    // swipe
    let startX = 0;
    const stage = $('.quotes-stage');
    stage.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    stage.addEventListener('pointerup', (e) => {
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); start(); }
    });

    go(0);
    start();
  }

  // ---------- Lazy videos (play on view) ----------
  function initVideos() {
    const videos = $$('video[data-lazy-video]');
    const playBtn = $('#film-play');
    const filmVideo = $('.film-frame .film-video');

    const playVideo = (v) => {
      const p = v.play();
      if (p && p.then) p.catch(() => {});
    };
    const pauseVideo = (v) => { try { v.pause(); } catch(e) {} };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          const v = entry.target;
          if (entry.isIntersecting) playVideo(v);
          else pauseVideo(v);
        });
      }, { threshold: 0.25 });
      videos.forEach(v => io.observe(v));
    } else {
      videos.forEach(playVideo);
    }

    if (playBtn && filmVideo) {
      playBtn.addEventListener('click', () => {
        if (filmVideo.paused) { playVideo(filmVideo); playBtn.classList.add('hidden'); }
        else { pauseVideo(filmVideo); playBtn.classList.remove('hidden'); }
      });
      filmVideo.addEventListener('play', () => playBtn.classList.add('hidden'));
      filmVideo.addEventListener('pause', () => playBtn.classList.remove('hidden'));
    }
  }

  // ---------- Smooth anchor scroll ----------
  function initAnchors() {
    $$('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const target = $(id);
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
      });
    });
  }

  // ---------- Init ----------
  function init() {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }
    initMagnetic();
    initHeroFloat();
    initDial();
    initTrain();
    initQuotes();
    initVideos();
    initAnchors();
    // Set initial reveal states for non-hero elements
    initReveals();
    // Start intro
    startIntro();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
