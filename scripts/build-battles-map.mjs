#!/usr/bin/env node
/**
 * Build the Major Battles atlas base map from Natural Earth 1:10m.
 * Same Albers parameters as the Eurasia silk-road map, with the frame
 * extended north of 雅克薩 (53.39°N) so the landmass is not clipped by a
 * straight horizontal line.
 *
 * Usage: node scripts/build-battles-map.mjs
 * Writes: src/data/battles-base-map.json
 */
import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, 'scripts/.cache/natural-earth');
const WIDTH = 960;
const HEIGHT = 720;
const VIEW = { x0: 0, y0: 0, x1: WIDTH, y1: HEIGHT };

const SOURCES = {
  land: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_land.geojson',
  coastline: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_coastline.geojson',
  rivers: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_rivers_lake_centerlines.geojson',
  lakes: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_lakes.geojson',
};

function rad(deg) { return (deg * Math.PI) / 180; }
function round1(n) { return Math.round(n * 10) / 10; }
function loc(zhHK, zhCN, en) { return { 'zh-HK': zhHK, 'zh-CN': zhCN, en }; }

function albersRaw(lon, lat, lon0, lat0, lat1, lat2) {
  const phi = rad(lat);
  const phi0 = rad(lat0);
  const phi1 = rad(lat1);
  const phi2 = rad(lat2);
  const n = (Math.sin(phi1) + Math.sin(phi2)) / 2;
  const c = Math.cos(phi1) ** 2 + 2 * n * Math.sin(phi1);
  const rho0 = Math.sqrt(c - 2 * n * Math.sin(phi0)) / n;
  const rho = Math.sqrt(Math.max(0, c - 2 * n * Math.sin(phi))) / n;
  const theta = n * rad(lon - lon0);
  return [rho * Math.sin(theta), rho0 - rho * Math.cos(theta)];
}

