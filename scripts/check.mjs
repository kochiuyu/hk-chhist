import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { linkTerms } from '../src/lib/term-links.mjs';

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
const localSources = readJson('src/data/s1/local-sources.json');
const atlas = readJson('src/data/s1/maps.json');
const quizzes = readJson('src/data/s1/quizzes.json');

walkLocalized(curriculum, 'curriculum');
walkLocalized(ui, 'ui');
walkLocalized(periods, 's1.periods');
walkLocalized(topics, 's1.topics');
walkLocalized(figures, 's1.figures');
walkLocalized(glossary, 's1.glossary');
walkLocalized(timeline, 's1.timeline');
walkLocalized(localSources, 's1.local-sources');
walkLocalized(atlas, 's1.maps');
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
// A lesson and its map link to each other. Both ends must exist in every locale.
const mapped = new Set();
const pointTypes = ['capital', 'site', 'battle', 'region', 'water'];
const pathTypes = ['ties', 'canal', 'trade', 'move', 'flight', 'wall', 'river', 'mountain'];
for (const period of periods) {
  const views = atlas[period.mapId];
  if (!views?.length) {
    fail(`missing atlas for ${period.id}`);
    continue;
  }
  for (const view of views) {
    const { topicId, section, base, points, paths } = view;
    if (mapped.has(topicId)) fail(`multiple maps for ${topicId}`);
    mapped.add(topicId);
    if (!topics.some((topic) => topic.id === topicId && topic.periodId === period.id)) fail(`map ${topicId} in wrong period`);
    if (!sectionIds.get(topicId)?.has(section)) fail(`map ${topicId} links to missing section ${section}`);
    if (!existsSync(`public/maps/${base}.svg`)) fail(`map ${topicId} missing base ${base}`);
    for (const key of ['label', 'title', 'era', 'reading', 'question', 'answer']) {
      if (!isLocalized(view[key])) fail(`map ${topicId} missing ${key}`);
    }
    if (!points.some((p) => ['capital', 'site', 'battle'].includes(p.type))) fail(`map ${topicId} needs a place to identify`);
    for (const { type, x, y, dx, dy, label } of points) {
      if (!isLocalized(label) || !pointTypes.includes(type)) fail(`map ${topicId} invalid point ${type}`);
      if (![x, y, dx, dy].every(Number.isFinite) || x < 0 || x > 400 || y < 0 || y > 310) fail(`map ${topicId} invalid coordinates`);
    }
    for (const { type, d } of paths) {
      if (!pathTypes.includes(type) || !d?.startsWith('M')) fail(`map ${topicId} invalid path ${type}`);
    }
  }
}
for (const id of curriculumTopicIds) {
  if (!mapped.has(id)) fail(`missing map for ${id}`);
}

const periodIds = new Set(s1.map((period) => period.id));

