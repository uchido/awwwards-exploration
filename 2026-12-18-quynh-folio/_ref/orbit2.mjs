import { createRequire } from 'node:module';
const require = createRequire('/home/ubuntu/.npm-global/lib/node_modules/agent-browser/package.json');
const { chromium } = require('playwright-core');
const EXE = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux/chrome';
const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await page.goto('https://quynh.moe/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => !document.querySelector('.ls-root'), null, { timeout: 60000 }).catch(()=>{});
await page.waitForTimeout(4000);
for (let k=0;k<3;k++){
  const out = await page.evaluate(() => {
    const secs = [...document.querySelectorAll('.orbit-sec')];
    const oc = document.querySelector('.orbit-clock').getBoundingClientRect();
    return { n: secs.length, time: document.querySelector('.orbit-center').textContent,
      secs: secs.map(el => ({ t: el.textContent, x: +(el.getBoundingClientRect().x-oc.x).toFixed(1), y: +(el.getBoundingClientRect().y-oc.y).toFixed(1), op: +getComputedStyle(el).opacity })) };
  });
  console.log(JSON.stringify(out));
  await page.screenshot({ path: `_ref/orbit-shot-${k}.png` });
  await page.waitForTimeout(1000);
}
await browser.close();
