import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const HOST = 'https://kochiuyu.github.io/hk-chhist-audio';
const MANIFEST_URL = `${HOST}/phase2-tts-manifest.json`;
const LOCALES = ['zh-HK', 'zh-CN', 'en'];
const FILE_LOCALE = { 'zh-HK': 'zh-hk', 'zh-CN': 'zh-cn', en: 'en' };
const LOCALE_PREFIX = { 'zh-HK': '', 'zh-CN': 'zh-cn/', en: 'en/' };
const SAMPLE_URLS = [
  `${HOST}/audio/timeline/plural-unity-7000bc/zh-hk.mp3`,
  `${HOST}/audio/figures/an-lushan/zh-hk.mp3`,
];
const errors = [];

function fail(message) {
  errors.push(message);
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function walk(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, acc);
    else acc.push(path);
  }
  return acc;
}

function dirSizeBytes(dir) {
  return walk(dir).reduce((sum, file) => sum + statSync(file).size, 0);
}

function expectedPath(section, itemId, locale) {
  return `audio/${section}/${itemId}/${FILE_LOCALE[locale]}.mp3`;
}

function expectedUrl(section, itemId, locale) {
  return `${HOST}/${expectedPath(section, itemId, locale)}`;
}

function isPhase2Mp3(file) {
  const normalized = file.replaceAll('\\', '/');
  return /(?:^|\/)audio\/(?:timeline|figures)(?:\/|$)/.test(normalized) && normalized.endsWith('.mp3');
}

function eventSlice(html, eventId) {
  const start = html.indexOf(`id="event-${eventId}"`);
  if (start < 0) return '';
  const next = html.indexOf('id="event-', start + 1);
  const lightbox = html.indexOf('data-scene-lightbox', start);
  const ends = [next, lightbox].filter((index) => index >= 0);
  const end = ends.length ? Math.min(...ends) : html.length;
  return html.slice(start, end);
}

function figureCardSlice(html, figureId) {
  const start = html.indexOf(`id="person-${figureId}"`);
  if (start < 0) return '';
  const next = html.indexOf('id="person-', start + 1);
  return html.slice(start, next >= 0 ? next : html.length);
}

if (!existsSync(DIST)) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

const timeline = ['s1', 's2', 's3'].flatMap((grade) => readJson(`src/data/${grade}/timeline.json`));
const figures = ['s1', 's2', 's3'].flatMap((grade) => readJson(`src/data/${grade}/figures.json`));
if (timeline.length !== 505) fail(`expected 505 timeline events, found ${timeline.length}`);
if (figures.length !== 206) fail(`expected 206 figures, found ${figures.length}`);

const timelineIds = timeline.map((event) => event.id);
const figureIds = figures.map((figure) => figure.id);
if (new Set(timelineIds).size !== timelineIds.length) fail('timeline ids are not unique');
if (new Set(figureIds).size !== figureIds.length) fail('figure ids are not unique');

const index = readJson('src/data/phase2-tts-index.json');
if (index.host !== HOST) fail(`phase2-tts-index.json host ${index.host} != ${HOST}`);
if (index.source !== MANIFEST_URL) fail(`phase2-tts-index.json source ${index.source} != ${MANIFEST_URL}`);

function checkIndexSection(section, ids, expectedCount) {
  const entries = index[section] ?? {};
  const indexIds = Object.keys(entries);
  if (indexIds.length !== expectedCount) {
    fail(`phase2-tts-index.json ${section} has ${indexIds.length} itemIds, expected ${expectedCount}`);
  }
  const missing = ids.filter((id) => !entries[id]);
  const extra = indexIds.filter((id) => !ids.includes(id));
  if (missing.length) fail(`${section} ids missing from audio index: ${missing.join(', ')}`);
  if (extra.length) fail(`audio index ${section} has unknown itemIds: ${extra.join(', ')}`);
  for (const id of ids) {
    const mapped = entries[id];
    if (!mapped) continue;
    for (const locale of LOCALES) {
      const path = mapped[locale];
      const want = expectedPath(section, id, locale);
      if (!path) fail(`audio index missing ${section} ${id} ${locale}`);
      else if (path !== want) fail(`audio index ${section} ${id} ${locale} path ${path} != ${want}`);
    }
  }
}

