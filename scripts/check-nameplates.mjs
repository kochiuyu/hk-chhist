// Assert comic nameplate text stays inside its gold border and clear of sibling plates.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { pathToFileURL } from 'node:url';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium', '/usr/bin/google-chrome'].find(existsSync);
const grades = ['s1', 's2', 's3'];
const data = (name, grade) => JSON.parse(readFileSync(`src/data/${grade}/${name}.json`, 'utf8'));
const topics = new Map(grades.flatMap((grade) => data('topics', grade).map((topic) => [`${grade}/${topic.id}`, topic])));
const comics = grades.flatMap((grade) => data('comics', grade).map((comic) => ({ ...comic, grade })));
const locales = [
  ['zh-HK', ''],
  ['zh-CN', 'zh-cn/'],
  ['en', 'en/'],
];
const viewports = [
  ['desktop', { width: 1280, height: 900 }],
  ['mobile', { width: 390, height: 844 }],
];

function lessonPath(comic) {
  const topic = topics.get(`${comic.grade}/${comic.topicId}`);
  assert(topic, `Missing topic for comic ${comic.id}`);
  return `${comic.grade}/${topic.periodId}/${topic.id}/`;
}

async function showOverlays(page) {
  await page.locator('details[data-inline-comic]:not([open])').evaluateAll(details => {
    for (const item of details) item.open = true;
  });
  for (const strip of await page.locator('[data-comic]').all()) {
    const overlays = strip.locator('.overlays').first();
    if (await overlays.isVisible()) continue;
    await strip.locator('[data-comic-toggle]').click();
    assert(await overlays.isVisible(), `Overlays stayed hidden on ${page.url()}`);
  }
}

async function plateReport(page, comicId) {
  return page.evaluate((comicId) => {
    const inset = (box, border) => ({
      top: box.top + border,
      right: box.right - border,
      bottom: box.bottom - border,
      left: box.left + border,
    });
    const outside = (inner, rect, slack = 0.75) => (
      rect.top < inner.top - slack
      || rect.left < inner.left - slack
      || rect.bottom > inner.bottom + slack
      || rect.right > inner.right + slack
    );
    const panels = [...document.querySelectorAll(`#comic-${comicId} .comic-panel`)];
    const failures = [];
    for (const panel of panels) {
      const plates = [...panel.querySelectorAll('.nameplate')].filter((plate) => plate.getClientRects().length);
      const boxes = plates.map((plate) => {
        const box = plate.getBoundingClientRect();
        const border = parseFloat(getComputedStyle(plate).borderTopWidth) || 0;
        const inner = inset(box, border);
        const label = plate.textContent.replace(/\s+/g, ' ').trim();
        for (const part of plate.querySelectorAll('.name, .role')) {
          const rect = part.getBoundingClientRect();
          if (outside(inner, rect)) {
            failures.push(`${panel.id} ${label} ${part.className} box overflows its nameplate`);
          }
          const walker = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
          let node = walker.nextNode();
          while (node) {
            for (let i = 0; i < node.textContent.length; i++) {
              if (!node.textContent[i].trim()) continue;
              const range = document.createRange();
              range.setStart(node, i);
              range.setEnd(node, i + 1);
              const glyph = range.getBoundingClientRect();
              if (glyph.width && glyph.height && outside(inner, glyph)) {
                failures.push(`${panel.id} ${label} glyph ${node.textContent[i]} overflows its nameplate`);
              }
            }
            node = walker.nextNode();
          }
        }
        return { label, box };
      });
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i].box;
          const b = boxes[j].box;
          const overlap = a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
          if (overlap) failures.push(`${panel.id} ${boxes[i].label} overlaps ${boxes[j].label}`);
        }
      }
    }
    return failures;
  }, comicId);
}

