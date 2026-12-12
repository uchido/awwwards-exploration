(() => {
  const gsap = window.gsap;
  if (!gsap) return;

  const work = document.querySelector('.work');
  if (!work) return;

  gsap.set(work, { visibility: 'hidden' });

  const viewSwitch = document.querySelector('[data-view]');
  if (!viewSwitch) return;

  const items = document.querySelectorAll('.view-switch-item');
  if (items.length === 0) return;

  items.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      items.forEach((i) => i.classList.remove('is-active'));
      item.classList.add('is-active');
    });
  });

  gsap.from(work, {
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
    delay: 1,
  });
})();