import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { hasHorizontalEllipsis } from '../src/lib/comic-speech.mjs';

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
const papers = JSON.parse(readFileSync('src/data/dse/papers.json', 'utf8'));
const courses = ['s4', 's5', 's6'].flatMap((grade) =>
  JSON.parse(readFileSync('src/data/dse/' + grade + '.json', 'utf8')));
const expected = [];
for (const prefix of localePrefixes) {
  for (const unit of ['paper1', 's6-1', 's6-2', 's6-3', 's6-4', 's6-5', 's6-6']) {
    expected.push(prefix + 'studies/mock/' + unit + '/');
  }
  for (const { id } of papers) expected.push(prefix + 'studies/paper/' + id + '/');
  for (const { grade, code } of courses) expected.push(prefix + 'studies/' + grade + '/' + code + '/');
  expected.push(`${prefix}`);
  expected.push(`${prefix}s1/`);
  expected.push(`${prefix}s2/`);
  expected.push(`${prefix}s3/`);
  expected.push(`${prefix}timeline/`);
  expected.push(`${prefix}events/`);
  expected.push(`${prefix}figures/`);
  expected.push(`${prefix}comics/`);
  for (const comic of comics) expected.push(`${prefix}comics/${comic.id}/`);
  expected.push(`${prefix}glossary/`);
  expected.push(`${prefix}revision/`);
  expected.push(`${prefix}revision/missed/`);
  expected.push(`${prefix}simulations/`);
  expected.push(`${prefix}diagrams/`);
  expected.push(`${prefix}places/`);
  expected.push(`${prefix}battles/`);
}
if (!existsSync(join(DIST, 'data/battles-map.json'))) fail('missing battles map dataset data/battles-map.json');

