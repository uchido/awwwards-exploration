/* Orchestrated clone — hero: particles, glow, scroll wave, sound line, words, reel */
(function () {
  "use strict";
  var OS = window.OS;
  var gsap = OS.gsap;

  /* ================= particle field ================= */
  function initParticles() {
    var canvas = OS.$("[data-hero-particles]");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0;
    var running = !OS.reduce;
    var mouse = { x: 0.5, y: 0.5 };
    var parts = [];

    var COLORS = [
      [255, 214, 165],
      [255, 178, 214],
      [206, 178, 255],
      [255, 244, 232],
      [255, 236, 196]
    ];

    function resize() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeParticle(anywhere) {
      // bias horizontally toward the centre (burst around the logo)
      var g = (Math.random() + Math.random() + Math.random()) / 3; // ~gaussian
      var x = w * (0.14 + g * 0.72);
      var y = anywhere ? Math.random() * h : h + Math.random() * 80;
      var size = 1 + Math.random() * Math.random() * 5;
      var c = COLORS[(Math.random() * COLORS.length) | 0];
      return {
        x: x,
        y: y,
        size: size,
        c: c,
        vy: -(6 + Math.random() * 26),
        sway: 6 + Math.random() * 22,
        swaySpeed: 0.25 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        base: 0.25 + Math.random() * 0.6,
        tw: 0.6 + Math.random() * 2.2
      };
    }

    function build() {
      var n = Math.round(OS.clamp((w * h) / 14000, 60, 150));
      parts = [];
      for (var i = 0; i < n; i++) parts.push(makeParticle(true));
    }

    var spriteCache = {};
    function sprite(c, size) {
      var key = c.join(",") + "_" + size;
      if (spriteCache[key]) return spriteCache[key];
      var s = document.createElement("canvas");
      var pad = size * 2;
      s.width = s.height = pad;
      var sc = s.getContext("2d");
      var g = sc.createRadialGradient(pad / 2, pad / 2, 0, pad / 2, pad / 2, pad / 2);
      g.addColorStop(0, "rgba(" + c[0] + "," + c[1] + "," + c[2] + ",1)");
      g.addColorStop(0.35, "rgba(" + c[0] + "," + c[1] + "," + c[2] + ",0.55)");
      g.addColorStop(1, "rgba(" + c[0] + "," + c[1] + "," + c[2] + ",0)");
      sc.fillStyle = g;
      sc.fillRect(0, 0, pad, pad);
      spriteCache[key] = s;
      return s;
    }

    var t = 0;
    var last = performance.now();
    function frame(now) {
      requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;

      var wrap = document.querySelector("[data-hero-canvas]");
      var wrapOpacity = wrap ? parseFloat(wrap.style.opacity || "1") : 1;
      if (!running || wrapOpacity < 0.03) {
        ctx.clearRect(0, 0, w, h);
        return;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      var px = (mouse.x - 0.5) * 16;
      var py = (mouse.y - 0.5) * 10;

      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.y += p.vy * dt;
        if (p.y < -30) {
          parts[i] = makeParticle(false);
          continue;
        }
        var x = p.x + Math.sin(t * p.swaySpeed + p.phase) * p.sway + px * (p.size / 5);
        var y = p.y + py * (p.size / 5);
        var tw = 0.55 + 0.45 * Math.sin(t * p.tw + p.phase);
        var a = p.base * tw;
        if (a <= 0.02) continue;
        var sp = sprite(p.c, Math.max(4, Math.round(p.size * 2)));
        ctx.globalAlpha = a;
        ctx.drawImage(sp, x - p.size * 2, y - p.size * 2, p.size * 4, p.size * 4);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }

    resize();
    build();
    window.addEventListener("resize", function () { resize(); build(); });
    window.addEventListener("pointermove", function (e) {
      mouse.x = e.clientX / Math.max(1, window.innerWidth);
      mouse.y = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });
    requestAnimationFrame(frame);

    // gentle breathing of the baked-in logo glow
    var glow = OS.$("[data-hero-glow]");
    if (glow && !OS.reduce) {
      (function pulse() {
        var v = 0.5 + 0.13 * Math.sin(performance.now() / 1000 * 1.15);
        glow.style.opacity = v.toFixed(3);
        glow.style.scale = (1 + 0.025 * Math.sin(performance.now() / 1000 * 1.15)).toFixed(3);
        requestAnimationFrame(pulse);
      })();
    }
  }

  /* ================= scroll indicator wave ================= */
  function initWave() {
    var canvas = OS.$("[data-scroll-wave]");
    var indicator = OS.$("[data-scroll-indicator]");
    if (!canvas || !indicator) return;
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, phase = 0, hover = 0;

    function resize() {
      w = canvas.clientWidth || 32;
      h = canvas.clientHeight || 45;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    indicator.addEventListener("pointerenter", function () { hover = 1; });
    indicator.addEventListener("pointerleave", function () { hover = 0; });

    var last = performance.now();
    (function frame(now) {
      requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (indicator.classList.contains("is-visible")) {
        phase += dt * 3.1;
        ctx.clearRect(0, 0, w, h);
        var amp = (w / 2 - 3) * (0.55 + hover * 0.5);
        ctx.beginPath();
        ctx.lineWidth = 1.2;
        ctx.lineCap = "round";
        ctx.strokeStyle = "rgba(255,255,255,0.9)";
        for (var y = 0; y <= h; y += 1.5) {
          var t = y / h;
          var env = Math.pow(Math.sin(Math.PI * t), 0.75);
          var x =
            w / 2 +
            amp * env * (Math.sin(t * 6.2 * Math.PI + phase) + 0.35 * Math.sin(t * 10.5 * Math.PI - phase * 1.6));
          if (y === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    })(performance.now());
  }

  /* ================= sound line / ambient ================= */
  var soundDismissed = false;
  var audio = null;

  function startAmbient() {
    if (audio) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = new AC();
      var master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      var filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 320;
      filter.Q.value = 0.4;
      filter.connect(master);
      [55, 82.5, 110.3].forEach(function (f, i) {
        var o = ctx.createOscillator();
        o.type = i === 2 ? "triangle" : "sine";
        o.frequency.value = f;
        var g = ctx.createGain();
        g.gain.value = i === 2 ? 0.05 : 0.11;
        o.connect(g);
        g.connect(filter);
        o.start();
      });
      var lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07;
      var lg = ctx.createGain();
      lg.gain.value = 90;
      lfo.connect(lg);
      lg.connect(filter.frequency);
      lfo.start();
      master.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 1.6);
      audio = { ctx: ctx, master: master };
    } catch (e) { /* no audio */ }
  }

  function initSoundLine() {
    var line = OS.$("[data-sound-line]");
    if (!line) return;
    var hide = function (withSound) {
      if (soundDismissed) return;
      soundDismissed = true;
      if (withSound) {
        document.documentElement.setAttribute("data-sound-ui", "");
        startAmbient();
      }
      if (gsap) gsap.to(line, { autoAlpha: 0, duration: 0.5, ease: "power2.out" });
      else { line.style.opacity = "0"; line.style.visibility = "hidden"; }
      updateIndicator();
    };
    line.addEventListener("click", function () { hide(true); });
    OS.dismissSound = function () { hide(false); };
  }

  /* ================= scroll indicator visibility ================= */
  function updateIndicator() {
    var el = OS.$("[data-scroll-indicator]");
    if (!el) return;
    var show = soundDismissed && window.scrollY < window.innerHeight * 0.4;
    el.classList.toggle("is-visible", show);
  }
  OS.updateIndicator = updateIndicator;

  /* ================= hero words (split + proximity) ================= */
  function initWords() {
    var wrap = OS.$("[data-hero-words]");
    if (!wrap) return;
    var chars = [];
    OS.$$(":scope > div", wrap).forEach(function (d) {
      chars = chars.concat(OS.splitChars(d));
    });
    chars.forEach(function (c) {
      c.style.transition = "color 1.2s ease 0.3s";
      c.style.color = "rgba(255,255,255,0.3)";
    });
    var active = new Set();
    var raf = 0;
    var mx = -9999, my = -9999;

    function tick() {
      raf = 0;
      chars.forEach(function (c) {
        var r = c.getBoundingClientRect();
        var cx = r.left + r.width / 2;
        var cy = r.top + r.height / 2;
        var d = Math.hypot(mx - cx, my - cy);
        if (d < 60) {
          if (!active.has(c)) {
            active.add(c);
            c.style.transition = "none";
          }
          var l = 0.3 + 0.7 * (1 - d / 60);
          c.style.color = "rgba(255,255,255," + l.toFixed(3) + ")";
        } else if (active.has(c)) {
          active.delete(c);
          c.style.transition = "color 1.2s ease 0.3s";
          c.style.color = "rgba(255,255,255,0.3)";
        }
      });
    }

    window.addEventListener("pointermove", function (e) {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });

    OS.wordsState = { shown: false, els: OS.$$(":scope > div", wrap) };
  }

  /* ================= scroll-driven hero behaviour ================= */
  function initScroll() {
    var wordsWrap = OS.$("[data-hero-words]");
    var bar = OS.$("[data-header-bar]");
    var wordsHidden = false;
    var barHidden = false;

    function onScroll() {
      var y = window.scrollY;
      var vh = window.innerHeight;

      if (y > 200 && !wordsHidden && OS.wordsState && OS.wordsState.shown) {
        wordsHidden = true;
        if (gsap) {
          gsap.to(OS.wordsState.els, {
            opacity: 0, y: -24, duration: 0.9, stagger: 0.09, ease: "power2.out", overwrite: true
          });
        } else {
          OS.wordsState.els.forEach(function (e) { e.style.opacity = 0; });
        }
      } else if (y < 100 && wordsHidden) {
        wordsHidden = false;
        if (gsap) {
          gsap.to(OS.wordsState.els, {
            opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", overwrite: true
          });
        } else {
          OS.wordsState.els.forEach(function (e) { e.style.opacity = 1; });
        }
      }

      if (y > 200 && !barHidden) {
        barHidden = true;
        if (bar) {
          if (gsap) gsap.to(bar, { opacity: 0, y: -16, duration: 0.4, ease: "power2.in", overwrite: true });
          else bar.style.opacity = 0;
        }
      } else if (y < 100 && barHidden) {
        barHidden = false;
        if (bar) {
          if (gsap) gsap.to(bar, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", overwrite: true });
          else bar.style.opacity = 1;
        }
      }

      if (y > 40 && soundDismissed === false && y > 8) {
        if (OS.dismissSound) OS.dismissSound();
      }
      updateIndicator();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // description parallax: drifts down across the first viewport of scroll
    if (gsap && OS.ST && !OS.reduce && wordsWrap) {
      gsap.fromTo(
        wordsWrap,
        { y: 0 },
        {
          y: function () { return 0.6 * window.innerHeight; },
          ease: "none",
          scrollTrigger: { start: 0, end: function () { return window.innerHeight; }, scrub: true, invalidateOnRefresh: true }
        }
      );
    }

    // scene + veil fade as the About section takes over
    var about = OS.$("[data-about-section]");
    var veil = OS.$("[data-content-veil]");
    var scene = document.querySelector("[data-hero-canvas]");
    if (veil) veil.style.display = "block";
    if (about && OS.ST) {
      OS.ST.create({
        trigger: about,
        start: "top bottom",
        end: "bottom bottom",
        onUpdate: function (self) {
          var p = self.progress;
          var t = OS.clamp((p - 0.85) / 0.15, 0, 1);
          var i = t * t * (3 - 2 * t);
          if (veil) veil.style.opacity = String(i);
          if (scene) scene.style.opacity = i > 0 ? String(1 - i) : "";
        }
      });
    }
  }

  /* ================= reel overlay ================= */
  function initReel() {
    var overlay = OS.$("[data-reel]");
    var openBtn = OS.$("[data-reel-open]");
    if (!overlay || !openBtn) return;
    var video = OS.$("[data-reel-video]", overlay);
    var scrim = OS.$("[data-reel-scrim]", overlay);
    var panel = overlay.querySelector(".HeroVideo_panel__LYTuP");
    var closeBtn = OS.$("[data-reel-close]", overlay);
    var playBtn = OS.$("[data-reel-play]", overlay);
    var playIcon = OS.$("[data-reel-play-icon]", overlay);
    var track = OS.$("[data-reel-track]", overlay);
    var fill = OS.$("[data-reel-fill]", overlay);
    var knob = OS.$("[data-reel-knob]", overlay);
    var timeEl = OS.$("[data-reel-time]", overlay);
    var controls = OS.$("[data-reel-controls]", overlay);
    var idleTimer = 0;
    var open = false;

    function fmt(s) {
      if (!isFinite(s)) return "0:00";
      var m = Math.floor(s / 60);
      var r = Math.floor(s % 60);
      return m + ":" + (r < 10 ? "0" : "") + r;
    }

    function setProgress() {
      var p = video.duration ? video.currentTime / video.duration : 0;
      if (controls) controls.style.setProperty("--progress", p.toFixed(4));
      if (timeEl) timeEl.textContent = fmt(video.currentTime) + " / " + fmt(video.duration);
      if (track) track.setAttribute("aria-valuenow", String(Math.round(p * 100)));
    }

    function setPlayIcon() {
      if (!playIcon) return;
      playIcon.innerHTML = video.paused
        ? '<path d="M4.5 2.5v11l9-5.5-9-5.5Z" fill="currentColor" stroke="none"></path>'
        : '<path d="M4 2.5v11M12 2.5v11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>';
    }

    function show() {
      if (open) return;
      open = true;
      overlay.hidden = false;
      document.documentElement.setAttribute("data-reel-open", "");
      if (gsap && !OS.reduce) {
        gsap.fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" });
        gsap.fromTo(panel, { opacity: 0, y: 26, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out" });
        gsap.fromTo(closeBtn, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.2, ease: "power3.out" });
      }
      video.play().then(setPlayIcon).catch(function () { setPlayIcon(); });
      resetIdle();
    }

    function hide() {
      if (!open) return;
      open = false;
      video.pause();
      document.documentElement.removeAttribute("data-reel-open");
      var done = function () { overlay.hidden = true; };
      if (gsap && !OS.reduce) {
        gsap.to([scrim, panel, closeBtn], { opacity: 0, duration: 0.3, ease: "power2.in", onComplete: done });
      } else done();
    }

    function resetIdle() {
      if (!controls) return;
      controls.setAttribute("data-idle", "false");
      clearTimeout(idleTimer);
      idleTimer = setTimeout(function () {
        controls.setAttribute("data-idle", "true");
      }, 3000);
    }

    openBtn.addEventListener("click", show);
    if (closeBtn) closeBtn.addEventListener("click", hide);
    if (scrim) scrim.addEventListener("click", hide);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && open) hide();
    });

    if (playBtn) {
      playBtn.addEventListener("click", function () {
        if (video.paused) video.play(); else video.pause();
        setPlayIcon();
        resetIdle();
      });
    }
    if (video) {
      video.addEventListener("timeupdate", setProgress);
      video.addEventListener("loadedmetadata", setProgress);
      video.addEventListener("play", setPlayIcon);
      video.addEventListener("pause", setPlayIcon);
    }
    if (track) {
      var seek = function (e) {
        var r = track.getBoundingClientRect();
        var p = OS.clamp((e.clientX - r.left) / r.width, 0, 1);
        if (video.duration) video.currentTime = p * video.duration;
        setProgress();
      };
      track.addEventListener("pointerdown", function (e) {
        seek(e);
        var move = function (ev) { seek(ev); };
        var up = function () {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
        };
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
      });
    }
    if (controls) {
      overlay.addEventListener("pointermove", resetIdle);
    }
  }

  /* ================= intro reveal of hero UI ================= */
  OS.playHeroIntro = function () {
    var words = OS.wordsState ? OS.wordsState.els : [];
    var bar = OS.$("[data-header-bar]");
    if (!gsap || OS.reduce) {
      words.forEach(function (e) { e.style.opacity = 1; });
      if (bar) bar.style.opacity = 1;
      var cta0 = OS.$("[data-reel-open]");
      if (cta0) cta0.setAttribute("data-show", "");
      if (OS.wordsState) OS.wordsState.shown = true;
      return;
    }
    var tl = gsap.timeline();
    if (bar) {
      tl.fromTo(bar.children, { opacity: 0, y: 14 }, {
        opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: "power3.out"
      }, 0);
    }
    tl.fromTo(words, { opacity: 0, y: 18 }, {
      opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out",
      onComplete: function () { if (OS.wordsState) OS.wordsState.shown = true; }
    }, 0.25);
    var cta = OS.$("[data-reel-open]");
    if (cta) tl.set(cta, { attr: { "data-show": "" } }, 0.6);
  };

  OS.initHero = function () {
    initParticles();
    initWave();
    initSoundLine();
    initWords();
    initScroll();
    initReel();
  };
})();
