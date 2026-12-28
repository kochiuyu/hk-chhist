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

function pathFrom(points) {
  const projected = points.map(([lon, lat]) => project(lon, lat));
  return `M${projected[0][0]} ${projected[0][1]}${projected.slice(1).map(([x, y]) => `L${x} ${y}`).join('')}Z`;
}

/**
 * Approximate late-Warring-States extents. Neighboring rings share vertices so
 * the fills abut, and coastal rings run into the sea so the land clip can cut a
 * sharp shore. Yan includes the Liaodong peninsula and the west shore of Bohai;
 * Korea stays outside the seven states.
 */
const TERRITORIES = {
  qin: [
    [98.4, 44.4], [111.55, 44.4], [111.42, 40.55], [111.22, 37.65],
    [111.05, 35.55], [110.92, 34.62], [110.42, 33.62], [109.62, 32.55],
    [108.85, 31.15], [108.15, 29.25], [107.45, 27.15], [106.7, 24.4],
    [98.4, 24.4],
  ],
  zhao: [
    [111.42, 40.55], [111.55, 44.4], [115.25, 44.4], [115.55, 41.15],
    [116.15, 40.05], [116.45, 39.05], [116.55, 38.15], [116.62, 36.95],
    [116.05, 35.85], [114.75, 35.42], [114.15, 35.28], [113.25, 35.48],
    [111.05, 35.55], [111.18, 37.45], [111.32, 39.05],
  ],
  yan: [
    [115.25, 44.4], [125.15, 44.4], [125.15, 40.25], [123.85, 38.55],
    [122.55, 38.05], [121.15, 38.02], [120.05, 38.72], [119.05, 39.02],
    [118.05, 38.92], [117.25, 38.48], [116.55, 38.15], [116.45, 39.05],
    [116.15, 40.05], [115.55, 41.15],
  ],
  qi: [
    [116.55, 38.15], [117.25, 38.48], [118.55, 38.62], [120.15, 38.38],
    [121.65, 38.12], [123.05, 37.48], [123.85, 36.45], [123.65, 35.22],
    [122.45, 34.98], [121.25, 35.28], [120.15, 35.52], [119.05, 35.22],
    [117.95, 35.02], [117.25, 35.15], [116.85, 35.55], [116.05, 35.85],
    [116.62, 36.95],
  ],
  han: [
    [111.05, 35.55], [113.25, 35.48], [114.15, 35.28], [114.18, 34.22],
    [113.55, 33.62], [112.35, 33.42], [111.15, 33.72], [110.42, 33.62],
    [110.92, 34.62],
  ],
  wei: [
    [114.15, 35.28], [114.75, 35.42], [116.05, 35.85], [116.85, 35.55],
    [117.25, 35.15], [117.05, 34.55], [116.35, 34.15], [115.65, 34.05],
    [114.45, 33.95], [113.55, 33.62], [114.18, 34.22],
  ],
  chu: [
    [106.7, 24.4], [107.45, 27.15], [108.15, 29.25], [108.85, 31.15],
    [109.62, 32.55], [110.42, 33.62], [111.15, 33.72], [112.35, 33.42],
    [113.55, 33.62], [114.45, 33.95], [115.65, 34.05], [116.35, 34.15],
    [117.05, 34.55], [117.25, 35.15], [117.95, 35.02], [119.05, 35.22],
    [120.15, 35.52], [121.25, 35.28], [122.45, 34.98], [123.75, 34.35],
    [123.85, 32.15], [123.55, 30.55], [123.25, 28.35], [122.35, 26.15],
    [121.15, 24.4],
  ],
};

const LABELS = {
  qin: { x: 168, y: 336 },
  han: { x: 464, y: 350 },
  zhao: { lon: 112.55, lat: 38.95 },
  wei: { lon: 115.55, lat: 34.72 },
  chu: { lon: 111.55, lat: 29.35 },
  yan: { lon: 119.35, lat: 41.35 },
  qi: { lon: 121.25, lat: 36.92 },
};

const CAPITAL_LABELS = {
  xianyang: { dx: -18, dy: -14 },
  xinzheng: { dx: -16, dy: 42 },
  handan: { dx: -16, dy: -14 },
  daliang: { dx: 28, dy: 28 },
  shouchun: { dx: 16, dy: 20 },
  ji: { dx: -18, dy: 20 },
  linzi: { dx: 16, dy: 18 },
};

const CAPITAL_LABELS_EN = {
  xianyang: { dx: -18, dy: 22 },
  xinzheng: { dx: -24, dy: 42 },
  handan: { dx: -18, dy: -14 },
  daliang: { dx: 28, dy: 28 },
  shouchun: { dx: -6, dy: 34 },
  ji: { dx: -18, dy: 20 },
  linzi: { dx: 16, dy: 20 },
};

for (const territory of sim.territories) {
  const ring = TERRITORIES[territory.id];
  territory.d = pathFrom(ring);
  const label = LABELS[territory.id];
  if (label.x != null && label.y != null) {
    territory.label = { x: label.x, y: label.y };
  } else {
    const [x, y] = project(label.lon, label.lat);
    territory.label = { x, y };
  }
}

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
  'seven-states': { ...arrow('xianyang', 'hangu-pass', 18), labelOffset: { x: -62, y: 48 }, labelOffsetEn: { x: -108, y: 74 } },
  'conquer-han': { ...arrow('xianyang', 'xinzheng', 24), labelOffset: { x: -48, y: 58 }, labelOffsetEn: { x: -78, y: 62 } },
  'conquer-zhao': { ...arrow('hangu-pass', 'handan', 30), labelOffset: { x: -160, y: -88 }, labelOffsetEn: { x: -160, y: -88 } },
  'conquer-wei': { ...arrow('hangu-pass', 'daliang', 22), labelOffset: { x: -36, y: 50 }, labelOffsetEn: { x: -72, y: 56 } },
  'conquer-chu': { ...arrow('daliang', 'shouchun', 34), labelOffset: { x: -128, y: 18 }, labelOffsetEn: { x: -148, y: 22 } },
  'conquer-yan': { ...arrow('handan', 'ji', 32), labelOffset: { x: 88, y: 18 }, labelOffsetEn: { x: 136, y: 6 } },
  'conquer-qi': { ...arrow('daliang', 'linzi', 30), labelOffset: { x: -16, y: 70 }, labelOffsetEn: { x: -20, y: 74 } },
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
  console.log(territory.id, territory.label, territory.d.slice(0, 48));
}
