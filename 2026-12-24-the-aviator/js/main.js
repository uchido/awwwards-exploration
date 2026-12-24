import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// VARIABLES & INITIAL STATE
// ==========================================
const html = document.documentElement;
const body = document.body;
const app = document.getElementById("app");
const world = document.getElementById("world");

const screens = {
  loading: document.querySelector('[data-screen="loading"]'),
  menu: document.querySelector('[data-screen="menu"]'),
  paused: document.querySelector('[data-screen="paused"]'),
  continue: document.querySelector('[data-screen="continue"]'),
  gameover: document.querySelector('[data-screen="gameover"]'),
};

const levelTitle = document.querySelector('.level-title');
const hud = document.querySelector('[data-hud]');
const menuToggle = document.querySelector('.menu-toggle');
const links = document.querySelector('[data-links]');
const board = document.querySelector('[data-board]');

// ==========================================
// GSAP BASE SETTINGS
// ==========================================
gsap.defaults({
  duration: 1,
  ease: "power2.out",
});

// ==========================================
// SCREEN TRANSITION ANIMATIONS
// ==========================================

/**
 * Transition from loading screen to menu
 * - Fades out loading text
 * - Dissolves title in
 * - Shows menu screen
 */
function initLoadingToMenu() {
  const loading = screens.loading;
  const menu = screens.menu;

  if (!loading || !menu) return;

  // Start with loading visible, everything hidden
  gsap.set([loading, menu], { opacity: 1, visibility: "visible" });
  gsap.set([levelTitle, hud], { opacity: 0, y: 20 });

  // Animate loading text fade out
  const loadingTl = gsap.timeline({
    onComplete: () => {
      // Hide loading, show menu after a brief pause
      gsap.to(loading, {
        opacity: 0,
        y: -20,
        duration: 0.8,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(loading, { visibility: "hidden" });
          showMenu();
        },
      });
    },
  });

  loadingTl.to(".loading__text", { opacity: 0, y: -10, duration: 0.6 });

  /**
   * Show menu screen with button streak animations
   */
  function showMenu() {
    gsap.set(menu, { visibility: "visible", opacity: 0 });

    // Fade in menu
    gsap.to(menu, { opacity: 1, duration: 0.8, ease: "power2.out" });

    // Animate start buttons with staggered streak reveals
    const startButtons = menu.querySelectorAll(
      '.screen__button--start.screen__button--mode'
    );

    startButtons.forEach((btn, i) => {
      const streaks = btn.querySelectorAll(".screen__button-streaks i");
      const label = btn.querySelector(".screen__button-label");

      // Stagger the streaks fading in
      gsap.fromTo(
        streaks,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: "power2.out",
          delay: i * 0.1,
        }
      );

      // Fade in label
      gsap.from(label, {
        opacity: 0,
        y: 10,
        duration: 0.4,
        ease: "power2.out",
        delay: startButtons.length * 0.1 + 0.2,
      });
    });
  }
}

/**
 * Transition to paused screen
 */
function initPauseTransition() {
  const paused = screens.paused;
  if (!paused) return;

  gsap.set(paused, { visibility: "visible", opacity: 0 });

  gsap.from(paused, {
    opacity: 0,
    scale: 0.95,
    duration: 0.6,
    ease: "power2.out",
  });
}

/**
 * Transition to gameover screen
 */
