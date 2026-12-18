import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('/home/ubuntu/.npm-global/lib/node_modules/agent-browser/package.json');
const { chromium } = require('playwright-core');
const EXE = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux/chrome';
const OUT = new URL('.', import.meta.url).pathname;
const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await page.goto('https://quynh.moe/', { waitUntil: 'domcontentloaded', timeout: 60000 });
let saved = false;
for (let i = 0; i < 60; i++) {
  const r = await page.evaluate(() => {
    const root = document.querySelector('.ls-root');
    if (!root) return { gone: true, t: performance.now()|0 };
    const c = root.querySelector('canvas');
    const mask = document.querySelector('.ls-mask');
    const panel = document.querySelector('.ls-panel');
    const lines = [...document.querySelectorAll('.ls-line')].map(e => e.textContent);
    return { t: performance.now()|0, hasCanvas: !!c, url: c ? c.toDataURL('image/png') : null,
      maskOp: mask ? getComputedStyle(mask).opacity : null,
      panelOp: panel ? getComputedStyle(panel).opacity : null,
      lines };
  });
  if (r.gone) { console.log('loader gone at', r.t); break; }
  if (r.hasCanvas && !saved) {
    fs.writeFileSync(OUT + 'loader-canvas.png', Buffer.from(r.url.split(',')[1], 'base64'));
    await page.screenshot({ path: OUT + 'with-canvas.png' });
    saved = true;
    console.log('canvas saved at t=', r.t, 'maskOp', r.maskOp, 'panelOp', r.panelOp, 'lines', JSON.stringify(r.lines));
  } else if (saved) {
    await page.screenshot({ path: `${OUT}t-${r.t}.png` });
    console.log('t=', r.t, 'maskOp', r.maskOp, 'panelOp', r.panelOp, 'lines', JSON.stringify(r.lines));
    if (parseFloat(r.maskOp) < 0.6) break;
  }
  await page.waitForTimeout(300);
}
await browser.close();
