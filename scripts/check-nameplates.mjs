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

async function inkFailures(page, comicId) {
  const failures = [];
  const plates = page.locator(`#comic-${comicId} .comic-panel .nameplate`);
  const count = await plates.count();
  for (let index = 0; index < count; index++) {
    const plate = plates.nth(index);
    if (!(await plate.isVisible())) continue;
    await plate.scrollIntoViewIfNeeded();
    const label = (await plate.innerText()).replace(/\s+/g, ' ').trim();
    const panelId = await plate.evaluate((el) => el.closest('.comic-panel')?.id ?? '');
    const box = await plate.boundingBox();
    const pad = 8;
    const shot = await page.screenshot({
      clip: {
        x: Math.max(0, box.x - pad),
        y: Math.max(0, box.y - pad),
        width: box.width + pad * 2,
        height: box.height + pad * 2,
      },
    });
    const overflow = await page.evaluate(async (b64) => {
      const img = new Image();
      img.src = `data:image/png;base64,${b64}`;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      // Solid name ink is #f6e7c1. Nearby panel art is close, so the match stays tight.
      const isNameInk = (r, g, b) => r >= 236 && r <= 250 && g >= 224 && g <= 238 && b >= 184 && b <= 202 && r - b >= 40;
      const isGoldBorder = (r, g, b) => r > 170 && r < 210 && g > 130 && g < 180 && b > 60 && b < 115;
      let top = height;
      let bottom = -1;
      let left = width;
      let right = -1;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const i = (y * width + x) * 4;
          if (!isGoldBorder(data[i], data[i + 1], data[i + 2])) continue;
          if (y < top) top = y;
          if (y > bottom) bottom = y;
          if (x < left) left = x;
          if (x > right) right = x;
        }
      }
      let hits = 0;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const i = (y * width + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          if (!isNameInk(r, g, b)) continue;
          const inside = bottom >= 0 && x > left + 1 && x < right - 1 && y > top + 1 && y < bottom - 1;
          const near = bottom >= 0 && x >= left - 6 && x <= right + 6 && y >= top - 6 && y <= bottom + 6;
          if (!inside && near) hits++;
        }
      }
      if (bottom < 0) hits += 1;
      return { hits, width, height };
    }, shot.toString('base64'));
    if (overflow.hits >= 4) failures.push(`${panelId} ${label} painted ink crosses the nameplate border (${overflow.hits} px)`);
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
        assert.deepEqual(await inkFailures(page, comic.id), [], `${locale} ${device} ${comic.id} nameplate ink`);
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