function initGameoverTransition(score, best) {
  const gameover = screens.gameover;
  if (!gameover) return;

  const stats = gameover.querySelector(".screen__stats");
  const scoreEl = gameover.querySelector('[data-field="score"]');
  const bestEl = gameover.querySelector('[data-field="best"]');
  const verdict = gameover.querySelector(".screen__verdict");
  const verdictText = gameover.querySelector(".screen__verdict-text");

  if (scoreEl) scoreEl.textContent = score;
  if (bestEl) bestEl.textContent = best;

  gsap.set(gameover, { visibility: "visible", opacity: 0 });

  // Animate stats in
  gsap.from(stats, {
    opacity: 0,
    y: 20,
    duration: 0.6,
    ease: "power2.out",
  });

  // Show verdict based on score
  if (score > (best || 0)) {
    if (verdictText) verdictText.textContent = "YEAH!";
    gsap.set(verdict, { hidden: false });
  } else {
    if (verdictText) verdictText.textContent = "TOO BAD!";
    gsap.set(verdict, { hidden: false });
  }

  gsap.from(verdict, {
    opacity: 0,
    y: -10,
    duration: 0.5,
    ease: "power2.out",
  });
}

/**
 * Transition to continue screen
 */
function initContinueTransition() {
  const continueScreen = screens.continue;
  if (!continueScreen) return;

  gsap.set(continueScreen, { visibility: "visible", opacity: 0 });

  gsap.from(continueScreen, {
    opacity: 0,
    scale: 0.95,
    duration: 0.5,
    ease: "power2.out",
  });
}

/**
 * Show HUD
 */
function showHUD() {
  gsap.set(hud, { visibility: "visible", opacity: 0 });
  gsap.to(hud, { opacity: 1, duration: 0.6, ease: "power2.out" });
}

/**
 * Update HUD values
 */
function updateHUD(distance, level) {
  const distanceEl = hud.querySelector('[data-field="distance"]');
  const levelEl = hud.querySelector('[data-field="level"]');

  if (distanceEl) distanceEl.textContent = distance;
  if (levelEl) levelEl.textContent = level.padStart(2, "0");
}

/**
 * Animate button streak active state
 */
function animateButtonStreaks(button) {
  const streaks = button.querySelectorAll(".screen__button-streaks i");
  streaks.forEach((i, idx) => {
    gsap.fromTo(
      i,
      { opacity: 0.3, y: 5 },
      {
        opacity: 1,
        y: 0,
        duration: 0.3,
        delay: idx * 0.05,
        ease: "power2.out",
      }
    );
  });
}

// ==========================================
// MENU TOGGLE
// ==========================================

/**
 * Toggle mobile menu visibility
 */
function initMenuToggle() {
  if (!menuToggle || !links) return;

  menuToggle.addEventListener("click", () => {
    const isExpanded = body.classList.toggle("app--menu-open");
    menuToggle.setAttribute("aria-expanded", isExpanded);
    links.setAttribute("aria-expanded", isExpanded);
  });
}

// ==========================================
// SCROLL-TRIGGERED REVEALS
// ==========================================

/**
 * Reveal sections as the user scrolls
 * Used for the board/leaderboard, level title, etc.
 */
function initScrollReveals() {
  // Level title reveal on scroll
  if (levelTitle) {
    ScrollTrigger.create({
      trigger: levelTitle,
      start: "top 80%",
      onEnter: () => {
        gsap.to(levelTitle, { opacity: 1, y: 0, duration: 0.8 });
      },
    });
  }

  // HUD reveal on scroll
  if (hud) {
    ScrollTrigger.create({
      trigger: hud,
      start: "top 90%",
      onEnter: () => {
        hud.classList.add("hud--visible");
      },
    });
  }

  // Board reveal
  if (board) {
    ScrollTrigger.create({
      trigger: board,
      start: "top 80%",
      onEnter: () => {
        gsap.from(board, {
          opacity: 0,
          y: 20,
          duration: 1,
        });
      },
    });
  }
}

// ==========================================
// INITIALIZE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  // Initialize loading to menu transition
  initLoadingToMenu();

  // Initialize menu toggle
  initMenuToggle();

  // Initialize scroll reveals
  initScrollReveals();

  // Export helpers for use by other modules
  window.aviator = {
    showPause: initPauseTransition,
    showGameover: initGameoverTransition,
    showContinue: initContinueTransition,
    showHUD,
    updateHUD,
    animateButtonStreaks,
  };
});