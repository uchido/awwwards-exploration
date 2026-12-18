import { createRequire } from 'node:module';
const require = createRequire('/home/ubuntu/.npm-global/lib/node_modules/agent-browser/package.json');
const { chromium } = require('playwright-core');
const EXE = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux/chrome';
const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await page.goto('https://quynh.moe/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => !document.querySelector('.ls-root'), null, { timeout: 60000 }).catch(()=>{});
await page.waitForTimeout(4000);
const out = await page.evaluate(() => {
  const secs = [...document.querySelectorAll('.orbit-sec')];
  const oc = document.querySelector('.orbit-clock').getBoundingClientRect();
  return {
    count: secs.length,
    secs: secs.map(el => { const r = el.getBoundingClientRect(); return { t: el.textContent, x: +(r.x-oc.x).toFixed(1), y: +(r.y-oc.y).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), op: getComputedStyle(el).opacity, tr: getComputedStyle(el).transform }; }),
    canvasData: (()=>{ const c=document.querySelector('.orbit-lines'); return c?{w:c.width,h:c.height}:null; })(),
    center: (()=>{ const r=document.querySelector('.orbit-center').getBoundingClientRect(); return {x:+(r.x-oc.x).toFixed(1),y:+(r.y-oc.y).toFixed(1),w:r.width,h:r.height}; })(),
    html: document.querySelector('.orbit-clock').outerHTML.slice(0,3000)
  };
});
console.log(JSON.stringify(out,null,1));
await browser.close();
