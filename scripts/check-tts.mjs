import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const HOST = 'https://kochiuyu.github.io/hk-chhist-audio-2';
const LOCALES = ['zh-HK', 'zh-CN', 'en'];
const LOCALE_PREFIX = { 'zh-HK': '', 'zh-CN': 'zh-cn/', en: 'en/' };
const SAMPLE_URLS = [
  `${HOST}/audio/narration/comics/an-lushan-rebellion/zh-hk.mp3`,
  `${HOST}/audio/narration/diagrams/anti-japanese-protracted-war/zh-cn.mp3`,
  `${HOST}/audio/narration/topics/an-lushan-tang-decline/en.mp3`,
  `${HOST}/pronunciation/abdication-yue.mp3`,
  `${HOST}/pronunciation/figures/an-lushan-cmn.mp3`,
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

function playerMarkup(html, section, itemId, locale, clipPath) {
  const marker = `data-narration-section="${section}" data-narration-id="${itemId}" data-narration-locale="${locale}"`;
  if (!html.includes(marker)) return false;
  const src = `${HOST}/${clipPath}`;
  const idx = html.indexOf(marker);
  const slice = html.slice(idx, idx + 3200);
  return slice.includes('preload="none"') && slice.includes(`data-src="${src}"`);
}

function expectedNarrationUrl(clipPath) {
  return `${HOST}/${clipPath}`;
}

function expectedPronunciationUrl(path, code) {
  return `${HOST}/pronunciation/${path}-${code}.mp3`;
}

function isMigratedMp3(file) {
  const normalized = file.replaceAll('\\', '/');
  return normalized.endsWith('.mp3') && (
    /(?:^|\/)audio\/narration(?:\/|$)/.test(normalized)
    || /(?:^|\/)pronunciation(?:\/|$)/.test(normalized)
  );
}

async function mapPool(items, limit, worker) {
  const pending = new Set();
  for (const item of items) {
    const task = Promise.resolve().then(() => worker(item)).finally(() => pending.delete(task));
    pending.add(task);
    if (pending.size >= limit) await Promise.race(pending);
  }
  await Promise.all(pending);
}

async function headAudio(url) {
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      const type = response.headers.get('content-type') || '';
      const length = Number(response.headers.get('content-length') || '0');
      if (response.ok || attempt === 4) {
        return { ok: response.ok, status: response.status, type, length };
      }
    } catch (error) {
      lastError = error;
      if (attempt === 4) throw error;
    }
    await new Promise((resolve) => setTimeout(resolve, 250 * attempt));
  }
  throw lastError;
}

function playerSlice(html, section, itemId, locale) {
  const marker = `data-narration-section="${section}" data-narration-id="${itemId}" data-narration-locale="${locale}"`;
  const idx = html.indexOf(marker);
  if (idx < 0) return '';
  const end = html.indexOf('data-narration-error', idx);
  return html.slice(idx, end > idx ? end : idx + 3200);
}

function decodeAttr(value) {
  return value
    .replaceAll('&quot;', '"')
    .replaceAll('&#34;', '"')
    .replaceAll('&amp;', '&')
    .replaceAll('&#39;', "'");
}

function cuesFromSlice(slice) {
  const match = slice.match(/data-tts-cues="([^"]*)"/);
  if (!match) return null;
  try {
    return JSON.parse(decodeAttr(match[1]));
  } catch {
    return null;
  }
}

if (!existsSync(DIST)) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

const manifest = readJson('src/data/tts-manifest.json');
const cueMap = readJson('src/data/tts-cues.json');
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

const cueKeys = Object.keys(cueMap);
if (cueKeys.length !== 420) fail(`tts-cues.json has ${cueKeys.length} entries, expected 420`);

function checkMonotonic(key, list) {
  for (let i = 0; i < list.length; i += 1) {
    const cue = list[i];
    if (!(cue.start < cue.end)) fail(`${key} cue ${i} is not strictly monotonic (${cue.start} < ${cue.end})`);
    if (i > 0 && !(list[i - 1].end <= cue.start)) {
      fail(`${key} cue ${i} starts at ${cue.start} before previous end ${list[i - 1].end}`);
    }
  }
}

