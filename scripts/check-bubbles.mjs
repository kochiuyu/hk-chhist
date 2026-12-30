// Assert comic speech bubbles stay inside the stage, clear of narration, nameplates, sibling bubbles, and foreground faceZones.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { pathToFileURL } from 'node:url';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium', '/usr/bin/google-chrome'].find(existsSync);
const grades = ['s1', 's2', 's3'];
const data = (name, grade) => JSON.parse(readFileSync(`src/data/${grade}/${name}.json`, 'utf8'));
const topics = new Map(grades.flatMap((grade) => data('topics', grade).map((topic) => [`${grade}/${topic.id}`, topic])));
const allComics = grades.flatMap((grade) => data('comics', grade).map((comic) => ({ ...comic, grade })));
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
    if (await overlays.isVisible() && (await strip.getAttribute('data-overlays')) === 'on') continue;
    if ((await strip.getAttribute('data-overlays')) !== 'on') {
      await strip.locator('[data-comic-toggle]').click();
    }
    assert(await overlays.isVisible(), `Overlays stayed hidden on ${page.url()}`);
  }
}

async function ensureBubbleLayerOn(page, comicId) {
  const strip = page.locator(`#comic-${comicId}`);
  if ((await strip.getAttribute('data-overlays')) !== 'on') {
    await strip.locator('[data-comic-toggle]').click();
  }
  if ((await strip.getAttribute('data-layer-bubbles')) === 'off') {
    await strip.locator('[data-layer-toggle="bubbles"]').click();
  }
}

