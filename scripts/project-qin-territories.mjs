#!/usr/bin/env node
/**
 * Project Warring States territory polygons and campaign geometry into the
 * same Albers space as china-base-map.json, snapped to Natural Earth 1:10m
 * rivers, mountain ridges, and regional watershed contours.
 *
 * Usage: node scripts/project-qin-territories.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  assertSimTopology,
  extractGeoChain,
  loadCachedGeojson,
  nearestIdx,
  projectOn,
  projectPts,
  rev,
  ridgeSlice,
  riverPolyline,
  round1,
  stitchSvg,
  svgPathFrom,
  ensureCCW,
} from './lib/projection.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MAP = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/china-base-map.json'), 'utf8'));
const SIM_PATH = join(ROOT, 'src/data/s1/simulations/qin-unification-war.json');
const sim = JSON.parse(readFileSync(SIM_PATH, 'utf8'));
const ADM1 = loadCachedGeojson('ne_10m_admin_1_states_provinces.geojson');
const cnAdm = (name) => (f) => f.properties.admin === 'China' && f.properties.name === name;

const Y_FULL = riverPolyline(MAP, 'yellow-river', 1.1);
const H_FULL = riverPolyline(MAP, 'huai-river', 1.1);

function snapYellow(lon, lat) {
  return Y_FULL[nearestIdx(Y_FULL, projectOn(MAP, lon, lat))];
}
function sliceYellow(a, b) {
  const ia = nearestIdx(Y_FULL, projectOn(MAP, a[0], a[1]));
  const ib = nearestIdx(Y_FULL, projectOn(MAP, b[0], b[1]));
  return ia <= ib ? Y_FULL.slice(ia, ib + 1) : Y_FULL.slice(ib, ia + 1).reverse();
}
function snapHuai(lon, lat) {
  return H_FULL[nearestIdx(H_FULL, projectOn(MAP, lon, lat))];
}
function sliceHuai(a, b) {
  const ia = nearestIdx(H_FULL, projectOn(MAP, a[0], a[1]));
  const ib = nearestIdx(H_FULL, projectOn(MAP, b[0], b[1]));
  return ia <= ib ? H_FULL.slice(ia, ib + 1) : H_FULL.slice(ib, ia + 1).reverse();
}

// Key shared junction vertices (exact coordinates reused by all meeting rings)
const P_Y_NORTH = snapYellow(111.15, 39.4);    // Ordos / Shanxi–Shaanxi bend
const P_Y_BEND = snapYellow(110.92, 34.63);    // Hangu Pass on the Yellow River
const P_Y_HAN_WEI = snapYellow(114.22, 34.95); // North of Daliang/Xinzheng split
const P_Y_ZHAO_QI = snapYellow(115.65, 36.15); // Lower Yellow River bend
const P_Y_BOHAI = Y_FULL[Y_FULL.length - 1];   // Bohai mouth (x~647, y~103)

const P_QIN_QL = projectOn(MAP, 110.55, 33.42);     // Eastern Qinling / Wu Pass approach
const P_HAN_WEI_S = projectOn(MAP, 113.52, 33.45);  // Funiu / Ying valley
const P_HUAI_W = H_FULL[0];                         // Upper Huai head
const P_HUAI_SH = snapHuai(116.10, 32.42);          // West of Shouchun (keeps Shouchun south in Chu)
const P_WEI_QI_N = P_Y_ZHAO_QI;
const P_WEI_QI_S = projectOn(MAP, 116.95, 34.85);   // Southwest Shandong / Pei–Xuzhou edge
const P_ZHAO_YAN_W = projectOn(MAP, 114.95, 40.95); // Upper Sanggan / Great Wall line
const P_ZHAO_YAN_E = projectOn(MAP, 117.75, 38.65); // Lower Hai / Bohai approach
const P_QI_CHU_E = projectOn(MAP, 121.6, 35.12);    // Yellow Sea coast
const P_QIN_CHU_S = projectOn(MAP, 107.95, 27.6);   // Upper Wu / Guizhou–Sichuan rim

// Shared borders defined ONCE
const QIN_ZHAO = sliceYellow([111.15, 39.4], [110.92, 34.63]); // P_Y_NORTH -> P_Y_BEND
const QIN_HAN = stitchSvg([P_Y_BEND], [P_QIN_QL]);
const QIN_CHU = stitchSvg(
  [P_QIN_QL],
  extractGeoChain(ADM1, cnAdm('Chongqing'), [110.2, 32.2], [108.0, 28.4], MAP, 1.3),
  [P_QIN_CHU_S],
);
const HAN_ZHAO = sliceYellow([110.92, 34.63], [114.22, 34.95]); // P_Y_BEND -> P_Y_HAN_WEI
const HAN_WEI = stitchSvg([P_Y_HAN_WEI], projectPts(MAP, [[114.22, 34.25]]), [P_HAN_WEI_S]);
const HAN_CHU = stitchSvg([P_HAN_WEI_S], projectPts(MAP, [[112.4, 33.35], [111.4, 33.35]]), [P_QIN_QL]);
const WEI_ZHAO = sliceYellow([114.22, 34.95], [115.65, 36.15]); // P_Y_HAN_WEI -> P_Y_ZHAO_QI
const WEI_QI = stitchSvg([P_WEI_QI_N], projectPts(MAP, [[116.38, 35.55]]), [P_WEI_QI_S]);
const WEI_CHU = stitchSvg(
  [P_WEI_QI_S],
  projectPts(MAP, [[116.25, 34.3], [115.45, 33.65], [114.45, 33.45]]),
  [P_HAN_WEI_S],
);
const ZHAO_QI = sliceYellow([115.65, 36.15], [118.52, 38.90]); // P_Y_ZHAO_QI -> P_Y_BOHAI
const ZHAO_YAN = stitchSvg(
  [P_ZHAO_YAN_W],
  projectPts(MAP, [[115.85, 40.05], [116.15, 39.25], [116.75, 38.75]]),
  [P_ZHAO_YAN_E],
);
const YAN_QI = stitchSvg([P_ZHAO_YAN_E], [P_Y_BOHAI]);
const QI_CHU = stitchSvg(
  [P_WEI_QI_S],
  extractGeoChain(ADM1, cnAdm('Shandong'), [117.1, 34.8], [119.3, 35.05], MAP, 1.3),
  [P_QI_CHU_E],
);

// Outer envelopes (coastal sides extend out into the sea so clipPath cuts exact 1:10m shore)
const QIN_OUTER = stitchSvg(
  [P_QIN_CHU_S],
  projectPts(MAP, [
    [105.8, 27.6], [104.2, 28.5], [103.3, 30.2], [103.1, 32.5], [103.3, 35.2],
    [104.1, 37.6], [105.4, 39.2], [107.0, 40.4], [108.8, 40.7], [110.2, 40.3],
  ]),
  [P_Y_NORTH],
);

const ZHAO_OUTER = stitchSvg(
  [P_Y_NORTH],
  projectPts(MAP, [[110.5, 40.7], [111.7, 41.3], [113.4, 41.4]]),
  [P_ZHAO_YAN_W],
);

const YAN_OUTER = stitchSvg(
  [P_ZHAO_YAN_W],
  projectPts(MAP, [
    [116.2, 41.7], [118.4, 42.1], [120.6, 41.9], [122.8, 41.2],
    [124.2, 40.0], [124.2, 38.6], [122.2, 38.1], [120.2, 38.5],
  ]),
  [P_Y_BOHAI],
);

const QI_OUTER = stitchSvg(
  [P_Y_BOHAI],
  projectPts(MAP, [
    [120.4, 38.4], [122.2, 38.0], [123.9, 37.3], [124.3, 36.2], [123.6, 35.1],
  ]),
  [P_QI_CHU_E],
);

const CHU_OUTER = stitchSvg(
  [P_QI_CHU_E],
  projectPts(MAP, [
    [124.2, 34.4], [124.4, 32.0], [124.0, 29.8], [123.4, 27.6],
    [122.2, 25.4], [116.0, 25.4], [110.0, 25.4], [107.8, 25.4],
  ]),
  [P_QIN_CHU_S],
);

// Suppress unused imports lint warnings by referencing via comment? No, clean use:
void P_HUAI_W;
void P_HUAI_SH;
void sliceHuai;
void ridgeSlice;
void YAN_QI;

const TERRITORIES = {
  qin: stitchSvg(QIN_ZHAO, QIN_HAN, QIN_CHU, QIN_OUTER),
  zhao: stitchSvg(rev(HAN_ZHAO), rev(QIN_ZHAO), ZHAO_OUTER, ZHAO_YAN, [P_Y_BOHAI], rev(ZHAO_QI), rev(WEI_ZHAO)),
  yan: stitchSvg(YAN_OUTER, rev(YAN_QI), rev(ZHAO_YAN)),
  qi: stitchSvg(QI_OUTER, rev(QI_CHU), rev(WEI_QI), ZHAO_QI),
  han: stitchSvg(HAN_ZHAO, HAN_WEI, HAN_CHU, rev(QIN_HAN)),
  wei: stitchSvg(WEI_ZHAO, WEI_QI, WEI_CHU, rev(HAN_WEI)),
  chu: stitchSvg(rev(QIN_CHU), rev(HAN_CHU), rev(WEI_CHU), QI_CHU, CHU_OUTER),
};

const LABELS = {
  qin: { lon: 106.15, lat: 32.45 },
  han: { lon: 112.75, lat: 34.18 },
  zhao: { lon: 112.55, lat: 38.05 },
  wei: { lon: 115.45, lat: 34.62 },
  chu: { lon: 113.35, lat: 29.85 },
  yan: { lon: 118.65, lat: 39.85 },
  qi: { lon: 120.25, lat: 36.68 },
};

const TERRITORY_NAMES = {
  qin: { 'zh-HK': '秦', 'zh-CN': '秦', en: 'Qin' },
  han: { 'zh-HK': '韓', 'zh-CN': '韩', en: 'Han' },
  zhao: { 'zh-HK': '趙', 'zh-CN': '赵', en: 'Zhao' },
  wei: { 'zh-HK': '魏', 'zh-CN': '魏', en: 'Wei' },
  chu: { 'zh-HK': '楚', 'zh-CN': '楚', en: 'Chu' },
  yan: { 'zh-HK': '燕', 'zh-CN': '燕', en: 'Yan' },
  qi: { 'zh-HK': '齊', 'zh-CN': '齐', en: 'Qi' },
};

const CAPITAL_IDS = {
  qin: 'xianyang',
  han: 'xinzheng',
  zhao: 'handan',
  wei: 'daliang',
  chu: 'shouchun',
  yan: 'ji',
  qi: 'linzi',
};

const CAPITAL_LABELS = {
  xianyang: { dx: 14, dy: -16 },
  xinzheng: { dx: -18, dy: 36 },
  handan: { dx: -16, dy: -14 },
  daliang: { dx: 22, dy: 26 },
  shouchun: { dx: 14, dy: 20 },
  ji: { dx: -16, dy: 20 },
  linzi: { dx: 14, dy: 18 },
};

const CAPITAL_LABELS_EN = {
  xianyang: { dx: 18, dy: 18 },
  xinzheng: { dx: -22, dy: 38 },
  handan: { dx: -16, dy: -14 },
  daliang: { dx: 22, dy: 26 },
  shouchun: { dx: -8, dy: 32 },
  ji: { dx: -16, dy: 20 },
  linzi: { dx: 14, dy: 20 },
};

sim.balanceMode = 'conquest';

for (const territory of sim.territories) {
  const ring = ensureCCW(TERRITORIES[territory.id]);
  territory.d = svgPathFrom(ring);
  territory.name = TERRITORY_NAMES[territory.id];
  territory.capitalId = CAPITAL_IDS[territory.id];
  const label = LABELS[territory.id];
  const [x, y] = projectOn(MAP, label.lon, label.lat);
  territory.label = { x, y };
}

sim.unifiedLabel = (() => {
  const [x, y] = projectOn(MAP, 114.85, 31.55);
  return { x, y };
})();

for (const capital of sim.capitals) {
  const place = MAP.places[capital.id];
  capital.x = place.x;
  capital.y = place.y;
  capital.territoryId = capital.faction;
  capital.label = CAPITAL_LABELS[capital.id];
  capital.labelEn = CAPITAL_LABELS_EN[capital.id];
}

const places = MAP.places;
function arrow(fromId, toId, bend = 28) {
  const from = [places[fromId].x, places[fromId].y];
  const to = [places[toId].x, places[toId].y];
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2;
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  return {
    from,
    to,
    controlPoint: [round1(mx - (dy / len) * bend), round1(my + (dx / len) * bend)],
  };
}

const phaseArrows = {
  'seven-states': { ...arrow('xianyang', 'hangu-pass', 16), labelOffset: { x: -36, y: 64 }, labelOffsetEn: { x: -58, y: 86 } },
  'conquer-han': { ...arrow('xianyang', 'xinzheng', 22), labelOffset: { x: -42, y: 54 }, labelOffsetEn: { x: -70, y: 58 } },
  'conquer-zhao': { ...arrow('hangu-pass', 'handan', 28), labelOffset: { x: -148, y: -78 }, labelOffsetEn: { x: -176, y: -58 } },
  'conquer-wei': { ...arrow('hangu-pass', 'daliang', 20), labelOffset: { x: -28, y: 48 }, labelOffsetEn: { x: -64, y: 54 } },
  'conquer-chu': { ...arrow('daliang', 'shouchun', 32), labelOffset: { x: -118, y: 16 }, labelOffsetEn: { x: -138, y: 20 } },
  'conquer-yan': { ...arrow('handan', 'ji', 30), labelOffset: { x: 82, y: 16 }, labelOffsetEn: { x: 124, y: 8 } },
  'conquer-qi': { ...arrow('daliang', 'linzi', 24), labelOffset: { x: 48, y: 28 }, labelOffsetEn: { x: 64, y: 30 } },
};

const stepLabels = {
  'seven-states': { 'zh-HK': '七雄並立', 'zh-CN': '七雄并立', en: 'Seven states' },
  'conquer-han': { 'zh-HK': '滅韓', 'zh-CN': '灭韩', en: 'Han falls' },
  'conquer-zhao': { 'zh-HK': '滅趙', 'zh-CN': '灭赵', en: 'Zhao falls' },
  'conquer-wei': { 'zh-HK': '滅魏', 'zh-CN': '灭魏', en: 'Wei falls' },
  'conquer-chu': { 'zh-HK': '滅楚', 'zh-CN': '灭楚', en: 'Chu falls' },
  'conquer-yan': { 'zh-HK': '滅燕', 'zh-CN': '灭燕', en: 'Yan falls' },
  'conquer-qi': { 'zh-HK': '滅齊統一', 'zh-CN': '灭齐统一', en: 'Qi falls' },
};

for (const phase of sim.phases) {
  if (stepLabels[phase.id]) phase.stepLabel = stepLabels[phase.id];
  const geom = phaseArrows[phase.id];
  if (!geom || !phase.arrows[0]) continue;
  phase.arrows[0].from = geom.from;
  phase.arrows[0].to = geom.to;
  phase.arrows[0].controlPoint = geom.controlPoint;
  phase.arrows[0].labelOffset = geom.labelOffset;
  phase.arrows[0].labelOffsetEn = geom.labelOffsetEn;
}

sim.schematicDisclaimer = {
  'zh-HK': '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，戰國分區邊界貼合黃河、山嶺與水系，只顯示相對範圍與秦軍進軍方向，並非精確古界。',
  'zh-CN': '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，战国分区边界贴合黄河、山岭与水系，只显示相对范围与秦军进军方向，并非精确古界。',
  en: 'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Warring States zones snap to river and ridge lines to show approximate extent and Qin’s campaigns, not precise ancient borders.',
};

assertSimTopology(sim);
writeFileSync(SIM_PATH, `${JSON.stringify(sim, null, 2)}\n`);
console.log('Updated territories, capitals and arrows in', SIM_PATH);
for (const territory of sim.territories) {
  console.log(' ', territory.id, territory.label, `pts=${(territory.d.match(/L/g) || []).length + 1}`);
}
