#!/usr/bin/env node
/**
 * Build the Batch 3 projected historical-atlas base maps from Natural Earth
 * public-domain data, using the same Albers pipeline as china-base-map.json.
 *
 * Usage: node scripts/build-s1-batch3-base-maps.mjs
 *
 * Writes:
 *   src/data/simulations/eurasia-silk-road-base-map.json
 *   src/data/simulations/middle-yangtze-huai-base-map.json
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
    return { id: river.id, name: river.name, d: built.d, segments: built.segments, label, labelEn, ...(river.hideLabel ? { hideLabel: true } : {}) };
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
      ...(item.hideLabel ? { hideLabel: true } : {}),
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

const EURASIA = {
  id: 'eurasia-silk-road',
  frame: { lon0: 50.0, lon1: 145.0, lat0: 4.2, lat1: 48.0 },
  lon0: 96.0,
  lat0: 28.0,
  lat1: 15.0,
  lat2: 40.0,
  fitScale: 0.94,
  landTolerance: 0.38,
  coastTolerance: 0.28,
  lakeTolerance: 0.4,
  gridLon: 10,
  gridLat: 8,
  mobileViewBox: '20 10 920 612',
  northLonLat: [138.4, 45.6],
  lakeNames: new Set(['Qinghai Hu', 'Dongting Hu', 'Poyang Hu', 'Chao Hu', 'Tai Hu']),
  lakeLabels: {
    'Qinghai Hu': loc('青海湖', '青海湖', 'Qinghai'),
    'Dongting Hu': loc('洞庭', '洞庭', 'Dongting'),
  },
  lakeOffsets: { 'Qinghai Hu': [-18, -14], 'Dongting Hu': [22, 16] },
  rivers: [
    { id: 'yellow-river', name: loc('黃河', '黄河', 'Yellow River'), names: ['Huang'], widths: [1.2, 1.7, 2.3, 2.9], labelLonLat: [111.8, 41.2], labelNudge: [8, -12], labelAngle: 12, labelEnLonLat: [112.2, 41.4], labelEnNudge: [10, -14], labelEnAngle: 10, tolerance: 1.2 },
    { id: 'yangtze-river', name: loc('長江', '长江', 'Yangtze River'), names: ['Chang Jiang', 'Yangtze'], widths: [1.3, 1.9, 2.5, 3.1], labelLonLat: [117.6, 30.2], labelNudge: [0, 16], labelAngle: 18, labelEnLonLat: [105.4, 29.2], labelEnNudge: [0, 18], labelEnAngle: 8, tolerance: 1.25 },
    { id: 'tarim-river', name: loc('塔里木河', '塔里木河', 'Tarim River'), names: ['Tarim'], widths: [1.05, 1.45, 1.9], labelLonLat: [84.2, 39.8], labelNudge: [0, 12], labelAngle: 4, labelEnLonLat: [84.2, 39.8], labelEnNudge: [0, 14], labelEnAngle: 4, tolerance: 1.1 },
    { id: 'amu-darja', name: loc('阿姆河', '阿姆河', 'Amu Darya'), names: ['Amu  Darya', 'Amu Darya', 'Oxus'], widths: [1.05, 1.45, 1.85], labelLonLat: [56.2, 43.4], labelNudge: [-4, -8], labelAngle: 18, labelEnLonLat: [55.6, 43.0], labelEnNudge: [-6, -6], labelEnAngle: 16, tolerance: 1.05 },
    { id: 'ganges', name: loc('恆河', '恒河', 'Ganges'), names: ['Ganges'], widths: [1.15, 1.6, 2.1], labelLonLat: [87.6, 24.8], labelNudge: [0, 16], labelAngle: -8, labelEnLonLat: [88.2, 24.4], labelEnNudge: [0, 16], labelEnAngle: -6, tolerance: 1.1 },
    {
      id: 'huai-river',
      name: loc('淮河', '淮河', 'Huai River'),
      names: ['Huai'],
      append: [
        [116.76, 32.62], [116.96, 32.69], [117.18, 32.78], [117.56, 32.95],
        [118.08, 33.16], [118.58, 33.34], [119.12, 33.58], [119.72, 33.85], [120.10, 34.02],
      ],
      widths: [1.0, 1.4, 1.8],
      labelLonLat: [113.8, 32.8],
      labelNudge: [0, -10],
      labelAngle: 4,
      labelEnLonLat: [113.8, 32.8],
      labelEnNudge: [-26, -6],
      labelEnAngle: 4,
      tolerance: 1.2,
    },
    { id: 'pearl-river', name: loc('珠江', '珠江', 'Pearl River'), names: ['Xi', 'Pearl'], widths: [0.95, 1.3], labelLonLat: [111.5, 23.2], labelNudge: [0, 0], labelAngle: 0, tolerance: 1.0, hideLabel: true },
  ],
  ridges: [
    { id: 'tian-shan', name: loc('天山', '天山', 'Tian Shan'), points: [[74.6, 40.4], [78.2, 41.6], [82.0, 42.4], [86.0, 42.8], [90.2, 43.2], [94.0, 43.4]], labelT: 0.78, offset: [0, -18], labelEnT: 0.82, labelEnOffset: [0, -20], tickEvery: 5, tickScale: 2.6 },
    { id: 'pamirs', name: loc('蔥嶺', '葱岭', 'Pamirs'), points: [[71.4, 39.2], [72.6, 38.4], [73.8, 37.6], [74.8, 36.8], [75.4, 36.0]], labelT: 0.88, offset: [10, 18], labelEnT: 0.9, labelEnOffset: [12, 20], tickEvery: 4, tickScale: 2.5 },
    { id: 'kunlun', name: loc('崑崙山', '昆仑山', 'Kunlun'), points: [[76.5, 36.4], [80.5, 36.2], [84.5, 36.0], [88.5, 36.2], [92.5, 36.4], [96.0, 36.2]], labelT: 0.72, offset: [0, 16], labelEnT: 0.78, labelEnOffset: [0, 18], tickEvery: 5, tickScale: 2.6 },
    { id: 'himalaya', name: loc('喜馬拉雅', '喜马拉雅', 'Himalaya'), points: [[78.0, 31.2], [82.0, 29.6], [86.0, 28.4], [90.0, 28.0], [94.0, 28.4], [97.5, 28.8]], labelT: 0.35, offset: [0, 18], labelEnT: 0.35, labelEnOffset: [0, 20], tickEvery: 5, tickScale: 2.7 },
    { id: 'qinling', name: loc('秦嶺', '秦岭', 'Qinling'), points: [[105.2, 34.38], [107.4, 33.96], [109.55, 33.66], [112.4, 33.42]], labelT: 0.35, offset: [0, 20], labelEnT: 0.35, labelEnOffset: [0, 22], tickEvery: 5, tickScale: 2.4 },
  ],
  waters: [
    { id: 'persian-gulf', name: loc('波斯灣', '波斯湾', 'Persian Gulf'), lon: 56.2, lat: 26.8 },
    { id: 'arabian-sea', name: loc('阿拉伯海', '阿拉伯海', 'Arabian Sea'), lon: 64.5, lat: 16.5 },
    { id: 'bay-of-bengal', name: loc('孟加拉灣', '孟加拉湾', 'Bay of Bengal'), lon: 89.5, lat: 14.5 },
    { id: 'south-china-sea', name: loc('南海', '南海', 'South China Sea'), lon: 111.5, lat: 13.4 },
    { id: 'east-china-sea', name: loc('東海', '东海', 'East China Sea'), lon: 126.2, lat: 28.6 },
    { id: 'sea-of-japan', name: loc('日本海', '日本海', 'Sea of Japan'), lon: 136.8, lat: 43.2 },
    { id: 'malacca', name: loc('馬六甲海峽', '马六甲海峡', 'Malacca Strait'), lon: 96.4, lat: 6.4 },
  ],
  places: {
    changan: [108.94, 34.26],
    dunhuang: [94.66, 40.14],
    loulan: [89.91, 40.52],
    qiuci: [82.96, 41.72],
    shule: [75.99, 39.47],
    dayuan: [71.78, 40.38],
    yuezhi: [66.90, 36.76],
    parthia: [51.39, 35.69],
    luoyang: [112.45, 34.62],
    yangzhou: [119.41, 32.39],
    lhasa: [91.17, 29.65],
    nalanda: [85.44, 25.14],
    nara: [135.80, 34.69],
    guangzhou: [113.26, 23.13],
    tuenmun: [113.97, 22.39],
    kedah: [100.49, 5.65],
  },
  passes: [
    { id: 'yumen-pass', name: loc('玉門關', '玉门关', 'Yumen Pass'), lon: 93.86, lat: 40.35, label: { dx: -18, dy: -16 }, labelEn: { dx: 16, dy: -16 } },
  ],
  disclaimer: loc(
    '歷史示意圖：海岸、河流與山川按真實地理投影繪製；絲路與海路只標示相對走向，並非精確古界。',
    '历史示意图：海岸、河流与山川按真实地理投影绘制；丝路与海路只标示相对走向，并非精确古界。',
    'Schematic historical map: coasts, rivers and mountains use a real geographic projection. Silk Road and sea routes show relative directions, not precise ancient frontiers.',
  ),
};

const SILK_ROAD_OVERLAND = {
  id: 'silk-road-overland',
  frame: { lon0: 45.0, lon1: 120.0, lat0: 16.0, lat1: 52.0 },
  lon0: 82.0,
  lat0: 36.0,
  lat1: 26.0,
  lat2: 45.0,
  fitScale: 0.96,
  landTolerance: 0.34,
  coastTolerance: 0.25,
  lakeTolerance: 0.35,
  gridLon: 10,
  gridLat: 8,
  mobileViewBox: '18 10 924 616',
  northLonLat: [115.5, 48.0],
  lakeNames: new Set(['Qinghai Hu', 'Dongting Hu', 'Poyang Hu', 'Issyk Kul', 'Aral Sea']),
  lakeLabels: {
    'Qinghai Hu': loc('青海湖', '青海湖', 'Qinghai'),
  },
  lakeOffsets: { 'Qinghai Hu': [0, 18] },
  rivers: [
    { id: 'yellow-river', name: loc('黃河', '黄河', 'Yellow River'), names: ['Huang'], widths: [1.3, 1.8, 2.4, 3.0], labelLonLat: [108.5, 41.2], labelNudge: [0, -10], labelAngle: 2, labelEnLonLat: [108.5, 41.2], labelEnNudge: [0, -12], labelEnAngle: 2, tolerance: 1.1 },
    { id: 'wei-river', name: loc('渭水', '渭水', 'Wei River'), names: ['Wei'], widths: [1.05, 1.4, 1.8], labelLonLat: [105.0, 34.7], labelNudge: [-8, -10], labelAngle: 4, labelEnLonLat: [104.8, 34.7], labelEnNudge: [-10, -12], labelEnAngle: 4, tolerance: 0.95 },
    { id: 'yangtze-river', name: loc('長江', '长江', 'Yangtze River'), names: ['Chang Jiang', 'Yangtze'], widths: [1.4, 2.0, 2.6, 3.2], labelLonLat: [109.5, 30.2], labelNudge: [0, 18], labelAngle: 10, labelEnLonLat: [109.5, 30.2], labelEnNudge: [0, 20], labelEnAngle: 10, tolerance: 1.15 },
    { id: 'tarim-river', name: loc('塔里木河', '塔里木河', 'Tarim River'), names: ['Tarim'], widths: [1.15, 1.55, 2.0], labelLonLat: [83.6, 39.4], labelNudge: [0, 0], labelAngle: 4, labelEnLonLat: [83.4, 39.4], labelEnNudge: [0, 0], labelEnAngle: 4, tolerance: 0.95 },
    { id: 'amu-darja', name: loc('阿姆河', '阿姆河', 'Amu Darya'), names: ['Amu  Darya', 'Amu Darya', 'Oxus'], widths: [1.15, 1.55, 2.0], labelLonLat: [60.8, 42.2], labelNudge: [8, -10], labelAngle: 22, labelEnLonLat: [60.2, 42.0], labelEnNudge: [6, -12], labelEnAngle: 22, tolerance: 1.0 },
    { id: 'syr-darya', name: loc('錫爾河', '锡尔河', 'Syr Darya'), names: ['Syr  Darya', 'Syr Darya', 'Syr'], widths: [0.95, 1.35], labelLonLat: [66.5, 43.2], labelNudge: [0, 0], labelAngle: 0, tolerance: 1.0, hideLabel: true },
  ],
  ridges: [
    { id: 'tian-shan', name: loc('天山', '天山', 'Tian Shan'), points: [[74.6, 40.8], [78.2, 41.8], [82.0, 42.6], [86.0, 43.0], [90.2, 43.4], [94.0, 43.6]], labelT: 0.56, offset: [0, -16], labelEnT: 0.56, labelEnOffset: [0, -18], tickEvery: 5, tickScale: 2.8 },
    { id: 'pamirs', name: loc('蔥嶺', '葱岭', 'Pamirs'), points: [[71.4, 39.2], [72.6, 38.4], [73.8, 37.6], [74.8, 36.8], [75.4, 36.0]], labelT: 0.92, offset: [0, 18], labelEnT: 0.92, labelEnOffset: [0, 20], tickEvery: 4, tickScale: 2.6 },
    { id: 'kunlun', name: loc('崑崙山', '昆仑山', 'Kunlun'), points: [[76.5, 36.4], [80.5, 36.2], [84.5, 36.0], [88.5, 36.2], [92.5, 36.4], [96.0, 36.2]], labelT: 0.5, offset: [0, 18], labelEnT: 0.5, labelEnOffset: [0, 20], tickEvery: 5, tickScale: 2.8 },
    { id: 'qilian', name: loc('祁連山', '祁连山', 'Qilian'), points: [[95.2, 39.0], [97.4, 38.6], [99.6, 38.0], [101.8, 37.4]], labelT: 0.25, offset: [-14, 22], labelEnT: 0.25, labelEnOffset: [-14, 24], tickEvery: 4, tickScale: 2.5 },
    { id: 'qinling', name: loc('秦嶺', '秦岭', 'Qinling'), points: [[105.2, 34.38], [107.4, 33.96], [109.55, 33.66], [112.4, 33.42]], labelT: 0.72, offset: [0, 22], labelEnT: 0.74, labelEnOffset: [0, 24], tickEvery: 5, tickScale: 2.5 },
  ],
  waters: [
    { id: 'persian-gulf', name: loc('波斯灣', '波斯湾', 'Persian Gulf'), lon: 53.5, lat: 26.8 },
    { id: 'bohai', name: loc('渤海', '渤海', 'Bohai Sea'), lon: 118.2, lat: 38.6 },
  ],
  places: {
    changan: [108.94, 34.26],
    dunhuang: [94.66, 40.14],
    loulan: [89.91, 40.52],
    qiuci: [82.96, 41.72],
    shule: [75.99, 39.47],
    dayuan: [71.78, 40.38],
    yuezhi: [66.90, 36.76],
    parthia: [51.39, 35.69],
    luoyang: [112.45, 34.62],
  },
  passes: [
    { id: 'yumen-pass', name: loc('玉門關', '玉门关', 'Yumen Pass'), lon: 93.86, lat: 40.35, label: { dx: -16, dy: -16 }, labelEn: { dx: -16, dy: -16 } },
  ],
  disclaimer: loc(
    '歷史示意圖：海岸、河流與山川按真實地理投影繪製，聚焦河西走廊、塔里木綠洲與中亞；疆域與路線只標示相對範圍與走向。',
    '历史示意图：海岸、河流与山川按真实地理投影绘制，聚焦河西走廊、塔里木绿洲与中亚；疆域与路线只标示相对范围与走向。',
    'Schematic historical map: real geographic projection focused on Hexi, the Tarim oases and Central Asia. Territories and routes show relative extent and direction.',
  ),
};

const YANGTZE_HUAI = {
  id: 'middle-yangtze-huai',
  frame: { lon0: 110.0, lon1: 120.0, lat0: 28.15, lat1: 34.5 },
  lon0: 115.0,
  lat0: 31.5,
  lat1: 29.2,
  lat2: 33.8,
  fitScale: 0.98,
  landTolerance: 0.18,
  coastTolerance: 0.16,
  lakeTolerance: 0.28,
  gridLon: 2,
  gridLat: 1,
  mobileViewBox: '18 8 924 616',
  northLonLat: [118.95, 33.85],
  lakeNames: new Set(['Dongting Hu', 'Poyang Hu', 'Chao Hu', 'Hongze Hu']),
  lakeLabels: {
    'Dongting Hu': loc('洞庭湖', '洞庭湖', 'Dongting'),
    'Poyang Hu': loc('鄱陽湖', '鄱阳湖', 'Poyang'),
    'Chao Hu': loc('巢湖', '巢湖', 'Chaohu'),
  },
  lakeOffsets: { 'Dongting Hu': [-18, 18], 'Poyang Hu': [16, 14], 'Chao Hu': [14, -10] },
  rivers: [
    { id: 'yangtze-river', name: loc('長江', '长江', 'Yangtze River'), names: ['Chang Jiang', 'Yangtze'], widths: [2.1, 2.8, 3.5, 4.2], labelLonLat: [116.4, 30.05], labelNudge: [0, 18], labelAngle: 12, labelEnLonLat: [116.35, 30.05], labelEnNudge: [0, 18], labelEnAngle: 12, tolerance: 0.85 },
    { id: 'han-river', name: loc('漢水', '汉水', 'Han River'), names: ['Han Shui', 'Hanshui', 'Han'], widths: [1.4, 1.9, 2.4], labelLonLat: [112.55, 31.55], labelNudge: [-16, 0], labelAngle: 70, labelEnLonLat: [112.35, 31.85], labelEnNudge: [-18, 0], labelEnAngle: 68, tolerance: 0.8 },
    {
      id: 'huai-river',
      name: loc('淮河', '淮河', 'Huai River'),
      names: ['Huai'],
      append: [
        [116.76, 32.62], [116.96, 32.69], [117.18, 32.78], [117.56, 32.95],
        [118.08, 33.16], [118.58, 33.34], [119.12, 33.58], [119.72, 33.85], [120.10, 34.02],
      ],
      widths: [1.5, 2.05, 2.6],
      labelLonLat: [115.4, 32.55],
      labelNudge: [0, -14],
      labelAngle: 8,
      labelEnLonLat: [114.6, 32.35],
      labelEnNudge: [0, 16],
      labelEnAngle: 6,
      tolerance: 0.9,
    },
    {
      id: 'fei-river',
      name: loc('淝水', '淝水', 'Fei River'),
      points: [[116.65, 31.88], [116.72, 32.06], [116.76, 32.24], [116.80, 32.42], [116.85, 32.58], [116.86, 32.65]],
      widths: [1.15, 1.5, 1.85],
      labelLonLat: [116.72, 32.12],
      labelNudge: [-18, 6],
      labelAngle: 78,
      labelEnLonLat: [116.72, 32.12],
      labelEnNudge: [-22, 6],
      labelEnAngle: 78,
      tolerance: 0.7,
    },
  ],
  ridges: [
    { id: 'dabie', name: loc('大別山', '大别山', 'Dabie'), points: [[114.6, 31.55], [115.3, 31.35], [116.0, 31.15], [116.55, 31.05]], labelT: 0.45, offset: [0, 16], labelEnT: 0.55, labelEnOffset: [0, 18], tickEvery: 4, tickScale: 2.8 },
    { id: 'bagong', name: loc('八公山', '八公山', 'Bagong Hills'), points: [[116.78, 32.52], [116.92, 32.62], [117.05, 32.70]], labelT: 0.9, offset: [52, -36], labelEnT: 0.92, labelEnOffset: [64, -38], tickEvery: 2, tickScale: 2.4, hideLabel: true },
  ],
  waters: [],
  places: {
    jiangling: [112.19, 30.35],
    wulin: [113.57, 29.88],
    chibi: [113.62, 29.87],
    xiakou: [114.30, 30.59],
    jianye: [118.79, 32.06],
    shouyang: [116.79, 32.57],
    luojian: [117.13, 32.65],
    bagong: [116.99, 32.63],
  },
  passes: [],
  disclaimer: loc(
    '歷史示意圖：長江、漢水、淮河與湖泊按真實地理投影繪製；戰場位置只標示相對範圍，並非精確古戰場界線。',
    '历史示意图：长江、汉水、淮河与湖泊按真实地理投影绘制；战场位置只标示相对范围，并非精确古战场界线。',
    'Schematic historical map: the Yangtze, Han and Huai rivers and lakes use a real geographic projection. Battle sites show relative positions, not precise ancient field boundaries.',
  ),
};

async function main() {
  const geo = {
    land: await loadGeojson('ne_10m_land', SOURCES.land),
    coastline: await loadGeojson('ne_10m_coastline', SOURCES.coastline),
    rivers: await loadGeojson('ne_10m_rivers_lake_centerlines', SOURCES.rivers),
    lakes: await loadGeojson('ne_10m_lakes', SOURCES.lakes),
  };

  const outputs = [
    [EURASIA, 'eurasia-silk-road-base-map.json'],
    [SILK_ROAD_OVERLAND, 'silk-road-overland-base-map.json'],
    [YANGTZE_HUAI, 'middle-yangtze-huai-base-map.json'],
  ];

  for (const [spec, filename] of outputs) {
    const map = await buildMap(spec, geo);
    const debug = map._debug;
    delete map._debug;
    const out = join(ROOT, `src/data/simulations/${filename}`);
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
