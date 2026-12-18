import { createRequire } from 'node:module';
const require = createRequire('/home/ubuntu/.npm-global/lib/node_modules/agent-browser/package.json');
const { chromium } = require('playwright-core');
const EXE = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux/chrome';
const OUT = new URL('.', import.meta.url).pathname;

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await page.goto('https://quynh.moe/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForTimeout(3800);

const dump = await page.evaluate(() => {
  const stack = (x, y) => document.elementsFromPoint(x, y).slice(0, 5).map((el) => {
    const cs = getComputedStyle(el);
    const b = getComputedStyle(el, '::before');
    const a = getComputedStyle(el, '::after');
    return {
      sel: el.tagName + '.' + (typeof el.className === 'string' ? el.className.split(' ').slice(0, 3).join('.') : ''),
      bg: cs.backgroundColor, op: cs.opacity, z: cs.zIndex, vis: cs.visibility,
      before: b.content !== 'none' ? { bg: b.backgroundColor, content: b.content.slice(0, 30) } : null,
      after: a.content !== 'none' ? { bg: a.backgroundColor, content: a.content.slice(0, 30) } : null,
    };
  });
  const painted = [];
  document.querySelectorAll('*').forEach((el) => {
    const cs = getComputedStyle(el);
    const bg = cs.backgroundColor;
    if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
      const r = el.getBoundingClientRect();
      if (r.width > 400 && r.height > 300) painted.push({ sel: el.tagName + '.' + (typeof el.className === 'string' ? el.className.split(' ').slice(0, 3).join('.') : ''), bg, op: cs.opacity, rect: [r.x, r.y, r.width, r.height].map(Math.round), filter: cs.filter, blend: cs.mixBlendMode });
    }
    const b = getComputedStyle(el, '::before');
    if (b.content !== 'none' && b.backgroundColor && b.backgroundColor !== 'rgba(0, 0, 0, 0)') {
      painted.push({ sel: 'BEFORE ' + el.tagName + '.' + (typeof el.className === 'string' ? el.className.split(' ').slice(0, 2).join('.') : ''), bg: b.backgroundColor, op: b.opacity, rect: 'pseudo' });
    }
  });
  return {
    t: performance.now() | 0,
    pt100: stack(100, 300),
    pt400: stack(400, 450),
    pt800: stack(800, 449),
    painted,
    rootInline: document.querySelector('.ls-root')?.getAttribute('style'),
    panelInline: document.querySelector('.ls-panel')?.getAttribute('style'),
    maskInline: document.querySelector('.ls-mask')?.getAttribute('style'),
    htmlStyle: document.documentElement.getAttribute('style'),
    bodyBg: getComputedStyle(document.body).backgroundColor,
    homeBg: getComputedStyle(document.querySelector('.home') || document.body).backgroundColor,
    canvases: [...document.querySelectorAll('canvas')].map((c) => ({ cls: c.className, w: c.width, h: c.height, style: c.getAttribute('style') })),
  };
});
console.log(JSON.stringify(dump, null, 1));
await page.screenshot({ path: OUT + 'probe-orange.png' });
await browser.close();
