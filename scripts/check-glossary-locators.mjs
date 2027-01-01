// Deterministic Chromium check that glossary China locator base maps and highlights share one origin.
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium', '/usr/bin/google-chrome'].find(existsSync);
if (!executablePath) {
  console.error('Chromium executable not found');
  process.exit(1);
}
if (!existsSync('dist/glossary/index.html')) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

const visuals = JSON.parse(readFileSync('src/data/glossary-visuals.json', 'utf8'));
const mapIds = Object.entries(visuals).filter(([, visual]) => visual.visualStyle === 'historical_map').map(([id]) => id);
const locales = [
  ['', 'zh-HK'],
  ['zh-cn/', 'zh-CN'],
  ['en/', 'en'],
];
const viewports = [[1280, 900], [390, 844]];
const failures = [];

function fail(message) {
  failures.push(message);
}

async function alignment(svg) {
  return svg.evaluate((node) => {
    const base = node.querySelector('[data-locator-base]');
    const overlay = [...node.querySelectorAll('[data-locator-overlay]')].find((item) => getComputedStyle(item).display !== 'none')
      || node.querySelector('[data-locator-overlay]');
    const pin = overlay?.querySelector('.locator-pin');
    const ctm = node.getScreenCTM();
    if (!base || !overlay || !pin || !ctm) return { missing: true };
    const viewBox = node.viewBox.baseVal;
    const toScreen = (x, y) => {
      const point = node.createSVGPoint();
      point.x = x;
      point.y = y;
      const screen = point.matrixTransform(ctm);
      return { x: screen.x, y: screen.y };
    };
    const origin = toScreen(viewBox.x, viewBox.y);
    const far = toScreen(viewBox.x + viewBox.width, viewBox.y + viewBox.height);
    const expectedPin = toScreen(Number(pin.getAttribute('cx')), Number(pin.getAttribute('cy')));
    const baseBox = base.getBoundingClientRect();
    const overlayBox = overlay.getBoundingClientRect();
    const pinBox = pin.getBoundingClientRect();
    return {
      missing: false,
      origin,
      far,
      expectedPin,
      base: { x: baseBox.x, y: baseBox.y, width: baseBox.width, height: baseBox.height },
      overlay: { x: overlayBox.x, y: overlayBox.y, width: overlayBox.width, height: overlayBox.height },
      pin: { x: pinBox.x + pinBox.width / 2, y: pinBox.y + pinBox.height / 2 },
    };
  });
}

function assertAligned(label, boxes) {
  if (!boxes || boxes.missing) {
    fail(`${label} missing locator base or overlay`);
    return;
  }
  const dx = Math.abs(boxes.base.x - boxes.origin.x);
  const dy = Math.abs(boxes.base.y - boxes.origin.y);
  const dw = Math.abs(boxes.base.width - (boxes.far.x - boxes.origin.x));
  const dh = Math.abs(boxes.base.height - (boxes.far.y - boxes.origin.y));
  if (dx > 1 || dy > 1) fail(`${label} base map origin offset ${dx.toFixed(2)},${dy.toFixed(2)} px`);
  if (dw > 2 || dh > 2) fail(`${label} base map size differs from viewBox by ${dw.toFixed(2)}x${dh.toFixed(2)} px`);
  const pinDx = Math.abs(boxes.pin.x - boxes.expectedPin.x);
  const pinDy = Math.abs(boxes.pin.y - boxes.expectedPin.y);
  if (pinDx > 1 || pinDy > 1) fail(`${label} overlay pin origin offset ${pinDx.toFixed(2)},${pinDy.toFixed(2)} px`);
  const sharedDx = Math.abs((boxes.pin.x - boxes.base.x) - (boxes.expectedPin.x - boxes.origin.x));
  const sharedDy = Math.abs((boxes.pin.y - boxes.base.y) - (boxes.expectedPin.y - boxes.origin.y));
  if (sharedDx > 1 || sharedDy > 1) {
    fail(`${label} base map and overlay highlight origin offset ${sharedDx.toFixed(2)},${sharedDy.toFixed(2)} px`);
  }
  if (boxes.overlay.width < 1 || boxes.overlay.height < 1) fail(`${label} overlay highlight has empty bounds`);
}

