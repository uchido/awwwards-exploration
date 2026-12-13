/* Ethiack — GSAP + ScrollTrigger animations */
document.addEventListener('DOMContentLoaded', () => {
  // Pre-loader fade-out
  const preLoader = document.querySelector('.pre-loader');
  if (preLoader) {
    gsap.fromTo('.pre-loader .title', { opacity: 1, y: 0 }, {
      opacity: 0,
      y: -50,
      duration: 1.5,
      delay: 2,
      onComplete: () => {
        preLoader.classList.add('loaded');
      }
    });
  }

  // Header scroll effects
  gsap.fromTo('.content .title', { opacity: 0, y: -40 }, {
    opacity: 1,
    y: 0,
    duration: 1,
    scrollTrigger: {
      trigger: '.header',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.5
    }
  });

  // CTA block entrance
  gsap.fromTo('.cta-block', { opacity: 0, y: 40 }, {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: 0.5,
    scrollTrigger: {
      trigger: '.cta-block',
      start: 'top 80%',
      end: 'bottom 80%',
      scrub: 0.3
    }
  });

  // Social list fade-in
  gsap.fromTo('.social-list .item', { opacity: 0, y: 20, stagger: 0.1 }, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    scrollTrigger: {
      trigger: '.social-list',
      start: 'top 80%',
      end: 'bottom 80%',
      scrub: 0.3
    }
  });

  // Right panel toggle
  const rightPanelBtn = document.querySelector('.right-panel-wrapper .tab .button');
  const rightPanel = document.querySelector('.right-panel-wrapper .right-panel');
  const rightPanelWrapper = document.querySelector('.right-panel-wrapper');

  if (rightPanelBtn && rightPanel && rightPanelWrapper) {
    rightPanelBtn.addEventListener('click', () => {
      rightPanel.classList.toggle('is-open');
      rightPanelWrapper.classList.toggle('is-open');
    });
  }

  // Scroll-triggered reveals
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.section, .step-card, .issue').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    observer.observe(el);
  });
});