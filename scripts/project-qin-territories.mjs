#!/usr/bin/env node
/**
 * Project Warring States territory polygons and campaign geometry into the
 * same Albers space as china-base-map.json.
 *
 * Usage: node scripts/project-qin-territories.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MAP = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/china-base-map.json'), 'utf8'));
const SIM_PATH = join(ROOT, 'src/data/s1/simulations/qin-unification-war.json');
const sim = JSON.parse(readFileSync(SIM_PATH, 'utf8'));

function rad(deg) { return (deg * Math.PI) / 180; }
function round1(n) { return Math.round(n * 10) / 10; }

function project(lon, lat) {
  const { lon0, lat0, standardParallels, fit } = MAP.projection;
  const [lat1, lat2] = standardParallels;
  const phi = rad(lat);
  const phi0 = rad(lat0);
  const phi1 = rad(lat1);
  const phi2 = rad(lat2);
  const n = (Math.sin(phi1) + Math.sin(phi2)) / 2;
  const c = Math.cos(phi1) ** 2 + 2 * n * Math.sin(phi1);
  const rho0 = Math.sqrt(c - 2 * n * Math.sin(phi0)) / n;
  const rho = Math.sqrt(Math.max(0, c - 2 * n * Math.sin(phi))) / n;
  const theta = n * rad(lon - lon0);
  const x = rho * Math.sin(theta);
  const y = rho0 - rho * Math.cos(theta);
  return [round1(fit.ox + (x - fit.minX) * fit.scale), round1(fit.oy + (fit.maxY - y) * fit.scale)];
}

function densify(points, step = 0.28) {
  const out = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.round(dist / step));
    for (let k = 1; k <= n; k++) {
      const t = k / n;
      out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
    }
  }
  return out;
}

function pathFrom(points) {
  const projected = densify(points.map(([lon, lat]) => project(lon, lat)), 7.5);
  return `M${projected[0][0]} ${projected[0][1]}${projected.slice(1).map(([x, y]) => `L${round1(x)} ${round1(y)}`).join('')}Z`;
}

/**
 * Late Warring States extents. Neighboring rings share vertices so fills abut.
 * Coastal rings run into the sea so the land clip can cut a sharp shore.
 * Outer frontiers stay inside the seven states, leaving parchment land beyond.
 */
const QIN_ZHAO = [[110.62, 38.15], [110.78, 37.05], [110.88, 36.05], [111.22, 35.48]];
const QIN_HAN = [[111.22, 35.48], [110.92, 34.63], [110.42, 33.68]];
const QIN_CHU = [[110.42, 33.68], [109.58, 32.55], [108.92, 31.25], [108.48, 29.85], [107.95, 28.45]];
const HAN_ZHAO = [[111.22, 35.48], [112.45, 35.42], [113.35, 35.52], [114.18, 35.32]];
const HAN_WEI = [[114.18, 35.32], [114.22, 34.28], [113.58, 33.68]];
const HAN_CHU = [[113.58, 33.68], [112.35, 33.42], [111.22, 33.58], [110.42, 33.68]];
const WEI_ZHAO = [[114.18, 35.32], [114.85, 35.48], [116.08, 35.88]];
const WEI_QI = [[116.08, 35.88], [116.62, 35.52], [117.05, 35.12]];
const WEI_CHU = [[117.05, 35.12], [116.48, 34.42], [115.62, 34.02], [114.48, 33.85], [113.58, 33.68]];
const ZHAO_YAN = [[116.52, 38.22], [116.38, 39.22], [115.95, 40.18], [115.35, 41.02]];
const ZHAO_QI = [[116.08, 35.88], [116.58, 36.95], [116.52, 38.22]];
const YAN_QI = [[116.52, 38.22], [117.42, 38.48], [118.55, 38.58]];
const QI_CHU = [[117.05, 35.12], [118.05, 34.98], [119.25, 35.18], [120.45, 35.38], [121.55, 35.12]];

