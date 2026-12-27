import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const LOCALES = ['zh-HK', 'zh-CN', 'en'];
const errors = [];

function fail(message) {
  errors.push(message);
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function isLocalized(value) {
  return value && typeof value === 'object' && LOCALES.every((locale) => typeof value[locale] === 'string' && value[locale].trim() !== '');
}

function walkLocalized(value, path) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkLocalized(item, `${path}[${index}]`));
    return;
  }
  if (!value || typeof value !== 'object') return;
  const keys = Object.keys(value);
  if (keys.includes('zh-HK') || keys.includes('zh-CN') || keys.includes('en')) {
    if (!isLocalized(value)) fail(`Missing locale string at ${path}`);
    return;
  }
  for (const key of keys) walkLocalized(value[key], `${path}.${key}`);
}

function walkFiles(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walkFiles(path, acc);
    else acc.push(path);
  }
  return acc;
}

const curriculum = readJson('src/data/curriculum.json');
const ui = readJson('src/data/ui.json');
const periods = readJson('src/data/s1/periods.json');
const topics = readJson('src/data/s1/topics.json');
const figures = readJson('src/data/s1/figures.json');
const glossary = readJson('src/data/s1/glossary.json');
const timeline = readJson('src/data/s1/timeline.json');
const quizzes = readJson('src/data/s1/quizzes.json');

walkLocalized(curriculum, 'curriculum');
walkLocalized(ui, 'ui');
walkLocalized(periods, 's1.periods');
walkLocalized(topics, 's1.topics');
walkLocalized(figures, 's1.figures');
walkLocalized(glossary, 's1.glossary');
walkLocalized(timeline, 's1.timeline');
walkLocalized(quizzes, 's1.quizzes');

if (curriculum.sources.frameworkBilingual !== 'https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/references-and-resources/chinese-history/chinese_history_framework_bilingual_r.pdf') {
  fail('curriculum framework URL mismatch');
}
if (curriculum.sources.curriculumGuide !== 'https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/CHist_Curr_Guide_S1-3_Chi_final.pdf') {
  fail('curriculum guide URL mismatch');
}
if (curriculum.totals.lessonsPerYear !== 50 || curriculum.totals.lessonsTotal !== 150) fail('lesson totals must be 50/year and 150 total');
if (curriculum.periods.length !== 9) fail(`expected 9 periods, got ${curriculum.periods.length}`);

const expectedStrands = {
  s1: { political: 38, cultural: 11, hongkong: 1 },
  s2: { political: 38, cultural: 7, hongkong: 5 },
  s3: { political: 38, cultural: 3, hongkong: 9 },
};
for (const grade of curriculum.grades) {
  if (grade.lessons !== 50) fail(`${grade.id} lessons must be 50`);
  for (const strand of ['political', 'cultural', 'hongkong']) {
    if (grade.strandLessons[strand] !== expectedStrands[grade.id][strand]) {
      fail(`${grade.id} ${strand} lessons mismatch`);
    }
  }
}

const s1 = curriculum.periods.filter((period) => period.grade === 's1');
if (s1.length !== 4) fail(`S1 must have 4 periods, got ${s1.length}`);
const s1TopicCount = s1.reduce((sum, period) => sum + period.topics.length, 0);
if (s1TopicCount !== 13) fail(`S1 must have 13 topics, got ${s1TopicCount}`);

const expectedS1 = {
  'prehistoric-xia-shang-zhou': { lessons: 10, topics: 3 },
  'qin-han': { lessons: 14, topics: 2 },
  'three-kingdoms-jin-nb': { lessons: 10, topics: 3 },
  'sui-tang': { lessons: 16, topics: 5 },
};
for (const period of s1) {
  const spec = expectedS1[period.id];
  if (!spec) fail(`unexpected S1 period ${period.id}`);
  else {
    if (period.lessons !== spec.lessons) fail(`${period.id} lesson cap ${period.lessons} != ${spec.lessons}`);
    if (period.topics.length !== spec.topics) fail(`${period.id} topic count mismatch`);
  }
  if (period.status !== 'available') fail(`${period.id} should be available`);
}

const culture = s1.find((period) => period.id === 'three-kingdoms-jin-nb')?.topics.find((topic) => topic.id === 'wei-jin-culture');
if (!culture || culture.kind !== 'elective' || culture.electiveChoose !== 2 || culture.electives?.length !== 2) {
  fail('Wei-Jin culture must be 二選一 with two electives');
}
const openTang = s1.find((period) => period.id === 'sui-tang')?.topics.find((topic) => topic.id === 'tang-open-society');
if (!openTang || openTang.kind !== 'elective' || openTang.electiveChoose !== 3 || openTang.electives?.length !== 3) {
  fail('Tang open society must be 三選一 with three electives');
}