function makeProjection(spec) {
  const { lon0, lat0, lat1, lat2, frame } = spec;
  const samples = [];
  for (let lon = frame.lon0; lon <= frame.lon1; lon += 0.5) {
    samples.push(albersRaw(lon, frame.lat0, lon0, lat0, lat1, lat2));
    samples.push(albersRaw(lon, frame.lat1, lon0, lat0, lat1, lat2));
  }
  for (let lat = frame.lat0; lat <= frame.lat1; lat += 0.5) {
    samples.push(albersRaw(frame.lon0, lat, lon0, lat0, lat1, lat2));
    samples.push(albersRaw(frame.lon1, lat, lon0, lat0, lat1, lat2));
  }
  const xs = samples.map((p) => p[0]);
  const ys = samples.map((p) => p[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const scale = Math.min(WIDTH / (maxX - minX), HEIGHT / (maxY - minY)) * (spec.fitScale ?? 0.96);
  const ox = (WIDTH - (maxX - minX) * scale) / 2;
  const oy = (HEIGHT - (maxY - minY) * scale) / 2;
  return {
    lon0, lat0, lat1, lat2, scale, minX, maxY, ox, oy, frame,
    project(lon, lat) {
      const [x, y] = albersRaw(lon, lat, lon0, lat0, lat1, lat2);
      return [ox + (x - minX) * scale, oy + (maxY - y) * scale];
    },
  };
}

async function loadGeojson(name, url) {
  mkdirSync(CACHE, { recursive: true });
  const path = join(CACHE, `${name}.geojson`);
  if (!existsSync(path)) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to download ${url}: ${response.status}`);
    writeFileSync(path, Buffer.from(await response.arrayBuffer()));
  }
  return JSON.parse(readFileSync(path, 'utf8'));
}

function openRing(ring) {
  if (ring.length > 1) {
    const a = ring[0];
    const b = ring[ring.length - 1];
    if (a[0] === b[0] && a[1] === b[1]) return ring.slice(0, -1);
  }
  return ring.slice();
}

function inExpandedFrame(lon, lat, frame, pad = 1.6) {
  return lon >= frame.lon0 - pad && lon <= frame.lon1 + pad && lat >= frame.lat0 - pad && lat <= frame.lat1 + pad;
}

function clipLineLonLat(points, frame, pad = 0.4) {
  const lon0 = frame.lon0 - pad;
  const lon1 = frame.lon1 + pad;
  const lat0 = frame.lat0 - pad;
  const lat1 = frame.lat1 + pad;
  const out = [];
  let current = [];
  const inside = (p) => p[0] >= lon0 && p[0] <= lon1 && p[1] >= lat0 && p[1] <= lat1;
  const intersect = (a, b) => {
    let t0 = 0;
    let t1 = 1;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const checks = [[-dx, a[0] - lon0], [dx, lon1 - a[0]], [-dy, a[1] - lat0], [dy, lat1 - a[1]]];
    for (const [p, q] of checks) {
      if (p === 0) {
        if (q < 0) return null;
      } else {
        const r = q / p;
        if (p < 0) {
          if (r > t1) return null;
          if (r > t0) t0 = r;
        } else {
          if (r < t0) return null;
          if (r < t1) t1 = r;
        }
      }
    }
    return [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy]];
  };
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const hit = intersect(a, b);
    if (!hit) {
      if (current.length > 1) out.push(current);
      current = [];
      continue;
    }
    const [p, q] = hit;
    if (!current.length) current.push(p);
    else {
      const last = current[current.length - 1];
      if (Math.hypot(last[0] - p[0], last[1] - p[1]) > 1e-6) {
        if (current.length > 1) out.push(current);
        current = [p];
      }
    }
    current.push(q);
    if (!inside(b)) {
      if (current.length > 1) out.push(current);
      current = [];
    }
  }
  if (current.length > 1) out.push(current);
  return out;
}

function sutherlandHodgman(ring, inside, intersect) {
  let output = openRing(ring);
  const edges = inside;
  for (let e = 0; e < edges.length; e++) {
    const isInside = edges[e];
    const cross = intersect[e];
    const input = output;
    output = [];
    if (!input.length) break;
    let prev = input[input.length - 1];
    for (const curr of input) {
      const currIn = isInside(curr);
      const prevIn = isInside(prev);
      if (currIn) {
        if (!prevIn) output.push(cross(prev, curr));
        output.push(curr);
      } else if (prevIn) {
        output.push(cross(prev, curr));
      }
      prev = curr;
    }
  }
  return output;
}

function clipRingLonLat(ring, frame, pad = 1.2) {
  const lon0 = frame.lon0 - pad;
  const lon1 = frame.lon1 + pad;
  const lat0 = frame.lat0 - pad;
  const lat1 = frame.lat1 + pad;
  return sutherlandHodgman(
    ring,
    [(p) => p[0] >= lon0, (p) => p[0] <= lon1, (p) => p[1] >= lat0, (p) => p[1] <= lat1],
    [
      (a, b) => [lon0, a[1] + ((lon0 - a[0]) / ((b[0] - a[0]) || 1e-12)) * (b[1] - a[1])],
      (a, b) => [lon1, a[1] + ((lon1 - a[0]) / ((b[0] - a[0]) || 1e-12)) * (b[1] - a[1])],
      (a, b) => [a[0] + ((lat0 - a[1]) / ((b[1] - a[1]) || 1e-12)) * (b[0] - a[0]), lat0],
      (a, b) => [a[0] + ((lat1 - a[1]) / ((b[1] - a[1]) || 1e-12)) * (b[0] - a[0]), lat1],
    ],
  );
}

function clipRingView(ring) {
  return sutherlandHodgman(
    ring,
    [(p) => p[0] >= VIEW.x0, (p) => p[0] <= VIEW.x1, (p) => p[1] >= VIEW.y0, (p) => p[1] <= VIEW.y1],
    [
      (a, b) => [VIEW.x0, a[1] + ((VIEW.x0 - a[0]) / ((b[0] - a[0]) || 1e-12)) * (b[1] - a[1])],
      (a, b) => [VIEW.x1, a[1] + ((VIEW.x1 - a[0]) / ((b[0] - a[0]) || 1e-12)) * (b[1] - a[1])],
      (a, b) => [a[0] + ((VIEW.y0 - a[1]) / ((b[1] - a[1]) || 1e-12)) * (b[0] - a[0]), VIEW.y0],
      (a, b) => [a[0] + ((VIEW.y1 - a[1]) / ((b[1] - a[1]) || 1e-12)) * (b[0] - a[0]), VIEW.y1],
    ],
  );
}

function liangBarskyView(points) {
  const out = [];
  let current = [];
  const x0 = VIEW.x0 - 2;
  const y0 = VIEW.y0 - 2;
  const x1 = VIEW.x1 + 2;
  const y1 = VIEW.y1 + 2;
  const inside = (p) => p[0] >= x0 && p[0] <= x1 && p[1] >= y0 && p[1] <= y1;
  const intersect = (a, b) => {
    let t0 = 0;
    let t1 = 1;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const checks = [[-dx, a[0] - x0], [dx, x1 - a[0]], [-dy, a[1] - y0], [dy, y1 - a[1]]];
    for (const [p, q] of checks) {
      if (p === 0) {
        if (q < 0) return null;
      } else {
        const r = q / p;
        if (p < 0) {
          if (r > t1) return null;
          if (r > t0) t0 = r;
        } else {
          if (r < t0) return null;
          if (r < t1) t1 = r;
        }
      }
    }
    return [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy]];
  };
  for (let i = 0; i < points.length - 1; i++) {
    const hit = intersect(points[i], points[i + 1]);
    if (!hit) {
      if (current.length > 1) out.push(current);
      current = [];
      continue;
    }
    const [p, q] = hit;
    if (!current.length) current.push(p);
    else if (Math.hypot(current[current.length - 1][0] - p[0], current[current.length - 1][1] - p[1]) > 0.2) {
      if (current.length > 1) out.push(current);
      current = [p];
    }
    current.push(q);
    if (!inside(points[i + 1])) {
      if (current.length > 1) out.push(current);
      current = [];
    }
  }
  if (current.length > 1) out.push(current);
  return out;
}

function douglasPeucker(points, tolerance) {
  if (points.length <= 2) return points;
  let maxDist = 0;
  let index = 0;
  const [ax, ay] = points[0];
  const [bx, by] = points[points.length - 1];
  const dx = bx - ax;
  const dy = by - ay;
  const denom = Math.hypot(dx, dy) || 1;
  for (let i = 1; i < points.length - 1; i++) {
    const dist = Math.abs(dy * points[i][0] - dx * points[i][1] + bx * ay - by * ax) / denom;
    if (dist > maxDist) {
      maxDist = dist;
      index = i;
    }
  }
  if (maxDist > tolerance) {
    const left = douglasPeucker(points.slice(0, index + 1), tolerance);
    const right = douglasPeucker(points.slice(index), tolerance);
    return left.slice(0, -1).concat(right);
  }
  return [points[0], points[points.length - 1]];
}

function pathFromPoints(points, close = false) {
  if (points.length < 2) return '';
  const cmds = [`M${round1(points[0][0])} ${round1(points[0][1])}`];
  for (let i = 1; i < points.length; i++) cmds.push(`L${round1(points[i][0])} ${round1(points[i][1])}`);
  if (close) cmds.push('Z');
  return cmds.join('');
}

function geometryRings(geometry) {
  if (geometry.type === 'Polygon') return [geometry.coordinates];
  if (geometry.type === 'MultiPolygon') return geometry.coordinates;
  return [];
}

function geometryLines(geometry) {
  if (geometry.type === 'LineString') return [geometry.coordinates];
  if (geometry.type === 'MultiLineString') return geometry.coordinates;
  return [];
}

function stitchProjected(lines) {
  const unused = lines.map((line) => line.map((p) => [p[0], p[1]]));
  const chains = [];
  const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.6;
  while (unused.length) {
    let chain = unused.pop();
    let grew = true;
    while (grew) {
      grew = false;
      for (let i = 0; i < unused.length; i++) {
        const cand = unused[i];
        const head = chain[0];
        const tail = chain[chain.length - 1];
        const cHead = cand[0];
        const cTail = cand[cand.length - 1];
        if (near(tail, cHead)) { chain = chain.concat(cand.slice(1)); unused.splice(i, 1); grew = true; break; }
        if (near(tail, cTail)) { chain = chain.concat(cand.slice(0, -1).reverse()); unused.splice(i, 1); grew = true; break; }
        if (near(head, cTail)) { chain = cand.slice(0, -1).concat(chain); unused.splice(i, 1); grew = true; break; }
        if (near(head, cHead)) { chain = cand.slice(1).reverse().concat(chain); unused.splice(i, 1); grew = true; break; }
      }
    }
    chains.push(chain);
  }
  return chains.sort((a, b) => b.length - a.length);
}

function stitchLines(lines) {
  const unused = lines.map((line) => line.map((p) => [p[0], p[1]]));
  const chains = [];
  while (unused.length) {
    let chain = unused.pop();
    let grew = true;
    while (grew) {
      grew = false;
      for (let i = 0; i < unused.length; i++) {
        const cand = unused[i];
        const head = chain[0];
        const tail = chain[chain.length - 1];
        const cHead = cand[0];
        const cTail = cand[cand.length - 1];
        const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.08;
        if (near(tail, cHead)) { chain = chain.concat(cand.slice(1)); unused.splice(i, 1); grew = true; break; }
        if (near(tail, cTail)) { chain = chain.concat(cand.slice(0, -1).reverse()); unused.splice(i, 1); grew = true; break; }
        if (near(head, cTail)) { chain = cand.slice(0, -1).concat(chain); unused.splice(i, 1); grew = true; break; }
        if (near(head, cHead)) { chain = cand.slice(1).reverse().concat(chain); unused.splice(i, 1); grew = true; break; }
      }
    }
    chains.push(chain);
  }
  return chains.sort((a, b) => b.length - a.length);
}

function collectRiver(features, names, frame, filter) {
  const lines = [];
  for (const feature of features) {
    if (!names.includes(feature.properties?.name)) continue;
    if (feature.properties?.featurecla && feature.properties.featurecla !== 'River' && feature.properties.featurecla !== 'Lake Centerline') continue;
    for (const line of geometryLines(feature.geometry)) {
      if (filter && !line.some(([lon, lat]) => filter(lon, lat))) continue;
      if (line.some(([lon, lat]) => inExpandedFrame(lon, lat, frame, 2))) lines.push(line);
    }
  }
  return stitchLines(lines);
}

function chaikin(points, iterations = 2) {
  let current = points;
  for (let n = 0; n < iterations; n++) {
    if (current.length < 3) return current;
    const next = [current[0]];
    for (let i = 0; i < current.length - 1; i++) {
      const [x0, y0] = current[i];
      const [x1, y1] = current[i + 1];
      next.push([0.75 * x0 + 0.25 * x1, 0.75 * y0 + 0.25 * y1]);
      next.push([0.25 * x0 + 0.75 * x1, 0.25 * y0 + 0.75 * y1]);
    }
    next.push(current[current.length - 1]);
    current = next;
  }
  return current;
}

function smoothRiver(points, projection, tolerance = 0.85) {
  const clipped = clipLineLonLat(points, projection.frame, 0.25);
  const parts = [];
  for (const line of clipped) {
    const projected = line.map(([lon, lat]) => projection.project(lon, lat));
    const visible = liangBarskyView(projected);
    for (const piece of visible) {
      const smoothed = chaikin(douglasPeucker(piece, tolerance), 2);
      if (smoothed.length >= 2) parts.push(smoothed);
    }
  }
  return parts;
}

function labelAlong(points, t = 0.55, offset = [0, -10]) {
  if (!points || points.length < 2) return { x: 0, y: 0, angle: 0 };
  const idx = Math.min(points.length - 2, Math.max(0, Math.floor((points.length - 1) * t)));
  const a = points[idx];
  const b = points[idx + 1];
  let angle = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  if (angle > 90 || angle < -90) angle += 180;
  return { x: round1((a[0] + b[0]) / 2 + offset[0]), y: round1((a[1] + b[1]) / 2 + offset[1]), angle: round1(angle) };
}

function graticule(projection, lonStep, latStep) {
  const { frame } = projection;
  const lines = [];
  const lonStart = Math.ceil(frame.lon0 / lonStep) * lonStep;
  const latStart = Math.ceil(frame.lat0 / latStep) * latStep;
  for (let lon = lonStart; lon <= frame.lon1; lon += lonStep) {
    const pts = [];
    for (let lat = frame.lat0; lat <= frame.lat1; lat += 0.35) pts.push(projection.project(lon, lat));
    for (const piece of liangBarskyView(pts)) lines.push(pathFromPoints(piece));
  }
  for (let lat = latStart; lat <= frame.lat1; lat += latStep) {
    const pts = [];
    for (let lon = frame.lon0; lon <= frame.lon1; lon += 0.35) pts.push(projection.project(lon, lat));
    for (const piece of liangBarskyView(pts)) lines.push(pathFromPoints(piece));
  }
  return lines.join('');
}

function viewFromLonLat(projection, lon0, lat0, lon1, lat1, pad = 18) {
  const corners = [
    projection.project(lon0, lat0),
    projection.project(lon0, lat1),
    projection.project(lon1, lat0),
    projection.project(lon1, lat1),
    projection.project((lon0 + lon1) / 2, lat0),
    projection.project((lon0 + lon1) / 2, lat1),
    projection.project(lon0, (lat0 + lat1) / 2),
    projection.project(lon1, (lat0 + lat1) / 2),
  ];
  const xs = corners.map((p) => p[0]);
  const ys = corners.map((p) => p[1]);
  const x = Math.max(0, Math.min(...xs) - pad);
  const y = Math.max(0, Math.min(...ys) - pad);
  const r = Math.min(WIDTH, Math.max(...xs) + pad);
  const b = Math.min(HEIGHT, Math.max(...ys) + pad);
  return { x: round1(x), y: round1(y), w: round1(r - x), h: round1(b - y) };
}

function projectLabel(projection, lon, lat, nudge = [0, 0]) {
  const [x, y] = projection.project(lon, lat);
  return { x: round1(x + nudge[0]), y: round1(y + nudge[1]) };
}

const SPEC = {
  id: 'battles-atlas',
  frame: { lon0: 50.0, lon1: 145.0, lat0: 4.2, lat1: 56.5 },
  lon0: 96.0,
  lat0: 28.0,
  lat1: 15.0,
  lat2: 40.0,
  fitScale: 0.96,
  landTolerance: 0.32,
  coastTolerance: 0.22,
  lakeTolerance: 0.28,
  gridLon: 10,
  gridLat: 8,
};

const RIVERS = [
  { id: 'yellow-river', name: loc('黃河', '黄河', 'Yellow River'), names: ['Huang'], kind: 'major', labelLonLat: [111.8, 41.2], labelNudge: [8, -12], labelAngle: 12, tolerance: 0.7 },
  { id: 'yangtze-river', name: loc('長江', '长江', 'Yangtze River'), names: ['Chang Jiang', 'Yangtze'], kind: 'major', labelLonLat: [112.4, 30.4], labelNudge: [0, 14], labelAngle: 8, tolerance: 0.7 },
  { id: 'tarim-river', name: loc('塔里木河', '塔里木河', 'Tarim River'), names: ['Tarim'], kind: 'major', labelLonLat: [84.2, 40.6], labelNudge: [0, 12], labelAngle: 4, tolerance: 0.75 },
  {
    id: 'huai-river',
    name: loc('淮河', '淮河', 'Huai River'),
    names: ['Huai'],
    kind: 'major',
    append: [
      [116.76, 32.62], [116.96, 32.69], [117.18, 32.78], [117.56, 32.95],
      [118.08, 33.16], [118.58, 33.34], [119.12, 33.58], [119.72, 33.85], [120.10, 34.02],
    ],
    labelLonLat: [114.6, 32.7],
    labelNudge: [0, -12],
    labelAngle: 6,
    tolerance: 0.7,
  },
  { id: 'pearl-river', name: loc('珠江', '珠江', 'Pearl River'), names: ['Xi', 'Dong', 'Bei'], kind: 'major', labelLonLat: [113.2, 23.05], labelNudge: [10, 12], labelAngle: 8, tolerance: 0.65 },
  { id: 'west-river', name: loc('西江', '西江', 'West River'), names: ['Xi'], kind: 'tributary', labelLonLat: [111.8, 23.2], labelNudge: [-8, -10], labelAngle: 4, tolerance: 0.6 },
  { id: 'wei-river', name: loc('渭水', '渭水', 'Wei River'), names: ['Wei'], kind: 'tributary', labelLonLat: [107.4, 34.55], labelNudge: [0, -10], labelAngle: 4, tolerance: 0.55 },
  {
    id: 'han-river',
    name: loc('漢水', '汉水', 'Han River'),
    names: ['Han'],
    kind: 'tributary',
    filter: (lon, lat) => lon >= 105 && lon <= 116 && lat >= 29 && lat <= 34.2,
    labelLonLat: [112.4, 31.7],
    labelNudge: [-16, 0],
    labelAngle: 70,
    tolerance: 0.55,
  },
  {
    id: 'fei-river',
    name: loc('淝水', '淝水', 'Fei River'),
    points: [[116.65, 31.88], [116.72, 32.06], [116.76, 32.24], [116.80, 32.42], [116.85, 32.58], [116.86, 32.65]],
    kind: 'tributary',
    labelLonLat: [116.72, 32.12],
    labelNudge: [-18, 6],
    labelAngle: 78,
    tolerance: 0.45,
  },
];

const CANAL = {
  id: 'grand-canal',
  name: loc('大運河（示意）', '大运河（示意）', 'Grand Canal (schematic)'),
  points: [
    [116.40, 39.90], [117.20, 39.13], [117.05, 38.05], [116.55, 36.70],
    [116.30, 35.40], [116.85, 34.40], [117.40, 33.55], [118.35, 32.95],
    [119.15, 32.40], [119.45, 31.40], [120.16, 30.25],
  ],
};

async function main() {
  const geo = {
    land: await loadGeojson('ne_10m_land', SOURCES.land),
    coastline: await loadGeojson('ne_10m_coastline', SOURCES.coastline),
    rivers: await loadGeojson('ne_10m_rivers_lake_centerlines', SOURCES.rivers),
    lakes: await loadGeojson('ne_10m_lakes', SOURCES.lakes),
  };
  const projection = makeProjection(SPEC);
  const frame = SPEC.frame;

  const landPaths = [];
  for (const feature of geo.land.features) {
    for (const polygon of geometryRings(feature.geometry)) {
      const outer = clipRingLonLat(polygon[0], frame);
      if (outer.length < 3) continue;
      const projected = clipRingView(outer.map(([lon, lat]) => projection.project(lon, lat)));
      if (projected.length < 3) continue;
      const simplified = douglasPeucker(projected, SPEC.landTolerance);
      if (simplified.length >= 3) landPaths.push(pathFromPoints(simplified, true));
    }
  }

  const coastPieces = [];
  for (const feature of geo.coastline.features) {
    for (const line of geometryLines(feature.geometry)) {
      if (!line.some(([lon, lat]) => inExpandedFrame(lon, lat, frame, 1.2))) continue;
      for (const piece of clipLineLonLat(line, frame, 0.3)) {
        const projected = piece.map(([lon, lat]) => projection.project(lon, lat));
        for (const visible of liangBarskyView(projected)) {
          const simplified = douglasPeucker(visible, SPEC.coastTolerance);
          if (simplified.length >= 2) coastPieces.push(simplified);
        }
      }
    }
  }
  const coastPaths = stitchProjected(coastPieces).map((line) => pathFromPoints(line));

  const lakeNames = new Map([
    ['Qinghai Hu', loc('青海湖', '青海湖', 'Qinghai Lake')],
    ['Dongting Hu', loc('洞庭湖', '洞庭湖', 'Dongting Lake')],
    ['Poyang Hu', loc('鄱陽湖', '鄱阳湖', 'Poyang Lake')],
    ['Chao Hu', loc('巢湖', '巢湖', 'Chao Lake')],
    ['Tai Hu', loc('太湖', '太湖', 'Tai Lake')],
  ]);
  const lakeOffsets = {
    'Qinghai Hu': [-16, -12],
    'Dongting Hu': [18, 14],
    'Poyang Hu': [16, 12],
    'Chao Hu': [12, -10],
    'Tai Hu': [14, 10],
  };
  const lakePaths = [];
  for (const feature of geo.lakes.features) {
    const name = feature.properties.name;
    if (!lakeNames.has(name)) continue;
    for (const polygon of geometryRings(feature.geometry)) {
      const ring = openRing(polygon[0]);
      if (!ring.some(([lon, lat]) => inExpandedFrame(lon, lat, frame, 0.2))) continue;
      const projected = ring.map(([lon, lat]) => projection.project(lon, lat));
      const simplified = douglasPeucker(projected, SPEC.lakeTolerance);
      if (simplified.length >= 3) {
        const [cx, cy] = projected.reduce((acc, p) => [acc[0] + p[0], acc[1] + p[1]], [0, 0]).map((v) => v / projected.length);
        const offset = lakeOffsets[name] ?? [0, 0];
        lakePaths.push({
          id: name,
          d: pathFromPoints(simplified, true),
          label: { x: round1(cx + offset[0]), y: round1(cy + offset[1]) },
          name: lakeNames.get(name),
        });
      }
    }
  }

  const riverOut = RIVERS.map((river) => {
    let chains = [];
    if (river.points) chains = [river.points];
    else {
      chains = collectRiver(geo.rivers.features, river.names, frame, river.filter);
      if (river.append && chains[0]) chains[0] = chains[0].concat(river.append);
    }
    const parts = chains.flatMap((points) => smoothRiver(points, projection, river.tolerance));
    const d = parts.map((part) => pathFromPoints(part)).join('');
    const longest = parts.slice().sort((a, b) => b.length - a.length)[0] ?? [];
    const label = river.labelLonLat
      ? (() => {
        const [x, y] = projection.project(river.labelLonLat[0], river.labelLonLat[1]);
        return { x: round1(x + (river.labelNudge?.[0] ?? 0)), y: round1(y + (river.labelNudge?.[1] ?? 0)), angle: river.labelAngle ?? 0 };
      })()
      : labelAlong(longest, 0.55, [0, -10]);
    return { id: river.id, name: river.name, kind: river.kind, d, label };
  }).filter((river) => river.d);

  const canalParts = smoothRiver(CANAL.points, projection, 0.4);
  const canal = {
    id: CANAL.id,
    name: CANAL.name,
    d: canalParts.map((part) => pathFromPoints(part)).join(''),
    label: projectLabel(projection, 117.1, 36.4, [10, 0]),
  };

  const yaksa = projection.project(123.9, 53.39);
  const northProbe = projection.project(123.9, 55.2);
  if (yaksa[1] < 24) throw new Error(`Yaksa projects too close to the top edge: y=${yaksa[1]}`);
  if (northProbe[1] < 8) throw new Error(`Northern land probe is clipped: y=${northProbe[1]}`);

  const kmA = projection.project(110, 35);
  const kmB = projection.project(111, 35);
  const kmPerUnit = 85.4 / Math.hypot(kmB[0] - kmA[0], kmB[1] - kmA[1]);

  const map = {
    id: SPEC.id,
    kind: 'projected-historical-atlas',
    viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
    width: WIDTH,
    height: HEIGHT,
    schematic: true,
    projection: {
      type: 'albers',
      lon0: projection.lon0,
      lat0: projection.lat0,
      standardParallels: [projection.lat1, projection.lat2],
      frame,
      fit: { scale: projection.scale, minX: projection.minX, maxY: projection.maxY, ox: projection.ox, oy: projection.oy },
      source: 'Natural Earth 1:10m land, coastline, rivers and lakes (public domain)',
      kmPerUnit: Math.round(kmPerUnit * 1000) / 1000,
    },
    disclaimer: loc(
      '戰役地圖：海岸、河流與湖泊按真實地理投影繪製；不繪現代省界或歷史疆界。大運河為示意走向。',
      '战役地图：海岸、河流与湖泊按真实地理投影绘制；不绘现代省界或历史疆界。大运河为示意走向。',
      'Battle atlas: coasts, rivers and lakes use a real geographic projection. Modern province borders and historical frontiers are omitted. The Grand Canal is schematic.',
    ),
    sea: { fill: '#d7e4ea', halo: '#c5d6de' },
    land: {
      d: landPaths.join(''),
      coast: coastPaths.join(''),
      fill: '#f3ead8',
      stroke: '#8a7d68',
    },
    lakes: lakePaths,
    grid: { d: graticule(projection, SPEC.gridLon, SPEC.gridLat), stroke: '#8e8575', opacity: 0.12 },
    rivers: riverOut,
    canal,
    waters: [
      { id: 'south-china-sea', name: loc('南海', '南海', 'South China Sea'), ...projectLabel(projection, 114.2, 16.8) },
      { id: 'east-china-sea', name: loc('東海', '东海', 'East China Sea'), ...projectLabel(projection, 125.4, 28.4) },
      { id: 'yellow-sea', name: loc('黃海', '黄海', 'Yellow Sea'), ...projectLabel(projection, 123.4, 35.2) },
      { id: 'bohai', name: loc('渤海', '渤海', 'Bohai Sea'), ...projectLabel(projection, 119.6, 38.7) },
      { id: 'sea-of-japan', name: loc('日本海', '日本海', 'Sea of Japan'), ...projectLabel(projection, 134.6, 40.2) },
    ],
    capitals: [
      { id: 'changan', name: loc('長安', '长安', "Chang'an"), ...projectLabel(projection, 108.94, 34.26) },
      { id: 'luoyang', name: loc('洛陽', '洛阳', 'Luoyang'), ...projectLabel(projection, 112.45, 34.62) },
      { id: 'nanjing', name: loc('南京', '南京', 'Nanjing'), ...projectLabel(projection, 118.80, 32.06) },
      { id: 'beijing', name: loc('北京', '北京', 'Beijing'), ...projectLabel(projection, 116.40, 39.90) },
    ],
    presets: {
      china: viewFromLonLat(projection, 73.2, 16.8, 135.2, 46.6, 22),
      north: viewFromLonLat(projection, 104.5, 32.2, 122.5, 42.2, 14),
      yangtze: viewFromLonLat(projection, 105.5, 26.8, 122.4, 33.6, 14),
      gba: viewFromLonLat(projection, 112.2, 21.7, 114.9, 23.7, 18),
      eurasia: { x: 0, y: 0, w: WIDTH, h: HEIGHT },
    },
    outlying: [
      { id: 'battle-of-talas', name: loc('怛羅斯', '怛罗斯', 'Talas'), ...projectLabel(projection, 71.37, 42.9) },
      { id: 'battle-of-yaksa', name: loc('雅克薩', '雅克萨', 'Yaksa'), ...projectLabel(projection, 123.9, 52.88) },
      { id: 'mobei-battle', name: loc('漠北', '漠北', 'Mobei'), ...projectLabel(projection, 105.0, 47.2) },
      { id: 'korean-war', name: loc('朝鮮戰爭', '朝鲜战争', 'Korean War'), ...projectLabel(projection, 127.0, 38.3) },
    ],
    yaksa: { lon: 123.9, lat: 53.39, x: round1(yaksa[0]), y: round1(yaksa[1]) },
    north: { x: round1(projection.project(138.4, 52.4)[0]), y: round1(projection.project(138.4, 52.4)[1]), label: loc('北', '北', 'N') },
  };

  const missingRivers = RIVERS.map((r) => r.id).filter((id) => !riverOut.some((r) => r.id === id));
  if (missingRivers.length) throw new Error(`Missing rivers: ${missingRivers.join(', ')}`);
  if (lakePaths.length < 5) throw new Error(`Expected 5 lakes, found ${lakePaths.length}`);
  if (!map.land.coast) throw new Error('Missing coastline paths');

  const outPath = join(ROOT, 'src/data/battles-base-map.json');
  writeFileSync(outPath, `${JSON.stringify(map)}\n`);
  console.log(`Wrote ${outPath}`);
  console.log(`land paths ${landPaths.length}, coast ${coastPaths.length}, rivers ${riverOut.map((r) => r.id).join(', ')}, lakes ${lakePaths.map((l) => l.id).join(', ')}`);
  console.log(`Yaksa projected ${map.yaksa.x},${map.yaksa.y}; china preset`, map.presets.china);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
