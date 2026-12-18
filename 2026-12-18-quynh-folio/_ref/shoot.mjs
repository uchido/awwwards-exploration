import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('/home/ubuntu/.npm-global/lib/node_modules/agent-browser/package.json');
const { chromium } = require('playwright-core');

const EXE = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux/chrome';
const OUT = new URL('.', import.meta.url).pathname;

const browser = await chromium.launch({
  executablePath: EXE,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-device-scale-factor=1'],
});
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
page.on('console', (m) => console.log('[console]', m.type(), m.text().slice(0, 300)));
page.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 500)));
page.on('response', (r) => {
  const u = r.url();
  if (!u.includes('quynh.moe') && !u.includes('cloudflare')) console.log('[ext]', r.status(), u);
});

await page.goto('https://quynh.moe/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.screenshot({ path: OUT + 'shot-loader.png' });
await page.waitForTimeout(6000);
await page.screenshot({ path: OUT + 'shot-hero.png' });

const html = await page.content();
fs.writeFileSync(OUT + 'rendered.html', html);
const bodyHtml = await page.evaluate(() => document.body.outerHTML);
fs.writeFileSync(OUT + 'body.html', bodyHtml);

// scroll steps
const h = await page.evaluate(() => document.documentElement.scrollHeight);
console.log('scrollHeight', h, 'innerHeight', await page.evaluate(() => innerHeight));
let i = 0;
for (let y = 0; y < h; y += 800) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}scroll-${String(i).padStart(2, '0')}.png` });
  i++;
  if (i > 40) break;
}

// page metrics of key elements
const info = await page.evaluate(() => {
  const pick = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return { sel, rect: [r.x, r.y, r.width, r.height].map(Math.round), font: cs.fontFamily, size: cs.fontSize, weight: cs.fontWeight, ls: cs.letterSpacing, lh: cs.lineHeight, color: cs.color, bg: cs.backgroundColor, text: (el.innerText || '').slice(0, 200) };
  };
  const classes = {};
  document.querySelectorAll('body *').forEach((el) => {
    el.classList.forEach((c) => { classes[c] = (classes[c] || 0) + 1; });
  });
  return {
    bodyClass: document.body.className,
    rootHtml: document.getElementById('root')?.className,
    classes,
    samples: ['h1', 'h2', 'h3', '.mono', 'header', 'nav'].map(pick),
    scrollH: document.documentElement.scrollHeight,
  };
});
fs.writeFileSync(OUT + 'info.json', JSON.stringify(info, null, 2));
console.log(JSON.stringify(info, null, 2).slice(0, 3000));

await browser.close();
