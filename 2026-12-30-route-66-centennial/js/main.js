/* Main JS - Route 66 Centennial Clone */
document.addEventListener('DOMContentLoaded', function() {

  // Initialize GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Hero reveal animation
  gsap.from('.hero-title', {
    opacity: 0,
    y: 40,
    duration: 1,
    delay: 0.2,
    ease: 'power3.out'
  });

  gsap.from('.hero-subtitle', {
    opacity: 0,
    y: 40,
    duration: 1,
    delay: 0.4,
    ease: 'power3.out'
  });

  gsap.from('.btn-primary', {
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 0.6,
    ease: 'power3.out'
  });

  // Features section stagger animation
  gsap.from('.feature-card', {
    opacity: 0,
    y: 40,
    duration: 1,
    delay: 0.2,
    stagger: 0.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.features-section',
      start: 'top 80%',
      toggleActions: 'play reverse play reverse'
    }
  });

  // CTA section animation
  gsap.from('.cta-title', {
    opacity: 0,
    x: -40,
    duration: 1,
    delay: 0.3,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top 80%',
      toggleActions: 'play reverse play reverse'
    }
  });

  gsap.from('.cta-subtext', {
    opacity: 0,
    x: -40,
    duration: 1,
    delay: 0.5,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top 80%',
    }
  });

  // Navigation scroll effect
  let lastScroll = 0;
  const header = document.querySelector('.global-navigation-site-header');

  if (header) {
    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down - hide header
        header.style.transform = 'translateY(-100%)';
      } else {
        // Scrolling up - show header
        header.style.transform = 'translateY(0)';
      }
      
      lastScroll = currentScroll <= 0 ? 0 : currentScroll;
    }, { passive: true });
  }

  // Intersection Observer for fade-in animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2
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

  // Observe all section content elements
  document.querySelectorAll('.section-content, .feature-card, .map-wrapper, .cta-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Smooth reveal for headings on scroll
  gsap.utils.toArray('.reveal-on-scroll').forEach((el, i) => {
    gsap.from(el, {
      opacity: 0,
      y: 50,
      duration: 1,
      delay: i * 0.1,
      ease: 'power2.out'
    });
  });

  // Parallax effect on hero section
  const hero = document.querySelector('.hero-section');
  if (hero) {
    document.addEventListener('mousemove', (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      
      if (hero) {
        gsap.to(hero, {
          backgroundPosition: `calc(50% + ${x * 50}px) calc(50% + ${y * 50}px)`,
          duration: 1,
          ease: 'power2.out'
        });
      }
    });
  }

  // Mobile menu toggle
  const headerNav = document.querySelector('.global-navigation-row-container');
  if (headerNav) {
    const navLinks = headerNav.querySelectorAll('.uitk-header-nav-content a, .uitk-header-nav-button');
    
    // Add active state on click
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        headerNav.querySelectorAll('.active').forEach(el => el.classList.remove('active'));
        this.classList.add('active');
      });
    });
  }

  console.log('Route 66 Centennial JS initialized');
});