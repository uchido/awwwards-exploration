/* ==========================================
   GSAP + ScrollTrigger Configuration
   ========================================== */
gsap.registerPlugin(ScrollTrigger);

// ==========================================
// Hero section animation
// ==========================================
function initHeroAnimations() {
  const heroContent = document.querySelector('.cm__title, .cm__desc, .cm__btn');
  if (!heroContent) return;

  // Initial state - hidden, scaled down
  gsap.set('.cm__title, .cm__desc, .cm__btn', {
    opacity: 0,
    y: 40,
    filter: 'blur(5px)',
  });

  // Hero entrance animation using GSAP timeline
  const heroTimeline = gsap.timeline({
    delay: 1,
    onComplete: () => {
      // Trigger ScrollTrigger after animation
      ScrollTrigger.refresh();
    },
  });

  heroTimeline
    .to('.cm__title', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
    })
    .to('.cm__desc', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      start: '+=0.2',
    })
    .to('.cm__btn', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      start: '+=0.4',
    });
}

// ==========================================
// Scroll reveal animations for sections
// ==========================================
function initSectionReveals() {
  // Reveal elements as they scroll into view
  const reveals = document.querySelectorAll(
    '.cm__title, .cm__desc, .cm__btn, .list-o-item, .project-card, .expertise-card, .about-img'
  );

  reveals.forEach((el, index) => {
    gsap.set(el, {
      opacity: 0,
      y: 50,
    });

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      end: 'bottom 15%',
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
        });
      },
      onEnterBack: () => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
        });
      },
    });
  });
}

// ==========================================
// Parallax effect on hero background
// ==========================================
function initHeroParallax() {
  const heroSection = document.querySelector('.hero-section');
  if (!heroSection) return;

  // Parallax on mouse move for hero section
  document.addEventListener('mousemove', (e) => {
    if (!heroSection) return;
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;

    const parallaxElements = heroSection.querySelectorAll('[data-parallax]');
    parallaxElements.forEach((el, index) => {
      const speed = el.getAttribute('data-parallax') || '20';
      const x = mouseX * parseInt(speed);
      const y = mouseY * parseInt(speed);
      gsap.set(el, {
        x: x,
        y: y,
      });
    });
  });
}

// ==========================================
// Button hover & interaction animations
// ==========================================
function initButtonAnimations() {
  const buttons = document.querySelectorAll('.cm__btn, .list-o-item a');

  buttons.forEach((btn) => {
    // Scale-up on hover
    btn.addEventListener('mouseenter', () => {
      gsap.to(btn, {
        scale: 1.04,
        duration: 0.2,
        ease: 'power2.out',
      });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        scale: 1,
        duration: 0.2,
        ease: 'power2.out',
      });
    });

    // Ripple effect on click (if button has .ripple class)
    if (btn.classList.contains('ripple')) {
      btn.addEventListener('click', (e) => {
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        ripple.style.width = ripple.style.height = `${Math.max(rect.width, rect.height)}px`;
        ripple.style.left = `${e.clientX - rect.left - ripple.width / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - ripple.height / 2}px`;
        ripple.style.background = 'rgba(255,255,255,.3)';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.transition = 'opacity .3s, transform .3s';
        ripple.style.pointerEvents = 'none';
        btn.appendChild(ripple);

        gsap.to(ripple, {
          transform: 'scale(4)',
          opacity: 0,
          duration: 0.6,
          complete: () => ripple.remove(),
        });
      });
    }
  });
}

// ==========================================
// Navigation header fade on scroll
// ==========================================
function initHeaderScrollAnimation() {
  const header = document.querySelector('.header');
  if (!header) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 100) {
      // Scroll down - hide header
      gsap.to(header, {
        y: -100,
        duration: 0.3,
        ease: 'power2.in',
      });
    } else {
      // Scroll up - show header
      gsap.to(header, {
        y: 0,
        duration: 0.3,
        ease: 'power2.out',
      });
    }

    lastScroll = currentScroll <= 0 ? 0 : currentScroll;
  }, { passive: true });
}

// ==========================================
// Expertise card hover interactions
// ==========================================
function initExpertiseHover() {
  const cards = document.querySelectorAll('.expertise-card, .project-item');

  cards.forEach((card) => {
    const img = card.querySelector('img');
    const overlay = card.querySelector('.absolute-full');

    if (!img || !overlay) return;

    // Lift effect on hover
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        y: -10,
        duration: 0.3,
        ease: 'power2.out',
      });
      if (overlay) {
        gsap.to(overlay, {
          opacity: 1,
          duration: 0.3,
        });
      }
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        y: 0,
        duration: 0.3,
        ease: 'power2.out',
      });
      if (overlay) {
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.3,
        });
      }
    });

    // Image zoom on hover
    if (img) {
      card.addEventListener('mousemove', (e) => {
        const rect = img.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const deltaX = (x - centerX) / 10;
        const deltaY = (y - centerY) / 10;

        gsap.to(img, {
          x: -deltaX,
          y: -deltaY,
          duration: 0.5,
          ease: 'power2.out',
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(img, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
        });
      });
    }
  });
}

// ==========================================
// Initialize all animations
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initHeroAnimations();
  initSectionReveals();
  initHeroParallax();
  initButtonAnimations();
  initHeaderScrollAnimation();
  initExpertiseHover();
});