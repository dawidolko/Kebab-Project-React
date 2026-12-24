/*
 * Takes the pictures for the README from the built site: the banner, the two device
 * views, the short demo and docs/screenshots. Serve `build` first, then run
 *   CHROME_PATH=/path/to/chrome node scripts/readme-pictures.mjs http://localhost:8161
 * It also needs cwebp and img2webp from the libwebp tools.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright-core';

const base = process.argv[2] ?? 'http://localhost:8161';
const temp = mkdtempSync(join(tmpdir(), 'kebab-'));
mkdirSync('docs/screenshots', { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });

function webp(png, file, quality = 86) {
  execFileSync('cwebp', ['-quiet', '-q', String(quality), png, '-o', file]);
}

async function open(path, { width, height, theme = 'light', scale = 1 }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  return page;
}

async function shoot(file, path, view, prepare) {
  const page = await open(path, view);
  if (prepare) await prepare(page);
  const png = join(temp, 'shot.png');
  await page.screenshot({ path: png });
  webp(png, file);
  await page.context().close();
}

const desktop = { width: 1440, height: 900 };
const phone = { width: 390, height: 844, scale: 1.5 };
const loaded =
  '/?bread=wrap&size=large&in=chicken,falafel,cabbage,cucumber,tomato,pickles,onion,garlic,yogurt,hummus';

await shoot('docs/readme/desktop.webp', '/', desktop);
await shoot('docs/readme/mobile.webp', '/', { ...phone, scale: 1.34 });
await shoot('docs/screenshots/builder-dark.webp', loaded, { ...desktop, theme: 'dark' }, async (page) => {
  await page.getByRole('button', { name: 'Take apart' }).click();
  await page.waitForTimeout(900);
});
await shoot('docs/screenshots/menu.webp', '/menu/', desktop);
await shoot('docs/screenshots/dish.webp', '/menu/falafel-plate/', desktop);
await shoot('docs/screenshots/party.webp', '/party-calculator/', desktop);
await shoot('docs/screenshots/guide.webp', '/guides/kebab-sauces/', desktop);

const fill = async (page) => {
  await page.getByRole('region', { name: 'Kebab builder' }).getByRole('button', { name: 'Add to cart' }).click();
  await page.waitForTimeout(500);
};
await shoot('docs/screenshots/cart.webp', loaded, desktop, fill);
await shoot('docs/screenshots/phone-menu.webp', '/menu/', phone);
await shoot('docs/screenshots/phone-cart.webp', loaded, phone, fill);
await shoot('docs/screenshots/phone-receipt.webp', loaded, { ...phone, theme: 'dark' }, async (page) => {
  await fill(page);
  await page.locator('dialog[open]').getByRole('link', { name: 'Look over the order' }).click();
  await page.waitForURL('**/checkout/');
  await page.getByLabel('Name to call out').fill('Ada');
  await page.getByRole('button', { name: 'Finish the order' }).click();
  await page.waitForTimeout(500);
});

/* The banner is a page of its own made from the site's drawings and styles. */
{
  const page = await open('/', { width: 1600, height: 500 });
  const art = (name) =>
    readFileSync(`public/drawings/${name}.svg`, 'utf8')
      .replace(/id="([^"]+)"/g, `id="${name}-$1"`)
      .replace(/url\(#([^)]+)\)/g, `url(#${name}-$1)`)
      .replace(/href="#([^"]+)"/g, `href="#${name}-$1"`);
  await page.evaluate((drawings) => {
    document.body.innerHTML = `
      <div style="display:grid;grid-template-columns:660px 1fr;height:500px;background:var(--page)">
        <div style="align-self:center;padding-left:88px">
          <div style="font:700 84px/1 Kanit;color:var(--ink);letter-spacing:-0.02em">Kebab House</div>
          <p style="font:400 30px/1.4 Kanit;color:var(--ink);margin:24px 0 0;max-width:15em">Build a kebab layer by layer and watch the price follow.</p>
        </div>
        <div style="background:#cfe3a6;display:flex;gap:24px;align-items:center;justify-content:center;padding:0 40px">
          ${drawings.map((svg) => `<div class="b">${svg}</div>`).join('')}
        </div>
      </div>
      <style>.b svg{height:440px;width:auto;display:block}</style>`;
  }, ['chicken-kebab-wrap', 'classic-lamb-kebab'].map(art));
  const png = join(temp, 'banner.png');
  await page.screenshot({ path: png });
  webp(png, 'docs/readme/banner.webp', 88);
  await page.context().close();
}

/* The demo: one kebab made by a visitor, from the bread to the cart. */
{
  const page = await open('/', { width: 1200, height: 675 });
  const builder = page.getByRole('region', { name: 'Kebab builder' });
  const frames = [];
  const frame = async (hold = 700) => {
    const png = join(temp, `demo-${frames.length}.png`);
    await page.waitForTimeout(400);
    await page.screenshot({ path: png });
    frames.push('-d', String(hold), png);
  };
  await frame(1100);
  await builder.getByRole('radio', { name: 'Pita' }).check({ force: true });
  await frame();
  await builder.getByRole('button', { name: 'Falafel' }).click();
  await frame();
  await builder.getByRole('button', { name: 'Lamb' }).click();
  await frame();
  for (const name of ['Red cabbage', 'Cucumber', 'Hummus']) {
    await builder.getByRole('button', { name }).click();
    await frame();
  }
  await builder.getByRole('button', { name: 'Take apart' }).click();
  await page.waitForTimeout(600);
  await frame(1600);
  await builder.getByRole('button', { name: 'Put together' }).click();
  await page.waitForTimeout(600);
  await builder.getByRole('radio', { name: /Large/ }).check({ force: true });
  await frame();
  await fill(page);
  await frame(1800);
  execFileSync('img2webp', ['-loop', '0', '-lossy', '-q', '72', ...frames, '-o', 'docs/readme/demo.webp']);
}

await browser.close();
rmSync(temp, { recursive: true });
console.log('README pictures written');
