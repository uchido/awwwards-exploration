/* main.js — GSAP interactions and scroll animations */

document.addEventListener('DOMContentLoaded', function() {

  // GSAP setup
  gsap.registerPlugin(ScrollTrigger);

  // ============ PREFLOADER ============
  const preloader = document.getElementById('preloader');
  const preloaderLoader = document.querySelector('.preloader-loader');
  const preloaderLogo = document.querySelector('.preloader-logo');
  const preloaderButton = document.querySelector('.preloader-button');
  const preloaderText = document.querySelector('.preloader-text');
  const preloaderEndText = document.querySelector('.preloader-end-text');
  const preloaderBackground = document.querySelector('.preloader-background');

  // Loader animation
  function initPreloader() {
    // Spinner animation
    gsap.to('.preloader-spinner', {
      rotation: 360,
      duration: 1,
      repeat: -1,
      ease: 'none'
    });

    // Text words fade in
    const words = preloaderText ? preloaderText.querySelectorAll('.word') : [];
    const endWords = preloaderEndText ? preloaderEndText.querySelectorAll('.word') : [];

    words.forEach((word, i) => {
      gsap.from(word, {
        opacity: 0,
        y: 20,
        delay: 0.5 + i * 0.075,
        duration: 0.5
      });
    });

    endWords.forEach((word, i) => {
      gsap.from(word, {
        opacity: 0,
        y: 20,
        delay: 0.5 + i * 0.075,
        duration: 0.5
      });
    });

    // Button enter animation
    gsap.fromTo(preloaderButton, {
      opacity: 0,
      rotation: -10,
      scale: 3
    }, {
      opacity: 1,
      rotation: 0,
      scale: 1,
      delay: 1.5,
      duration: 0.5,
      ease: ' cubic-bezier(.65, 0, .1, 1.35)'
    });

    // Background gradient reveal
    gsap.fromTo(preloaderBackground, {
      opacity: 0
    }, {
      opacity: 1,
      delay: 1.5,
      duration: 1,
      ease: 'cubic-bezier(.65, 0, .1, 1.35)'
    });
  }

  // ============ BANNER MARQUEE ============
  function initBanner() {
    const banner = document.querySelector('.banner');
    const bannerClick = document.querySelector('.banner__click');
    const openPopin = document.querySelector('.open-popin');
    const bannerAnim = document.querySelector('.banner__anim .container');
    const mmLink = document.querySelector('.mm-link');

    if (!banner) return;

    // Toggle banner visibility on click
    bannerClick.addEventListener('click', function() {
      banner.classList.toggle('visible');
      if (mmLink) {
        mmLink.classList.toggle('visible');
      }
    });

    // Open popin on banner click
    if (openPopin) {
      openPopin.addEventListener('click', function(e) {
        e.stopPropagation();
        openPopinAction();
      });
    }

    // Marquee animation
    if (bannerAnim) {
      gsap.fromTo(bannerAnim, {
        x: 0
      }, {
        x: '-50%',
        duration: 4,
        ease: 'linear',
        repeat: -1
      });
    }

    // Hover shake on banner
    banner.addEventListener('mouseover', function() {
      banner.classList.add('shake');
    });
    banner.addEventListener('mouseleave', function() {
      banner.classList.remove('shake');
    });
  }

  function openPopinAction() {
    const popin = document.getElementById('popin');
    if (popin) {
      popin.style.display = 'flex';
      setTimeout(() => {
        popin.classList.add('is-open');
      }, 10);
    }
  }

  // ============ SOUND BUTTON ============
  function initSoundButton() {
    const soundBtn = document.getElementById('soundBtn');
    const imgOn = document.querySelector('.sound-btn-on');
    const imgOff = document.querySelector('.sound-btn-off');

    if (!soundBtn) return;

    let isMuted = false;

    soundBtn.addEventListener('click', function() {
      isMuted = !isMuted;
      soundBtn.classList.toggle('is-off', isMuted);
      if (imgOn) imgOn.style.display = isMuted ? 'none' : 'block';
      if (imgOff) imgOff.style.display = isMuted ? 'block' : 'none';
    });
  }

  // ============ COOKIE CONSENT ============
  function initCookieConsent() {
    const cookie = document.getElementById('cookie');
    const acceptBtn = cookie ? cookie.querySelector('.cookie-consent__cta--accept') : null;
    const declineBtn = cookie ? cookie.querySelector('.cookie-consent__cta--decline') : null;

    if (!cookie) return;

    // Show cookie consent after 1 second
    setTimeout(() => {
      cookie.classList.add('is-visible');
    }, 1000);

    if (acceptBtn) {
      acceptBtn.addEventListener('click', function() {
        cookie.classList.remove('is-visible');
        // Store preference
        document.cookie = 'preferred_locale=accept;path=/;samesite=lax';
      });
    }

    if (declineBtn) {
      declineBtn.addEventListener('click', function() {
        cookie.classList.remove('is-visible');
      });
    }
  }

  // ============ ROTATE DEVICE ============
  function initRotateDevice() {
    const rotate = document.getElementById('rotate');
    if (!rotate) return;

    // Check orientation on load
    function checkOrientation() {
      if (window.orientation % 180 !== 0 || screen.width < screen.height) {
        rotate.style.display = 'flex';
      } else {
        rotate.style.display = 'none';
      }
    }

    checkOrientation();
    window.addEventListener('orientationchange', checkOrientation);
    window.addEventListener('resize', checkOrientation);
  }

  // ============ PAGE TRANSITIONS ============
  function initPageTransitions() {
    const pages = document.querySelectorAll('.page');
    const homeForm = document.getElementById('homeForm');
    const fightBtn = document.getElementById('fightBtn');
    const lbOpen = document.getElementById('lbOpen');
    const lbClose = document.getElementById('lbClose');
    const leaderboard = document.getElementById('leaderboard');
    const clippedArea = document.getElementById('clippedArea');

    // Home form submission
    if (homeForm) {
      homeForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const nickname = document.getElementById('nickname');
        if (nickname && nickname.value.trim()) {
          // Hide home, show lobby
          document.getElementById('pageHome').style.display = 'none';
          document.getElementById('pageLobby').style.display = 'block';

          // Animate name appearance
          const nameEl = document.getElementById('lobbyName');
          if (nameEl) {
            nameEl.querySelector('.name').classList.add('is-visible');
          }

          // Show instructions
          const instLeft = document.getElementById('instLeft');
          const instRight = document.getElementById('instRight');
          if (instLeft) instLeft.classList.add('is-visible');
          if (instRight) instRight.classList.add('is-visible');
        }
      });
    }

    // Leaderboard open
    if (lbOpen) {
      lbOpen.addEventListener('click', function() {
        document.getElementById('pageLobby').style.display = 'none';
        document.getElementById('pageGame').style.display = 'block';

        // Show versus
        const versus = document.getElementById('versus');
        if (versus) {
          versus.classList.add('visible');
        }

        // Start countdown
        setTimeout(function() {
          const roundCall = document.getElementById('roundCall');
          if (roundCall) {
            roundCall.classList.add('is-visible');
          }
          if (tutoText) {
            tutoText.classList.add('is-visible');
          }
        }, 500);

        // Leaderboard toggle
        if (clippedArea) {
          clippedArea.classList.add('leaderboard-open');
        }
        if (lbClose) {
          setTimeout(() => lbClose.classList.add('visible'), 100);
        }
      });
    }

    // Leaderboard close
    if (lbClose) {
      lbClose.addEventListener('click', function() {
        document.getElementById('pageLobby').style.display = 'block';
        document.getElementById('pageGame').style.display = 'none';
        versus.classList.remove('visible');
        roundCall.classList.remove('is-visible');
        tutoText.classList.remove('is-visible');
        if (clippedArea) {
          clippedArea.classList.remove('leaderboard-open');
        }
        if (lbClose) {
          lbClose.classList.remove('visible');
        }
      });
    }
  }

  // ============ POPIN STICKER ============
  function initStickerPopin() {
    const popin = document.getElementById('popin');
    const popinClose = document.getElementById('popinClose');
    const popinBg = document.getElementById('popinBg');

    if (!popin) return;

    // Close popin
    if (popinClose) {
      popinClose.addEventListener('click', function() {
        popin.classList.remove('is-open');
        setTimeout(() => {
          popin.style.display = 'none';
        }, 350);
      });
    }

    // Click outside to close
    if (popinBg) {
      popinBg.addEventListener('click', function() {
        popin.classList.remove('is-open');
        setTimeout(() => {
          popin.style.display = 'none';
        }, 350);
      });
    }
  }

  // Initialize all
  initPreloader();
  initBanner();
  initSoundButton();
  initCookieConsent();
  initRotateDevice();
  initPageTransitions();
  initStickerPopin();

  // Debug: remove preloader after timeout
  setTimeout(() => {
    if (preloader) {
      preloader.classList.add('is-done');
    }
  }, 5000);

});