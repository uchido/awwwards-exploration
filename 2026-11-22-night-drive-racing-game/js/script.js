GSAP.registerPlugin(ScrollTrigger);

// Close motion animation on load
document.addEventListener("DOMContentLoaded", () => {
  const tl = gsap.timeline();

  // Stagger in the glass panel elements
  tl.from(".glass-panel", {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: "power3.out",
  })
    .from(".title", {
      opacity: 0,
      x: -30,
      duration: 0.6,
      ease: "power3.out",
    }, "-=0.4")
    .from(".subtitle", {
      opacity: 0,
      x: -30,
      duration: 0.6,
      ease: "power3.out",
    }, "-=0.3")
    .from(".desc", {
      opacity: 0,
      x: -30,
      duration: 0.6,
      ease: "power3.out",
    }, "-=0.3")
    .from(".start-btn", {
      opacity: 0,
      scale: 0.8,
      duration: 0.5,
      ease: "back.out(1.7)",
    }, "-=0.3")
    .from(".credits", {
      opacity: 0,
      y: 20,
      duration: 0.5,
      ease: "power3.out",
    }, "-=0.3");

  // Start button hover/click ripple
  const startBtn = document.querySelector(".start-btn");
  if (startBtn) {
    startBtn.addEventListener("mouseenter", () => {
      gsap.to(startBtn, {
        y: -4,
        duration: 0.3,
        ease: "power2.out",
      });
    });
    startBtn.addEventListener("mouseleave", () => {
      gsap.to(startBtn, {
        y: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    startBtn.addEventListener("click", (e) => {
      e.preventDefault();
      gsap.to(".page", {
        opacity: 0,
        duration: 0.8,
        ease: "power2.in",
        onComplete: () => {
          // Simulate page transition - could navigate to game
          gsap.set(".page", { display: "none" });
          // Could load the actual game here
          alert("Threejs-Punk Drive - Cyberpunk racing game\n\nThis is a static clone of the Awwwards SOTD landing page.\nThe full game runs via WebGPU at threejspunk.com");
        },
      });
    });
  }

// Minimal scroll reveal for about section if present
  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 50,
      scroll: {
        trigger: el,
        start: "top 80%",
        ease: "power2.out",
      },
      duration: 1,
    });
  });
});