checkIndexSection('timeline', timelineIds, 505);
checkIndexSection('figures', figureIds, 206);

let published;
try {
  const response = await fetch(MANIFEST_URL);
  if (!response.ok) fail(`published Phase 2 manifest HTTP ${response.status}`);
  else published = await response.json();
} catch (error) {
  fail(`could not fetch published Phase 2 manifest: ${error instanceof Error ? error.message : error}`);
}

if (published) {
  const entries = Array.isArray(published.entries) ? published.entries : [];
  if (entries.length !== 2133) fail(`published Phase 2 manifest has ${entries.length} entries, expected 2133`);
  if (published.clipCount !== 2133) fail(`published Phase 2 clipCount ${published.clipCount} != 2133`);
  if (published.sections?.timeline !== 505) fail(`published timeline count ${published.sections?.timeline} != 505`);
  if (published.sections?.figures !== 206) fail(`published figures count ${published.sections?.figures} != 206`);
  const publishedMap = new Map();
  for (const entry of entries) {
    if (entry.section !== 'timeline' && entry.section !== 'figures') {
      fail(`published entry ${entry.id} section ${entry.section}`);
      continue;
    }
    const ids = entry.section === 'timeline' ? timelineIds : figureIds;
    if (!ids.includes(entry.itemId)) fail(`published manifest itemId ${entry.itemId} is not a ${entry.section} id`);
    const key = `${entry.section}/${entry.itemId}/${entry.locale}`;
    if (publishedMap.has(key)) fail(`duplicate published entry ${key}`);
    publishedMap.set(key, entry);
    const want = expectedPath(entry.section, entry.itemId, entry.locale);
    if (entry.path !== want) fail(`published path ${entry.path} != ${want}`);
    if (index[entry.section]?.[entry.itemId]?.[entry.locale] !== entry.path) {
      fail(`local index ${key} does not match published path ${entry.path}`);
    }
  }
  for (const event of timeline) {
    for (const locale of LOCALES) {
      if (!publishedMap.has(`timeline/${event.id}/${locale}`)) fail(`published manifest missing timeline ${event.id} ${locale}`);
    }
  }
  for (const figure of figures) {
    for (const locale of LOCALES) {
      if (!publishedMap.has(`figures/${figure.id}/${locale}`)) fail(`published manifest missing figures ${figure.id} ${locale}`);
    }
  }
}

for (const url of SAMPLE_URLS) {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    const type = response.headers.get('content-type') || '';
    if (!response.ok) fail(`sample clip ${url} HTTP ${response.status}`);
    else if (!type.includes('audio/')) fail(`sample clip ${url} content-type ${type}`);
  } catch (error) {
    fail(`could not HEAD sample clip ${url}: ${error instanceof Error ? error.message : error}`);
  }
}

for (const root of ['public', DIST]) {
  const mp3s = walk(root).filter(isPhase2Mp3);
  if (mp3s.length) fail(`${root}/ contains ${mp3s.length} timeline or figures MP3(s); keep Phase 2 audio on the external host`);
}

try {
  const tracked = execFileSync('git', ['ls-files', '-z', '--', '*.mp3'], { encoding: 'utf8' })
    .split('\0')
    .filter(Boolean)
    .filter(isPhase2Mp3);
  if (tracked.length) fail(`repository tracks ${tracked.length} timeline or figures MP3(s): ${tracked.slice(0, 5).join(', ')}`);
} catch (error) {
  fail(`could not list tracked MP3s: ${error instanceof Error ? error.message : error}`);
}

