import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BASE = '/hk-chhist';
const DIST = 'dist';
const LOCALES = ['zh-HK', 'zh-CN', 'en'];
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

function playerMarkup(html, section, itemId, locale, clipPath) {
  const marker = `data-narration-section="${section}" data-narration-id="${itemId}" data-narration-locale="${locale}"`;
  if (!html.includes(marker)) return false;
  const src = `${BASE}/${clipPath}`;
  const idx = html.indexOf(marker);
  const slice = html.slice(idx, idx + 1800);
  return slice.includes('preload="none"') && slice.includes(`data-src="${src}"`);
}

if (!existsSync(DIST)) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

const manifest = readJson('src/data/tts-manifest.json');
const overrides = readJson('src/data/tts-pronunciation-overrides.json');
const comics = ['s1', 's2', 's3'].flatMap((grade) => readJson(`src/data/${grade}/comics.json`));
const diagrams = ['s1', 's2', 's3'].flatMap((grade) =>
  readdirSync(`src/data/${grade}/diagrams`)
    .filter((name) => name.endsWith('.json'))
    .map((name) => readJson(`src/data/${grade}/diagrams/${name}`)));
const curriculum = readJson('src/data/curriculum.json');
const topics = curriculum.periods
  .filter((period) => ['s1', 's2', 's3'].includes(period.grade))
  .flatMap((period) => period.topics.map((topic) => ({ ...topic, grade: period.grade, periodId: period.id })));

const expected = [];
for (const comic of comics) {
  for (const locale of LOCALES) expected.push({ section: 'comics', itemId: comic.id, locale });
}
for (const diagram of diagrams) {
  for (const locale of LOCALES) expected.push({ section: 'diagrams', itemId: diagram.id, locale });
}
for (const topic of topics) {
  for (const locale of LOCALES) expected.push({ section: 'topics', itemId: topic.id, locale });
}

if (comics.length !== 81) fail(`expected 81 comics, found ${comics.length}`);
if (diagrams.length !== 59) fail(`expected 59 S1–S3 diagrams, found ${diagrams.length}`);
if (topics.length !== 27) fail(`expected 27 S1–S3 topics, found ${topics.length}`);
if (expected.length !== 501) fail(`expected 501 narration entries, found ${expected.length}`);

const keys = Object.keys(manifest);
if (keys.length !== 501) fail(`tts-manifest.json has ${keys.length} entries, expected 501`);

for (const { section, itemId, locale } of expected) {
  const key = `${section}/${itemId}/${locale}`;
  const clip = manifest[key];
  if (!clip) {
    fail(`missing manifest entry ${key}`);
    continue;
  }
  for (const field of ['path', 'bytes', 'durationSec', 'voice', 'audioHash', 'sourceTextHash']) {
    if (clip[field] == null || clip[field] === '') fail(`${key} missing ${field}`);
  }
  const localeFile = locale === 'zh-HK' ? 'zh-hk' : locale === 'zh-CN' ? 'zh-cn' : 'en';
  const expectedPath = `audio/narration/${section}/${itemId}/${localeFile}.mp3`;
  if (clip.path !== expectedPath) fail(`${key} path ${clip.path} != ${expectedPath}`);
  for (const root of ['public', DIST]) {
    const file = join(root, clip.path);
    if (!existsSync(file) || !statSync(file).isFile()) {
      fail(`missing ${file}`);
      continue;
    }
    const size = statSync(file).size;
    if (size <= 0) fail(`empty audio ${file}`);
    if (size !== clip.bytes) fail(`${file} is ${size} bytes, manifest says ${clip.bytes}`);
  }
}

const publicNarration = walk('public/audio/narration').filter((file) => file.endsWith('.mp3'));
const distNarration = walk(join(DIST, 'audio/narration')).filter((file) => file.endsWith('.mp3'));
if (publicNarration.length !== 501) fail(`public/audio/narration has ${publicNarration.length} MP3s, expected 501`);
if (distNarration.length !== 501) fail(`dist/audio/narration has ${distNarration.length} MP3s, expected 501`);

const pronunciation = walk('public/pronunciation').filter((file) => file.endsWith('.mp3'));
if (pronunciation.length < 1382) fail(`pronunciation clips dropped to ${pronunciation.length}; expected the existing short clips to remain`);

if (!overrides?.yueHK?.some((item) => item.term === '契丹' && item.targetJyutping === 'kit3 daan1')) {
  fail('pronunciation overrides missing 契丹 kit3 daan1');
}
if (!overrides?.yueHK?.some((item) => item.term === '會稽' && item.targetJyutping === 'kui2 kai1')) {
  fail('pronunciation overrides missing 會稽 kui2 kai1');
}

