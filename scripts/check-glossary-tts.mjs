import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const HOST = 'https://kochiuyu.github.io/hk-chhist-audio';
const MANIFEST_URL = `${HOST}/glossary-tts-manifest.json`;
const LOCALES = ['zh-HK', 'zh-CN', 'en'];
const FILE_LOCALE = { 'zh-HK': 'zh-hk', 'zh-CN': 'zh-cn', en: 'en' };
const LOCALE_PREFIX = { 'zh-HK': '', 'zh-CN': 'zh-cn/', en: 'en/' };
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

function expectedPath(itemId, locale) {
  return `audio/glossary/${itemId}/${FILE_LOCALE[locale]}.mp3`;
}

function expectedUrl(itemId, locale) {
  return `${HOST}/${expectedPath(itemId, locale)}`;
}

function cardSlice(html, termId) {
  const start = html.indexOf(`id="term-${termId}"`);
  if (start < 0) return '';
  const nextCard = html.indexOf('id="term-', start + 1);
  const lightbox = html.indexOf('data-glossary-lightbox', start);
  const ends = [nextCard, lightbox].filter((index) => index >= 0);
  const end = ends.length ? Math.min(...ends) : html.length;
  return html.slice(start, end);
}

if (!existsSync(DIST)) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

const glossary = ['s1', 's2', 's3'].flatMap((grade) => readJson(`src/data/${grade}/glossary.json`));
if (glossary.length !== 462) fail(`expected 462 glossary terms, found ${glossary.length}`);

const glossaryIds = glossary.map((term) => term.id);
if (new Set(glossaryIds).size !== glossaryIds.length) fail('glossary ids are not unique');

const index = readJson('src/data/glossary-tts-index.json');
if (index.host !== HOST) fail(`glossary-tts-index.json host ${index.host} != ${HOST}`);
if (index.source !== MANIFEST_URL) fail(`glossary-tts-index.json source ${index.source} != ${MANIFEST_URL}`);

const indexIds = Object.keys(index.entries ?? {});
if (indexIds.length !== 462) fail(`glossary-tts-index.json has ${indexIds.length} itemIds, expected 462`);

const missingFromIndex = glossaryIds.filter((id) => !index.entries?.[id]);
const extraInIndex = indexIds.filter((id) => !glossaryIds.includes(id));
if (missingFromIndex.length) fail(`glossary terms missing from audio index: ${missingFromIndex.join(', ')}`);
if (extraInIndex.length) fail(`audio index has unknown itemIds: ${extraInIndex.join(', ')}`);

for (const term of glossary) {
  const mapped = index.entries[term.id];
  if (!mapped) continue;
  for (const locale of LOCALES) {
    const path = mapped[locale];
    const want = expectedPath(term.id, locale);
    if (!path) fail(`audio index missing ${term.id} ${locale}`);
    else if (path !== want) fail(`audio index ${term.id} ${locale} path ${path} != ${want}`);
  }
}

let published;
try {
  const response = await fetch(MANIFEST_URL);
  if (!response.ok) fail(`published glossary manifest HTTP ${response.status}`);
  else published = await response.json();
} catch (error) {
  fail(`could not fetch published glossary manifest: ${error instanceof Error ? error.message : error}`);
}

if (published) {
  const entries = Array.isArray(published.entries) ? published.entries : [];
  if (entries.length !== 1386) fail(`published glossary manifest has ${entries.length} entries, expected 1386`);
  const publishedMap = new Map();
  for (const entry of entries) {
    if (entry.section !== 'glossary') fail(`published entry ${entry.id} section ${entry.section}`);
    if (!glossaryIds.includes(entry.itemId)) fail(`published manifest itemId ${entry.itemId} is not a glossary id`);
    const key = `${entry.itemId}/${entry.locale}`;
    if (publishedMap.has(key)) fail(`duplicate published entry ${key}`);
    publishedMap.set(key, entry);
    const want = expectedPath(entry.itemId, entry.locale);
    if (entry.path !== want) fail(`published path ${entry.path} != ${want}`);
    if (index.entries[entry.itemId]?.[entry.locale] !== entry.path) {
      fail(`local index ${key} does not match published path ${entry.path}`);
    }
  }
  for (const term of glossary) {
    for (const locale of LOCALES) {
      if (!publishedMap.has(`${term.id}/${locale}`)) fail(`published manifest missing ${term.id} ${locale}`);
    }
  }
}

for (const root of ['public', DIST]) {
  const mp3s = walk(root).filter((file) => file.endsWith('.mp3') && /(?:^|\/)audio\/glossary(?:\/|$)/.test(file.replaceAll('\\', '/')));
  if (mp3s.length) fail(`${root}/ contains ${mp3s.length} glossary MP3(s); keep glossary audio on the external host`);
  const nested = walk(root).filter((file) => file.endsWith('.mp3') && file.replaceAll('\\', '/').includes('/glossary/'));
  const unexpected = nested.filter((file) => !file.replaceAll('\\', '/').includes('/pronunciation/'));
  if (unexpected.length) fail(`${root}/ contains unexpected glossary-related MP3s: ${unexpected.slice(0, 5).join(', ')}`);
}

for (const locale of LOCALES) {
  const prefix = LOCALE_PREFIX[locale];
  const file = join(DIST, `${prefix}glossary/index.html`);
  if (!existsSync(file)) {
    fail(`missing ${file}`);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  if (!html.includes('preload="none"')) fail(`${file} glossary narration is not preload=none`);
  if (html.includes(`${'/hk-chhist'}/audio/glossary/`)) fail(`${file} links glossary audio from this site instead of the external host`);

  let players = 0;
  for (const term of glossary) {
    const slice = cardSlice(html, term.id);
    if (!slice) {
      fail(`${file} missing glossary card ${term.id}`);
      continue;
    }
    const marker = `data-narration-section="glossary" data-narration-id="${term.id}" data-narration-locale="${locale}"`;
    if (!slice.includes(marker)) {
      fail(`${file} missing glossary NarrationPlayer for ${term.id}`);
      continue;
    }
    const url = expectedUrl(term.id, locale);
    if (!slice.includes(`data-src="${url}"`)) fail(`${file} ${term.id} data-src is not ${url}`);
    if (!slice.includes('preload="none"')) fail(`${file} ${term.id} narration audio is not preload=none`);
    players += 1;
  }
  if (players !== 462) fail(`${file} rendered ${players} glossary narration players, expected 462`);
}

const distBytes = dirSizeBytes(DIST);
const distMb = distBytes / (1024 * 1024);
if (distBytes >= 1024 * 1024 * 1024) fail(`dist/ is ${distMb.toFixed(1)} MB, at or over GitHub Pages 1 GB limit`);

if (errors.length) {
  console.error(`check:glossary-tts failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('check:glossary-tts: 462 glossary terms × 3 locales map to the published external MP3 URLs.');
console.log('check:glossary-tts: glossary pages render lazy NarrationPlayer controls; no glossary MP3s under public/ or dist/.');
console.log(`check:glossary-tts: dist/ size ${distMb.toFixed(1)} MB (${distBytes} bytes).`);
