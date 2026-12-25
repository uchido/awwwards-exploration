/*! -------------------------------------------------
   Surya Aditya — Static Clone
   GSAP + ScrollTrigger initialization
   ------------------------------------------------- */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // GSAP core is loaded via CDN; extend as needed
  const { gsap } = window;
  const { ScrollTrigger } = window;

  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ------------------------------------------------
     Preloader animation
     ---------------------------------------------- */
  const lo = document.getElementById("lo");
  const loPr = document.getElementById("lo-pr");
  const loMark = document.getElementById("lo-mark");
  const loMarkSvg = document.getElementById("lo-mark-svg");

  if (lo && loPr && loMark) {
    // Simulate progress bar growth
    gsap.fromTo(
      loPr.firstElementChild || loPr,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.5,
        ease: "power2.in",
        onComplete: function () {
          // Hide preloader after progress fills
          if (lo) {
            lo.style.opacity = "0";
            lo.style.pointerEvents = "none";
            setTimeout(() => {
              if (lo.parentNode) lo.parentNode.removeChild(lo);
            }, 350);
          }
        },
      }
    );

    // Logo animate-out (scale down & fade)
    gsap.fromTo(
      loMark,
      { scale: 1, opacity: 1 },
      {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: "power2.in",
        delay: 0.5,
      }
    );

    // SVG path reveal during load
    if (loMarkSvg) {
      const paths = loMarkSvg.querySelectorAll("path, rect");
      gsap.fromTo(
        paths,
        { strokeDasharray: "none", opacity: 0 },
        {
          duration: 1.2,
          stagger: 0.08,
          ease: "power2.out",
          onComplete: function () {
            paths.forEach((p) => {
              p.style.strokeDasharray = "";
              p.style.strokeDashoffset = "";
            });
          },
        }
      );
    }
  }

  /* ------------------------------------------------
     Hero section reveal & nav scroll
     ---------------------------------------------- */
  const hoHe = document.getElementById("ho-he");
  if (hoHe && ScrollTrigger) {
    ScrollTrigger.create({
      trigger: hoHe,
      start: "top top",
      end: "bottom bottom",
      onEnter: function () {
        html = document.documentElement;
        html.classList.add("list-intro");
        html.classList.add("gpu-pending");
      },
      onLeave: function () {
        html = document.documentElement;
        html.classList.remove("list-intro");
      },
      onLeaveBack: function () {
        html = document.documentElement;
        html.classList.add("list-intro");
      },
    });
  }

  /* ------------------------------------------------
     Project grid hover & reveal
     ---------------------------------------------- */
  const projectLinks = document.querySelectorAll("#ho-wo-l a.ho-wo-r");
  projectLinks.forEach((link) => {
    link.addEventListener("mouseenter", function () {
      const rt = this.getAttribute("data-background");
      if (rt === "#000000") {
        this.style.background = "var(--b)";
      }
    });
    link.addEventListener("mouseleave", function () {
      const rt = this.getAttribute("data-background");
      if (rt === "#000000") {
        this.style.background = "";
      }
    });
  });

  /* ------------------------------------------------
     Scroll-based section fades
     ---------------------------------------------- */
  const sections = document.querySelectorAll("section");
  sections.forEach((section) => {
    if (!section.getAttribute("id")) return;
    ScrollTrigger.create({
      trigger: section,
      start: "top 80%",
      end: "bottom 20%",
      onEnter: function () {
        gsap.fromTo(
          section,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
        );
      },
    });
  });

  /* ------------------------------------------------
     Footer nav link highlights
     ---------------------------------------------- */
  const foNavLinks = document.querySelectorAll("#ho-fo-nav a.s-to");
  const currentPage = window.location.pathname || "/";
  foNavLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (currentPage.includes(href.replace("#", "")) || (href === "#ho-he" && currentPage === "/")) {
      link.style.color = "var(--a)";
    }
    link.addEventListener("mouseenter", function () {
      gsap.to(this, { color: "var(--a)", duration: 0.3, ease: "power2.out" });
    });
    link.addEventListener("mouseleave", function () {
      if (!link.classList.contains("is-current")) {
        gsap.to(this, { color: "var(--w)", duration: 0.3, ease: "power2.out" });
      }
    });
  });

  /* ------------------------------------------------
     Email copy functionality
     ---------------------------------------------- */
  const emailInput = document.querySelector('span[data-copy-value]');
  const copyBtn = document.getElementById("ho-fo-copy");
  const copiedLabel = document.getElementById("ho-fo-copy-label");
  const copiedRule = document.getElementById("ho-fo-copy-rule");

  if (copyBtn && copiedLabel && copiedRule) {
    copyBtn.addEventListener("click", function (e) {
      e.preventDefault();
      const email = "hello@surya-aditya.com";
      navigator.clipboard.writeText(email).then(() => {
        copiedLabel.setAttribute("data-copy-status", "copied");
        copiedRule.setAttribute("data-gl-text", "r");
        // Reset after 2s
        setTimeout(() => {
          copiedLabel.setAttribute("data-copy-status", "");
          copiedRule.removeAttribute("data-gl-text");
        }, 2000);
      });
    });
  }

  /* ------------------------------------------------
     About section accordion / reveal
     ---------------------------------------------- */
  const aboutNav = document.querySelectorAll("#ho-he-1-nav a");
  aboutNav.forEach((nav) => {
    nav.addEventListener("click", function (e) {
      e.preventDefault();
      aboutNav.forEach((n) => n.classList.remove("is-current"));
      this.classList.add("is-current");
    });
  });

  /* ------------------------------------------------
     Smooth scroll for anchor links (no-pointer-events)
     ---------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href").replace("#", "");
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});