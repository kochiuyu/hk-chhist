// Exercise the shared simulation and diagram directory on the built site.
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const locales = [['zh-HK', ''], ['zh-CN', 'zh-cn/'], ['en', 'en/']];
const viewports = [[1280, 800], [320, 568], [568, 320]];
const hubs = [
  { path: 'simulations/', kind: 'sim', treaty: 'opium-wars-hong-kong-treaties', viewer: 'war-sim' },
  { path: 'diagrams/', kind: 'diagram', treaty: 'late-qing-treaty-impact', viewer: 'inst-diagram' },
];
const grades = ['s1', 's2', 's3', 's4', 's5', 's6'];
const expectedIds = hub => grades.flatMap(grade =>
  readdirSync('src/data/' + grade + '/' + hub.path)
    .filter(name => name.endsWith('.json')).map(name => name.slice(0, -5))).sort();

// Check by coordinates before Playwright gets a chance to scroll a control into view.
// Keep the loop in the browser so even a single row per page is inexpensive.
async function checkPages(directory, hub) {
  const seen = await directory.evaluate(async (root, kind) => {
    const picker = root.querySelector('[data-directory-page]');
    const next = root.querySelector('[data-directory-next]');
    const pages = picker.options.length;
    if (pages < 2) throw Error('Expected multiple pages');
    const ids = [];
    for (let n = 1; n <= pages; n++) {
      await new Promise(requestAnimationFrame);
      if (picker.value !== String(n)) throw Error('Could not reach page ' + n);
      if (Math.abs(scrollY) > 1 || document.documentElement.scrollWidth > innerWidth + 1) {
        throw Error('Directory scrolled on page ' + n);
      }
      const before = ids.length;
      for (const el of root.querySelectorAll('button, input, select, a, [data-directory-grid] > li')) {
        const { left, right, top, bottom, width, height } = el.getBoundingClientRect();
        if (!width || !height) continue;
        if (left < -1 || top < -1 || right > innerWidth + 1 || bottom > innerHeight + 1) {
          throw Error('Page ' + n + ' outside viewport at ' + [left, top, right, bottom] + ' ' + el.outerHTML.slice(0, 100));
        }
        if (el.matches('li[data-grade][data-periods]')) {
          ids.push(el.querySelector('[data-' + kind + '-tab]').dataset[kind + 'Tab']);
        }
      }
      if (before === ids.length) throw Error('Empty page ' + n);
      if (n < pages) next.click();
    }
    return ids.sort();
  }, hub.kind);
  assert.deepEqual(seen, expectedIds(hub), 'Every topic must appear exactly once across pages');
  const picker = directory.locator('[data-directory-page]');
  const last = Number(await picker.inputValue());
  await directory.locator('[data-directory-prev]').click();
  assert.equal(Number(await picker.inputValue()), last - 1);
  await picker.selectOption('2');
  assert.equal(new URL(directory.page().url()).searchParams.get('page'), '2');
  await directory.page().reload();
  await directory.waitFor();
  assert.equal(await picker.inputValue(), '2');
}

