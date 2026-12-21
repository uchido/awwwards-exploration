gsap.registerPlugin(ScrollTrigger);

// Initialize Locomotive Scroll for smooth scrolling (since original uses Next.js)
const scroll = new LocomotiveScroll({
  smooth: true,
  class: "is-compensating"
});

// Hero section reveal animation
gsap.from(".hero h1", {
  opacity: 0,
  y: 40,
  duration: 1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".hero",
    start: "top 80%",
    end: "top 40%",
    toggleActions: "play reverse play reverse"
  }
});

gsap.from(".hero p", {
  opacity: 0,
  y: 30,
  duration: 0.8,
  ease: "power2.out",
  delay: 0.2,
  scrollTrigger: {
    trigger: ".hero",
    start: "top 75%",
    end: "top 35%",
    toggleActions: "play reverse play reverse"
  }
});

gsap.from(".hero .cta .btn:first-child", {
  opacity: 0,
  x: -30,
  duration: 0.6,
  ease: "power2.out",
  delay: 0.4,
  scrollTrigger: {
    trigger: ".hero",
    start: "top 70%",
    end: "top 30%",
    toggleActions: "play reverse play reverse"
  }
});

gsap.from(".hero .cta .btn:last-child", {
  opacity: 0,
  x: 30,
  duration: 0.6,
  ease: "power2.out",
  delay: 0.5,
  scrollTrigger: {
    trigger: ".hero",
    start: "top 70%",
    end: "top 30%",
    toggleActions: "play reverse play reverse"
  }
});

// Story sections - stagger reveal
gsap.from(".story-card", {
  opacity: 0,
  y: 40,
  duration: 0.8,
  ease: "power2.out",
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".story-section",
    start: "top 80%",
    end: "top 40%",
    toggleActions: "play reverse play reverse"
  }
});

// Service cards fade in
gsap.from(".service-card", {
  opacity: 0,
  y: 30,
  duration: 0.7,
  ease: "power2.out",
  stagger: 0.15,
  scrollTrigger: {
    trigger: ".services-section",
    start: "top 80%",
    end: "top 40%",
    toggleActions: "play reverse play reverse"
  }
});

// Process steps animation
gsap.from(".process-item", {
  opacity: 0,
  x: -30,
  duration: 0.7,
  ease: "power2.out",
  stagger: 0.15,
  scrollTrigger: {
    trigger: ".process-section",
    start: "top 80%",
    end: "top 40%",
    toggleActions: "play reverse play reverse"
  }
});

// Impact numbers count animation
gsap.from(".impact-number", {
  opacity: 0,
  y: 30,
  duration: 0.8,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".impact-section",
    start: "top 80%",
    end: "top 40%",
    onEnter: (elements) => {
      const numbers = elements.target.querySelectorAll(".impact-number");
      numbers.forEach((num) => {
        const target = parseFloat(num.textContent.replace(/[^0-9]/g, ""));
        if (target > 0) {
          gsap.fromTo(
            num,
            { innerText: 0 },
            {
              innerText: target,
              duration: 1,
              ease: "power2.out",
              update: function () {
                num.innerText = this.targets ? this.targets[0].innerText : Math.floor(this.target);
              }
            }
          );
        }
      });
    }
  }
});

// FAQ accordion animation
document.querySelectorAll(".accordion-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    
    btn.setAttribute("aria-expanded", !isOpen);
    content.classList.toggle("hidden");
    content.style.maxHeight = isOpen ? "0px" : content.scrollHeight + "px";
  });
});

// Sticky header shadow on scroll
gsap.defaults({ duration: 0.3 });

window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";
  } else {
    header.style.boxShadow = "none";
  }
});

// Parallax effect on story images
document.querySelectorAll("[data-parallax]").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, { x: x * 20, y: y * 20, duration: 0.5, ease: "power2.out" });
  });
  
  el.addEventListener("mouseleave", () => {
    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "power2.out" });
  });
});