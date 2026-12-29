import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const NE_CACHE = join(ROOT, 'scripts/.cache/natural-earth');
const geoCache = new Map();

export function rad(deg) {
  return (deg * Math.PI) / 180;
}

export function round1(n) {
  return Math.round(n * 10) / 10;
}

export function rev(pts) {
  return pts.slice().reverse();
}

export function albersRaw(lon, lat, lon0, lat0, lat1, lat2) {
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

export function projectOn(map, lon, lat) {
  const { lon0, lat0, standardParallels, fit } = map.projection;
  const [lat1, lat2] = standardParallels;
  const [x, y] = albersRaw(lon, lat, lon0, lat0, lat1, lat2);
  return [
    round1(fit.ox + (x - fit.minX) * fit.scale),
    round1(fit.oy + (fit.maxY - y) * fit.scale),
  ];
}

export function projectPts(map, lonLatPoints) {
  return lonLatPoints.map(([lon, lat]) => projectOn(map, lon, lat));
}

export function densify(points, step = 7.5) {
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

export function pathFrom(map, points, close = true) {
  const projected = densify(points.map(([lon, lat]) => projectOn(map, lon, lat)), 7.5);
  const body = `M${projected[0][0]} ${projected[0][1]}${projected.slice(1).map(([x, y]) => `L${round1(x)} ${round1(y)}`).join('')}`;
  return close ? `${body}Z` : body;
}

export function openPathFrom(map, points) {
  return pathFrom(map, points, false);
}

export function loc(zhHK, zhCN, en) {
  return { 'zh-HK': zhHK, 'zh-CN': zhCN, en };
}

export function xy(map, lon, lat) {
  const [x, y] = projectOn(map, lon, lat);
  return { lon, lat, x, y };
}

export function arrowGeom(from, to, bend = 26) {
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

export function smoothWaypoints(map, lonLatPoints) {
  return lonLatPoints.map(([lon, lat]) => projectOn(map, lon, lat));
}

export function makeArrow(id, fromPlace, toPlace, label, bend, labelOffset, labelOffsetEn, kind, extra = {}) {
  const from = Array.isArray(fromPlace) ? fromPlace : [fromPlace.x, fromPlace.y];
  const to = Array.isArray(toPlace) ? toPlace : [toPlace.x, toPlace.y];
  const arrow = { id, ...arrowGeom(from, to, bend), label };
  if (labelOffset) arrow.labelOffset = labelOffset;
  if (labelOffsetEn) arrow.labelOffsetEn = labelOffsetEn;
  if (kind) arrow.kind = kind;
  return Object.assign(arrow, extra);
}

export function makeWaypointArrow(map, id, lonLatPoints, label, kind, extra = {}) {
  const pts = smoothWaypoints(map, lonLatPoints);
  const mid = pts[Math.floor(pts.length / 2)];
  const arrow = {
    id,
    from: pts[0],
    to: pts[pts.length - 1],
    controlPoint: mid,
    waypoints: pts,
    label,
  };
  if (kind) arrow.kind = kind;
  return Object.assign(arrow, extra);
}

export function territory(map, id, faction, annexedYear, ring, labelLonLat, note, extra = {}) {
  const [x, y] = projectOn(map, labelLonLat[0], labelLonLat[1]);
  const out = { id, faction, annexedYear, d: pathFrom(map, ring), label: { x, y }, note };
  if (extra.labelEnLonLat) {
    const [ex, ey] = projectOn(map, extra.labelEnLonLat[0], extra.labelEnLonLat[1]);
    out.labelEn = { x: ex, y: ey };
    const rest = { ...extra };
    delete rest.labelEnLonLat;
    Object.assign(out, rest);
  } else {
    Object.assign(out, extra);
  }
  return out;
}

export function capital(map, id, faction, name, lon, lat, label, labelEn, note, extra = {}) {
  return { id, faction, name, ...xy(map, lon, lat), label, labelEn, note, ...extra };
}

// ── Shared SVG-space river, ridge, and Natural Earth landform snapping ──────

export function parseSvgSubpaths(d) {
  const tokens = (d || '').match(/[MLZmlz]|-?\d+(?:\.\d+)?/g) || [];
  const paths = [];
  let cur = [];
  let cmd = '';
  let i = 0;
  while (i < tokens.length) {
    const t = tokens[i];
    if (/^[MLZmlz]$/.test(t)) {
      cmd = t;
      i++;
      if (cmd === 'M' || cmd === 'm') {
        if (cur.length) paths.push(cur);
        cur = [];
      }
      continue;
    }
    const x = Number(tokens[i]);
    const y = Number(tokens[i + 1]);
    i += 2;
    if (Number.isFinite(x) && Number.isFinite(y)) {
      cur.push([x, y]);
    }
    if (cmd === 'M') cmd = 'L';
  }
  if (cur.length) paths.push(cur);
  return paths.filter((p) => p.length >= 2);
}

/**
 * Parse an SVG polyline path into a single ordered array of [x, y] points.
 * Concatenates multi-segment M paths in nearest-endpoint order when close,
 * or keeps the longest subpath if segments are disjoint.
 */
export function parseSvgPolyline(d) {
  const subs = parseSvgSubpaths(d);
  if (!subs.length) return [];
  if (subs.length === 1) return subs[0];
  // Concatenate consecutive subpaths if their endpoints are near each other; else pick longest.
  let longest = subs[0];
  for (const s of subs) if (s.length > longest.length) longest = s;
  let merged = subs[0].slice();
  const used = new Set([0]);
  while (used.size < subs.length) {
    const head = merged[0];
    const tail = merged[merged.length - 1];
    let best = null;
    for (let k = 0; k < subs.length; k++) {
      if (used.has(k)) continue;
      const s = subs[k];
      const sh = s[0];
      const st = s[s.length - 1];
      const dts = Math.hypot(tail[0] - sh[0], tail[1] - sh[1]);
      const dte = Math.hypot(tail[0] - st[0], tail[1] - st[1]);
      const dhs = Math.hypot(head[0] - sh[0], head[1] - sh[1]);
      const dhe = Math.hypot(head[0] - st[0], head[1] - st[1]);
      const minD = Math.min(dts, dte, dhs, dhe);
      if (minD < 18 && (!best || minD < best.dist)) {
        if (minD === dts) best = { k, dist: minD, where: 'tail', rev: false };
        else if (minD === dte) best = { k, dist: minD, where: 'tail', rev: true };
        else if (minD === dhe) best = { k, dist: minD, where: 'head', rev: false };
        else best = { k, dist: minD, where: 'head', rev: true };
      }
    }
    if (!best) break;
    used.add(best.k);
    const seg = best.rev ? rev(subs[best.k]) : subs[best.k];
    if (best.where === 'tail') merged = merged.concat(seg);
    else merged = seg.concat(merged);
  }
  return merged.length >= longest.length ? merged : longest;
}

function perpDist(pt, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return Math.hypot(pt[0] - a[0], pt[1] - a[1]);
  return Math.abs(dy * pt[0] - dx * pt[1] + b[0] * a[1] - b[1] * a[0]) / len;
}

export function simplifyDP(pts, tol = 1.1) {
  if (pts.length <= 2) return pts.slice();
  let maxD = -1;
  let idx = 0;
  const first = pts[0];
  const last = pts[pts.length - 1];
  for (let i = 1; i < pts.length - 1; i++) {
    const d = perpDist(pts[i], first, last);
    if (d > maxD) {
      maxD = d;
      idx = i;
    }
  }
  if (maxD > tol) {
    const left = simplifyDP(pts.slice(0, idx + 1), tol);
    const right = simplifyDP(pts.slice(idx), tol);
    return left.slice(0, -1).concat(right);
  }
  return [first, last];
}

export function stitchSvg(...segs) {
  const out = [];
  for (const seg of segs) {
    for (const p of seg) {
      const rp = [round1(p[0]), round1(p[1])];
      const last = out[out.length - 1];
      if (!last || Math.hypot(last[0] - rp[0], last[1] - rp[1]) > 1e-4) out.push(rp);
    }
  }
  while (out.length > 1 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) < 1e-4) {
    out.pop();
  }
  return out;
}

export function svgPathFrom(ring, close = true) {
  const body = ring.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${round1(x)} ${round1(y)}`).join('');
  return close ? `${body}Z` : body;
}

export function nearestIdx(pts, target, startIdx = 0) {
  let bestIdx = startIdx;
  let bestD = Infinity;
  for (let i = startIdx; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - target[0], pts[i][1] - target[1]);
    if (d < bestD) {
      bestD = d;
      bestIdx = i;
    }
  }
  return bestIdx;
}

export function riverPolyline(map, riverId, tol = 1.0) {
  const found = map.rivers.find((r) => r.id === riverId);
  if (!found) throw new Error(`Missing river "${riverId}" in base map "${map.id}"`);
  return simplifyDP(parseSvgPolyline(found.d), tol).map(([x, y]) => [round1(x), round1(y)]);
}

export function ridgePolyline(map, ridgeId, tol = 1.0) {
  const found = map.terrain.find((r) => r.id === ridgeId);
  if (!found) throw new Error(`Missing ridge "${ridgeId}" in base map "${map.id}"`);
  return simplifyDP(parseSvgPolyline(found.d), tol).map(([x, y]) => [round1(x), round1(y)]);
}

export function sliceChain(pts, targetA, targetB) {
  const ia = nearestIdx(pts, targetA);
  const ib = nearestIdx(pts, targetB);
  if (ia <= ib) return pts.slice(ia, ib + 1);
  return pts.slice(ib, ia + 1).reverse();
}

export function riverSlice(map, riverId, fromLonLat, toLonLat, tol = 1.0) {
  const pts = riverPolyline(map, riverId, tol);
  const pa = projectOn(map, fromLonLat[0], fromLonLat[1]);
  const pb = projectOn(map, toLonLat[0], toLonLat[1]);
  return sliceChain(pts, pa, pb);
}

export function ridgeSlice(map, ridgeId, fromLonLat, toLonLat, tol = 1.0) {
  const pts = ridgePolyline(map, ridgeId, tol);
  const pa = projectOn(map, fromLonLat[0], fromLonLat[1]);
  const pb = projectOn(map, toLonLat[0], toLonLat[1]);
  return sliceChain(pts, pa, pb);
}

export function loadCachedGeojson(filename) {
  if (!geoCache.has(filename)) {
    const data = JSON.parse(readFileSync(join(NE_CACHE, filename), 'utf8'));
    geoCache.set(filename, data);
  }
  return geoCache.get(filename);
}

function getLargestOuterRing(feature) {
  const g = feature.geometry;
  if (g.type === 'Polygon') return g.coordinates[0].slice(0, -1);
  if (g.type === 'MultiPolygon') {
    let best = [];
    for (const poly of g.coordinates) {
      if (poly[0].length > best.length) best = poly[0];
    }
    return best.slice(0, -1);
  }
  throw new Error(`Expected Polygon/MultiPolygon, got ${g.type}`);
}

export function extractGeoRing(geojson, predicate, map, tol = 1.4) {
  const feat = geojson.features.find(predicate);
  if (!feat) throw new Error('extractGeoRing: no matching feature found');
  const raw = getLargestOuterRing(feat);
  const proj = raw.map(([lon, lat]) => projectOn(map, lon, lat));
  return stitchSvg(simplifyDP(proj, tol));
}

export function extractGeoChain(geojson, predicate, startLonLat, endLonLat, map, tol = 1.2) {
  const feat = geojson.features.find(predicate);
  if (!feat) throw new Error('extractGeoChain: no matching feature found');
  const raw = getLargestOuterRing(feat);
  const proj = raw.map(([lon, lat]) => projectOn(map, lon, lat));
  const pa = projectOn(map, startLonLat[0], startLonLat[1]);
  const pb = projectOn(map, endLonLat[0], endLonLat[1]);
  const ia = nearestIdx(proj, pa);
  const ib = nearestIdx(proj, pb);
  const n = proj.length;
  const fwd = [];
  for (let k = ia; ; k = (k + 1) % n) {
    fwd.push(proj[k]);
    if (k === ib) break;
  }
  const bwd = [];
  for (let k = ia; ; k = (k - 1 + n) % n) {
    bwd.push(proj[k]);
    if (k === ib) break;
  }
  const chosen = fwd.length <= bwd.length ? fwd : bwd;
  return simplifyDP(chosen, tol).map(([x, y]) => [round1(x), round1(y)]);
}

/** Force a closed SVG ring to positive (counter-clockwise in math / standard) or negative winding. */
export function signedArea(ring) {
  let s = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[(i + 1) % ring.length];
    s += x1 * y2 - x2 * y1;
  }
  return s / 2;
}

export function ensureCCW(ring) {
  return signedArea(ring) < 0 ? rev(ring) : ring;
}

export function pointInRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)) inside = !inside;
  }
  return inside;
}

export function svgTerritory(map, id, faction, annexedYear, ringSvg, labelLonLat, note, extra = {}) {
  const cleaned = ensureCCW(stitchSvg(ringSvg));
  const [x, y] = projectOn(map, labelLonLat[0], labelLonLat[1]);
  const out = { id, faction, annexedYear, d: svgPathFrom(cleaned), label: { x, y }, note };
  if (extra.labelEnLonLat) {
    const [ex, ey] = projectOn(map, extra.labelEnLonLat[0], extra.labelEnLonLat[1]);
    out.labelEn = { x: ex, y: ey };
    const rest = { ...extra };
    delete rest.labelEnLonLat;
    Object.assign(out, rest);
  } else {
    Object.assign(out, extra);
  }
  return out;
}

export function clipOrExtendEast(pts, edgeX = 960) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (p[0] <= edgeX) {
      out.push(p);
    } else if (i > 0) {
      const prev = pts[i - 1];
      const t = (edgeX - prev[0]) / (p[0] - prev[0] || 1);
      out.push([edgeX, round1(prev[1] + t * (p[1] - prev[1]))]);
      break;
    }
  }
  const last = out[out.length - 1];
  if (last && last[0] < edgeX) out.push([edgeX, last[1]]);
  return out;
}

export function clipOrExtendWest(pts, edgeX = 0) {
  const out = [];
  let started = false;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (p[0] >= edgeX) {
      if (!started && i > 0) {
        const prev = pts[i - 1];
        const t = (edgeX - prev[0]) / (p[0] - prev[0] || 1);
        out.push([edgeX, round1(prev[1] + t * (p[1] - prev[1]))]);
      }
      out.push(p);
      started = true;
    }
  }
  if (out.length && out[0][0] > edgeX) out.unshift([edgeX, out[0][1]]);
  return out;
}

/** Validate topology of a simulation's territories and capital memberships during build time. */
export function assertSimTopology(sim, { skipCapitalCheck = new Set() } = {}) {
  const rings = sim.territories.map((t) => ({ id: t.id, pts: parseSvgPolyline(t.d) }));
  // Self-intersection check
  const cross = (ax, ay, bx, by, cx, cy) => (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  const segHit = (a, b, c, d) => {
    const eps = 1e-3;
    const d1 = cross(c[0], c[1], d[0], d[1], a[0], a[1]);
    const d2 = cross(c[0], c[1], d[0], d[1], b[0], b[1]);
    const d3 = cross(a[0], a[1], b[0], b[1], c[0], c[1]);
    const d4 = cross(a[0], a[1], b[0], b[1], d[0], d[1]);
    return ((d1 > eps && d2 < -eps) || (d1 < -eps && d2 > eps))
      && ((d3 > eps && d4 < -eps) || (d3 < -eps && d4 > eps));
  };
  for (const r of rings) {
    const n = r.pts.length;
    for (let i = 0; i < n; i++) {
      for (let j = i + 2; j < n; j++) {
        if (i === 0 && j === n - 1) continue;
        if (segHit(r.pts[i], r.pts[(i + 1) % n], r.pts[j], r.pts[(j + 1) % n])) {
          console.warn(`WARN [${sim.id}] self-intersection in ${r.id} edges (${i},${j})`);
        }
      }
    }
  }
  // Check pairwise overlaps on a 10px grid over 0..960 x 0..640
  let overlaps = 0;
  for (let y = 10; y <= 630; y += 10) {
    for (let x = 10; x <= 950; x += 10) {
      let c = 0;
      for (const r of rings) if (pointInRing(x, y, r.pts)) c++;
      if (c > 1) overlaps++;
    }
  }
  if (overlaps > 0) console.warn(`WARN [${sim.id}] grid overlaps = ${overlaps}`);
  // Check capitals inside assigned territoryId
  for (const cap of sim.capitals || []) {
    if (!cap.territoryId || skipCapitalCheck.has(cap.id)) continue;
    const t = rings.find((r) => r.id === cap.territoryId);
    if (t && !pointInRing(cap.x, cap.y, t.pts)) {
      console.warn(`WARN [${sim.id}] capital "${cap.id}" (${cap.x},${cap.y}) is OUTSIDE territory "${cap.territoryId}"`);
    }
  }
  return { overlaps };
}
