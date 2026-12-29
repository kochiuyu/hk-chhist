#!/usr/bin/env node
/**
 * Build the Batch H Pearl River estuary projected historical-atlas base map
 * from Natural Earth public-domain data, using the same Albers pipeline as
 * china-base-map.json.
 *
 * Usage: node scripts/build-s1-batch-h-base-map.mjs
 *
 * Writes:
 *   src/data/simulations/pearl-river-estuary-base-map.json
 */
import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, 'scripts/.cache/natural-earth');
const WIDTH = 960;
const HEIGHT = 640;
const VIEW = { x0: 0, y0: 0, x1: WIDTH, y1: HEIGHT };

const SOURCES = {
  land: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_land.geojson',
  coastline: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_coastline.geojson',
  rivers: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_rivers_lake_centerlines.geojson',
  lakes: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_lakes.geojson',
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
  const scale = Math.max(WIDTH / (maxX - minX), HEIGHT / (maxY - minY)) * (spec.fitScale ?? 1.02);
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

function collectRiver(features, names, frame) {
  const lines = [];
  for (const feature of features) {
    if (!names.includes(feature.properties?.name)) continue;
    if (feature.properties?.featurecla && feature.properties.featurecla !== 'River' && feature.properties.featurecla !== 'Lake Centerline') continue;
    for (const line of geometryLines(feature.geometry)) {
      if (line.some(([lon, lat]) => inExpandedFrame(lon, lat, frame, 2))) lines.push(line);
    }
  }
  return stitchLines(lines);
}

function smoothRiver(points, projection, tolerance = 1.15) {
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

function loc(zhHK, zhCN, en) {
  return { 'zh-HK': zhHK, 'zh-CN': zhCN, en };
}

async function buildMap(spec, geo) {
  const projection = makeProjection(spec);
  const { land, coastline, rivers, lakes } = geo;
  const frame = spec.frame;

  const landPaths = [];
  for (const feature of land.features) {
    for (const polygon of geometryRings(feature.geometry)) {
      const outer = clipRingLonLat(polygon[0], frame);
      if (outer.length < 3) continue;
      const projected = clipRingView(outer.map(([lon, lat]) => projection.project(lon, lat)));
      if (projected.length < 3) continue;
      const simplified = douglasPeucker(projected, spec.landTolerance);
      if (simplified.length >= 3) landPaths.push(pathFromPoints(simplified, true));
    }
  }

  const coastPieces = [];
  for (const feature of coastline.features) {
    for (const line of geometryLines(feature.geometry)) {
      if (!line.some(([lon, lat]) => inExpandedFrame(lon, lat, frame, 1.2))) continue;
      for (const piece of clipLineLonLat(line, frame, 0.3)) {
        const projected = piece.map(([lon, lat]) => projection.project(lon, lat));
        for (const visible of liangBarskyView(projected)) {
          const simplified = douglasPeucker(visible, spec.coastTolerance);
          if (simplified.length >= 2) coastPieces.push(simplified);
        }
      }
    }
  }
  const coastPaths = stitchProjected(coastPieces).map((line) => pathFromPoints(line));

  const lakePaths = [];
  for (const feature of lakes.features) {
    const name = feature.properties.name;
    if (!spec.lakeNames.has(name)) continue;
    for (const polygon of geometryRings(feature.geometry)) {
      const ring = openRing(polygon[0]);
      if (!ring.some(([lon, lat]) => inExpandedFrame(lon, lat, frame, 0.2))) continue;
      const projected = ring.map(([lon, lat]) => projection.project(lon, lat));
      const simplified = douglasPeucker(projected, spec.lakeTolerance);
      if (simplified.length >= 3) {
        const [cx, cy] = projected.reduce((acc, p) => [acc[0] + p[0], acc[1] + p[1]], [0, 0]).map((v) => v / projected.length);
        const named = spec.lakeLabels[name];
        const offset = spec.lakeOffsets?.[name] ?? [0, 0];
        lakePaths.push({
          id: name,
          d: pathFromPoints(simplified, true),
          label: { x: round1(cx + offset[0]), y: round1(cy + offset[1]) },
          ...(named ? { name: named } : {}),
        });
      }
    }
  }

  const riverOut = spec.rivers.map((river) => {
    let points = [];
    if (river.points) points = river.points;
    else {
      const collected = collectRiver(rivers.features, river.names, frame);
      points = collected[0] ?? [];
      if (river.append) points = points.concat(river.append);
      if (river.filter) points = points.filter(river.filter);
    }
    const parts = smoothRiver(points, projection, river.tolerance);
    const built = riverSegments(parts, river.widths);
    const label = river.labelLonLat
      ? (() => { const [x, y] = projection.project(river.labelLonLat[0], river.labelLonLat[1]); return { x: round1(x + (river.labelNudge?.[0] ?? 0)), y: round1(y + (river.labelNudge?.[1] ?? 0)), angle: river.labelAngle ?? 0 }; })()
      : labelAlong(built.labelPoints, river.labelT, river.offset);
    const labelEn = river.labelEnLonLat
      ? (() => { const [x, y] = projection.project(river.labelEnLonLat[0], river.labelEnLonLat[1]); return { x: round1(x + (river.labelEnNudge?.[0] ?? 0)), y: round1(y + (river.labelEnNudge?.[1] ?? 0)), angle: river.labelEnAngle ?? river.labelAngle ?? 0 }; })()
      : labelAlong(built.labelPoints, river.labelEnT ?? river.labelT, river.labelEnOffset ?? river.offset);
    return { id: river.id, name: river.name, d: built.d, segments: built.segments, label, labelEn };
  }).filter((river) => river.d);

  const terrain = spec.ridges.map((item) => {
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
    Object.entries(spec.places).map(([id, [lon, lat]]) => {
      const [x, y] = projection.project(lon, lat);
      return [id, { lon, lat, x: round1(x), y: round1(y) }];
    }),
  );

  const waters = spec.waters.map((item) => {
    const [x, y] = projection.project(item.lon, item.lat);
    return { id: item.id, name: item.name, x: round1(x), y: round1(y) };
  });

  const passes = (spec.passes ?? []).map((pass) => {
    const [x, y] = projection.project(pass.lon, pass.lat);
    return {
      id: pass.id,
      name: pass.name,
      lon: pass.lon,
      lat: pass.lat,
      x: round1(x),
      y: round1(y),
      label: pass.label,
      labelEn: pass.labelEn,
    };
  });

  const north = projection.project(spec.northLonLat[0], spec.northLonLat[1]);

  return {
    id: spec.id,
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
      frame,
      fit: { scale: projection.scale, minX: projection.minX, maxY: projection.maxY, ox: projection.ox, oy: projection.oy },
      source: 'Natural Earth 1:10m land, coastline, rivers and lakes (public domain)',
    },
    disclaimer: spec.disclaimer,
    badge: loc('歷史示意圖', '历史示意图', 'Schematic Historical Map'),
    sea: { fill: '#d4e2e8', shallow: '#c3d4dc' },
    mobileViewBox: spec.mobileViewBox,
    land: {
      d: landPaths.join(''),
      coast: coastPaths.join(''),
      fill: '#f4efe4',
      stroke: '#8e8575',
      strokeWidth: 1.05,
    },
    lakes: lakePaths,
    grid: { d: graticule(projection, spec.gridLon, spec.gridLat), stroke: '#8e8575', opacity: 0.12 },
    rivers: riverOut,
    terrain,
    waters,
    places: projectedPlaces,
    passes,
    north: {
      x: round1(north[0]),
      y: round1(north[1]),
      label: loc('北', '北', 'N'),
    },
    _debug: { landPaths: landPaths.length, coastPaths: coastPaths.length, rivers: riverOut.map((r) => r.id), lakes: lakePaths.map((l) => l.id) },
  };
}

const PEARL_ESTUARY = {
  id: 'pearl-river-estuary',
  frame: { lon0: 112.05, lon1: 115.05, lat0: 21.42, lat1: 23.88 },
  lon0: 113.50,
  lat0: 22.60,
  lat1: 21.80,
  lat2: 23.40,
  fitScale: 0.96,
  landTolerance: 0.16,
  coastTolerance: 0.14,
  lakeTolerance: 0.22,
  gridLon: 0.5,
  gridLat: 0.5,
  mobileViewBox: '16 8 928 624',
  northLonLat: [114.72, 23.52],
  lakeNames: new Set(),
  lakeLabels: {},
  lakeOffsets: {},
  rivers: [
    {
      id: 'west-river',
      name: loc('西江', '西江', 'West River'),
      names: ['Xi'],
      widths: [1.6, 2.2, 2.8, 3.4],
      labelLonLat: [112.42, 23.22],
      labelNudge: [8, -16],
      labelAngle: 6,
      labelEnLonLat: [112.38, 23.28],
      labelEnNudge: [6, -18],
      labelEnAngle: 4,
      tolerance: 0.55,
    },
    {
      id: 'pearl-river',
      name: loc('珠江', '珠江', 'Pearl River'),
      points: [
        [113.26, 23.13],
        [113.32, 22.96],
        [113.42, 22.78],
        [113.52, 22.60],
        [113.60, 22.42],
        [113.68, 22.22],
        [113.72, 22.02],
      ],
      widths: [1.7, 2.3, 3.0, 3.6],
      labelLonLat: [112.92, 22.92],
      labelNudge: [-8, 0],
      labelAngle: 72,
      labelEnLonLat: [112.86, 22.86],
      labelEnNudge: [-10, 2],
      labelEnAngle: 70,
      tolerance: 0.4,
    },
  ],
  ridges: [],
  waters: [
    { id: 'pearl-estuary', name: loc('珠江口', '珠江口', 'Pearl estuary'), lon: 113.48, lat: 22.38 },
    { id: 'south-china-sea', name: loc('南海', '南海', 'South China Sea'), lon: 113.38, lat: 21.88 },
  ],
  places: {
    guangzhou: [113.26, 23.13],
    tuenmun: [113.97, 22.39],
  },
  passes: [],
  disclaimer: loc(
    '歷史示意圖：海岸與西江按真實地理投影繪製；珠江水道與航道只標示相對走向，屯門軍鎮確切位置仍有爭議。',
    '历史示意图：海岸与西江按真实地理投影绘制；珠江水道与航道只标示相对走向，屯门军镇确切位置仍有争议。',
    'Schematic historical map: coasts and the West River use a real geographic projection. The Pearl River channel and sea routes show relative directions. The exact site of the Tuen Mun garrison remains uncertain.',
  ),
};

async function main() {
  const geo = {
    land: await loadGeojson('ne_10m_land', SOURCES.land),
    coastline: await loadGeojson('ne_10m_coastline', SOURCES.coastline),
    rivers: await loadGeojson('ne_10m_rivers_lake_centerlines', SOURCES.rivers),
    lakes: await loadGeojson('ne_10m_lakes', SOURCES.lakes),
  };

  const riverNames = new Set();
  for (const feature of geo.rivers.features) {
    const name = feature.properties?.name;
    if (name) riverNames.add(name);
  }
  const interesting = [...riverNames].filter((name) => /^(Xi|Bei|Dong)$/i.test(name) || /pearl|zhu/i.test(name));
  console.log('river names of interest:', interesting.sort().join(', '));

  for (const spec of [PEARL_ESTUARY]) {
    const map = await buildMap(spec, geo);
    const debug = map._debug;
    delete map._debug;
    const out = join(ROOT, 'src/data/simulations/pearl-river-estuary-base-map.json');
    writeFileSync(out, `${JSON.stringify(map, null, 2)}\n`);
    console.log(`Wrote ${out} (${Math.round(readFileSync(out).length / 1024)} KB)`);
    console.log(' ', debug);
    for (const [id, place] of Object.entries(map.places)) {
      const inside = place.x >= 16 && place.x <= 944 && place.y >= 16 && place.y <= 624;
      console.log(`  ${id}: ${place.x}, ${place.y}${inside ? '' : ' OUT OF CROP'}`);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
