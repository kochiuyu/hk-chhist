import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { hasHorizontalEllipsis, verticalizeComicSpeech, VERTICAL_ELLIPSIS } from '../src/lib/comic-speech.mjs';

const BASE = '/hk-chhist';
const DIST = 'dist';
const errors = [];

function fail(message) {
  errors.push(message);
}

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, acc);
    else acc.push(path);
  }
  return acc;
}

if (!existsSync(DIST)) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

const curriculum = JSON.parse(readFileSync('src/data/curriculum.json', 'utf8'));
const figures = [
  ...JSON.parse(readFileSync('src/data/s1/figures.json', 'utf8')),
  ...JSON.parse(readFileSync('src/data/s2/figures.json', 'utf8')),
  ...JSON.parse(readFileSync('src/data/s3/figures.json', 'utf8')),
];
const quizzes = {
  sets: [
    ...JSON.parse(readFileSync('src/data/s1/quizzes.json', 'utf8')).sets,
    ...JSON.parse(readFileSync('src/data/s2/quizzes.json', 'utf8')).sets,
    ...JSON.parse(readFileSync('src/data/s3/quizzes.json', 'utf8')).sets,
  ],
};
const comics = [
  ...JSON.parse(readFileSync('src/data/s1/comics.json', 'utf8')),
  ...JSON.parse(readFileSync('src/data/s2/comics.json', 'utf8')),
  ...JSON.parse(readFileSync('src/data/s3/comics.json', 'utf8')),
];

const localePrefixes = ['', 'zh-cn/', 'en/'];
const courses = ['s4', 's5', 's6'].flatMap((grade) =>
  JSON.parse(readFileSync('src/data/dse/' + grade + '.json', 'utf8')));
const expected = [];
for (const prefix of localePrefixes) {
  for (const { grade, code } of courses) expected.push(prefix + 'studies/' + grade + '/' + code + '/');
  expected.push(`${prefix}`);
  expected.push(`${prefix}s1/`);
  expected.push(`${prefix}s2/`);
  expected.push(`${prefix}s3/`);
  expected.push(`${prefix}timeline/`);
  expected.push(`${prefix}figures/`);
  expected.push(`${prefix}glossary/`);
  expected.push(`${prefix}revision/`);
  expected.push(`${prefix}revision/missed/`);
  for (const path of ['', 'paper/', 'exams/', 's4/', 's5/', 's6/']) expected.push(prefix + 'studies/' + path);
  for (const period of curriculum.periods) {
    expected.push(`${prefix}${period.grade}/${period.id}/`);
    for (const topic of period.topics) {
      expected.push(`${prefix}${period.grade}/${period.id}/${topic.id}/`);
      expected.push(`${prefix}studies/question/${topic.id}/`);
    }
  }
  for (const figure of figures) {
    const route = `${prefix}figures/${figure.id}/`;
    expected.push(route);
    const file = join(DIST, route, 'index.html');
    if (existsSync(file) && !readFileSync(file, 'utf8').includes(`href="${BASE}/${prefix}timeline/#event-`)) {
      fail(`profile has no timeline links at ${route}`);
    }
    if (figure.portrait && existsSync(file) && !readFileSync(file, 'utf8').includes(`src="${BASE}/${figure.portrait.file}"`)) {
      fail(`profile missing portrait at ${route}`);
    }
  }
  for (const set of quizzes.sets) expected.push(`${prefix}revision/${set.id}/`);
}

for (const route of expected) {
  const file = join(DIST, route, 'index.html');
  if (!existsSync(file)) fail(`missing route ${BASE}/${route}`);
}

const localeMeta = [
  ['', 'zh-HK'],
  ['zh-cn/', 'zh-CN'],
  ['en/', 'en'],
];
for (const figure of figures) {
  if (!figure.portrait) continue;
  const image = join(DIST, figure.portrait.file);
  if (!existsSync(image) || !statSync(image).isFile()) fail(`missing built figure portrait ${figure.portrait.file}`);
}

