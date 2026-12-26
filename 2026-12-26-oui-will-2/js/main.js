import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js";

gsap.registerPlugin(ScrollTrigger);

// Waiter/loader animation
document.addEventListener('DOMContentLoaded', () => {
  const waiter = document.querySelector('.waiter');
  const intro = document.getElementById('intro');

  // Loader draw animation
  const loaderTl = gsap.timeline({ defaults: { duration: 1.5 } });
  loaderTl.to('.waiter', {
    opacity: 0,
    onComplete: () => {
      waiter.style.display = 'none';
    }
  });

  // Intro width animation
  const introTl = gsap.timeline();
  introTl.to(intro, {
    width: '100%',
    duration: 1,
    ease: 'power3.out'
  });

  // Cookie consent reveal
  setTimeout(() => {
    const cookieBanner = document.querySelector('div[aria-label="Cookies"]');
    if (cookieBanner) {
      gsap.fromTo(cookieBanner, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.5 });
    }
  }, 1000);
});

// Navigation mobile menu
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.nav_brg');
  const navMenu = document.querySelector('.nav_menu');
  const html = document.documentElement;

  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      const spans = menuBtn.querySelectorAll('span');
      
      if (isOpen) {
        menuBtn.classList.add('open');
        html.style.overflow = 'hidden';
      } else {
        menuBtn.classList.remove('open');
        html.style.overflow = '';
      }
    });

    // Close menu when clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuBtn.classList.remove('open');
        const spans = menuBtn.querySelectorAll('span');
        spans.forEach(span => {
          span.style.opacity = '';
          span.style.transform = '';
        });
        html.style.overflow = '';
      });
    });
  }
});

// Hero text split animation
document.addEventListener('DOMContentLoaded', () => {
  const headline = document.querySelector('.home_introT');
  if (headline) {
    const words = headline.innerText.split(' ');
    headline.innerHTML = words.map((word, i) => 
      `<span style="display:inline-block;transform:translateY(${30}px);opacity:0;" data-index="${i}">${word}</span>`
    ).join(' ');

    gsap.from(headline.querySelectorAll('span'), {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out',
      delay: 1.5
    });
  }
});

// About log client logos reveal
document.addEventListener('DOMContentLoaded', () => {
  const logos = document.querySelectorAll('.home_aboutlogLS li');
  if (logos.length > 0) {
    logos.forEach((logo, i) => {
      gsap.from(logo, {
        opacity: 0,
        x: i % 2 === 0 ? -50 : 50,
        rotation: i % 2 === 0 ? -10 : 10,
        duration: 0.8,
        delay: 1.8 + i * 0.1,
        ease: 'power3.out'
      });
    });
  }
});

// Work MRQ grid stagger
document.addEventListener('DOMContentLoaded', () => {
  const mrqItems = document.querySelectorAll('.home_workMRQs');
  if (mrqItems.length > 0) {
    mrqItems.forEach((item, i) => {
      gsap.from(item, {
        opacity: 0,
        y: 50,
        scale: 0.9,
        duration: 0.8,
        delay: 2.2 + i * 0.15,
        ease: 'power3.out'
      });
    });
  }
});

// Testimonial cards reveal
document.addEventListener('DOMContentLoaded', () => {
  const testiSLDs = document.querySelectorAll('.home_testiSLD');
  if (testiSLDs.length > 0) {
    testiSLDs.forEach((sld, i) => {
      gsap.from(sld, {
        opacity: 0,
        x: i % 2 === 0 ? -50 : 50,
        duration: 0.8,
        delay: 3.2 + i * 0.2,
        ease: 'power3.out'
      });
    });
  }
});

// Testimonial nav button interaction
document.addEventListener('DOMContentLoaded', () => {
  const navBtns = document.querySelectorAll('.home_testiBTN');
  if (navBtns.length > 0) {
    navBtns.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        navBtns.forEach(b => b.classList.remove('act'));
        btn.classList.add('act');
        
        // Scroll to corresponding testimonial
        const slds = document.querySelectorAll('.home_testiSLD');
        slds.forEach((sld, idx) => {
          if (idx === i) {
            sld.style.display = 'block';
            gsap.fromTo(sld, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
          } else {
            sld.style.display = 'none';
          }
        });
      });
    });
  }
});

// Parallax effect on mouse move for hero background
document.addEventListener('DOMContentLoaded', () => {
  const introBG = document.querySelector('.home_introBG');
  if (introBG) {
    document.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      
      gsap.introBG.style.transform = `translate(${x}px, ${y}px)`;
    });
  }
});

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        gsap.to(window, {
          duration: 1,
          scrollTo: { y: target, autoKill: true },
          ease: 'power2.inOut'
        });
      }
    });
  });
});

// Intersection Observer for fade-in animations
document.addEventListener('DOMContentLoaded', () => {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const delay = element.dataset.delay ? parseFloat(element.dataset.delay) : 0;
        
        setTimeout(() => {
          gsap.fromTo(element, 
            { opacity: 0, y: 30 }, 
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
          );
        }, delay * 100);
        
        observer.unobserve(element);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.home_introT, .home_aboutlogT, .home_listT, .home_aboutlogA, .aPrj_ft h3, .foot_mainT').forEach(el => {
    observer.observe(el);
  });
});