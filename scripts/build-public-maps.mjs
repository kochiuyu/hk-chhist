#!/usr/bin/env node
/**
 * Regenerate all 69 public/maps/*.svg base maps from public-domain Natural Earth 1:10m GeoJSONs.
 *
 * Coordinate frame: equirectangular linear mapping onto viewBox="0 0 400 310"
 * so all existing overlay pins in src/data/<grade>/maps.json & visuals.json stay exact.
 *
 * Usage: node scripts/build-public-maps.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCachedGeojson, simplifyDP } from './lib/projection.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public/maps');
const W_PX = 400;
const H_PX = 310;
const MAX_SVG_BYTES = 35000;

// Complete 69-map bbox registry: [westLon, eastLon, northLat, southLat]
const MAPS = [
  // 62 base maps documented in README.md
  ['yinxu', 114.29, 114.36, 36.153, 36.105],
  ['zhounorth', 106, 119, 41, 32],
  ['shu', 101.6, 110, 35.8, 29],
  ['tarim', 72, 98, 45, 34],
  ['gorges', 108, 113.8, 32.6, 28.6],
  ['tuoba', 98, 125, 44, 33],
  ['xunyang', 114, 118, 31, 28.3],
  ['xuzhou', 116, 120.9, 35, 30.9],
  ['middle', 106.4, 121.6, 35.52, 28.12],
  ['store', 107, 115.8, 36.6, 32.1],
  ['bian', 110.7, 119.8, 36, 31.8],
  ['huaixi', 112.6, 115.7, 34, 31.4],
  ['guanzhong', 107.6, 109.5, 34.75, 33.65],
  ['indian', 40, 126, 39, -10],
  ['northwest', 103, 114, 40.32, 33],
  ['jinnorth', 110, 121, 42.3, 33.65],
  ['seagrain', 113, 126.5, 41.35, 30.32],
  ['mingnorth', 114, 120.6, 41.8, 38.6],
  ['taizhou', 120.05, 122.7, 29.95, 27.82],
  ['threeprinces', 100, 121.8, 31.7, 20.15],
  ['plateau', 86, 108, 39, 26.6],
  ['zhangrail', 114.2, 117.45, 41.36, 39.47],
  ['ironworks', 111.4, 117.8, 31.55, 26.3],
  ['peking', 116.35, 116.47, 39.948, 39.872],
  ['canton', 113.18, 113.5, 23.154, 23.05],
  ['yellowsea', 118.3, 127.65, 41.76, 35.89],
  ['wusong', 118.1, 122.32, 32.81, 30.95],
  ['taierzhuang', 116.48, 118.68, 35.76, 33.62],
  ['jinzhou', 118.4, 127.1, 44.45, 38.57],
  ['pingjin', 114.15, 118.95, 41.18, 38.43],
  ['songliao', 121.9, 129.55, 48.59, 44.5],
  ['hainan', 107.85, 112.55, 21.78, 17.75],
  ['hebei', 110, 119, 41, 33.5],
  ['huai', 111, 121.5, 36.5, 29.3],
  ['passes', 110, 121, 43, 36],
  ['southsea', 94, 124, 29, -10],
  ['taiwan', 116, 123, 26.5, 21],
  ['dongbei', 116, 133, 48.8, 36.5],
  ['jiang', 113, 123, 34, 27.5],
  ['crossings', 117, 120.4, 33.4, 30.7],
  ['liao', 103, 128, 46, 27],
  ['hulao', 111, 115, 36, 33],
  ['nara', 108, 144, 43, 20],
  ['jingjin', 115.65, 118.65, 40.63, 38.66],
  ['central', 101, 126, 42.6, 26.2],
  ['empire', 96, 130, 43, 19.5],
  ['west', 61, 121, 52, 17],
  ['grottoes', 88, 126, 47, 22],
  ['canal', 105, 125, 42, 29],
  ['estuary', 112.45, 114.55, 23.43, 21.94],
  ['plains', 104, 120, 40, 30],
  ['states', 105, 124, 42, 28],
  ['lingnan', 106, 117, 30, 20],
  ['hexi', 92, 110, 43, 33],
  ['jiangnan', 116.8, 122.7, 33, 28.65],
  ['capital', 106, 114, 37, 31],
  ['hk', 113.88, 114.45, 22.59, 22.15],
  ['harbour', 114.03, 114.31, 22.44, 22.2],
  ['ocean', 64, 128, 36, -13.6],
  ['frontier', 78, 126, 50, 17],
  ['northeast', 111, 126, 45, 34],
  ['coast', 111, 122, 27, 19],
  // 7 DSE maps (verified against src/data/dse/maps.json markers & legacy river tails)
  ['dse-asia', 67, 128, 55, 23],
  ['dse-north', 105, 138, 51, 28],
  ['dse-east', 102, 145, 46, 18],
  ['dse-delta', 118.6, 123.1, 32.6, 29.0],
  ['dse-wei', 105.3, 117.1, 37.9, 31.1],
  ['dse-lu', 113.0, 119.1, 36.6, 32.8],
  ['dse-hubei', 113.65, 115.65, 30.95, 29.8],
];

// Bases whose overlays already draw the full local river network.
const SKIP_RIVERS = new Set(['canton', 'guanzhong', 'huaixi', 'yinxu', 'peking']);
// Ultra-zoomed bases below NE 1:10m coastline resolution whose overlays draw local channels.
const SKIP_COAST = new Set(['canton']);

const MAJOR_RIVER_RE = /Yangtze|Chang\s*Jiang|Huang|Yellow|Zhu|Pearl|\bXi\b|Amur|Heilong|Mekong|Lancang|Ganges|Indus|Brahmaputra|Yarlung|Salween|Irrawaddy|Tarim/i;

// Short schematic lower-Huai extension where NE 1:10m stops inland (Yangtze estuary is already in NE 1:10m).
const EXTRA_RIVERS = [
  { name: 'Huai', scalerank: 6, strokeweig: 0.7, coords: [[118.65, 33.24], [119.02, 33.48], [119.45, 33.74], [119.85, 33.89], [120.22, 34.05]] },
];

// ── Geometry helpers ────────────────────────────────────────────────────────

function geoBBox(coords) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < coords.length; i++) {
    const x = coords[i][0];
    const y = coords[i][1];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  return [minX, minY, maxX, maxY];
}

function boxesOverlap(a, b) {
  return a[0] <= b[2] && a[2] >= b[0] && a[1] <= b[3] && a[3] >= b[1];
}

function ringBBox(pts) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const [x, y] of pts) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  return { minX, minY, maxX, maxY };
}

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

function clipPolygonSH(ring, x0, y0, x1, y1) {
  let pts = ring;
  pts = clipPolyEdge(pts, (p) => p[0] >= x0, (a, b) => [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0] || 1e-12)]);
  pts = clipPolyEdge(pts, (p) => p[0] <= x1, (a, b) => [x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0] || 1e-12)]);
  pts = clipPolyEdge(pts, (p) => p[1] >= y0, (a, b) => [a[0] + ((b[0] - a[0]) * (y0 - a[1])) / (b[1] - a[1] || 1e-12), y0]);
  pts = clipPolyEdge(pts, (p) => p[1] <= y1, (a, b) => [a[0] + ((b[0] - a[0]) * (y1 - a[1])) / (b[1] - a[1] || 1e-12), y1]);
  return pts;
}

function clipSegmentLB(ax, ay, bx, by, x0, y0, x1, y1) {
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

function clipPolylineLB(pts, x0, y0, x1, y1) {
  const chains = [];
  let cur = null;
  for (let i = 0; i + 1 < pts.length; i++) {
    const seg = clipSegmentLB(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], x0, y0, x1, y1);
    if (!seg) {
      if (cur && cur.length >= 2) chains.push(cur);
      cur = null;
      continue;
    }
    const [sx, sy, ex, ey] = seg;
    if (!cur) {
      cur = [[sx, sy], [ex, ey]];
    } else {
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

function dedupPts(pts, eps = 0.08) {
  const out = [];
  for (const p of pts) {
    const prev = out[out.length - 1];
    if (!prev || Math.hypot(p[0] - prev[0], p[1] - prev[1]) > eps) out.push(p);
  }
  return out;
}

function ringToSubpath(pts, tol, minSpan) {
  if (pts.length < 3) return '';
  const bb = ringBBox(pts);
  if (Math.max(bb.maxX - bb.minX, bb.maxY - bb.minY) < minSpan) return '';
  const simp = dedupPts(simplifyDP(pts, tol));
  if (simp.length < 3) return '';
  const parts = simp.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${fmt(x)},${fmt(y)}`);
  return `${parts.join('')}Z`;
}

function lineToSubpath(pts, tol) {
  if (pts.length < 2) return '';
  const simp = dedupPts(simplifyDP(pts, tol));
  if (simp.length < 2) return '';
  return simp.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${fmt(x)},${fmt(y)}`).join('');
}

function gridStep(span) {
  if (span > 45) return 10;
  if (span > 16) return 5;
  if (span > 6) return 2;
  if (span > 2) return 1;
  if (span > 0.6) return 0.25;
  return 0.05;
}

function buildGraticule(W, E, N, S) {
  const dx = gridStep(E - W);
  const dy = gridStep(N - S);
  const segs = [];
  const startLon = Math.ceil(W / dx) * dx;
  for (let lon = startLon; lon < E - dx * 0.05; lon += dx) {
    const x = ((lon - W) / (E - W)) * W_PX;
    if (x > 2 && x < W_PX - 2) segs.push(`M${fmt(x)},0V${H_PX}`);
  }
  const startLat = Math.ceil(S / dy) * dy;
  for (let lat = startLat; lat < N - dy * 0.05; lat += dy) {
    const y = ((N - lat) / (N - S)) * H_PX;
    if (y > 2 && y < H_PX - 2) segs.push(`M0,${fmt(y)}H${W_PX}`);
  }
  return segs.join('');
}

// ── Preload Natural Earth 1:10m datasets with spatial bboxes ────────────────

console.log('Loading Natural Earth 1:10m GeoJSONs...');
const landGeo = loadCachedGeojson('ne_10m_land.geojson');
const coastGeo = loadCachedGeojson('ne_10m_coastline.geojson');
const riversGeo = loadCachedGeojson('ne_10m_rivers_lake_centerlines_scale_rank.geojson');
const lakesGeo = loadCachedGeojson('ne_10m_lakes.geojson');
const regionsGeo = loadCachedGeojson('ne_10m_geography_regions_polys.geojson');

const landPolys = [];
for (const ft of landGeo.features) {
  const g = ft.geometry;
  if (!g) continue;
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
  for (const poly of polys) {
    const outer = poly[0];
    if (!outer || outer.length < 3) continue;
    const outerBB = geoBBox(outer);
    const holes = poly.slice(1).map((h) => ({ coords: h, bbox: geoBBox(h) }));
    landPolys.push({ outer, bbox: outerBB, holes });
  }
}

const coastLines = [];
for (const ft of coastGeo.features) {
  const g = ft.geometry;
  if (!g) continue;
  const lines = g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : [];
  for (const coords of lines) {
    if (coords.length >= 2) coastLines.push({ coords, bbox: geoBBox(coords) });
  }
}

const lakePolys = [];
for (const ft of lakesGeo.features) {
  const g = ft.geometry;
  if (!g) continue;
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
  for (const poly of polys) {
    if (!poly[0] || poly[0].length < 3) continue;
    lakePolys.push({ outer: poly[0], bbox: geoBBox(poly[0]), sr: ft.properties?.scalerank ?? 9 });
  }
}

const reliefPolys = [];
for (const ft of regionsGeo.features) {
  const fc = ft.properties?.FEATURECLA || ft.properties?.featurecla;
  if (fc !== 'Range/mtn' && fc !== 'Plateau') continue;
  const g = ft.geometry;
  if (!g) continue;
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
  for (const poly of polys) {
    if (!poly[0] || poly[0].length < 3) continue;
    reliefPolys.push({ outer: poly[0], bbox: geoBBox(poly[0]), fc });
  }
}

const riverLines = [];
for (const ft of riversGeo.features) {
  const fc = ft.properties?.featurecla || ft.properties?.FEATURECLA || 'River';
  if (fc === 'Lake Centerline') continue;
  const g = ft.geometry;
  if (!g) continue;
  const name = ft.properties?.name || ft.properties?.NAME || '';
  const sr = ft.properties?.scalerank ?? 9;
  const sw = ft.properties?.strokeweig ?? 0.3;
  const lines = g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : [];
  for (const coords of lines) {
    if (coords.length >= 2) riverLines.push({ coords, bbox: geoBBox(coords), name, sr, sw });
  }
}
for (const ex of EXTRA_RIVERS) {
  riverLines.push({ coords: ex.coords, bbox: geoBBox(ex.coords), name: ex.name, sr: ex.scalerank, sw: ex.strokeweig });
}

// ── Render single map ───────────────────────────────────────────────────────

function renderMap(id, W, E, N, S, opts = {}) {
  const spanLon = E - W;
  const geoBB = [W - 0.15, S - 0.15, E + 0.15, N + 0.15];
  const proj = ([lon, lat]) => [((lon - W) / (E - W)) * W_PX, ((N - lat) / (N - S)) * H_PX];
  const tol = opts.tol ?? 0.45;
  const minIsland = opts.minIsland ?? (spanLon > 25 ? 1.8 : 0.9);
  const maxSR = opts.maxSR ?? (spanLon > 35 ? 5 : spanLon > 12 ? 8 : 12);
  const includeRelief = opts.includeRelief ?? (spanLon >= 2.0);
  const clipReliefToLand = opts.clipReliefToLand ?? true;
  const skipRivers = SKIP_RIVERS.has(id);
  const skipCoast = SKIP_COAST.has(id);

  // 1. Land fill (outer rings + interior holes for inland seas like Caspian)
  const landParts = [];
  if (!skipCoast) {
    for (const lp of landPolys) {
      if (!boxesOverlap(lp.bbox, geoBB)) continue;
      const clippedOuter = clipPolygonSH(lp.outer.map(proj), 0, 0, W_PX, H_PX);
      const sub = ringToSubpath(clippedOuter, tol, minIsland);
      if (sub) {
        landParts.push(sub);
        for (const h of lp.holes) {
          if (!boxesOverlap(h.bbox, geoBB)) continue;
          const clippedHole = clipPolygonSH(h.coords.map(proj), 0, 0, W_PX, H_PX);
          const hSub = ringToSubpath(clippedHole, tol, Math.max(1.5, minIsland));
          if (hSub) landParts.push(hSub);
        }
      }
    }
  }
  const landD = skipCoast ? `M0,0H${W_PX}V${H_PX}H0Z` : landParts.join('');

  // 2. Coastlines (Liang-Barsky clipped to viewport)
  const coastParts = [];
  if (!skipCoast) {
    for (const cl of coastLines) {
      if (!boxesOverlap(cl.bbox, geoBB)) continue;
      for (const seg of clipPolylineLB(cl.coords.map(proj), 0, 0, W_PX, H_PX)) {
        const s = lineToSubpath(seg, tol);
        if (s) coastParts.push(s);
      }
    }
  }
  const coastD = coastParts.join('');

  // 3. Highland / plateau relief
  let reliefD = '';
  if (includeRelief) {
    const rParts = [];
    const rTol = Math.max(0.8, tol * 1.4);
    for (const rp of reliefPolys) {
      if (!boxesOverlap(rp.bbox, geoBB)) continue;
      const clipped = clipPolygonSH(rp.outer.map(proj), 0, 0, W_PX, H_PX);
      const s = ringToSubpath(clipped, rTol, 6);
      if (s) rParts.push(s);
    }
    reliefD = rParts.join('');
  }

  // 4. Lakes
  const lakeParts = [];
  for (const lk of lakePolys) {
    if (!boxesOverlap(lk.bbox, geoBB)) continue;
    if (spanLon > 35 && lk.sr > 5) continue;
    if (spanLon > 15 && lk.sr > 8) continue;
    const clipped = clipPolygonSH(lk.outer.map(proj), 0, 0, W_PX, H_PX);
    const s = ringToSubpath(clipped, tol, 2.5);
    if (s) lakeParts.push(s);
  }
  const lakeD = lakeParts.join('');

  // 5. Tapered rivers (3 buckets, strictly clipped to [0..400] x [0..310])
  const rivMajor = [];
  const rivMed = [];
  const rivMinor = [];
  if (!skipRivers) {
    for (const rv of riverLines) {
      if (rv.sr > maxSR) continue;
      if (!boxesOverlap(rv.bbox, geoBB)) continue;
      const isMajor = rv.sw >= 1.5 || MAJOR_RIVER_RE.test(rv.name);
      const isMed = !isMajor && rv.sw >= 0.8;
      if (opts.dropMinor && !isMajor && !isMed) continue;
      for (const seg of clipPolylineLB(rv.coords.map(proj), 0, 0, W_PX, H_PX)) {
        const s = lineToSubpath(seg, tol);
        if (!s) continue;
        if (isMajor) rivMajor.push(s);
        else if (isMed) rivMed.push(s);
        else rivMinor.push(s);
      }
    }
  }

  // 6. Graticule
  const gridD = buildGraticule(W, E, N, S);

  // Assemble self-contained SVG (inline styles only; loaded via <image href="...svg">)
  const defs = [];
  defs.push('<clipPath id="vp"><rect width="400" height="310"/></clipPath>');
  if (reliefD && clipReliefToLand && landD) {
    defs.push(`<clipPath id="land"><path clip-rule="evenodd" d="${landD}"/></clipPath>`);
  }

  const lines = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 310">',
    '  <!-- Public-domain Natural Earth 1:10m base map (land, coastline, rivers, lakes, physical regions). -->',
    `  <defs>${defs.join('')}</defs>`,
    '  <rect width="400" height="310" fill="#c4dfe0"/>',
    '  <g clip-path="url(#vp)">',
  ];
  if (coastD) {
    lines.push(`    <path fill="none" stroke="#dcebed" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" d="${coastD}"/>`);
    lines.push(`    <path fill="none" stroke="#b4d3d6" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" d="${coastD}"/>`);
  }
  if (landD) {
    lines.push(`    <path fill="#f6efdb" fill-rule="evenodd" d="${landD}"/>`);
  }
  if (reliefD) {
    const attr = clipReliefToLand && landD ? ' clip-path="url(#land)"' : '';
    lines.push(`    <path${attr} fill="#e7dcc1" fill-opacity=".42" d="${reliefD}"/>`);
  }
  if (gridD) {
    lines.push(`    <path fill="none" stroke="#507873" stroke-opacity=".11" stroke-width=".7" d="${gridD}"/>`);
  }
  if (lakeD) {
    lines.push(`    <path fill="#b9d6da" stroke="#7aa4aa" stroke-width=".6" fill-rule="evenodd" d="${lakeD}"/>`);
  }
  if (rivMinor.length) {
    lines.push(`    <path fill="none" stroke="#5d939f" stroke-opacity=".8" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round" d="${rivMinor.join('')}"/>`);
  }
  if (rivMed.length) {
    lines.push(`    <path fill="none" stroke="#5d939f" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" d="${rivMed.join('')}"/>`);
  }
  if (rivMajor.length) {
    lines.push(`    <path fill="none" stroke="#5d939f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${rivMajor.join('')}"/>`);
  }
  if (coastD) {
    lines.push(`    <path fill="none" stroke="#7ea49f" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" d="${coastD}"/>`);
  }
  lines.push('  </g>');
  lines.push('</svg>');
  const svg = `${lines.join('\n')}\n`;
  return { svg, landD, coastD, rivCount: rivMajor.length + rivMed.length + rivMinor.length };
}

function assertSvgValid(id, svg, landD) {
  if (!svg.includes('viewBox="0 0 400 310"')) throw new Error(`${id}: missing viewBox`);
  if (/NaN|Infinity/.test(svg)) throw new Error(`${id}: contains NaN/Infinity`);
  if (!landD) throw new Error(`${id}: empty land path`);
  const bytes = Buffer.byteLength(svg, 'utf8');
  if (bytes >= MAX_SVG_BYTES) throw new Error(`${id}: ${bytes} bytes exceeds ${MAX_SVG_BYTES}`);

  // Check every river path coordinate stays inside [-1..401] x [-1..311]
  for (const m of svg.matchAll(/stroke="#5d939f"[^>]*d="([^"]+)"/g)) {
    const nums = m[1].match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
    for (let i = 0; i + 1 < nums.length; i += 2) {
      const x = nums[i];
      const y = nums[i + 1];
      if (x < -1 || x > 401 || y < -1 || y > 311) {
        throw new Error(`${id}: offscreen river coord (${x},${y})`);
      }
    }
  }
  return bytes;
}

mkdirSync(OUT_DIR, { recursive: true });
let maxBytes = 0;
let maxId = '';
let totalBytes = 0;
const retryProfiles = [
  { tol: 0.45 },
  { tol: 0.65 },
  { tol: 0.9, minIsland: 2.2 },
  { tol: 1.2, minIsland: 2.8, clipReliefToLand: false },
  { tol: 1.6, minIsland: 3.4, clipReliefToLand: false, dropMinor: true },
  { tol: 2.2, minIsland: 4.0, clipReliefToLand: false, dropMinor: true },
  { tol: 2.8, minIsland: 4.5, includeRelief: false, dropMinor: true },
];

for (const [id, W, E, N, S] of MAPS) {
  let chosen = null;
  let chosenTol = 0;
  for (const prof of retryProfiles) {
    const res = renderMap(id, W, E, N, S, prof);
    if (Buffer.byteLength(res.svg, 'utf8') < MAX_SVG_BYTES - 1500 || prof === retryProfiles[retryProfiles.length - 1]) {
      chosen = res;
      chosenTol = prof.tol;
      break;
    }
  }
  const bytes = assertSvgValid(id, chosen.svg, chosen.landD);
  writeFileSync(join(OUT_DIR, `${id}.svg`), chosen.svg);
  totalBytes += bytes;
  if (bytes > maxBytes) {
    maxBytes = bytes;
    maxId = id;
  }
  if (bytes > 22000 || SKIP_RIVERS.has(id) || id.startsWith('dse-')) {
    console.log(`  ${id.padEnd(14)} ${(bytes / 1024).toFixed(1).padStart(5)} KB  tol=${chosenTol}  riv=${chosen.rivCount}${SKIP_RIVERS.has(id) ? ' (skip)' : ''}`);
  }
}

console.log(`Generated ${MAPS.length} public/maps/*.svg | total ${(totalBytes / 1024).toFixed(1)} KB | max ${maxId} ${(maxBytes / 1024).toFixed(1)} KB`);