for (const comic of comics) {
  for (const panel of comic.panels) {
    const image = join(DIST, panel.image);
    if (!existsSync(image) || !statSync(image).isFile()) fail(`missing built comic image ${panel.image}`);
  }
  for (const [prefix, locale] of localeMeta) {
    const route = `${prefix}${comic.grade}/${comic.periodId}/${comic.topicId}/`;
    const file = join(DIST, route, 'index.html');
    if (!existsSync(file)) {
      fail(`missing comic lesson route ${BASE}/${route}`);
      continue;
    }
    const html = readFileSync(file, 'utf8');
    const text = html.replaceAll('&#39;', "'").replaceAll('&apos;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&');
    if (!html.includes(`id="comic-${comic.id}"`) || !text.includes(comic.title[locale])) {
      fail(`${file} does not render comic ${comic.id}`);
    }
    for (const panel of comic.panels) {
      const src = `${BASE}/${panel.image}`;
      if (!html.includes(`src="${src}"`)) fail(`${file} missing comic image ${src}`);
      if (!text.includes(panel.caption.title[locale]) || !text.includes(panel.narration[locale])) {
        fail(`${file} missing ${locale} comic text for ${panel.id}`);
      }
      for (const plate of panel.nameplates ?? []) {
        if (!plate.figureId) continue;
        const href = `${BASE}/${prefix}figures/#person-${plate.figureId}`;
        if (!html.includes(`href="${href}"`)) fail(`${file} missing nameplate link ${href}`);
      }
      if (locale !== 'en') {
        for (const bubble of panel.bubbles ?? []) {
          const source = bubble.text[locale];
          const display = verticalizeComicSpeech(source);
          if (!text.includes(source)) fail(`${file} missing original ${locale} speech for ${panel.id}`);
          if (hasHorizontalEllipsis(source) && !text.includes(display)) {
            fail(`${file} vertical ${locale} speech for ${panel.id} is missing mapped omission dots`);
          }
          if (hasHorizontalEllipsis(source) && !text.includes(VERTICAL_ELLIPSIS)) {
            fail(`${file} vertical ${locale} speech for ${panel.id} still lacks U+FE19`);
          }
        }
      } else {
        for (const bubble of panel.bubbles ?? []) {
          if (bubble.text.en.includes(VERTICAL_ELLIPSIS) || bubble.text.en.includes('\uFE31')) {
            fail(`${file} English speech for ${panel.id} should keep horizontal punctuation`);
          }
          if (!text.includes(bubble.text.en)) fail(`${file} missing English speech for ${panel.id}`);
        }
      }
    }
  }
}

const distFiles = walk(DIST);
const comicCss = distFiles.filter((path) => path.endsWith('.css') || path.endsWith('.html'))
  .map((path) => readFileSync(path, 'utf8'))
  .join('\n');
if (!/bubble-zh[^{]*\{[^}]*text-orientation:\s*mixed/.test(comicCss) && !/\.bubble-zh\{[^}]*text-orientation:mixed/.test(comicCss)) {
  fail('built comic CSS must set mixed text orientation on vertical Chinese bubbles');
}
if (/bubble-zh[^{]*\{[^}]*text-orientation:\s*upright/.test(comicCss) || /\.bubble-zh\{[^}]*text-orientation:upright/.test(comicCss)) {
  fail('built comic CSS still uses upright orientation on vertical Chinese bubbles');
}

for (const [prefix] of localeMeta) {
  const directory = join(DIST, `${prefix}figures/index.html`);
  if (!existsSync(directory)) continue;
  const html = readFileSync(directory, 'utf8');
  for (const figure of figures) {
    if (!figure.portrait) continue;
    if (!html.includes(`id="person-${figure.id}"`)) fail(`${directory} missing figure card ${figure.id}`);
    if (!html.includes(`src="${BASE}/${figure.portrait.file}"`)) fail(`${directory} missing portrait ${figure.portrait.file}`);
  }
}

const htmlFiles = walk(DIST).filter((path) => path.endsWith('.html'));
const hrefs = [];
const anchors = new Map();
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const ids = new Set();
  for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) {
    if (ids.has(id)) fail(`${file} duplicate id: ${id}`);
    ids.add(id);
  }
  // Check accessible names and keyboard controls in the generated HTML too.
  for (const [, attribute, refs] of html.matchAll(/\s(aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g)) {
    for (const id of refs.trim().split(/\s+/)) {
      if (!ids.has(id)) fail(`${file} ${attribute} points to missing id: ${id}`);
    }
  }
  if ((html.match(/<h1\b/g) ?? []).length !== 1) fail(`${file} must have one main heading`);
  const directory = file.split(/[\\/]/)[1];
  const language = directory === 'en' ? 'en' : directory === 'zh-cn' ? 'zh-CN' : 'zh-HK';
  if (!html.includes(`<html lang="${language}"`)) fail(`${file} expected document language ${language}`);
  anchors.set(file, ids);
  for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    hrefs.push({ file, href: match[1] });
  }
}

const origin = 'https://example.org';
let fragments = 0;
for (const { file, href } of hrefs) {
  const page = `${origin}${BASE}/${file.slice(DIST.length + 1).replaceAll('\\', '/')}`;
  const url = new URL(href, page);
  if (url.origin !== origin) continue;
  if (!url.pathname.startsWith(BASE + '/')) {
    fail(`${file} has root link outside base: ${href}`);
    continue;
  }
  const relative = decodeURIComponent(url.pathname.slice(BASE.length + 1));
  const target = join(DIST, relative, relative.endsWith('/') || !relative ? 'index.html' : '');
  if (!existsSync(target) || !statSync(target).isFile()) {
    fail(`${file} broken internal link: ${href}`);
  } else if (url.hash && anchors.has(target)) {
    fragments++;
    if (!anchors.get(target).has(decodeURIComponent(url.hash.slice(1)))) fail(`${file} missing anchor: ${href}`);
  }
}

if (errors.length) {
  console.error(`check:dist failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`check:dist: ${expected.length} locale routes present; ${htmlFiles.length} HTML files scanned; ${fragments} fragment links checked.`);
