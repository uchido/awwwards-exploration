/* garcy.studio clone — shared canvas/DOM effects.
   Ported from the original site's story/card/scene/button effect modules
   to classic scripts so the page runs straight from the filesystem. */
(function () {
  'use strict';
  const GS = (window.GS = window.GS || {});

  const clamp = (GS.clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n)));
  const ease = (GS.ease = (n) => {
    n = clamp(n);
    return n * n * (3 - 2 * n);
  });
  GS.mod = (value, size) => ((value % size) + size) % size;
  GS.wrapPosition = (value, period) => GS.mod(value + period / 2, period) - period / 2;

  // Canvas pixel reads throw once a file:// image has tainted the surface.
  GS.safeGetImageData = (ctx, w, h) => {
    try {
      return ctx.getImageData(0, 0, w, h);
    } catch (e) {
      return null;
    }
  };

  // Wait for GSAP (CDN or local fallback) without ever blocking the experience.
  GS.whenGsap = function (callback) {
    let tries = 0;
    (function poll() {
      if (window.gsap && window.ScrollTrigger) return callback(true);
      if (++tries > 180) return callback(false);
      setTimeout(poll, 50);
    })();
  };

  /* ------------------------------------------------------------------ */
  /* Text: word wrapping + pixel-dissolve reveal                          */
  /* ------------------------------------------------------------------ */

  GS.wrapWords = function (root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((text) => {
        if (!text) return;
        if (/^\s+$/.test(text)) fragment.append(document.createTextNode(text));
        else {
          const span = document.createElement('span');
          span.dataset.pixelWord = '';
          span.textContent = text;
          fragment.append(span);
        }
      });
      node.replaceWith(fragment);
    });
  };

  // Draw the laid-out words so the pixel layer follows wrapping.
  GS.pixelReveal = function (element, opts) {
    opts = opts || {};
    const duration = opts.duration || 1600;
    const stagger = opts.stagger || 0;
    const reduced = !!opts.reduced;
    const exclude = opts.exclude || null;
    element.querySelectorAll(':scope > canvas').forEach((c) => c.remove());
    const words = [...element.querySelectorAll('[data-pixel-word]')].filter(
      (word) => !exclude || !word.closest(exclude)
    );
    if (reduced || !words.length) {
      words.forEach((w) => (w.style.opacity = ''));
      return function () {};
    }
    const rect = element.getBoundingClientRect();
    const scale = 2;
    const source = document.createElement('canvas');
    const canvas = document.createElement('canvas');
    source.width = canvas.width = Math.ceil(rect.width * scale);
    source.height = canvas.height = Math.ceil(rect.height * scale);
    const ctx = source.getContext('2d');
    const out = canvas.getContext('2d');
    if (!ctx || !out || !source.width || !source.height)
      return function () {};
    canvas.className = 'pixel-overlay';
    canvas.setAttribute('aria-hidden', 'true');
    const lines = [];
    words.forEach((word) => {
      const r = word.getBoundingClientRect();
      const s = getComputedStyle(word);
      let row = lines.find((l) => Math.abs(l.y - (r.top - rect.top)) < 4);
      if (!row) {
        row = { y: r.top - rect.top, height: r.height, words: [] };
        lines.push(row);
      }
      row.words.push(word);
      ctx.font = `${s.fontStyle} ${s.fontWeight} ${parseFloat(s.fontSize) * scale}px ${s.fontFamily}`;
      try {
        ctx.letterSpacing = `${parseFloat(s.letterSpacing || 0) * scale || 0}px`;
      } catch (e) {}
      ctx.fillStyle = s.color;
      ctx.textBaseline = 'alphabetic';
      const marker = document.createElement('span');
      marker.style.cssText =
        'display:inline-block;width:0;height:0;padding:0;margin:0;vertical-align:baseline';
      word.append(marker);
      const baseline = marker.getBoundingClientRect().top;
      marker.remove();
      const text =
        s.textTransform === 'uppercase'
          ? word.textContent.toLocaleUpperCase('en')
          : s.textTransform === 'lowercase'
            ? word.textContent.toLocaleLowerCase('en')
            : word.textContent;
      ctx.fillText(text, (r.left - rect.left) * scale, (baseline - rect.top) * scale);
      word.style.opacity = '0';
    });
    lines.sort((a, b) => a.y - b.y);
    element.append(canvas);
    const frame = GS.safeGetImageData(ctx, source.width, source.height);
    if (!frame) {
      // Tainted surface: settle on a soft CSS fade instead of a mosaic.
      canvas.remove();
      words.forEach((w) => {
        w.style.opacity = '';
        w.style.transition = 'opacity 600ms ease';
        requestAnimationFrame(() => (w.style.opacity = '1'));
      });
      return function () {
        words.forEach((w) => {
          w.style.opacity = '';
          w.style.transition = '';
        });
      };
    }
    const data = frame.data;
    let raf;
    let stopped = false;
    const start = performance.now();
    function draw(now) {
      if (stopped) return;
      out.clearRect(0, 0, canvas.width, canvas.height);
      let done = true;
      lines.forEach((line, i) => {
        const p = clamp((now - start - i * stagger) / duration);
        if (p === 1) {
          line.words.forEach((w) => (w.style.opacity = ''));
          return;
        }
        done = false;
        const step = p < 0.3 ? 8 : p < 0.65 ? 4 : 2;
        for (
          let y = Math.max(0, Math.floor(line.y * scale));
          y < Math.min(canvas.height, (line.y + line.height) * scale);
          y += step
        ) {
          for (let x = 0; x < canvas.width; x += step) {
            const offset = (y * canvas.width + x) * 4;
            if (data[offset + 3] && ((x * 17 + y * 31) % 101) / 101 < p) {
              out.fillStyle = `rgba(${data[offset]},${data[offset + 1]},${data[offset + 2]},${data[offset + 3] / 255})`;
              out.fillRect(x, y, step, step);
            }
          }
        }
      });
      if (!done) raf = requestAnimationFrame(draw);
      else canvas.remove();
    }
    raf = requestAnimationFrame(draw);
    return function () {
      stopped = true;
      cancelAnimationFrame(raf);
      canvas.remove();
      words.forEach((w) => (w.style.opacity = ''));
    };
  };

  /* ------------------------------------------------------------------ */
  /* Cards: cached mosaic snapshot used while cards resolve               */
  /* ------------------------------------------------------------------ */

  GS.pixelCard = function (element) {
    const canvas = document.createElement('canvas');
    const source = document.createElement('canvas');
    const small = document.createElement('canvas');
    canvas.className = 'card-pixels';
    canvas.setAttribute('aria-hidden', 'true');
    element.append(canvas);
    const ctx = canvas.getContext('2d');
    const paint = source.getContext('2d');
    const sample = small.getContext('2d');
    let last = -1;
    let ready = false;
    async function prepare() {
      if (element.textContent.trim()) await document.fonts.ready;
      const media = [...element.querySelectorAll('img,video')].map(async (el) => {
        try {
          if (el.tagName === 'IMG') {
            await el.decode();
            return { el, image: el };
          }
          const image = new Image();
          image.src = el.tagName === 'VIDEO' ? el.poster : el.currentSrc || el.src;
          await image.decode();
          return { el, image };
        } catch (e) {
          return null;
        }
      });
      const loaded = await Promise.all(media);
      const w = element.offsetWidth;
      const h = element.offsetHeight;
      if (!w || !h) return;
      source.width = canvas.width = w;
      source.height = canvas.height = h;
      paint.fillStyle = getComputedStyle(element).backgroundColor;
      paint.fillRect(0, 0, w, h);
      const rect = element.getBoundingClientRect();
      const sx = w / rect.width;
      const sy = h / rect.height;
      loaded.filter(Boolean).forEach(({ el, image }) => {
        const r = el.getBoundingClientRect();
        const x = (r.left - rect.left) * sx;
        const y = (r.top - rect.top) * sy;
        const rw = r.width * sx;
        const rh = r.height * sy;
        const iw = image.naturalWidth;
        const ih = image.naturalHeight;
        if (!iw || !ih) return;
        const style = getComputedStyle(el);
        const contain = style.objectFit === 'contain';
        const k = contain ? Math.min(rw / iw, rh / ih) : Math.max(rw / iw, rh / ih);
        const [px = '50%', py = '50%'] = style.objectPosition.split(' ');
        const offset = (value, space) =>
          value.endsWith('%') ? space * (parseFloat(value) / 100) : parseFloat(value) || 0;
        paint.save();
        paint.beginPath();
        paint.rect(x, y, rw, rh);
        paint.clip();
        paint.drawImage(image, x + offset(px, rw - iw * k), y + offset(py, rh - ih * k), iw * k, ih * k);
        paint.restore();
      });
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      for (const node of nodes) {
        const style = getComputedStyle(node.parentElement);
        if (!node.textContent.trim()) continue;
        paint.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        paint.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
        paint.fillStyle = style.color;
        paint.textBaseline = 'alphabetic';
        for (const match of [...node.textContent.matchAll(/\S+/g)].reverse()) {
          const range = document.createRange();
          range.setStart(node, match.index);
          range.setEnd(node, match.index + match[0].length);
          const r = range.getBoundingClientRect();
          const marker = document.createElement('span');
          marker.style.cssText =
            'display:inline-block;width:0;height:0;padding:0;margin:0;vertical-align:baseline';
          range.collapse(false);
          range.insertNode(marker);
          const baseline = marker.getBoundingClientRect().top;
          const tail = marker.nextSibling;
          marker.remove();
          if (tail && tail.nodeType === Node.TEXT_NODE) {
            node.appendData(tail.data);
            tail.remove();
          }
          const text =
            style.textTransform === 'uppercase'
              ? match[0].toUpperCase()
              : style.textTransform === 'lowercase'
                ? match[0].toLowerCase()
                : match[0];
          paint.fillText(text, (r.left - rect.left) * sx, (baseline - rect.top) * sy);
        }
      }
      ready = true;
      last = -1;
    }
    function set(progress) {
      if (
        ready &&
        (element.offsetWidth !== source.width || element.offsetHeight !== source.height)
      ) {
        canvas.style.opacity = '0';
        element.classList.toggle('card-resolving', false);
        return;
      }
      const p = progress >= 0.995 ? 1 : Math.max(0, progress);
      canvas.style.opacity = String(Math.min(1, (1 - p) / 0.12));
      element.classList.toggle('card-resolving', p < 0.88);
      if (p === 1 || !ready) return;
      const block = Math.max(1, Math.round(28 * (1 - p) ** 2));
      if (block === last) return;
      last = block;
      small.width = Math.max(1, Math.ceil(source.width / block));
      small.height = Math.max(1, Math.ceil(source.height / block));
      sample.drawImage(source, 0, 0, small.width, small.height);
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
    }
    return { prepare, set };
  };

  GS.draggableStrip = function (strip) {
    let pointer = null;
    let start = 0;
    let left = 0;
    let moved = 0;
    strip.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') {
        moved = 0;
        return;
      }
      if (e.button !== 0) return;
      pointer = e.pointerId;
      start = e.clientX;
      left = strip.scrollLeft;
      moved = 0;
    });
    strip.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pointer) return;
      moved = Math.abs(e.clientX - start);
      if (moved > 6) {
        strip.setPointerCapture(pointer);
        strip.scrollLeft = left + start - e.clientX;
      }
    });
    const release = () => {
      pointer = null;
    };
    strip.addEventListener('pointerup', release);
    strip.addEventListener('pointercancel', release);
    strip.addEventListener('lostpointercapture', release);
    strip.addEventListener(
      'click',
      (e) => {
        if (moved > 6) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      { capture: true }
    );
    strip.addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      strip.scrollBy({ left: e.key === 'ArrowLeft' ? -290 : 290, behavior: 'smooth' });
    });
  };

  /* ------------------------------------------------------------------ */
  /* Dither masks that dissolve DOM layers                                */
  /* ------------------------------------------------------------------ */

  let masks;
  function ditherMasks() {
    if (masks) return masks;
    const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 32;
    const ctx = canvas.getContext('2d');
    if (!ctx) return [];
    masks = Array.from({ length: 17 }, (_, level) => {
      ctx.clearRect(0, 0, 32, 32);
      ctx.fillStyle = '#fff';
      bayer.forEach((value, i) => {
        if (value >= level) ctx.fillRect((i % 4) * 8, Math.floor(i / 4) * 8, 8, 8);
      });
      return `url("${canvas.toDataURL()}")`;
    });
    return masks;
  }

  GS.flyAwayInPixels = function (element, reduced) {
    const textures = ditherMasks();
    let raf;
    let resolve;
    let finished = false;
    const duration = reduced ? 180 : 1450;
    const start = performance.now();
    const animation = element.animate(
      reduced
        ? [{ opacity: 1 }, { opacity: 0 }]
        : [
            { translate: '0 0', opacity: 1 },
            { translate: '0 -115vh', opacity: 0 },
          ],
      { duration, easing: 'cubic-bezier(.55,0,.8,.4)', fill: 'forwards' }
    );
    const done = new Promise((r) => (resolve = r));
    function finish() {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      resolve();
    }
    function draw(now) {
      const p = Math.min(1, (now - start) / duration);
      const level = Math.min(16, Math.floor(Math.max(0, (p - 0.15) / 0.85) * 17));
      if (!reduced && textures.length) {
        element.style.maskImage = textures[level];
        element.style.maskSize = '32px 32px';
        element.style.webkitMaskImage = textures[level];
        element.style.webkitMaskSize = '32px 32px';
      }
      if (p < 1) raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    animation.finished.then(finish, finish);
    return {
      done,
      cancel() {
        finish();
        animation.cancel();
        element.style.maskImage = '';
        element.style.maskSize = '';
        element.style.webkitMaskImage = '';
        element.style.webkitMaskSize = '';
      },
    };
  };

  GS.scatterInPixels = function (elements, reduced, startDelay) {
    startDelay = startDelay || 0;
    const effects = elements.map((element, i) => {
      const textures = ditherMasks();
      const duration = reduced ? 160 : 1100 + Math.random() * 450;
      const delay = reduced ? 0 : startDelay + Math.random() * 160;
      const animation = element.animate(
        reduced
          ? [{ opacity: 1 }, { opacity: 0 }]
          : [
              { translate: '0 0', rotate: '0deg', opacity: 1 },
              {
                translate: `${(Math.random() - 0.5) * 60}vw -125vh`,
                rotate: `${(Math.random() - 0.5) * 45}deg`,
                opacity: 0,
              },
            ],
        { duration, delay, easing: 'cubic-bezier(.45,0,.8,.3)', fill: 'forwards' }
      );
      let raf;
      const started = performance.now() + delay;
      function draw(now) {
        const p = Math.max(0, Math.min(1, (now - started) / duration));
        if (!reduced) {
          element.style.maskImage = textures[Math.min(16, Math.floor(p * p * 17))];
          element.style.maskSize = '32px 32px';
          element.style.webkitMaskImage = element.style.maskImage;
          element.style.webkitMaskSize = element.style.maskSize;
        }
        if (p < 1) raf = requestAnimationFrame(draw);
      }
      raf = requestAnimationFrame(draw);
      return {
        done: animation.finished.catch(() => {}),
        cancel() {
          cancelAnimationFrame(raf);
          animation.cancel();
          element.style.maskImage = element.style.maskSize = '';
          element.style.webkitMaskImage = element.style.webkitMaskSize = '';
        },
      };
    });
    return {
      done: Promise.all(effects.map((e) => e.done)),
      cancel() {
        effects.forEach((e) => e.cancel());
      },
    };
  };

  // Lift cards out of the clipped carousel before their vertical flight.
  GS.departStory = function (viewport, textElements, cards, reduced) {
    const rect = viewport.getBoundingClientRect();
    const layer = document.createElement('div');
    layer.className = 'story-departure';
    viewport.append(layer);
    const visible = cards
      .map((card) => ({
        card,
        rect: card.getBoundingClientRect(),
        opacity: card.style.opacity,
      }))
      .filter(({ rect: r }) => r.right > rect.left && r.left < rect.right);
    const clones = visible
      .map(({ card, rect: r }) => {
        const clone = card.cloneNode(true);
        clone.querySelectorAll('canvas').forEach((c) => c.remove());
        clone.classList.remove('card-resolving');
        Object.assign(clone.style, {
          position: 'absolute',
          left: `${r.left - rect.left}px`,
          top: `${r.top - rect.top}px`,
          width: `${r.width}px`,
          height: `${r.height}px`,
          transform: 'none',
          opacity: '1',
          backdropFilter: 'none',
          webkitBackdropFilter: 'none',
        });
        layer.append(clone);
        card.style.opacity = '0';
        return clone;
      });
    const textEffects = textElements.map((el) => GS.flyAwayInPixels(el, reduced));
    const cardEffect = GS.scatterInPixels(clones, reduced, 300);
    return {
      done: Promise.all([...textEffects.map((e) => e.done), cardEffect.done]),
      cancel() {
        textEffects.forEach((e) => e.cancel());
        cardEffect.cancel();
        layer.remove();
        visible.forEach(({ card, opacity }) => (card.style.opacity = opacity));
      },
    };
  };

  /* ------------------------------------------------------------------ */
  /* Shared button effects                                               */
  /* ------------------------------------------------------------------ */

  GS.setupButtonPixels = function (reduced) {
    document
      .querySelectorAll(
        'button:not(.video-play):not(.notifications):not(.enter-sound):not(.enter-silent),a.case-back,a.case-return'
      )
      .forEach((button) => {
        if (button.dataset.pixelHoverReady) return;
        button.dataset.pixelHoverReady = 'true';
        if (getComputedStyle(button).position === 'static') button.style.position = 'relative';
        const canvas = document.createElement('canvas');
        const source = document.createElement('canvas');
        const small = document.createElement('canvas');
        canvas.className = 'button-pixels';
        canvas.setAttribute('aria-hidden', 'true');
        button.append(canvas);
        const ctx = canvas.getContext('2d');
        const paint = source.getContext('2d');
        const sample = small.getContext('2d');
        let raf;
        let hover = false;
        let focus = false;
        async function update() {
          cancelAnimationFrame(raf);
          const active = hover || focus;
          if (button.disabled) return;
          if (!active) {
            button.classList.remove('button-yellow', 'button-pixelating');
            return;
          }
          const r = button.getBoundingClientRect();
          if (!r.width) return;
          source.width = canvas.width = Math.ceil(r.width * 2);
          source.height = canvas.height = Math.ceil(r.height * 2);
          const profile = button.classList.contains('profile-button');
          const contact = button.classList.contains('contact');
          paint.fillStyle = profile ? '#fff' : '#ffff40';
          paint.fillRect(0, 0, source.width, source.height);
          const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
          const nodes = [];
          while (walker.nextNode())
            if (walker.currentNode.textContent.trim()) nodes.push(walker.currentNode);
          for (const n of nodes) {
            const s = getComputedStyle(n.parentElement);
            const range = document.createRange();
            range.selectNodeContents(n);
            const box = range.getBoundingClientRect();
            const wrap = document.createElement('span');
            const marker = document.createElement('span');
            wrap.style.cssText = 'padding:0;margin:0;border:0';
            marker.style.cssText =
              'display:inline-block;width:0;height:0;padding:0;margin:0;border:0;vertical-align:baseline';
            n.before(wrap);
            wrap.append(n, marker);
            const baseline = marker.getBoundingClientRect().top;
            wrap.replaceWith(n);
            paint.font = `${s.fontStyle} ${s.fontWeight} ${parseFloat(s.fontSize) * 2}px ${s.fontFamily}`;
            paint.letterSpacing =
              s.letterSpacing === 'normal' ? '0px' : `${parseFloat(s.letterSpacing) * 2}px`;
            paint.fillStyle = '#111';
            paint.textBaseline = 'alphabetic';
            const text =
              s.textTransform === 'uppercase'
                ? n.textContent.trim().toUpperCase()
                : s.textTransform === 'lowercase'
                  ? n.textContent.trim().toLowerCase()
                  : n.textContent.trim();
            paint.fillText(text, (box.left - r.left) * 2, (baseline - r.top) * 2);
          }
          for (const img of button.querySelectorAll('img')) {
            try {
              await img.decode();
              const box = img.getBoundingClientRect();
              paint.save();
              paint.filter =
                profile || contact || button.classList.contains('menu-close')
                  ? 'none'
                  : 'brightness(0)';
              paint.drawImage(img, (box.left - r.left) * 2, (box.top - r.top) * 2, box.width * 2, box.height * 2);
              paint.restore();
            } catch (e) {}
          }
          if (contact) {
            const pixels = paint.getImageData(0, 0, source.width, source.height);
            for (let i = 0; i < pixels.data.length; i += 4) {
              const light = (pixels.data[i] + pixels.data[i + 1] + pixels.data[i + 2]) / 765;
              pixels.data[i] = pixels.data[i + 1] = Math.round(255 * (1 - light));
              pixels.data[i + 2] = Math.round(64 * (1 - light));
            }
            paint.putImageData(pixels, 0, 0);
          }
          if (profile) {
            const pixels = paint.getImageData(0, 0, source.width, source.height);
            for (let i = 0; i < pixels.data.length; i += 4) {
              if (
                pixels.data[i] > 140 &&
                pixels.data[i + 1] > 140 &&
                pixels.data[i + 2] < 150
              ) {
                pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = 255;
              }
            }
            paint.putImageData(pixels, 0, 0);
          }
          if (!hover && !focus) return;
          button.classList.add('button-pixelating');
          const start = performance.now();
          function tick(now) {
            const p = reduced.matches ? 1 : Math.min(1, (now - start) / 650);
            const block = Math.max(1, Math.round(Math.sin(p * Math.PI) * 12));
            small.width = Math.ceil(source.width / block);
            small.height = Math.ceil(source.height / block);
            sample.drawImage(source, 0, 0, small.width, small.height);
            ctx.imageSmoothingEnabled = false;
            ctx.globalAlpha = 1;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.globalAlpha = Math.min(1, p * 4);
            ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
            if (p < 1) raf = requestAnimationFrame(tick);
            else {
              button.classList.add('button-yellow');
              button.classList.remove('button-pixelating');
            }
          }
          raf = requestAnimationFrame(tick);
        }
        button.addEventListener('pointerenter', () => {
          hover = true;
          update();
        });
        button.addEventListener('pointerleave', () => {
          hover = false;
          update();
        });
        button.addEventListener('focus', () => {
          focus = button.matches(':focus-visible');
          update();
        });
        button.addEventListener('blur', () => {
          focus = false;
          update();
        });
      });
  };

  // Rasterize the arrow through coarse-to-fine cells when continuation unlocks.
  GS.setupArrowReveals = function (reduced) {
    document.querySelectorAll('.section-continue,.moment-continue').forEach((button) => {
      const canvas = document.createElement('canvas');
      canvas.className = 'arrow-materialize';
      canvas.width = canvas.height = 72;
      canvas.setAttribute('aria-hidden', 'true');
      button.append(canvas);
      const source = document.createElement('canvas');
      source.width = source.height = 72;
      const ink = source.getContext('2d');
      ink.strokeStyle = '#ddd';
      ink.lineWidth = 3;
      ink.lineCap = 'round';
      ink.beginPath();
      ink.moveTo(36, 21);
      ink.lineTo(36, 50);
      ink.moveTo(24, 39);
      ink.lineTo(36, 51);
      ink.lineTo(48, 39);
      ink.stroke();
      const small = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      let ready = false;
      let raf;
      function sync() {
        const next =
          !button.disabled &&
          (!button.classList.contains('story-continue') ||
            button.classList.contains('available'));
        if (next === ready) return;
        ready = next;
        cancelAnimationFrame(raf);
        ctx.clearRect(0, 0, 72, 72);
        button.classList.remove('arrow-materializing');
        if (!ready || reduced.matches) return;
        button.classList.add('arrow-materializing');
        const start = performance.now();
        function tick(now) {
          const p = Math.min(1, (now - start) / 850);
          const cells = Math.round(5 + 31 * p * p);
          small.width = small.height = cells;
          small.getContext('2d').drawImage(source, 0, 0, cells, cells);
          ctx.clearRect(0, 0, 72, 72);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(small, 0, 0, 72, 72);
          if (p < 1) raf = requestAnimationFrame(tick);
          else {
            ctx.clearRect(0, 0, 72, 72);
            button.classList.remove('arrow-materializing');
          }
        }
        raf = requestAnimationFrame(tick);
      }
      new MutationObserver(sync).observe(button, {
        attributes: true,
        attributeFilter: ['disabled', 'class'],
      });
      sync();
    });
  };

  /* ------------------------------------------------------------------ */
  /* Video testimonial play glyph                                        */
  /* ------------------------------------------------------------------ */

  GS.setupPixelPlay = function (button, reducedMotion) {
    const image = button.querySelector('.play-square img');
    const canvas = button.querySelector('.play-pixels');
    if (!image || !canvas) return;
    const context = canvas.getContext('2d');
    const source = document.createElement('canvas');
    source.width = source.height = 90;
    const sourceContext = source.getContext('2d');
    let pixels;
    let raf;
    let amount = 0;
    let hovered = false;
    let focused = false;
    const ready = image
      .decode()
      .then(() => {
        sourceContext.drawImage(image, 0, 0, 90, 90);
        pixels = sourceContext.getImageData(0, 0, 90, 90).data;
      })
      .catch(() => {});
    function draw(value, coarse) {
      if (!pixels || !context) return;
      context.clearRect(0, 0, 90, 90);
      const size = coarse;
      for (let y = 0; y < 90; y += size)
        for (let x = 0; x < 90; x += size) {
          const i =
            (Math.min(89, y + Math.floor(size / 2)) * 90 + Math.min(89, x + Math.floor(size / 2))) * 4;
          const brightness = pixels[i] / 255;
          context.fillStyle = `rgba(${pixels[i]},${pixels[i + 1]},${pixels[i + 2] * (1 - value) + brightness * 64 * value},${pixels[i + 3] / 255})`;
          context.fillRect(x, y, size, size);
        }
    }
    async function update() {
      target = hovered || focused ? 1 : 0;
      await ready;
      if (!pixels) return;
      cancelAnimationFrame(raf);
      button.classList.add('pixel-hover');
      const from = amount;
      const start = performance.now();
      const destination = target;
      function tick(now) {
        const p = reducedMotion.matches ? 1 : clamp((now - start) / 650);
        const eased = 1 - Math.pow(1 - p, 3);
        amount = from + (destination - from) * eased;
        const block = p === 1 ? 1 : Math.max(2, Math.round(Math.sin(p * Math.PI) * 7));
        draw(amount, block);
        if (p < 1) raf = requestAnimationFrame(tick);
        else if (destination === 0) button.classList.remove('pixel-hover');
      }
      raf = requestAnimationFrame(tick);
    }
    var target = 0;
    button.addEventListener('pointerenter', () => {
      hovered = true;
      update();
    });
    button.addEventListener('pointerleave', () => {
      hovered = false;
      update();
    });
    button.addEventListener('focus', () => {
      focused = button.matches(':focus-visible');
      update();
    });
    button.addEventListener('blur', () => {
      focused = false;
      update();
    });
  };

  // Pixelate the supplied logo vectors while preserving the vertical swap motion.
  GS.pixelLogoSwap = function (slot, previous, next, shouldStop, onFinish) {
    const canvas = document.createElement('canvas');
    const buffer = document.createElement('canvas');
    const small = document.createElement('canvas');
    const width = slot.clientWidth;
    const height = slot.clientHeight;
    const ratio = 2;
    canvas.width = buffer.width = Math.ceil(width * ratio);
    canvas.height = buffer.height = Math.ceil(height * ratio);
    canvas.className = 'logo-pixels';
    canvas.setAttribute('aria-hidden', 'true');
    const context = canvas.getContext('2d');
    const paint = buffer.getContext('2d');
    const sample = small.getContext('2d');
    let raf;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      previous.remove();
      next.style.opacity = '';
      canvas.remove();
      onFinish();
    };
    if (!context || !paint || !sample || !width) {
      requestAnimationFrame(finish);
      return finish;
    }
    const slotRect = slot.getBoundingClientRect();
    const bounds = (image) => {
      const r = image.getBoundingClientRect();
      return {
        x: (r.left - slotRect.left) * ratio,
        y: (r.top - slotRect.top) * ratio,
        width: r.width * ratio,
        height: r.height * ratio,
      };
    };
    const oldBox = bounds(previous);
    const newBox = bounds(next);
    previous.style.opacity = next.style.opacity = '0';
    slot.append(canvas);
    const started = performance.now();
    function tick(now) {
      if (finished) return;
      const p = clamp((now - started) / 1000);
      if (p === 1 || shouldStop()) {
        finish();
        return;
      }
      const movement = ease(p);
      const block = Math.max(1, Math.round(Math.sin(p * Math.PI) * 8));
      paint.clearRect(0, 0, buffer.width, buffer.height);
      paint.drawImage(previous, oldBox.x, oldBox.y - movement * height * ratio, oldBox.width, oldBox.height);
      paint.drawImage(next, newBox.x, newBox.y + (1 - movement) * height * ratio, newBox.width, newBox.height);
      small.width = Math.max(1, Math.ceil(buffer.width / block));
      small.height = Math.max(1, Math.ceil(buffer.height / block));
      sample.drawImage(buffer, 0, 0, small.width, small.height);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.imageSmoothingEnabled = false;
      context.drawImage(small, 0, 0, canvas.width, canvas.height);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return finish;
  };

  /* ------------------------------------------------------------------ */
  /* Entry logo hover mosaic (rasterises the inline SVG)                 */
  /* ------------------------------------------------------------------ */

  GS.pixelLogoHover = async function (container, svg) {
    const clone = svg.cloneNode(true);
    const box = svg.viewBox.baseVal;
    clone.setAttribute('width', Math.ceil(box.width));
    clone.setAttribute('height', Math.ceil(box.height));
    clone.style.cssText = '';
    const image = new Image();
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' })
    );
    try {
      image.src = url;
      await image.decode();
    } catch (e) {
      URL.revokeObjectURL(url);
      return function () {};
    }
    URL.revokeObjectURL(url);
    const canvas = document.createElement('canvas');
    const small = document.createElement('canvas');
    canvas.className = 'entry-logo-pixels';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.hidden = true;
    container.append(canvas);
    const ctx = canvas.getContext('2d');
    const sample = small.getContext('2d');
    let raf;
    let value = 0;
    function draw() {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.ceil(container.clientWidth * ratio);
      canvas.height = Math.ceil(container.clientHeight * ratio);
      const block = 1 + value * 14;
      small.width = Math.max(1, Math.round(canvas.width / block));
      small.height = Math.max(1, Math.round(canvas.height / block));
      sample.drawImage(image, 0, 0, small.width, small.height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
    }
    function animate(target) {
      cancelAnimationFrame(raf);
      const from = value;
      const start = performance.now();
      canvas.hidden = false;
      svg.style.opacity = '0';
      function tick(now) {
        const p = Math.min(1, (now - start) / (target ? 420 : 950));
        value = from + (target - from) * (1 - Math.pow(1 - p, 3));
        draw();
        if (p < 1) raf = requestAnimationFrame(tick);
        else if (!target) {
          canvas.hidden = true;
          svg.style.opacity = '';
        }
      }
      raf = requestAnimationFrame(tick);
    }
    const enter = (event) => {
      if (event.pointerType === 'mouse') animate(1);
    };
    const leave = () => animate(0);
    container.addEventListener('pointerenter', enter);
    container.addEventListener('pointerleave', leave);
    return function () {
      cancelAnimationFrame(raf);
      container.removeEventListener('pointerenter', enter);
      container.removeEventListener('pointerleave', leave);
      canvas.remove();
      svg.style.opacity = '';
    };
  };

  /* ------------------------------------------------------------------ */
  /* Dome helpers                                                        */
  /* ------------------------------------------------------------------ */

  GS.createFrameLoop = function (render) {
    let pending = null;
    let last = 0;
    function step(time) {
      pending = null;
      const dt = Math.min(40, Math.max(0, time - last));
      last = time;
      if (render(time, dt)) pending = requestAnimationFrame(step);
    }
    return {
      wake() {
        if (pending !== null) return;
        last = performance.now();
        pending = requestAnimationFrame(step);
      },
      stop() {
        if (pending !== null) cancelAnimationFrame(pending);
        pending = null;
      },
    };
  };

  // Project a rectangle onto a quadrilateral with one CSS transform.
  GS.quadMatrix = function (quad, width, height) {
    const [p0, p1, p2, p3] = quad;
    const dx1 = p1.x - p3.x,
      dy1 = p1.y - p3.y,
      dx2 = p2.x - p3.x,
      dy2 = p2.y - p3.y;
    const sx = p0.x - p1.x - p2.x + p3.x,
      sy = p0.y - p1.y - p2.y + p3.y;
    const denominator = dx1 * dy2 - dx2 * dy1;
    const g = denominator ? (sx * dy2 - dx2 * sy) / denominator : 0;
    const h = denominator ? (dx1 * sy - sx * dy1) / denominator : 0;
    const a = p1.x - p0.x + g * p1.x,
      b = p2.x - p0.x + h * p2.x;
    const d = p1.y - p0.y + g * p1.y,
      e = p2.y - p0.y + h * p2.y;
    return `matrix3d(${a / width},${d / width},0,${g / width},${b / height},${e / height},0,${h / height},0,0,1,0,${p0.x},${p0.y},0,1)`;
  };
})();
