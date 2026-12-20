gsap.registerPlugin(ScrollTrigger)

// Hero text staggered reveal
gsap.from(".home-heading-word", {
  opacity: 0,
  y: 40,
  stagger: 0.15,
  duration: 0.8,
  ease: "power3.out",
  scrollTrigger: {
    trigger: "#home",
    start: "top 80%",
    toggleActions: "play reverse play reverse"
  }
})

// Section fade-up reveals
gsap.from(".section", {
  opacity: 0,
  y: 40,
  duration: 0.8,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".section",
    start: "top 85%",
    toggleActions: "play reverse play reverse",
    once: true
  }
})

// Home steps staggered-in
gsap.from(".home-steps-item", {
  opacity: 0,
  y: 60,
  stagger: 0.2,
  duration: 0.6,
  ease: "power2.out",
  scrollTrigger: {
    trigger: "#home-steps",
    start: "top 80%",
    toggleActions: "play reverse play reverse"
  }
})

// FAB button scroll effect
gsap.from("#fab", {
  opacity: 0,
  y: 40,
  duration: 0.6,
  ease: "power2.out",
  scrollTrigger: {
    trigger: "#home",
    start: "top 80%",
    end: "bottom 20%",
    toggleActions: "play reverse play reverse"
  }
})

// Comparison chart animation
gsap.from("#home-comparison-chart .home-comparison-line", {
  opacity: 0,
  x: -30,
  stagger: 0.1,
  duration: 0.6,
  ease: "power2.out",
  scrollTrigger: {
    trigger: "#home-comparison",
    start: "top 85%",
    toggleActions: "play reverse play reverse"
  }
})

// Progress bar animation for home-steps
gsap.from("#home-steps-ring", {
  strokeDasharray: 0,
  strokeDashoffset: 251,
  duration: 1,
  ease: "power2.out",
  scrollTrigger: {
    trigger: "#home-steps",
    start: "top 90%",
    end: "bottom 90%",
    onEnter: () => {
      gsap.to("#home-steps-fill > path", {
        strokeDasharray: "251",
        strokeDashoffset: 0,
        duration: 1.5,
        ease: "power2.out"
      })
    }
  }
})

// Navigation link hover effect
document.querySelectorAll(".menu-card-link").forEach(link => {
  link.addEventListener("mouseenter", () => {
    gsap.to(link.querySelector(".menu-card-label"), {
      y: -4,
      duration: 0.3,
      ease: "power2.out"
    })
  })
  link.addEventListener("mouseleave", () => {
    gsap.to(link.querySelector(".menu-card-label"), {
      y: 0,
      duration: 0.3,
      ease: "power2.out"
    })
  })
})