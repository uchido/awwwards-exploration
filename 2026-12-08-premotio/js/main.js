gsap.registerPlugin(ScrollTrigger)

// App loader
const loaderTl = gsap.timeline({defaults:{duration:1}})
loaderTl.to('.app-loader__count', {opacity:0, y:-20, ease:'power2.out'})
loaderTl.to('.app-loader', {opacity:0, pointerEvents:'none', ease:'power2.out'}, '<-0.5')
gsap.set('.app-loader', {display:'none'})

// Initialize lenis smooth scroll if present
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  wrapper: document.body,
  cursor: true
})
function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// Navbar hover effect
document.querySelectorAll('.app-nav__links a').forEach(link => {
  link.addEventListener('mouseenter', () => {
    link.style.color = 'var(--fg)'
  })
  link.addEventListener('mouseleave', () => {
    link.style.color = 'var(--fg-secondary)'
  })
})

// Reveal on scroll
document.querySelectorAll('[data-reveal]').forEach((el, i) => {
  gsap.from(el, {
    opacity:0,
    y:40,
    duration:0.8,
    ease:'power3.out',
    delay:i * 0.1,
    scrollTrigger:{trigger:el, start:'top 80%', toggleActions:'play reverse play reverse'}
  })
})

// Marquee flip
const marqueeElements = document.querySelectorAll('.hero__marquee,.start__marquee')
marqueeElements.forEach(marquee => {
  const track = marquee.querySelector('.marquee-track')
  const words = marquee.querySelectorAll('.marquee-word')
  if (!track || words.length < 2) return

  const totalWidth = Array.from(words).reduce((sum, w) => sum + w.offsetWidth, 0)
  track.style.width = `${totalWidth * 2}px`

  const tl = gsap.timeline({repeat:-1})
  tl.to(track, {x: -totalWidth, ease:'none', duration:20})
  tl.to(track, {x: 0, ease:'none', duration:0, immediateKill:false})
})

// Price roll digit flip
function initPriceRoll() {
  document.querySelectorAll('.price-roll').forEach(roll => {
    const figure = roll.querySelector('.price-roll__figure')
    const strip = figure.querySelector('.price-roll__strip')
    if (!strip) return

    const digits = strip.querySelectorAll('.price-roll__digit')
    const num = parseInt(roll.dataset.value || '0')
    const digitsStr = num.toString().padStart(digits.length, '0')

    digits.forEach((digit, i) => {
      digit.textContent = digitsStr[i]
    })

    let isFlipping = false
    roll.addEventListener('mouseenter', () => {
      if (isFlipping) return
      isFlipping = true

      const currentTransform = window.getComputedStyle(strip).transform
      const startTransform = currentTransform !== 'matrix(1, 0, 0, 1, 0, 0)' ? currentTransform : 'translateY(0)'

      gsap.fromTo(strip, 
        {y:0}, 
        {y:-50, rotationX:90, duration:0.4, ease:'power2.in', 
         onComplete:() => {
           gsap.set(digits, {y:0})
           gsap.set(strip, {y:0, rotationX:0})
           isFlipping = false
         }
        }
      )
    })
  })
}
initPriceRoll()

// Smooth highlight on nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault()
    const targetId = this.getAttribute('href')
    const targetElement = document.querySelector(targetId)
    if (targetElement) {
      targetElement.scrollIntoView({behavior: 'smooth'})
    }
  })
})