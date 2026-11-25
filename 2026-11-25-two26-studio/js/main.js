(() => {
  const doc = document.documentElement;
  const page = document.getElementById('page');
  const loader = document.querySelector('.loader');
  const contact = document.querySelector('.contact-page');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = Boolean(window.gsap && window.ScrollTrigger);

  const logoMarkup = `
<path d="M9.5022 602.203C130.513 541.926 163.851 545.542 284.259 610.875C402.641 675.109 590.609 623.802 578.502 465.31C573.002 393.31 660.002 382.81 660.002 453.81C660.002 483.31 659.762 495.353 660.002 523.727C660.231 550.772 660.002 579.905 680.502 583.81C694.002 586.381 704.502 579.31 714.002 568.81C723.502 558.31 729.048 555.163 742.502 518.31C754.002 486.81 741.002 472.31 725.502 472.31C707.002 472.31 697.492 491.81 709.002 520.31C719.502 546.31 727.301 559.545 738.502 571.31C741.834 574.81 763.118 593.044 779.002 579.31C793.002 567.205 791.002 543.59 791.002 516.31C791.002 500.999 791.002 485.31 791.002 453.81C791.002 249.749 1224 388.703 1246.5 576.703C1256.82 662.894 1163 668.866 1163 619.703C1163 541.203 1350.5 512.703 1441 527.703" stroke="currentColor" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M583.585 844.138H719.842V877.476H549.228V854.833C549.228 804.451 588.266 780.388 628.391 758.33C645.026 748.972 660.741 740.032 672.11 729.337C683.144 718.977 688.16 708.282 688.16 694.579C688.16 665.252 665.088 657.231 639.341 657.231C599.3 657.231 582.582 678.955 582.582 717.974H549.228C549.228 660.239 580.575 623.81 639.341 623.81C684.147 623.81 721.513 645.868 721.513 694.579C721.513 744.042 682.475 766.017 644.691 787.406C610.669 806.122 588.6 820.409 583.585 844.138Z" fill="currentColor"/>
<path d="M837.373 877.81C772.588 877.81 750.519 823.417 750.519 765.014C750.519 702.934 764.563 623.81 842.054 623.81C879.086 623.81 913.86 645.2 913.86 685.221H880.423C880.423 680.626 878.751 657.231 842.054 657.231C801.678 657.231 790.644 692.574 786.297 726.329C796.997 718.057 811.124 711.206 829.515 708.867C878.835 702.517 921.217 737.943 923.725 787.573C926.4 839.627 889.201 877.81 837.373 877.81ZM890.454 792.753C890.454 760.669 873.067 741.369 844.06 741.369C825.837 741.369 810.957 747.468 800.424 758.664C786.715 773.035 784.207 795.009 791.564 813.474C798.753 831.856 812.378 844.473 837.373 844.473C869.055 844.473 890.454 823.751 890.454 792.753Z" fill="currentColor"/>
<path d="M660.002 453.81C660.002 483.31 659.762 495.353 660.002 523.727C660.231 550.772 660.002 579.905 680.502 583.81C694.002 586.381 704.502 579.31 714.002 568.81C723.502 558.31 729.048 555.163 742.502 518.31C754.002 486.81 741.002 472.31 725.502 472.31C707.002 472.31 697.492 491.81 709.002 520.31C719.502 546.31 727.301 559.545 738.502 571.31C741.834 574.81 763.118 593.044 779.002 579.31C793.002 567.205 791.002 543.59 791.002 516.31C791.002 500.999 791.002 485.31 791.002 453.81" stroke="currentColor" stroke-width="19" stroke-linecap="butt" stroke-linejoin="miter"/>
<path d="M544.502 455.623H637.923V472.02H600.418V592.087H582.189V472.02H544.502V455.623Z" fill="currentColor"/>
<path d="M811.277 523.856C811.277 489.284 828.047 453.984 867.694 453.984C906.474 453.984 924.156 488.373 924.156 523.856C924.156 558.427 907.386 593.728 867.694 593.728C828.047 593.728 811.277 558.427 811.277 523.856ZM867.694 575.554C896.13 575.554 905.928 548.088 905.928 523.856C905.928 499.669 896.13 472.203 867.694 472.203C838.938 472.203 829.459 499.305 829.459 523.856C829.459 548.27 838.938 575.554 867.694 575.554Z" fill="currentColor"/>`;

  document.querySelectorAll('[data-logo-svg]').forEach((svg) => {
    svg.innerHTML = logoMarkup;
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  });

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (hasGsap && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: 'power2.out' });
    ScrollTrigger.defaults({ scroller: page, invalidateOnRefresh: true });
  } else {
    doc.classList.add('no-gsap');
    if (loader) loader.style.display = 'none';
    document.querySelectorAll('[data-reveal], .hero-line, .hero-pill, .hero-pill-text, .footer-heading-line, .testimonial-item').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.visibility = 'visible';
    });
  }

  const scrollToTarget = (target, immediate) => {
    if (!target || !page) return;
    const top = Math.max(0, target.getBoundingClientRect().top - page.getBoundingClientRect().top + page.scrollTop);
    if (hasGsap && !reduceMotion && !immediate) {
      gsap.to(page, { scrollTop: top, duration: 1.1, ease: 'power3.inOut' });
    } else {
      page.scrollTop = top;
    }
  };

  const openContact = () => {
    if (!contact) return;
    contact.classList.add('is-open');
    contact.style.display = 'flex';
    contact.style.visibility = 'visible';
    contact.style.opacity = '1';
    if (hasGsap && !reduceMotion) {
      gsap.fromTo(contact, { backgroundColor: 'rgba(255,84,0,0)' }, { backgroundColor: '#ff5400', duration: 0.5 });
      gsap.fromTo('.contact-heading', { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' });
      gsap.fromTo('.contact-right > *, .contact-social', { x: 35, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, stagger: 0.1, delay: 0.25 });
    }
  };

  const closeContact = () => {
    if (!contact) return;
    const finish = () => {
      contact.classList.remove('is-open');
      contact.style.display = 'none';
      contact.style.visibility = '';
      contact.style.opacity = '';
    };
    if (hasGsap && !reduceMotion) {
      gsap.to(contact, { autoAlpha: 0, duration: 0.35, onComplete: finish });
    } else {
      finish();
    }
  };

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      if (href === '#contact') {
        openContact();
        return;
      }
      if (contact && contact.classList.contains('is-open')) closeContact();
      scrollToTarget(target);
    });
  });

  const contactClose = document.querySelector('.contact-close');
  if (contactClose) contactClose.addEventListener('click', (event) => {
    event.preventDefault();
    closeContact();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && contact && contact.classList.contains('is-open')) closeContact();
  });

  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  faqItems.forEach((item) => {
    item.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        if (other === item || !other.classList.contains('is-open')) return;
        other.classList.remove('is-open');
        const panel = other.querySelector('.faq-block-btm');
        if (hasGsap && !reduceMotion) gsap.to(panel, { height: 0, opacity: 0, duration: 0.4 });
      });
      const panel = item.querySelector('.faq-block-btm');
      if (wasOpen) {
        item.classList.remove('is-open');
        if (hasGsap && !reduceMotion) gsap.to(panel, { height: 0, opacity: 0, duration: 0.4 });
      } else {
        item.classList.add('is-open');
        if (hasGsap && !reduceMotion) {
          gsap.set(panel, { height: 'auto', opacity: 1 });
          gsap.from(panel, { height: 0, opacity: 0, duration: 0.5 });
        }
      }
    });
  });

  const menuToggle = document.querySelector('.two26-nav-toggle-btn');
  const hamNavbar = document.querySelector('.ham-navbar');
  if (menuToggle && hamNavbar) {
    const orangePath = menuToggle.querySelector('.orange-path');
    const crossPath = menuToggle.querySelector('.cross-path');
    const originalPath = orangePath.getAttribute('d');
    menuToggle.addEventListener('click', () => {
      const open = !hamNavbar.classList.contains('is-open');
      hamNavbar.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      if (hasGsap && !reduceMotion) {
        gsap.to(hamNavbar, { opacity: open ? 1 : 0, duration: 0.35 });
        gsap.to(crossPath, { attr: { 'stroke-width': open ? 4 : 0 }, duration: 0.3 });
        gsap.to(orangePath, { attr: { d: open ? 'M7 24.52H25' : originalPath }, duration: 0.3 });
        gsap.fromTo('.hamburger-links a', { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.4 });
      } else {
        hamNavbar.style.opacity = open ? '1' : '0';
      }
    });
    hamNavbar.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      hamNavbar.classList.remove('is-open');
      if (hasGsap && !reduceMotion) gsap.to(hamNavbar, { opacity: 0, duration: 0.25 });
    }));
  }

  if (!hasGsap || reduceMotion) return;

  gsap.set('.hero-line', { yPercent: 110, opacity: 0 });
  gsap.set('.hero-pill', { opacity: 0, scale: 0.7, y: 20 });
  gsap.set('.hero-pill-text', { yPercent: 120, opacity: 0 });
  gsap.set('.hero-video-bg', { y: 60, opacity: 0 });
  gsap.set('.hero-path-svg-left, .hero-path-svg-right', { opacity: 0, scale: 0.85 });

  const logoPaths = loader ? Array.from(loader.querySelectorAll('.svg-bg-stroke path')) : [];
  logoPaths.forEach((path) => {
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
  });
  const heroPaths = Array.from(document.querySelectorAll('.hero-path-svg-left path, .hero-path-svg-right path'));
  heroPaths.forEach((path) => {
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
  });

  if (loader) {
    gsap.set(loader.querySelector('.two26-logo-svg'), { visibility: 'visible' });
    gsap.timeline({
      onComplete: () => {
        loader.style.display = 'none';
        ScrollTrigger.refresh();
      }
    })
      .to(logoPaths, { strokeDashoffset: 0, duration: 1.05, stagger: 0.12, ease: 'power2.inOut' })
      .fromTo('.two26-logo-svg', { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55 }, 0.25)
      .to(loader, { autoAlpha: 0, duration: 0.45, delay: 0.25 });
  }

  gsap.timeline({ delay: 0.85 })
    .to('.hero-line', { yPercent: 0, opacity: 1, duration: 1, stagger: 0.09, ease: 'power4.out' })
    .to('.hero-pill', { opacity: 1, scale: 1, y: 0, duration: 0.65, stagger: 0.1, ease: 'back.out(1.8)' }, '-=0.7')
    .to('.hero-pill-text', { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.08 }, '-=0.45')
    .to('.hero-video-bg', { y: 0, opacity: 1, duration: 1.1 }, '-=1.1')
    .to('.hero-path-svg-left, .hero-path-svg-right', { opacity: 1, scale: 1, duration: 0.8 }, '-=0.9')
    .to(heroPaths, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }, '-=0.8');

  gsap.to('.marquee-track', { xPercent: -33.333, duration: 18, ease: 'none', repeat: -1 });

  document.querySelectorAll('.navbar-link-btn').forEach((button) => {
    const fill = button.querySelector('.stroke-fill');
    gsap.set(fill, { clipPath: 'inset(0 100% 0 0)' });
    button.addEventListener('mouseenter', () => gsap.to(fill, { clipPath: 'inset(0 0% 0 0)', duration: 0.45 }));
    button.addEventListener('mouseleave', () => gsap.to(fill, { clipPath: 'inset(0 100% 0 0)', duration: 0.3 }));
  });

  document.querySelectorAll('.cta-btn, .project-btn').forEach((button) => {
    const fill = button.querySelector('.cta-btn-fill-hover');
    if (!fill) return;
    gsap.set(fill, { scale: 0 });
    button.addEventListener('mouseenter', () => gsap.to(fill, { scale: 1.5, duration: 0.45, ease: 'power2.out' }));
    button.addEventListener('mouseleave', () => gsap.to(fill, { scale: 0, duration: 0.35 }));
  });

  gsap.fromTo('.about-para', { y: 90, opacity: 0 }, {
    y: 0,
    opacity: 1,
    duration: 1.1,
    scrollTrigger: { trigger: '.section-about', start: 'top 65%' }
  });
  gsap.to('.about-pill.first', { x: '-=5em', y: '+=2em', rotation: 11, scrollTrigger: { trigger: '.section-about', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.about-pill.second', { x: '+=4em', y: '-=1em', rotation: -9, scrollTrigger: { trigger: '.section-about', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.about-pill.third', { x: '-=3em', y: '-=3em', rotation: 8, scrollTrigger: { trigger: '.section-about', start: 'top top', end: 'bottom top', scrub: true } });

  const slider = document.querySelector('.showcase-slider');
  const sliderWrapper = document.querySelector('.section-slider-wrapper');
  if (slider && sliderWrapper) {
    const distance = () => Math.max(0, slider.scrollWidth - sliderWrapper.clientWidth);
    gsap.to(slider, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: '.section-slider-showcase',
        start: 'top top',
        end: () => `+=${Math.max(distance(), 1)}`,
        scrub: 1,
        pin: '.section-slider-wrapper',
        anticipatePin: 1
      }
    });
  }

  gsap.utils.toArray('[data-reveal]').forEach((element) => {
    gsap.fromTo(element, { y: 70, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 0.9,
      scrollTrigger: { trigger: element, start: 'top 88%' }
    });
  });

  gsap.utils.toArray('.project-card').forEach((card) => {
    const mainImage = card.querySelector('.project-img');
    const hoverImage = card.querySelector('.project-img-hover');
    const svg = card.querySelector('.project-img-svg');
    const path = svg ? svg.querySelector('path') : null;
    const arrow = card.querySelector('.projects-arrow');
    let length = 0;
    if (path) {
      length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    }
    gsap.set(svg, { opacity: 0 });
    gsap.set(hoverImage, { opacity: 0 });
    card.addEventListener('mouseenter', () => {
      gsap.to(mainImage, { scale: 1.07, duration: 0.7 });
      gsap.to(hoverImage, { opacity: 0.35, duration: 0.4 });
      gsap.to(svg, { opacity: 1, duration: 0.2 });
      if (path) gsap.to(path, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.out' });
      gsap.to(arrow, { x: 6, y: -6, duration: 0.4 });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(mainImage, { scale: 1, duration: 0.7 });
      gsap.to(hoverImage, { opacity: 0, duration: 0.3 });
      if (path) gsap.to(path, { strokeDashoffset: length, duration: 0.35 });
      gsap.to(svg, { opacity: 0, duration: 0.3, delay: 0.2 });
      gsap.to(arrow, { x: 0, y: 0, duration: 0.4 });
    });
  });

  const layers = gsap.utils.toArray('.service-layer');
  if (layers.length > 1) {
    const step = layers[1].offsetTop - layers[0].offsetTop;
    const travel = step * (layers.length - 1);
    gsap.to('.services-layers', {
      y: () => -travel,
      ease: 'none',
      scrollTrigger: {
        trigger: '.section-services-body',
        start: 'top top',
        end: () => `+=${travel * 1.15}`,
        scrub: 1,
        pin: '.section-services-body',
        anticipatePin: 1
      }
    });
  }
  gsap.to('.service-icon .spin', { rotation: 360, duration: 14, ease: 'none', repeat: -1, transformOrigin: '50% 50%' });

  const testimonials = gsap.utils.toArray('.testimonial-item');
  let testimonialIndex = 0;
  const showTestimonial = (next) => {
    if (next === testimonialIndex || next < 0 || next >= testimonials.length) return;
    const current = testimonials[testimonialIndex];
    const incoming = testimonials[next];
    gsap.to(current, { autoAlpha: 0, xPercent: -6, duration: 0.35, onComplete: () => current.classList.remove('is-active') });
    testimonialIndex = next;
    incoming.classList.add('is-active');
    gsap.fromTo(incoming, { autoAlpha: 0, xPercent: 6 }, { autoAlpha: 1, xPercent: 0, duration: 0.5 });
    gsap.to('.side-bar-progress', { height: `${((testimonialIndex + 1) / testimonials.length) * 100}%`, duration: 0.4 });
  };
  const testimonialStage = document.querySelector('.testimonials-body-bg');
  if (testimonialStage) {
    testimonialStage.addEventListener('click', () => showTestimonial((testimonialIndex + 1) % testimonials.length));
    setInterval(() => showTestimonial((testimonialIndex + 1) % testimonials.length), 5200);
  }

  gsap.fromTo('.footer-heading-line', { yPercent: 110, opacity: 0 }, {
    yPercent: 0,
    opacity: 1,
    duration: 1,
    stagger: 0.08,
    scrollTrigger: { trigger: '.footer', start: 'top 75%' }
  });
  gsap.utils.toArray('.footer-link span, .footer-address span').forEach((element) => {
    gsap.fromTo(element, { yPercent: 110, opacity: 0 }, {
      yPercent: 0,
      opacity: 1,
      duration: 0.65,
      scrollTrigger: { trigger: element, start: 'top 98%' }
    });
  });
  gsap.to('.footer-texture', { yPercent: 8, rotation: 5, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