for (const comic of comics) {
  for (const locale of LOCALES) {
    const key = `comics/${comic.id}/${locale}`;
    const list = cueMap[key];
    if (!Array.isArray(list)) {
      fail(`missing comic cues ${key}`);
      continue;
    }
    if (list.length !== comic.panels.length) {
      fail(`${key} has ${list.length} cues, comic has ${comic.panels.length} panels`);
    }
    list.forEach((cue, index) => {
      if (cue.index !== index) fail(`${key} cue ${index} has index ${cue.index}`);
      if (cue.kind) fail(`${key} comic cue ${index} should not set kind`);
    });
    checkMonotonic(key, list);
    const duration = manifest[key]?.durationSec;
    if (typeof duration === 'number' && list.length) {
      const delta = Math.abs(list[list.length - 1].end - duration);
      if (delta > 0.25) fail(`${key} final cue end ${list[list.length - 1].end} differs from duration ${duration} by ${delta.toFixed(3)}s`);
    }
  }
}

for (const diagram of diagrams) {
  const stepCount = diagram.modes.reduce((sum, mode) => sum + mode.steps.length, 0);
  for (const locale of LOCALES) {
    const key = `diagrams/${diagram.id}/${locale}`;
    const list = cueMap[key];
    if (!Array.isArray(list)) {
      fail(`missing diagram cues ${key}`);
      continue;
    }
    if (!list.length || list[0].index !== -1 || list[0].kind !== 'intro') {
      fail(`${key} must start with an intro cue (index -1)`);
    }
    const steps = list.slice(1);
    if (steps.length !== stepCount) {
      fail(`${key} has ${steps.length} step cues, diagram has ${stepCount} walkthrough steps`);
    }
    steps.forEach((cue, index) => {
      if (cue.kind !== 'step') fail(`${key} cue ${index + 1} kind is ${cue.kind}, expected step`);
      if (cue.index !== index) fail(`${key} step cue ${index} has index ${cue.index}`);
    });
    checkMonotonic(key, list);
    const duration = manifest[key]?.durationSec;
    if (typeof duration === 'number' && list.length) {
      const delta = Math.abs(list[list.length - 1].end - duration);
      if (delta > 0.25) fail(`${key} final cue end ${list[list.length - 1].end} differs from duration ${duration} by ${delta.toFixed(3)}s`);
    }
  }
}

for (const topic of topics) {
  for (const locale of LOCALES) {
    const key = `topics/${topic.id}/${locale}`;
    if (cueMap[key]) fail(`topic summary ${key} should not have walkthrough cues`);
  }
}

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
}

const audio2Index = readJson('src/data/audio-2-index.json');
if (audio2Index.host !== HOST) fail(`audio-2-index.json host ${audio2Index.host} != ${HOST}`);

await mapPool(expected, 8, async ({ section, itemId, locale }) => {
  const key = `${section}/${itemId}/${locale}`;
  const clip = manifest[key];
  if (!clip) return;
  const url = expectedNarrationUrl(clip.path);
  try {
    const head = await headAudio(url);
    if (!head.ok) fail(`narration clip ${url} HTTP ${head.status}`);
    else if (!head.type.includes('audio/')) fail(`narration clip ${url} content-type ${head.type}`);
    else if (head.length !== clip.bytes) fail(`narration clip ${url} is ${head.length} bytes, manifest says ${clip.bytes}`);
  } catch (error) {
    fail(`could not HEAD narration clip ${url}: ${error instanceof Error ? error.message : error}`);
  }
});

const glossary = ['s1', 's2', 's3'].flatMap((grade) => readJson(`src/data/${grade}/glossary.json`));
const figures = ['s1', 's2', 's3'].flatMap((grade) => readJson(`src/data/${grade}/figures.json`));
const seniorProfiles = readJson('src/data/dse/profiles.json');
const pronunciationPaths = new Set();
for (const term of glossary) pronunciationPaths.add(term.id);
for (const figure of figures) pronunciationPaths.add(`figures/${figure.audioId ?? figure.id}`);
for (const person of seniorProfiles) pronunciationPaths.add(`figures/${person.id}`);
if (glossary.length !== 462) fail(`expected 462 glossary terms, found ${glossary.length}`);
if (pronunciationPaths.size * 2 !== 1382) {
  fail(`expected 1382 pronunciation clips from site data, found ${pronunciationPaths.size * 2}`);
}

