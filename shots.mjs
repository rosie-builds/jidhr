import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const BASE = 'https://rosie-builds.github.io/jidhr';
const OUT = 'screenshots';
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-device-scale-factor=1'],
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function shoot({ name, path, width, height, mobile = false, action }) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle2', timeout: 60000 });
  await sleep(1200);
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.75;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
  });
  await sleep(700);
  if (action) await action(page);
  await sleep(600);
  await page.screenshot({ path: `${OUT}/${name}.jpg`, type: 'jpeg', quality: 80 });
  const info = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    broken: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).length,
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
  }));
  console.log(name, JSON.stringify(info));
  await page.close();
}

await shoot({ name: '01-ar-home-desktop', path: '/ar/', width: 1440, height: 900 });
await shoot({ name: '02-en-home-desktop', path: '/en/', width: 1440, height: 900 });
await shoot({ name: '03-ar-home-mobile', path: '/ar/', width: 390, height: 844, mobile: true });
await shoot({ name: '04-ar-chapter-desktop', path: '/ar/chapter/integration/', width: 1440, height: 900 });
await shoot({
  name: '05-ar-lesson-steps',
  path: '/ar/chapter/integration/lesson/definite-integral/',
  width: 1440,
  height: 900,
  action: async (page) => {
    const btns = await page.$$('.widget__foot button');
    if (btns[0]) await btns[0].click();
    await sleep(300);
    if (btns[0]) await btns[0].click();
  },
});
await shoot({
  name: '06-ar-practice-answered',
  path: '/ar/practice/?chapter=integration',
  width: 1440,
  height: 900,
  action: async (page) => {
    await sleep(500);
    const opts = await page.$$('.q .opt');
    if (opts[0]) await opts[0].click();
  },
});
await shoot({
  name: '07-ar-pricing-term',
  path: '/ar/pricing/',
  width: 1440,
  height: 900,
  action: async (page) => {
    const btns = await page.$$('.toggle button');
    if (btns[1]) await btns[1].click();
  },
});
await shoot({ name: '08-ar-grades-mobile', path: '/ar/grades/', width: 390, height: 844, mobile: true });

await browser.close();
console.log('done');
