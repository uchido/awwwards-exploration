/* Static clone interactions and GSAP/ScrollTrigger motion */
(function () {
  'use strict';

  var doc = document;
  var hasGSAP = typeof window.gsap !== 'undefined';
  var hasST = hasGSAP && typeof window.ScrollTrigger !== 'undefined';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  doc.documentElement.classList.add('js-ready');
  if (!hasGSAP) doc.documentElement.classList.add('no-gsap');
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  /* ---------- Intro loader ---------- */
  var loader = doc.querySelector('.loader_component');
  function hideLoader() {
    if (!loader || loader.classList.contains('is-hidden')) return;
    loader.classList.add('is-hidden');
    var nav = doc.querySelector('.nav_component');
    if (nav) nav.style.pointerEvents = '';
  }
  window.addEventListener('load', function () { setTimeout(hideLoader, reduced ? 0 : 650); });
  setTimeout(hideLoader, 2200);

  /* ---------- Split headings into words ---------- */
  function splitHeading(el) {
    if (el.dataset.splitDone) return [];
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    var spans = [];
    words.forEach(function (word, i) {
      var span = doc.createElement('span');
      span.className = 'word';
      span.textContent = word;
      el.appendChild(span);
      spans.push(span);
      if (i < words.length - 1) {
        var space = doc.createElement('span');
        space.className = 'word-space';
        space.innerHTML = '&nbsp;';
        el.appendChild(space);
      }
    });
    el.dataset.splitDone = '1';
    return spans;
  }
  var splitTargets = Array.prototype.slice.call(doc.querySelectorAll('[data-split]'));
  var splitMap = new Map();
  splitTargets.forEach(function (el) { splitMap.set(el, splitHeading(el)); });

  /* ---------- Navigation state ---------- */
  var nav = doc.querySelector('.nav_component');
  function setNav(light) { if (nav) nav.classList.toggle('is-light', !!light); }
  var lightSections = doc.querySelectorAll('.section.is-home-we-know, .section.is-home-key-pillars-intro, .section.is-home-pillars-stage, #section-pipeline, .section.is-meet, .section.is-insights, .section.is-join');

  if (hasST && !reduced) {
    Array.prototype.forEach.call(lightSections, function (section) {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 48px',
        end: 'bottom 48px',
        onToggle: function (self) { if (self.isActive) setNav(true); },
        onLeaveBack: function () { setNav(false); },
        onLeave: function () { setNav(false); }
      });
    });
  } else {
    window.addEventListener('scroll', function () {
      var el = doc.elementFromPoint(window.innerWidth / 2, 48);
      var light = !!(el && el.closest && el.closest('.section.is-home-we-know, .section.is-home-key-pillars-intro, .section.is-home-pillars-stage, #section-pipeline, .section.is-meet, .section.is-insights, .section.is-join'));
      setNav(light);
    }, { passive: true });
  }

  /* ---------- GSAP motion ---------- */
  if (hasGSAP && !reduced) {
    // Intro
    var heroWords = splitMap.get(doc.querySelector('.home-hero_heading')) || [];
    var intro = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: .25 });
    intro.from(heroWords, { yPercent: 115, opacity: 0, duration: 1.15, stagger: .055 })
      .from('.home-hero_subtitle', { y: 24, opacity: 0, duration: .8 }, '-=.7')
      .from('.hero_button-wrapper', { y: 20, opacity: 0, duration: .7 }, '-=.55')
      .from('.home-hero_arrow', { opacity: 0, duration: .6 }, '-=.45')
      .from('.nav_component', { y: -30, opacity: 0, duration: .8 }, '-=.9');
    intro.eventCallback('onComplete', function () { gsap.set(introTargets(), { clearProps: 'transform,opacity' }); });

    function introTargets() {
      return [].concat(heroWords, [
        doc.querySelector('.home-hero_subtitle'),
        doc.querySelector('.hero_button-wrapper'),
        doc.querySelector('.home-hero_arrow'),
        nav
      ]).filter(Boolean);
    }

    setTimeout(function () {
      gsap.set(introTargets(), { opacity: 1, y: 0, yPercent: 0, clearProps: 'transform' });
    }, 4000);

    // Hero parallax
    gsap.to('.home-hero_background', {
      yPercent: 12, ease: 'none',
      scrollTrigger: { trigger: '.section.is-home-hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.home-hero_bg-glow', {
      yPercent: 18, ease: 'none',
      scrollTrigger: { trigger: '.section.is-home-hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    // Generic heading and block reveals
    splitTargets.forEach(function (el) {
      if (el.classList.contains('home-hero_heading')) return;
      var words = splitMap.get(el) || [];
      if (!words.length) return;
      gsap.from(words, {
        yPercent: 105, opacity: 0, duration: .9, stagger: .035, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    gsap.utils.toArray('.header_divider, .home-how-it-works_stat, .home-how-it-works_what-we-do, .how_category_wrapper, .pipeline_table_row_wrapper, .pipeline_logo_wrap, .carousel_item, .join_grid_col2, .fter_grid_col2').forEach(function (el) {
      gsap.from(el, {
        y: 34, opacity: 0, duration: .9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
    });

    // How-it-works video scrub
    var hiwVideo = doc.querySelector('.section.is-home-how-it-works .section-bg_video');
    if (hiwVideo) {
      hiwVideo.pause();
      var setHiwFrame = function () {
        var d = hiwVideo.duration || 0;
        if (!d || !isFinite(d)) return;
        var st = ScrollTrigger.getById('hiw-scrub');
        var p = st ? st.progress : 0;
        hiwVideo.currentTime = Math.max(0, Math.min(d - .05, p * (d - .05)));
      };
      hiwVideo.addEventListener('loadedmetadata', setHiwFrame);
      ScrollTrigger.create({
        id: 'hiw-scrub',
        trigger: '.section.is-home-how-it-works',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: function (self) {
          var d = hiwVideo.duration || 0;
          if (d && isFinite(d)) hiwVideo.currentTime = Math.max(0, Math.min(d - .05, self.progress * (d - .05)));
          gsap.set('.section-bg_overlay', { opacity: .28 + self.progress * .22 });
        }
      });
    }

    // Key pillars pinned step sequence
    var copies = doc.querySelectorAll('.home-key-pillars_copy-item');
    var steps = doc.querySelectorAll('.home-key-pillars_step');
    var dots = doc.querySelectorAll('.home-key-pillars_dot');
    var ring = doc.querySelector('.home-key-pillars_ring-progress');
    var pillarsVideo = doc.querySelector('.home-key-pillars_video');
    var lastStep = -1;
    function activateStep(index) {
      if (index === lastStep) return;
      lastStep = index;
      Array.prototype.forEach.call(copies, function (el, i) { el.classList.toggle('is-active', i === index); });
      Array.prototype.forEach.call(steps, function (el, i) { el.classList.toggle('is-active', i === index); });
      Array.prototype.forEach.call(dots, function (el, i) { el.classList.toggle('is-active', i === index); });
      gsap.fromTo(copies[index], { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'power3.out', overwrite: true });
      if (ring) gsap.to(ring, { strokeDashoffset: 1922.65 * (1 - (index + 1) / copies.length), duration: .8, ease: 'power2.out' });
      if (pillarsVideo && pillarsVideo.readyState > 1) {
        pillarsVideo.currentTime = (index / Math.max(1, copies.length - 1)) * Math.max(0, pillarsVideo.duration - .1);
      }
    }
    activateStep(0);
    ScrollTrigger.create({
      trigger: '.section.is-home-pillars-stage',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: function (self) {
        var index = Math.min(copies.length - 1, Math.floor(self.progress * copies.length));
        activateStep(index);
      }
    });
    Array.prototype.forEach.call(steps, function (el, i) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        activateStep(i);
        var st = ScrollTrigger.getAll().filter(function (t) { return t.trigger && t.trigger.classList.contains('is-home-pillars-stage'); })[0];
        if (st) window.scrollTo({ top: st.start + (st.end - st.start) * ((i + .5) / copies.length), behavior: 'smooth' });
      });
    });

    // Concept glass parallax
    gsap.to('.home-concept_square-glass', {
      yPercent: -35, rotate: 12, ease: 'none',
      scrollTrigger: { trigger: '.section.is-home-concept', start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
    gsap.to('.home-concept_circle', {
      yPercent: 28, rotate: -10, ease: 'none',
      scrollTrigger: { trigger: '.section.is-home-concept', start: 'top bottom', end: 'bottom top', scrub: 1 }
    });

    // Shape/bottle choreography
    gsap.to('.home-we-know_shape.is-v2', {
      rotate: 12, xPercent: -6, ease: 'none',
      scrollTrigger: { trigger: '.section.is-home-we-know', start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
    gsap.to('.home-we-know_bg .home-we-know_shape', {
      rotate: -10, xPercent: 6, ease: 'none',
      scrollTrigger: { trigger: '.section.is-home-we-know', start: 'top bottom', end: 'bottom top', scrub: 1 }
    });

    // Footer bottle video scrub
    var footerVideo = doc.querySelector('.footer-bottle-reveal_video');
    if (footerVideo) {
      footerVideo.pause();
      ScrollTrigger.create({
        trigger: '.section.is-footer-bottle-reveal',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: function (self) {
          var d = footerVideo.duration || 0;
          if (d && isFinite(d)) footerVideo.currentTime = Math.max(0, Math.min(d - .05, self.progress * (d - .05)));
        }
      });
    }

    // Soft numeric counter
    doc.querySelectorAll('[data-count]').forEach(function (el) {
      var target = parseInt(el.dataset.count, 10);
      var obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 1.4, ease: 'power2.out', snap: { v: 1 },
        onUpdate: function () { el.textContent = String(Math.round(obj.v)); },
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      });
    });
  } else {
    // No GSAP: ensure scrub videos still animate softly and everything is visible.
    Array.prototype.forEach.call(doc.querySelectorAll('video[src]'), function (video) {
      if (video.autoplay || video.closest('.how_video-wrapper')) return;
      video.muted = true;
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    });
  }

  /* ---------- Hero arrow ---------- */
  var arrow = doc.querySelector('.home-hero_arrow');
  if (arrow) arrow.addEventListener('click', function (e) {
    e.preventDefault();
    var target = doc.querySelector('#section-hiw');
    if (target) target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  });

  /* ---------- Contact modal ---------- */
  var modal = doc.querySelector('.modal_component');
  function openModal() {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    doc.body.style.overflow = 'hidden';
    var first = modal.querySelector('input');
    if (first) setTimeout(function () { first.focus(); }, 350);
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    doc.body.style.overflow = '';
  }
  Array.prototype.forEach.call(doc.querySelectorAll('.modal-open'), function (btn) {
    btn.addEventListener('click', function (e) { e.preventDefault(); openModal(); });
  });
  Array.prototype.forEach.call(doc.querySelectorAll('[data-modal-close]'), function (btn) {
    btn.addEventListener('click', closeModal);
  });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  var form = doc.querySelector('.contact-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.hidden = true;
    var success = doc.querySelector('.form_success');
    if (success) success.hidden = false;
  });

  /* ---------- Mobile navigation ---------- */
  var hamburger = doc.querySelector('.nav_hamburger');
  if (hamburger && nav) hamburger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-menu-open');
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  /* ---------- Vanilla carousels ---------- */
  Array.prototype.forEach.call(doc.querySelectorAll('[data-carousel]'), function (carousel) {
    var track = carousel.querySelector('.carousel_track');
    var items = Array.prototype.slice.call(carousel.querySelectorAll('.carousel_item'));
    var dots = Array.prototype.slice.call(carousel.querySelectorAll('.carousel_dots span'));
    if (!track || !items.length) return;
    var index = 0;
    function goTo(i) {
      index = Math.max(0, Math.min(items.length - 1, i));
      var first = items[0].getBoundingClientRect();
      var second = items[1] ? items[1].getBoundingClientRect() : null;
      var step = second ? second.left - first.left : first.width;
      track.scrollTo({ left: index * step, behavior: reduced ? 'auto' : 'smooth' });
      dots.forEach(function (d, di) { d.classList.toggle('is-active', di === index); });
    }
    var next = carousel.querySelector('.carousel_next');
    var prev = carousel.querySelector('.carousel_prev');
    if (next) next.addEventListener('click', function () { goTo((index + 1) % items.length); });
    if (prev) prev.addEventListener('click', function () { goTo((index - 1 + items.length) % items.length); });
    dots.forEach(function (dot, i) { dot.addEventListener('click', function () { goTo(i); }); });

    var startX = null;
    track.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    track.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 45) goTo(index + (dx < 0 ? 1 : -1));
      startX = null;
    });
    track.addEventListener('scroll', function () {
      var first = items[0].getBoundingClientRect();
      var second = items[1] ? items[1].getBoundingClientRect() : null;
      var step = second ? second.left - first.left : first.width;
      var i = Math.max(0, Math.min(items.length - 1, Math.round(track.scrollLeft / Math.max(1, step))));
      dots.forEach(function (d, di) { d.classList.toggle('is-active', di === i); });
    }, { passive: true });
  });

  /* ---------- Refresh ScrollTrigger after media settles ---------- */
  if (hasST) {
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    setTimeout(function () { ScrollTrigger.refresh(); }, 1200);
  }
})();
