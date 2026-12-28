import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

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
  }
  for (const set of quizzes.sets) expected.push(`${prefix}revision/${set.id}/`);
}

for (const route of expected) {
  const file = join(DIST, route, 'index.html');
  if (!existsSync(file)) fail(`missing route ${BASE}/${route}`);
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
