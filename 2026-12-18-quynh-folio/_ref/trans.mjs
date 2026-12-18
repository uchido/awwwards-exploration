import { createRequire } from 'node:module';
const require = createRequire('/home/ubuntu/.npm-global/lib/node_modules/agent-browser/package.json');
const { chromium } = require('playwright-core');
const EXE = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux/chrome';
const OUT = new URL('.', import.meta.url).pathname;
const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await page.goto('https://quynh.moe/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => !document.querySelector('.ls-root'), null, { timeout: 60000 }).catch(()=>console.log('loader still there'));
await page.waitForTimeout(1500);
// dismiss cookie
try { await page.click('.cookie-consent-btn:not(.is-primary)', { timeout: 2000 }); } catch(e) { console.log('no cookie', e.message.slice(0,50)); }
await page.waitForTimeout(600);
await page.screenshot({ path: OUT + 'state-idle.png' });

// capture transition frames
await page.mouse.move(1100, 450);
await page.mouse.wheel(0, 300);
for (let i = 0; i < 14; i++) {
  await page.screenshot({ path: `${OUT}tr-${String(i).padStart(2,'0')}.png` });
  await page.waitForTimeout(90);
}
await page.waitForTimeout(1500);
await page.screenshot({ path: OUT + 'state-after.png' });

// hover nav
await page.hover('.site-header-nav a:nth-child(2)');
await page.waitForTimeout(700);
await page.screenshot({ path: OUT + 'hover-nav.png' });
// hover email
await page.hover('.site-header-email');
await page.waitForTimeout(700);
await page.screenshot({ path: OUT + 'hover-email.png' });
// invert theme
await page.click('.pl-invert');
await page.waitForTimeout(1200);
await page.screenshot({ path: OUT + 'theme-light.png' });
await page.click('.pl-invert');
await page.waitForTimeout(800);
// cursor mode over hero
await page.mouse.move(1100, 500);
await page.waitForTimeout(600);
await page.screenshot({ path: OUT + 'cursor-hero.png' });
console.log('done');
await browser.close();
