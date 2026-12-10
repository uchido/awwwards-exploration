// GSAP ScrollTrigger animations for Griflan Labs clone

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger)

  // Loading screen animation
  const loader = document.querySelector('.loading')
  if (loader) {
    gsap.from('.spinner', {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        setTimeout(() => {
          loader.style.opacity = 0
          loader.style.transition = 'opacity 0.5s ease'
          setTimeout(() => loader.remove(), 500)
        }, 1500)
      }
    })
  }

  // Reveal elements on scroll
  const reveals = document.querySelectorAll('.reveal')
  reveals.forEach((el, i) => {
    gsap.from(el, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      delay: i * 0.15,
      scroll: {
        trigger: el,
        start: 'top 85%',
        end: 'bottom 20%',
        toggleActions: 'play reverse reverse play'
      }
    })
  })

  // Hover interaction for links
  const links = document.querySelectorAll('a')
  links.forEach(link => {
    link.addEventListener('mouseenter', () => {
      gsap.to(link, {color: '#FF3831', duration: 0.3})
    })
    link.addEventListener('mouseleave', () => {
      gsap.to(link, {color: '', duration: 0.3})
    })
  })

  // SVG logo subtle animation
  const logo = document.querySelector('svg')
  if (logo) {
    gsap.to(logo, {
      rotate: 360,
      duration: 20,
      repeat: -1,
      ease: 'linear',
      paused: true
    })
    logo.addEventListener('mouseenter', () => gsap.play())
    logo.addEventListener('mouseleave', () => gsap.pause())
  }
})