async function inkFailures(page, comicId, device) {
  const failures = [];
  const minClear = device === 'mobile' ? 4 : 6;
  const plates = page.locator(`#comic-${comicId} .comic-panel .nameplate`);
  const count = await plates.count();
  for (let index = 0; index < count; index++) {
    const plate = plates.nth(index);
    if (!(await plate.isVisible())) continue;
    await plate.evaluate((el) => el.scrollIntoView({ block: 'center', inline: 'nearest' }));
    const label = (await plate.innerText()).replace(/\s+/g, ' ').trim();
    const panelId = await plate.evaluate((el) => el.closest('.comic-panel')?.id ?? '');
    const vertical = await plate.evaluate((el) => el.classList.contains('plate-zh'));
    const shot = await plate.screenshot();
    const measured = await page.evaluate(async ({ b64, minClear, vertical }) => {
      const img = new Image();
      img.src = `data:image/png;base64,${b64}`;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const isGoldBorder = (r, g, b) => r > 170 && r < 215 && g > 130 && g < 185 && b > 55 && b < 120;
      const isNameInk = (r, g, b) => r >= 220 && g >= 200 && b >= 165 && b <= 220 && r - b >= 25;
      const isRoleInk = (r, g, b) => r >= 200 && r <= 245 && g >= 150 && g <= 205 && b >= 60 && b <= 130 && r - b >= 80;
      const rowGold = Array.from({ length: height }, (_, y) => {
        let n = 0;
        for (let x = 0; x < width; x++) {
          const i = (y * width + x) * 4;
          if (isGoldBorder(data[i], data[i + 1], data[i + 2])) n++;
        }
        return n;
      });
      const colGold = Array.from({ length: width }, (_, x) => {
        let n = 0;
        for (let y = 0; y < height; y++) {
          const i = (y * width + x) * 4;
          if (isGoldBorder(data[i], data[i + 1], data[i + 2])) n++;
        }
        return n;
      });
      const top = rowGold.findIndex((n) => n > width * 0.35);
      const bottom = height - 1 - [...rowGold].reverse().findIndex((n) => n > width * 0.35);
      const left = colGold.findIndex((n) => n > height * 0.35);
      const right = width - 1 - [...colGold].reverse().findIndex((n) => n > height * 0.35);
      if (top < 0 || left < 0 || bottom <= top || right <= left) return { error: 'gold border not found' };
      let minY = height;
      let maxY = -1;
      let minX = width;
      let maxX = -1;
      for (let y = top + 2; y <= bottom - 2; y++) {
        for (let x = left + 2; x <= right - 2; x++) {
          const i = (y * width + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          if (!isNameInk(r, g, b) && !isRoleInk(r, g, b)) continue;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
        }
      }
      if (maxY < 0) return { error: 'nameplate ink not found' };
      const clear = {
        top: minY - top - 1,
        bottom: bottom - maxY - 1,
        left: minX - left - 1,
        right: right - maxX - 1,
      };
      const problems = [];
      for (const side of ['top', 'bottom', 'left', 'right']) {
        if (clear[side] < minClear) problems.push(`${side} clearance ${clear[side]}px`);
      }
      if (vertical && Math.abs(clear.top - clear.bottom) > Math.max(4, Math.min(clear.top, clear.bottom))) {
        problems.push(`top/bottom clearance ${clear.top}/${clear.bottom}px is lopsided`);
      }
      return { clear, problems };
    }, { b64: shot.toString('base64'), minClear, vertical });
    if (measured.error) failures.push(`${panelId} ${label} ${measured.error}`);
    else if (measured.problems.length) failures.push(`${panelId} ${label} ${measured.problems.join('; ')}`);
  }
  return failures;
}

export async function checkNameplates(browser, base) {
  for (const [locale, prefix] of locales) {
    for (const [device, viewport] of viewports) {
      const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
      page.setDefaultTimeout(8000);
      const seen = new Set();
      for (const comic of comics) {
        const path = lessonPath(comic);
        if (!seen.has(path)) {
          await page.goto(base + prefix + path, { waitUntil: 'networkidle' });
          seen.add(path);
        }
        await page.evaluate(() => document.fonts?.ready);
        await showOverlays(page);
        const root = page.locator(`#comic-${comic.id}`);
        assert.equal(await root.count(), 1, `Missing comic ${comic.id} on ${page.url()}`);
        await root.scrollIntoViewIfNeeded();
        assert.deepEqual(await plateReport(page, comic.id), [], `${locale} ${device} ${comic.id} nameplate boxes`);
        assert.deepEqual(await inkFailures(page, comic.id, device), [], `${locale} ${device} ${comic.id} nameplate ink`);
      }
      await page.close();
      console.log(`Nameplates contained for ${locale} ${device}`);
    }
  }
}

const launchedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (launchedDirectly) {
  const probe = createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const { port } = probe.address();
  probe.close();
  await once(probe, 'close');
  const server = await preview({ logLevel: 'silent', server: { host: '127.0.0.1', port } });
  const browser = await chromium.launch({ executablePath });
  try {
    await checkNameplates(browser, `http://127.0.0.1:${server.port}/hk-chhist/`);
    console.log('Nameplate checks passed.');
  } finally {
    await browser.close();
    await server.stop();
  }
}