await mapPool([...pronunciationPaths], 8, async (path) => {
  for (const code of ['yue', 'cmn']) {
    const url = expectedPronunciationUrl(path, code);
    try {
      const head = await headAudio(url);
      if (!head.ok) fail(`pronunciation clip ${url} HTTP ${head.status}`);
      else if (!head.type.includes('audio/')) fail(`pronunciation clip ${url} content-type ${head.type}`);
      else if (head.length < 1000) fail(`pronunciation clip ${url} is ${head.length} bytes`);
    } catch (error) {
      fail(`could not HEAD pronunciation clip ${url}: ${error instanceof Error ? error.message : error}`);
    }
  }
});

for (const url of SAMPLE_URLS) {
  try {
    const head = await headAudio(url);
    if (!head.ok) fail(`sample clip ${url} HTTP ${head.status}`);
    else if (!head.type.includes('audio/')) fail(`sample clip ${url} content-type ${head.type}`);
  } catch (error) {
    fail(`could not HEAD sample clip ${url}: ${error instanceof Error ? error.message : error}`);
  }
}

for (const root of ['public', DIST]) {
  const mp3s = walk(root).filter(isMigratedMp3);
  if (mp3s.length) fail(`${root}/ contains ${mp3s.length} narration or pronunciation MP3(s); keep those clips on the external audio-2 host`);
}
if (existsSync('public/audio/narration')) fail('public/audio/narration should not exist');
if (existsSync('public/pronunciation')) fail('public/pronunciation should not exist');
if (existsSync(join(DIST, 'audio/narration'))) fail('dist/audio/narration should not exist');
if (existsSync(join(DIST, 'pronunciation'))) fail('dist/pronunciation should not exist');

try {
  const tracked = execFileSync('git', ['ls-files', '-z', '--', '*.mp3'], { encoding: 'utf8' })
    .split('\0')
    .filter(Boolean)
    .filter(isMigratedMp3);
  if (tracked.length) fail(`repository tracks ${tracked.length} narration or pronunciation MP3(s): ${tracked.slice(0, 5).join(', ')}`);
} catch (error) {
  fail(`could not list tracked MP3s: ${error instanceof Error ? error.message : error}`);
}