function measurePanelInPage({ comic, panel, locale, device, mode }) {
  const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  const expand = (r, padX, padY) => ({
    left: r.left - padX,
    top: r.top - padY,
    right: r.right + padX,
    bottom: r.bottom + padY,
  });

  const panelEl = document.querySelector(`#comic-${comic.id}-${panel.id}`);
  if (!panelEl) {
    return [{
      grade: comic.grade,
      comicId: comic.id,
      panelId: panel.id,
      locale,
      device,
      mode,
      bubbleIndex: -1,
      kind: 'missing-panel',
      detail: `Missing panel element #comic-${comic.id}-${panel.id}`,
      faceLabel: '',
    }];
  }
  const stage = panelEl.querySelector('.stage');
  const sr = stage?.getBoundingClientRect();
  if (!sr || sr.width <= 0 || sr.height <= 0) {
    return [{
      grade: comic.grade,
      comicId: comic.id,
      panelId: panel.id,
      locale,
      device,
      mode,
      bubbleIndex: -1,
      kind: 'empty-stage',
      detail: `Stage had zero dimensions (${sr?.width ?? 0}x${sr?.height ?? 0})`,
      faceLabel: '',
    }];
  }

  const out = [];
  const push = (bubbleIndex, kind, detail, faceLabel = '') => {
    out.push({
      grade: comic.grade,
      comicId: comic.id,
      panelId: panel.id,
      locale,
      device,
      mode,
      bubbleIndex,
      kind,
      detail,
      faceLabel,
    });
  };

  const nar = panelEl.querySelector('.narration');
  const narRect = nar ? nar.getBoundingClientRect() : null;
  const plateRects = [...panelEl.querySelectorAll('.nameplate')]
    .filter((el) => el.getClientRects().length)
    .map((el) => ({ label: el.textContent.replace(/\s+/g, ' ').trim(), r: el.getBoundingClientRect() }));
  const bubbleEls = [...panelEl.querySelectorAll('.bubble')];
  const bubbles = bubbleEls.map((el, i) => ({
    i,
    bodyRect: el.getBoundingClientRect(),
    tailRect: el.querySelector('.tail')?.getBoundingClientRect() ?? null,
  }));

  const isMobile = device === 'mobile';
  const bodyPadX = sr.width * (isMobile ? 0.01 : 0.02);
  const bodyPadY = sr.height * (isMobile ? 0.01 : 0.015);
  const tailPadX = sr.width * (isMobile ? 0 : 0.008);
  const tailPadY = sr.height * (isMobile ? 0 : 0.008);

  const fmtRect = (r) => `(${Math.round(r.left - sr.left)},${Math.round(r.top - sr.top)},${Math.round(r.right - sr.left)},${Math.round(r.bottom - sr.top)})`;
  const faceZones = Array.isArray(panel.faceZones) ? panel.faceZones : [];

  for (const b of bubbles) {
    const r = b.bodyRect;
    if (r.left < sr.left + 1 || r.right > sr.right - 1 || r.top < sr.top + 1 || r.bottom > sr.bottom - 1) {
      push(b.i, 'bounds', `bubble[${b.i}] out of bounds ${fmtRect(r)} vs ${Math.round(sr.width)}x${Math.round(sr.height)}`);
    }
    if (narRect && overlaps(r, narRect)) {
      push(b.i, 'narration', `bubble[${b.i}] overlaps narration narBottom=${Math.round(narRect.bottom - sr.top)} bubbleTop=${Math.round(r.top - sr.top)}`);
    }
    for (const plate of plateRects) {
      if (overlaps(r, plate.r)) {
        push(b.i, 'nameplate', `bubble[${b.i}] overlaps nameplate "${plate.label}"`);
      }
    }
    for (const zone of faceZones) {
      const facePx = {
        left: sr.left + (zone.x / 100) * sr.width,
        top: sr.top + (zone.y / 100) * sr.height,
        right: sr.left + ((zone.x + zone.w) / 100) * sr.width,
        bottom: sr.top + ((zone.y + zone.h) / 100) * sr.height,
      };
      const lbl = zone.label ?? '';
      if (overlaps(r, expand(facePx, bodyPadX, bodyPadY))) {
        push(b.i, 'face-body', `bubble[${b.i}] too close to/blocks face "${lbl}" ${fmtRect(r)} vs face ${fmtRect(facePx)}`, lbl);
      }
      if (b.tailRect && b.tailRect.width > 0 && b.tailRect.height > 0 && overlaps(b.tailRect, expand(facePx, tailPadX, tailPadY))) {
        push(b.i, 'face-tail', `bubble[${b.i}] tail overlaps face "${lbl}" ${fmtRect(b.tailRect)} vs face ${fmtRect(facePx)}`, lbl);
      }
    }
  }

  for (let i = 0; i < bubbles.length; i++) {
    for (let j = i + 1; j < bubbles.length; j++) {
      if (overlaps(bubbles[i].bodyRect, bubbles[j].bodyRect)) {
        push(i, 'sibling', `bubble[${i}] overlaps bubble[${j}]`);
      }
    }
  }

  return out;
}

