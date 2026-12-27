import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';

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
const expected = [];
for (const prefix of localePrefixes) {
  expected.push(`${prefix}`);
  expected.push(`${prefix}s1/`);
  expected.push(`${prefix}s2/`);
  expected.push(`${prefix}s3/`);
  expected.push(`${prefix}timeline/`);
  expected.push(`${prefix}figures/`);
  expected.push(`${prefix}glossary/`);
  expected.push(`${prefix}revision/`);
  for (const period of curriculum.periods) {
    expected.push(`${prefix}${period.grade}/${period.id}/`);
    for (const topic of period.topics) expected.push(`${prefix}${period.grade}/${period.id}/${topic.id}/`);
  }
  for (const figure of figures) expected.push(`${prefix}figures/${figure.id}/`);
  for (const set of quizzes.sets) expected.push(`${prefix}revision/${set.id}/`);
}

for (const route of expected) {
  const file = join(DIST, route, 'index.html');
  if (!existsSync(file)) fail(`missing route ${BASE}/${route}`);
}

const htmlFiles = walk(DIST).filter((path) => path.endsWith('.html'));
const hrefs = [];
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    hrefs.push({ file, href: match[1] });
  }
}

function routeToFile(urlPath) {
  let path = urlPath.split('#')[0].split('?')[0];
  if (path.startsWith(BASE)) path = path.slice(BASE.length);
  if (!path.startsWith('/')) return null;
  const relative = path.replace(/^\/+/, '');
  if (!relative) return join(DIST, 'index.html');
  if (relative.endsWith('/')) return join(DIST, relative, 'index.html');
  const asFile = join(DIST, relative);
  if (existsSync(asFile) && statSync(asFile).isFile()) return asFile;
  return join(DIST, relative, 'index.html');
}

for (const { file, href } of hrefs) {
  if (!href || href.startsWith('mailto:') || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) continue;
  if (href.startsWith('//')) continue;
  const fromDir = dirname(file);
  let resolved;
  if (href.startsWith('/')) resolved = href;
  else resolved = `/${normalize(join(fromDir.replace(/^dist/, ''), href)).replace(/\\/g, '/')}`;
  if (!resolved.startsWith(BASE) && href.startsWith('/')) {
    fail(`${file} has root link outside base: ${href}`);
    continue;
  }
  const target = routeToFile(href.startsWith('/') ? href : `${BASE}/${normalize(join(fromDir.replace(/^dist\/?/, ''), href)).replace(/\\/g, '/')}`);
  if (!target || !existsSync(target)) fail(`${file} broken internal link: ${href}`);
}

if (errors.length) {
  console.error(`check:dist failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`check:dist: ${expected.length} locale routes present; ${htmlFiles.length} HTML files scanned.`);
