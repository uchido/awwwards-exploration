/* ======================
   GSAP + ScrollTrigger (loaded from CDN)
   ====================== */
/* globals gsap, ScrollTrigger */

/* ======================
   Custom cursor
   ====================== */
const cursor = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');
const cursorBox = document.querySelector('.cursor-box');

if (cursor) {
  document.addEventListener('mousemove', (e) => {
    gsap.set(cursor, { x: e.clientX - 4, y: e.clientY - 4 });
    gsap.set(cursorDot, { x: e.clientX - 0.5, y: e.clientY - 0.5 });
  });

  const elements = document.querySelectorAll('a, button, .site-header-nav a, .site-header-email, .mobile-nav-item, .pm-tile, .pm-next-project-card');
  if (elements.length) {
    elements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        gsap.to(cursorBox, { opacity: 1, duration: 0.2 });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(cursorBox, { opacity: 0, duration: 0.2 });
      });
    });
  }
}

/* ======================
   Orbit clock animation
   ====================== */
function initOrbitClock() {
  const orbitCenter = document.querySelector('.orbit-center');
  const orbitLines = document.querySelector('.orbit-lines');
  const canvas = document.querySelector('.orbit-lines canvas');

  if (!orbitCenter) return;

  // Generate orbit lines
  for (let i = 0; i < 60; i++) {
    const line = document.createElement('div');
    line.className = 'orbit-sec';
    orbitLines.appendChild(line);
  }

  // Animate orbit center entrance
  gsap.fromTo(orbitCenter, { opacity: 0, y: 20 }, {
    opacity: 1,
    y: 0,
    duration: 1.5,
    ease: "power2.out",
    delay: 0.5
  });

  // Rotate lines continuously
  gsap.to({}, {
    duration: 60,
    repeat: -1,
    onEachFrame: () => {
      gsap.set(orbitLines, { rotation: '+=.01rad' });
    }
  });
}

/* ======================
   Liquid text reveal
   ====================== */
function initLiquidText() {
  const liquidWords = document.querySelectorAll('.liquid-word');

  liquidWords.forEach((word, i) => {
    const base = word.querySelector('.liquid-base');
    const grad = word.querySelector('.liquid-grad');

    if (!base || !grad) return;

    // The CSS handles the liquid gradient effect via --lit variable
    // JS can trigger the reveal on load
    gsap.fromTo(base, { color: 'transparent' }, {
      color: getComputedStyle(word).color,
      duration: 1.5,
      delay: i * 0.2,
      ease: "power2.out"
    });
  });
}

/* ======================
   Works section scroll reveals
   ====================== */
function initWorkReveals() {
  const works = document.querySelectorAll('.ws');

  works.forEach((work, i) => {
    const hero = work.querySelector('.ws-hero');
    const info = work.querySelector('.ws-info');
    const idx = work.querySelector('.ws-idx');
    const cats = work.querySelector('.ws-cats');
    const ticks = work.querySelector('.ws-ticks');
    const names = work.querySelector('.ws-names');
    const yr = work.querySelector('.ws-yr');

    if (!hero) return;

    // Hero reveal on enter
    gsap.from(hero, {
      opacity: 0,
      y: 100,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: work,
        start: "top center",
        toggleActions: "play reverse play reverse",
        scrub: 0
      }
    });

    // Info stagger
    if (info) {
      const elements = [idx, cats, ticks, names, yr].filter(Boolean);
      if (elements.length) {
        gsap.from(elements, {
          x: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: work,
            start: "top center",
            toggleActions: "play reverse play reverse",
            scrub: 0.3
          }
        });
      }
    }
  });
}

/* ======================
   Initialize on DOM ready
   ====================== */
document.addEventListener('DOMContentLoaded', () => {
  initOrbitClock();
  initLiquidText();
  initWorkReveals();
});