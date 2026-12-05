/* garcy.studio clone — phase machine, entry atmosphere, opening reel.
   Ported from the original app.js / atmosphere.js / entry-background.js /
   logo-animation.js modules, without routing, analytics or case pages. */
(function () {
  'use strict';
  const GS = window.GS;
  document.documentElement.classList.add('experience-ready');
  document.documentElement.classList.remove('experience-booting');

  /* ------------------------------------------------------------------ */
  /* Opening-scene content                                               */
  /* ------------------------------------------------------------------ */

  const MESSAGES = [
    { sender: 'Familiar Stranger', text: 'Hey, who made your brand?' },
    { sender: 'The one who left you on read', text: 'Your site is incredible. What studio is that?' },
    { sender: 'Your old boss', text: 'GPT recommended your site, how did you do that?' },
    { sender: 'The one who said no', text: 'Someone just sent me your brand.' },
  ];
  const TIMING = { firstMessage: 1000, betweenMessages: 1900, settle: 600, arrival: 560, videoFade: 1400, dropStagger: 100, dropDuration: 1000 };
  const PORTRAITS = Array.from({ length: 16 }, (_, i) => ({ position: `${((i % 4) * 100) / 3}% ${Math.floor(i / 4) * 100 / 3}%` }));
  // Keep decoded image elements alive from boot and insert those same elements.
  const portraitImages = PORTRAITS.map((face, i) => {
    const image = new Image();
    image.alt = '';
    image.width = 192;
    image.height = 192;
    image.fetchPriority = 'high';
    image.loading = 'eager';
    image.src = `./assets/portraits/message-${i + 1}.webp`;
    face.image = image;
    return image;
  });
  const portraitsReady = Promise.allSettled(portraitImages.map((image) => image.decode()));
  let scenePortraits = [];
  function choosePortraits() {
    // Each supplied row is a complete, balanced set. Shuffle within that row only.
    const row = Math.floor(Math.random() * 4);
    const faces = PORTRAITS.slice(row * 4, row * 4 + 4);
    for (let i = faces.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [faces[i], faces[j]] = [faces[j], faces[i]];
    }
    return faces.slice(0, MESSAGES.length);
  }

  const stage = document.querySelector('.stage');
  const opening = document.querySelector('.opening');
  const nextScene = document.querySelector('.next-scene');
  const stack = document.querySelector('.notifications');
  const list = document.querySelector('.notification-list');
  const video = document.querySelector('.reel');
  const videoReveal = document.querySelector('.video-reveal');
  const live = document.querySelector('.announcements');
  const motionButton = document.querySelector('.motion-toggle');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const moment = GS.createMomentScene(nextScene, reducedMotion);
  const music = GS.createMusicPlayer();
  const story = GS.createStory(reducedMotion, function () {});
  const dome = GS.createDome(reducedMotion, function () {
    /* Project pages are out of scope for the clone; tiles stay presentational. */
  });
  const finale = GS.createFinal(reducedMotion);
  GS.setupButtonPixels(reducedMotion);
  GS.setupArrowReveals(reducedMotion);

  let cards = [];
  let phase = 'loading';
  let expanded = false;
  let pinnedOpen = false;
  let soundEnabled = true;

  // file:// pages cannot fetch() audio, so the ping uses a plain media element.
  const pingAudio = new Audio('./assets/audio/new-notification-051.mp3');
  pingAudio.preload = 'auto';
  pingAudio.volume = 0.7;
  function unlockAudio() {
    try {
      pingAudio.load();
    } catch (e) {
      /* Silent visual playback remains available when audio is blocked. */
    }
  }
  function ping() {
    if (!soundEnabled || document.hidden) return;
    try {
      pingAudio.currentTime = 0;
      const played = pingAudio.play();
      if (played && played.catch) played.catch(() => {});
    } catch (e) {
      /* Ignore blocked playback; the next gesture retries. */
    }
  }

  let paused = reducedMotion.matches;
  let generation = 0;
  let animations = [];
  let lastWheelAt = 0;
  let wheelDistance = 0;
  let storyWheelDistance = 0,
    storyWheelAt = 0,
    storyWheelArmed = false;
  const storyRoot = document.querySelector('.story');
  let backWheelAt = 0,
    backWheelDistance = 0;
  let storyTouchAtEnd = false;
  let wheelArmed = false;
  let touchStartY = null;
  let tickAt = 0;
  let elapsed = 0;
  let deliveryFrame;

  const setPhase = (value) => {
    phase = value;
    stage.dataset.phase = value;
  };

  function geometry() {
    const style = getComputedStyle(stack);
    return { height: stack.offsetHeight, gap: parseFloat(style.getPropertyValue('--card-gap')) };
  }

  function layout() {
    const { height, gap } = geometry();
    stack.style.setProperty('--fan-reach', `${((cards.length - 1) * (height + gap)) / 2}px`);
    cards.forEach((card, index) => {
      const depth = cards.length - 1 - index;
      const y = expanded ? (depth - (cards.length - 1) / 2) * (height + gap) : depth * 13.5;
      const scale = expanded ? 1 : 1 - Math.min(depth, 3) * 0.055;
      card.dataset.depth = depth;
      card.style.zIndex = String(10 - depth);
      card.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
      // Keep ancestors fully opaque: opacity would isolate the glass backdrop.
    });
  }

  function setExpanded(value) {
    if (phase !== 'ready') return;
    expanded = value;
    stack.dataset.expanded = String(value);
    stack.setAttribute('aria-expanded', String(value));
    stack.setAttribute('aria-label', 'Continue to next section. Hover or focus to expand notifications.');
    layout();
  }

  function deliver() {
    const message = MESSAGES[cards.length];
    const card = document.createElement('li');
    card.className = 'notification';
    const glass = document.createElement('div');
    glass.className = 'notification-glass';
    const content = document.createElement('div');
    content.className = 'notification-content';
    const portrait = document.createElement('div');
    portrait.className = 'portrait';
    const face = scenePortraits[cards.length];
    portrait.append(face.image);
    portrait.setAttribute('aria-hidden', 'true');
    const copy = document.createElement('div');
    copy.className = 'notification-copy';
    const meta = document.createElement('div');
    meta.className = 'notification-meta';
    const sender = document.createElement('span');
    sender.className = 'sender';
    sender.textContent = message.sender;
    const timestamp = document.createElement('span');
    timestamp.className = 'timestamp';
    timestamp.textContent = 'now';
    const body = document.createElement('p');
    body.className = 'message';
    body.textContent = message.text;
    meta.append(sender, timestamp);
    copy.append(meta, body);
    content.append(portrait, copy);
    glass.append(content);
    card.append(glass);
    list.append(card);
    cards.push(card);
    layout();
    if (!reducedMotion.matches) {
      const arrival = card.animate(
        [
          // Fast launch, then a damped bounce with zero velocity at each turn.
          { transform: 'translate3d(0,0,0) scale(.015)', offset: 0, easing: 'cubic-bezier(.16,1,.3,1)' },
          { transform: 'translate3d(0,0,0) scale(1.10)', offset: 0.3, easing: 'cubic-bezier(.45,0,.55,1)' },
          { transform: 'translate3d(0,0,0) scale(.97)', offset: 0.61, easing: 'cubic-bezier(.45,0,.55,1)' },
          { transform: 'translate3d(0,0,0) scale(1.012)', offset: 0.83, easing: 'cubic-bezier(.45,0,.55,1)' },
          { transform: 'translate3d(0,0,0) scale(1)', offset: 1 },
        ],
        { duration: TIMING.arrival }
      );
      animations.push(arrival);
    }
    live.textContent = `${message.sender}: ${message.text}`;
    ping();
  }

  function deliveryTick(now) {
    if (!document.hidden) elapsed += Math.min(now - tickAt, 100);
    tickAt = now;
    if (phase !== 'arriving') return;
    if (cards.length < MESSAGES.length && elapsed >= TIMING.firstMessage + cards.length * TIMING.betweenMessages) deliver();
    const readyAt = TIMING.firstMessage + (MESSAGES.length - 1) * TIMING.betweenMessages + TIMING.settle;
    if (cards.length === MESSAGES.length && elapsed >= readyAt) {
      setPhase('ready');
      document.querySelector('.opening-continue').disabled = false;
      stack.dataset.ready = 'true';
      stack.setAttribute('aria-disabled', 'false');
      stack.setAttribute('aria-label', 'Continue to next section. Hover or focus to expand notifications.');
      // Do not consume momentum from a scroll that began before the last arrival.
      lastWheelAt = performance.now();
      wheelDistance = 0;
      wheelArmed = false;
      if (document.activeElement === stack) setExpanded(true);
      return;
    }
    deliveryFrame = requestAnimationFrame(deliveryTick);
  }

  async function exitIntro() {
    if (phase !== 'ready') return;
    const run = generation;
    setPhase('exiting');
    stack.setAttribute('aria-disabled', 'true');
    stack.tabIndex = -1;
    const distance = innerHeight + 250;
    const drops = cards.slice().reverse().map((card, index) => {
      const start = getComputedStyle(card).transform;
      const rotation = [-13, 9, -7, 15][index];
      card.style.transition = 'none';
      const animation = card.animate(
        reducedMotion.matches
          ? [{ opacity: 1 }, { opacity: 0 }]
          : [
              { transform: start, offset: 0 },
              { transform: `${start} translate3d(${rotation * 0.2}px,-22px,0) rotate(${rotation * -0.12}deg)`, offset: 0.17 },
              { transform: `${start} translate3d(${rotation * 7}px,${distance}px,0) rotate(${rotation}deg)`, offset: 1 },
            ],
        {
          duration: reducedMotion.matches ? 180 : TIMING.dropDuration,
          delay: reducedMotion.matches ? 0 : index * TIMING.dropStagger,
          easing: 'cubic-bezier(.55,0,.9,.45)',
          fill: 'forwards',
        }
      );
      animations.push(animation);
      return animation.finished.catch(() => {});
    });
    const screenDrop = opening.animate(
      reducedMotion.matches
        ? [{ opacity: 1 }, { opacity: 0 }]
        : [{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(0,105%,0)' }],
      {
        duration: reducedMotion.matches ? 180 : 1100,
        delay: reducedMotion.matches ? 0 : 850,
        easing: 'cubic-bezier(.76,0,.24,1)',
        fill: 'forwards',
      }
    );
    animations.push(screenDrop);
    await Promise.all([...drops, screenDrop.finished.catch(() => {})]);
    if (generation !== run) return;
    setPhase('next');
    opening.style.visibility = 'hidden';
    opening.inert = true;
    opening.setAttribute('aria-hidden', 'true');
    nextScene.inert = false;
    nextScene.setAttribute('aria-hidden', 'false');
    video.pause();
    nextScene.focus({ preventScroll: true });
    moment.start();
    stage.dispatchEvent(new CustomEvent('intro:complete', { bubbles: true }));
  }

  function replay(fromEntry) {
    generation++;
    document.querySelector('.opening-continue').disabled = true;
    moment.reset();
    story.reset();
    dome.reset();
    finale.reset();
    scenePortraits = choosePortraits();
    cancelAnimationFrame(deliveryFrame);
    animations.forEach((animation) => animation.cancel());
    animations = [];
    cards = [];
    list.replaceChildren();
    live.textContent = '';
    expanded = false;
    pinnedOpen = false;
    stack.dataset.ready = 'false';
    stack.dataset.expanded = 'false';
    stack.setAttribute('aria-expanded', 'false');
    stack.setAttribute('aria-disabled', 'true');
    stack.setAttribute('aria-label', 'Notifications arriving');
    stack.tabIndex = 0;
    opening.inert = false;
    opening.style.visibility = '';
    videoReveal.style.opacity = '1';
    videoReveal.style.background = fromEntry
      ? 'url("./assets/loader/opening.webp") var(--opening-position) center / cover'
      : '#000';
    opening.removeAttribute('aria-hidden');
    nextScene.inert = true;
    nextScene.setAttribute('aria-hidden', 'true');
    if (nextScene.contains(document.activeElement)) document.querySelector('.logo').focus({ preventScroll: true });
    setPhase('arriving');
    video.currentTime = 0;
    const run = generation;
    let revealed = false;
    const reveal = () => {
      if (run !== generation || revealed) return;
      revealed = true;
      const fade = videoReveal.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: reducedMotion.matches ? 180 : TIMING.videoFade,
        easing: 'cubic-bezier(.4,0,.2,1)',
        fill: 'forwards',
      });
      animations.push(fade);
      fade.finished
        .then(() => {
          if (run === generation) videoReveal.style.background = '#000';
        })
        .catch(() => {});
    };
    if (paused) reveal();
    else if ('requestVideoFrameCallback' in video) video.requestVideoFrameCallback(reveal);
    else if (video.readyState >= 2) reveal();
    else video.addEventListener('loadeddata', reveal, { once: true });
    // Retain a useful poster if the video stalls, is unsupported, or fails to load.
    setTimeout(reveal, 3000);
    if (!paused && !document.hidden) video.play().catch(() => {});
    elapsed = 0;
    tickAt = performance.now();
    portraitsReady.then(() => {
      if (run !== generation || phase !== 'arriving') return;
      tickAt = performance.now();
      deliveryFrame = requestAnimationFrame(deliveryTick);
    });
  }

  stack.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') setExpanded(true);
  });
  stack.addEventListener('pointerleave', () => {
    if (!pinnedOpen && document.activeElement !== stack) setExpanded(false);
  });
  stack.addEventListener('focus', () => {
    if (stack.matches(':focus-visible')) setExpanded(true);
  });
  stack.addEventListener('blur', () => {
    pinnedOpen = false;
    setExpanded(false);
  });
  let stackTouch = false;
  stack.addEventListener('pointerdown', (event) => {
    stackTouch = event.pointerType === 'touch';
  });
  stack.addEventListener('click', (event) => {
    if (phase !== 'ready' || !event.target.closest('.notification')) return;
    const touch = stackTouch || event.pointerType === 'touch' || matchMedia('(hover: none), (max-width: 520px)').matches;
    if (touch && !pinnedOpen) {
      pinnedOpen = true;
      setExpanded(true);
      stack.setAttribute('aria-label', 'Messages expanded. Tap a message to continue to the next section.');
      return;
    }
    exitIntro();
  });
  stack.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      exitIntro();
    }
    if (event.key === 'Escape') {
      pinnedOpen = false;
      setExpanded(false);
    }
  });

  // Deliberate scroll, touch swipe, and keyboard navigation share one exit path.
  window.addEventListener(
    'wheel',
    (event) => {
      if (event.ctrlKey || document.querySelector('.video-dialog').open) return;
      if (phase === 'projects') return;
      if (phase === 'final') {
        if (event.deltaY < -25 && Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          event.preventDefault();
          returnToTestimonials();
        }
        return;
      }
      if (phase === 'story') {
        const now = performance.now();
        if (event.deltaY > 0 && Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          if (!story.atEnd()) {
            storyWheelAt = now;
            storyWheelDistance = 0;
            storyWheelArmed = false;
            return;
          }
          event.preventDefault();
          if (now - storyWheelAt > 180) {
            storyWheelArmed = true;
            storyWheelDistance = 0;
          }
          storyWheelAt = now;
          if (storyWheelArmed)
            storyWheelDistance += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
          if (storyWheelDistance > 45) continueFinal();
          return;
        }
        if (storyRoot.scrollTop > 1 || event.deltaY >= 0 || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) {
          backWheelDistance = 0;
          backWheelAt = now;
          return;
        }
        event.preventDefault();
        if (now - backWheelAt > 180) backWheelDistance = 0;
        backWheelAt = now;
        backWheelDistance += -event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
        if (backWheelDistance > 45) returnToPortfolioFromStory();
        return;
      }
      if (phase === 'next' && Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        const now = performance.now();
        if (!moment.canContinue()) {
          storyWheelAt = now;
          storyWheelDistance = 0;
          storyWheelArmed = false;
          return;
        }
        if (now - storyWheelAt > 180) {
          storyWheelDistance = 0;
          storyWheelArmed = true;
        }
        storyWheelAt = now;
        storyWheelDistance = Math.max(
          0,
          storyWheelDistance + event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1)
        );
        if (storyWheelArmed && storyWheelDistance > 45) continuePortfolio();
        return;
      }
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      if (phase !== 'ready') {
        lastWheelAt = performance.now();
        return;
      }
      const now = performance.now();
      if (now - lastWheelAt > 180) {
        wheelDistance = 0;
        wheelArmed = true;
      }
      lastWheelAt = now;
      if (!wheelArmed) return;
      wheelDistance = Math.max(0, wheelDistance + event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1));
      if (wheelDistance > 45) exitIntro();
    },
    { passive: false }
  );
  window.addEventListener(
    'touchstart',
    (event) => {
      if (event.target.closest('.testimonials,.team-strip')) {
        touchStartY = null;
        return;
      }
      storyTouchAtEnd = phase === 'story' && story.atEnd();
      touchStartY =
        phase === 'ready' || phase === 'final' || (phase === 'story' && (storyRoot.scrollTop <= 1 || storyTouchAtEnd))
          ? event.touches[0].clientY
          : null;
    },
    { passive: true }
  );
  window.addEventListener(
    'touchend',
    (event) => {
      if (touchStartY !== null) {
        const dy = touchStartY - event.changedTouches[0].clientY;
        if (phase === 'final' && dy < -45) returnToTestimonials();
        else if (phase === 'story' && storyTouchAtEnd && dy > 45) continueFinal();
        else if (phase === 'story' && dy < -45 && storyRoot.scrollTop <= 1) returnToPortfolioFromStory();
        else if (phase === 'ready' && dy > 45) exitIntro();
      }
      touchStartY = null;
    },
    { passive: true }
  );
  window.addEventListener('keydown', (event) => {
    if (document.querySelector('.video-dialog').open || phase === 'projects') return;
    if (phase === 'final' && ['ArrowUp', 'PageUp'].includes(event.key)) {
      event.preventDefault();
      returnToTestimonials();
      return;
    }
    if (phase === 'story') {
      if (
        story.atEnd() &&
        ['ArrowDown', 'PageDown', ' '].includes(event.key) &&
        !event.repeat &&
        !event.target.closest('button,a,input,textarea')
      ) {
        event.preventDefault();
        continueFinal();
        return;
      }
      if (
        storyRoot.scrollTop <= 1 &&
        ['ArrowUp', 'PageUp'].includes(event.key) &&
        !event.target.closest('button,a,input,textarea')
      ) {
        event.preventDefault();
        returnToPortfolioFromStory();
      }
      return;
    }
    if (phase === 'next' && ['PageDown', 'End', ' '].includes(event.key) && !event.target.closest('button,a')) {
      event.preventDefault();
      continuePortfolio();
      return;
    }
    const controlSpace = event.key === ' ' && event.target.closest('button, a, [role="button"]');
    if (!event.defaultPrevented && !controlSpace && ['ArrowDown', 'PageDown', 'End', ' '].includes(event.key)) {
      event.preventDefault();
      exitIntro();
    }
    if (!['loading', 'entry', 'starting'].includes(stage.dataset.phase)) unlockAudio();
  });
  window.addEventListener('pointerdown', (event) => {
    if (!['loading', 'entry', 'starting'].includes(stage.dataset.phase) && !event.target.closest('.sound-button, .sound-setting'))
      unlockAudio();
  });

  function syncMotion() {
    const motionPaused = paused;
    stage.dataset.motionPaused = String(motionPaused);
    stage.dispatchEvent(new Event('motionchange'));
    motionButton.setAttribute('aria-label', paused ? 'Resume motion' : 'Pause motion');
    motionButton.title = paused ? 'Resume motion' : 'Pause motion';
    motionButton.setAttribute('aria-pressed', String(paused));
    moment.setPaused(motionPaused);
    story.setPaused(motionPaused);
    dome.setPaused(motionPaused);
    finale.setPaused(motionPaused);
    if (
      motionPaused ||
      document.hidden ||
      ['loading', 'entry', 'starting', 'next', 'story', 'story-transition', 'projects', 'projects-transition', 'final', 'final-transition'].includes(
        stage.dataset.phase
      )
    )
      video.pause();
    else video.play().catch(() => {});
  }
  motionButton.addEventListener('click', () => {
    paused = !paused;
    syncMotion();
  });
  reducedMotion.addEventListener('change', () => {
    paused = reducedMotion.matches;
    syncMotion();
  });
  document.addEventListener('visibilitychange', () => {
    tickAt = performance.now();
    syncMotion();
  });
  window.addEventListener('resize', () => {
    if (phase !== 'exiting' && phase !== 'next') layout();
  });
  document.querySelectorAll('.logo').forEach((button) =>
    button.addEventListener('click', (event) => {
      event.preventDefault();
      replay();
    })
  );
  syncMotion();
  GS.setupSpotlight(stage);

  /* ------------------------------------------------------------------ */
  /* Scene transitions                                                   */
  /* ------------------------------------------------------------------ */

  async function continuePortfolio() {
    if (phase !== 'next' || !moment.canContinue()) return;
    const run = generation;
    setPhase('tornado-exit');
    nextScene.classList.add('moment-leaving');
    await moment.leave();
    if (run !== generation) return;
    nextScene.inert = true;
    nextScene.setAttribute('aria-hidden', 'true');
    setPhase('projects');
    dome.start();
  }
  document.querySelector('.moment-continue').addEventListener('click', continuePortfolio);

  function returnToMoment() {
    if (phase !== 'story' && phase !== 'projects') return;
    story.reset();
    dome.stop();
    moment.resume();
    nextScene.inert = false;
    nextScene.setAttribute('aria-hidden', 'false');
    setPhase('next');
    storyWheelAt = performance.now();
    storyWheelDistance = 0;
    storyWheelArmed = false;
    backWheelDistance = 0;
    nextScene.focus({ preventScroll: true });
  }

  async function continueFinal(force) {
    if (phase !== 'story' || (!force && !story.atEnd())) return;
    const run = generation;
    setPhase('projects-transition');
    await story.leave();
    if (run !== generation) return;
    setPhase('final');
    finale.start();
  }
  document.querySelector('.projects-back').addEventListener('click', () => {
    if (phase === 'projects') returnToMoment();
  });
  document.querySelector('.projects-next').addEventListener('click', async () => {
    if (phase !== 'projects') return;
    const run = generation;
    setPhase('portfolio-exit');
    await dome.leave();
    if (run !== generation) return;
    setPhase('story');
    story.start();
  });
  function returnToPortfolioFromStory() {
    if (phase !== 'story') return;
    story.reset();
    setPhase('projects');
    dome.start();
  }
  function returnToTestimonials() {
    if (phase !== 'final') return;
    finale.reset();
    setPhase('story');
    story.resumeTestimonials();
    storyWheelAt = performance.now();
    storyWheelDistance = 0;
    storyWheelArmed = false;
  }
  document.querySelector('.opening-continue').addEventListener('click', exitIntro);
  document.querySelector('.story-continue').addEventListener('click', () => continueFinal(true));

  /* ------------------------------------------------------------------ */
  /* Entry atmosphere                                                    */
  /* ------------------------------------------------------------------ */

  GS.setupSpotlight = GS.setupSpotlight || function () {};

  const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  // file:// pages taint canvases that draw file:// images, so the dither
  // pipeline switches to an inline copy of the same asset when needed.
  async function resolveDitherSource(image) {
    const candidate = new Image();
    candidate.decoding = 'async';
    candidate.src = './assets/loader/opening.webp';
    try {
      await candidate.decode();
    } catch (e) {
      /* Fall through to the DOM image or the inline copy. */
    }
    if (!candidate.naturalWidth) return image;
    const test = document.createElement('canvas');
    test.width = test.height = 1;
    const ctx = test.getContext('2d', { willReadFrequently: true });
    try {
      ctx.drawImage(candidate, 0, 0, 1, 1);
      ctx.getImageData(0, 0, 1, 1);
      return candidate;
    } catch (e) {
      /* Tainted surface: load the pre-encoded data URL copy. */
    }
    await new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = './js/dither-source.js';
      script.onload = resolve;
      script.onerror = resolve;
      document.head.append(script);
    });
    if (!window.GARCY_OPENING_DATA) return null;
    const fallback = new Image();
    fallback.src = window.GARCY_OPENING_DATA;
    try {
      await fallback.decode();
    } catch (e) {
      /* Ignore; drawDither checks naturalWidth. */
    }
    return fallback.naturalWidth ? fallback : null;
  }

  function drawDither(source, step, target, stageEl, context) {
    const isSpotlight = target.classList.contains('entry-spotlight');
    const ctx = isSpotlight ? target.getContext('2d', { willReadFrequently: true }) : context;
    if (!ctx || !source || !source.naturalWidth) return;
    const pixel = isSpotlight ? 3 : [4, 3, 2][step];
    const width = Math.min(stageEl.clientWidth, 1600);
    target.width = Math.max(1, Math.ceil(width / pixel));
    target.height = Math.max(1, Math.ceil((width * stageEl.clientHeight) / stageEl.clientWidth / pixel));
    const cover = Math.max(target.width / source.naturalWidth, target.height / source.naturalHeight);
    const w = source.naturalWidth * cover,
      h = source.naturalHeight * cover;
    const focalPoint = parseFloat(getComputedStyle(stageEl).getPropertyValue('--opening-position')) / 100;
    ctx.drawImage(source, ((target.width - w) * focalPoint), (target.height - h) / 2, w, h);
    const frame = GS.safeGetImageData(ctx, target.width, target.height);
    if (!frame) return;
    const data = frame.data;
    for (let y = 0; y < target.height; y++) {
      for (let x = 0; x < target.width; x++) {
        const i = (y * target.width + x) * 4;
        const threshold = (bayer[(y % 4) * 4 + (x % 4)] + 0.5) / 16 - 0.5;
        const levels = isSpotlight ? 5 : [6, 12, 24][step];
        for (let channel = 0; channel < 3; channel++) {
          const value = isSpotlight ? data[i + channel] * 1.14 : data[i + channel];
          data[i + channel] = Math.max(0, Math.min(255, Math.round((value / 255) * levels + threshold) / levels * 255));
        }
      }
    }
    ctx.putImageData(frame, 0, 0);
  }

  // A slowly changing mosaic, with randomized refinement/coarsening over the still image.
  function animateEntryBackground(source, canvas, stageEl, reduced) {
    if (!source || !source.naturalWidth) return function () {};
    const context = canvas.getContext('2d', { willReadFrequently: true });
    let frame,
      stopped = false,
      previous = 0,
      changed = 0,
      from = 0,
      target = 0.45,
      amount = 0,
      duration = 2600;
    canvas.classList.add('ambient-dither');
    function tick(now) {
      if (stopped) return;
      if (!document.hidden && !reduced.matches && source.complete && source.naturalWidth > 0 && now - previous > 65) {
        previous = now;
        if (!changed) changed = now;
        const p = Math.min(1, (now - changed) / duration),
          e = p * p * (3 - 2 * p);
        amount = from + (target - from) * e;
        if (p === 1) {
          from = amount;
          target = target > 0.3 ? 0.12 + Math.random() * 0.08 : 0.36 + Math.random() * 0.14;
          changed = now;
          duration = 1800 + Math.random() * 3400;
        }
        if (amount < 0.035) {
          canvas.style.opacity = '0';
        } else {
          const block = Math.max(2, Math.round(2 + amount * 10));
          canvas.width = Math.ceil(Math.min(stageEl.clientWidth, 1440) / block);
          canvas.height = Math.ceil((canvas.width * stageEl.clientHeight) / stageEl.clientWidth);
          const k = Math.max(canvas.width / source.naturalWidth, canvas.height / source.naturalHeight);
          const focal = parseFloat(getComputedStyle(stageEl).getPropertyValue('--opening-position')) / 100;
          context.drawImage(
            source,
            (canvas.width - source.naturalWidth * k) * focal,
            (canvas.height - source.naturalHeight * k) / 2,
            source.naturalWidth * k,
            source.naturalHeight * k
          );
          const pixels = GS.safeGetImageData(context, canvas.width, canvas.height);
          if (!pixels) {
            frame = requestAnimationFrame(tick);
            return;
          }
          const levels = Math.max(1, Math.round(18 * Math.pow(1 - amount, 2)));
          const mono = levels <= 2 ? 1 : Math.max(0, (amount - 0.65) / 0.35);
          for (let y = 0; y < canvas.height; y++)
            for (let x = 0; x < canvas.width; x++) {
              const i = (y * canvas.width + x) * 4;
              const t = (bayer[(y % 4) * 4 + (x % 4)] + 0.5) / 16 - 0.5;
              const gray = pixels.data[i] * 0.2126 + pixels.data[i + 1] * 0.7152 + pixels.data[i + 2] * 0.0722;
              for (let c = 0; c < 3; c++) {
                const v = pixels.data[i + c] * (1 - mono) + gray * mono;
                pixels.data[i + c] = Math.max(0, Math.min(255, Math.round((v / 255) * levels + t) / levels * 255));
              }
            }
          context.putImageData(pixels, 0, 0);
          canvas.style.opacity = String(Math.min(1, amount * 5));
        }
      }
      frame = requestAnimationFrame(tick);
    }
    function visibility() {
      cancelAnimationFrame(frame);
      if (document.hidden || reduced.matches || stageEl.dataset.motionPaused === 'true') canvas.style.opacity = '0';
      else if (!stopped) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    document.addEventListener('visibilitychange', visibility);
    reduced.addEventListener('change', visibility);
    stageEl.addEventListener('motionchange', visibility);
    visibility();
    return function () {
      stopped = true;
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', visibility);
      reduced.removeEventListener('change', visibility);
      stageEl.removeEventListener('motionchange', visibility);
      canvas.classList.remove('ambient-dither');
    };
  }

  GS.setupSpotlight = function (stageEl) {
    const fine = matchMedia('(hover:hover) and (pointer:fine)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const lights = [...stageEl.querySelectorAll('.spotlight,.entry-spotlight')];
    let left = stageEl.offsetLeft,
      top = stageEl.offsetTop;
    window.addEventListener('resize', () => {
      left = stageEl.offsetLeft;
      top = stageEl.offsetTop;
    });
    let scheduled = false;
    let x = 0,
      y = 0;
    stageEl.addEventListener(
      'pointermove',
      (event) => {
        if (!fine.matches || reduced.matches || event.pointerType !== 'mouse') return;
        x = event.clientX - left;
        y = event.clientY - top;
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
          lights.forEach((light) => {
            light.style.setProperty('--light-x', `${x}px`);
            light.style.setProperty('--light-y', `${y}px`);
          });
          if (stageEl.dataset.light !== 'true') stageEl.dataset.light = 'true';
          scheduled = false;
        });
      },
      { passive: true }
    );
    stageEl.addEventListener('pointerleave', () => {
      stageEl.dataset.light = 'false';
    });
  };

  /* ------------------------------------------------------------------ */
  /* Entry logo (Lottie) + hover mosaic                                  */
  /* ------------------------------------------------------------------ */

  async function animateEntryLogo(container, reduced) {
    const lottie = window.lottie;
    const animationData = window.GARCY_LOGO_MOTION;
    if (!lottie || !animationData) throw new Error('Lottie renderer unavailable');
    container.replaceChildren();
    const animation = lottie.loadAnimation({
      container,
      renderer: 'svg',
      loop: false,
      autoplay: false,
      animationData: structuredClone(animationData),
      rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: false },
    });
    await new Promise((resolve, reject) => {
      animation.addEventListener('DOMLoaded', resolve);
      animation.addEventListener('data_failed', reject);
    });
    animation.goToAndStop(75, true);
    const svg = container.querySelector('svg'),
      art = svg.querySelector('g');
    const bounds = art.getBBox();
    svg.setAttribute('viewBox', `${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}`);
    svg.style.overflow = 'visible';
    container.style.aspectRatio = `${bounds.width} / ${bounds.height}`;
    // Keep the original bottom dot inside the stage while retaining every authored keyframe.
    const position = () => {
      const box = art.getBBox();
      const overflow = Math.max(0, box.y + box.height - bounds.y - bounds.height);
      svg.style.translate = `0 ${(-overflow * container.clientWidth) / bounds.width}px`;
    };
    animation.addEventListener('enterFrame', position);
    if (reduced) {
      position();
      return () => animation.destroy();
    }
    animation.goToAndStop(0, true);
    position();
    await new Promise((resolve) => {
      animation.addEventListener('complete', resolve);
      animation.play();
    });
    const stopHover = await GS.pixelLogoHover(container, svg);
    return function () {
      stopHover();
      animation.destroy();
    };
  }

  /* ------------------------------------------------------------------ */
  /* Boot: bounded loading reveal, then the entry scene                  */
  /* ------------------------------------------------------------------ */

  async function prepareEntry(onEnter) {
    const entry = document.querySelector('.entry');
    const image = document.querySelector('.entry-image');
    const canvas = document.querySelector('.entry-dither');
    const spotlight = document.querySelector('.entry-spotlight');
    const context = canvas.getContext('2d', { willReadFrequently: true });
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    // Resolve the pixel-read-safe dither source before the first draw.
    const source = await resolveDitherSource(image);
    const loadImage = (src, priority) => {
      const asset = new Image();
      asset.fetchPriority = priority || 'auto';
      asset.src = src;
      return asset.decode();
    };
    const assets = [
      image.decode(),
      loadImage('./assets/portraits/notification-grid-16.webp', 'high'),
      loadImage('./assets/logo.svg'),
      loadImage('./assets/loader/logo.svg'),
      document.fonts.load('18px "Restart Soft"'),
      document.fonts.load('500 11px "Restart Soft"'),
      document.fonts.load('10px "ABC Diatype Mono"'),
    ];
    let completed = 0;
    let resourcesReady = false;
    let lastStep = -1;
    let timeout;
    Promise.race([
      Promise.allSettled(
        assets.map((promise) =>
          promise.finally(() => {
            completed++;
          })
        )
      ),
      new Promise((resolve) => {
        timeout = setTimeout(resolve, 4500);
      }),
    ]).then(() => {
      clearTimeout(timeout);
      resourcesReady = true;
    });
    const start = performance.now();
    await new Promise((resolve) => {
      function frame(now) {
        const elapsed = now - start;
        const visual = Math.min(1, elapsed / (reduced.matches ? 100 : 1600));
        const progress = Math.min(visual, resourcesReady ? 1 : (completed / assets.length) * 0.95);
        entry.style.setProperty('--load-progress', `${progress * 100}%`);
        const step = Math.min(2, Math.floor(progress * 3));
        if (!reduced.matches && source && source.complete && source.naturalWidth && step !== lastStep) {
          drawDither(source, step, canvas, stage, context);
          lastStep = step;
          canvas.style.opacity = '1';
        }
        if (resourcesReady && visual === 1) {
          resolve();
          return;
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
    image.style.opacity = '1';
    let disposeLogo;
    try {
      disposeLogo = await animateEntryLogo(document.querySelector('.entry-logo'), reduced.matches);
    } catch (e) {
      document.querySelector('.entry-logo').innerHTML =
        '<img src="./assets/loader/logo.svg" alt="garcy.studio" style="opacity:1">';
    }
    entry.classList.add('entry-ready');
    canvas.style.opacity = '0';
    // Bake the image once; pointer movement only changes the soft CSS mask.
    const renderSpotlight = () => {
      if (!entry.inert && !reduced.matches && matchMedia('(hover:hover) and (pointer:fine)').matches)
        drawDither(source, 2, spotlight, stage, null);
    };
    const observer = new ResizeObserver(renderSpotlight);
    observer.observe(stage);
    image.addEventListener('load', renderSpotlight);
    renderSpotlight();
    setPhase('entry');
    document.querySelector('.entry-status').hidden = true;
    document.querySelector('.entry-actions').hidden = false;
    let entered = false;
    const stopBackground = animateEntryBackground(source, canvas, stage, reduced);
    const enter = async (sound) => {
      if (entered) return;
      entered = true;
      stopBackground();
      observer.disconnect();
      image.removeEventListener('load', renderSpotlight);
      setPhase('starting');
      // onEnter resumes audio directly inside this trusted click callback.
      await onEnter(sound);
      entry.classList.add('leaving');
      entry.inert = true;
      document.querySelector('.site-header').inert = false;
      document.querySelector('.opening').focus({ preventScroll: true });
      setTimeout(() => {
        entry.hidden = true;
        if (disposeLogo) disposeLogo();
        canvas.width = canvas.height = spotlight.width = spotlight.height = 1;
      }, 750);
    };
    document.querySelector('.enter-sound').addEventListener('click', () => enter(true));
    document.querySelector('.enter-silent').addEventListener('click', () => enter(false));
  }

  prepareEntry(async (sound) => {
    soundEnabled = sound;
    if (sound) music.play();
    else music.pause();
    moment.prepare();
    replay(true);
  });
})();