if (!overrides?.yueHK?.some((item) => item.term === '契丹' && item.targetJyutping === 'kit3 daan1')) {
  fail('pronunciation overrides missing 契丹 kit3 daan1');
}
if (!overrides?.yueHK?.some((item) => item.term === '會稽' && item.targetJyutping === 'kui2 kai1')) {
  fail('pronunciation overrides missing 會稽 kui2 kai1');
}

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
  if (comicsIndex.includes('/hk-chhist/audio/narration/')) {
    fail(`${prefix}comics/ links narration from this site instead of the external host`);
  }
  if (diagramsIndex.includes('/hk-chhist/audio/narration/')) {
    fail(`${prefix}diagrams/ links narration from this site instead of the external host`);
  }

  const glossaryPage = readFileSync(join(DIST, `${prefix}glossary/index.html`), 'utf8');
  if (glossaryPage.includes('/hk-chhist/pronunciation/')) {
    fail(`${prefix}glossary/ links pronunciation from this site instead of the external host`);
  }
  for (const term of glossary) {
    for (const code of ['yue', 'cmn']) {
      const url = expectedPronunciationUrl(term.id, code);
      if (!glossaryPage.includes(`href="${url}"`)) fail(`${prefix}glossary/ missing pronunciation URL ${url}`);
    }
  }

  const figuresPage = readFileSync(join(DIST, `${prefix}figures/index.html`), 'utf8');
  if (figuresPage.includes('/hk-chhist/pronunciation/')) {
    fail(`${prefix}figures/ links pronunciation from this site instead of the external host`);
  }
  for (const figure of figures) {
    const path = `figures/${figure.audioId ?? figure.id}`;
    for (const code of ['yue', 'cmn']) {
      const url = expectedPronunciationUrl(path, code);
      if (!figuresPage.includes(`href="${url}"`)) fail(`${prefix}figures/ missing pronunciation URL ${url}`);
    }
  }

  for (const comic of comics) {
    const clip = manifest[`comics/${comic.id}/${locale}`];
    if (!playerMarkup(comicsIndex, 'comics', comic.id, locale, clip.path)) {
      fail(`${prefix}comics/ missing NarrationPlayer for ${comic.id}`);
    }
    const comicsIndexSlice = playerSlice(comicsIndex, 'comics', comic.id, locale);
    if (comicsIndexSlice.includes('data-tts-cues=') || comicsIndexSlice.includes('data-narration-auto')) {
      fail(`${prefix}comics/ directory NarrationPlayer should stay compact without walkthrough cues`);
    }
    const comicPage = readFileSync(join(DIST, `${prefix}comics/${comic.id}/index.html`), 'utf8');
    if (!playerMarkup(comicPage, 'comics', comic.id, locale, clip.path)) {
      fail(`${prefix}comics/${comic.id}/ missing NarrationPlayer`);
    }
    if (!comicPage.includes('preload="none"')) fail(`${prefix}comics/${comic.id}/ narration audio is not preload=none`);
    const comicSlice = playerSlice(comicPage, 'comics', comic.id, locale);
    const comicCues = cuesFromSlice(comicSlice);
    if (!comicCues) fail(`${prefix}comics/${comic.id}/ missing data-tts-cues`);
    else if (JSON.stringify(comicCues) !== JSON.stringify(cueMap[`comics/${comic.id}/${locale}`])) {
      fail(`${prefix}comics/${comic.id}/ data-tts-cues does not match tts-cues.json`);
    }
    if (!comicSlice.includes('data-narration-auto')) fail(`${prefix}comics/${comic.id}/ missing Auto-advance toggle`);
    if (!comicSlice.includes('aria-pressed="true"')) fail(`${prefix}comics/${comic.id}/ Auto-advance toggle is not pressed by default`);
  }

  for (const diagram of diagrams) {
    const clip = manifest[`diagrams/${diagram.id}/${locale}`];
    if (!playerMarkup(diagramsIndex, 'diagrams', diagram.id, locale, clip.path)) {
      fail(`${prefix}diagrams/ missing NarrationPlayer for ${diagram.id}`);
    }
    const diagramSlice = playerSlice(diagramsIndex, 'diagrams', diagram.id, locale);
    const diagramCues = cuesFromSlice(diagramSlice);
    if (!diagramCues) fail(`${prefix}diagrams/ missing data-tts-cues for ${diagram.id}`);
    else if (JSON.stringify(diagramCues) !== JSON.stringify(cueMap[`diagrams/${diagram.id}/${locale}`])) {
      fail(`${prefix}diagrams/ data-tts-cues for ${diagram.id} does not match tts-cues.json`);
    }
    if (!diagramSlice.includes('data-narration-auto')) fail(`${prefix}diagrams/ missing Auto-advance toggle for ${diagram.id}`);
  }

  for (const topic of topics) {
    const clip = manifest[`topics/${topic.id}/${locale}`];
    const topicPage = readFileSync(join(DIST, `${prefix}${topic.grade}/${topic.periodId}/${topic.id}/index.html`), 'utf8');
    if (topicPage.includes('/hk-chhist/audio/narration/')) {
      fail(`${prefix}${topic.grade}/${topic.periodId}/${topic.id}/ links narration from this site instead of the external host`);
    }
    if (!playerMarkup(topicPage, 'topics', topic.id, locale, clip.path)) {
      fail(`${prefix}${topic.grade}/${topic.periodId}/${topic.id}/ missing topic NarrationPlayer`);
    }
    const topicSlice = playerSlice(topicPage, 'topics', topic.id, locale);
    if (topicSlice.includes('data-tts-cues=')) {
      fail(`${prefix}${topic.grade}/${topic.periodId}/${topic.id}/ topic NarrationPlayer should not embed walkthrough cues`);
    }
    if (topicSlice.includes('data-narration-auto')) {
      fail(`${prefix}${topic.grade}/${topic.periodId}/${topic.id}/ topic NarrationPlayer should not show Auto-advance`);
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

console.log(`check:tts: 501 narration clips and 1382 pronunciation clips map to the published audio-2 MP3 URLs.`);
console.log(`check:tts: 420 comic/diagram cue lists match panel and step counts; comics, diagrams and topic summaries render NarrationPlayer with preload="none"; no migrated MP3s under public/ or dist/.`);
console.log(`check:tts: dist/ size ${distMb.toFixed(1)} MB (${distBytes} bytes).`);
