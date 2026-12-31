/* GSAP + ScrollTrigger for Awwwards Pyzhevsky clone */
import { gsap } from './js/gsap.min.js';
import { ScrollTrigger } from './js/ScrollTrigger.min.js';

gsap.registerPlugin(ScrollTrigger);

// Initialize Barba.js for page transitions if available
document.addEventListener('DOMContentLoaded', function() {
  
// Preloader animation
const preloader = document.querySelector('.preloader');
const preloaderContent = document.querySelector('.preloader__content');
const preloaderLogo = document.querySelector('.preloader__content-logo');

if (preloader) {
  // Preloader in animation
  gsap.from(preloaderLogo, {
    opacity: 0,
    y: 50,
    delay: 0.3,
    duration: 0.8,
    ease: 'power3.out'
  });
  
  // Preloader out animation triggered later
  window.addEventListener('load', function() {
    gsap.to(preloader, {
      opacity: 0,
      pointerEvents: 'none',
      duration: 0.6,
      ease: 'power2.in',
      delay: 1.5,
      onComplete: function() {
        preloader.style.display = 'none';
      }
    });
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      gsap.to(window, {
        scrollTo: {
          y: target.offsetTop,
          autoKill: true
        },
        duration: 1,
        ease: 'power2.out'
      });
    }
  });
});

// Reveal animations on scroll
const revealElements = document.querySelectorAll('[data-plugin="reveal"]');

revealElements.forEach(el => {
  const revealGroup = el.getAttribute('data-reveal-group');
  const revealDistance = el.getAttribute('data-reveal-distance') || '0px';
  const revealThreshold = parseFloat(el.getAttribute('data-reveal-threshold')) || 0;
  
  ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    toggleClass: { className: 'is-visible', duration: 0.5 },
    thresholds: { enter: revealThreshold, leave: 1 - revealThreshold }
  });
  
  if (revealGroup) {
    // Group reveals
    const group = document.querySelectorAll(`[data-reveal-group="${revealGroup}"]`);
    group.forEach((item, index) => {
      ScrollTrigger.create({
        trigger: item,
        start: 'top 85%',
        toggleClass: { className: 'is-visible', duration: 0.5 },
        delay: index * 0.1,
        thresholds: { enter: revealThreshold, leave: 1 - revealThreshold }
      });
    });
  }
});

// Split title reveal
const splitTitles = document.querySelectorAll('.h1.split-title[data-reveal-group]');

splitTitles.forEach(title => {
  const letters = title.querySelectorAll('[data-reveal="split-title"]');
  const stagger = parseFloat(title.getAttribute('data-reveal-stagger')) || 0.05;
  const threshold = parseFloat(title.getAttribute('data-reveal-threshold')) || 0;
  
  letters.forEach((letter, index) => {
    gsap.set(letter, { opacity: 0, y: 50 });
    
    ScrollTrigger.create({
      trigger: letter,
      start: 'top 85%',
      toggleClass: 'is-visible',
      duration: 0.5,
      delay: index * stagger,
      onEnter: () => {
        gsap.to(letter, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' });
      }
    });
  });
});

// Parallax effects
const parallaxElements = document.querySelectorAll('[data-plugin="parallax"]');

parallaxElements.forEach(el => {
  const pattern = el.getAttribute('data-parallax-pattern');
  if (!pattern) return;
  
  const measureSelector = el.getAttribute('data-parallax-measure-selector') || '.sticky';
  const clamp = el.getAttribute('data-parallax-clamp') === 'true';
  
  let scrollX = 0, scrollY = 0;
  let startX = 0, startY = 0;
  let endX = 0, endY = 0;
  
  // Determine end values based on pattern
  const updateParallax = (e) => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollPercent = scrollTop / (document.documentElement.scrollHeight - window.innerHeight);
    
    // Apply parallax transforms based on data attributes
    el.style.transform = `translate(${scrollY * 0.5}px, ${scrollX * 0.5}px)`;
  };
  
  window.addEventListener('scroll', updateParallax, { passive: true });
  
  // Create ScrollTrigger for parallax
  ScrollTrigger.create({
    trigger: el,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: updateParallax,
    onEnter: updateParallax,
    onLeaveBack: updateParallax
  });
});

// Image move animation
const imageMoveElements = document.querySelectorAll('[data-plugin="imageMove"]');

imageMoveElements.forEach(el => {
  const items = el.querySelectorAll('[data-plugin="imageMove"] > picture, [data-plugin="imageMove"] > img');
  
  items.forEach((item, index) => {
    gsap.from(item, {
      y: index % 2 === 0 ? 50 : -50,
      opacity: 0,
      duration: 0.8,
      delay: index * 0.1,
      ease: 'power3.out'
    });
  });
});

// Video auto-play on inview
const videoAutoPlayElements = document.querySelectorAll('[data-plugin="videoAutoPlay"]');

videoAutoPlayElements.forEach(videoContainer => {
  const video = videoContainer.querySelector('video');
  if (!video) return;
  
  const videoPlaceholder = videoContainer.querySelector('[data-plugin="lazy"]');
  if (!videoPlaceholder) return;
  
  let isPlaying = false;
  let hasPlayed = false;
  
  const checkInView = () => {
    const rect = videoContainer.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (inView && !hasPlayed) {
      video.muted = true;
      video.play().then(() => {
        hasPlayed = true;
        isPlaying = true;
      }).catch(() => {
        // Autoplay may be blocked
      });
    } else if (!inView && isPlaying) {
      video.pause();
      video.currentTime = 0;
      isPlaying = false;
    }
  };
  
  window.addEventListener('scroll', checkInView);
  checkInView();
});

// Lazy load pictures with srcset
const lazyElements = document.querySelectorAll('[data-plugin="lazy"]');

lazyElements.forEach(el => {
  const img = el.querySelector('img');
  const sources = el.querySelectorAll('source');
  
  if (!img) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Get the best source for current viewport
        const matchedSources = [];
        
        sources.forEach(source => {
          const media = source.getAttribute('media');
          if (!media || matchMedia(media).matches) {
            matchedSources.push(source);
          }
        });
        
        // Use the first matched source, or the img src
        let src = img.getAttribute('src');
        if (matchedSources.length > 0) {
          // Get the last (largest) matched source
          const lastSource = matchedSources[matchedSources.length - 1];
          src = lastSource.getAttribute('srcset') ? lastSource.getAttribute('srcset').split(',')[0].trim() : lastSource.getAttribute('src');
        }
        
        if (src) {
          img.src = src;
        }
        
        // Remove lazy attribute after loading
        el.removeAttribute('data-plugin');
        observer.unobserve(el);
      }
    });
  });
  
  observer.observe(el);
});

// Initialize after barba page transition
document.addEventListener('transitionComplete', function() {
  // Re-initialize GSAP animations on new content
  initGSAPAnimations();
});

function initGSAPAnimations() {
  // Re-register all animation logic here
  // This will be called after each barba transition
  
  // Reveal animations
  const revealElements = document.querySelectorAll('[data-plugin="reveal"]');
  revealElements.forEach(el => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      toggleClass: { className: 'is-visible', duration: 0.5 }
    });
  });
  
  // Parallax
  const parallaxElements = document.querySelectorAll('[data-plugin="parallax"]');
  parallaxElements.forEach(el => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollPercent = scrollTop / (document.documentElement.scrollHeight - window.innerHeight);
        el.style.transform = `translateY(${scrollPercent * 50}px)`;
      }
    });
  });
}