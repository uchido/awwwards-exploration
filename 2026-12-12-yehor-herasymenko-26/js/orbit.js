(() => {
  const gsap = window.gsap;
  if (!gsap) return;

  const orbit = document.querySelector('.orbit');
  if (!orbit) return;

  gsap.set(orbit, { opacity: 1 });
  gsap.from(orbit, {
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
    delay: 0.5,
  });
})();