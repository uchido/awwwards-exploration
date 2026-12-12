(() => {
  const gsap = window.gsap;
  if (!gsap) return;

  const viewSwitch = document.querySelector('[data-swap]');
  if (!viewSwitch) return;

  const items = document.querySelectorAll('.view-switch-item');
  if (items.length === 0) return;

  const updateActive = () => {
    items.forEach((item, i) => {
      if (item.classList.contains('is-active')) {
        gsap.to(item.querySelector('span'), {
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          delay: i * 0.1,
        });
      }
    });
  };

  items.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      items.forEach((i) => i.classList.remove('is-active'));
      item.classList.add('is-active');
      updateActive();
    });
  });

  gsap.set(items, { y: 20 });
  gsap.to(items, {
    y: 0,
    duration: 0.8,
    ease: 'power2.out',
    stagger: 0.1,
    delay: 0.3,
  });
})();