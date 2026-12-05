/* garcy.studio clone — story runway scene.
   Ported from the original story.js; GSAP ScrollTrigger drives the scroll
   progress when available, with a native scroll listener as fallback. */
(function () {
  'use strict';
  const GS = window.GS;
  const clamp = GS.clamp;
  const ease = GS.ease;
  const LOGOS = ['o2', 'ooredoo', 'skoda', 'creative-dock', 'mccann', 'cnc', 'cbre', 'cpi', 'magu', 'anect', 'nachonacho', 'lmc', 'linet', 'seba', 'sefira'];

  const testimonialVideo = (id) => `./assets/testimonials/${id}-loop.mp4`;

  GS.createStory = function (reducedMotion, onSection) {
    onSection = onSection || function () {};
    const root = document.querySelector('.story'),
      viewport = root.querySelector('.story-viewport');
    const copy = root.querySelector('.story-copy'),
      title = root.querySelector('.story-title'),
      wall = root.querySelector('.logo-wall');
    const slider = root.querySelector('.testimonials'),
      track = root.querySelector('.testimonial-track');
    const videos = [...root.querySelectorAll('video')];
    const cardElements = [...track.children],
      cardPixels = cardElements.slice(0, 4).map(GS.pixelCard);
    let preparedCards = false;
    [copy, title, ...root.querySelectorAll('.testimonial-copy')].forEach(GS.wrapWords);
    const grain = document.createElement('canvas');
    grain.width = grain.height = 128;
    const grainContext = grain.getContext('2d');
    if (grainContext) {
      const noise = grainContext.createImageData(128, 128);
      for (let i = 0; i < noise.data.length; i += 4) {
        const value = Math.floor(Math.random() * 256);
        noise.data[i] = noise.data[i + 1] = noise.data[i + 2] = value;
        noise.data[i + 3] = 255;
      }
      grainContext.putImageData(noise, 0, 0);
      viewport.style.setProperty('--grain', `url("${grain.toDataURL()}")`);
    }
    const words = [...copy.querySelectorAll('[data-pixel-word]')];
    let active = false,
      paused = reducedMotion.matches,
      unreveals = [],
      headlineShown = false,
      cardsShown = false,
      copyScale = 1,
      resizeTimer;
    let progress = 0,
      lastLogoSlot = null,
      cycleTimer,
      scrollFrame;
    let departure;
    const logoTransitions = new Set();
    const slots = LOGOS.slice(0, 11).map((name) => {
      const slot = document.createElement('div');
      slot.className = 'logo-slot';
      const img = new Image();
      img.dataset.deferSrc = `./assets/logos/${name}.svg`;
      img.alt = name;
      slot.dataset.logo = name;
      slot.append(img);
      wall.append(slot);
      return slot;
    });
    let titleTimers = [],
      cancelTitle = function () {},
      titleHovered = false;
    function clearTitle() {
      titleTimers.forEach(clearTimeout);
      titleTimers = [];
      cancelTitle();
    }
    function revealTitle() {
      clearTitle();
      title.classList.remove('space-ready', 'dont-ready');
      if (reducedMotion.matches || paused) {
        title.classList.add('space-ready', 'dont-ready');
        return;
      }
      cancelTitle = GS.pixelReveal(title, { duration: 1900, exclude: '.story-insert' });
      titleTimers.push(
        setTimeout(() => {
          if (active && !titleHovered) title.classList.add('space-ready');
        }, 3400)
      );
      titleTimers.push(
        setTimeout(() => {
          if (active && !titleHovered) title.classList.add('dont-ready');
        }, 3650)
      );
    }
    title.addEventListener('pointerenter', (event) => {
      if (!active || !headlineShown || event.pointerType !== 'mouse') return;
      titleHovered = true;
      clearTitle();
      title.classList.remove('space-ready', 'dont-ready');
    });
    title.addEventListener('pointerleave', (event) => {
      if (!titleHovered || event.pointerType !== 'mouse') return;
      titleHovered = false;
      revealTitle();
    });
    function fit() {
      copy.style.transform = '';
      copy.style.fontSize = '';
      const available = viewport.clientHeight - 155;
      if (copy.scrollHeight > available)
        copy.style.fontSize = `${Math.max(15, (parseFloat(getComputedStyle(copy).fontSize) * available) / copy.scrollHeight)}px`;
      copyScale = innerWidth < 700 ? 0.45 : Math.min(0.59, 400 / copy.offsetWidth);
      render();
    }
    function media() {
      videos.forEach((v) => {
        const bounds = v.parentElement.getBoundingClientRect();
        const visible = bounds.right > 0 && bounds.left < innerWidth;
        if (active && progress > 2.8 && visible && !paused && !document.hidden && !dialog.open) {
          if (v.paused) v.play().catch(() => {});
        } else if (!v.paused) v.pause();
      });
    }
    function render() {
      if (!active) return;
      progress = root.scrollTop / viewport.clientHeight;
      const highlight = clamp(progress / 1.2);
      words.forEach((word, i) => (word.style.color = i < Math.max(6, highlight * words.length) ? '#eee' : '#9d9d9d'));
      const shrink = ease((progress - 1.25) / 0.6),
        testimonials = ease((progress - 2.3) / 0.4);
      copy.style.transform = `translateY(${innerWidth < 700 ? -testimonials * 190 : 0}px) scale(${1 - (1 - copyScale) * shrink})`;
      copy.style.opacity = String((1 - 0.22 * shrink) * (innerWidth < 700 ? 1 - shrink : 1));
      title.style.setProperty('--title-shift', `${-testimonials * viewport.clientHeight * (innerWidth < 700 ? 0.36 : 0.118)}px`);
      title.style.opacity = String(clamp((progress - 1.75) / 0.2));
      const logoEntrance = ease((progress - 2.0) / 0.3);
      wall.style.transform = `translateY(${(1 - logoEntrance) * 110 - testimonials * viewport.clientHeight * (innerWidth < 700 ? 0.43 : 0.3)}px)`;
      wall.style.opacity = String(logoEntrance);
      slider.style.transform = 'none';
      cardElements.forEach((card, i) => {
        const p = i < 4 ? clamp((progress - 2.8 - i * 0.045) / 0.4) : 1;
        card.style.transform = `translateX(${(1 - ease(p)) * innerWidth * 1.05}px)`;
        card.style.opacity = String(Math.min(1, p * 5));
        cardPixels[i] && cardPixels[i].set(reducedMotion.matches ? 1 : Math.pow(p, 1.8));
      });
      slider.style.opacity = String(clamp((progress - 2.78) / 0.12));
      root.querySelector('.story-continue').classList.toggle('available', progress >= 2.8);
      slider.inert = progress < 2.8;
      wall.inert = logoEntrance < 0.2;
      title.style.visibility = progress > 1.7 ? 'visible' : 'hidden';
      if (progress > 1.75 && !headlineShown) {
        headlineShown = true;
        revealTitle();
      }
      if (progress > 2.0 && !preparedCards) {
        preparedCards = true;
        Promise.all(cardPixels.map((p) => p.prepare())).then(render);
      }
      onSection(progress < 1.75 ? 'approach' : progress < 2.8 ? 'clients' : 'testimonials');
      media();
    }
    function scheduleRender() {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(render);
    }
    // Primary driver: native scroll. When GSAP is present ScrollTrigger also
    // drives the same coalesced render pass (both collapse into one frame).
    root.addEventListener('scroll', scheduleRender, { passive: true });
    let scrollTrigger = null;
    function attachScrollTrigger() {
      if (scrollTrigger || !window.gsap || !window.ScrollTrigger || !active) return;
      gsap.registerPlugin(ScrollTrigger);
      scrollTrigger = ScrollTrigger.create({
        scroller: root,
        trigger: root.querySelector('.story-runway'),
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: scheduleRender,
        onRefresh: scheduleRender,
      });
      ScrollTrigger.refresh();
    }
    function scheduleCycle() {
      clearTimeout(cycleTimer);
      cycleTimer = setTimeout(
        () => {
          if (!active) return;
          cycle();
          scheduleCycle();
        },
        innerWidth < 700 ? 600 + Math.random() * 400 : 950 + Math.random() * 1100
      );
    }
    function cycle() {
      if (!active || paused || document.hidden || progress < 2.1 || dialog.open) return;
      const visible = slots.filter((slot) => getComputedStyle(slot).display !== 'none');
      const candidates = visible.filter((slot) => slot !== lastLogoSlot);
      const slot = candidates[Math.floor(Math.random() * candidates.length)];
      lastLogoSlot = slot;
      const replacements = LOGOS.filter((name) => !slots.some((s) => s.dataset.logo === name));
      const name = replacements[Math.floor(Math.random() * replacements.length)];
      const img = new Image();
      img.src = `./assets/logos/${name}.svg`;
      img.alt = name;
      img
        .decode()
        .then(() => {
          if (!active) return;
          const previous = slot.firstElementChild;
          slot.dataset.logo = name;
          slot.append(img);
          const finish = GS.pixelLogoSwap(
            slot,
            previous,
            img,
            () => !active || paused || reducedMotion.matches || document.hidden,
            () => logoTransitions.delete(finish)
          );
          logoTransitions.add(finish);
        })
        .catch(() => {});
    }
    let dragging = false,
      startX = 0,
      startScroll = 0,
      lastX = 0,
      velocity = 0,
      dragDistance = 0,
      inertia;
    const maxScroll = () => slider.scrollWidth - slider.clientWidth;
    slider.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'touch') {
        dragDistance = 0;
        return;
      }
      if (event.button !== 0) return;
      dragging = true;
      startX = lastX = event.clientX;
      startScroll = slider.scrollLeft;
      dragDistance = 0;
      velocity = 0;
      cancelAnimationFrame(inertia);
    });
    slider.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      dragDistance = Math.max(dragDistance, Math.abs(event.clientX - startX));
      if (dragDistance > 6) {
        slider.setPointerCapture(event.pointerId);
        slider.classList.add('dragging');
        slider.scrollLeft = startScroll - (event.clientX - startX);
        velocity = lastX - event.clientX;
      }
      lastX = event.clientX;
    });
    function release() {
      if (!dragging) return;
      dragging = false;
      slider.classList.remove('dragging');
      let previous = performance.now();
      function tick(now) {
        const dt = Math.min(32, now - previous) / 16.67;
        previous = now;
        slider.scrollLeft = clamp(slider.scrollLeft + velocity * dt, 0, maxScroll());
        velocity *= Math.pow(0.92, dt);
        if (Math.abs(velocity) > 0.2 && !paused) inertia = requestAnimationFrame(tick);
      }
      inertia = requestAnimationFrame(tick);
    }
    slider.addEventListener('pointerup', release);
    slider.addEventListener('pointercancel', release);
    slider.addEventListener('lostpointercapture', release);
    slider.addEventListener('click', (e) => {
      if (dragDistance > 6 && e.detail !== 0) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, { capture: true });
    slider.addEventListener(
      'scroll',
      () => {
        const center = slider.getBoundingClientRect().left + slider.clientWidth / 2;
        videos.forEach((v) => {
          const r = v.parentElement.getBoundingClientRect();
          v.style.transform = `translateX(${clamp((center - r.left - r.width / 2) * 0.07, -22, 22)}px) scale(1.15)`;
        });
        media();
      },
      { passive: true }
    );
    slider.addEventListener('keydown', (e) => {
      if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        slider.scrollBy({ left: (e.key === 'ArrowLeft' ? -1 : 1) * 336, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      }
    });
    root.querySelectorAll('.video-play').forEach((button) => GS.setupPixelPlay(button, reducedMotion));
    const dialog = document.querySelector('.video-dialog'),
      frame = dialog.querySelector('.testimonial-player'),
      music = document.querySelector('.music-track'),
      podcast = document.querySelector('.podcast-track');
    let restoreMusic = false,
      restorePodcast = false,
      trigger;
    root.querySelectorAll('[data-testimonial]').forEach((button) =>
      button.addEventListener('click', () => {
        trigger = button;
        restoreMusic = !music.paused;
        restorePodcast = !podcast.paused;
        music.pause();
        podcast.pause();
        frame.title = `${button.dataset.person} — testimonial`;
        frame.src = testimonialVideo(button.dataset.testimonial);
        dialog.showModal();
        frame.play().catch(() => {});
        media();
      })
    );
    dialog.querySelector('.video-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      frame.pause();
      frame.removeAttribute('src');
      frame.load();
      if (restoreMusic) music.play().catch(() => {});
      if (restorePodcast) podcast.play().catch(() => {});
      restoreMusic = restorePodcast = false;
      media();
      if (trigger) trigger.focus({ preventScroll: true });
    });
    function start(at) {
      at = at || 0;
      wall.querySelectorAll('[data-defer-src]').forEach((img) => {
        img.src = img.dataset.deferSrc;
        delete img.dataset.deferSrc;
      });
      active = true;
      root.inert = false;
      root.setAttribute('aria-hidden', 'false');
      root.classList.add('story-active');
      root.scrollTop = at * viewport.clientHeight;
      fit();
      root.focus({ preventScroll: true });
      if (at < 1.75) unreveals.push(GS.pixelReveal(copy, { duration: 800, stagger: 95, reduced: reducedMotion.matches }));
      attachScrollTrigger();
      scheduleCycle();
    }
    function reset() {
      if (departure) {
        departure.cancel();
        departure = null;
      }
      clearTitle();
      titleHovered = false;
      title.classList.remove('space-ready', 'dont-ready');
      active = false;
      root.inert = true;
      root.setAttribute('aria-hidden', 'true');
      root.classList.remove('story-active');
      root.scrollTop = 0;
      headlineShown = cardsShown = false;
      preparedCards = false;
      unreveals.forEach((fn) => fn());
      unreveals = [];
      clearTimeout(cycleTimer);
      logoTransitions.forEach((finish) => finish());
      logoTransitions.clear();
      lastLogoSlot = null;
      cancelAnimationFrame(inertia);
      if (dialog.open) dialog.close();
      media();
    }
    window.addEventListener('resize', () => {
      if (!active) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        unreveals.forEach((fn) => fn());
        clearTitle();
        if (headlineShown) title.classList.add('space-ready', 'dont-ready');
        fit();
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      }, 120);
    });
    document.addEventListener('visibilitychange', media);
    function atEnd() {
      return active && progress >= 3.335 - 3 / viewport.clientHeight;
    }
    async function leave() {
      active = false;
      root.inert = true;
      clearTimeout(cycleTimer);
      clearTitle();
      logoTransitions.forEach((finish) => finish());
      logoTransitions.clear();
      unreveals.forEach((fn) => fn());
      cancelAnimationFrame(inertia);
      media();
      departure = GS.departStory(viewport, [copy, title, wall], cardElements, reducedMotion.matches || paused);
      await departure.done;
      root.classList.remove('story-active');
      root.setAttribute('aria-hidden', 'true');
    }
    function resumeTestimonials() {
      if (departure) {
        departure.cancel();
        departure = null;
      }
      active = true;
      root.inert = false;
      root.setAttribute('aria-hidden', 'false');
      root.classList.add('story-active');
      root.scrollTop = root.scrollHeight - root.clientHeight;
      headlineShown = cardsShown = true;
      title.classList.add('space-ready', 'dont-ready');
      fit();
      render();
      media();
      scheduleCycle();
      root.focus({ preventScroll: true });
    }
    return {
      start,
      reset,
      atEnd,
      leave,
      resumeTestimonials,
      setPaused(value) {
        paused = value;
        if (value) {
          logoTransitions.forEach((finish) => finish());
          logoTransitions.clear();
          unreveals.forEach((fn) => fn());
          clearTitle();
          if (headlineShown) title.classList.add('space-ready', 'dont-ready');
        }
        media();
      },
    };
  };
})();
