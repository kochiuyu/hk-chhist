// Verify compact previews on the built lesson and directory pages, including
// the round trip to a specific panel in the full-screen comic reader.
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const locales = [['zh-HK', ''], ['zh-CN', 'zh-cn/'], ['en', 'en/']];
const viewports = [[1280, 800], [320, 568], [390, 844], [568, 320]];
const comics = ['s1', 's2', 's3'].flatMap(grade =>
  JSON.parse(readFileSync('src/data/' + grade + '/comics.json', 'utf8')));
const directoryComic = comics.find(comic => comic.id === 'chenqiao-song-founding');
const lessonComic = comics.find(comic => comic.id === 'wenjing-reign');

async function checkWidth(page) {
  const excess = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert(excess <= 1, 'Horizontal overflow of ' + excess + 'px on ' + page.url());
}

async function checkPreviews(page, expected, root) {
  await page.evaluate(() => document.fonts.ready);
  await checkWidth(page);
  const previews = await page.locator('.comic-collage').evaluateAll(collages =>
    collages.map(collage => {
      const links = [...collage.querySelectorAll('a[data-preview-panel]')];
      const { height, left, right } = collage.getBoundingClientRect();
      if (height <= 0 || height > 300 || left < -1 || right > innerWidth + 1) {
        throw Error('Unexpected preview bounds ' + [left, right, height] + ' for ' + links[0]?.href);
      }
      return links.map(link => {
        const rect = link.getBoundingClientRect();
        if (rect.width < 24 || rect.height < 24 || rect.left < left - 1 || rect.right > right + 1) {
          throw Error('Missing or clipped thumbnail ' + link.href);
        }
        return { number: link.dataset.previewPanel, href: link.href, image: link.querySelector('img')?.src };
      });
    }));
  assert.equal(previews.length, expected.length, 'One preview per comic');
  const byHref = new Map(previews.map(links => [new URL(links[0].href).pathname, links]));
  for (const comic of expected) {
    const path = new URL(root + 'comics/' + comic.id + '/').pathname;
    const links = byHref.get(path);
    assert.equal(links?.length, comic.panels.length, path);
    for (const [i, link] of links.entries()) {
      const url = new URL(link.href);
      assert.equal(url.pathname, path);
      assert.equal(link.number, String(i + 1));
      assert.equal(url.searchParams.get('theater'), '1', link.href);
      assert.equal(url.searchParams.get('panel'), link.number, link.href);
      assert.equal(new URL(link.image).pathname, '/hk-chhist/' + comic.panels[i].image);
    }
  }
}

async function visitPanel(page, parent, comic, number, exitWithEscape, touch) {
  const start = page.url();
  const link = parent.locator('.comic-collage [data-preview-panel="' + number + '"]');
  await link.scrollIntoViewIfNeeded();
  const image = link.locator('img');
  const source = await image.evaluate(async img => {
    await img.decode();
    return new URL(img.currentSrc).pathname;
  });
  assert.equal(source, '/hk-chhist/comic-thumbs/' + comic.id + '/' + comic.panels[number - 1].id + '.webp');
  if (touch) await link.tap();
  else await link.click();

  const reader = page.locator('[data-comic-reader][data-fullscreen="true"]');
  await reader.waitFor();
  assert.equal(await reader.getAttribute('data-mode'), 'focus');
  const panel = reader.locator('[data-active-entry="true"] [data-active-panel="true"] .comic-panel');
  assert.equal(await panel.getAttribute('id'), 'comic-' + comic.id + '-' + comic.panels[number - 1].id);
  assert(await panel.isVisible());
  await checkWidth(page);
  // Check positions before a browser action can scroll a control into view.
  await reader.evaluate(root => {
    for (const element of root.querySelectorAll('[data-theater-btn], [data-active-panel="true"] .stage, [data-focus-prev], [data-panel-dot], [data-focus-next]')) {
      const rect = element.getBoundingClientRect();
      if (!rect.height || rect.top < -1 || rect.left < -1 || rect.right > innerWidth + 1 || rect.bottom > innerHeight + 1) {
        throw Error('Offscreen reader element ' + element.outerHTML.slice(0, 100));
      }
    }
  });
  if (touch) {
    const options = reader.locator('[data-theater-options]');
    const tools = reader.locator('[data-active-entry="true"] .comic-tools');
    assert(await tools.isHidden());
    await options.tap();
    assert(await tools.isVisible());
    await options.tap();
  }
  await page.keyboard.press('ArrowLeft');
  assert.equal(await panel.getAttribute('id'), 'comic-' + comic.id + '-' + comic.panels[number - 2].id);
  if (exitWithEscape) await page.keyboard.press('Escape');
  else if (touch) await reader.locator('[data-theater-btn]').tap();
  else await reader.locator('[data-theater-btn]').click();
  await page.waitForURL(start);
  await link.waitFor();
  await checkWidth(page);
}

