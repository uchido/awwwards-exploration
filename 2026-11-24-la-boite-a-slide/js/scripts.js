import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"

gsap.registerPlugin(ScrollTrigger)

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  if (!prefersReducedMotion) {
    // Header scroll effect
    const header = document.querySelector("header.header")
    if (header) {
      let lastScroll = 0
      gsap.to(header, {
        backgroundColor: "rgba(18, 0, 66, 0.8)",
        duration: 0.3,
        scrollTrigger: {
          trigger: header,
          start: "top top",
          end: "bottom bottom",
          onUpdate: self => {
            if (self.direction === -1) {
              header.classList.remove("scrolled-up")
              header.classList.add("scrolled-down")
            } else {
              header.classList.remove("scrolled-down")
              header.classList.add("scrolled-up")
            }
          }
        }
      })
    }

    // Hero entrance animation
    gsap.from(".hero__tagline", {
      opacity: 0,
      y: -20,
      duration: 0.8,
      ease: "power3.out",
      delay: 0.2
    })

    gsap.from(".hero__title", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power3.out",
      delay: 0.4
    })

    gsap.from(".hero__description", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power3.out",
      delay: 0.6
    })

    gsap.from(".hero__cta", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power3.out",
      delay: 0.8
    })

    gsap.from(".hero__image img", {
      opacity: 0,
      scale: 0.8,
      duration: 0.8,
      ease: "power3.out",
      delay: 0.6
    })

    // Realisations cards hover effect
    document.querySelectorAll(".realisation-card").forEach(card => {
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out"
        })
      })

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        })
      })
    })

    // Review cards hover effect
    document.querySelectorAll(".review-card").forEach(card => {
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -10,
          duration: 0.3,
          ease: "power2.out"
        })
      })

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          duration: 0.3,
          ease: "power2.out"
        })
      })
    })

    // Marquee animation
    const marquee = document.querySelector(".method__marquee-content")
    if (marquee) {
      const clone = marquee.cloneNode(true)
      marquee.parentNode.appendChild(clone)

      gsap.to([marquee, clone], {
        x: [-window.innerWidth, 0],
        duration: 30,
        ease: "linear",
        repeat: -1
      })
    }

    // Stats counter animation (if present)
    const observerOptions = {
      threshold: 0.3,
      rootMargin: "0px 0px -50px 0px"
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains("animated")) {
          entry.target.classList.add("animated")

          // Animate number counters
          document.querySelectorAll(".superGlass, ._animate").forEach(el => {
            const target = parseFloat(el.getAttribute("data-target") || "0")
            const duration = el.getAttribute("data-duration") || 2

            if (!isNaN(target)) {
              gsap.fromTo(
                el,
                { textContent: 0 },
                {
                  textContent: target,
                  duration: parseFloat(duration),
                  ease: "power2.out",
                  onUpdate: self => {
                    el.textContent = Math.floor(self.targets ? self.targets[0] : self.progress * target)
                  }
                }
              )
            }
          })
        }
      })
    }, observerOptions)

    // Observe all sections
    document.querySelectorAll("section").forEach(section => {
      observer.observe(section)
    })

    // Scroll reveal for steps
    document.querySelectorAll(".method__step").forEach((step, i) => {
      gsap.from(step, {
        opacity: 0,
        y: 40,
        duration: 0.6,
        ease: "power2.out",
        delay: 0.1 * i,
        scrollTrigger: {
          trigger: step,
          start: "top 80%",
          toggleActions: "play reverse reverse play"
        }
      })
    })
  }
})