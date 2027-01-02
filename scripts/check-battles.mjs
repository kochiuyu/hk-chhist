// Deterministic data and Chromium checks for the Major Battles page.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium', '/usr/bin/google-chrome'].find(existsSync);
if (!executablePath) {
  console.error('Chromium executable not found');
  process.exit(1);
}
if (!existsSync('dist/battles/index.html')) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

const locales = ['zh-HK', 'zh-CN', 'en'];
const localePrefix = { 'zh-HK': '', 'zh-CN': 'zh-cn/', en: 'en/' };
const failures = [];

function fail(message) {
  failures.push(message);
}

function isLocalized(value) {
  return value && locales.every((locale) => typeof value[locale] === 'string' && value[locale].trim());
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

const glossary = [
  ...readJson('src/data/s1/glossary.json'),
  ...readJson('src/data/s2/glossary.json'),
  ...readJson('src/data/s3/glossary.json'),
];
const glossaryIds = new Set(glossary.map((term) => term.id));
const visuals = readJson('src/data/glossary-visuals.json');
const locators = readJson('src/data/glossary-map-locators.json');
const battles = readJson('src/data/battles.json');
const figures = new Set([
  ...readJson('src/data/s1/figures.json'),
  ...readJson('src/data/s2/figures.json'),
  ...readJson('src/data/s3/figures.json'),
].map((figure) => figure.id));
const places = new Set(readJson('src/data/place-names.json').places.map((place) => place.id));
const timeline = new Set([
  ...readJson('src/data/s1/timeline.json'),
  ...readJson('src/data/s2/timeline.json'),
  ...readJson('src/data/s3/timeline.json'),
].map((event) => event.id));
const comics = new Set([
  ...readJson('src/data/s1/comics.json'),
  ...readJson('src/data/s2/comics.json'),
  ...readJson('src/data/s3/comics.json'),
].map((comic) => comic.id));
const diagrams = new Set(
  readdirSync('src/data', { recursive: true })
    .filter((name) => String(name).includes('/diagrams/') && String(name).endsWith('.json'))
    .map((name) => readJson(`src/data/${name}`).id),
);
const simulations = new Set(
  readdirSync('src/data', { recursive: true })
    .filter((name) => String(name).includes('/simulations/') && String(name).endsWith('.json') && !String(name).includes('base-map'))
    .map((name) => {
      try { return readJson(`src/data/${name}`).id; } catch { return null; }
    })
    .filter(Boolean),
);

const dualVisualIds = Object.entries(visuals)
  .filter(([, visual]) => visual.companionImage && visual.companionStyle)
  .map(([id]) => id);
const battleIds = Object.keys(battles);
const edbIds = [
  'changping-battlefield', 'red-cliffs', 'feishui-battlefield', 'battle-of-xiangzhou',
  'battle-of-yancheng', 'battle-of-ningyuan', 'battle-of-humen', 'yellow-sea-battle',
  'battle-of-hong-kong',
];
const warfareTypes = new Set(['naval', 'siege', 'cavalry-field', 'mountain-ambush', 'coastal-modern', 'modern-guerrilla']);
const contexts = new Set(['unity-division', 'frontier', 'modern-resistance', 'regime-change']);

if (glossary.length !== 462) fail(`glossary term count ${glossary.length} != 462`);
if (dualVisualIds.length !== 44) fail(`dual-visual count ${dualVisualIds.length} != 44`);
if (battleIds.length !== 44) fail(`battles.json count ${battleIds.length} != 44`);
if (Object.keys(locators).length !== 227) fail(`locator count ${Object.keys(locators).length} != 227`);
if (battleIds.slice().sort().join() !== dualVisualIds.slice().sort().join()) {
  fail('battles.json ids must match the dual-visual glossary battles');
}

const imageDir = 'public/images/glossary';
for (const id of battleIds) {
  const battle = battles[id];
  if (!glossaryIds.has(id)) fail(`battle ${id} missing from glossary`);
  const visual = visuals[id];
  if (!visual?.companionImage || !visual?.companionStyle) fail(`battle ${id} missing dual visuals`);
  if (!locators[id]) fail(`battle ${id} missing locator`);
  if (!['S1', 'S2', 'S3'].includes(battle.grade)) fail(`battle ${id} has invalid grade`);
  if (!warfareTypes.has(battle.warfareType)) fail(`battle ${id} has invalid warfare type`);
  if (!contexts.has(battle.context)) fail(`battle ${id} has invalid context`);
  for (const field of ['yearLabel', 'dynasty', 'result', 'belligerents', 'turningPoint', 'significance', 'inquiry']) {
    if (!isLocalized(battle[field])) fail(`battle ${id} ${field} is not trilingual`);
  }
  if (!Array.isArray(battle.commanders) || battle.commanders.length === 0) fail(`battle ${id} missing commanders`);
  for (const commander of battle.commanders ?? []) {
    if (!isLocalized(commander.name)) fail(`battle ${id} commander name is not trilingual`);
    if (commander.figureId && !figures.has(commander.figureId)) fail(`battle ${id} unknown figure ${commander.figureId}`);
  }
  if (battle.edbFocus && !edbIds.includes(id)) fail(`battle ${id} has edbFocus but is not an EDB pack lesson`);
  if (edbIds.includes(id) && !isLocalized(battle.edbFocus)) fail(`EDB battle ${id} missing edbFocus`);
  if (id === 'battle-of-zhuolu' && battle.legendary !== true) fail('battle-of-zhuolu must be marked legendary');
  if (id === 'battle-of-hong-kong') {
    if (!battle.ginDrinkers || !isLocalized(battle.ginDrinkers.title) || !isLocalized(battle.ginDrinkers.body) || !isLocalized(battle.ginDrinkers.edbFocus)) {
      fail('battle-of-hong-kong missing Gin Drinkers Line spotlight');
    }
  }
  const scene = visual.visualStyle === 'historical_map' ? visual.companionImage : `${id}.jpg`;
  const map = visual.visualStyle === 'historical_map' ? `${id}.jpg` : visual.companionImage;
  for (const file of [scene, map, `${id}.jpg`, visual.companionImage]) {
    const path = `${imageDir}/${file}`;
    if (!existsSync(path) || statSync(path).size === 0) fail(`missing battle image ${file}`);
  }
  for (const placeId of battle.links?.places ?? []) {
    if (!places.has(placeId)) fail(`battle ${id} unknown place ${placeId}`);
  }
  for (const eventId of battle.links?.timeline ?? []) {
    if (!timeline.has(eventId)) fail(`battle ${id} unknown timeline ${eventId}`);
  }
  for (const comicId of battle.links?.comics ?? []) {
    if (!comics.has(comicId)) fail(`battle ${id} unknown comic ${comicId}`);
  }
  for (const diagramId of battle.links?.diagrams ?? []) {
    if (!diagrams.has(diagramId)) fail(`battle ${id} unknown diagram ${diagramId}`);
  }
  for (const simulationId of battle.links?.simulations ?? []) {
    if (!simulations.has(simulationId)) fail(`battle ${id} unknown simulation ${simulationId}`);
  }
}

if (edbIds.filter((id) => battles[id]?.edbFocus).length !== 9) fail('expected 9 EDB pack lessons');
if (!glossaryIds.has('humen-fortress') || !glossaryIds.has('battle-of-humen')) {
  fail('Humen place and Battle of Humen must remain distinct glossary entries');
}

const battlesMap = readJson('src/data/battles-base-map.json');
function rad(deg) { return (deg * Math.PI) / 180; }
function round1(n) { return Math.round(n * 10) / 10; }
function projectOn(map, lon, lat) {
  const { lon0, lat0, standardParallels, fit } = map.projection;
  const phi = rad(lat); const phi0 = rad(lat0); const phi1 = rad(standardParallels[0]); const phi2 = rad(standardParallels[1]);
  const n = (Math.sin(phi1) + Math.sin(phi2)) / 2;
  const c = Math.cos(phi1) ** 2 + 2 * n * Math.sin(phi1);
  const rho0 = Math.sqrt(c - 2 * n * Math.sin(phi0)) / n;
  const rho = Math.sqrt(Math.max(0, c - 2 * n * Math.sin(phi))) / n;
  const theta = n * rad(lon - lon0);
  const x = rho * Math.sin(theta);
  const y = rho0 - rho * Math.cos(theta);
  return [round1(fit.ox + (x - fit.minX) * fit.scale), round1(fit.oy + (fit.maxY - y) * fit.scale)];
}
function projectAtlas(lon, lat) { return projectOn(battlesMap, lon, lat); }

if (!battlesMap.land?.coast) fail('battles-base-map.json missing coastline strokes');
if ((battlesMap.projection?.frame?.lat1 ?? 0) < 54) fail('battles map frame must extend north of Yaksa');
if ((battlesMap.rivers || []).map((river) => river.id).sort().join() !== ['fei-river', 'han-river', 'huai-river', 'pearl-river', 'tarim-river', 'wei-river', 'west-river', 'yangtze-river', 'yellow-river'].sort().join()) {
  fail('battles map river set is incomplete');
}
if ((battlesMap.lakes || []).length < 5) fail('battles map missing five major lakes');
if (!existsSync('dist/data/battles-map.json')) fail('dist missing data/battles-map.json');

async function alignment(svg) {
  return svg.evaluate((node) => {
    const base = node.querySelector('[data-locator-base]');
    const overlay = node.querySelector('[data-locator-overlay]');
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
    const pinBox = pin.getBoundingClientRect();
    return {
      missing: false,
      origin,
      far,
      expectedPin,
      base: { x: baseBox.x, y: baseBox.y, width: baseBox.width, height: baseBox.height },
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
  if (dx > 1 || dy > 1) fail(`${label} base map origin offset ${dx.toFixed(2)},${dy.toFixed(2)} px`);
  const pinDx = Math.abs(boxes.pin.x - boxes.expectedPin.x);
  const pinDy = Math.abs(boxes.pin.y - boxes.expectedPin.y);
  if (pinDx > 1 || pinDy > 1) fail(`${label} overlay pin origin offset ${pinDx.toFixed(2)},${pinDy.toFixed(2)} px`);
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
  for (const locale of locales) {
    const prefix = localePrefix[locale];
    for (const [width, height] of [[1280, 900], [390, 844]]) {
      const page = await browser.newPage({ viewport: { width, height } });
      const consoleErrors = [];
      const pageErrors = [];
      page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
      page.on('pageerror', (err) => pageErrors.push(String(err)));
      await page.goto(`${base}${prefix}battles/`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#china-locator-base', { state: 'attached' });
      await page.waitForSelector('[data-atlas-ready="true"]', { timeout: 15000 });
      if (await page.locator('[data-battle-atlas-canvas]').count() !== 1) fail(`${locale} ${width} missing HiDPI battle atlas canvas`);
      if (await page.locator('[data-battle-card]').count() !== 44) fail(`${locale} ${width} expected 44 battle cards`);
      if (await page.locator('[data-atlas-pin]').count() !== 44) fail(`${locale} ${width} expected 44 atlas pins`);
      const atlasCoverage = await page.evaluate(() => {
        const visiblePins = [...document.querySelectorAll('[data-atlas-pin]')].filter((pin) => !pin.classList.contains('is-hidden')).map((pin) => pin.getAttribute('data-atlas-pin'));
        const clustered = [...document.querySelectorAll('[data-atlas-cluster]')].flatMap((node) => (node.getAttribute('data-atlas-cluster') || '').split(' ').filter(Boolean));
        const clusterStyles = [...document.querySelectorAll('[data-atlas-cluster]')].map((node) => {
          const style = getComputedStyle(node);
          const box = node.getBoundingClientRect();
          return {
            bg: style.backgroundColor,
            color: style.color,
            text: node.textContent || '',
            width: box.width,
            height: box.height,
          };
        });
        return { visiblePins, clustered, badges: document.querySelectorAll('[data-atlas-cluster]').length, clusterStyles };
      });
      if (atlasCoverage.badges < 1) fail(`${locale} ${width} atlas rendered no cluster badges`);
      for (const cluster of atlasCoverage.clusterStyles) {
        if (cluster.bg === 'rgb(0, 0, 0)' || cluster.color === 'rgb(0, 0, 0)') {
          fail(`${locale} ${width} cluster badge rendered with unreadable black styling`);
        }
        if (!cluster.text.trim()) fail(`${locale} ${width} cluster badge missing count`);
        if (Math.abs(cluster.width - cluster.height) > 2) {
          fail(`${locale} ${width} cluster badge is not circular: ${cluster.width.toFixed(1)}x${cluster.height.toFixed(1)}`);
        }
      }
      const previewMembers = await page.locator('[data-preview-cluster] button').evaluateAll((nodes) => nodes.map((node) => node.textContent || ''));
      const covered = new Set([...atlasCoverage.visiblePins, ...atlasCoverage.clustered]);
      const chinaIds = await page.locator('[data-battle-card][data-scope="china"]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-battle-card')));
      for (const id of chinaIds) {
        if (!covered.has(id)) fail(`${locale} ${width} China atlas missing pin or cluster for ${id}`);
      }
      if (previewMembers.length < 1 && atlasCoverage.badges > 0) {
        const selectedClustered = atlasCoverage.clustered.includes('red-cliffs');
        if (selectedClustered) fail(`${locale} ${width} selected cluster members missing from the preview list`);
      }
      const unpressed = await page.locator('[data-atlas-scope="eurasia"]').evaluate((node) => getComputedStyle(node).color);
      if (unpressed === 'rgb(255, 255, 255)') fail(`${locale} ${width} unpressed Eurasia button text is white`);
      if (await page.locator('[data-gin-drinkers]').count() !== 1) fail(`${locale} ${width} missing Gin Drinkers spotlight`);
      if (await page.locator('#battle-battle-of-zhuolu .badge-legend').count() !== 1) {
        fail(`${locale} ${width} Zhuolu is not marked legendary`);
      }
      if (await page.locator('[data-edb-pack] li').count() < 11) fail(`${locale} ${width} EDB pack list incomplete`);
      const filterAboveAtlas = await page.evaluate(() => {
        const filters = document.querySelector('[data-battle-filters]');
        const atlas = document.querySelector('[data-battle-atlas]');
        return Boolean(filters && atlas && (filters.compareDocumentPosition(atlas) & Node.DOCUMENT_POSITION_FOLLOWING));
      });
      if (!filterAboveAtlas) fail(`${locale} ${width} filter bar is not above the atlas`);

      await page.locator('[data-filter-grade]').selectOption('S1');
      const s1Count = await page.locator('[data-battle-card]:not(.is-hidden)').count();
      if (s1Count < 1 || s1Count >= 44) fail(`${locale} ${width} S1 filter did not narrow the list`);
      await page.locator('[data-filter-grade]').selectOption('all');
      await page.locator('[data-filter-edb]').check();
      const edbCount = await page.locator('[data-battle-card]:not(.is-hidden)').count();
      if (edbCount !== 9) fail(`${locale} ${width} EDB toggle expected 9 cards, found ${edbCount}`);
      await page.locator('[data-filter-edb]').uncheck();
      const searchTerm = locale === 'en' ? 'Humen' : locale === 'zh-CN' ? '虎门之战' : '虎門之戰';
      await page.locator('[data-filter-search]').fill(searchTerm);
      if (await page.locator('#battle-battle-of-humen').isHidden()) fail(`${locale} ${width} search missed Battle of Humen`);
      if (!(await page.locator('#battle-red-cliffs').isHidden())) fail(`${locale} ${width} search did not hide Red Cliffs`);
      await page.locator('[data-filter-search]').fill('');

      await page.locator('[data-atlas-preset="yangtze"]').click();
      await page.locator('[data-atlas-zoom="in"]').click();
      await page.locator('[data-atlas-zoom="reset"]').click();
      await page.locator('[data-atlas-scope="eurasia"]').click();
      if (await page.locator('[data-atlas-pin="battle-of-talas"]').count() !== 1) {
        fail(`${locale} ${width} Eurasia pin missing`);
      }
      await page.locator('[data-atlas-scope="china"]').click();
      const talasOnChina = await page.locator('[data-atlas-pin="battle-of-talas"]').evaluate((node) => node.classList.contains('is-hidden'));
      if (!talasOnChina) fail(`${locale} ${width} Talas pin should hide on the China atlas`);
      if (await page.locator('[data-atlas-outlier]').count() < 1) fail(`${locale} ${width} missing outlying Eurasia indicators`);

      const muye = page.locator('#battle-muye-battlefield');
      await muye.scrollIntoViewIfNeeded();
      const before = await muye.locator('[data-battle-image]').getAttribute('src');
      await muye.locator('[data-show-visual="map"]').click();
      const afterMap = await muye.locator('[data-battle-image]').getAttribute('src');
      if (!afterMap?.includes('muye-battlefield-map.jpg')) fail(`${locale} ${width} Muye map toggle failed`);
      if (afterMap === before) fail(`${locale} ${width} Muye image did not change`);
      await muye.locator('[data-show-visual="scene"]').click();
      const afterScene = await muye.locator('[data-battle-image]').getAttribute('src');
      if (!afterScene?.includes('muye-battlefield.jpg') || afterScene.includes('-map.jpg')) {
        fail(`${locale} ${width} Muye scene toggle failed`);
      }

      const chengpu = page.locator('#battle-chengpu-battlefield');
      await chengpu.locator('[data-show-visual="map"]').click();
      const chengpuMap = await chengpu.locator('[data-battle-image]').getAttribute('src');
      if (!chengpuMap?.includes('chengpu-battlefield.jpg') || chengpuMap.includes('-scene.jpg')) {
        fail(`${locale} ${width} Chengpu map-primary toggle failed`);
      }

      await page.locator('[data-compare-left]').selectOption('red-cliffs');
      await page.locator('[data-compare-right]').selectOption('yellow-sea-battle');
      const leftTitle = await page.locator('[data-compare-card="left"] [data-compare-title]').textContent();
      const rightTitle = await page.locator('[data-compare-card="right"] [data-compare-title]').textContent();
      const expectLeft = locale === 'en' ? 'Battle of Red Cliffs' : locale === 'zh-CN' ? '赤壁之战' : '赤壁之戰';
      const expectRight = locale === 'en' ? 'Battle of the Yellow Sea' : locale === 'zh-CN' ? '黄海海战' : '黃海海戰';
      if (leftTitle !== expectLeft) fail(`${locale} ${width} comparison left title ${leftTitle}`);
      if (rightTitle !== expectRight) fail(`${locale} ${width} comparison right title ${rightTitle}`);
      await page.locator('[data-compare-right]').selectOption('battle-of-humen');
      const humenTitle = await page.locator('[data-compare-card="right"] [data-compare-title]').textContent();
      const expectHumen = locale === 'en' ? 'Battle of Humen' : locale === 'zh-CN' ? '虎门之战' : '虎門之戰';
      if (humenTitle !== expectHumen) fail(`${locale} ${width} comparison did not switch to Humen`);

      await page.locator('[data-atlas-preset="north"]').click();
      const xiangzhouPin = page.locator('[data-atlas-pin="battle-of-xiangzhou"]');
      if (await xiangzhouPin.evaluate((node) => node.classList.contains('is-hidden'))) {
        const cluster = page.locator('[data-atlas-cluster*="battle-of-xiangzhou"]');
        if (await cluster.count()) await cluster.first().click();
        const previewBtn = page.locator('[data-preview-cluster] button', { hasText: locale === 'en' ? 'Battle of Xiangzhou' : '相州之役' });
        if (await previewBtn.count()) await previewBtn.click();
        else if (await xiangzhouPin.evaluate((node) => node.classList.contains('is-hidden'))) {
          await page.locator('[data-atlas-zoom="in"]').click();
        }
      }
      if (await xiangzhouPin.evaluate((node) => node.classList.contains('is-hidden'))) {
        await xiangzhouPin.evaluate((node) => { if (node instanceof HTMLElement) node.click(); });
      } else {
        await xiangzhouPin.click();
      }
      const selectedPin = await page.locator('[data-atlas-pin="battle-of-xiangzhou"]').evaluate((node) => ({
        hidden: node.classList.contains('is-hidden'),
        lon: Number(node.getAttribute('data-lon')),
        lat: Number(node.getAttribute('data-lat')),
      }));
      const [xiangX, xiangY] = projectAtlas(114.39, 36.10);
      if (selectedPin.hidden) fail(`${locale} ${width} selected Xiangzhou pin stayed hidden`);
      if (selectedPin.lon !== 114.39 || selectedPin.lat !== 36.1) {
        fail(`${locale} ${width} Xiangzhou pin moved off its locator centre`);
      }
      const previewTitle = await page.locator('[data-preview-title]').textContent();
      const expectXiang = locale === 'en' ? 'Battle of Xiangzhou' : '相州之役';
      if (previewTitle !== expectXiang) fail(`${locale} ${width} Xiangzhou preview ${previewTitle}`);
      const previewBefore = await page.locator('[data-preview-image]').getAttribute('src');
      await page.locator('[data-preview-visual="map"]').click();
      const previewMap = await page.locator('[data-preview-image]').getAttribute('src');
      if (!previewMap || previewMap === previewBefore) fail(`${locale} ${width} preview map toggle failed`);
      await page.locator('[data-preview-visual="scene"]').click();

      const cardSvg = page.locator('#battle-battle-of-xiangzhou .china-locator-card');
      await cardSvg.scrollIntoViewIfNeeded();
      assertAligned(`${locale} ${width} Xiangzhou card locator`, await alignment(cardSvg));
      await page.locator('[data-atlas-stage]').scrollIntoViewIfNeeded();
      const atlasAlign = await page.evaluate(({ mapX, mapY }) => {
        const canvas = document.querySelector('[data-battle-atlas-canvas]');
        const pin = document.querySelector('[data-atlas-pin="battle-of-xiangzhou"]');
        if (!canvas || !pin) return { missing: true };
        const box = pin.getBoundingClientRect();
        return {
          missing: false,
          pin: { x: box.x + box.width / 2, y: box.y + box.height / 2 },
          lon: Number(pin.getAttribute('data-lon')),
          lat: Number(pin.getAttribute('data-lat')),
          mapX,
          mapY,
        };
      }, { mapX: xiangX, mapY: xiangY });
      if (atlasAlign.missing) fail(`${locale} ${width} atlas Xiangzhou pin missing`);
      else if (atlasAlign.lon !== 114.39 || atlasAlign.lat !== 36.1) {
        fail(`${locale} ${width} atlas Xiangzhou lon/lat drifted`);
      }

      const figureLink = page.locator('#battle-battle-of-xiangzhou a[href*="#person-guo-ziyi"]');
      if (await figureLink.count() !== 1) fail(`${locale} ${width} Xiangzhou missing Guo Ziyi figure link`);

      await page.goto(`${base}${prefix}`, { waitUntil: 'domcontentloaded' });
      await page.goto(`${base}${prefix}battles/#battle-battle-of-talas`, { waitUntil: 'networkidle' });
      const talasPreview = await page.locator('[data-preview-title]').textContent();
      const expectTalas = locale === 'en' ? 'Battle of Talas' : locale === 'zh-CN' ? '怛罗斯之战' : '怛羅斯之戰';
      if (talasPreview !== expectTalas) fail(`${locale} ${width} Talas hash preview ${talasPreview}`);
      await page.waitForSelector('[data-atlas-ready="true"]', { timeout: 15000 });
      if (await page.locator('[data-atlas-scope="eurasia"]').getAttribute('aria-pressed') !== 'true') {
        fail(`${locale} ${width} Talas hash did not switch to the Eurasia atlas`);
      }

      if (consoleErrors.length) fail(`${locale} ${width} console: ${consoleErrors.join(' | ')}`);
      if (pageErrors.length) fail(`${locale} ${width} pageerror: ${pageErrors.join(' | ')}`);
      await page.close();
      console.log(`Checked battles ${locale} at ${width}x${height}`);
    }
  }
} finally {
  await browser.close();
  server.stop();
}

if (failures.length) {
  console.error(`check-battles failed with ${failures.length} error(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log('check-battles: 44 battles, dual visuals, locators, filters, canvas atlas and comparison passed.');
