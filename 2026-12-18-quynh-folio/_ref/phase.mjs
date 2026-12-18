import { createRequire } from 'node:module';
const require = createRequire('/home/ubuntu/.npm-global/lib/node_modules/agent-browser/package.json');
const { chromium } = require('playwright-core');
const EXE = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux/chrome';
const OUT = new URL('.', import.meta.url).pathname;

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await page.goto('https://quynh.moe/', { waitUntil: 'domcontentloaded', timeout: 60000 });

for (let i = 0; i < 70; i++) {
  const s = await page.evaluate(() => {
    const g = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        bg: cs.backgroundColor, op: cs.opacity, vis: cs.visibility, clip: cs.clipPath,
        tr: cs.transform.slice(0, 70), color: cs.color, style: el.getAttribute('style')?.slice(0, 220) || '',
        rect: [r.x, r.y, r.width, r.height].map(Math.round),
      };
    };
    return {
      t: Math.round(performance.now()),
      panel: g('.ls-panel'), mask: g('.ls-mask'), root: g('.ls-root'), lines: g('.ls-lines'),
      maskChildren: g('.ls-lines') ? [...document.querySelectorAll('.ls-lines > *')].map((e) => ({ c: e.className, tr: getComputedStyle(e).transform, op: getComputedStyle(e).opacity, fs: getComputedStyle(e).fontSize, txt: e.textContent })) : null,
      lineSpans: [...document.querySelectorAll('.ls-line')].map((e) => ({ txt: e.textContent, tr: getComputedStyle(e).transform, op: getComputedStyle(e).opacity, fs: getComputedStyle(e).fontSize, h: Math.round(e.getBoundingClientRect().height), y: Math.round(e.getBoundingClientRect().y) })),
      cat: g('.ls-cat'),
      canvases: [...document.querySelectorAll('canvas')].map((c) => ({ cls: c.className, w: c.width, h: c.height })),
      homeOp: document.querySelector('.home') ? getComputedStyle(document.querySelector('.home')).opacity : null,
      panelsTr: document.querySelector('.panels') ? getComputedStyle(document.querySelector('.panels')).transform : null,
      theme: document.documentElement.getAttribute('data-theme'),
    };
  });
  console.log(JSON.stringify(s));
  if (i === 20 || i === 30 || i === 40) await page.screenshot({ path: `${OUT}phase-${i}.png` });
  await page.waitForTimeout(200);
}
await browser.close();