for (const locale of LOCALES) {
  const prefix = LOCALE_PREFIX[locale];
  const timelineFile = join(DIST, `${prefix}timeline/index.html`);
  if (!existsSync(timelineFile)) {
    fail(`missing ${timelineFile}`);
  } else {
    const html = readFileSync(timelineFile, 'utf8');
    if (!html.includes('preload="none"')) fail(`${timelineFile} timeline narration is not preload=none`);
    if (html.includes('/hk-chhist/audio/timeline/')) fail(`${timelineFile} links timeline audio from this site instead of the external host`);
    if (!html.includes('data-timeline-lightbox-narration')) fail(`${timelineFile} missing timeline lightbox narration`);
    let players = 0;
    for (const event of timeline) {
      const slice = eventSlice(html, event.id);
      if (!slice) {
        fail(`${timelineFile} missing timeline event ${event.id}`);
        continue;
      }
      const marker = `data-narration-section="timeline" data-narration-id="${event.id}" data-narration-locale="${locale}"`;
      if (!slice.includes(marker)) {
        fail(`${timelineFile} missing timeline NarrationPlayer for ${event.id}`);
        continue;
      }
      const url = expectedUrl('timeline', event.id, locale);
      if (!slice.includes(`data-src="${url}"`)) fail(`${timelineFile} ${event.id} data-src is not ${url}`);
      if (!slice.includes('preload="none"')) fail(`${timelineFile} ${event.id} narration audio is not preload=none`);
      players += 1;
    }
    if (players !== 505) fail(`${timelineFile} rendered ${players} timeline narration players, expected 505`);
  }

  const figuresFile = join(DIST, `${prefix}figures/index.html`);
  if (!existsSync(figuresFile)) {
    fail(`missing ${figuresFile}`);
  } else {
    const html = readFileSync(figuresFile, 'utf8');
    if (!html.includes('preload="none"')) fail(`${figuresFile} figures narration is not preload=none`);
    if (html.includes('/hk-chhist/audio/figures/')) fail(`${figuresFile} links figures audio from this site instead of the external host`);
    let players = 0;
    for (const figure of figures) {
      const slice = figureCardSlice(html, figure.id);
      if (!slice) {
        fail(`${figuresFile} missing figure card ${figure.id}`);
        continue;
      }
      const marker = `data-narration-section="figures" data-narration-id="${figure.id}" data-narration-locale="${locale}"`;
      if (!slice.includes(marker)) {
        fail(`${figuresFile} missing figures NarrationPlayer for ${figure.id}`);
        continue;
      }
      const url = expectedUrl('figures', figure.id, locale);
      if (!slice.includes(`data-src="${url}"`)) fail(`${figuresFile} ${figure.id} data-src is not ${url}`);
      if (!slice.includes('preload="none"')) fail(`${figuresFile} ${figure.id} narration audio is not preload=none`);
      players += 1;
    }
    if (players !== 206) fail(`${figuresFile} rendered ${players} figures narration players, expected 206`);
  }

  for (const figure of figures) {
    const profileFile = join(DIST, `${prefix}figures/${figure.id}/index.html`);
    if (!existsSync(profileFile)) {
      fail(`missing ${profileFile}`);
      continue;
    }
    const html = readFileSync(profileFile, 'utf8');
    const marker = `data-narration-section="figures" data-narration-id="${figure.id}" data-narration-locale="${locale}"`;
    if (!html.includes(marker)) fail(`${profileFile} missing figures NarrationPlayer`);
    const url = expectedUrl('figures', figure.id, locale);
    if (!html.includes(`data-src="${url}"`)) fail(`${profileFile} data-src is not ${url}`);
    if (!html.includes('preload="none"')) fail(`${profileFile} narration audio is not preload=none`);
  }

  for (const unrelated of [`${prefix}events/index.html`, `${prefix}glossary/index.html`, `${prefix}comics/index.html`, `${prefix}s1/prehistoric-xia-shang-zhou/index.html`]) {
    const file = join(DIST, unrelated);
    if (!existsSync(file)) continue;
    const html = readFileSync(file, 'utf8');
    if (html.includes('data-narration-section="timeline"') || html.includes('data-narration-section="figures"')) {
      fail(`${file} should not render timeline or figures NarrationPlayer controls`);
    }
  }
}

const distBytes = dirSizeBytes(DIST);
const distMb = distBytes / (1024 * 1024);
if (distBytes >= 1024 * 1024 * 1024) fail(`dist/ is ${distMb.toFixed(1)} MB, at or over GitHub Pages 1 GB limit`);

if (errors.length) {
  console.error(`check:phase2-tts failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('check:phase2-tts: 505 timeline events and 206 figures × 3 locales map to the published external MP3 URLs.');
console.log('check:phase2-tts: timeline, figures directory and profile pages render lazy NarrationPlayer controls; no Phase 2 MP3s under public/ or dist/.');
console.log(`check:phase2-tts: dist/ size ${distMb.toFixed(1)} MB (${distBytes} bytes).`);