const extendedIds = [
  ['spring-autumn-warring-states', '人物個案研習'],
  ['han-politics-exchange', '道教的形成'],
  ['wei-jin-division', '南方水軍與北方騎兵'],
  ['tang-founding-prosperity', '武后施政'],
];
for (const [topicId, needle] of extendedIds) {
  const topic = s1.flatMap((period) => period.topics).find((item) => item.id === topicId);
  if (!topic?.extended?.some((item) => item['zh-HK'].includes(needle))) {
    fail(`extended label missing for ${topicId}: ${needle}`);
  }
}

const qin = s1.find((period) => period.id === 'qin-han')?.topics.find((topic) => topic.id === 'qin-unification');
if (!qin?.hongKong?.['zh-HK']?.includes('香港正式成為中國版圖的一部分')) fail('Qin Hong Kong development label missing');
if (!openTang?.hongKong) fail('Tang open society Hong Kong callout missing');

for (const period of curriculum.periods.filter((item) => item.grade !== 's1')) {
  if (period.status !== 'upcoming') fail(`${period.id} should be upcoming`);
}

if (periods.length !== 4) fail('s1/periods.json must have 4 periods');
if (topics.length !== 13) fail('s1/topics.json must have 13 topics');

const curriculumTopicIds = new Set(s1.flatMap((period) => period.topics.map((topic) => topic.id)));
for (const topic of topics) {
  if (!curriculumTopicIds.has(topic.id)) fail(`topic content ${topic.id} not in curriculum`);
  const period = s1.find((item) => item.id === topic.periodId);
  if (!period?.topics.some((item) => item.id === topic.id)) fail(`topic ${topic.id} period mismatch`);
}
for (const id of curriculumTopicIds) {
  if (!topics.some((topic) => topic.id === id)) fail(`missing study notes for ${id}`);
}

const sectionIds = new Map(topics.map((topic) => [topic.id, new Set(topic.sections.map((section) => section.id))]));
const periodIds = new Set(s1.map((period) => period.id));

for (const figure of figures) {
  if (!periodIds.has(figure.periodId)) fail(`figure ${figure.id} unknown period`);
  for (const topicId of figure.topicIds) {
    if (!curriculumTopicIds.has(topicId)) fail(`figure ${figure.id} unknown topic ${topicId}`);
  }
}
for (const name of ['孔子', '勾踐', '蘇秦', '荊軻']) {
  if (!figures.some((figure) => figure.name['zh-HK'] === name && figure.extended)) {
    fail(`extended case-study figure missing: ${name}`);
  }
}

for (const term of glossary) {
  if (!periodIds.has(term.periodId)) fail(`glossary ${term.id} unknown period`);
}
for (const event of timeline) {
  if (!periodIds.has(event.periodId)) fail(`timeline ${event.id} unknown period`);
  if (!['political', 'cultural', 'hongkong'].includes(event.strand)) fail(`timeline ${event.id} bad strand`);
}

const questions = new Map(quizzes.questions.map((question) => [question.id, question]));
for (const question of quizzes.questions) {
  if (!curriculumTopicIds.has(question.topicId)) fail(`quiz ${question.id} unknown topicId`);
  if (!periodIds.has(question.periodId)) fail(`quiz ${question.id} unknown periodId`);
  if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.options.length) {
    fail(`quiz ${question.id} invalid answer index`);
  }
  if (!sectionIds.get(question.topicId)?.has(question.noteAnchor)) {
    fail(`quiz ${question.id} noteAnchor ${question.noteAnchor} missing`);
  }
}
for (const set of quizzes.sets) {
  for (const id of set.questionIds) {
    if (!questions.has(id)) fail(`quiz set ${set.id} unknown question ${id}`);
  }
}
for (const topicId of curriculumTopicIds) {
  if (!quizzes.sets.some((set) => set.id === `topic-${topicId}`)) fail(`missing topic quiz ${topicId}`);
}

const requiredUi = ['navS1', 'navS2', 'navS3', 'navTimeline', 'navFigures', 'navGlossary', 'navRevision', 'checkAnswer', 'reset', 'retryMissed', 'clearProgress'];
for (const key of requiredUi) {
  if (!isLocalized(ui[key])) fail(`UI key ${key} incomplete`);
}

const astroFiles = walkFiles('src').filter((path) => path.endsWith('.astro') || path.endsWith('.ts'));
for (const file of astroFiles) {
  const text = readFileSync(file, 'utf8');
  const matches = text.matchAll(/uiText\('([^']+)'/g);
  for (const match of matches) {
    if (!ui[match[1]]) fail(`${file} uses missing UI key ${match[1]}`);
  }
}

if (errors.length) {
  console.error(`check failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('check: curriculum, S1 data, locales, and quizzes look consistent.');
