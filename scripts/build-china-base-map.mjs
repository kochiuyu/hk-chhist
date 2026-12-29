#!/usr/bin/env node
/**
 * Build a projected historical-atlas base map of Warring States / Imperial China
 * from Natural Earth public-domain data.
 *
 * Usage: node scripts/build-china-base-map.mjs
 *
 * Downloads Natural Earth GeoJSON on first run into scripts/.cache/natural-earth/
 * and writes src/data/simulations/china-base-map.json.
 */
import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, 'scripts/.cache/natural-earth');
const OUT = join(ROOT, 'src/data/simulations/china-base-map.json');

const WIDTH = 960;
const HEIGHT = 640;
const FRAME = { lon0: 102.8, lon1: 125.0, lat0: 25.6, lat1: 43.1 };
const VIEW = { x0: 0, y0: 0, x1: WIDTH, y1: HEIGHT };

const SOURCES = {
  land: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_land.geojson',
  coastline: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_coastline.geojson',
  rivers: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_rivers_lake_centerlines.geojson',
  lakes: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_lakes.geojson',
};

const LAKE_NAMES = new Set(['Dongting Hu', 'Poyang Hu', 'Tai Hu', 'Hongze Hu', 'Chao Hu']);

const CAPITALS = {
  xianyang: [108.71, 34.34],
  'hangu-pass': [110.92, 34.63],
  xinzheng: [113.74, 34.39],
  handan: [114.49, 36.61],
  daliang: [114.31, 34.79],
  shouchun: [116.79, 32.57],
  ji: [116.40, 39.90],
  linzi: [118.31, 36.82],
};

/** Historical lower Yellow River, emptying into the Bohai. */
const HISTORICAL_HUANG_LOWER = [
  [113.58, 34.90], [114.02, 35.18], [114.42, 35.52], [114.82, 35.92],
  [115.22, 36.38], [115.62, 36.86], [116.08, 37.32], [116.58, 37.74],
  [117.10, 38.10], [117.62, 38.40], [118.12, 38.66], [118.52, 38.90],
];

const HUAI_EAST = [
  [116.52, 32.50], [117.08, 32.76], [117.64, 33.02], [118.22, 33.26],
  [118.80, 33.50], [119.38, 33.74], [119.96, 33.96], [120.42, 34.18],
  [120.78, 34.32],
];

const YANGTZE_MOUTH = [
  [119.61, 32.20], [120.18, 32.02], [120.74, 31.76], [121.28, 31.50], [121.86, 31.36],
];

const RIDGES = {
  qinling: [
    [105.20, 34.38], [106.30, 34.16], [107.40, 33.96], [108.50, 33.80],
    [109.55, 33.66], [110.55, 33.56], [111.50, 33.48], [112.40, 33.42],
  ],
  taihang: [
    [113.58, 40.05], [113.70, 39.25], [113.56, 38.45], [113.40, 37.65],
    [113.30, 36.90], [113.38, 36.20], [113.55, 35.55],
  ],
  yanshan: [
    [115.40, 40.58], [116.30, 40.74], [117.20, 40.64], [118.10, 40.44],
    [118.95, 40.24], [119.70, 40.10],
  ],
};

function rad(deg) { return (deg * Math.PI) / 180; }
function round1(n) { return Math.round(n * 10) / 10; }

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