for (const figure of figures) {
  if (!sectionIds.get(figure.topicIds[0])?.has(figure.noteAnchor)) fail(`invalid figure note for ${figure.id}`);
  if (!isLocalized(figure.question) || !isLocalized(figure.answer)) fail(`missing figure question for ${figure.id}`);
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

const glossaryIds = new Set(glossary.map((term) => term.id));
if (glossaryIds.size !== glossary.length) fail('duplicate glossary ID');
for (const term of glossary) {
  if (!/^[a-z0-9-]+$/.test(term.id) || !term.topicIds.length) fail(`invalid glossary entry ${term.id}`);
  for (const key of ['term', 'short', 'definition', 'example']) {
    if (!isLocalized(term[key])) fail(`missing ${key} for ${term.id}`);
  }
  for (const id of term.topicIds) {
    const topic = topics.find((topic) => topic.id === id);
    const section = topic?.sections.find((section) => section.id === term.noteAnchor);
    if (topic?.periodId !== term.periodId || !section?.terms?.[term.id]) {
      fail(`glossary entry ${term.id} must link back to a section explaining it in ${id}`);
    }
  }
  if (!periodIds.has(term.periodId)) fail(`glossary ${term.id} unknown period`);
}
for (const topic of topics) {
  for (const section of topic.sections) {
    const refs = Object.entries(section.terms ?? {});
    if (!refs.length) fail(`missing glossary links in ${section.id}`);
    for (const [id, phrase] of refs) {
      if (!glossaryIds.has(id) || !isLocalized(phrase)) fail(`invalid term link ${id} in ${section.id}`);
    }
    for (const locale of LOCALES) {
      try {
        linkTerms(section, locale);
      } catch (error) {
        fail(error.message);
      }
    }
    const pair = section.comparison;
    if (pair && (!isLocalized(pair.title) || pair.items.length !== 2
      || pair.items.some((item) => !isLocalized(item.label) || !isLocalized(item.text)))) {
      fail(`incomplete comparison in ${section.id}`);
    }
  }
}
for (const [index, event] of timeline.entries()) {
  if (index && timeline[index - 1].year > event.year) fail(`timeline out of order at ${event.id}`);
  if (!sectionIds.get(event.topicId)?.has(event.noteAnchor)) fail(`invalid timeline note for ${event.id}`);
  if (!periodIds.has(event.periodId)) fail(`timeline ${event.id} unknown period`);
  if (!['political', 'cultural', 'hongkong'].includes(event.strand)) fail(`timeline ${event.id} bad strand`);
}

function checkSource(source, id) {
  if (!isLocalized(source.citation) || !isLocalized(source.reading)) fail(`${id} missing citation or reading`);
  if (!source.original?.trim() || !URL.canParse(source.url) || new URL(source.url).protocol !== 'https:') {
    fail(`${id} missing original text or HTTPS source link`);
  }
}
for (const [id, study] of Object.entries(localSources)) {
  if (!curriculumTopicIds.has(id) || study.passages.length < 2) fail(`invalid source comparison for ${id}`);
  for (const source of study.passages) checkSource(source, id);
}

const questions = new Map(quizzes.questions.map((question) => [question.id, question]));
if (questions.size !== quizzes.questions.length) fail('duplicate quiz question ids');
const quizSets = new Map(quizzes.sets.map((set) => [set.id, set]));
if (quizSets.size !== quizzes.sets.length || quizSets.has('missed')) fail('duplicate or reserved quiz set id');
for (const question of quizzes.questions) {
  const required = [`topic-${question.topicId}`, `period-${question.periodId}`];
  if (!isLocalized(question.stem) || !isLocalized(question.explanation)) fail(`incomplete question ${question.id}`);
  if (question.options.length < 2 || !question.options.every(isLocalized)) fail(`invalid choices for ${question.id}`);
  for (const locale of LOCALES) {
    if (new Set(question.options.map((option) => option[locale])).size !== question.options.length) {
      fail(`duplicate ${locale} choice in ${question.id}`);
    }
  }
  if (question.source) {
    checkSource(question.source, question.id);
    const { phrase, original, hint } = question.source;
    if (!phrase || !original?.includes(phrase) || !isLocalized(hint)) fail(`invalid word note for ${question.id}`);
    required.push('s1-sources');
  }
  if (question.map) {
    if (!mapped.has(question.topicId)) fail(`missing quiz map for ${question.id}`);
    required.push('s1-maps');
  }
  for (const setId of required) {
    if (!quizSets.get(setId)?.questionIds.includes(question.id)) fail(`${question.id} missing from ${setId}`);
  }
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
  if (!set.questionIds.length || new Set(set.questionIds).size !== set.questionIds.length) fail(`invalid question list for ${set.id}`);
  for (const id of set.questionIds) {
    const question = questions.get(id);
    if (!question) fail(`quiz set ${set.id} unknown question ${id}`);
    else if ((set.periodId && set.periodId !== question.periodId) || (set.topicId && set.topicId !== question.topicId)) {
      fail(`question ${id} does not belong in ${set.id}`);
    }
  }
}
for (const topicId of curriculumTopicIds) {
  if (!questions.get(`q-map-${topicId}`)?.map) fail(`missing map question for ${topicId}`);
  if (!timeline.some((event) => event.topicId === topicId)) fail(`missing timeline event for ${topicId}`);
  if (!quizzes.questions.some((q) => q.topicId === topicId && q.source)) fail(`missing source study for ${topicId}`);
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

console.log('check: curriculum, S1 data, locales, maps, and quizzes look consistent.');
