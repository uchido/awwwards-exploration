import { createRequire } from 'node:module';
const require = createRequire('/home/ubuntu/.npm-global/lib/node_modules/agent-browser/package.json');
const { chromium } = require('playwright-core');
const EXE = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux/chrome';
const OUT = new URL('.', import.meta.url).pathname;

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await page.goto('https://quynh.moe/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForTimeout(2500);
const probe = await page.evaluate(() => {
  const info = (x, y) => {
    const stack = document.elementsFromPoint(x, y).slice(0, 6).map((el) => {
      const cs = getComputedStyle(el);
      return {
        sel: el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ').filter(Boolean).slice(0, 3).join('.') : ''),
        bg: cs.backgroundColor, bgImg: cs.backgroundImage.slice(0, 60), op: cs.opacity, vis: cs.visibility,
        clip: cs.clipPath.slice(0, 60), filter: cs.filter, blend: cs.mixBlendMode, z: cs.zIndex,
        tr: cs.transform.slice(0, 60),
      };
    });
    return { pt: [x, y], stack };
  };
  const styles = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const cs = getComputedStyle(el);
    return { sel, bg: cs.backgroundColor, op: cs.opacity, vis: cs.visibility, clip: cs.clipPath, z: cs.zIndex, transform: cs.transform, w: cs.width, h: cs.height, top: cs.top, bottom: cs.bottom, will: cs.willChange };
  };
  return {
    orangePt: info(100, 300),
    bandPt: info(400, 450),
    centerPt: info(800, 449),
    lsRoot: styles('.ls-root'),
    lsPanel: styles('.ls-panel'),
    lsMask: styles('.ls-mask'),
    lsLines: styles('.ls-lines'),
    lsYear: styles('.ls-year-l'),
    lsName: styles('.ls-name-l'),
    home: styles('.home'),
    panels: styles('.panels'),
    ptScreen: styles('.pt-screen'),
    ptOverlay: styles('.pt-overlay'),
    canvases: [...document.querySelectorAll('canvas')].map((c) => ({ cls: c.className, w: c.width, h: c.height, rect: [c.getBoundingClientRect().width, c.getBoundingClientRect().height], z: getComputedStyle(c).zIndex, pos: getComputedStyle(c).position })),
    htmlData: document.documentElement.getAttribute('data-theme'),
    htmlStyle: document.documentElement.getAttribute('style'),
    bodyStyle: document.body.getAttribute('style'),
    bodyClass: document.body.className,
  };
});
console.log(JSON.stringify(probe, null, 1));
await page.screenshot({ path: OUT + 'probe.png' });
await browser.close();