const glossary = ['s1', 's2', 's3'].flatMap((grade) => readJson(`src/data/${grade}/glossary.json`));
const figures = ['s1', 's2', 's3'].flatMap((grade) => readJson(`src/data/${grade}/figures.json`));
const khitan = glossary.find((term) => term.id === 'khitan-liao');
const kuaiji = glossary.find((term) => term.id === 'kuaiji-wu-yue');
const huhanye = figures.find((figure) => figure.id === 'huhanye');
if (!khitan?.jyutping.startsWith('kit3 daan1')) fail(`契丹 Jyutping is ${khitan?.jyutping}`);
if (!kuaiji?.jyutping.startsWith('kui2 kai1')) fail(`會稽 Jyutping is ${kuaiji?.jyutping}`);
if (huhanye?.jyutping !== 'fu1 hon4 je4 sin4 jyu4') fail(`呼韓邪單于 Jyutping is ${huhanye?.jyutping}`);

const expectedReadings = {
  'great-yuezhi': 'daai6 jyut6 zi1',
  'dayuan-ferghana': 'daai6 jyun1',
  'tibetan-empire': 'tou3 bo1',
  'kucha-oasis': 'gau1 ci4',
  'nanhai-commandery-panyu': 'pun1 jyu4',
  'sixteen-prefectures': 'jin1 wan4',
  chanyuan: 'sin4 jyun1',
};
for (const [id, reading] of Object.entries(expectedReadings)) {
  const term = glossary.find((item) => item.id === id);
  if (!term?.jyutping.includes(reading)) fail(`${id} Jyutping ${term?.jyutping} does not include ${reading}`);
}

for (const locale of LOCALES) {
  const prefix = LOCALE_PREFIX[locale];
  const comicsIndex = readFileSync(join(DIST, `${prefix}comics/index.html`), 'utf8');
  const diagramsIndex = readFileSync(join(DIST, `${prefix}diagrams/index.html`), 'utf8');

  for (const comic of comics) {
    const clip = manifest[`comics/${comic.id}/${locale}`];
    if (!playerMarkup(comicsIndex, 'comics', comic.id, locale, clip.path)) {
      fail(`${prefix}comics/ missing NarrationPlayer for ${comic.id}`);
    }
    const comicPage = readFileSync(join(DIST, `${prefix}comics/${comic.id}/index.html`), 'utf8');
    if (!playerMarkup(comicPage, 'comics', comic.id, locale, clip.path)) {
      fail(`${prefix}comics/${comic.id}/ missing NarrationPlayer`);
    }
    if (!comicPage.includes('preload="none"')) fail(`${prefix}comics/${comic.id}/ narration audio is not preload=none`);
  }

  for (const diagram of diagrams) {
    const clip = manifest[`diagrams/${diagram.id}/${locale}`];
    if (!playerMarkup(diagramsIndex, 'diagrams', diagram.id, locale, clip.path)) {
      fail(`${prefix}diagrams/ missing NarrationPlayer for ${diagram.id}`);
    }
  }

  for (const topic of topics) {
    const clip = manifest[`topics/${topic.id}/${locale}`];
    const topicPage = readFileSync(join(DIST, `${prefix}${topic.grade}/${topic.periodId}/${topic.id}/index.html`), 'utf8');
    if (!playerMarkup(topicPage, 'topics', topic.id, locale, clip.path)) {
      fail(`${prefix}${topic.grade}/${topic.periodId}/${topic.id}/ missing topic NarrationPlayer`);
    }
    const topicComics = comics.filter((comic) => comic.topicId === topic.id);
    for (const comic of topicComics) {
      const comicClip = manifest[`comics/${comic.id}/${locale}`];
      if (!playerMarkup(topicPage, 'comics', comic.id, locale, comicClip.path)) {
        fail(`${prefix}${topic.grade}/${topic.periodId}/${topic.id}/ missing comic NarrationPlayer ${comic.id}`);
      }
    }
    const topicDiagrams = diagrams.filter((diagram) => diagram.topicId === topic.id);
    for (const diagram of topicDiagrams) {
      const diagramClip = manifest[`diagrams/${diagram.id}/${locale}`];
      if (!playerMarkup(topicPage, 'diagrams', diagram.id, locale, diagramClip.path)) {
        fail(`${prefix}${topic.grade}/${topic.periodId}/${topic.id}/ missing diagram NarrationPlayer ${diagram.id}`);
      }
    }
  }
}

const distBytes = dirSizeBytes(DIST);
const distMb = distBytes / (1024 * 1024);
if (distBytes >= 1024 * 1024 * 1024) fail(`dist/ is ${distMb.toFixed(1)} MB, at or over GitHub Pages 1 GB limit`);

if (errors.length) {
  console.error(`check:tts failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`check:tts: 501 narration clips present in public/ and dist/; comics, diagrams and topic summaries render NarrationPlayer with preload="none".`);
console.log(`check:tts: dist/ size ${distMb.toFixed(1)} MB (${distBytes} bytes).`);
