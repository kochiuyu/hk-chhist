/**
 * Build a lightweight /places/ base map from the Eurasia Silk Road atlas.
 * Simulations keep the full-resolution source map; this file is places-only.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const source = JSON.parse(readFileSync('src/data/simulations/eurasia-silk-road-base-map.json', 'utf8'));

function round1(value) {
  return Math.round(value * 10) / 10;
}

function parsePath(d) {
  const tokens = String(d).match(/[MmLlZz]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) || [];
  const subpaths = [];
  let current = null;
  let i = 0;
  let cmd = 'M';
  let cx = 0;
  let cy = 0;
  const start = () => {
    current = { closed: false, points: [] };
    subpaths.push(current);
  };
  while (i < tokens.length) {
    const token = tokens[i];
    if (/^[MmLlZz]$/.test(token)) {
      cmd = token;
      i += 1;
      if (cmd === 'Z' || cmd === 'z') {
        if (current) current.closed = true;
        continue;
      }
    }
    if (cmd === 'M' || cmd === 'L') {
      const x = Number(tokens[i]);
      const y = Number(tokens[i + 1]);
      i += 2;
      if (cmd === 'M' || !current) start();
      current.points.push([x, y]);
      cx = x;
      cy = y;
      if (cmd === 'M') cmd = 'L';
    } else if (cmd === 'm' || cmd === 'l') {
      const x = cx + Number(tokens[i]);
      const y = cy + Number(tokens[i + 1]);
      i += 2;
      if (cmd === 'm' || !current) start();
      current.points.push([x, y]);
      cx = x;
      cy = y;
      if (cmd === 'm') cmd = 'l';
    } else {
      throw new Error(`Unsupported path command ${cmd}`);
    }
  }
  return subpaths.filter((path) => path.points.length > 1);
}

function perpendicularDistance(point, start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  if (dx === 0 && dy === 0) return Math.hypot(point[0] - start[0], point[1] - start[1]);
  const t = ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / (dx * dx + dy * dy);
  return Math.hypot(point[0] - (start[0] + t * dx), point[1] - (start[1] + t * dy));
}

function douglasPeucker(points, tolerance) {
  if (points.length <= 2) return points.slice();
  let maxDist = 0;
  let index = 0;
  const last = points.length - 1;
  for (let i = 1; i < last; i += 1) {
    const dist = perpendicularDistance(points[i], points[0], points[last]);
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
  return [points[0], points[last]];
}

function bboxSize(points) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x, y] of points) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return Math.max(maxX - minX, maxY - minY);
}

function inDetailBox(points) {
  // Keep extra coastline detail around Hong Kong, the Pearl River mouth, Hainan, and Taiwan.
  return points.some(([x, y]) => (
    (x >= 600 && x <= 760 && y >= 330 && y <= 480)
    || (x >= 690 && x <= 790 && y >= 300 && y <= 440)
  ));
}

function simplifySubpath(path, tolerance, minSize) {
  const localTolerance = inDetailBox(path.points) ? Math.min(tolerance, 0.08) : tolerance;
  let points = douglasPeucker(path.points, localTolerance);
  if (path.closed && points.length > 2) {
    const first = points[0];
    const last = points[points.length - 1];
    if (first[0] !== last[0] || first[1] !== last[1]) points = points.concat([first]);
  }
  if (points.length < (path.closed ? 4 : 2)) return null;
  if (path.closed && bboxSize(points) < minSize) return null;
  return { closed: path.closed, points };
}

function serialize(subpaths) {
  return subpaths.map((path) => {
    const body = path.points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${round1(x)} ${round1(y)}`).join('');
    return path.closed ? `${body}Z` : body;
  }).join('');
}

function simplifyPath(d, tolerance, minSize = 0) {
  return serialize(parsePath(d).map((path) => simplifySubpath(path, tolerance, minSize)).filter(Boolean));
}

const land = simplifyPath(source.land.d, 0.38, 1.05);
const lakes = (source.lakes || []).map((lake) => ({
  id: lake.id,
  d: simplifyPath(lake.d, 0.35, 0.4),
})).filter((lake) => lake.d);
const rivers = (source.rivers || [])
  .filter((river) => ['yellow-river', 'yangtze-river', 'huai-river', 'pearl-river', 'tarim-river'].includes(river.id))
  .map((river) => ({
    id: river.id,
    d: simplifyPath(river.d, 0.4, 0),
  }))
  .filter((river) => river.d);

const output = {
  id: 'places-base-map',
  sourceMapId: source.id,
  viewBox: source.viewBox,
  sea: { fill: source.sea.fill },
  land: {
    d: land,
    fill: '#f4efe4',
    stroke: source.land.stroke,
  },
  lakes,
  rivers,
};

writeFileSync('src/data/places-base-map.json', `${JSON.stringify(output)}\n`);
console.log(JSON.stringify({
  land: land.length,
  lakes: lakes.reduce((sum, lake) => sum + lake.d.length, 0),
  rivers: rivers.reduce((sum, river) => sum + river.d.length, 0),
  total: land.length + lakes.reduce((sum, lake) => sum + lake.d.length, 0) + rivers.reduce((sum, river) => sum + river.d.length, 0),
  landSubpaths: land.split('M').length - 1,
}, null, 2));
