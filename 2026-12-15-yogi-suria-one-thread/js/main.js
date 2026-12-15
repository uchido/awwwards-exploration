// One Thread clone — rebuilt static page
// GSAP + ScrollTrigger loaded from CDN as globals

const html = document.documentElement;
const body = document.body;
let soundEnabled = true;

// --- Font preload ---
function loadGeistFont() {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'font';
  link.type = 'font/woff';
  link.crossOrigin = 'anonymous';
  link.href = 'assets/fonts/geist-latin-var.woff';
  document.head.appendChild(link);
}

// --- Cursor ---
const cursor = document.getElementById('cursor');

document.addEventListener('pointermove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

// --- Sound toggle ---
const soundBtn = document.getElementById('sound-btn');
soundBtn.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundBtn.setAttribute('aria-pressed', soundEnabled);
  soundBtn.querySelector('span').textContent = soundEnabled ? 'off' : 'on';
});

// --- Index navigation ---
const indexBtn = document.getElementById('index-btn');
const indexNav = document.getElementById('index');

indexBtn.addEventListener('click', () => {
  const opened = indexNav.classList.toggle('open');
  indexBtn.setAttribute('aria-expanded', opened);
});

// --- Chapter reveals using GSAP + ScrollTrigger ---
const chapters = document.querySelectorAll('.chapter');

chapters.forEach((chapter, chapterIndex) => {
  const chTitle = chapter.querySelector('.ch-title');
  const chRule = chapter.querySelector('.ch-rule');
  const chLine = chapter.querySelector('.ch-line');
  const chStats = chapter.querySelector('.ch-stats');
  const chMeta = chapter.querySelector('.ch-meta');

  if (!chTitle) return;

  // Trigger chapter entry when scrolled into view
  const st = ScrollTrigger.create({
    trigger: chapter,
    start: 'top center',
    end: 'bottom center',
    onEnter: () => {
      chapter.classList.add('on');
      // Stagger reveal title chars
      if (chTitle.querySelectorAll('.ch-char').length) {
        gsap.from(chTitle.querySelectorAll('.ch-char'), {
          y: '.35em',
          opacity: 0,
          filter: 'blur(10px)',
          stagger: 28 / 1000,
          ease: 'power2.out'
        });
      }
      // Reveal rule accent
      gsap.from(chRule, { width: 0, duration: 0.6, ease: 'power2.out' });
      // Reveal line
      gsap.from(chLine, { y: 12, opacity: 0, duration: 1, ease: 'power2.out', delay: 0.2 });
      // Reveal stats
      if (chStats) {
        gsap.from(chStats.querySelectorAll('div'), {
          opacity: 0,
          filter: 'blur(8px)',
          y: 12,
          stagger: 0.12,
          duration: 1,
          ease: 'power2.out',
          delay: 0.4
        });
      }
      // Fade in meta
      gsap.from(chMeta, { opacity: 0, duration: 0.6, ease: 'power2.out', delay: 0.1 });
    },
    onLeaveBack: () => {
      chapter.classList.remove('on');
    }
  });

  // Keep reference so we can kill later if needed
  chapter.__st = st;
});

// --- Footer reveal on scroll ---
ScrollTrigger.create({
  trigger: 'body',
  start: 'top bottom',
  end: 'bottom top',
  onEnter: () => {
    body.classList.add('footer-on');
  },
  onLeaveBack: () => {
    body.classList.remove('footer-on');
  }
});

// --- Work modal (basic toggle) ---
const workModal = document.getElementById('work-modal');

function openWorkModal(project) {
  workModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  const title = workModal.querySelector('#wm-title');
  const desc = workModal.querySelector('#wm-desc');
  if (title && project.title) title.textContent = project.title;
  if (desc && project.desc) desc.textContent = project.desc;
}

// Close modal on backdrop click
workModal.querySelector('.wm-backdrop').addEventListener('click', () => {
  workModal.classList.remove('open');
  document.body.style.overflow = '';
});

// Close on escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && workModal.classList.contains('open')) {
    workModal.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// --- Loader animation ---
const loader = document.getElementById('loader');

gsap.from('.loader-k', { y: 20, opacity: 0, duration: 0.6, delay: 0.2 });
gsap.from('.loader-bar i', { transform: 'scaleX(0)', duration: 0.4, ease: 'power2.out' });
gsap.from('.loader-p', { opacity: 0, y: 10, duration: 0.4, delay: 0.4 });

// Mark loader as done after content loads
setTimeout(() => {
  loader.classList.add('done');
}, 2000);

// --- Intro now pulse ---
const introNow = document.querySelector('.intro-now');
if (introNow) {
  gsap.from(introNow.querySelector('i'), {
    opacity: 0.45,
    duration: 1.2,
    repeat: -1,
    ease: 'power1.inOut'
  });
}

// --- Smooth counter update ---
const countNow = document.getElementById('count-now');
if (countNow) {
  gsap.from(countNow.querySelectorAll('span'), {
    opacity: 0,
    y: 10,
    stagger: 0.1,
    duration: 0.6,
    delay: 1
  });
}

// --- Initialize after font load ---
loadGeistFont();

console.log('One Thread clone initialized');