async function checkLocale(browser, base, comics, locale, prefix) {
  const localIssues = [];
  for (const [device, viewport] of viewports) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    page.setDefaultTimeout(12000);
    let lastPath = null;
    try {
      for (const comic of comics) {
        const bubblePanels = comic.panels.filter((p) => (p.bubbles?.length ?? 0) > 0);
        if (!bubblePanels.length) continue;
        const path = lessonPath(comic);
        if (lastPath !== path) {
          await page.goto(base + prefix + path, { waitUntil: 'load' });
          await page.evaluate(() => document.fonts?.ready);
          await showOverlays(page);
          lastPath = path;
        }
        await ensureBubbleLayerOn(page, comic.id);
        for (const panel of bubblePanels) {
          const stage = page.locator(`#comic-${comic.id}-${panel.id} .stage`);
          await stage.waitFor({ state: 'visible' });
          const box = await stage.boundingBox();
          assert(box && box.width > 0 && box.height > 0, `${locale} ${device} ${comic.id}/${panel.id} stage not laid out`);
          const found = await page.evaluate(measurePanelInPage, {
            comic: { id: comic.id, grade: comic.grade },
            panel: { id: panel.id, faceZones: panel.faceZones },
            locale,
            device,
            mode: 'lesson',
          });
          localIssues.push(...found);
        }
      }

      if (device === 'desktop' && (locale === 'zh-HK' || locale === 'en')) {
        for (const comic of comics) {
          const hasBubbles = comic.panels.some((p) => (p.bubbles?.length ?? 0) > 0);
          if (!hasBubbles) continue;
          await page.goto(base + prefix + `comics/${comic.id}/`, { waitUntil: 'load' });
          await page.evaluate(() => document.fonts?.ready);
          await ensureBubbleLayerOn(page, comic.id);
          for (let pIdx = 0; pIdx < comic.panels.length; pIdx++) {
            const panel = comic.panels[pIdx];
            if (!(panel.bubbles?.length > 0)) continue;
            if (pIdx > 0) await page.locator(`[data-panel-dot="${pIdx}"]`).click();
            const stage = page.locator(`#comic-${comic.id}-${panel.id} .stage`);
            await stage.waitFor({ state: 'visible' });
            const box = await stage.boundingBox();
            assert(box && box.width > 0 && box.height > 0, `${locale} focus ${comic.id}/${panel.id} stage not laid out`);
            const found = await page.evaluate(measurePanelInPage, {
              comic: { id: comic.id, grade: comic.grade },
              panel: { id: panel.id, faceZones: panel.faceZones },
              locale,
              device,
              mode: 'focus',
            });
            localIssues.push(...found);
          }
        }
      }
    } finally {
      await page.close();
    }
  }
  return localIssues;
}

export async function checkBubbles(browser, base, options = {}) {
  const { filter } = options;
  const comics = filter ? allComics.filter((c) => c.id === filter) : allComics;
  assert(comics.length > 0, filter ? `Unknown comic filter: ${filter}` : 'No comics found');
  const bubblePanelCount = comics.reduce(
    (sum, c) => sum + c.panels.filter((p) => (p.bubbles?.length ?? 0) > 0).length,
    0,
  );
  const results = await Promise.all(
    locales.map(([locale, prefix]) => checkLocale(browser, base, comics, locale, prefix)),
  );
  const issues = results.flat();
  return { issues, comicCount: comics.length, panelCount: bubblePanelCount };
}

const launchedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (launchedDirectly) {
  const args = process.argv.slice(2);
  let jsonOut = null;
  let filter = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--json' && args[i + 1]) jsonOut = args[++i];
    else if (args[i] === '--filter' && args[i + 1]) filter = args[++i];
  }

  const probe = createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const { port } = probe.address();
  probe.close();
  await once(probe, 'close');

  const server = await preview({ logLevel: 'silent', server: { host: '127.0.0.1', port } });
  const browser = await chromium.launch({ executablePath });
  try {
    const { issues, comicCount, panelCount } = await checkBubbles(
      browser,
      `http://127.0.0.1:${server.port}/hk-chhist/`,
      { filter },
    );
    if (jsonOut) {
      writeFileSync(jsonOut, JSON.stringify(issues, null, 2) + '\n');
    }
    if (issues.length) {
      console.error(`Found ${issues.length} bubble layout/face-clearance issue(s) across ${comicCount} comics (${panelCount} bubble panels):`);
      for (const item of issues.slice(0, 60)) {
        const ctx = item.mode === 'focus' ? `${item.locale}/focus` : `${item.locale}/${item.device}`;
        console.error(` - [${ctx}] ${item.grade}/${item.comicId}/${item.panelId} (${item.kind}): ${item.detail}`);
      }
      if (issues.length > 60) {
        console.error(` ... and ${issues.length - 60} more issue(s).`);
      }
      process.exitCode = 1;
    } else {
      console.log(`Bubble checks passed: 0 issues across ${comicCount} comics (${panelCount} bubble panels) x 3 locales x 2 devices + focus mode.`);
    }
  } finally {
    await browser.close();
    await server.stop();
  }
}