const simulations = [
  JSON.parse(readFileSync('src/data/s1/simulations/neolithic-xia-shang-zhou.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/western-zhou-spring-autumn.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/warring-states-annexation-shift.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/qin-unification-war.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/qin-expansion-collapse.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/chu-han-contention.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/han-xiongnu-silk-road.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/zhangqian-banchao-missions.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/three-kingdoms-jin.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/chibi-feishui-tactical.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/yongjia-feishui-southern-northern.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/north-south-migration-jiangnan.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/wei-jin-grotto-transmission.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/sui-founding-conquest-chen.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/sui-grand-canal.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/tang-founding-unification-frontier.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/tang-empire-maritime-routes.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/tang-cultural-diplomacy-map.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/tang-guangzhou-tuen-mun.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s1/simulations/an-lushan-rebellion.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s2/simulations/five-dynasties-song-unification.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s2/simulations/song-liao-jin-mongol.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s2/simulations/mongol-yuan-eurasia.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s2/simulations/ming-founding-beijing.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s2/simulations/zheng-he-ming-frontiers.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s2/simulations/qing-multiethnic-consolidation.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s2/simulations/opium-wars-hong-kong-treaties.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s2/simulations/late-qing-reforms-network.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s3/simulations/xinhai-may-fourth.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s3/simulations/kmt-cpc-long-march.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s3/simulations/anti-japanese-war-front.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s3/simulations/civil-war-cross-strait.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s3/simulations/prc-founding-diplomacy-hk.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s3/simulations/reform-opening-prd-hk.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s4/simulations/s4-enfeoffment-to-commanderies.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s4/simulations/s4-wei-jin-north-south-shift.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s4/simulations/s4-sui-tang-prosperity-rebellion.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s4/simulations/s4-song-yuan-ming-qing-centralization.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s5/simulations/s5-treaty-ports-reforms-1911.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s5/simulations/s5-republic-frontiers-war-transition.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s5/simulations/s5-prc-economy-hk-diplomacy.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s6/simulations/s6-20c-traditional-culture.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s6/simulations/s6-three-river-basins-capitals.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s6/simulations/s6-intellectuals-and-times.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s6/simulations/s6-land-military-exam-systems.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s6/simulations/s6-religions-cultural-exchange.json', 'utf8')),
  JSON.parse(readFileSync('src/data/s6/simulations/s6-womens-status-change.json', 'utf8')),
];
for (const prefix of localePrefixes) {
  const locale = prefix === 'en/' ? 'en' : prefix === 'zh-cn/' ? 'zh-CN' : 'zh-HK';
  const hub = join(DIST, `${prefix}simulations/index.html`);
  if (!existsSync(hub)) fail('missing simulation hub ' + hub);
  const html = readFileSync(hub, 'utf8').replaceAll('&amp;', '&');
  const hubOrder = simulations.map(simulation => html.indexOf(`data-sim-tab="${simulation.id}"`));
  if (hubOrder.some((index, i) => index < 0 || (i > 0 && index < hubOrder[i - 1]))) {
    fail(`${hub} simulations are not listed in chronological order`);
  }
  for (const [i, simulation] of simulations.entries()) {
    const route = prefix + 'simulations/' + (i === 0 ? '' : simulation.id + '/');
    if (i !== 0) expected.push(route);
    const page = join(DIST, route, 'index.html');
    const mapHtml = readFileSync(page, 'utf8');
    if (mapHtml.split('data-war-sim="').length !== 2 ||
        !mapHtml.includes(`data-war-sim="${simulation.id}"`) ||
        !mapHtml.includes(simulation.title[locale]) || !mapHtml.includes('data-comparison')) {
      fail(`${page} must include only its own simulation and the comparison exercise`);
    }
    if (!html.includes(simulation.title[locale])) fail(`${hub} missing ${locale} title for ${simulation.id}`);
  }
  for (const simulation of simulations) {
    const topics = [simulation.topicId, ...(simulation.alsoTopicIds ?? [])];
    const isSenior = simulation.grade === 's4' || simulation.grade === 's5' || simulation.grade === 's6';
    for (const topicId of topics) {
      const route = isSenior
        ? `${prefix}studies/${simulation.grade}/${topicId}/`
        : `${prefix}${simulation.grade}/${simulation.periodId}/${topicId}/`;
      const file = join(DIST, route, 'index.html');
      if (!existsSync(file)) {
        fail(`missing simulation lesson route ${BASE}/${route}`);
        continue;
      }
      const html = readFileSync(file, 'utf8');
      if (!html.includes(`data-war-sim="${simulation.id}"`)) fail(`${file} does not embed simulation ${simulation.id}`);
      if (!html.includes(`id="sim-${simulation.id}"`)) fail(`${file} missing simulation anchor sim-${simulation.id}`);
      if (!html.includes('id="war-simulation"')) fail(`${file} missing war-simulation anchor`);
    }
  }
  const diagrams = [
    JSON.parse(readFileSync('src/data/s1/diagrams/western-zhou-feudalism.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/qin-central-commandery.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/qin-unification-standards.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/eastern-han-consort-eunuch.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/cailun-papermaking.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/nine-rank-vs-imperial-exam.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/sui-census-granary-loop.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/tang-three-departments.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/dujiangyan-irrigation.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/lingqu-flash-locks.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/zhangheng-seismoscope.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/tang-changan-grid.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/chinese-script-evolution.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/well-field-shangyang.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/hundred-schools-matrix.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/han-tui-en-ling.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/xiaowen-sinicization.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/jiangnan-development.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/tang-juntian-fubing-shift.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/tang-open-society-hub.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/spring-autumn-hegemony-vs-annexation.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/qin-rapid-collapse.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/han-recovery-to-emperor-wu.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/shu-cloth-western-regions.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/zhangqian-vs-banchao-comparison.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/silk-road-two-way-exchange.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/cave-temples-cultural-exchange.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/sui-founding-to-unification.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/grand-canal-benefit-burden.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/tang-guangzhou-tuen-mun.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/plural-unity-artefacts.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/zhou-lords-later-hegemony.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/northern-peoples-coming-together.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/li-shimin-throne.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/western-jin-north-south-regimes.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/cavalry-meets-yangzi.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/wu-zetian-to-kaiyuan.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/xuanzang-brought-back.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/xia-shang-zhou-succession-evidence.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/four-choices-in-disorder.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/tang-horse-riding-woman-figurine.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/chibi-three-kingdoms-balance.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/wei-jin-gentry-pedigree.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/sui-grand-canal-waterways.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s1/diagrams/late-tang-central-weakness.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s2/diagrams/song-centralization-policy.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s2/diagrams/song-jiaozi-commerce.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s2/diagrams/yuan-provinces-four-classes.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s2/diagrams/ming-autocracy-structure.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s2/diagrams/ming-fiscal-crisis-loop.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s2/diagrams/qing-multiethnic-governance.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s2/diagrams/late-qing-treaty-impact.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s2/diagrams/late-qing-three-reforms.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s3/diagrams/xinhai-warlords-may4.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s3/diagrams/kmt-cpc-two-fronts.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s3/diagrams/anti-japanese-protracted-war.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s3/diagrams/civil-war-turning-point.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s3/diagrams/prc-economy-diplomacy-1949-78.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s3/diagrams/reform-opening-hk-handover.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s4/diagrams/s4-zhou-qin-han-governance.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s4/diagrams/s4-han-court-weijin-elites.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s4/diagrams/s4-sui-tang-golden-ages-survival.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s4/diagrams/s4-song-to-qing-autocracy-empire.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s5/diagrams/s5-late-qing-sovereignty-reform.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s5/diagrams/s5-republic-coalitions-legitimacy.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s5/diagrams/s5-prc-production-opening-diplomacy.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s6/diagrams/s6-20c-culture-debates.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s6/diagrams/s6-three-basins-resources.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s6/diagrams/s6-five-intellectuals-paths.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s6/diagrams/s6-land-army-exam-evolution.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s6/diagrams/s6-four-religions-adaptation.json', 'utf8')),
    JSON.parse(readFileSync('src/data/s6/diagrams/s6-womens-status-metrics.json', 'utf8')),
  ];
  const diagramHub = join(DIST, `${prefix}diagrams/index.html`);
  if (existsSync(diagramHub)) {
    const html = readFileSync(diagramHub, 'utf8');
    for (const diagram of diagrams) {
      if (!html.includes(`data-inst-diagram="${diagram.id}"`)) fail(`${diagramHub} missing diagram ${diagram.id}`);
      if (!html.includes(`id="practice-${diagram.id}"`)) fail(`${diagramHub} missing practice for ${diagram.id}`);
      if (!html.replaceAll('&amp;', '&').includes(diagram.title[locale])) fail(`${diagramHub} missing ${locale} title for ${diagram.id}`);
    }
  }
  for (const diagram of diagrams) {
    const topics = [diagram.topicId, ...(diagram.alsoTopicIds ?? [])];
    const isSenior = diagram.grade === 's4' || diagram.grade === 's5' || diagram.grade === 's6';
    for (const topicId of topics) {
      const periodId = topicId === 'wei-jin-culture' ? 'three-kingdoms-jin-nb' : diagram.periodId;
      const route = isSenior
        ? `${prefix}studies/${diagram.grade}/${topicId}/`
        : `${prefix}${diagram.grade}/${periodId}/${topicId}/`;
      const file = join(DIST, route, 'index.html');
      if (!existsSync(file)) {
        fail(`missing diagram lesson route ${BASE}/${route}`);
        continue;
      }
      const html = readFileSync(file, 'utf8');
      if (!html.includes(`data-inst-diagram="${diagram.id}"`)) fail(`${file} does not embed diagram ${diagram.id}`);
      if (!html.includes(`id="diagram-${diagram.id}"`)) fail(`${file} missing diagram anchor diagram-${diagram.id}`);
      if (!html.includes('id="institutional-diagram"')) fail(`${file} missing institutional-diagram anchor`);
      if (!html.includes(`id="practice-${diagram.id}"`)) fail(`${file} missing practice for ${diagram.id}`);
      if (!html.replaceAll('&amp;', '&').includes(diagram.title[locale])) fail(`${file} missing ${locale} diagram title ${diagram.id}`);
    }
  }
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
  for (const { code } of courses) expected.push(`${prefix}revision/topic-${code}/`);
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

const importantEvents = JSON.parse(readFileSync('src/data/important-events.json', 'utf8'));
const extraEventIds = new Set(importantEvents.extraEventIds);
const relatedComics = importantEvents.relatedComics;
const relatedDiagrams = importantEvents.relatedDiagrams ?? {};
const relatedSimulations = importantEvents.relatedSimulations ?? {};
const timelines = {
  s1: JSON.parse(readFileSync('src/data/s1/timeline.json', 'utf8')),
  s2: JSON.parse(readFileSync('src/data/s2/timeline.json', 'utf8')),
  s3: JSON.parse(readFileSync('src/data/s3/timeline.json', 'utf8')),
};
const comicsByEvent = new Map(comics.filter((comic) => comic.timelineEventId).map((comic) => [comic.timelineEventId, comic]));
const comicById = new Map(comics.map((comic) => [comic.id, comic]));
const eventDiagrams = ['s1', 's2', 's3'].flatMap((grade) =>
  readdirSync(`src/data/${grade}/diagrams`).filter((name) => name.endsWith('.json'))
    .map((name) => JSON.parse(readFileSync(`src/data/${grade}/diagrams/${name}`, 'utf8'))),
);
const eventSimulations = ['s1', 's2', 's3'].flatMap((grade) =>
  readdirSync(`src/data/${grade}/simulations`).filter((name) => name.endsWith('.json'))
    .map((name) => JSON.parse(readFileSync(`src/data/${grade}/simulations/${name}`, 'utf8'))),
);
const diagramById = new Map(eventDiagrams.map((diagram) => [diagram.id, diagram]));
const simulationById = new Map(eventSimulations.map((simulation) => [simulation.id, simulation]));
const importantByPeriod = new Map();
for (const grade of ['s1', 's2', 's3']) {
  for (const event of timelines[grade]) {
    if (event.level !== 'core' && !extraEventIds.has(event.id)) continue;
    const list = importantByPeriod.get(event.periodId) ?? [];
    list.push(event);
    importantByPeriod.set(event.periodId, list);
  }
}
const placeAtlas = JSON.parse(readFileSync('src/data/place-names.json', 'utf8'));
for (const [prefix, locale] of localeMeta) {
  const file = join(DIST, `${prefix}places/index.html`);
  if (!existsSync(file)) {
    fail(`missing route ${BASE}/${prefix}places/`);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  if (!html.includes(`href="${BASE}/${prefix}places/"`)) fail(`${file} missing places navigation`);
  if (!html.includes('data-places')) fail(`${file} missing places explorer`);
  if (!html.includes('data-places-zoom="in"')) fail(`${file} missing places zoom controls`);
  if (!html.includes('data-places-region="gba"')) fail(`${file} missing places region filter`);
  if (!html.includes('data-places-region="hongkong"')) fail(`${file} missing places Hong Kong region filter`);
  if (!html.includes('data-places-region="jiangnan"')) fail(`${file} missing places Jiangnan region filter`);
  if (!html.includes('data-places-count')) fail(`${file} missing places card count`);
  if (!html.includes('data-places-src=')) fail(`${file} missing places data source`);
  if (!html.includes('data-places-map=')) fail(`${file} missing places map source`);
  if (!html.includes('data-places-canvas')) fail(`${file} missing places canvas map`);
  if (!html.includes('data-places-more')) fail(`${file} missing places show-more control`);
  if (!html.includes('data-places-table-more')) fail(`${file} missing places table show-more control`);
  if (!html.includes('data-places-cluster-toggle')) fail(`${file} missing places cluster toggle`);
  if (!html.includes('data-places-stage')) fail(`${file} missing places map stage`);
  if (html.includes('places-svg-stage')) fail(`${file} still uses the CSS-scaled SVG map stage`);
  if (html.includes('id="places-data"')) fail(`${file} still embeds the full places JSON blob`);
  if (html.includes('data-search=')) fail(`${file} still duplicates search strings in HTML attributes`);
  if (html.includes('-parchment')) fail(`${file} still uses the SVG parchment pattern`);
  const htmlBytes = Buffer.byteLength(html);
  if (htmlBytes > 90_000) fail(`${file} is ${htmlBytes} bytes; places HTML should stay under 90 KB`);
  if (!html.includes('data-places-dynasty-hint')) fail(`${file} missing dynasty multi-select hint`);
  const cardCount = (html.match(/data-place-card="/g) || []).length;
  if (cardCount !== 25) fail(`${file} should server-render 25 featured cards, found ${cardCount}`);
  if ((html.match(/data-place-pin="/g) || []).length) fail(`${file} should not server-render map pins`);
  if ((html.match(/data-place-row="/g) || []).length) fail(`${file} should not server-render table rows`);
  if (!html.includes(`src="${BASE}/places.js"`) && !html.includes(`src="${BASE}places.js"`)) fail(`${file} missing places.js`);
  const dataFile = locale === 'zh-CN' ? 'data/places-zh-cn.json' : locale === 'en' ? 'data/places-en.json' : 'data/places-zh-hk.json';
  if (!html.includes(`${BASE}/${dataFile}`) && !html.includes(`${BASE}${dataFile}`)) fail(`${file} missing ${dataFile} reference`);
  const jsonPath = join(DIST, dataFile);
  if (!existsSync(jsonPath)) {
    fail(`missing locale places dataset ${dataFile}`);
    continue;
  }
  const mapPath = join(DIST, 'data/places-map.json');
  if (!existsSync(mapPath)) fail('missing places map dataset data/places-map.json');
  const jsonBytes = statSync(jsonPath).size;
  if (jsonBytes > 520_000) fail(`${dataFile} is ${jsonBytes} bytes; locale JSON should stay under 520 KB`);
  const payload = JSON.parse(readFileSync(jsonPath, 'utf8'));
  if (!Array.isArray(payload.periodFilters) || payload.periodFilters.length !== 14) {
    fail(`${dataFile} should expose 14 dynasty filters`);
  }
  if (!payload.dynastyKeyPlaces || typeof payload.dynastyKeyPlaces !== 'object') {
    fail(`${dataFile} missing dynastyKeyPlaces`);
  }
  if (!Array.isArray(payload.nameDict) || !payload.nameDict.length) {
    fail(`${dataFile} missing dynasty name dictionary`);
  }
  if (!Array.isArray(payload.places) || payload.places.length !== placeAtlas.places.length) {
    fail(`${dataFile} should contain ${placeAtlas.places.length} places, found ${payload.places?.length ?? 0}`);
  }
  const payloadById = new Map((payload.places ?? []).map((place) => [place.i || place.id, place]));
  for (const place of placeAtlas.places) {
    const entry = payloadById.get(place.id);
    if (!entry) {
      fail(`${dataFile} missing place ${place.id}`);
      continue;
    }
    const modern = entry.m ?? entry.modern;
    const aliases = entry.a ?? entry.aliases;
    const site = entry.f ?? entry.visitableSite;
    if (modern !== place.modern[locale]) fail(`${dataFile} missing ${locale} modern name for ${place.id}`);
    if (!Array.isArray(entry.n) || entry.n.length !== 14) fail(`${dataFile} ${place.id} should list 14 dynasty names`);
    if (!Number.isInteger(entry.d) || entry.d < 1 || entry.d > 0b11111111111111) {
      fail(`${dataFile} ${place.id} needs a non-zero 14-bit relevant dynasty mask`);
    }
    const expectedMask = (place.relevantDynasties || []).reduce((mask, dynastyId) => {
      const index = payload.periodFilters.indexOf(dynastyId);
      return index >= 0 ? mask | (1 << index) : mask;
    }, 0);
    if (entry.d !== expectedMask) fail(`${dataFile} ${place.id} relevant dynasty mask mismatch`);
    if (!Array.isArray(payload.nameDict)) fail(`${dataFile} missing dynasty name dictionary`);
    if (entry.search) fail(`${dataFile} still stores a precomputed search blob for ${place.id}`);
    if (!Array.isArray(aliases) || aliases.length < 2) fail(`${dataFile} missing aliases for ${place.id}`);
    if (place.visitableSite) {
      if ((site?.n ?? site?.name) !== place.visitableSite.name[locale]) fail(`${dataFile} missing ${locale} visitable site name for ${place.id}`);
      const image = join(DIST, place.visitableSite.file);
      if (!existsSync(image) || !statSync(image).isFile()) fail(`missing built place photo ${place.visitableSite.file}`);
      const kind = place.visitableSite.kind ?? 'photo';
      if (kind !== 'photo' && kind !== 'illustration') fail(`${file} unexpected visitable kind for ${place.id}`);
      if (kind === 'illustration' && site?.k !== 1 && site?.kind !== 'illustration') {
        fail(`${dataFile} missing illustration kind for ${place.id}`);
      }
    }
    if (place.visitableSites?.length) {
      const gallery = entry.vs ?? entry.visitableSites;
      if (!Array.isArray(gallery) || gallery.length !== place.visitableSites.length) {
        fail(`${dataFile} missing visitableSites gallery for ${place.id}`);
      } else {
        for (const [index, site] of place.visitableSites.entries()) {
          const packed = gallery[index];
          if ((packed?.n ?? packed?.name) !== site.name[locale]) fail(`${dataFile} missing ${locale} gallery name for ${site.id}`);
          const image = join(DIST, site.file);
          if (!existsSync(image) || !statSync(image).isFile()) fail(`missing built landmark photo ${site.file}`);
          else {
            const bytes = readFileSync(image);
            if (bytes[0] !== 0xff || bytes[1] !== 0xd8) fail(`built landmark photo ${site.file} is not a JPEG`);
          }
          if (!Number.isFinite(packed?.px ?? packed?.x) || !Number.isFinite(packed?.py ?? packed?.y)) {
            fail(`${dataFile} missing projected gallery coordinates for ${site.id}`);
          }
        }
      }
    }
  }
  const illustrationBadge = locale === 'en' ? 'Illustrated scene' : locale === 'zh-CN' ? '港漫场景插画' : '港漫場景插畫';
  if (placeAtlas.places.some((place) => place.visitableSite?.kind === 'illustration') && payload.labels?.illustrationBadge !== illustrationBadge) {
    fail(`${dataFile} missing illustration badge label`);
  }
}
for (const [prefix, locale] of localeMeta) {
  const file = join(DIST, `${prefix}events/index.html`);
  if (!existsSync(file)) {
    fail(`missing route ${BASE}/${prefix}events/`);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  const text = html.replaceAll('&#39;', "'").replaceAll('&apos;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&');
  if (!html.includes(`href="${BASE}/${prefix}events/"`)) fail(`${file} missing events navigation`);
  if (!html.includes('data-events-filters')) fail(`${file} missing visual filter bar`);
  const none = locale === 'en' ? 'None yet' : '未有';
  const comicBadge = locale === 'en' ? 'Comic' : locale === 'zh-CN' ? '漫画' : '漫畫';
  const diagramBadge = locale === 'en' ? 'Diagram' : locale === 'zh-CN' ? '图解' : '圖解';
  const simulationBadge = locale === 'en' ? 'Simulation' : locale === 'zh-CN' ? '模拟' : '模擬';
  if (!text.includes(comicBadge) || !text.includes(diagramBadge) || !text.includes(simulationBadge)) {
    fail(`${file} missing visual badge labels`);
  }
  for (const period of curriculum.periods) {
    if (!html.includes(`id="period-${period.id}"`)) fail(`${file} missing period ${period.id}`);
    const events = importantByPeriod.get(period.id) ?? [];
    if (!events.length) fail(`important events missing for ${period.id}`);
    for (const event of events) {
      if (!html.includes(`id="event-row-${event.id}"`)) fail(`${file} missing event row ${event.id}`);
      if (!text.includes(event.title[locale]) || !text.includes(event.yearLabel[locale])) {
        fail(`${file} missing ${locale} text for ${event.id}`);
      }
      if (!html.includes(`href="${BASE}/${prefix}timeline/#event-${event.id}"`)) {
        fail(`${file} missing timeline link for ${event.id}`);
      }
      const own = comicsByEvent.get(event.id);
      const relatedId = relatedComics[event.id];
      const comic = own ?? (relatedId ? comicById.get(relatedId) : undefined);
      const diagramIds = relatedDiagrams[event.id] ?? [];
      const simulationIds = relatedSimulations[event.id] ?? [];
      if (comic) {
        const comicHref = `${BASE}/${prefix}${comic.grade}/${comic.periodId}/${comic.topicId}/#comic-${comic.id}`;
        if (!html.includes(`href="${comicHref}"`)) fail(`${file} missing comic lesson link for ${event.id}`);
      }
      for (const diagramId of diagramIds) {
        const diagram = diagramById.get(diagramId);
        if (!diagram) {
          fail(`${file} maps ${event.id} to unknown diagram ${diagramId}`);
          continue;
        }
        const diagramHref = `${BASE}/${prefix}${diagram.grade}/${diagram.periodId}/${diagram.topicId}/#diagram-${diagram.id}`;
        if (!html.includes(`href="${diagramHref}"`)) fail(`${file} missing diagram lesson link for ${event.id} ${diagramId}`);
      }
      for (const simulationId of simulationIds) {
        const simulation = simulationById.get(simulationId);
        if (!simulation) {
          fail(`${file} maps ${event.id} to unknown simulation ${simulationId}`);
          continue;
        }
        const simulationHref = `${BASE}/${prefix}${simulation.grade}/${simulation.periodId}/${simulation.topicId}/#sim-${simulation.id}`;
        if (!html.includes(`href="${simulationHref}"`)) fail(`${file} missing simulation lesson link for ${event.id} ${simulationId}`);
      }
      if (!comic && !diagramIds.length && !simulationIds.length) {
        const row = html.split(`id="event-row-${event.id}"`)[1]?.split('</tr>')[0] ?? '';
        if (!row.includes(none)) fail(`${file} missing none-yet label for ${event.id}`);
      }
    }
  }
  for (const id of extraEventIds) {
    if (!html.includes(`id="event-row-${id}"`)) fail(`${file} missing extra event ${id}`);
  }
}

const dynastyRuler = JSON.parse(readFileSync('src/data/dynasty-ruler.json', 'utf8'));
for (const [prefix, locale] of localeMeta) {
  const file = join(DIST, `${prefix}timeline/index.html`);
  if (!existsSync(file)) {
    fail(`missing route ${BASE}/${prefix}timeline/`);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  const text = html.replaceAll('&#39;', "'").replaceAll('&apos;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&');
  if (!html.includes('data-timeline-explorer') || !html.includes('data-ruler')) {
    fail(`${file} missing interactive timeline ruler`);
  }
  if (!html.includes('timeline.js')) {
    fail(`${file} missing timeline.js`);
  }
  for (const regime of dynastyRuler.regimes) {
    if (!html.includes(`data-regime="${regime.id}"`)) fail(`${file} missing regime band ${regime.id}`);
    if (!text.includes(regime.name[locale])) fail(`${file} missing ${locale} regime name ${regime.id}`);
  }
  for (const grade of ['s1', 's2', 's3']) {
    for (const event of timelines[grade]) {
      if (!html.includes(`id="event-${event.id}"`)) fail(`${file} missing timeline event ${event.id}`);
      const src = `${BASE}/images/timeline/${event.id}.jpg`;
      if (!html.includes(`src="${src}"`)) fail(`${file} missing timeline illustration ${event.id}`);
      const image = join(DIST, `images/timeline/${event.id}.jpg`);
      if (!existsSync(image) || !statSync(image).isFile() || statSync(image).size === 0) {
        fail(`missing built timeline illustration ${event.id}`);
      }
    }
  }
  if (!html.includes('data-scene-lightbox')) fail(`${file} missing timeline illustration lightbox`);
  const eventsHref = `${BASE}/${prefix}events/`;
  if (!html.includes(`href="${eventsHref}"`)) fail(`${file} missing important events link`);
}

for (const figure of figures) {
  if (!figure.portrait) continue;
  const image = join(DIST, figure.portrait.file);
  if (!existsSync(image) || !statSync(image).isFile()) fail(`missing built figure portrait ${figure.portrait.file}`);
}

function thumbnailPath(comic, panel) {
  return `comic-thumbs/${comic.id}/${panel.id}.webp`;
}

function checkComicPreview(file, html, comic) {
  for (const panel of comic.panels) {
    const thumbnail = `${BASE}/${thumbnailPath(comic, panel)}`;
    if (!html.includes(`srcset="${thumbnail}`)) fail(`${file} missing comic preview ${thumbnail}`);
  }
}

for (const comic of comics) {
  for (const panel of comic.panels) {
    const image = join(DIST, panel.image);
    if (!existsSync(image) || !statSync(image).isFile()) fail(`missing built comic image ${panel.image}`);
    const thumbnail = join(DIST, thumbnailPath(comic, panel));
    if (!existsSync(thumbnail) || !statSync(thumbnail).isFile()) {
      fail(`missing built comic thumbnail ${thumbnail}`);
    } else {
      const bytes = readFileSync(thumbnail);
      if (bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WEBP') {
        fail(`invalid WebP comic thumbnail ${thumbnail}`);
      }
    }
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
    checkComicPreview(file, html, comic);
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
          if (!text.includes(source)) fail(`${file} missing original ${locale} speech for ${panel.id}`);
          if (html.includes('\uFE19') || html.includes('︙')) {
            fail(`${file} vertical ${locale} speech for ${panel.id} still uses U+FE19 presentation ellipsis`);
          }
          if (hasHorizontalEllipsis(source) && !html.includes('class="v-ellipsis"')) {
            fail(`${file} vertical ${locale} speech for ${panel.id} is missing the six-dot ellipsis mark`);
          }
          if (hasHorizontalEllipsis(source) && !html.includes('data-dots="6"')) {
            fail(`${file} vertical ${locale} speech for ${panel.id} must draw six omission dots`);
          }
          if (hasHorizontalEllipsis(source) && (html.match(/<circle /g) ?? []).length < 6) {
            fail(`${file} vertical ${locale} speech for ${panel.id} must paint six ellipsis circles`);
          }
        }
      } else {
        for (const bubble of panel.bubbles ?? []) {
          if (bubble.text.en.includes('\uFE19') || bubble.text.en.includes('\uFE31') || bubble.text.en.includes('v-ellipsis')) {
            fail(`${file} English speech for ${panel.id} should keep horizontal punctuation`);
          }
          if (!text.includes(bubble.text.en)) fail(`${file} missing English speech for ${panel.id}`);
        }
        if (html.includes('class="v-ellipsis"')) {
          fail(`${file} English comic bubbles must not draw vertical ellipsis marks`);
        }
      }
    }
  }
}

const distFiles = walk(DIST);
const comicCss = distFiles.filter((path) => path.endsWith('.css') || path.endsWith('.html'))
  .map((path) => readFileSync(path, 'utf8'))
  .join('\n');
if (!/bubble-zh[^{]*\{[^}]*writing-mode:\s*horizontal-tb/.test(comicCss) && !/\.bubble-zh\{[^}]*writing-mode:horizontal-tb/.test(comicCss)) {
  fail('built comic CSS must set horizontal writing on Chinese bubbles so fallback fonts still paint every glyph');
}
if (/bubble-zh[^{]*\{[^}]*writing-mode:\s*vertical-rl/.test(comicCss) || /\.bubble-zh\{[^}]*writing-mode:vertical-rl/.test(comicCss)) {
  fail('built comic CSS still uses vertical-rl on Chinese bubbles');
}
if (!comicCss.includes('zh-glyph')) {
  fail('built comic CSS must style stacked Chinese bubble glyphs');
}
if (!/v-ellipsis[^{]*\{[^}]*height:\s*2\.4em/.test(comicCss) && !/\.v-ellipsis\{[^}]*height:2\.4em/.test(comicCss)) {
  fail('built comic CSS must give the six-dot ellipsis a two-character vertical advance');
}
if (!/v-ellipsis[^{]*\{[^}]*line-height:\s*2\.4em/.test(comicCss) && !/\.v-ellipsis\{[^}]*line-height:2\.4em/.test(comicCss)) {
  fail('built comic CSS must keep the six-dot ellipsis line box tall enough to paint every dot');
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

for (const [prefix, locale] of localeMeta) {
  const directory = join(DIST, `${prefix}comics/index.html`);
  if (existsSync(directory)) {
    const html = readFileSync(directory, 'utf8');
    const text = html.replaceAll('&#39;', "'").replaceAll('&apos;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&');
    for (const comic of comics) {
      if (!html.includes(`id="comic-card-${comic.id}"`)) fail(`${directory} missing comic card ${comic.id}`);
      if (!text.includes(comic.title[locale])) fail(`${directory} missing ${locale} title for ${comic.id}`);
      const cover = comic.panels[0];
      if (!html.includes(`src="${BASE}/${cover.image}"`)) fail(`${directory} missing cover image ${cover.image}`);
      checkComicPreview(directory, html, comic);
    }
  }
  for (const comic of comics) {
    const detail = join(DIST, `${prefix}comics/${comic.id}/index.html`);
    if (!existsSync(detail)) continue;
    const html = readFileSync(detail, 'utf8');
    const text = html.replaceAll('&#39;', "'").replaceAll('&apos;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&');
    if (!html.includes(`id="comic-${comic.id}"`)) fail(`${detail} missing comic section ${comic.id}`);
    if (!text.includes(comic.title[locale])) fail(`${detail} missing ${locale} title for ${comic.id}`);
    for (const panel of comic.panels) {
      const src = `${BASE}/${panel.image}`;
      if (!html.includes(`src="${src}"`)) fail(`${detail} missing panel image ${src}`);
    }
  }
}

const htmlFiles = walk(DIST).filter((path) => path.endsWith('.html'));
// A backup must work on both draft lists, including after switching languages.
const draftFields = new Map(localePrefixes.map(prefix => [prefix, []]));
const hrefs = [];
const anchors = new Map();
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const ids = new Set();
  if (html.includes('data-inst-diagram=') && (html.match(/\sdata-progress(?=\s|>)/g) ?? []).length > 1) {
    fail(`${file} duplicate quiz progress element`);
  }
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
  const route = html.match(/data-draft-page="([^"]+)"/)?.[1];
  if (route) {
    const prefix = directory === 'en' || directory === 'zh-cn' ? directory + '/' : '';
    for (const [, id] of html.matchAll(/<textarea\b[^>]*\sid="([^"]+)"/g)) {
      draftFields.get(prefix).push(route + '#' + id);
    }
  }
  anchors.set(file, ids);
  for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    // Astro escapes query separators as &#38;. Decode before checking fragments.
    hrefs.push({ file, href: match[1].replaceAll(/&(?:#38|amp);/g, '&') });
  }
}

const reference = draftFields.get('').sort().join('\n');
for (const [prefix, fields] of draftFields) {
  if (!reference || fields.sort().join('\n') !== reference) fail(prefix + ' inconsistent draft fields');
  for (const route of ['studies', 'revision']) {
    const file = join(DIST, prefix, route, 'index.html');
    const html = readFileSync(file, 'utf8');
    const available = [];
    for (const [, path, json] of html.matchAll(/<li\b[^>]*data-path="([^"]+)"[^>]*data-fields="([^"]+)"/g)) {
      const labels = JSON.parse(json.replaceAll(/&(?:#34|quot);/g, '"').replaceAll('&amp;', '&'));
      for (const id of Object.keys(labels)) available.push(path + '#' + id);
    }
    if (available.sort().join('\n') !== reference) fail(file + ' draft transfer fields differ from exercises');
  }
}

const glossaryTerms = [
  ...JSON.parse(readFileSync('src/data/s1/glossary.json', 'utf8')),
  ...JSON.parse(readFileSync('src/data/s2/glossary.json', 'utf8')),
  ...JSON.parse(readFileSync('src/data/s3/glossary.json', 'utf8')),
];
const glossaryVisuals = JSON.parse(readFileSync('src/data/glossary-visuals.json', 'utf8'));
const glossaryMapLocators = JSON.parse(readFileSync('src/data/glossary-map-locators.json', 'utf8'));
if (glossaryTerms.length !== 462) fail(`glossary term count ${glossaryTerms.length} != 462`);
const builtGlossaryImages = readdirSync(join(DIST, 'images/glossary')).filter((name) => name.endsWith('.jpg'));
if (builtGlossaryImages.length !== 506) fail(`built glossary illustration count ${builtGlossaryImages.length} != 506`);
const historicalMapIds = Object.entries(glossaryVisuals)
  .filter(([, visual]) => visual.visualStyle === 'historical_map')
  .map(([id]) => id);
if (historicalMapIds.length !== 141) fail(`historical_map count ${historicalMapIds.length} != 141`);
if (Object.keys(glossaryMapLocators).length !== 227) {
  fail(`glossary map locator count ${Object.keys(glossaryMapLocators).length} != 227`);
}
const dualVisualIds = Object.entries(glossaryVisuals)
  .filter(([, visual]) => visual.companionImage && visual.companionStyle)
  .map(([id]) => id);
if (dualVisualIds.length !== 44) fail(`dual-visual glossary count ${dualVisualIds.length} != 44`);
const firstSimulationId = JSON.parse(readFileSync('src/data/s1/simulations/neolithic-xia-shang-zhou.json', 'utf8')).id;
for (const [prefix, locale] of localeMeta) {
  const file = join(DIST, `${prefix}glossary/index.html`);
  if (!existsSync(file)) {
    fail(`missing route ${BASE}/${prefix}glossary/`);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  const text = html.replaceAll('&#39;', "'").replaceAll('&apos;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&');
  if (!html.includes('data-glossary-lightbox')) fail(`${file} missing glossary illustration lightbox`);
  if (!html.includes('glossary.js')) fail(`${file} missing glossary.js`);
  if (!html.includes('id="china-locator-base"')) fail(`${file} missing shared China locator base`);
  if (html.includes('<symbol id="china-locator-base"') || html.includes('<symbol id="china-locator-base" ')) {
    fail(`${file} China locator base must be a <g>, not a symbol with its own viewBox`);
  }
  if (!html.includes('data-locator-base')) fail(`${file} missing China locator base use markers`);
  if (!html.includes('id="china-locator-clip"')) fail(`${file} missing China locator viewBox clip`);
  if (!html.includes('data-glossary-locator')) fail(`${file} missing lightbox China locator`);
  const locatorCaption = locale === 'en' ? 'Location:' : locale === 'zh-CN' ? '位置参考：' : '位置參考：';
  if (!text.includes(locatorCaption)) fail(`${file} missing China locator caption label`);
  const manhua = locale === 'en' ? 'Historical Scene' : locale === 'zh-CN' ? '历史场景' : '歷史場景';
  const diagramBadge = locale === 'en' ? 'Visual Diagram' : locale === 'zh-CN' ? '制度图解' : '制度圖解';
  const mapBadge = locale === 'en' ? 'Historical Map' : locale === 'zh-CN' ? '历史地图' : '歷史地圖';
    if (!text.includes(manhua) || !text.includes(diagramBadge) || !text.includes(mapBadge)) fail(`${file} missing glossary visual-style badges`);
  const sceneToggle = locale === 'en' ? 'Scene' : locale === 'zh-CN' ? '场景' : '場景';
  const mapToggle = locale === 'en' ? 'Map' : locale === 'zh-CN' ? '地图' : '地圖';
  const sceneTab = locale === 'en' ? 'Historical Scene' : locale === 'zh-CN' ? '历史场景' : '歷史場景';
  const mapTab = locale === 'en' ? 'Battle Map' : locale === 'zh-CN' ? '历史地图' : '歷史地圖';
  if (!text.includes(sceneToggle) || !text.includes(mapToggle)) fail(`${file} missing glossary scene/map toggle labels`);
  if (!text.includes(sceneTab) || !text.includes(mapTab)) fail(`${file} missing glossary lightbox scene/map tabs`);
  if (!html.includes('data-visual-filter="historical_map"') || !html.includes('data-visual-filter="concrete_manhua"')) {
    fail(`${file} missing glossary visual-style filter pills`);
  }
  for (const term of glossaryTerms) {
    if (!html.includes(`id="term-${term.id}"`)) fail(`${file} missing glossary term ${term.id}`);
    const src = `${BASE}/images/glossary/${term.id}.jpg`;
    if (!html.includes(`src="${src}"`)) fail(`${file} missing glossary illustration ${term.id}`);
    if (!html.includes('loading="lazy"') || !html.includes('decoding="async"') || !html.includes('width="768"') || !html.includes('height="512"')) {
      fail(`${file} glossary illustrations missing lazy 3:2 image attributes`);
    }
    const image = join(DIST, `images/glossary/${term.id}.jpg`);
    if (!existsSync(image) || !statSync(image).isFile() || statSync(image).size === 0) {
      fail(`missing built glossary illustration ${term.id}`);
    }
    const visual = glossaryVisuals[term.id];
    if (!visual || !['concrete_manhua', 'institutional_diagram', 'historical_map'].includes(visual.visualStyle)) {
      fail(`glossary ${term.id} missing valid visualStyle in built check`);
    }
    if (visual?.companionImage) {
      const companion = join(DIST, `images/glossary/${visual.companionImage}`);
      if (!existsSync(companion) || !statSync(companion).isFile() || statSync(companion).size === 0) {
        fail(`missing built glossary companion illustration ${visual.companionImage}`);
      }
      if (!html.includes(`data-companion-src="${BASE}/images/glossary/${visual.companionImage}"`)) {
        fail(`${file} missing companion image for ${term.id}`);
      }
      if (!html.includes(`id="term-${term.id}"`) || !html.includes('data-visual-toggle')) {
        fail(`${file} missing scene/map toggle for ${term.id}`);
      }
    }
    if (glossaryMapLocators[term.id]) {
      if (!html.includes(`data-locator-id="${term.id}"`)) fail(`${file} missing card China locator ${term.id}`);
      if (!html.includes(`data-locator-highlight="${term.id}"`)) fail(`${file} missing lightbox China locator highlight ${term.id}`);
    } else if (html.includes(`data-locator-id="${term.id}"`)) {
      fail(`${file} unexpected China locator on term ${term.id}`);
    }
  }
  const builtLocatorCount = [...html.matchAll(/data-locator-id="/g)].length;
  if (builtLocatorCount !== 227) fail(`${file} expected 227 China locator cards, found ${builtLocatorCount}`);
  const builtToggleCount = [...html.matchAll(/data-visual-toggle/g)].length;
  if (builtToggleCount !== 44) fail(`${file} expected 44 scene/map toggles, found ${builtToggleCount}`);
  for (const term of glossaryTerms) {
    const visual = glossaryVisuals[term.id];
    for (const diagramId of visual?.diagrams ?? []) {
      const href = `${BASE}/${prefix}diagrams/#diagram-${diagramId}`;
      if (!html.includes(`href="${href}"`)) fail(`${file} missing diagram link ${diagramId} for ${term.id}`);
      const diagramPage = join(DIST, `${prefix}diagrams/index.html`);
      if (!existsSync(diagramPage) || !readFileSync(diagramPage, 'utf8').includes(`id="diagram-${diagramId}"`)) {
        fail(`built diagrams page missing ${diagramId}`);
      }
    }
    for (const simulationId of visual?.simulations ?? []) {
      const route = simulationId === firstSimulationId ? 'simulations/' : `simulations/${simulationId}/`;
      const href = `${BASE}/${prefix}${route}#sim-${simulationId}`;
      if (!html.includes(`href="${href}"`)) fail(`${file} missing simulation link ${simulationId} for ${term.id}`);
      const simPage = join(DIST, `${prefix}${route}index.html`);
      if (!existsSync(simPage) || !readFileSync(simPage, 'utf8').includes(`id="sim-${simulationId}"`)) {
        fail(`built simulation page missing ${simulationId}`);
      }
    }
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