function makeProjection() {
  const lon0 = 112.6;
  const lat0 = 34.5;
  const lat1 = 27.0;
  const lat2 = 41.0;
  const samples = [];
  for (let lon = FRAME.lon0; lon <= FRAME.lon1; lon += 0.5) {
    samples.push(albersRaw(lon, FRAME.lat0, lon0, lat0, lat1, lat2));
    samples.push(albersRaw(lon, FRAME.lat1, lon0, lat0, lat1, lat2));
  }
  for (let lat = FRAME.lat0; lat <= FRAME.lat1; lat += 0.5) {
    samples.push(albersRaw(FRAME.lon0, lat, lon0, lat0, lat1, lat2));
    samples.push(albersRaw(FRAME.lon1, lat, lon0, lat0, lat1, lat2));
  }
  const xs = samples.map((p) => p[0]);
  const ys = samples.map((p) => p[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const scale = Math.max(WIDTH / (maxX - minX), HEIGHT / (maxY - minY)) * 1.02;
  const ox = (WIDTH - (maxX - minX) * scale) / 2;
  const oy = (HEIGHT - (maxY - minY) * scale) / 2;
  return {
    lon0, lat0, lat1, lat2, scale, minX, maxY, ox, oy,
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

function inExpandedFrame(lon, lat, pad = 1.6) {
  return lon >= FRAME.lon0 - pad && lon <= FRAME.lon1 + pad && lat >= FRAME.lat0 - pad && lat <= FRAME.lat1 + pad;
}

function clipLineLonLat(points, pad = 0.4) {
  const lon0 = FRAME.lon0 - pad;
  const lon1 = FRAME.lon1 + pad;
  const lat0 = FRAME.lat0 - pad;
  const lat1 = FRAME.lat1 + pad;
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

function clipRingLonLat(ring, pad = 1.2) {
  const lon0 = FRAME.lon0 - pad;
  const lon1 = FRAME.lon1 + pad;
  const lat0 = FRAME.lat0 - pad;
  const lat1 = FRAME.lat1 + pad;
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

function collectRiver(features, names) {
  const lines = [];
  for (const feature of features) {
    if (!names.includes(feature.properties?.name)) continue;
    if (feature.properties?.featurecla && feature.properties.featurecla !== 'River' && feature.properties.featurecla !== 'Lake Centerline') continue;
    for (const line of geometryLines(feature.geometry)) {
      if (line.some(([lon, lat]) => inExpandedFrame(lon, lat, 2))) lines.push(line);
    }
  }
  return stitchLines(lines);
}

function smoothRiver(points, projection, tolerance = 1.15) {
  const clipped = clipLineLonLat(points, 0.25);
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

function riverSegments(parts, widths) {
  const segments = [];
  const longest = parts.slice().sort((a, b) => b.length - a.length)[0] ?? [];
  if (longest.length < 2) return { d: '', segments, labelPoints: longest };
  const n = widths.length;
  for (let i = 0; i < n; i++) {
    const start = Math.floor((longest.length - 1) * (i / n));
    const end = Math.min(longest.length, Math.floor((longest.length - 1) * ((i + 1) / n)) + 2);
    const slice = longest.slice(start, Math.max(start + 2, end));
    if (slice.length >= 2) segments.push({ d: pathFromPoints(slice), strokeWidth: widths[i] });
  }
  return { d: parts.map((part) => pathFromPoints(part)).join(''), segments, labelPoints: longest };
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

function ridgeGeometry(points, projection, tickEvery = 4, tickScale = 3.4) {
  const projected = points.map(([lon, lat]) => projection.project(lon, lat));
  const spine = chaikin(projected, 2);
  const peaks = [];
  for (let i = 3; i < spine.length - 3; i += tickEvery) {
    const [x, y] = spine[i];
    const [px, py] = spine[i - 1];
    const [nx, ny] = spine[i + 1];
    const dx = nx - px;
    const dy = ny - py;
    const len = Math.hypot(dx, dy) || 1;
    const ox = (-dy / len) * tickScale;
    const oy = (dx / len) * tickScale;
    peaks.push(`M${round1(x - ox * 0.7)} ${round1(y + oy * 0.15)}L${round1(x + ox * 0.15)} ${round1(y - tickScale)}L${round1(x + ox * 0.7)} ${round1(y - oy * 0.15)}`);
  }
  return { d: pathFromPoints(spine), ticks: peaks.join(''), spine };
}

function graticule(projection) {
  const lines = [];
  for (let lon = 102; lon <= 126; lon += 4) {
    const pts = [];
    for (let lat = FRAME.lat0; lat <= FRAME.lat1; lat += 0.35) pts.push(projection.project(lon, lat));
    for (const piece of liangBarskyView(pts)) lines.push(pathFromPoints(piece));
  }
  for (let lat = 26; lat <= 42; lat += 4) {
    const pts = [];
    for (let lon = FRAME.lon0; lon <= FRAME.lon1; lon += 0.35) pts.push(projection.project(lon, lat));
    for (const piece of liangBarskyView(pts)) lines.push(pathFromPoints(piece));
  }
  return lines.join('');
}

async function main() {
  const projection = makeProjection();
  const land = await loadGeojson('ne_10m_land', SOURCES.land);
  const coastline = await loadGeojson('ne_10m_coastline', SOURCES.coastline);
  const rivers = await loadGeojson('ne_10m_rivers_lake_centerlines', SOURCES.rivers);
  const lakes = await loadGeojson('ne_10m_lakes', SOURCES.lakes);

  const landPaths = [];
  for (const feature of land.features) {
    for (const polygon of geometryRings(feature.geometry)) {
      const outer = clipRingLonLat(polygon[0]);
      if (outer.length < 3) continue;
      const projected = clipRingView(outer.map(([lon, lat]) => projection.project(lon, lat)));
      if (projected.length < 3) continue;
      const simplified = douglasPeucker(projected, 0.22);
      if (simplified.length >= 3) landPaths.push(pathFromPoints(simplified, true));
    }
  }

  const coastPieces = [];
  for (const feature of coastline.features) {
    for (const line of geometryLines(feature.geometry)) {
      if (!line.some(([lon, lat]) => inExpandedFrame(lon, lat, 1.2))) continue;
      for (const piece of clipLineLonLat(line, 0.3)) {
        const projected = piece.map(([lon, lat]) => projection.project(lon, lat));
        for (const visible of liangBarskyView(projected)) {
          const simplified = douglasPeucker(visible, 0.18);
          if (simplified.length >= 2) coastPieces.push(simplified);
        }
      }
    }
  }
  const coastPaths = stitchProjected(coastPieces).map((line) => pathFromPoints(line));

  const lakePaths = [];
  for (const feature of lakes.features) {
    const name = feature.properties.name;
    if (!LAKE_NAMES.has(name)) continue;
    for (const polygon of geometryRings(feature.geometry)) {
      const ring = openRing(polygon[0]);
      if (!ring.some(([lon, lat]) => inExpandedFrame(lon, lat, 0.2))) continue;
      const projected = ring.map(([lon, lat]) => projection.project(lon, lat));
      const simplified = douglasPeucker(projected, 0.35);
      if (simplified.length >= 3) {
        const [cx, cy] = projected.reduce((acc, p) => [acc[0] + p[0], acc[1] + p[1]], [0, 0]).map((v) => v / projected.length);
        const lakeNames = {
          'Dongting Hu': { 'zh-HK': '洞庭', 'zh-CN': '洞庭', en: 'Dongting' },
          'Poyang Hu': { 'zh-HK': '鄱陽', 'zh-CN': '鄱阳', en: 'Poyang' },
        };
        lakePaths.push({
          id: name,
          d: pathFromPoints(simplified, true),
          label: { x: round1(cx + (name === 'Dongting Hu' ? -14 : name === 'Poyang Hu' ? 10 : 0)), y: round1(cy + (name === 'Dongting Hu' ? 16 : name === 'Poyang Hu' ? 12 : 0)) },
          ...(lakeNames[name] ? { name: lakeNames[name] } : {}),
        });
      }
    }
  }

  const huangUpper = collectRiver(rivers.features, ['Huang']).filter((line) => line.some(([lon]) => lon < 113.4));
  const huangMain = huangUpper[0] ?? [];
  const huangCut = huangMain.filter(([lon, lat]) => lon <= 113.65 && lat <= 40.7 && lat >= 33.2);
  const huang = huangCut.concat(HISTORICAL_HUANG_LOWER);

  const yangtzeMain = collectRiver(rivers.features, ['Chang Jiang', 'Yangtze'])[0] ?? [];
  const yangtze = yangtzeMain.concat(YANGTZE_MOUTH);
  const huai = (collectRiver(rivers.features, ['Huai'])[0] ?? []).concat(HUAI_EAST);
  const wei = collectRiver(rivers.features, ['Wei'])[0] ?? [];
  const hanRaw = collectRiver(rivers.features, ['Han Shui', 'Hanshui', 'Han'])[0] ?? [];
  const han = hanRaw.length ? hanRaw.concat([[114.30, 30.59]]) : [];
  const fen = collectRiver(rivers.features, ['Fen'])[0] ?? [];

  const riverDefs = [
    { id: 'yellow-river', name: { 'zh-HK': '黃河', 'zh-CN': '黄河', en: 'Yellow River' }, points: huang, widths: [1.55, 2.15, 2.85, 3.55], labelT: 0.56, offset: [-18, -16], labelEnT: 0.58, labelEnOffset: [-8, -20], tolerance: 1.05 },
    { id: 'yangtze-river', name: { 'zh-HK': '長江', 'zh-CN': '长江', en: 'Yangtze River' }, points: yangtze, widths: [1.85, 2.5, 3.2, 3.9], labelT: 0.8, offset: [10, 22], labelEnT: 0.24, labelEnOffset: [-18, 26], tolerance: 1.2 },
    { id: 'huai-river', name: { 'zh-HK': '淮河', 'zh-CN': '淮河', en: 'Huai River' }, points: huai, widths: [1.35, 1.85, 2.4], labelT: 0.18, offset: [-10, 20], labelEnT: 0.16, labelEnOffset: [-20, 28], tolerance: 1.35 },
    { id: 'wei-river', name: { 'zh-HK': '渭水', 'zh-CN': '渭水', en: 'Wei River' }, points: wei, widths: [1.3, 1.75, 2.3], labelT: 0.12, offset: [-22, 18], labelEnT: 0.42, labelEnOffset: [8, 28], tolerance: 0.95 },
    { id: 'han-river', name: { 'zh-HK': '漢水', 'zh-CN': '汉水', en: 'Han River' }, points: han, widths: [1.15, 1.55, 1.95], labelT: 0.5, offset: [0, 0], labelEnT: 0.5, labelEnOffset: [0, 0], tolerance: 0.95, hideLabel: true },
    { id: 'fen-river', name: { 'zh-HK': '汾水', 'zh-CN': '汾水', en: 'Fen River' }, points: fen, widths: [1.0, 1.35], labelT: 0.5, offset: [0, 0], labelEnT: 0.5, labelEnOffset: [0, 0], tolerance: 0.9, hideLabel: true },
  ];

  const riverOut = riverDefs.map((river) => {
    const parts = smoothRiver(river.points, projection, river.tolerance);
    const built = riverSegments(parts, river.widths);
    return {
      id: river.id,
      name: river.name,
      d: built.d,
      segments: built.segments,
      label: river.id === 'wei-river'
        ? (() => { const [x, y] = projection.project(106.05, 34.58); return { x: round1(x), y: round1(y - 12), angle: 6 }; })()
        : river.id === 'yellow-river'
          ? (() => { const [x, y] = projection.project(108.15, 38.55); return { x: round1(x - 18), y: round1(y), angle: 68 }; })()
          : labelAlong(built.labelPoints, river.labelT, river.offset),
      labelEn: river.id === 'wei-river'
        ? (() => { const [x, y] = projection.project(104.3, 34.95); return { x: round1(x), y: round1(y), angle: 4 }; })()
        : river.id === 'yangtze-river'
          ? (() => { const [x, y] = projection.project(115.2, 30.4); return { x: round1(x), y: round1(y), angle: 26 }; })()
          : river.id === 'huai-river'
            ? (() => { const [x, y] = projection.project(113.1, 32.15); return { x: round1(x - 10), y: round1(y + 16), angle: 4 }; })()
            : river.id === 'yellow-river'
              ? (() => { const [x, y] = projection.project(107.6, 39.0); return { x: round1(x - 22), y: round1(y - 4), angle: 66 }; })()
              : labelAlong(built.labelPoints, river.labelEnT, river.labelEnOffset),
      ...(river.hideLabel ? { hideLabel: true } : {}),
    };
  });

  const terrain = [
    { id: 'qinling', name: { 'zh-HK': '秦嶺', 'zh-CN': '秦岭', en: 'Qinling' }, points: RIDGES.qinling, labelT: 0.34, offset: [0, 20], labelEnT: 0.30, labelEnOffset: [0, 22], tickEvery: 5, tickScale: 3.1 },
    { id: 'taihang', name: { 'zh-HK': '太行山', 'zh-CN': '太行山', en: 'Taihang' }, points: RIDGES.taihang, labelT: 0.72, offset: [-14, 14], labelEnT: 0.72, labelEnOffset: [-14, 14], tickEvery: 6, tickScale: 2.8 },
    { id: 'yanshan', name: { 'zh-HK': '燕山', 'zh-CN': '燕山', en: 'Yanshan' }, points: RIDGES.yanshan, labelT: 0.62, offset: [0, -14], labelEnT: 0.68, labelEnOffset: [0, -15], tickEvery: 5, tickScale: 2.9 },
  ].map((item) => {
    const ridge = ridgeGeometry(item.points, projection, item.tickEvery, item.tickScale);
    return {
      id: item.id,
      name: item.name,
      d: ridge.d,
      ticks: ridge.ticks,
      label: labelAlong(ridge.spine, item.labelT, item.offset),
      labelEn: labelAlong(ridge.spine, item.labelEnT, item.labelEnOffset),
    };
  });

  const projectedPlaces = Object.fromEntries(
    Object.entries(CAPITALS).map(([id, [lon, lat]]) => {
      const [x, y] = projection.project(lon, lat);
      return [id, { lon, lat, x: round1(x), y: round1(y) }];
    }),
  );

  const seaLabels = [
    { id: 'bohai', name: { 'zh-HK': '渤海', 'zh-CN': '渤海', en: 'Bohai Sea' }, lon: 119.7, lat: 38.85 },
    { id: 'yellow-sea', name: { 'zh-HK': '黃海', 'zh-CN': '黄海', en: 'Yellow Sea' }, lon: 122.7, lat: 35.2 },
    { id: 'east-china-sea', name: { 'zh-HK': '東海', 'zh-CN': '东海', en: 'East China Sea' }, lon: 123.4, lat: 29.4 },
  ].map((item) => {
    const [x, y] = projection.project(item.lon, item.lat);
    return { id: item.id, name: item.name, x: round1(x), y: round1(y) };
  });

  const hangu = projectedPlaces['hangu-pass'];
  const north = projection.project(123.8, 39.6);

  const map = {
    id: 'china-warring-states',
    kind: 'projected-historical-atlas',
    viewBox: '0 0 960 640',
    width: WIDTH,
    height: HEIGHT,
    schematic: true,
    projection: {
      type: 'albers',
      lon0: projection.lon0,
      lat0: projection.lat0,
      standardParallels: [projection.lat1, projection.lat2],
      frame: FRAME,
      fit: { scale: projection.scale, minX: projection.minX, maxY: projection.maxY, ox: projection.ox, oy: projection.oy },
      source: 'Natural Earth 1:10m land, coastline, rivers and lakes (public domain)',
    },
    disclaimer: {
      'zh-HK': '歷史示意圖：海岸、河流與山川按真實地理投影繪製；疆域與路線只標示相對範圍，並非精確古界。',
      'zh-CN': '历史示意图：海岸、河流与山川按真实地理投影绘制；疆域与路线只标示相对范围，并非精确古界。',
      en: 'Schematic historical map: coasts, rivers and mountains use a real geographic projection. Territories and routes show approximate relative extent, not precise ancient borders.',
    },
    badge: {
      'zh-HK': '歷史示意圖',
      'zh-CN': '历史示意图',
      en: 'Schematic Historical Map',
    },
    sea: { fill: '#d4e2e8', shallow: '#c3d4dc' },
    mobileViewBox: '48 8 860 600',
    land: {
      d: landPaths.join(''),
      coast: coastPaths.join(''),
      fill: '#f4efe4',
      stroke: '#8e8575',
      strokeWidth: 1.05,
    },
    lakes: lakePaths,
    grid: { d: graticule(projection), stroke: '#8e8575', opacity: 0.12 },
    rivers: riverOut,
    terrain,
    waters: seaLabels,
    places: projectedPlaces,
    passes: [
      {
        id: 'hangu-pass',
        name: { 'zh-HK': '函谷關', 'zh-CN': '函谷关', en: 'Hangu Pass' },
        lon: 110.92,
        lat: 34.63,
        x: hangu.x,
        y: hangu.y,
        label: { dx: -28, dy: -30 },
        labelEn: { dx: -28, dy: -30 },
      },
    ],
    north: {
      x: round1(north[0]),
      y: round1(north[1]),
      label: { 'zh-HK': '北', 'zh-CN': '北', en: 'N' },
    },
  };

  writeFileSync(OUT, `${JSON.stringify(map, null, 2)}\n`);
  console.log(`Wrote ${OUT} (${Math.round(readFileSync(OUT).length / 1024)} KB)`);
  console.log('lakes', lakePaths.map((lake) => lake.id).join(', '));
  console.log('coast paths', coastPaths.length, 'land paths', landPaths.length);
  for (const [id, place] of Object.entries(projectedPlaces)) console.log(`  ${id}: ${place.x}, ${place.y}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