async function checkBoth(page, root, locale, touch) {
  await page.goto(root + 'comics/');
  await checkPreviews(page, comics, root);
  const { id, grade, periodId, title } = directoryComic;
  const form = page.locator('[data-filter="grade"]');
  const period = page.locator('[data-filter="period"]');
  const query = page.locator('[data-filter="query"]');
  await form.selectOption(grade);
  await period.selectOption(periodId);
  await query.fill(title[locale]);
  await page.waitForURL(url => url.searchParams.get('query') === title[locale]);
  const card = page.locator('#comic-card-' + id);
  await visitPanel(page, card, directoryComic, 4, false, touch);
  assert.equal(await form.inputValue(), grade);
  assert.equal(await period.inputValue(), periodId);
  assert.equal(await query.inputValue(), title[locale]);
  assert.equal(await page.locator('[data-item]:visible').count(), 1);

  const lesson = lessonComic;
  const anchor = '#comic-' + lesson.id;
  await page.goto(root + [lesson.grade, lesson.periodId, lesson.topicId, anchor].join('/'));
  const expected = comics.filter(c => c.grade === lesson.grade && c.topicId === lesson.topicId);
  await checkPreviews(page, expected, root);
  assert.equal(await page.locator('details[data-inline-comic]:not([open])').count(), expected.length);
  assert.equal(await page.locator('[data-comic] .comic-panel:visible').count(), 0);
  const strip = page.locator(anchor);
  const collapsed = (await strip.boundingBox()).height;
  assert(collapsed < 450, 'Lesson preview takes ' + collapsed + 'px');
  await visitPanel(page, strip, lesson, 3, true, touch);
  const toggle = strip.locator('details[data-inline-comic] > summary');
  await toggle.click();
  assert.equal(await strip.locator('.comic-panel:visible').count(), lesson.panels.length);
  await checkWidth(page);
  await toggle.click();
  assert.equal(await strip.locator('.comic-panel:visible').count(), 0);
  assert(Math.abs((await strip.boundingBox()).height - collapsed) < 2);
}

const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
const probe = createServer().listen(0, '127.0.0.1');
await once(probe, 'listening');
const { port } = probe.address();
probe.close();
await once(probe, 'close');
const server = await preview({ logLevel: 'silent', server: { host: '127.0.0.1', port } });
const base = 'http://127.0.0.1:' + server.port + '/hk-chhist/';
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
const failures = [];
try {
  await Promise.all(locales.map(async ([locale, prefix]) => {
    for (const [width, height] of viewports) {
      const label = locale + ' ' + width + '×' + height;
      const hasTouch = width < 800;
      const page = await browser.newPage({ viewport: { width, height }, hasTouch });
      page.setDefaultTimeout(12000);
      page.on('pageerror', error => failures.push(label + ' ' + error.message));
      try {
        await checkBoth(page, base + prefix, locale, hasTouch);
      } catch (error) {
        failures.push(label + ' ' + page.url() + '\n' + error.stack);
      } finally {
        await page.close();
      }
    }
  }));
} finally {
  await browser.close();
  await server.stop();
}
if (failures.length) throw Error(failures.join('\n'));
console.log('Comic previews, full-screen panel links, return navigation and inline reading passed in three languages on desktop and phones.');
