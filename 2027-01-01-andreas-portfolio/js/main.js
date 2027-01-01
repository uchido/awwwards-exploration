document.addEventListener("DOMContentLoaded", function () {
  var canvas = document.querySelector(".sky");
  if (!canvas) return;
  var Sky = window.Sky;
  if (!Sky) return;
  var hero = new Sky.HeroSky(canvas, {
    cell: 22,
    seed: 12,
    wind: 40,
    spreadMs: 900,
    steps: 12,
    peek: 80,
  });
  hero.start();

  gsap.registerPlugin(gsap.plugins.ScrollTrigger);

  var title = document.querySelector(".title");
  if (title) {
    var words = title.querySelectorAll(".word");
    gsap.set(words, { opacity: 0, y: 50 });
    words.forEach(function (word, i) {
      gsap.to(word, {
        opacity: 1,
        y: 0,
        delay: 0.1 + i * 0.08,
        duration: 0.6,
        ease: "power3.out",
      });
    });
  }

  gsap.timeline({ scrollTrigger: { trigger: ".work", start: "top 80%", toggleActions: "play none none none" } })
    .from(".work ul li", { opacity: 0, y: 20, stagger: 0.1, duration: 0.5, ease: "power2.out" });

  gsap.timeline({ scrollTrigger: { trigger: ".writing", start: "top 80%", toggleActions: "play none none none" } })
    .from(".writing ul li", { opacity: 0, y: 20, stagger: 0.1, duration: 0.5, ease: "power2.out" });
});