/*!
 * GSAP + ScrollTrigger for Fine Acts clone
 * Loaded from CDN
 */
document.addEventListener('DOMContentLoaded', function () {
  // Register ScrollTrigger
  gsap.registerPlugin(ScrollTrigger)

  // Initialize custom cursor
  initCustomCursor()

  // Initialize hero text swap
  initHeroTextSwap()

  // Initialize on-scroll reveals
  initScrollReveals()

  // Initialize lazy load images
  initLazyImages()

  // Initialize navigation
  initNavigation()

  // Initialize featured work interactions
  initFeaturedWork()

  // Initialize what we do reveals
  initWhatWeDoReveals()

  // Observe all elements with js-on-scroll-class
  observeScrollElements()
})

function initCustomCursor() {
  const cursor = document.querySelector('.c-custom-cursor')
  if (!cursor) return

  const cursorCircle = cursor.querySelector('.c-custom-cursor__circle')
  const cursorLabels = cursor.querySelector('.c-custom-cursor__labels')
  const cursorLabelVideo = cursor.querySelector('.c-custom-cursor__label--video')
  const cursorLabelReadMore = cursor.querySelector('.c-custom-cursor__label--read-more')
  const cursorLabelDrag = cursor.querySelector('.c-custom-cursor__label--drag')
  const cursorLabelZoom = cursor.querySelector('.c-custom-cursor__label--zoom')

  let mouseX = 0
  let mouseY = 0
  let cursorX = 0
  let cursorY = 0

  // Smooth cursor following
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.15
    cursorY += (mouseY - cursorY) * 0.15
    cursor.style.left = cursorX + 'px'
    cursor.style.top = cursorY + 'px'
    requestAnimationFrame(animateCursor)
  }
  animateCursor()

  // Mouse move event
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX
    mouseY = e.clientY
  })

  // Hover effects for links/buttons
  const hoverElements = document.querySelectorAll('a, button, .fa-nav__link, .fa-fwm__item, .fa-lnk')
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorCircle.style.transform = 'scale(1.5)'
      cursorCircle.style.backgroundColor = 'var(--color-yellow)'
    })
    el.addEventListener('mouseleave', () => {
      cursorCircle.style.transform = 'scale(1)'
      cursorCircle.style.backgroundColor = 'var(--color-white)'
    })
  })
}

function initHeroTextSwap() {
  const title = document.querySelector('.fa-hhm__title')
  if (!title) return

  const swapItems = document.querySelectorAll('.fa-hhm__swap-item')
  const titleStatic = title.querySelector('.fa-hhm__title-static')

  if (!swapItems.length || !titleStatic) return

  // Set up GSAP timeline for text swap
  const tl = gsap.timeline({ paused: true })

  swapItems.forEach((item, index) => {
    tl.to(titleStatic, {
      opacity: 0,
      y: 20,
      duration: 0.4,
      ease: 'power2.out'
    }, index * 0.6)
    tl.to(item, {
      opacity: 1,
      y: 0,
      duration: 0.4,
      ease: 'power2.out'
    }, index * 0.6 + 0.4)
  })

  // Start the swap on load
  tl.play()

  // Optional: mouse enter leave for hero
  const hero = document.querySelector('.fa-hhm')
  if (hero) {
    hero.addEventListener('mouseenter', () => {
      tl.play()
    })
  }
}

function initScrollReveals() {
  // Reveal elements on scroll
  document.querySelectorAll('.js-on-scroll-item').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'bottom 80%',
        toggleActions: 'play reverse play reverse',
        // marker: true, // Remove for production
      }
    })
  })

  // Horizontal line reveals
  document.querySelectorAll('.js-on-scroll-line-horizontal').forEach((el) => {
    gsap.from(el, {
      transformOrigin: '0 50%',
      scaleX: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'bottom 80%',
        toggleActions: 'play reverse play reverse',
      }
    })
  })

  document.querySelectorAll('.js-on-scroll-line-vertical').forEach((el) => {
    gsap.from(el, {
      transformOrigin: '50% 0',
      scaleY: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'bottom 80%',
        toggleActions: 'play reverse play reverse',
      }
    })
  })
}

function initLazyImages() {
  document.querySelectorAll('.js-lazy-load').forEach((img) => {
    if (img.datasetSrc = img.dataset.src) {
      const imgObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            img.src = img.datasetSrc
            img.classList.add('is-loaded')
            observer.unobserve(img)
          }
        })
      })
      imgObserver.observe(img)
    }
  })
}

function initNavigation() {
  const navToggle = document.querySelector('.fa-nav__toggle')
  const mobileNav = document.querySelector('.fa-mn')
  const navLinks = document.querySelectorAll('.fa-mn__link')

  if (!navToggle || !mobileNav) return

  // Toggle mobile nav
  navToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.contains('is-mobile-nav-open')
    if (isOpen) {
      mobileNav.classList.remove('is-mobile-nav-open')
    } else {
      mobileNav.classList.add('is-mobile-nav-open')
    }
  })

  // Close mobile nav when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('is-mobile-nav-open')
    })
  })

  // Header scroll effect
  const header = document.querySelector('.fa-onav')
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        header.classList.add('has-scrolled')
      } else {
        header.classList.remove('has-scrolled')
      }
    })
  }
}

function initFeaturedWork() {
  const featuredImages = document.querySelectorAll('.fa-fwm__image')

  featuredImages.forEach((img) => {
    // Hover scale effect
    img.addEventListener('mouseenter', () => {
      const rm = img.querySelector('.fa-rm')
      if (rm) {
        gsap.to(rm, {
          scale: 1.05,
          duration: 0.3,
          ease: 'power2.out'
        })
      }
    })
    img.addEventListener('mouseleave', () => {
      const rm = img.querySelector('.fa-rm')
      if (rm) {
        gsap.to(rm, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.out'
        })
      }
    })

    // On-scroll reveal
    const circle = img.closest('.fa-fwm__item')?.querySelector('.fa-fwm__circle')
    const text = img.closest('.fa-fwm__item')?.querySelector('.fa-fwm__text')

    if (circle || text) {
      gsap.from([circle, text], {
        opacity: 0,
        x: 20,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: img,
          start: 'bottom 80%',
          toggleActions: 'play reverse play reverse'
        }
      })
    }
  })
}

function initWhatWeDoReveals() {
  const whatDoItems = document.querySelectorAll('.fa-wwdm__item')

  whatDoItems.forEach((item, index) => {
    gsap.from(item, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: 'power3.out',
      delay: index * 0.1,
      scrollTrigger: {
        trigger: item,
        start: 'bottom 80%',
        toggleActions: 'play reverse play reverse'
      }
    })
  })
}

function observeScrollElements() {
  // Observe all js-on-scroll elements
  const scrollElements = document.querySelectorAll(
    '.js-on-scroll-title, .js-on-scroll-subtitle, .js-on-load-home-title'
  )

  scrollElements.forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'center 80%',
        // markern: true,
      }
    })
  })
}