async function checkDirectory(page, hub, index) {
  const [, prefix] = locales[index];
  const [nextLocale, nextPrefix] = locales[(index + 1) % locales.length];
  const other = hubs.find(item => item !== hub);
  const directory = page.locator('[data-directory]');
  const grade = directory.locator('[data-filter-grade]');
  const period = directory.locator('[data-filter-period]');
  const query = directory.locator('[data-filter-map]');
  const total = async () => Number(await directory.locator('[data-sim-count]').innerText());
  const open = async () => {
    await page.locator('.library-link').click();
    await directory.waitFor();
    assert.equal(new URL(page.url()).hash, '#' + hub.kind + '-library');
  };
  const checkTreaty = async target => {
    await directory.waitFor();
    assert.equal(await page.evaluate(() => scrollY), 0, 'Directory should keep site controls visible');
    assert.equal(await grade.inputValue(), 's2');
    assert.equal(await period.inputValue(), 'qing');
    assert.equal(await query.inputValue(), '三份條約');
    assert.equal(await total(), 1);
    const link = directory.locator('[data-' + target.kind + '-tab="' + target.treaty + '"]');
    assert(await link.isVisible());
    return link;
  };

  await page.goto(base + prefix + hub.path);
  await page.evaluate(() => document.fonts.ready);
  await open();
  assert.equal(await total(), expectedIds(hub).length);
  await checkPages(directory, hub);

  await grade.selectOption('s4');
  for (const id of ['song-yuan', 'ming', 'qing']) {
    await period.selectOption(id);
    assert.equal(await total(), 1);
    assert(await directory.locator('li[data-grade="s4"][data-periods~="' + id + '"]').isVisible());
  }
  await grade.selectOption('s6');
  await period.selectOption('prc');
  assert.equal(await total(), 2);
  await grade.selectOption('s2');
  assert.equal(await period.inputValue(), '', 'Changing form should clear an incompatible period');
  await period.selectOption('qing');
  assert.equal(await total(), 3);
  await query.fill('三份條約');
  const link = await checkTreaty(hub);
  const filtered = new URL(page.url());
  assert.equal(filtered.searchParams.get('grade'), 's2');
  assert.equal(filtered.searchParams.get('period'), 'qing');
  assert.equal(filtered.searchParams.get('q'), '三份條約');

  await directory.locator('[data-details]:visible').first().click();
  const dialog = page.locator('dialog[open]');
  await dialog.waitFor();
  assert.equal(await dialog.locator('h3').textContent(), await link.getAttribute('title'));
  assert(await dialog.locator('a').first().isVisible());
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  await checkTreaty(hub);
  const viewer = page.locator('[data-' + hub.viewer + '="' + hub.treaty + '"][data-ready="true"]');
  await link.click();
  await viewer.waitFor();
  assert(await directory.isHidden());
  await page.goBack();
  await checkTreaty(hub);
  await directory.locator('[data-details]:visible').first().click();
  await dialog.locator('[data-open-item]').click();
  await viewer.waitFor();
  await open();
  await checkTreaty(hub);
  await page.keyboard.press('Escape');
  await viewer.waitFor();
  assert.equal(await page.evaluate(() => scrollY), 0, 'Returning to a topic must keep the masthead visible');
  await open();
  await checkTreaty(hub);

  await page.locator('.lang-switch a[data-locale="' + nextLocale + '"]').click();
  await page.waitForURL(url => url.href.startsWith(base + nextPrefix + hub.path) && url.hash === '#' + hub.kind + '-library');
  await checkTreaty(hub);
  await directory.locator('[data-directory-switch]').click();
  await page.waitForURL(url => url.href.startsWith(base + nextPrefix + other.path) && url.hash === '#' + other.kind + '-library');
  await checkTreaty(other);

  await query.fill('no-matching-topic-9876');
  assert.equal(await total(), 0);
  assert(await directory.locator('[data-no-maps]').isVisible());
  await directory.locator('[data-clear-search]').click();
  assert.equal(await total(), expectedIds(other).length);
  assert.equal(await grade.inputValue(), '');
  assert.equal(await period.inputValue(), '');
  assert.equal(await query.inputValue(), '');
  assert.equal(await directory.locator('[data-directory-page]').inputValue(), '1');
  await directory.locator('[data-directory-close]').click();
  await page.locator('.library-link').waitFor();
  assert(await directory.isHidden());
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
  await Promise.all(locales.map(async ([locale], index) => {
    for (const [width, height] of viewports) {
      for (const hub of hubs) {
        const label = [locale, hub.kind, width + '×' + height].join(' ');
        const page = await browser.newPage({ viewport: { width, height } });
        page.setDefaultTimeout(8000);
        page.on('pageerror', error => failures.push(label + ' ' + error.message));
        try {
          await checkDirectory(page, hub, index);
        } catch (error) {
          failures.push(label + ' ' + page.url() + '\n' + error.stack);
        } finally {
          await page.close();
        }
      }
    }
  }));
} finally {
  await browser.close();
  await server.stop();
}
if (failures.length) throw Error(failures.join('\n'));
console.log('Directory checks passed for both hubs, all three languages, desktop and small phones in both orientations.');