const TERRITORIES = {
  qin: [
    [104.05, 37.55], [105.15, 39.15], [106.55, 40.15], [108.05, 40.55],
    [109.35, 40.45], [110.15, 39.55], [110.35, 38.45], ...QIN_ZHAO, ...QIN_HAN.slice(1), ...QIN_CHU.slice(1),
    [106.85, 28.15], [105.45, 28.25], [104.25, 28.75], [103.55, 29.95],
    [103.42, 31.55], [103.55, 33.45], [103.72, 35.55],
  ],
  zhao: [
    ...QIN_ZHAO.slice().reverse(),
    [110.35, 38.45], [110.15, 39.55], [110.55, 40.65], [111.55, 41.25],
    [113.05, 41.45], [114.25, 41.42], [115.35, 41.02], ...ZHAO_YAN.slice(1).reverse(),
    ...ZHAO_QI.slice().reverse().slice(1),
    ...WEI_ZHAO.slice().reverse().slice(1),
    ...HAN_ZHAO.slice().reverse().slice(1),
  ],
  yan: [
    [115.35, 41.02], [116.55, 41.55], [118.15, 41.85], [119.85, 41.75],
    [121.55, 41.35], [123.15, 40.55], [123.85, 39.55], [123.55, 38.55],
    [122.45, 38.05], [121.15, 38.02], [120.05, 38.72], [119.05, 39.02],
    [118.55, 38.58], ...YAN_QI.slice().reverse().slice(1),
    ...ZHAO_YAN.slice().reverse().slice(1),
  ],
  qi: [
    ...YAN_QI,
    [120.15, 38.42], [121.65, 38.12], [123.15, 37.42], [123.85, 36.35],
    [123.55, 35.15], [122.35, 34.85], [121.55, 35.12], ...QI_CHU.slice().reverse().slice(1),
    ...WEI_QI.slice().reverse().slice(1),
    ...ZHAO_QI.slice(1),
  ],
  han: [
    ...HAN_ZHAO, ...HAN_WEI.slice(1), ...HAN_CHU.slice(1), ...QIN_HAN.slice().reverse().slice(1),
  ],
  wei: [
    ...WEI_ZHAO, ...WEI_QI.slice(1), ...WEI_CHU.slice(1), ...HAN_WEI.slice().reverse().slice(1),
  ],
  chu: [
    ...QIN_CHU.slice().reverse(),
    ...HAN_CHU.slice().reverse().slice(1),
    ...WEI_CHU.slice().reverse().slice(1),
    ...QI_CHU.slice(1),
    [123.55, 34.25], [123.75, 32.15], [123.45, 30.35], [123.05, 28.45],
    [122.25, 27.35], [120.85, 26.75], [118.85, 26.55], [116.55, 26.65],
    [114.15, 26.85], [111.75, 27.05], [109.55, 27.45], [108.15, 27.95],
    [107.95, 28.45],
  ],
};

const LABELS = {
  qin: { lon: 106.15, lat: 32.45 },
  han: { lon: 112.75, lat: 34.22 },
  zhao: { lon: 112.55, lat: 38.05 },
  wei: { lon: 115.55, lat: 34.68 },
  chu: { lon: 113.35, lat: 29.95 },
  yan: { lon: 118.55, lat: 39.72 },
  qi: { lon: 120.35, lat: 36.72 },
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

for (const territory of sim.territories) {
  const ring = TERRITORIES[territory.id];
  territory.d = pathFrom(ring);
  const label = LABELS[territory.id];
  const [x, y] = project(label.lon, label.lat);
  territory.label = { x, y };
}

sim.unifiedLabel = (() => {
  const [x, y] = project(114.85, 31.55);
  return { x, y };
})();

for (const capital of sim.capitals) {
  const place = MAP.places[capital.id];
  capital.x = place.x;
  capital.y = place.y;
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
  'conquer-qi': { ...arrow('daliang', 'linzi', 28), labelOffset: { x: 36, y: 78 }, labelOffsetEn: { x: 42, y: 82 } },
};

for (const phase of sim.phases) {
  const geom = phaseArrows[phase.id];
  if (!geom || !phase.arrows[0]) continue;
  phase.arrows[0].from = geom.from;
  phase.arrows[0].to = geom.to;
  phase.arrows[0].controlPoint = geom.controlPoint;
  phase.arrows[0].labelOffset = geom.labelOffset;
  phase.arrows[0].labelOffsetEn = geom.labelOffsetEn;
}

sim.schematicDisclaimer = {
  'zh-HK': '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，戰國疆域只顯示相對範圍與秦軍進軍方向，並非精確古界。',
  'zh-CN': '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，战国疆域只显示相对范围与秦军进军方向，并非精确古界。',
  en: 'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Warring States territories show approximate relative extent and Qin’s campaigns, not precise ancient borders.',
};

writeFileSync(SIM_PATH, `${JSON.stringify(sim, null, 2)}\n`);
console.log('Updated territories, capitals and arrows in', SIM_PATH);
for (const territory of sim.territories) {
  console.log(territory.id, territory.label, territory.d.slice(0, 56));
}
console.log('unifiedLabel', sim.unifiedLabel);
