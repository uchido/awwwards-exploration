gsap.registerPlugin(ScrollTrigger);

const scene = document.getElementById('scene');
const journey = document.getElementById('journey');
const header = document.querySelector('header');
const footer = document.querySelector('footer');
const caption = document.getElementById('caption');
const status = document.getElementById('status');

// Initialize Three.js-like particle field for background ambience
const particles = [];
const particleCount = 80;

for (let i = 0; i < particleCount; i++) {
  const p = document.createElement('div');
  p.style.position = 'fixed';
  p.style.width = '2px';
  p.style.height = '2px';
  p.style.background = '#FCF4E9';
  p.style.opacity = '0.3';
  p.style.left = `${Math.random() * 100}%`;
  p.style.top = `${Math.random() * 100}%`;
  p.style.pointerEvents = 'none';
  document.body.appendChild(p);
  particles.push(p);
}

// Float particles animation
particles.forEach((p, i) => {
  const duration = 20 + Math.random() * 20;
  const xOffset = (Math.random() - 0.5) * 200;
  const yOffset = (Math.random() - 0.5) * 200;
  gsap.to(p, {
    x: xOffset,
    y: yOffset,
    opacity: 0.1,
    duration,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: i * 0.1
  });
});

// Header fade-in on load
gsap.from(header, {
  y: -30,
  opacity: 0,
  duration: 1,
  ease: 'power3.out',
  delay: 0.5
});

// Caption staggered reveal
gsap.from('#caption > *', {
  y: 20,
  opacity: 0,
  duration: 0.8,
  stagger: 0.15,
  ease: 'power3.out',
  delay: 1
});

// Nav button hover glow
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    gsap.to(btn, { color: '#FBF4E6', duration: 0.3 });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { color: '#777', duration: 0.3 });
  });
});

// Scroll-triggered journey section fades
gsap.utils.toArray('#journey > div').forEach((section, i) => {
  gsap.from(section, {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      end: 'bottom 20%',
      toggleActions: 'play reverse pause reverse',
      scrub: 0.3
    }
  });
});

// Parallax effect on mouse movement for the canvas
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 50;
  const y = (e.clientY / window.innerHeight - 0.5) * 50;
  gsap.to(scene?.position || {}, {
    x: -x,
    y: -y,
    duration: 1,
    ease: 'power2.out'
  });
});

// Sound interaction hint
const setupSoundBtn = () => {
  const soundNotice = document.createElement('div');
  soundNotice.style.position = 'fixed';
  soundNotice.style.bottom = '28px';
  soundNotice.style.right = '30px';
  soundNotice.style.color = '#777';
  soundNotice.style.fontSize = '11px';
  soundNotice.style.letterSpacing = '.1em';
  soundNotice.textContent = 'Click to enable sound';
  soundNotice.addEventListener('click', () => {
    gsap.fromTo(soundNotice, { opacity: 0, y: 10 }, { opacity: 0, y: -10, duration: 0.5 });
    setTimeout(() => soundNotice.remove(), 500);
  });
  document.body.appendChild(soundNotice);
  gsap.to(soundNotice, { opacity: 0, duration: 3, delay: 5 });
};

setupSoundBtn();

// Respect reduced motion
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.globalTimeline.timeScale(0);
}