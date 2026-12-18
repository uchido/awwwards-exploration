import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('/home/ubuntu/.npm-global/lib/node_modules/agent-browser/package.json');
const { chromium } = require('playwright-core');

const EXE = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux/chrome';
const OUT = new URL('.', import.meta.url).pathname;

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
page.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 300)));

await page.goto('https://quynh.moe/', { waitUntil: 'domcontentloaded', timeout: 60000 });

// sample loader colors over time
for (let i = 0; i < 24; i++) {
  const s = await page.evaluate(() => {
    const g = (sel, props) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const cs = getComputedStyle(el);
      const o = { sel };
      props.forEach((p) => (o[p] = cs[p]));
      const r = el.getBoundingClientRect();
      o.rect = [r.x, r.y, r.width, r.height].map(Math.round);
      return o;
    };
    return {
      t: performance.now() | 0,
      lsRoot: g('.ls-root', ['--color-bg', 'opacity', 'visibility']),
      lsPanel: g('.ls-panel', ['backgroundColor', 'opacity', 'visibility', 'transform']),
      lsMask: g('.ls-mask', ['opacity', 'clipPath', 'visibility']),
      lsLines: g('.ls-lines', ['--gap', 'opacity']),
      home: g('.home', ['opacity', 'filter', 'backgroundColor', 'inert']),
      body: g('body', ['backgroundColor']),
      root: g('#root', ['backgroundColor']),
      ws: g('.ws', ['opacity', 'visibility', 'transform']),
      grain: g('.film-grain', ['opacity']),
    };
  });
  console.log(JSON.stringify(s));
  if (i % 3 === 0) await page.screenshot({ path: `${OUT}seq-${String(i).padStart(2, '0')}.png` });
  await page.waitForTimeout(350);
}

await page.waitForTimeout(4000);
await page.screenshot({ path: OUT + 'after-loader.png' });

const layout = await page.evaluate(() => {
  const out = {};
  const els = {
    home: '.home', panels: '.panels', left: '.panel-left', right: '.panel-right',
    plTop: '.pl-top', plClock: '.pl-clock', plFoot: '.pl-foot',
    header: '.site-header', nav: '.site-header-nav', email: '.site-header-email',
    prScroll: '.pr-scroll', prInner: '.pr-scroll-inner',
    ws: '.ws', wsStage: '.ws-stage', wsHero: '.ws-hero', wsIn: '.ws-hero .ws-in',
    wsInfo: '.ws-info', wsIdx: '.ws-idx', wsCats: '.ws-cats', wsTicks: '.ws-ticks',
    wsNames: '.ws-names', wsYr: '.ws-yr', wsSlides: '.ws-slides', wsSlide: '.ws-slide',
    orbit: '.orbit-clock', orbitCenter: '.orbit-center', lsRoot: '.ls-root',
    cursor: '.cursor',
  };
  for (const [k, sel] of Object.entries(els)) {
    const el = document.querySelector(sel);
    if (!el) { out[k] = null; continue; }
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    out[k] = {
      rect: [r.x, r.y, r.width, r.height].map((n) => Math.round(n * 10) / 10),
      display: cs.display, position: cs.position, bg: cs.backgroundColor, color: cs.color,
      font: cs.fontFamily.slice(0, 40), fs: cs.fontSize, fw: cs.fontWeight, lh: cs.lineHeight,
      ls: cs.letterSpacing, tt: cs.textTransform, gap: cs.gap, padding: cs.padding, margin: cs.margin,
      border: cs.border, radius: cs.borderRadius, z: cs.zIndex, opacity: cs.opacity,
      overflow: cs.overflow, flex: cs.flex, grid: cs.gridTemplateColumns + ' / ' + cs.gridTemplateRows,
      transform: cs.transform, visibility: cs.visibility,
    };
  }
  // computed style of first ws item / names
  const pick = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return { rect: [r.x, r.y, r.width, r.height].map(Math.round), fs: cs.fontSize, fw: cs.fontWeight, lh: cs.lineHeight, ls: cs.letterSpacing, tt: cs.textTransform, color: cs.color, ff: cs.fontFamily.slice(0, 60) };
  };
  out.samples = {
    wsIdx: pick('.ws-idx .ws-slot-in span'),
    wsCat: pick('.ws-cats .ws-item span'),
    wsName: pick('.ws-names .ws-item span'),
    wsYr: pick('.ws-yr span'),
    plTop: pick('.pl-top'),
    orbitCenter: pick('.orbit-center'),
    navA: pick('.site-header-nav a'),
    email: pick('.site-header-email'),
    invert: pick('.pl-invert'),
    sound: pick('.pl-sound-label'),
    heroImg: pick('.ws-hero img'),
    thumb: pick('.ws-thumb'),
  };
  out.images = [...document.querySelectorAll('img')].map((i) => ({ src: i.currentSrc || i.src, w: i.naturalWidth, h: i.naturalHeight, rect: [i.getBoundingClientRect().width, i.getBoundingClientRect().height].map(Math.round) }));
  out.bodyScroll = { sh: document.documentElement.scrollHeight, ch: document.documentElement.clientHeight, prScrollSH: document.querySelector('.pr-scroll')?.scrollHeight, prScrollCH: document.querySelector('.pr-scroll')?.clientHeight };
  out.homeAttrs = [...document.querySelector('.home').attributes].map((a) => a.name + '=' + a.value);
  return out;
});
fs.writeFileSync(OUT + 'layout.json', JSON.stringify(layout, null, 2));
console.log(JSON.stringify(layout.samples, null, 2));

// try wheel interactions on the ws
for (let i = 0; i < 3; i++) {
  await page.mouse.move(800, 500);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${OUT}wheel-${i}.png` });
}
const after = await page.evaluate(() => ({
  homeAttrs: [...document.querySelector('.home').attributes].map((a) => a.name + '=' + a.value),
  wsIdx: document.querySelector('.ws-idx')?.innerText,
  wsYr: document.querySelector('.ws-yr')?.innerText,
  wsName: document.querySelector('.ws-names .is-active')?.innerText,
  active: [...document.querySelectorAll('.ws')].map((w) => w.className),
}));
console.log('after wheel', JSON.stringify(after));
await browser.close();
