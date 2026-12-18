import { createRequire } from 'node:module';
const require = createRequire('/home/ubuntu/.npm-global/lib/node_modules/agent-browser/package.json');
const { chromium } = require('playwright-core');
const EXE = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux/chrome';
const OUT = new URL('.', import.meta.url).pathname;
const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await page.goto('https://quynh.moe/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForTimeout(8000);
const r = await page.evaluate(() => {
  const st = document.createElement('style'); st.textContent = '*{pointer-events:auto !important}'; document.head.appendChild(st);
  const stack = (x,y) => document.elementsFromPoint(x,y).slice(0,8).map(el => {
    const cs = getComputedStyle(el);
    return { sel: el.tagName + (typeof el.className==='string'&&el.className? '.'+el.className.split(' ').slice(0,3).join('.') : ''), bg: cs.backgroundColor, op: cs.opacity, z: cs.zIndex, vis: cs.visibility, blend: cs.mixBlendMode, filter: cs.filter, w: cs.width, h: cs.height, pos: cs.position, inline: (el.getAttribute('style')||'').slice(0,200) };
  });
  const canvases = [...document.querySelectorAll('canvas')].map(c => ({ cls: c.className, w: c.width, h: c.height, z: getComputedStyle(c).zIndex, op: getComputedStyle(c).opacity, blend: getComputedStyle(c).mixBlendMode, inline: c.getAttribute('style') }));
  // pseudo elements on ls-root chain
  const pseudos = [];
  ['.ls-root','.ls-mask','.ls-panel','.home','#root','body','html'].forEach(sel => {
    const el = document.querySelector(sel); if (!el) return;
    ['::before','::after'].forEach(p => { const cs = getComputedStyle(el,p); if (cs.content !== 'none') pseudos.push({ sel, p, content: cs.content.slice(0,40), bg: cs.backgroundColor, bgImg: cs.backgroundImage.slice(0,80), op: cs.opacity, w: cs.width, h: cs.height, pos: cs.position }); });
  });
  return { t: performance.now()|0, stack100: stack(100,300), stack400: stack(400,450), canvases, pseudos,
    maskOp: getComputedStyle(document.querySelector('.ls-mask')).opacity,
    panelOp: getComputedStyle(document.querySelector('.ls-panel')).opacity,
    lines: [...document.querySelectorAll('.ls-line')].map(e=>e.textContent) };
});
console.log(JSON.stringify(r,null,1));
await page.screenshot({ path: OUT+'probe5.png' });
await browser.close();
