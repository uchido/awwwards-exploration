/* Orchestrated clone — cases gallery: reveals, parallax, videos, case overlay */
(function () {
  "use strict";
  var OS = window.OS;
  var gsap = OS.gsap;

  var RING_C = 2 * Math.PI * 22.75; // 142.94

  /* ================= frame reveals + parallax ================= */
  function initFrames() {
    var frames = OS.$$(".CasesGallery_frame__V0_K6");

    frames.forEach(function (frame) {
      if (gsap && !OS.reduce) {
        gsap.set(frame, { opacity: 0, y: 44 });
        OS.ST.create({
          trigger: frame,
          start: "top 88%",
          once: true,
          onEnter: function () {
            gsap.to(frame, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", overwrite: true });
          }
        });
      }

      var media = OS.$$("img, video", frame);
      var depth = parseFloat(frame.querySelector("[data-depth]") ?
        frame.querySelector("[data-depth]").getAttribute("data-depth") : "0");
      if (!depth || OS.reduce) return;

      (function (els, d) {
        var raf = 0;
        function update() {
          raf = 0;
          var vh = window.innerHeight;
          for (var i = 0; i < els.length; i++) {
            var el = els[i];
            var r = el.getBoundingClientRect();
            if (r.bottom < -80 || r.top > vh + 80) continue;
            var rel = (r.top + r.height / 2 - vh / 2) / vh; // -0.5 .. 0.5-ish
            var y = d * rel * 34;
            el.style.transform = "translate3d(0," + y.toFixed(2) + "px,0) scale(1.12)";
          }
        }
        function request() { if (!raf) raf = requestAnimationFrame(update); }
        window.addEventListener("scroll", request, { passive: true });
        window.addEventListener("resize", request);
        update();
      })(media, depth);
    });
  }

  /* ================= videos ================= */
  function initVideos() {
    var frames = OS.$$(".CasesGallery_frame__V0_K6");

    frames.forEach(function (frame) {
      var video = frame.querySelector("video");
      if (!video) return;
      var inner = frame.querySelector("[data-inner]");
      var ring = frame.querySelector("[data-video-ring]");
      var progress = frame.querySelector("[data-progress]");
      var toggle = frame.querySelector("[data-video-toggle]");
      var manualPause = false;

      if (progress) {
        progress.setAttribute("stroke-dasharray", RING_C.toFixed(2));
        progress.setAttribute("stroke-dashoffset", RING_C.toFixed(2));
      }

      function setPlaying(on) {
        if (inner) {
          if (on) inner.setAttribute("data-playing", "");
          else inner.removeAttribute("data-playing");
        }
        if (ring) {
          if (on) ring.setAttribute("data-visible", "");
          else ring.removeAttribute("data-visible");
          if (on) ring.setAttribute("data-playing", "");
          else ring.removeAttribute("data-playing");
        }
        if (toggle) {
          toggle.setAttribute("aria-label", on ? "Pause video" : "Play video");
        }
      }

      video.addEventListener("timeupdate", function () {
        if (!progress || !video.duration) return;
        var p = video.currentTime / video.duration;
        progress.setAttribute("stroke-dashoffset", (RING_C * (1 - p)).toFixed(2));
      });
      video.addEventListener("play", function () { setPlaying(true); });
      video.addEventListener("pause", function () { setPlaying(false); });

      if (toggle) {
        toggle.addEventListener("click", function () {
          if (video.paused) {
            manualPause = false;
            video.play().catch(function () {});
          } else {
            manualPause = true;
            video.pause();
          }
        });
      }

      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting && en.intersectionRatio >= 0.5) {
                if (!manualPause) video.play().catch(function () {});
              } else {
                video.pause();
              }
            });
          },
          { threshold: [0, 0.5] }
        );
        io.observe(frame);
      }
    });
  }

  /* ================= case overlay ================= */
  function initCaseOverlay() {
    var overlay = OS.$("[data-case-overlay]");
    var inner = OS.$("[data-case-inner]", overlay || document);
    if (!overlay || !inner) return;
    var closeBtn = OS.$("[data-case-close]", overlay);
    var open = false;

    function openCase(index) {
      var frame = document.querySelector('[data-feature-index="' + index + '"]');
      if (!frame) return;
      var caption = frame.querySelector("[data-caption]");
      var title = caption ? caption.textContent.trim() : "Case";
      var media = frame.querySelector("video, img");
      var isVideo = media && media.tagName === "VIDEO";

      inner.innerHTML =
        '<p class="CaseOverlay_caseClient">Featured case</p>' +
        '<h2 class="CaseOverlay_caseTitle"></h2>' +
        '<div class="CaseOverlay_caseMedia"></div>' +
        '<p class="CaseOverlay_caseCaption"></p>';
      inner.querySelector(".CaseOverlay_caseTitle").textContent = title;
      inner.querySelector(".CaseOverlay_caseCaption").textContent = title;
      var holder = inner.querySelector(".CaseOverlay_caseMedia");
      if (isVideo) {
        var v = document.createElement("video");
        v.src = media.getAttribute("src");
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.autoplay = true;
        v.setAttribute("playsinline", "");
        holder.appendChild(v);
        v.play().catch(function () {});
      } else if (media) {
        var img = document.createElement("img");
        img.src = media.getAttribute("src");
        img.alt = media.getAttribute("alt") || "";
        holder.appendChild(img);
      }

      overlay.hidden = false;
      document.documentElement.setAttribute("data-case-open", "");
      document.body.style.overflow = "hidden";
      requestAnimationFrame(function () { overlay.setAttribute("data-open", ""); });
      open = true;
      if (closeBtn) closeBtn.focus();
    }

    function closeCase() {
      if (!open) return;
      open = false;
      overlay.removeAttribute("data-open");
      document.documentElement.removeAttribute("data-case-open");
      document.body.style.overflow = "";
      var v = inner.querySelector("video");
      if (v) v.pause();
      setTimeout(function () {
        overlay.hidden = true;
        inner.innerHTML = "";
      }, 500);
    }

    OS.$$("[data-case-open-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openCase(btn.getAttribute("data-case-index"));
      });
    });
    if (closeBtn) closeBtn.addEventListener("click", closeCase);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && open) closeCase();
    });
  }

  OS.initGallery = function () {
    initFrames();
    initVideos();
    initCaseOverlay();
  };
})();
