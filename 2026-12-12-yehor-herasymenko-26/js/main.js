(() => {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (!gsap) return;

  document.addEventListener('DOMContentLoaded', () => {
    gsap.defaults({ duration: 1 });

    const timeline = gsap.timeline({ delay: 0.5 });

    timeline.from('.corner--tl, .corner--bl, .corner--br', {
      y: 20,
      opacity: 0,
      stagger: 0.2,
      ease: 'power2.out',
    });

    timeline.from('.menu', {
      x: -50,
      opacity: 0,
      ease: 'power2.out',
    }, '-=0.5');

    timeline.from('.view-switch', {
      x: 30,
      opacity: 0,
      ease: 'power2.out',
    }, '-=0.5');

    if (ScrollTrigger) {
      ScrollTrigger.defaults({ start: 'top 80%' });
    }

    gsap.from('.ruler', {
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
    });

    gsap.from('.work', {
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
    });

    document.querySelectorAll('a[pill-label]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
      });
    });
  });
})();