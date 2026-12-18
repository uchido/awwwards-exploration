import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('/home/ubuntu/.npm-global/lib/node_modules/agent-browser/package.json');
const { chromium } = require('playwright-core');
const EXE = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux/chrome';
const OUT = new URL('.', import.meta.url).pathname;

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await page.goto('https://quynh.moe/', { waitUntil: 'domcontentloaded', timeout: 60000 });

for (let i = 0; i < 40; i++) {
  const r = await page.evaluate(() => {
    const root = document.querySelector('.ls-root');
    if (!root) return { t: performance.now() | 0, done: true };
    const canvases = [...root.querySelectorAll('canvas')];
    const info = canvases.map((c) => {
      let sample = null;
      try {
        const ctx = c.getContext('2d');
        if (ctx) {
          const pts = [[10, 10], [800, 450], [400, 450], [800, 300]];
          sample = pts.map(([x, y]) => {
            const d = ctx.getImageData(Math.min(x, c.width - 1), Math.min(y, c.height - 1), 1, 1).data;
            return [d[0], d[1], d[2], d[3]];
          });
        } else sample = 'not-2d';
      } catch (e) { sample = 'err:' + e.message; }
      return { cls: c.className, w: c.width, h: c.height, style: c.getAttribute('style'), sample, url: c.toDataURL ? c.toDataURL('image/png').length : 0 };
    });
    return {
      t: performance.now() | 0,
      canvases: info,
      panel: (() => { const p = document.querySelector('.ls-panel'); if (!p) return null; const cs = getComputedStyle(p); return { bg: cs.backgroundColor, op: cs.opacity, vis: cs.visibility }; })(),
      mask: (() => { const p = document.querySelector('.ls-mask'); if (!p) return null; const cs = getComputedStyle(p); return { op: cs.opacity, clip: cs.clipPath }; })(),
      rootStyle: root.getAttribute('style'),
    };
  });
  console.log(JSON.stringify(r));
  if (r.canvases && r.canvases.some((c) => c.sample && Array.isArray(c.sample))) {
    const c = r.canvases.find((c) => Array.isArray(c.sample));
    if (c && c.sample[0] && c.sample[0][3] > 0 && c.sample[0][0] > 50) {
      const url = await page.evaluate(() => {
        const root = document.querySelector('.ls-root');
        const c = root && root.querySelector('canvas');
        return c ? c.toDataURL('image/png') : null;
      });
      if (url) { fs.writeFileSync(OUT + 'loader-canvas.png', Buffer.from(url.split(',')[1], 'base64')); console.log('SAVED canvas at t=' + r.t); break; }
    }
  }
  await page.waitForTimeout(200);
}
await browser.close();
