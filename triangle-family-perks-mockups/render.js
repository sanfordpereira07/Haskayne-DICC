// Renders index.html to PNG exports in ./output
//   node render.js
// Requires the `playwright` package (Chromium) to be resolvable.
const { chromium } = require('playwright');
const path = require('path');

const URL = 'file://' + path.resolve(__dirname, 'index.html');
const out = (f) => path.join(__dirname, 'output', f);
const PAD = 56; // transparent margin around each individual phone (room for the soft shadow)

(async () => {
  const browser = await chromium.launch();

  // ── Combined 16:9 slide (1920×1080 @2x = 3840×2160) ──
  let ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
  let page = await ctx.newPage();
  await page.goto(URL);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out('triangle-family-perks_all-phones_16x9_white.png') });
  await page.evaluate(() => document.documentElement.classList.add('transparent'));
  await page.screenshot({ path: out('triangle-family-perks_all-phones_16x9_transparent.png'), omitBackground: true });
  await ctx.close();

  // ── Individual phones, transparent, @3x ──
  ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 3 });
  page = await ctx.newPage();
  await page.goto(URL);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => document.documentElement.classList.add('transparent', 'solo'));
  const names = { 1: 'activate', 2: 'retain', 3: 'redeem' };
  for (const i of [1, 2, 3]) {
    const b = await page.locator(`#phone${i}`).boundingBox();
    await page.screenshot({
      path: out(`triangle-family-perks_phone-0${i}-${names[i]}.png`),
      omitBackground: true,
      clip: { x: b.x - PAD, y: b.y - PAD, width: b.width + PAD * 2, height: b.height + PAD * 2 },
    });
  }
  await browser.close();
  console.log('done');
})();
