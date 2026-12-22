// GSAP and ScrollTrigger are loaded from CDN in index.html
// This file is the module entry point for any additional init

/**
 * Nav link underline hover effect
 */
document.addEventListener('DOMContentLoaded', function() {
  var navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(function(link) {
    var underline = document.createElement('span');
    underline.className = 'nav-link-underline';
    underline.style.cssText = [
      'position: absolute',
      'bottom: 0',
      'left: 0',
      'height: 2px',
      'background-color: var(--color-fg)',
      'width: 0',
      'transition: width var(--transition-duration) var(--ease-out-sine)',
      'pointer-events: none'
    ].join(';');

    link.style.position = 'relative';
    link.appendChild(underline);

    link.addEventListener('mouseenter', function() {
      gsap.to(underline, {
        width: '100%',
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    link.addEventListener('mouseleave', function() {
      gsap.to(underline, {
        width: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });
});

/**
 * Staggered reveal on scroll
 */
document.addEventListener('DOMContentLoaded', function() {
  if (typeof window.gsap === 'undefined') return;

  ScrollTrigger.register(window.gsap);

  // Reveal elements on scroll
  var reveals = document.querySelectorAll('[data-reveal]');

  reveals.forEach(function(reveal) {
    window.gsap.from(reveal, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: reveal,
        start: 'top 85%',
        toggleActions: 'play reverse play reverse'
      }
    });
  });

  // Staggered card reveal
  var cards = document.querySelectorAll('.stock-card, .pilot-card, .legend-item');
  if (cards.length > 0) {
    window.gsap.from(cards, {
      opacity: 0,
      y: 30,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.pick-stocks, .pilot-stories, .legends',
        start: 'top 80%',
        toggleActions: 'play reverse play reverse'
      }
    });
  }

  // Progress bar on scroll (header)
  var header = document.querySelector('.nav_menu');
  if (header) {
    window.gsap.from(header, {
      backgroundColor: 'rgba(13, 13, 13, 0.9)',
      duration: 0.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        onUpdate: function() {
          var scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
          var bgOpacity = 0.9 * scrollPercent;
          header.style.backgroundColor = 'rgba(13, 13, 13, ' + bgOpacity + ')';
        }
      }
    });
  }

  // Hero ticker infinite scroll
  var ticker = document.querySelector('.stock-ticker');
  if (ticker) {
    var tickerWidth = ticker.scrollWidth;
    var container = ticker.parentElement;
    var containerWidth = container.clientWidth;

    if (tickerWidth > containerWidth) {
      window.gsap.fromTo(ticker,
        { x: 0 },
        {
          x: -(tickerWidth - containerWidth),
          duration: 20,
          ease: 'none',
          repeat: -1,
          yoyo: true
        }
      );
    }
  }

  // Parallax effect on hero image
  var heroImage = document.querySelector('.hero-image');
  if (heroImage) {
    document.addEventListener('mousemove', function(e) {
      var x = (e.clientX / window.innerWidth - 0.5) * 20;
      var y = (e.clientY / window.innerHeight - 0.5) * 20;
      window.gsap.to(heroImage, {
        x: x,
        y: y,
        duration: 1,
        ease: 'power2.out'
      });
    });
  }
});

/**
 * Button hover effect
 */
document.addEventListener('DOMContentLoaded', function() {
  var buttons = document.querySelectorAll('.btn');

  buttons.forEach(function(btn) {
    var bg = btn.style.backgroundColor;

    btn.addEventListener('mouseover', function() {
      if (btn.classList.contains('btn--on-dark')) {
        gsap.to(btn, {
          borderColor: 'var(--color-fg)',
          color: 'var(--color-fg)',
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });

    btn.addEventListener('mouseleave', function() {
      if (btn.classList.contains('btn--on-dark')) {
        gsap.to(btn, {
          borderColor: 'var(--color-border)',
          color: 'var(--color-fg)',
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });
  });
});

/**
 * Smooth scroll for anchor links
 */
document.addEventListener('DOMContentLoaded', function() {
  var smoothLinks = document.querySelectorAll('a[href^="#"]:not([href="#"]):not([href="#main"]):not([href="#strategy"]):not([href="#pillots"]):not([href="#stats"]):not([href="#legends"]):not([href="#cta"])');

  smoothLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      var targetId = this.getAttribute('href').substring(1);
      var targetElement = document.getElementById(targetId);

      if (targetElement) {
        e.preventDefault();
        window.gsap.to(window, {
          duration: 1,
          scrollTo: {
            y: targetElement,
            autoKill: true
          },
          ease: 'power2.inOut'
        });
      }
    });
  });
});

/**
 * Image error handling - replace failed images with placeholders
 */
document.addEventListener('DOMContentLoaded', function() {
  var images = document.querySelectorAll('img[data-src]');

  images.forEach(function(img) {
    img.onload = function() {
      img.classList.remove('failed');
      img.style.opacity = 1;
    };

    img.onerror = function() {
      img.classList.add('failed');
      img.style.opacity = 0;
    };
  });
});