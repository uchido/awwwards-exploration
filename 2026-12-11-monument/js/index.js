/* Monument — static clone interactions.
   Vanilla JS + GSAP/ScrollTrigger (CDN, optional). */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var body = doc.body;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGSAP = !!window.gsap;
  var hasST = !!(window.gsap && window.ScrollTrigger);

  if (hasST) window.gsap.registerPlugin(window.ScrollTrigger);

  function num(el, prop, fallback) {
    var v = el ? parseFloat(window.getComputedStyle(el).getPropertyValue(prop)) : NaN;
    return isNaN(v) ? fallback : v;
  }

  function rect(el) { return el ? el.getBoundingClientRect() : { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 }; }

  function scrollToEl(sel) {
    var el = typeof sel === "string" ? $(sel) : sel;
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
  }

  /* ------------------------------------------------------------------ */
  /* Viewport units + geometry used by the original clip paths          */
  /* ------------------------------------------------------------------ */
  function setViewportVars() {
    body.style.setProperty("--svh", doc.documentElement.clientHeight + "px");
    body.style.setProperty("--dvh", window.innerHeight + "px");
  }

  function layoutGeometry() {
    var hero = $(".hero");
    var heroWrapper = $(".hero__wrapper");
    var titleWrapper = $(".hero__content__title-wrapper");
    var arrow = $(".hero__content__arrow");
    var texts = $(".hero__content__texts");
    if (hero && heroWrapper && titleWrapper && texts) {
      var wr = rect(heroWrapper);
      var tw = rect(titleWrapper);
      var ar = rect(arrow);
      var tr = rect(texts);
      hero.style.setProperty("--title-y", (tw.bottom - wr.top - ar.height) + "px");
      hero.style.setProperty("--text-y", (tr.top - wr.top) + "px");
    }

    var about = $(".about");
    var aboutContent = $(".about__content");
    var aboutTop = $(".about__top");
    var aboutBox = $(".about__box");
    var team = $(".team");
    if (about && aboutContent && aboutTop && aboutBox) {
      var cr = rect(aboutContent);
      var tp = rect(aboutTop);
      var bx = rect(aboutBox);
      var originY = cr.height ? ((tp.bottom - bx.top - 1) / cr.height * 100) : 0;
      about.style.setProperty("--top-width", tp.width + "px");
      about.style.setProperty("--origin-x", (tp.left - cr.left) + "px");
      about.style.setProperty("--origin-y", originY + "%");
    }

  }

  setViewportVars();
  layoutGeometry();

  var resizeTimer;
  window.addEventListener("resize", function () {
    setViewportVars();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      layoutGeometry();
      if (hasST) window.ScrollTrigger.refresh();
    }, 120);
  });

  /* ------------------------------------------------------------------ */
  /* Hero entry                                                          */
  /* ------------------------------------------------------------------ */
  if (hasGSAP && !reduced) {
    var intro = window.gsap.timeline({ delay: 0.15 });
    intro
      .from(".hero__content__title", { yPercent: 24, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.08 }, 0)
      .from(".hero__content__arrow", { opacity: 0, scale: 0.75, duration: 0.8, ease: "power3.out" }, "-=0.55")
      .from(".hero .timezone-bar", { opacity: 0, duration: 0.7 }, "-=0.65")
      .from(".hero__bg", { scale: 1.08, duration: 2.1, ease: "power2.out" }, 0)
      .from(".navbar__togglebar", { xPercent: -110, opacity: 0, duration: 0.8, ease: "power3.out" }, 0);
  }

  /* ------------------------------------------------------------------ */
  /* Section scroll choreography                                        */
  /* ------------------------------------------------------------------ */
  function sectionTrigger(section, sticky, spacing, extra) {
    var cfg = {
      trigger: section,
      start: "top top",
      end: function () { return "top+=" + (sticky.clientHeight * spacing) + " bottom"; },
      scrub: true,
      invalidateOnRefresh: true
    };
    if (extra) {
      Object.keys(extra).forEach(function (k) { cfg[k] = extra[k]; });
    }
    return cfg;
  }

  function buildHero() {
    var section = $(".hero");
    var sticky = $(".hero__wrapper", section);
    var titles = $$(".hero__content__title", section);
    var arrows = $$(".hero__content__arrow", section);
    var texts = $$(".hero__content__texts", section);
    if (!section || !sticky || !hasST) return;
    var spacing = num(section, "--pin-spacing", 2.25);
    var pin = num(section, "--pin", 2.25);
    var tl = window.gsap.timeline({ scrollTrigger: sectionTrigger(section, sticky, spacing) });
    tl.fromTo(section, { "--red-mask-progress": 1 }, { "--red-mask-progress": 0, duration: 2, ease: "power1.out" }, 0)
      .fromTo(section, { "--orange-mask-progress": 0, "--p": 1 }, { "--orange-mask-progress": 1, "--p": 0, duration: 2, ease: "power1.out" }, 0)
      .fromTo(titles, { "--y": 0, "--r": "0deg" }, {
        "--y": function () { return -rect(sticky).height * 0.55; },
        "--r": "-2deg", duration: 1.75, ease: "power2.inOut"
      }, 0)
      .fromTo(arrows, { "--x": 0 }, { "--x": function () { return window.innerWidth; }, duration: 1.75, ease: "power2.inOut" }, 0)
      .fromTo(texts, { "--xy": "0%" }, { "--xy": "-50%", duration: 2, ease: "power2.inOut" }, 0);

    /* secondary exit timeline */
    window.gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: function () { return "top+=" + (sticky.clientHeight * spacing) + " bottom-=50%"; },
        end: function () { return "+=" + (100 * (pin - 0.5)) + "%"; },
        scrub: true,
        invalidateOnRefresh: true
      }
    }).fromTo($(".hero__bg", section), { xPercent: 0 }, { xPercent: -10, duration: 2, ease: "power1.in" }, 0.1);
  }

  function buildClients() {
    var section = $(".clients");
    if (!section || !hasST) return;
    var sticky = $(".clients__wrapper", section);
    var title = $(".clients__title-wrapper__title", section);
    var copyright = $(".clients__title-wrapper__copyright", section);
    var titleWrapper = $(".clients__title-wrapper", section);
    var texts = $(".clients__texts", section);
    var swiper = $(".clients__logos__swiper", section);
    var wrapper = $(".clients__logos__swiper__wrapper", section);
    var workBt = $(".clients__see-work-bt", section);
    if (!sticky || !title || !wrapper) return;

    /* Repeat the logo strip so the pinned marquee never runs dry. */
    if (swiper && wrapper && wrapper.children.length) {
      var originals = Array.prototype.slice.call(wrapper.children);
      originals.forEach(function (slide) {
        var clone = slide.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        wrapper.appendChild(clone);
      });
    }

    var spacing = num(section, "--pin-spacing", 4.5);
    var pin = num(section, "--pin", 2);
    var tl = window.gsap.timeline({ scrollTrigger: sectionTrigger(section, sticky, spacing) });
    tl.fromTo(section, { "--x1": "100%" }, { "--x1": "0%", duration: 1, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--x2": "100%" }, { "--x2": "0%", duration: 1.2, ease: "power3.inOut" }, 0)
      .fromTo(title, { x: function () { return window.innerWidth - rect(titleWrapper).left; } }, { x: 0, duration: 1.15, ease: "power2.inOut" }, 0)
      .fromTo(copyright, { x: function () { return window.innerWidth - rect(titleWrapper).left; } }, { x: 0, duration: 1.15, ease: "power2.inOut" }, 0)
      .fromTo(wrapper, { x: function () { return swiper.clientWidth; } }, {
        x: function () { return -(wrapper.scrollWidth - swiper.clientWidth); },
        duration: 2, delay: 0.5, ease: "power2.out"
      }, 0)
      .fromTo(texts, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, delay: 1.25, ease: "power2.out" }, 0);

    if (workBt) {
      tl.fromTo(workBt, { "--x": function () { return window.innerWidth - rect(workBt).left + swiper.clientWidth * 0.25; } }, { "--x": 0, duration: 1.25, delay: 1.25, ease: "power2.inOut" }, 0);
    }

    window.gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: function () { return "top+=" + (sticky.clientHeight * spacing) + " bottom-=50%"; },
        end: function () { return "+=" + (100 * (pin - 0.5)) + "%"; },
        scrub: true,
        invalidateOnRefresh: true
      }
    }).fromTo($(".clients__content", section), { scale: 1, yPercent: 0 }, { scale: 0.85, yPercent: -40, duration: 2, ease: "power2.in" }, 0);
  }

  function buildAbout() {
    var section = $(".about");
    if (!section || !hasST) return;
    var sticky = $(".about__wrapper", section);
    var content = $(".about__content", section);
    var bg = $(".about__bg", section);
    var layers = $$(".about__bg img", section);
    var box = $(".about__box", section);
    var left = $(".about__left", section);
    var title = $(".about__title", section);
    var subtitle = $(".about__subtitle", section);
    var aboutBt = $(".about__see-about-bt", section);
    var copyright = $(".about__article__copyright", section);
    var text = $(".about__article__text", section);
    if (!sticky || !content) return;
    var spacing = num(section, "--pin-spacing", 4.1);
    var pin = num(section, "--pin", 2);
    var tl = window.gsap.timeline({ scrollTrigger: sectionTrigger(section, sticky, spacing) });
    tl.fromTo(section, { background: "rgba(2,2,2,0)" }, { background: "rgba(2,2,2,.75)", duration: 2, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--y1": "100%" }, { "--y1": "0%", duration: 1.1, delay: 0.9, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--x2": "27.7%" }, { "--x2": "10%", duration: 2, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--y2": "100%" }, { "--y2": "0%", duration: 1.35, delay: 0.65, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--x3": "92.7%" }, { "--x3": "75%", duration: 2, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--y3": "100%" }, { "--y3": "0%", duration: 2, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--y4": "100%" }, { "--y4": "0%", duration: 1.75, delay: 0.25, ease: "power2.inOut" }, 0)
      .fromTo(bg, { yPercent: 0 }, { yPercent: -6.5, duration: 2, delay: 1.65, ease: "power2.inOut" }, 0)
      .fromTo(left, { "--p": 0 }, { "--p": 1, duration: 1.75, delay: 1.75, ease: "power2.inOut" }, 0)
      .fromTo(box, { "--p": 0 }, { "--p": 1, duration: 1.75, delay: 1.75, ease: "power2.inOut" }, 0)
      .fromTo(title, { "--r": "-3deg" }, { "--r": "0deg", duration: 1.15, delay: 2.35, ease: "power2.out" }, 0)
      .fromTo(subtitle, { "--r": "3deg" }, { "--r": "0deg", duration: 1.15, delay: 2.35, ease: "power2.out" }, 0);

    if (aboutBt) tl.fromTo(aboutBt, { "--y": function () { return cardHeight(sticky, content, aboutBt); } }, { "--y": 0, duration: 0.9, delay: 2.75, ease: "power2.out" }, 0);
    if (copyright) tl.fromTo(copyright, { "--y": function () { return cardHeight(sticky, content, copyright); } }, { "--y": 0, duration: 1.15, delay: 2.05, ease: "power2.out" }, 0);
    if (text) tl.fromTo(text, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.15, delay: 2.15, ease: "power2.out" }, 0);

    layers.forEach(function (layer, i) {
      tl.fromTo(layer, { yPercent: 10 + Math.pow(2.5, layers.length - i) }, { yPercent: 0, duration: 2.7, ease: "power3.inOut" }, 0);
    });

    window.gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: function () { return "top+=" + (sticky.clientHeight * spacing) + " bottom-=50%"; },
        end: function () { return "+=" + (100 * (pin - 0.5)) + "%"; },
        scrub: true,
        invalidateOnRefresh: true
      }
    })
      .fromTo(box, { yPercent: 0 }, { yPercent: 30, duration: 2, delay: 0.5, ease: "power2.inOut" }, 0)
      .fromTo(layers, { yPercent: 0 }, { yPercent: 7, duration: 2.5, ease: "power3.inOut" }, 0);
  }

  function cardHeight(sticky, content, el) {
    var sr = rect(sticky);
    return Math.max(0, sr.height - (rect(el).top - sr.top));
  }

  function buildTeam() {
    var section = $(".team");
    if (!section || !hasST) return;
    var content = $(".team__content", section);
    var title = $(".team__title", section);
    var list = $(".team__list", section);
    if (!content) return;
    var startSpacing = num(section, "--start-spacing", 2.625);
    var built = false;
    function buildTimeline() {
      if (built) return;
      built = true;
      var aboutContent = $(".about__content");
      var aboutTop = $(".about__top");
      var aboutBox = $(".about__box");
      if (aboutContent && aboutTop && aboutBox) {
        var cr = rect(aboutContent);
        var tp = rect(aboutTop);
        var bx = rect(aboutBox);
        var originY = cr.height ? ((tp.bottom - bx.top - 1) / cr.height * 100) : 0;
        section.style.setProperty("--origin-y", originY + "%");
      }
      var tl = window.gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: function () { return "top+=" + (content.clientHeight * startSpacing) + " bottom"; },
          scrub: true,
          invalidateOnRefresh: true
        }
      });
      tl.fromTo(section, { "--y1": 1 }, { "--y1": 0, duration: 1.5, delay: 0.5, ease: "power2.inOut" }, 0)
        .fromTo(section, { "--x2": "45.6%", "--y2": 1 }, { "--x2": "35%", "--y2": 0, duration: 2, ease: "power2.inOut" }, 0)
        .fromTo(section, { "--y3": 1 }, { "--y3": 0, duration: 1.8, delay: 0.2, ease: "power2.inOut" }, 0)
        .fromTo(section, { "--y4": 0 }, { "--y4": 1, duration: 1.3, delay: 0.7, ease: "power2.inOut" }, 0)
        .fromTo(section, { "--x5": "43%", "--y5": 0 }, { "--x5": "30%", "--y5": 1, duration: 2, ease: "power2.inOut" }, 0)
        .fromTo(section, { "--y6": 0 }, { "--y6": 1, duration: 1.7, delay: 0.3, ease: "power2.inOut" }, 0)
        .fromTo(section, { "--start": 1 }, { "--start": 0, duration: 1.5, delay: 0.5, ease: "power2.inOut" }, 0);
      if (title) tl.fromTo(title, { scale: 0.85 }, { scale: 1, duration: 2, ease: "power2.inOut" }, 0);

      if (list) {
        window.gsap.fromTo(list, { y: 0 }, {
          y: function () { return -Math.max(0, list.scrollHeight - window.innerHeight * 0.55); },
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true
          }
        });
      }

      /* team portrait follows the row nearest the middle of the viewport */
      var place = $(".team__place__images", section);
      var items = $$(".team__list__item", section);
      var placeImgs = [];
      if (place) {
        items.forEach(function (item, i) {
          var img = $("img", item);
          if (!img) return;
          var clone = img.cloneNode(true);
          clone.alt = "";
          clone.setAttribute("aria-hidden", "true");
          clone.dataset.index = String(i);
          place.appendChild(clone);
          placeImgs.push(clone);
        });
        var activePortrait = function () {
          var mid = window.innerHeight * 0.5;
          var best = 0;
          var dist = Infinity;
          items.forEach(function (item, i) {
            var r = rect(item);
            var d = Math.abs(r.top + r.height / 2 - mid);
            if (d < dist) { dist = d; best = i; }
          });
          placeImgs.forEach(function (img, i) { img.classList.toggle("is-active", i === best); });
        };
        window.addEventListener("scroll", activePortrait, { passive: true });
        activePortrait();
      }
    }

    if (rect(section).top < window.innerHeight) {
      buildTimeline();
    } else {
      window.ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        once: true,
        onEnter: buildTimeline
      });
    }
  }

  function buildStories() {
    var section = $(".stories");
    if (!section || !hasST) return;
    var sticky = $(".stories__wrapper", section);
    var content = $(".stories__content", section);
    var top = $(".stories__top", section);
    var titleWrapper = $(".stories__title-wrapper", section);
    var spans = $$(".stories__title span", section);
    var eye = $(".stories__eye", section);
    var left = $(".stories__left", section);
    var pressBt = $(".stories__press-bt", section);
    var slideWrappers = $$(".stories__swiper__slide-wrapper", section);
    if (!sticky || !content) return;
    var spacing = num(section, "--pin-spacing", 2.87);
    var pin = num(section, "--pin", 2.25);
    var tl = window.gsap.timeline({ scrollTrigger: sectionTrigger(section, sticky, spacing) });
    tl.fromTo(section, { background: "rgba(2,2,2,0)" }, { background: "rgba(2,2,2,.75)", duration: 2, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--y1": "100%" }, { "--y1": "0%", duration: 2, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--x2": "25%", "--y2": "100%" }, { "--x2": "25%", "--y2": "0%", duration: 2, ease: "power3.inOut" }, 0)
      .fromTo(section, { "--x3": "50%", "--y3": "100%" }, { "--x3": "50%", "--y3": "0%", duration: 1.6, delay: 0.4, ease: "power3.inOut" }, 0)
      .fromTo(section, { "--x4": "75%", "--y4": "100%" }, { "--x4": "75%", "--y4": "0%", duration: 1.4, delay: 0.6, ease: "power3.inOut" }, 0)
      .fromTo(section, { "--y5": "100%" }, { "--y5": "0%", duration: 1.1, delay: 0.9, ease: "power2.inOut" }, 0);
    if (left) tl.fromTo(left, { "--p": 0 }, { "--p": 1, duration: 1.75, delay: 0.2, ease: "power3.inOut" }, 0);
    if (top) tl.fromTo(top, { "--p": 0 }, { "--p": 1, duration: 1.7, delay: 0.65, ease: "power2.inOut" }, 0);
    if (pressBt) tl.fromTo(pressBt, { "--y": function () { return cardHeight(sticky, content, pressBt); } }, { "--y": 0, duration: 1, delay: 1.15, ease: "power2.out" }, 0);
    var titleTargets = spans.concat(eye ? [eye] : []);
    if (titleTargets.length) {
      tl.fromTo(titleTargets, { y: function () { return -0.65 * rect(titleWrapper).height; }, rotate: -5 }, { y: 0, rotate: 0, duration: 1.25, delay: 0.6, ease: "power2.out", stagger: -0.15 }, 0);
    }
    slideWrappers.forEach(function (el, i) {
      tl.fromTo(el, { xPercent: 150 }, { xPercent: 0, duration: 1.5, delay: 0.65 + Math.min(i / 5, 0.4), ease: "power2.out" }, 0);
    });

    window.gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: function () { return "top+=" + (sticky.clientHeight * spacing) + " bottom-=50%"; },
        end: function () { return "+=" + (100 * (pin - 0.5)) + "%"; },
        scrub: true,
        invalidateOnRefresh: true
      }
    }).fromTo(content, { yPercent: 0, scale: 1 }, { yPercent: -40, scale: 0.85, duration: 2, ease: "power2.in" }, 0);
  }

  function buildContact() {
    var section = $(".contact");
    if (!section || !hasST) return;
    var sticky = $(".contact__wrapper", section);
    var content = $(".contact__main-content", section);
    var items = $$(".contact__item", section);
    if (!sticky || !content) return;
    var spacing = num(section, "--pin-spacing", 2.25);
    var pin = num(section, "--pin", 1.75);
    var tl = window.gsap.timeline({ scrollTrigger: sectionTrigger(section, sticky, spacing) });
    tl.fromTo(section, { background: "rgba(2,2,2,0)" }, { background: "rgba(2,2,2,.75)", duration: 2, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--y1": "100%" }, { "--y1": "0%", duration: 2, ease: "power2.inOut" }, 0);
    items.forEach(function (item) {
      tl.fromTo(item, { "--y": function () { return Math.max(0, rect(sticky).height - (rect(item).top - rect(sticky).top)); } }, { "--y": 0, duration: 2, ease: "power2.inOut" }, 0);
    });

    window.gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: function () { return "top+=" + (sticky.clientHeight * spacing) + " bottom-=50%"; },
        end: function () { return "+=" + (100 * (pin - 0.5)) + "%"; },
        scrub: true,
        invalidateOnRefresh: true
      }
    }).fromTo(content, { yPercent: 0, rotate: 0, scale: 1 }, { yPercent: -40, rotate: 0, scale: 0.85, duration: 2, ease: "power2.in" }, 0);
  }

  function buildFooter() {
    var section = $(".footer");
    if (!section || !hasST) return;
    var wrapper = $(".footer__main-wrapper", section);
    var top = $(".footer__top", section);
    var topWrapper = $(".footer__top-wrapper", section);
    var logo = $(".footer__logo", section);
    var mail = $(".footer__mail", section);
    var copyright = $(".footer__copyright", section);
    if (!wrapper) return;
    var spacing = num(section, "--pin-spacing", 2.25);
    var tl = window.gsap.timeline({ scrollTrigger: sectionTrigger(section, wrapper, spacing) });
    tl.fromTo(section, { background: "rgba(2,2,2,0)" }, { background: "rgba(2,2,2,.85)", duration: 2, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--y1": "100%" }, { "--y1": "0%", duration: 2, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--y2": "100%" }, { "--y2": "0%", duration: 2, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--y3": "100%" }, { "--y3": "0%", duration: 2, ease: "power2.inOut" }, 0)
      .fromTo(section, { "--y4": "100%" }, { "--y4": "0%", duration: 2, ease: "power2.inOut" }, 0);
    if (logo) tl.fromTo(logo, { y: function () { return wrapper.clientHeight - rect(top).top + rect(wrapper).top; } }, { y: 0, duration: 1.5, delay: 0.5, ease: "power2.inOut" }, 0);
    if (topWrapper) tl.fromTo(topWrapper, { y: function () { return 1.1 * wrapper.clientHeight; } }, { y: 0, duration: 1.5, delay: 0.5, ease: "power2.inOut" }, 0);
    if (mail) tl.fromTo(mail, { y: function () { return 0.5 * wrapper.clientHeight; } }, { y: 0, duration: 1.5, delay: 0.5, ease: "power2.inOut" }, 0);
    if (copyright) tl.fromTo(copyright, { y: function () { return wrapper.clientHeight - 1.2 * rect(top).height; } }, { y: 0, duration: 1.5, delay: 0.5, ease: "power2.inOut" }, 0);
  }

  if (hasST && !reduced) {
    buildHero();
    buildClients();
    buildAbout();
    buildTeam();
    buildStories();
    buildContact();
    buildFooter();
  } else {
    root.classList.add("no-anim");
  }

  /* ------------------------------------------------------------------ */
  /* Navbar                                                              */
  /* ------------------------------------------------------------------ */
  var nav = $(".navbar");
  var navWrapper = $(".navbar__wrapper");
  var navToggle = $(".navbar__togglebar__toggle");
  var navHamburger = $(".navbar__togglebar__hamburguer");
  var navX = $(".navbar__togglebar__x");
  var navBg = $(".navbar__bg");
  var navOpen = false;
  var navTl = null;

  function navPanelVars(to) {
    return {
      "--x1": to, "--x2": to, "--x3": to, "--x4": to,
      duration: 0.7, ease: "power3.inOut", stagger: 0.035
    };
  }

  function openNav() {
    if (!navWrapper || !navToggle || navOpen) return;
    navOpen = true;
    navWrapper.classList.remove("hide");
    navToggle.setAttribute("aria-expanded", "true");
    if (navHamburger) navHamburger.classList.add("hide");
    if (navX) navX.classList.remove("hide");
    if (hasGSAP) {
      var boxes = $$(".navbar__box__wrapper", navWrapper);
      if (navTl) navTl.kill();
      navTl = window.gsap.timeline();
      boxes.forEach(function (box, i) {
        navTl.fromTo(box, { "--x1": "0%", "--x2": "0%", "--x3": "0%", "--x4": "0%" }, navPanelVars("100%"), i * 0.06);
      });
      navTl.fromTo($$(".navbar__link", navWrapper), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: "power2.out" }, 0.25);
    } else {
      $$(".navbar__box__wrapper", navWrapper).forEach(function (box) {
        box.style.setProperty("--x1", "100%");
        box.style.setProperty("--x2", "100%");
        box.style.setProperty("--x3", "100%");
        box.style.setProperty("--x4", "100%");
      });
    }
  }

  function closeNav() {
    if (!navWrapper || !navOpen) return;
    navOpen = false;
    navToggle.setAttribute("aria-expanded", "false");
    if (navHamburger) navHamburger.classList.remove("hide");
    if (navX) navX.classList.add("hide");
    var boxes = $$(".navbar__box__wrapper", navWrapper);
    if (hasGSAP) {
      if (navTl) navTl.kill();
      navTl = window.gsap.timeline({
        onComplete: function () { navWrapper.classList.add("hide"); }
      });
      boxes.forEach(function (box, i) {
        navTl.to(box, { "--x1": "0%", "--x2": "0%", "--x3": "0%", "--x4": "0%", duration: 0.55, ease: "power3.inOut" }, i * 0.04);
      });
      navTl.to($$(".navbar__link", navWrapper), { opacity: 0, y: -12, duration: 0.3, stagger: 0.02 }, 0);
    } else {
      navWrapper.classList.add("hide");
    }
  }

  if (navToggle) {
    navToggle.setAttribute("role", "button");
    navToggle.setAttribute("tabindex", "0");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.addEventListener("click", function () {
      if (navOpen) closeNav(); else openNav();
    });
  }
  if (navToggle) navToggle.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); navToggle.click(); }
  });
  if (navBg) navBg.addEventListener("click", closeNav);
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape") closeNav(); });

  /* ------------------------------------------------------------------ */
  /* Internal anchors                                                    */
  /* ------------------------------------------------------------------ */
  doc.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    var href = a.getAttribute("href");
    if (!href) return;
    if (href.charAt(0) === "#") {
      if (href.length > 1) {
        e.preventDefault();
        scrollToEl(href);
        closeNav();
      }
      return;
    }
    var internal = {
      "/": "#home", "/work": "#clients", "/work/": "#clients",
      "/about": "#about", "/about/": "#about", "/team": "#team", "/team/": "#team",
      "/casting": "#contact", "/casting/": "#contact", "/press": "#stories", "/press/": "#stories",
      "/privacy-policy": "#footer"
    };
    if (a.hasAttribute("data-router") || /^https?:\/\/monument\.tv\//.test(href)) {
      try {
        var path = new URL(href, location.href).pathname.replace(/\/index\.html$/, "/");
        if (internal[path]) {
          e.preventDefault();
          scrollToEl(internal[path]);
          closeNav();
        }
      } catch (err) { /* ignore */ }
    }
  });

  /* ------------------------------------------------------------------ */
  /* Contact accordion + forms                                           */
  /* ------------------------------------------------------------------ */
  var contactItems = $$(".contact__item");
  var contactForms = $(".contact-forms");
  var activeItem = null;

  function setCss(el, vars) {
    Object.keys(vars).forEach(function (k) { el.style.setProperty(k, vars[k]); });
  }

  function closeItem(item) {
    if (!item) return;
    var section = $(".contact");
    item.classList.remove("contact__item--expanded");
    if (section) section.classList.remove("contact--has-expanded");
    if (hasGSAP) {
      window.gsap.to(item, { "--open-progress": 0, duration: 0.45, ease: "power3.inOut" });
    } else {
      item.style.setProperty("--open-progress", "0");
    }
    if (activeItem === item) activeItem = null;
  }

  function openItem(item) {
    if (!item) return;
    if (activeItem && activeItem !== item) closeItem(activeItem);
    activeItem = item;
    var section = $(".contact");
    var contentWrapper = $(".contact__content__wrapper", item);
    var title = $(".contact__content > .contact__title", item);
    var titleH = title ? title.getBoundingClientRect().height : 0;
    var contentH = contentWrapper ? contentWrapper.scrollHeight : 0;
    if (section) {
      section.classList.add("contact--has-expanded");
      setCss(section, {
        "--title-height": titleH + "px",
        "--content-wrapper-height": contentH + "px"
      });
    }
    item.classList.add("contact__item--expanded");
    if (hasGSAP) {
      window.gsap.to(item, { "--open-progress": 1, duration: 0.5, ease: "power3.inOut" });
    } else {
      item.style.setProperty("--open-progress", "1");
    }
  }

  contactItems.forEach(function (item, index) {
    item.addEventListener("click", function (e) {
      if (e.target.closest(".rect-bt")) return;
      if (item === activeItem) closeItem(item); else openItem(item);
    });
    var bt = $(".contact__bt", item);
    if (bt && contactForms) {
      bt.addEventListener("click", function (e) {
        e.stopPropagation();
        openContactForm(index % 3);
      });
    }
  });

  function openContactForm(index) {
    if (!contactForms) return;
    contactForms.classList.remove("hide");
    contactForms.classList.add("is-open");
    var forms = $$(".contact-forms__form", contactForms);
    forms.forEach(function (form, i) { form.classList.toggle("hide", i !== index); });
    var first = $("input, textarea", forms[index]);
    if (first) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (err) {} }, 350);
  }

  function closeContactForm() {
    if (!contactForms) return;
    contactForms.classList.remove("is-open");
    setTimeout(function () { contactForms.classList.add("hide"); }, 350);
  }

  if (contactForms) {
    var cfBg = $(".contact-forms__bg", contactForms);
    var cfClose = $(".contact-forms__close", contactForms);
    if (cfBg) cfBg.addEventListener("click", closeContactForm);
    if (cfClose) cfClose.addEventListener("click", closeContactForm);
    $$(".contact-forms__form__send", contactForms).forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var form = btn.closest(".contact-forms__form");
        var wrapper = form ? $(".contact-forms__form__wrapper", form) : null;
        if (wrapper) {
          wrapper.style.transition = "opacity .3s ease";
          wrapper.style.opacity = "0";
          setTimeout(function () { closeContactForm(); wrapper.style.opacity = ""; }, 500);
        } else {
          closeContactForm();
        }
      });
    });
    $$(".contact-forms__form form", contactForms).forEach(function (f) {
      f.addEventListener("submit", function (e) { e.preventDefault(); });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Cookie consent                                                      */
  /* ------------------------------------------------------------------ */
  var consent = $(".cookieconsent");
  var consentStorage = "monument-cookie-consent";

  function readConsent() {
    try { return window.localStorage.getItem(consentStorage); } catch (err) { return null; }
  }

  function saveConsent(value) {
    try { window.localStorage.setItem(consentStorage, value); } catch (err) {}
  }

  function hideConsent() {
    if (!consent) return;
    consent.classList.remove("is-visible");
    consent.classList.add("is-hidden");
    setTimeout(function () { consent.classList.add("hide"); }, 900);
  }

  if (consent) {
    var prefs = $(".cookieconsent__prefs", consent);
    var main = $(".cookieconsent__main", consent);
    var manage = $(".manage-prefs-bt", consent);
    var closePrefs = $(".cookieconsent__close", consent);
    var acceptAll = $$(".accept-all-bt", consent);
    var decline = $$(".decline-bt", consent);
    var save = $(".save-bt", consent);

    if (!readConsent()) {
      setTimeout(function () { consent.classList.add("is-visible"); }, 1300);
    } else {
      consent.classList.add("hide");
    }

    if (manage && prefs && main) {
      manage.addEventListener("click", function () {
        prefs.classList.remove("hide");
        prefs.classList.add("is-open");
        main.classList.add("hide");
      });
    }
    if (closePrefs && prefs && main) {
      closePrefs.addEventListener("click", function () {
        prefs.classList.add("hide");
        prefs.classList.remove("is-open");
        main.classList.remove("hide");
      });
    }
    acceptAll.forEach(function (btn) {
      btn.addEventListener("click", function () { saveConsent("all"); hideConsent(); });
    });
    decline.forEach(function (btn) {
      btn.addEventListener("click", function () { saveConsent("essential"); hideConsent(); });
    });
    if (save) save.addEventListener("click", function () { saveConsent("saved"); hideConsent(); });

    $$(".cookieconsent__item", consent).forEach(function (item) {
      var sw = $("[data-component=switch-button]", item);
      if (sw && !sw.classList.contains("active")) {
        sw.addEventListener("click", function () { sw.classList.toggle("active"); });
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Timezone clocks                                                     */
  /* ------------------------------------------------------------------ */
  var timeFmt;
  try { timeFmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Denver", hour: "2-digit", minute: "2-digit", hour12: true }); } catch (err) {}
  function tick() {
    if (!timeFmt) return;
    var t = timeFmt.format(new Date()).replace(/\s/g, " ");
    $$(".timezone-bar .hour").forEach(function (el) { el.textContent = t; });
  }
  tick();
  setInterval(tick, 30000);

  /* ------------------------------------------------------------------ */
  /* Hero video / custom cursor                                          */
  /* ------------------------------------------------------------------ */
  var video = $(".hero__bg video");
  var cursor = $(".cursor");
  var pointerX = window.innerWidth / 2;
  var pointerY = window.innerHeight / 2;

  function moveCursor(x, y) {
    pointerX = x; pointerY = y;
    if (!cursor) return;
    if (hasGSAP) {
      window.gsap.to(cursor, { x: x, y: y, duration: 0.16, ease: "power2.out", overwrite: true });
    } else {
      cursor.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    }
  }

  function cursorState(state) {
    if (!cursor) return;
    cursor.classList.remove("play", "pause", "drag", "close", "show");
    if (state) {
      cursor.classList.add("show", state);
    }
  }

  doc.addEventListener("pointermove", function (e) {
    moveCursor(e.clientX, e.clientY);
    var target = e.target.closest ? e.target.closest("[data-cursor]") : null;
    if (target) {
      var c = target.getAttribute("data-cursor");
      if (c === "play") cursorState(video && video.paused ? "play" : "pause");
      else cursorState(c === "drag" || c === "close" ? c : null);
    } else {
      cursorState(null);
    }
  }, { passive: true });

  if (video) {
    var hero = $(".hero");
    if (hero) {
      hero.setAttribute("data-cursor", "play");
      hero.addEventListener("click", function (e) {
        if (e.target.closest("a, button, .navbar, .timezone-bar")) return;
        if (video.paused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
        else video.pause();
        cursorState(video.paused ? "play" : "pause");
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Story / card drag scrolling                                         */
  /* ------------------------------------------------------------------ */
  $$(".stories__swiper").forEach(function (el) {
    var down = false, startX = 0, startLeft = 0;
    el.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      down = true;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.setPointerCapture && el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    });
    el.addEventListener("pointermove", function (e) {
      if (!down) return;
      el.scrollLeft = startLeft - (e.clientX - startX);
    });
    function up() { down = false; el.style.cursor = ""; }
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", up);
  });

  /* ------------------------------------------------------------------ */
  /* Footer vector grid                                                  */
  /* ------------------------------------------------------------------ */
  var canvas = $('canvas[data-component="vector-grid"]');
  if (canvas) {
    var ctx = canvas.getContext("2d");
    var footer = $(".footer");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var active = false;
    var mx = 0.5, my = 0.5;
    var color = canvas.getAttribute("data-color") || "rgba(238, 227, 209, .3)";

    function sizeCanvas() {
      if (!canvas.parentElement) return;
      var r = rect(canvas);
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
    }

    function draw() {
      if (!active) return;
      var w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = color;
      ctx.lineWidth = dpr * 0.5;
      var cols = 18, rows = 10, i, j;
      for (i = 0; i <= cols; i++) {
        ctx.beginPath();
        for (j = 0; j <= rows; j++) {
          var x = (i / cols) * w;
          var y = (j / rows) * h;
          var dx = (i / cols - mx) * 28 * dpr;
          var dy = (j / rows - my) * 20 * dpr;
          var len = Math.sqrt(dx * dx + dy * dy) || 1;
          var push = Math.max(0, 80 * dpr - len) * 0.25;
          x += (dx / len) * push;
          y += (dy / len) * push;
          if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      for (j = 0; j <= rows; j++) {
        ctx.beginPath();
        for (i = 0; i <= cols; i++) {
          var x2 = (i / cols) * w;
          var y2 = (j / rows) * h;
          var dx2 = (i / cols - mx) * 28 * dpr;
          var dy2 = (j / rows - my) * 20 * dpr;
          var len2 = Math.sqrt(dx2 * dx2 + dy2 * dy2) || 1;
          var push2 = Math.max(0, 80 * dpr - len2) * 0.25;
          x2 += (dx2 / len2) * push2;
          y2 += (dy2 / len2) * push2;
          if (i === 0) ctx.moveTo(x2, y2); else ctx.lineTo(x2, y2);
        }
        ctx.stroke();
      }
      window.requestAnimationFrame(draw);
    }

    if (footer && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var now = entry.isIntersecting;
          if (now && !active) { active = true; sizeCanvas(); draw(); }
          if (!now) active = false;
        });
      }, { rootMargin: "200px" }).observe(footer);
    }
    window.addEventListener("resize", sizeCanvas);
    footer && footer.addEventListener("pointermove", function (e) {
      var r = rect(footer);
      mx = (e.clientX - r.left) / r.width;
      my = (e.clientY - r.top) / r.height;
    });
  }

  /* ------------------------------------------------------------------ */
  /* First-load reset + fallback if libraries failed to load             */
  /* ------------------------------------------------------------------ */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (hasST) {
    window.addEventListener("load", function () {
      setTimeout(function () { window.ScrollTrigger.refresh(); }, 200);
    });
  } else {
    root.classList.add("no-anim");
  }
})();
