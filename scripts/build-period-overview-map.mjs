#!/usr/bin/env node
/**
 * Build the shared 640x360 Albers base map + Hong Kong / Pearl River Delta mini-inset
 * used by all 5 inline SVGs in src/components/PeriodMap.astro.
 *
 * Source: public-domain Natural Earth 1:10m GeoJSONs in scripts/.cache/natural-earth/.
 * Usage: node scripts/build-period-overview-map.mjs
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { albersRaw, loadCachedGeojson, rad, simplifyDP } from './lib/projection.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/data/simulations/period-overview-base-map.json');

const W = 640;
const H = 360;
const LON0 = 112.5;
const LAT0 = 31.5;
const PHI1 = 24;
const PHI2 = 38;
const LON_MIN = 99.0;
const LON_MAX = 126.5;
const LAT_MIN = 19.5;
const LAT_MAX = 43.5;

// Compute Albers fit for main 640x360 frame
const raw = (lon, lat) => albersRaw(lon, lat, LON0, LAT0, PHI1, PHI2);
const samplePts = [];
for (let lon = LON_MIN; lon <= LON_MAX; lon += 1.0) {
  samplePts.push(raw(lon, LAT_MIN), raw(lon, LAT_MAX));
}
for (let lat = LAT_MIN; lat <= LAT_MAX; lat += 1.0) {
  samplePts.push(raw(LON_MIN, lat), raw(LON_MAX, lat));
}
const rxMin = Math.min(...samplePts.map((p) => p[0]));
const rxMax = Math.max(...samplePts.map((p) => p[0]));
const ryMin = Math.min(...samplePts.map((p) => p[1]));
const ryMax = Math.max(...samplePts.map((p) => p[1]));
const scale = Math.min((W - 8) / (rxMax - rxMin), (H - 8) / (ryMax - ryMin));
const cx = (rxMin + rxMax) / 2;
const cy = (ryMin + ryMax) / 2;
const proj = (lon, lat) => {
  const [x, y] = raw(lon, lat);
  return [
    Number(((x - cx) * scale + W / 2).toFixed(1)),
    Number((-(y - cy) * scale + H / 2).toFixed(1)),
  ];
};

// Mini-inset: Pearl River Delta & Hong Kong (equirectangular inside x=446,y=204,w=180,h=142)
const INSET = { x: 446, y: 204, w: 180, h: 142, west: 113.08, east: 114.62, north: 23.30, south: 22.05 };
const projInset = (lon, lat) => [
  Number((INSET.x + ((lon - INSET.west) / (INSET.east - INSET.west)) * INSET.w).toFixed(1)),
  Number((INSET.y + ((INSET.north - lat) / (INSET.north - INSET.south)) * INSET.h).toFixed(1)),
];

// ── Clippers ────────────────────────────────────────────────────────────────

function clipPolyEdge(pts, inside, intersect) {
  if (!pts.length) return [];
  const out = [];
  let prev = pts[pts.length - 1];
  let prevIn = inside(prev);
  for (const cur of pts) {
    const curIn = inside(cur);
    if (curIn) {
      if (!prevIn) out.push(intersect(prev, cur));
      out.push(cur);
    } else if (prevIn) {
      out.push(intersect(prev, cur));
    }
    prev = cur;
    prevIn = curIn;
  }
  return out;
}

function clipPoly(ring, x0, y0, x1, y1) {
  let pts = ring;
  pts = clipPolyEdge(pts, (p) => p[0] >= x0, (a, b) => [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0] || 1e-12)]);
  pts = clipPolyEdge(pts, (p) => p[0] <= x1, (a, b) => [x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0] || 1e-12)]);
  pts = clipPolyEdge(pts, (p) => p[1] >= y0, (a, b) => [a[0] + ((b[0] - a[0]) * (y0 - a[1])) / (b[1] - a[1] || 1e-12), y0]);
  pts = clipPolyEdge(pts, (p) => p[1] <= y1, (a, b) => [a[0] + ((b[0] - a[0]) * (y1 - a[1])) / (b[1] - a[1] || 1e-12), y1]);
  return pts;
}

function clipSegLB(ax, ay, bx, by, x0, y0, x1, y1) {
  const dx = bx - ax;
  const dy = by - ay;
  let t0 = 0;
  let t1 = 1;
  const p = [-dx, dx, -dy, dy];
  const q = [ax - x0, x1 - ax, ay - y0, y1 - ay];
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) {
      if (q[i] < 0) return null;
    } else {
      const r = q[i] / p[i];
      if (p[i] < 0) {
        if (r > t1) return null;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return null;
        if (r < t1) t1 = r;
      }
    }
  }
  return [ax + t0 * dx, ay + t0 * dy, ax + t1 * dx, ay + t1 * dy];
}

function clipLine(pts, x0, y0, x1, y1) {
  const chains = [];
  let cur = null;
  for (let i = 0; i + 1 < pts.length; i++) {
    const seg = clipSegLB(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], x0, y0, x1, y1);
    if (!seg) {
      if (cur && cur.length >= 2) chains.push(cur);
      cur = null;
      continue;
    }
    const [sx, sy, ex, ey] = seg;
    if (!cur) cur = [[sx, sy], [ex, ey]];
    else {
      const last = cur[cur.length - 1];
      if (Math.hypot(last[0] - sx, last[1] - sy) > 0.05) {
        if (cur.length >= 2) chains.push(cur);
        cur = [[sx, sy], [ex, ey]];
      } else if (Math.hypot(last[0] - ex, last[1] - ey) > 0.01) {
        cur.push([ex, ey]);
      }
    }
  }
  if (cur && cur.length >= 2) chains.push(cur);
  return chains;
}

const fmt = (n) => {
  const r = Math.round(n * 10) / 10;
  return r === 0 ? '0' : String(r);
};

function bboxOf(coords) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const [x, y] of coords) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  return [minX, minY, maxX, maxY];
}

function overlap(a, b) {
  return a[0] <= b[2] && a[2] >= b[0] && a[1] <= b[3] && a[3] >= b[1];
}

function polyPath(rings, geoBB, mapper, bounds, tol, minSpan) {
  const [x0, y0, x1, y1] = bounds;
  const parts = [];
  for (const r of rings) {
    if (!overlap(r.bbox, geoBB)) continue;
    const clipped = clipPoly(r.coords.map(([lo, la]) => mapper(lo, la)), x0, y0, x1, y1);
    if (clipped.length < 3) continue;
    const xs = clipped.map((p) => p[0]);
    const ys = clipped.map((p) => p[1]);
    if (Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) < minSpan) continue;
    const simp = simplifyDP(clipped, tol);
    if (simp.length < 3) continue;
    parts.push(`${simp.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${fmt(x)},${fmt(y)}`).join('')}Z`);
  }
  return parts.join('');
}

function linePath(lines, geoBB, mapper, bounds, tol) {
  const [x0, y0, x1, y1] = bounds;
  const parts = [];
  for (const l of lines) {
    if (!overlap(l.bbox, geoBB)) continue;
    for (const seg of clipLine(l.coords.map(([lo, la]) => mapper(lo, la)), x0, y0, x1, y1)) {
      const simp = simplifyDP(seg, tol);
      if (simp.length < 2) continue;
      parts.push(simp.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${fmt(x)},${fmt(y)}`).join(''));
    }
  }
  return parts.join('');
}

function smoothPath(pts) {
  if (pts.length < 2) return '';
  if (pts.length === 2) return `M${fmt(pts[0][0])},${fmt(pts[0][1])}L${fmt(pts[1][0])},${fmt(pts[1][1])}`;
  let d = `M${fmt(pts[0][0])},${fmt(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${fmt(pts[i][0])},${fmt(pts[i][1])} ${fmt(mx)},${fmt(my)}`;
  }
  const last = pts[pts.length - 1];
  d += `L${fmt(last[0])},${fmt(last[1])}`;
  return d;
}

// ── Load Natural Earth 1:10m ────────────────────────────────────────────────

const landGeo = loadCachedGeojson('ne_10m_land.geojson');
const coastGeo = loadCachedGeojson('ne_10m_coastline.geojson');
const lakesGeo = loadCachedGeojson('ne_10m_lakes.geojson');
const riversGeo = loadCachedGeojson('ne_10m_rivers_lake_centerlines_scale_rank.geojson');
const regionsGeo = loadCachedGeojson('ne_10m_geography_regions_polys.geojson');

const landRings = [];
for (const ft of landGeo.features) {
  const g = ft.geometry;
  if (!g) continue;
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
  for (const poly of polys) {
    if (poly[0]?.length >= 3) landRings.push({ coords: poly[0], bbox: bboxOf(poly[0]) });
  }
}

const coastLines = coastGeo.features
  .flatMap((ft) => (ft.geometry?.type === 'LineString' ? [ft.geometry.coordinates] : ft.geometry?.coordinates || []))
  .filter((c) => c.length >= 2)
  .map((coords) => ({ coords, bbox: bboxOf(coords) }));

const lakeRings = lakesGeo.features
  .filter((ft) => (ft.properties?.scalerank ?? 9) <= 7)
  .flatMap((ft) => {
    const g = ft.geometry;
    const polys = g?.type === 'Polygon' ? [g.coordinates] : g?.coordinates || [];
    return polys.map((p) => p[0]).filter((r) => r?.length >= 3);
  })
  .map((coords) => ({ coords, bbox: bboxOf(coords) }));

const reliefRings = regionsGeo.features
  .filter((ft) => ['Range/mtn', 'Plateau'].includes(ft.properties?.FEATURECLA || ft.properties?.featurecla))
  .flatMap((ft) => {
    const g = ft.geometry;
    const polys = g?.type === 'Polygon' ? [g.coordinates] : g?.coordinates || [];
    return polys.map((p) => p[0]).filter((r) => r?.length >= 3);
  })
  .map((coords) => ({ coords, bbox: bboxOf(coords) }));

const coreRiverNames = /^(Huang\s*He|Yellow|Yangtze|Chang\s*Jiang|Huai|Pearl|Zhu|Xi|Han\s*Shui|Hanshui|Liao|Min)$/i;
const allRivers = [];
for (const ft of riversGeo.features) {
  const fc = ft.properties?.featurecla || ft.properties?.FEATURECLA || 'River';
  if (fc === 'Lake Centerline') continue;
  const name = ft.properties?.name || ft.properties?.NAME || '';
  const sr = ft.properties?.scalerank ?? 9;
  const lines = ft.geometry?.type === 'LineString' ? [ft.geometry.coordinates] : ft.geometry?.coordinates || [];
  for (const coords of lines) {
    if (coords.length >= 2) allRivers.push({ coords, bbox: bboxOf(coords), name, sr, sw: ft.properties?.strokeweig ?? 0.3 });
  }
}
allRivers.push(
  { name: 'Huai', sr: 6, sw: 0.7, coords: [[118.65, 33.24], [119.02, 33.48], [119.45, 33.74], [119.85, 33.89], [120.22, 34.05]], bbox: bboxOf([[118.65, 33.24], [120.22, 34.05]]) },
);

// ── Build main frame ────────────────────────────────────────────────────────

const mainBB = [96, 17, 130, 46];
const mainBounds = [0, 0, W, H];
const land = polyPath(landRings, mainBB, proj, mainBounds, 1.0, 2.2);
const coast = linePath(coastLines, mainBB, proj, mainBounds, 1.0);
const relief = polyPath(reliefRings, mainBB, proj, mainBounds, 1.8, 10);
const lakes = polyPath(lakeRings, mainBB, proj, mainBounds, 0.9, 2.5);
const riversMajor = linePath(
  allRivers.filter((r) => /Yangtze|Chang\s*Jiang|Huang|Yellow|Pearl|Xi\b/i.test(r.name) && r.sr <= 6),
  mainBB, proj, mainBounds, 1.0,
);
const riversMinor = linePath(
  allRivers.filter((r) => !(/Yangtze|Chang\s*Jiang|Huang|Yellow|Pearl|Xi\b/i.test(r.name)) && (coreRiverNames.test(r.name) || r.sr <= 5)),
  mainBB, proj, mainBounds, 1.1,
);

// Subtle 5° graticule inside Albers projection
const gridSegs = [];
for (let lon = 100; lon <= 125; lon += 5) {
  const pts = [];
  for (let lat = 19; lat <= 44; lat += 1.5) pts.push(proj(lon, lat));
  gridSegs.push(...clipLine(pts, 0, 0, W, H).map((s) => s.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${fmt(x)},${fmt(y)}`).join('')));
}
for (let lat = 20; lat <= 40; lat += 5) {
  const pts = [];
  for (let lon = 97; lon <= 128; lon += 1.5) pts.push(proj(lon, lat));
  gridSegs.push(...clipLine(pts, 0, 0, W, H).map((s) => s.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${fmt(x)},${fmt(y)}`).join('')));
}
const grid = gridSegs.join('');

// ── Build HK / Pearl River Delta mini-inset ─────────────────────────────────

const insetBB = [INSET.west - 0.1, INSET.south - 0.1, INSET.east + 0.1, INSET.north + 0.1];
const insetBounds = [INSET.x, INSET.y, INSET.x + INSET.w, INSET.y + INSET.h];
const insetLand = polyPath(landRings, insetBB, projInset, insetBounds, 0.5, 1.2);
const insetCoast = linePath(coastLines, insetBB, projInset, insetBounds, 0.5);
const insetRivers = linePath(allRivers.filter((r) => r.sr <= 10), insetBB, projInset, insetBounds, 0.5);

// Main-map locator rectangle for PRD inset
const locTL = proj(INSET.west, INSET.north);
const locBR = proj(INSET.east, INSET.south);
const locator = {
  x: Math.min(locTL[0], locBR[0]) - 2,
  y: Math.min(locTL[1], locBR[1]) - 2,
  w: Math.max(12, Math.abs(locBR[0] - locTL[0]) + 4),
  h: Math.max(10, Math.abs(locBR[1] - locTL[1]) + 4),
};

// ── Pre-project cities & thematic routes ────────────────────────────────────

const pt = (lon, lat) => {
  const [x, y] = proj(lon, lat);
  return { x, y };
};
const ipt = (lon, lat) => {
  const [x, y] = projInset(lon, lat);
  return { x, y };
};

const cities = {
  bianjing: pt(114.35, 34.79),
  linan: pt(120.16, 30.25),
  liao: pt(119.4, 42.3),
  xia: pt(106.23, 38.49),
  jin: pt(122.4, 41.2),
  dadu: pt(116.40, 39.90),
  beijing: pt(116.40, 39.90),
  nanjing: pt(118.79, 32.06),
  wuhan: pt(114.30, 30.59),
  chongqing: pt(106.55, 29.56),
  yanan: pt(109.49, 36.60),
  guangzhou: pt(113.26, 23.13),
  shenzhen: pt(114.06, 22.54),
  zhuhai: pt(113.58, 22.27),
  hk: pt(114.17, 22.30),
};

const insetCities = {
  guangzhou: ipt(113.26, 23.13),
  shenzhen: ipt(114.06, 22.54),
  zhuhai: ipt(113.58, 22.27),
  nt: ipt(114.14, 22.46),
  kln: ipt(114.17, 22.32),
  hk: ipt(114.17, 22.27),
};

const routes = {
  songMove: smoothPath([proj(114.35, 34.79), proj(117.4, 32.4), proj(120.16, 30.25)]),
  songSea: smoothPath([proj(120.16, 30.25), proj(122.2, 28.0), proj(120.4, 24.4), proj(116.6, 22.2), proj(114.17, 22.30)]),
  mingWall: smoothPath([proj(99.8, 39.6), proj(104.2, 38.6), proj(109.7, 38.3), proj(113.3, 40.1), proj(116.0, 40.4), proj(119.8, 40.0)]),
  zhengHe: smoothPath([proj(118.79, 32.06), proj(121.6, 31.4), proj(123.3, 28.6), proj(121.2, 24.4), proj(116.6, 21.0), proj(111.2, 19.6)]),
  qingAxis: smoothPath([proj(116.40, 39.90), proj(115.6, 33.8), proj(114.4, 28.5), proj(113.26, 23.13)]),
  rocGzHk: smoothPath([proj(113.26, 23.13), proj(114.17, 22.30)]),
  rocWar: smoothPath([proj(118.79, 32.06), proj(114.30, 30.59), proj(106.55, 29.56)]),
  prcAxis: smoothPath([proj(116.40, 39.90), proj(115.8, 33.6), proj(114.6, 27.8), proj(114.06, 22.54)]),
  insetSzHk: smoothPath([projInset(114.06, 22.54), projInset(114.17, 22.27)]),
};

const out = {
  viewBox: { width: W, height: H },
  land,
  coast,
  relief,
  lakes,
  riversMajor,
  riversMinor,
  grid,
  inset: {
    box: { x: INSET.x, y: INSET.y, w: INSET.w, h: INSET.h },
    locator,
    land: insetLand,
    coast: insetCoast,
    rivers: insetRivers,
    cities: insetCities,
  },
  cities,
  routes,
  unusedCheck: rad(0), // keep import active cleanly
};
delete out.unusedCheck;

const json = `${JSON.stringify(out)}\n`;
writeFileSync(OUT, json);
console.log(`Wrote ${OUT} (${(Buffer.byteLength(json, 'utf8') / 1024).toFixed(1)} KB)`);
console.log('Cities:', Object.entries(cities).map(([k, v]) => `${k}:${v.x},${v.y}`).join(' '));
console.log('Inset cities:', Object.entries(insetCities).map(([k, v]) => `${k}:${v.x},${v.y}`).join(' '));
