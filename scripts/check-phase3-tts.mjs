import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const HOST = 'https://kochiuyu.github.io/hk-chhist-audio';
const MANIFEST_URL = `${HOST}/phase3-tts-manifest.json`;
const LOCALES = ['zh-HK', 'zh-CN', 'en'];
const FILE_LOCALE = { 'zh-HK': 'zh-hk', 'zh-CN': 'zh-cn', en: 'en' };
const LOCALE_PREFIX = { 'zh-HK': '', 'zh-CN': 'zh-cn/', en: 'en/' };
const GRADE_COUNTS = { s1: 35, s2: 26, s3: 18 };
const SAMPLE_URLS = [
  `${HOST}/audio/lessons/plural-unity/zh-hk.mp3`,
  `${HOST}/audio/lessons/plural-unity/zh-cn.mp3`,
  `${HOST}/audio/lessons/plural-unity/en.mp3`,
  `${HOST}/audio/lessons/qin-measures/zh-hk.mp3`,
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

function expectedPath(sectionId, locale) {
  return `audio/lessons/${sectionId}/${FILE_LOCALE[locale]}.mp3`;
}

function expectedUrl(sectionId, locale) {
  return `${HOST}/${expectedPath(sectionId, locale)}`;
}

function isLessonMp3(file) {
  const normalized = file.replaceAll('\\', '/');
  return /(?:^|\/)audio\/lessons(?:\/|$)/.test(normalized) && normalized.endsWith('.mp3');
}

function sectionSlice(html, sectionId) {
  const start = html.indexOf(`id="${sectionId}"`);
  if (start < 0) return '';
  const next = html.indexOf('<section id="', start + 1);
  const compare = html.indexOf('class="compare"', start);
  const ends = [next, compare].filter((index) => index >= 0);
  const end = ends.length ? Math.min(...ends) : html.length;
  return html.slice(start, end);
}

function playerSlice(html, sectionId, locale) {
  const marker = `data-narration-section="lessons" data-narration-id="${sectionId}" data-narration-locale="${locale}"`;
  const idx = html.indexOf(marker);
  if (idx < 0) return '';
  const end = html.indexOf('data-narration-error', idx);
  return html.slice(idx, end > idx ? end : idx + 3200);
}

if (!existsSync(DIST)) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

const curriculum = readJson('src/data/curriculum.json');
const topics = ['s1', 's2', 's3'].flatMap((grade) => readJson(`src/data/${grade}/topics.json`).map((topic) => ({ ...topic, grade })));
if (topics.length !== 27) fail(`expected 27 S1–S3 topic pages, found ${topics.length}`);

const sections = topics.flatMap((topic) => topic.sections.map((section) => ({
  grade: topic.grade,
  periodId: topic.periodId,
  topicId: topic.id,
  sectionId: section.id,
})));
if (sections.length !== 79) fail(`expected 79 S1–S3 lesson sections, found ${sections.length}`);

const sectionIds = sections.map((section) => section.sectionId);
if (new Set(sectionIds).size !== sectionIds.length) fail('lesson section ids are not unique');

for (const grade of ['s1', 's2', 's3']) {
  const count = sections.filter((section) => section.grade === grade).length;
  if (count !== GRADE_COUNTS[grade]) fail(`expected ${GRADE_COUNTS[grade]} ${grade} lesson sections, found ${count}`);
}

const periodByTopic = new Map(curriculum.periods.flatMap((period) => period.topics.map((topic) => [topic.id, period.id])));
for (const topic of topics) {
  if (periodByTopic.get(topic.id) !== topic.periodId) {
    fail(`topic ${topic.id} periodId ${topic.periodId} does not match curriculum`);
  }
}

const index = readJson('src/data/phase3-tts-index.json');
if (index.host !== HOST) fail(`phase3-tts-index.json host ${index.host} != ${HOST}`);
if (index.source !== MANIFEST_URL) fail(`phase3-tts-index.json source ${index.source} != ${MANIFEST_URL}`);

const indexIds = Object.keys(index.lessons ?? {});
if (indexIds.length !== 79) fail(`phase3-tts-index.json has ${indexIds.length} sectionIds, expected 79`);

const missingFromIndex = sectionIds.filter((id) => !index.lessons?.[id]);
const extraInIndex = indexIds.filter((id) => !sectionIds.includes(id));
if (missingFromIndex.length) fail(`lesson section ids missing from audio index: ${missingFromIndex.join(', ')}`);
if (extraInIndex.length) fail(`audio index has unknown sectionIds: ${extraInIndex.join(', ')}`);

for (const section of sections) {
  const mapped = index.lessons[section.sectionId];
  if (!mapped) continue;
  for (const locale of LOCALES) {
    const path = mapped[locale];
    const want = expectedPath(section.sectionId, locale);
    if (!path) fail(`audio index missing ${section.sectionId} ${locale}`);
    else if (path !== want) fail(`audio index ${section.sectionId} ${locale} path ${path} != ${want}`);
  }
}

let published;
try {
  const response = await fetch(MANIFEST_URL);
  if (!response.ok) fail(`published Phase 3 manifest HTTP ${response.status}`);
  else published = await response.json();
} catch (error) {
  fail(`could not fetch published Phase 3 manifest: ${error instanceof Error ? error.message : error}`);
}

if (published) {
  const entries = Array.isArray(published.entries) ? published.entries : [];
  if (entries.length !== 237) fail(`published Phase 3 manifest has ${entries.length} entries, expected 237`);
  if (published.counts?.clips !== 237) fail(`published Phase 3 clip count ${published.counts?.clips} != 237`);
  if (published.counts?.byGradeSections?.s1 !== 35) fail(`published s1 section count ${published.counts?.byGradeSections?.s1} != 35`);
  if (published.counts?.byGradeSections?.s2 !== 26) fail(`published s2 section count ${published.counts?.byGradeSections?.s2} != 26`);
  if (published.counts?.byGradeSections?.s3 !== 18) fail(`published s3 section count ${published.counts?.byGradeSections?.s3} != 18`);
  const publishedMap = new Map();
  const publishedIds = new Set();
  for (const entry of entries) {
    if (!sectionIds.includes(entry.sectionId)) fail(`published manifest sectionId ${entry.sectionId} is not an S1–S3 lesson section id`);
    const siteSection = sections.find((section) => section.sectionId === entry.sectionId);
    if (siteSection && entry.grade !== siteSection.grade) {
      fail(`published manifest ${entry.sectionId} grade ${entry.grade} != site grade ${siteSection.grade}`);
    }
    const key = `${entry.sectionId}/${entry.locale}`;
    if (publishedMap.has(key)) fail(`duplicate published entry ${key}`);
    publishedMap.set(key, entry);
    publishedIds.add(entry.sectionId);
    const want = expectedPath(entry.sectionId, entry.locale);
    if (entry.path !== want) fail(`published path ${entry.path} != ${want}`);
    if (index.lessons[entry.sectionId]?.[entry.locale] !== entry.path) {
      fail(`local index ${key} does not match published path ${entry.path}`);
    }
  }
  if (publishedIds.size !== 79) fail(`published Phase 3 manifest has ${publishedIds.size} unique sectionIds, expected 79`);
  for (const section of sections) {
    for (const locale of LOCALES) {
      if (!publishedMap.has(`${section.sectionId}/${locale}`)) {
        fail(`published manifest missing lessons ${section.sectionId} ${locale}`);
      }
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
  const mp3s = walk(root).filter(isLessonMp3);
  if (mp3s.length) fail(`${root}/ contains ${mp3s.length} lesson MP3(s); keep Phase 3 audio on the external host`);
}

try {
  const tracked = execFileSync('git', ['ls-files', '-z', '--', '*.mp3'], { encoding: 'utf8' })
    .split('\0')
    .filter(Boolean)
    .filter(isLessonMp3);
  if (tracked.length) fail(`repository tracks ${tracked.length} lesson MP3(s): ${tracked.slice(0, 5).join(', ')}`);
} catch (error) {
  fail(`could not list tracked MP3s: ${error instanceof Error ? error.message : error}`);
}

for (const locale of LOCALES) {
  const prefix = LOCALE_PREFIX[locale];
  let players = 0;
  for (const topic of topics) {
    const file = join(DIST, `${prefix}${topic.grade}/${topic.periodId}/${topic.id}/index.html`);
    if (!existsSync(file)) {
      fail(`missing ${file}`);
      continue;
    }
    const html = readFileSync(file, 'utf8');
    if (!html.includes('preload="none"')) fail(`${file} lesson narration is not preload=none`);
    if (html.includes('/hk-chhist/audio/lessons/')) fail(`${file} links lesson audio from this site instead of the external host`);
    if (!html.includes(`data-narration-section="topics" data-narration-id="${topic.id}" data-narration-locale="${locale}"`)) {
      fail(`${file} missing topic summary NarrationPlayer`);
    }
    for (const section of topic.sections) {
      const slice = sectionSlice(html, section.id);
      if (!slice) {
        fail(`${file} missing lesson section ${section.id}`);
        continue;
      }
      const marker = `data-narration-section="lessons" data-narration-id="${section.id}" data-narration-locale="${locale}"`;
      if (!slice.includes(marker)) {
        fail(`${file} missing lessons NarrationPlayer for ${section.id}`);
        continue;
      }
      const player = playerSlice(html, section.id, locale);
      const url = expectedUrl(section.id, locale);
      if (!player.includes(`data-src="${url}"`)) fail(`${file} ${section.id} data-src is not ${url}`);
      if (!player.includes('preload="none"')) fail(`${file} ${section.id} narration audio is not preload=none`);
      if (player.includes('data-narration-auto')) fail(`${file} ${section.id} lesson NarrationPlayer should not show Auto-advance`);
      players += 1;
    }
  }
  if (players !== 79) fail(`${prefix || 'zh-HK'} lesson pages rendered ${players} lesson narration players, expected 79`);

  for (const unrelated of [
    `${prefix}glossary/index.html`,
    `${prefix}timeline/index.html`,
    `${prefix}figures/index.html`,
    `${prefix}comics/index.html`,
    `${prefix}studies/s4/a1/index.html`,
    `${prefix}s1/prehistoric-xia-shang-zhou/index.html`,
  ]) {
    const file = join(DIST, unrelated);
    if (!existsSync(file)) {
      fail(`missing unrelated page ${file}`);
      continue;
    }
    const html = readFileSync(file, 'utf8');
    if (html.includes('data-narration-section="lessons"')) {
      fail(`${file} should not render lesson NarrationPlayer controls`);
    }
  }
}

const distBytes = dirSizeBytes(DIST);
const distMb = distBytes / (1024 * 1024);
if (distBytes >= 1024 * 1024 * 1024) fail(`dist/ is ${distMb.toFixed(1)} MB, at or over GitHub Pages 1 GB limit`);

if (errors.length) {
  console.error(`check:phase3-tts failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('check:phase3-tts: 79 S1–S3 lesson sections × 3 locales map to the published external MP3 URLs.');
console.log('check:phase3-tts: S1–S3 topic pages render lazy lesson NarrationPlayer controls; no lesson MP3s under public/ or dist/.');
console.log(`check:phase3-tts: dist/ size ${distMb.toFixed(1)} MB (${distBytes} bytes).`);