const probe = createServer().listen(0, '127.0.0.1');
await once(probe, 'listening');
const { port } = probe.address();
probe.close();
await once(probe, 'close');
const server = await preview({ logLevel: 'silent', server: { host: '127.0.0.1', port } });
const base = `http://127.0.0.1:${server.port}/hk-chhist/`;
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });

try {
  for (const [prefix, locale] of locales) {
    for (const [width, height] of viewports) {
      const page = await browser.newPage({ viewport: { width, height } });
      const consoleErrors = [];
      const pageErrors = [];
      page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
      page.on('pageerror', (err) => pageErrors.push(String(err)));
      await page.goto(`${base}${prefix}glossary/`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#china-locator-base', { state: 'attached' });
      if (await page.locator('symbol#china-locator-base').count()) {
        fail(`${locale} ${width} still uses a symbol#china-locator-base`);
      }
      if (await page.locator('.map-locator-inset').count() !== mapIds.length) {
        fail(`${locale} ${width} expected ${mapIds.length} card locators`);
      }

      if (await page.locator('[data-item]').count() !== 436) {
        fail(`${locale} ${width} expected 436 glossary cards`);
      }
      if (await page.locator('.scene-thumb img').count() !== 436) {
        fail(`${locale} ${width} expected 436 glossary illustrations`);
      }

      for (const id of mapIds) {
        const cardSvg = page.locator(`#term-${id} .china-locator-card`);
        await cardSvg.scrollIntoViewIfNeeded();
        assertAligned(`${locale} ${width} card ${id}`, await alignment(cardSvg));
      }

      await page.locator('#term-hexi-corridor [data-glossary-scene]').click();
      const lightboxSvg = page.locator('[data-glossary-locator-map]');
      await lightboxSvg.waitFor({ state: 'visible' });
      assertAligned(`${locale} ${width} lightbox hexi-corridor`, await alignment(lightboxSvg));
      await page.locator('[data-close-glossary]').click();

      await page.locator('#term-maritime-silk-road [data-glossary-scene]').click();
      await lightboxSvg.waitFor({ state: 'visible' });
      assertAligned(`${locale} ${width} lightbox maritime-silk-road`, await alignment(lightboxSvg));
      const routeCount = await page.locator('[data-locator-highlight="maritime-silk-road"] .locator-route').count();
      if (routeCount !== 1) fail(`${locale} ${width} maritime silk road missing route highlight`);
      await page.locator('[data-close-glossary]').click();

      await page.locator('[data-visual-style="concrete_manhua"]').first().locator('[data-glossary-scene]').click();
      if (!(await page.locator('[data-glossary-locator]').isHidden())) {
        fail(`${locale} ${width} locator still visible for a non-map card`);
      }
      await page.locator('[data-close-glossary]').click();

      await page.evaluate(async () => {
        const step = Math.max(400, Math.floor(window.innerHeight * 0.8));
        for (let y = 0; y < document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 30));
        }
        await Promise.all([...document.images].map((img) => img.complete ? Promise.resolve() : new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        })));
      });
      const broken = await page.evaluate(() => [...document.images]
        .filter((img) => img.getAttribute('src') && img.naturalWidth === 0)
        .map((img) => img.getAttribute('src')));
      if (broken.length) fail(`${locale} ${width} broken images: ${broken.slice(0, 6).join(', ')}`);
      if (consoleErrors.length) fail(`${locale} ${width} console: ${consoleErrors.join(' | ')}`);
      if (pageErrors.length) fail(`${locale} ${width} pageerror: ${pageErrors.join(' | ')}`);
      await page.close();
      console.log(`Checked glossary locators ${locale} at ${width}x${height}`);
    }
  }
} finally {
  await browser.close();
  server.stop();
}

if (failures.length) {
  console.error(`check-glossary-locators failed with ${failures.length} error(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log('check-glossary-locators: base maps and highlights share the same screen origin.');
