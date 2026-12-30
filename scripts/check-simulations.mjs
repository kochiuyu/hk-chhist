// Automated visual, geometric, and interactive QA for all S1–S6 SVG simulations.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { once } from 'node:events';
import path from 'node:path';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
const shotsDir = process.env.SIM_SHOTS_DIR || '';
const reportOut = process.env.SIM_REPORT_OUT || (shotsDir ? path.join(shotsDir, 'sim-qa-failures.txt') : '');

const simIds = [
  'neolithic-xia-shang-zhou',
  'western-zhou-spring-autumn',
  'warring-states-annexation-shift',
  'qin-unification-war',
  'qin-expansion-collapse',
  'chu-han-contention',
  'han-xiongnu-silk-road',
  'zhangqian-banchao-missions',
  'three-kingdoms-jin',
  'chibi-feishui-tactical',
  'yongjia-feishui-southern-northern',
  'north-south-migration-jiangnan',
  'wei-jin-grotto-transmission',
  'sui-founding-conquest-chen',
  'sui-grand-canal',
  'tang-founding-unification-frontier',
  'tang-empire-maritime-routes',
  'tang-cultural-diplomacy-map',
  'tang-guangzhou-tuen-mun',
  'an-lushan-rebellion',
  'five-dynasties-song-unification',
  'song-liao-jin-mongol',
  'mongol-yuan-eurasia',
  'ming-founding-beijing',
  'zheng-he-ming-frontiers',
  'qing-multiethnic-consolidation',
  'opium-wars-hong-kong-treaties',
  'late-qing-reforms-network',
  'xinhai-may-fourth',
  'kmt-cpc-long-march',
  'anti-japanese-war-front',
  'civil-war-cross-strait',
  'prc-founding-diplomacy-hk',
  'reform-opening-prd-hk',
  's4-enfeoffment-to-commanderies',
  's4-wei-jin-north-south-shift',
  's4-sui-tang-prosperity-rebellion',
  's4-song-yuan-ming-qing-centralization',
  's5-treaty-ports-reforms-1911',
  's5-republic-frontiers-war-transition',
  's5-prc-economy-hk-diplomacy',
  's6-20c-traditional-culture',
  's6-three-river-basins-capitals',
  's6-intellectuals-and-times',
  's6-land-military-exam-systems',
  's6-religions-cultural-exchange',
  's6-womens-status-change',
];

const locales = [
  ['zh-HK', ''],
  ['zh-CN', 'zh-cn/'],
  ['en', 'en/'],
];

const viewports = [
  ['mobile', { width: 390, height: 844 }],
  ['desktop', { width: 1280, height: 900 }],
];

// Representative phases to screenshot when SIM_SHOTS_DIR is set (desktop zh-HK).
const keyShots = {
  'neolithic-xia-shang-zhou': [0, 2, 4],
  'western-zhou-spring-autumn': [0, 3],
  'warring-states-annexation-shift': [0, 2, 4],
  'qin-unification-war': [0, 6],
  'qin-expansion-collapse': [1, 4],
  'chu-han-contention': [2, 4],
  'han-xiongnu-silk-road': [2, 4],
  'zhangqian-banchao-missions': [0, 2, 4],
  'three-kingdoms-jin': [2, 4],
  'chibi-feishui-tactical': [0, 1, 2, 3, 4],
  'yongjia-feishui-southern-northern': [1, 3],
  'north-south-migration-jiangnan': [0, 1, 3, 4],
  'wei-jin-grotto-transmission': [0, 2, 4],
  'sui-founding-conquest-chen': [1, 3, 4],
  'sui-grand-canal': [0, 4],
  'tang-founding-unification-frontier': [0, 2, 4],
  'tang-empire-maritime-routes': [0, 2, 4],
  'tang-cultural-diplomacy-map': [0, 2, 4],
  'tang-guangzhou-tuen-mun': [0, 1, 3, 4],
  'an-lushan-rebellion': [1, 4],
  'five-dynasties-song-unification': [0, 2, 4],
  'song-liao-jin-mongol': [0, 2, 4],
  'mongol-yuan-eurasia': [0, 2, 4],
  'ming-founding-beijing': [0, 2, 4],
  'zheng-he-ming-frontiers': [0, 2, 4],
  'qing-multiethnic-consolidation': [0, 2, 4],
  'opium-wars-hong-kong-treaties': [0, 2, 4],
  'late-qing-reforms-network': [0, 2, 4],
  'xinhai-may-fourth': [0, 2, 4],
  'kmt-cpc-long-march': [0, 2, 4],
  'anti-japanese-war-front': [0, 2, 4],
  'civil-war-cross-strait': [0, 2, 4],
  'prc-founding-diplomacy-hk': [0, 2, 4],
  'reform-opening-prd-hk': [0, 2, 4],
  's4-enfeoffment-to-commanderies': [0, 2, 4],
  's4-wei-jin-north-south-shift': [0, 2, 4],
  's4-sui-tang-prosperity-rebellion': [0, 2, 4],
  's4-song-yuan-ming-qing-centralization': [0, 2, 4],
  's5-treaty-ports-reforms-1911': [0, 2, 4],
  's5-republic-frontiers-war-transition': [0, 2, 4],
  's5-prc-economy-hk-diplomacy': [0, 2, 4],
  's6-20c-traditional-culture': [0, 2, 4],
  's6-three-river-basins-capitals': [0, 2, 4],
  's6-intellectuals-and-times': [0, 2, 4],
  's6-land-military-exam-systems': [0, 2, 4],
  's6-religions-cultural-exchange': [0, 2, 4],
  's6-womens-status-change': [0, 2, 4],
};

// Pure-Node polygon geometry helpers for territory self-intersection and overlap checks.
function parsePolygonRings(d) {
  const tokens = d.match(/[MLZmlz]|-?\d+(?:\.\d+)?/g) || [];
  const rings = [];
  let current = [];
  let cmd = '';
  let i = 0;
  while (i < tokens.length) {
    const t = tokens[i];
    if (/^[MLZmlz]$/.test(t)) {
      cmd = t;
      i++;
      if (cmd === 'Z' || cmd === 'z') {
        if (current.length) rings.push(current);
        current = [];
      }
      continue;
    }
    if (cmd === 'M' || cmd === 'L') {
      const x = Number(tokens[i]);
      const y = Number(tokens[i + 1]);
      i += 2;
      if (cmd === 'M' && current.length) {
        rings.push(current);
        current = [];
      }
      current.push([x, y]);
      if (cmd === 'M') cmd = 'L';
    } else {
      i++;
    }
  }
  if (current.length) rings.push(current);
  return rings.map((ring) => {
    const cleaned = [];
    for (const p of ring) {
      const prev = cleaned[cleaned.length - 1];
      if (!prev || Math.hypot(p[0] - prev[0], p[1] - prev[1]) > 1e-5) cleaned.push(p);
    }
    if (cleaned.length > 1) {
      const first = cleaned[0];
      const last = cleaned[cleaned.length - 1];
      if (Math.hypot(first[0] - last[0], first[1] - last[1]) < 1e-5) cleaned.pop();
    }
    return cleaned;
  }).filter((r) => r.length >= 3);
}

function ringArea(ring) {
  let sum = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[(i + 1) % ring.length];
    sum += x1 * y2 - x2 * y1;
  }
  return Math.abs(sum) / 2;
}

function ringBBox(ring) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of ring) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return { minX, minY, maxX, maxY };
}

function cross(ax, ay, bx, by, cx, cy) {
  return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
}

function properSegmentsIntersect(p1, p2, p3, p4) {
  const eps = 1e-4;
  const d1 = cross(p3[0], p3[1], p4[0], p4[1], p1[0], p1[1]);
  const d2 = cross(p3[0], p3[1], p4[0], p4[1], p2[0], p2[1]);
  const d3 = cross(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
  const d4 = cross(p1[0], p1[1], p2[0], p2[1], p4[0], p4[1]);
  return ((d1 > eps && d2 < -eps) || (d1 < -eps && d2 > eps))
    && ((d3 > eps && d4 < -eps) || (d3 < -eps && d4 > eps));
}

function hasSelfIntersection(ring) {
  const n = ring.length;
  for (let i = 0; i < n; i++) {
    const a1 = ring[i];
    const a2 = ring[(i + 1) % n];
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      const b1 = ring[j];
      const b2 = ring[(j + 1) % n];
      if (properSegmentsIntersect(a1, a2, b1, b2)) {
        return { i, j, a1, a2, b1, b2 };
      }
    }
  }
  return null;
}

function pointInRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    const intersect = ((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function pointInMulti(x, y, rings) {
  let inside = false;
  for (const r of rings) if (pointInRing(x, y, r)) inside = !inside;
  return inside;
}

function checkStaticGeometry() {
  const issues = [];
  for (const simId of simIds) {
    const file = ['s1', 's2', 's3', 's4', 's5', 's6']
      .map((g) => path.join(`src/data/${g}/simulations`, `${simId}.json`))
      .find(existsSync);
    if (!file) {
      issues.push(`missing simulation json for ${simId}`);
      continue;
    }
    const sim = JSON.parse(readFileSync(file, 'utf8'));
    const parsed = sim.territories.map((t) => {
      const rings = parsePolygonRings(t.d);
      const area = rings.reduce((acc, r) => acc + ringArea(r), 0);
      const bboxes = rings.map(ringBBox);
      const bbox = {
        minX: Math.min(...bboxes.map((b) => b.minX)),
        minY: Math.min(...bboxes.map((b) => b.minY)),
        maxX: Math.max(...bboxes.map((b) => b.maxX)),
        maxY: Math.max(...bboxes.map((b) => b.maxY)),
      };
      for (let ri = 0; ri < rings.length; ri++) {
        const hit = hasSelfIntersection(rings[ri]);
        if (hit) issues.push(`polygon self-intersection ${simId} territory "${t.id}" ring ${ri} edges (${hit.i},${hit.j})`);
      }
      return { id: t.id, rings, area, bbox };
    });

    for (let i = 0; i < parsed.length; i++) {
      for (let j = i + 1; j < parsed.length; j++) {
        const a = parsed[i];
        const b = parsed[j];
        const ix0 = Math.max(a.bbox.minX, b.bbox.minX);
        const iy0 = Math.max(a.bbox.minY, b.bbox.minY);
        const ix1 = Math.min(a.bbox.maxX, b.bbox.maxX);
        const iy1 = Math.min(a.bbox.maxY, b.bbox.maxY);
        if (ix1 <= ix0 || iy1 <= iy0) continue;
        const w = ix1 - ix0;
        const h = iy1 - iy0;
        const nx = Math.min(60, Math.max(16, Math.ceil(w / 4)));
        const ny = Math.min(60, Math.max(16, Math.ceil(h / 4)));
        let insideBoth = 0;
        for (let gy = 0; gy < ny; gy++) {
          const y = iy0 + ((gy + 0.5) / ny) * h;
          for (let gx = 0; gx < nx; gx++) {
            const x = ix0 + ((gx + 0.5) / nx) * w;
            if (pointInMulti(x, y, a.rings) && pointInMulti(x, y, b.rings)) insideBoth++;
          }
        }
        const overlapArea = (insideBoth / (nx * ny)) * (w * h);
        const minArea = Math.min(a.area, b.area);
        if (minArea > 0 && overlapArea / minArea > 0.002) {
          issues.push(`polygon overlap ${simId}: ${a.id} / ${b.id} (${((overlapArea / minArea) * 100).toFixed(2)}% of smaller)`);
        }
      }
    }

    const skipCapitalIds = new Set(['kedah', 'parthia', 'xiakou']);
    const byId = Object.fromEntries(parsed.map((p) => [p.id, p]));
    for (const cap of sim.capitals || []) {
      if (!cap.territoryId || skipCapitalIds.has(cap.id)) continue;
      const t = byId[cap.territoryId];
      if (t && !pointInMulti(cap.x, cap.y, t.rings)) {
        issues.push(`capital outside territory ${simId}: "${cap.id}" (${cap.x},${cap.y}) not in "${cap.territoryId}"`);
      }
    }

    if (simId === 'chibi-feishui-tactical') {
      let gapCount = 0;
      let overlapCount = 0;
      for (let y = 20; y <= 620; y += 10) {
        for (let x = 20; x <= 940; x += 10) {
          let hits = 0;
          for (const t of parsed) {
            if (pointInMulti(x, y, t.rings)) hits++;
          }
          if (hits === 0) gapCount++;
          else if (hits > 1) overlapCount++;
        }
      }
      if (gapCount > 0) issues.push(`polygon coverage gap ${simId}: ${gapCount} uncovered grid point(s)`);
      if (overlapCount > 0) issues.push(`polygon coverage overlap ${simId}: ${overlapCount} multi-covered grid point(s)`);
    }
  }
  return issues;
}

async function auditState(page, simId, phaseIndex) {
  return page.evaluate(({ id, phaseIdx }) => {
    const root = document.querySelector(`[data-war-sim="${id}"]`);
    if (!root) return { issues: [`missing simulation ${id}`] };
    const svg = root.querySelector(':scope svg');
    if (!svg) return { issues: [`missing svg in ${id}`] };
    const svgBox = svg.getBoundingClientRect();
    const issues = [];

    if (id !== 'qin-unification-war') {
      const caption = root.querySelector('figcaption')?.textContent || '';
      if (/戰國疆域|战国疆域|Warring States/i.test(caption)) {
        issues.push(`stale Warring States disclaimer in figcaption for ${id}: "${caption.slice(0, 80)}"`);
      }
    }

    function isRendered(el) {
      if (!el || el.hasAttribute('hidden') || el.classList.contains('is-hidden')) return false;
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return false;
      let cur = el.parentElement;
      while (cur && cur !== root) {
        if (cur.hasAttribute('hidden') || cur.classList.contains('is-hidden')) return false;
        const pst = getComputedStyle(cur);
        if (pst.display === 'none' || pst.visibility === 'hidden' || Number(pst.opacity) === 0) return false;
        cur = cur.parentElement;
      }
      const txt = (el.textContent || '').trim();
      if (el.tagName.toLowerCase() === 'text' && !txt) return false;
      return true;
    }

    function boxesOverlap(a, b, pad = 0.6) {
      return a.left + pad < b.right && a.right - pad > b.left
        && a.top + pad < b.bottom && a.bottom - pad > b.top;
    }

    function boxInside(inner, outer, tol = 2.0) {
      return inner.left >= outer.left - tol
        && inner.top >= outer.top - tol
        && inner.right <= outer.right + tol
        && inner.bottom <= outer.bottom + tol;
    }

    function labelKind(el) {
      if (el.classList.contains('state-label')) return 'state';
      if (el.closest('.capital')) return 'capital';
      if (el.closest('.passes')) return 'pass';
      if (el.closest('.campaign-arrow')) return 'arrow';
      if (el.closest('.river-labels')) return 'river';
      if (el.closest('.terrain')) return 'terrain';
      if (el.closest('.lake-labels')) return 'lake';
      if (el.closest('.waters')) return 'water';
      if (el.closest('.sim-wall, .sim-divider')) return 'wall';
      if (el.closest('.north')) return 'north';
      if (el.closest('.badge-mark')) return 'badge';
      return 'other';
    }

    // 1. Main map text checks (excluding nested insets).
    const allTexts = [...svg.querySelectorAll('text')].filter((el) => {
      if (el.closest('.sim-inset')) return false;
      if (el.closest('.capital.is-dim')) return false;
      if (el.closest('.campaign-arrow.is-muted')) return false;
      return isRendered(el);
    });

    const textItems = [];
    for (const el of allTexts) {
      const box = el.getBoundingClientRect();
      if (box.width < 1 || box.height < 1) continue;
      const text = el.textContent.trim();
      const kind = labelKind(el);
      textItems.push({ el, box, text, kind });
      if (!boxInside(box, svgBox, 2.5)) {
        issues.push(`clipped text [${kind}] "${text}"`);
      }
    }

    for (let i = 0; i < textItems.length; i++) {
      for (let j = i + 1; j < textItems.length; j++) {
        const a = textItems[i];
        const b = textItems[j];
        if (boxesOverlap(a.box, b.box, 0.8)) {
          issues.push(`text overlap [${a.kind}] "${a.text}" / [${b.kind}] "${b.text}"`);
        }
      }
    }

    // 2. Text vs active unrelated markers (.capital circle, .passes path).
    const markers = [
      ...[...svg.querySelectorAll('.capital:not(.is-dim) circle')].filter((el) => !el.closest('.sim-inset') && isRendered(el))
        .map((el) => ({ el, owner: el.closest('.capital'), kind: 'capital-dot', name: el.closest('.capital')?.getAttribute('data-capital') || '', box: el.getBoundingClientRect() })),
      ...[...svg.querySelectorAll('.passes path')].filter((el) => !el.closest('.sim-inset') && isRendered(el))
        .map((el) => ({ el, owner: el.closest('g'), kind: 'pass-mark', name: el.closest('g')?.querySelector('text')?.textContent?.trim() || '', box: el.getBoundingClientRect() })),
    ];

    for (const m of markers) {
      if (!boxInside(m.box, svgBox, 2.0)) {
        issues.push(`clipped marker [${m.kind}] ${m.name}`);
      }
      for (const t of textItems) {
        if (t.kind === 'badge' || t.kind === 'north') continue;
        if (m.owner && m.owner.contains(t.el)) continue;
        if (boxesOverlap(t.box, m.box, 0.4)) {
          issues.push(`text/marker collision [${t.kind}] "${t.text}" vs ${m.kind}(${m.name})`);
        }
      }
    }

    // 3. North arrow and badge-mark bounds.
    const north = svg.querySelector('.north');
    if (north && isRendered(north)) {
      const nb = north.getBoundingClientRect();
      if (!boxInside(nb, svgBox, 2.0)) {
        issues.push(`clipped north arrow (${nb.left.toFixed(1)},${nb.top.toFixed(1)}..${nb.right.toFixed(1)},${nb.bottom.toFixed(1)} vs svg ${svgBox.left.toFixed(1)},${svgBox.top.toFixed(1)}..${svgBox.right.toFixed(1)},${svgBox.bottom.toFixed(1)})`);
      }
    }
    const badgeRect = svg.querySelector('.badge-mark rect');
    const badgeText = svg.querySelector('.badge-mark text');
    if (badgeRect && badgeText && isRendered(badgeText)) {
      const br = badgeRect.getBoundingClientRect();
      const bt = badgeText.getBoundingClientRect();
      if (!boxInside(bt, br, 1.0)) {
        issues.push(`badge overflow "${badgeText.textContent.trim()}"`);
      }
    }

    // 4. Nested insets: title inside header, inset labels inside inset-map and non-overlapping, key main texts clear of inset frame.
    const insets = [...svg.querySelectorAll('.sim-inset')];
    for (const inset of insets) {
      const insetId = inset.getAttribute('data-inset') || 'inset';
      const header = inset.querySelector('.inset-header');
      const title = inset.querySelector('.inset-title');
      if (header && title) {
        const hb = header.getBoundingClientRect();
        const tb = title.getBoundingClientRect();
        if (!boxInside(tb, hb, 1.5)) issues.push(`inset title overflow [${insetId}] "${title.textContent.trim()}"`);
      }
      const frame = inset.querySelector('.inset-frame');
      if (frame) {
        const fb = frame.getBoundingClientRect();
        if (!boxInside(fb, svgBox, 3.0)) issues.push(`inset frame clipped [${insetId}]`);
        for (const t of textItems) {
          if (t.kind === 'state' || t.kind === 'capital' || t.kind === 'arrow' || t.kind === 'pass') {
            if (boxesOverlap(t.box, fb, 1.0)) {
              issues.push(`main text covered by inset [${insetId}]: [${t.kind}] "${t.text}"`);
            }
          }
        }
      }
      const sub = inset.querySelector('.inset-map');
      if (sub) {
        const subBox = sub.getBoundingClientRect();
        const subLabels = [...sub.querySelectorAll('text')].filter(isRendered).map((el) => ({
          el,
          text: el.textContent.trim(),
          box: el.getBoundingClientRect(),
        }));
        for (const sl of subLabels) {
          if (!boxInside(sl.box, subBox, 2.0)) {
            issues.push(`inset label clipped [${insetId}] "${sl.text}"`);
          }
        }
        for (let i = 0; i < subLabels.length; i++) {
          for (let j = i + 1; j < subLabels.length; j++) {
            if (boxesOverlap(subLabels[i].box, subLabels[j].box, 0.6)) {
              issues.push(`inset text overlap [${insetId}] "${subLabels[i].text}" / "${subLabels[j].text}"`);
            }
          }
        }
      }
    }

    // 5. Connected arrowheads on main map and inset arrows.
    function parseHead(d) {
      const nums = (d || '').match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
      if (nums.length < 6) return null;
      const tip = [nums[0], nums[1]];
      const b1 = [nums[2], nums[3]];
      const b2 = [nums[4], nums[5]];
      const base = [(b1[0] + b2[0]) / 2, (b1[1] + b2[1]) / 2];
      const headLen = Math.hypot(tip[0] - base[0], tip[1] - base[1]);
      return { tip, base, headLen };
    }
    const arrows = [...svg.querySelectorAll('.campaign-arrow')];
    for (const ag of arrows) {
      const arrowId = ag.getAttribute('data-arrow') || ag.closest('.sim-inset')?.getAttribute('data-inset') || 'arrow';
      const halo = ag.querySelector('.arrow-halo');
      const head = ag.querySelector('.arrow-head');
      if (!halo || !head) {
        issues.push(`arrow missing halo/head [${arrowId}]`);
        continue;
      }
      const parsedHead = parseHead(head.getAttribute('d'));
      if (!parsedHead || parsedHead.headLen < 0.2) {
        issues.push(`arrow degenerate head [${arrowId}]`);
        continue;
      }
      const total = halo.getTotalLength();
      const endPt = halo.getPointAtLength(total);
      const dist = Math.hypot(endPt.x - parsedHead.base[0], endPt.y - parsedHead.base[1]);
      const dx = (parsedHead.tip[0] - parsedHead.base[0]) / parsedHead.headLen;
      const dy = (parsedHead.tip[1] - parsedHead.base[1]) / parsedHead.headLen;
      const along = (endPt.x - parsedHead.base[0]) * dx + (endPt.y - parsedHead.base[1]) * dy;
      if (dist > parsedHead.headLen * 0.4 + 1.0 || along < -0.5) {
        issues.push(`disconnected arrowhead [${arrowId}] dist=${dist.toFixed(2)} headLen=${parsedHead.headLen.toFixed(2)} along=${along.toFixed(2)}`);
      }
    }

    // 6. Balance bar horizontal overflow.
    const balanceItems = [...root.querySelectorAll('.balance-bar li')];
    for (const li of balanceItems) {
      if (li.scrollWidth > li.clientWidth + 1.5) {
        issues.push(`balance-bar overflow "${li.textContent.trim()}" (${li.scrollWidth} > ${li.clientWidth})`);
      }
    }

    // 7. Qin expansion phase 1 must not say "秦亡".
    if (id === 'qin-expansion-collapse' && phaseIdx === 1) {
      const noteText = root.querySelector('[data-balance-note]')?.textContent || '';
      const phaseText = root.querySelector('.phase-copy')?.textContent || '';
      if (noteText.includes('秦亡') || phaseText.includes('秦亡')) {
        issues.push(`historical bug: qin-expansion-collapse p1 contains "秦亡"`);
      }
    }

    // 8. Scrubber uniqueness (checked once at phase 0).
    if (phaseIdx === 0) {
      const steps = [...root.querySelectorAll('[data-phase-step]')];
      const fullSeen = new Set();
      const lblSeen = new Set();
      for (const btn of steps) {
        const lbl = btn.querySelector('.phase-step-label')?.textContent?.trim() || '';
        const full = btn.textContent.replace(/\s+/g, ' ').trim();
        if (!lbl) issues.push(`empty stepLabel on phase ${btn.dataset.phaseStep}`);
        if (lblSeen.has(lbl)) issues.push(`duplicate stepLabel "${lbl}"`);
        lblSeen.add(lbl);
        if (fullSeen.has(full)) issues.push(`duplicate scrubber button "${full}"`);
        fullSeen.add(full);
      }
    }

    return { issues };
  }, { id: simId, phaseIdx: phaseIndex });
}

async function auditInteractions(page, simId, locale, annexedYears) {
  return page.evaluate(({ id, loc, annexedMap }) => {
    const root = document.querySelector(`[data-war-sim="${id}"]`);
    const issues = [];
    const card = root.querySelector('[data-info-card]');
    const titleEl = root.querySelector('[data-info-title]');
    const bodyEl = root.querySelector('[data-info-body]');
    const closeBtn = root.querySelector('[data-info-close]');

    const checkCard = (kind, itemId) => {
      if (card.hidden) {
        issues.push(`info card stayed hidden on ${kind} ${itemId}`);
        return;
      }
      const title = (titleEl.textContent || '').trim();
      const body = (bodyEl.textContent || '').trim();
      if (!title || !body) issues.push(`empty info card on ${kind} ${itemId}`);
      if (body.includes('都城：。')) issues.push(`broken capital punctuation "都城：。" on ${kind} ${itemId}`);
      if (loc === 'en' && body.includes('。')) issues.push(`Chinese period in en info card on ${kind} ${itemId}: "${body}"`);
    };

    const territories = [...root.querySelectorAll('[data-territory]')];
    for (const t of territories) {
      const tid = t.getAttribute('data-territory');
      t.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      checkCard('territory', tid);
      const body = (bodyEl.textContent || '').trim();
      const ay = annexedMap[tid];
      if (typeof ay === 'number' && ay < 0 && body.includes(String(Math.abs(ay)))) {
        if (loc === 'en' && !body.includes('BCE')) {
          issues.push(`negative annexedYear missing BCE on ${tid}: "${body}"`);
        } else if (loc !== 'en' && !body.includes('前')) {
          issues.push(`negative annexedYear missing 前 on ${tid}: "${body}"`);
        }
      }
    }

    const capitals = [...root.querySelectorAll('[data-capital]:not(.is-dim)')];
    for (const c of capitals) {
      const cid = c.getAttribute('data-capital');
      c.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      checkCard('capital', cid);
    }

    if (closeBtn) closeBtn.click();
    if (!card.hidden) issues.push(`info card did not close`);
    return issues;
  }, { id: simId, loc: locale, annexedMap: annexedYears });
}

// Playwright can automatically scroll an off-screen control into view. Check
// the fixed controls and the map itself before relying on any of those clicks.
async function checkStage(root) {
  const issues = await root.evaluate(player => {
    const problems = [];
    if (Math.abs(scrollY) > 1 || document.documentElement.scrollWidth > innerWidth) {
      problems.push(`document scrolled or overflowed (scrollY=${scrollY})`);
    }
    const controls = [
      '[data-sim-compare]', '[data-sim-expand]', '.war-sim-svg-wrap',
      '[data-map-in]', '[data-locate]', '.layers summary', '[data-pages]',
      '[data-notes]', '[data-read]', '[data-page-prev]', '[data-page-next]',
      ...(player.classList.contains('comparing')
        ? ['.pair button:first-child', '.pair button:last-child']
        : ['[data-study-jump]', '[data-sim-prev]', '[data-sim-next]', '[data-sim-play]', '[data-sim-reset]', '[data-speed]']),
    ];
    for (const selector of controls) {
      const rect = player.querySelector(selector)?.getBoundingClientRect();
      if (!rect?.width || !rect.height || rect.left < -1 || rect.top < -1
          || rect.right > innerWidth + 1 || rect.bottom > innerHeight + 1) {
        problems.push(`${selector} outside viewport`);
      }
    }
    const pages = player.querySelector('[data-pages]');
    if (pages.scrollHeight > pages.clientHeight + 1 || pages.scrollTop) problems.push('reader overflowed vertically');
    return problems.map(p => `${player.dataset.warSim} p${player.dataset.phase} ${innerWidth}×${innerHeight}: ${p}`);
  });
  assert.deepEqual(issues, []);
}

async function choosePhase(root, step) {
  const button = root.locator(`[data-phase-step="${step}"]`);
  const picker = root.locator('[data-study-jump]');
  if (await button.isVisible()) await button.click();
  else await picker.selectOption({ index: step });
  assert.equal(await root.getAttribute('data-phase'), String(step));
  assert.equal(await picker.inputValue(), String(step));
  await checkStage(root);
}

// CSS columns share one DOM tree. A selector may be "visible" to Playwright
// while its actual content is still several reader pages away.
async function reach(root, target) {
  const seen = new Set();
  for (;;) {
    await checkStage(root);
    const direction = await target.evaluate(node => {
      const pages = node.closest('[data-pages]').getBoundingClientRect();
      const boxes = [...node.getClientRects()];
      if (boxes.some(b => b.width && b.height && b.left >= pages.left - 2 && b.right <= pages.right + 2
          && b.top >= pages.top - 2 && b.bottom <= pages.bottom + 2)) return '';
      if (boxes.every(b => b.left >= pages.right - 2)) return 'next';
      if (boxes.every(b => b.right <= pages.left + 2)) return 'prev';
      throw new Error(`Clipped reader control: ${node.outerHTML.slice(0, 90)}`);
    });
    if (!direction) return target;
    const count = await root.locator('[data-page-count]').textContent();
    assert(!seen.has(count), `Reader stuck on ${count} looking for ${target}`);
    seen.add(count);
    const button = root.locator(`[data-page-${direction}]`);
    assert(await button.isEnabled(), `Cannot reach ${target} from ${count}`);
    // Use the current on-screen position. Locator.click() can scroll the
    // document to centre a moving or recently re-enabled button.
    const box = await button.boundingBox();
    assert(box && box.width > 0 && box.height > 0);
    await root.page().mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  }
}

// Check the shared library and player once per locale and viewport. Use a
// non-default map so serving the opening map for every URL cannot pass.
async function checkPlayer(page, hub, locale) {
  const id = 'qin-unification-war';
  await page.locator('.library-link').click();
  const grade = page.locator('[data-filter-grade]');
  const period = page.locator('[data-filter-period]');
  const query = page.locator('[data-filter-map]');
  const total = async () => Number(await page.locator('[data-sim-count]').innerText());
  assert.equal(await total(), simIds.length);
  await query.fill(locale === 'en' ? '臨淄' : 'Linzi');
  const matches = await total();
  assert(matches > 0 && matches < simIds.length);
  await grade.selectOption('s6');
  assert.equal(await total(), 0);
  assert(await page.locator(`[data-sim-tab="${id}"]`).isHidden());
  await grade.selectOption('s1');
  // Linzi appears in several maps. Narrow the results before checking the
  // visible link so the test also works when only one result fits per page.
  await period.selectOption('qin-han');
  assert(await page.locator(`[data-sim-tab="${id}"]`).isVisible());
  await query.fill('no-map-with-this-name');
  assert.equal(await total(), 0);
  assert(await page.locator('[data-no-maps]').isVisible());
  await page.locator('[data-clear-search]').click();
  assert.equal(await total(), simIds.length);
  assert.equal(await grade.inputValue(), '');
  assert.equal(await period.inputValue(), '');
  assert.equal(await query.inputValue(), '');

  const hash = '#sim-' + id;
  const url = hub + id + '/';
  await page.goto(hub + hash);
  await page.waitForURL(url + hash);
  const root = page.locator(`[data-war-sim="${id}"][data-ready="true"]`);
  await root.waitFor();
  await page.evaluate(() => document.fonts.ready);
  await checkStage(root);
  const map = root.locator('.war-sim-svg-wrap > svg');
  const frame = () => map.getAttribute('viewBox');
  const original = await frame();
  await root.locator('[data-map-in]').click();
  const enlarged = await frame();
  assert.notEqual(enlarged, original);
  await map.press('ArrowRight');
  assert.notEqual(await frame(), enlarged, 'Arrow key did not pan the map');
  assert.equal(await root.getAttribute('data-phase'), '0', 'Panning advanced the simulation');
  await root.locator('[data-map-fit]').click();
  assert.equal(await frame(), original);
  await root.locator('.layers summary').click();
  for (const [key, selector] of [['names', '.capital text'], ['routes', '[data-arrow]'], ['relief', '.rivers']]) {
    const layer = root.locator(`[data-map-layer="${key}"]`);
    const sample = map.locator(selector).first();
    await layer.uncheck();
    assert(await sample.isHidden(), key + ' layer did not hide');
    await layer.check();
    assert(await sample.isVisible(), key + ' layer did not return');
  }
  const areas = root.locator('[data-map-layer="areas"]');
  const territory = await map.locator('.territory').first().elementHandle();
  await areas.uncheck();
  await page.waitForFunction(node => Number(getComputedStyle(node).fillOpacity) === 0, territory);
  await areas.check();
  await page.waitForFunction(node => Number(getComputedStyle(node).fillOpacity) > 0, territory);
  await root.locator('.layers summary').click();

  await choosePhase(root, 3);
  const priorTitle = await root.locator('[data-phase-label]').textContent();
  await root.locator('[data-locate]').selectOption('xianyang');
  const name = await root.locator('[data-locate] option:checked').textContent();
  assert(await root.locator('[data-info-card]').isVisible());
  await reach(root, root.locator('[data-info-close]'));
  assert((await root.locator('[data-info-title]').innerText()).includes(name));
  const located = await frame();
  assert.notEqual(located, original);
  const compare = root.locator('[data-sim-compare]');
  const task = root.locator('[data-comparison]');
  await compare.click();
  assert(await task.isVisible());
  const dates = root.locator('.study-visual [data-compare-step]');
  assert.equal(await dates.count(), 2);
  for (const button of await dates.all()) {
    await checkStage(root);
    await button.click();
    assert.equal(await button.getAttribute('aria-pressed'), 'true');
    assert.equal(await root.getAttribute('data-phase'), await button.getAttribute('data-compare-step'));
    assert.equal(await frame(), located, 'Comparison moved the map');
  }
  const response = task.locator('textarea');
  await (await reach(root, response)).fill('Map A / Map B');
  await (await reach(root, task.locator('summary'))).click();
  await (await reach(root, task.locator('[data-mark]').first())).selectOption('2');
  await (await reach(root, task.locator('[data-mark]').last())).selectOption('1');
  const score = await reach(root, task.locator('output'));
  assert.equal(await score.innerText(), '3 / 4');
  await reach(root, response);
  assert.equal(await response.inputValue(), 'Map A / Map B');
  await compare.click();
  assert(await task.isHidden());
  assert.equal(await root.getAttribute('data-phase'), '3');
  // Test a real shared link without writing to the system clipboard.
  await page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { value: undefined }); });
  await (await reach(root, root.locator('[data-step-link]'))).click();
  const copy = await reach(root, root.locator('[data-link-copy]:visible'));
  const shared = await copy.inputValue();
  assert.equal(shared, url + '?step=4' + hash);
  await root.locator('[data-sim-reset]').click();
  assert.equal(await root.getAttribute('data-phase'), '0');
  assert.equal(await frame(), original);
  await page.goto(shared);
  await root.waitFor();
  await checkStage(root);
  assert.equal(await root.getAttribute('data-phase'), '3');
  assert.equal(await root.locator('[data-phase-label]').textContent(), priorTitle);
}

const staticIssues = checkStaticGeometry();
const annexedBySim = Object.fromEntries(simIds.map((simId) => {
  const file = ['s1', 's2', 's3', 's4', 's5', 's6']
    .map((g) => path.join(`src/data/${g}/simulations`, `${simId}.json`))
    .find(existsSync);
  const sim = JSON.parse(readFileSync(file, 'utf8'));
  return [simId, Object.fromEntries(sim.territories.map((t) => [t.id, t.annexedYear]))];
}));

const probe = createServer().listen(0, '127.0.0.1');
await once(probe, 'listening');
const { port } = probe.address();
probe.close();
await once(probe, 'close');
const server = await preview({ logLevel: 'silent', server: { host: '127.0.0.1', port } });
const base = `http://127.0.0.1:${server.port}/hk-chhist/`;
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });

const failures = [...staticIssues];
const pageErrors = [];
const badResponses = [];
if (shotsDir) mkdirSync(shotsDir, { recursive: true });

try {
  await Promise.all(locales.map(async ([locale, prefix]) => {
    for (const [viewportName, viewport] of viewports) {
      const page = await browser.newPage({ viewport });
      page.on('pageerror', (err) => pageErrors.push(`${locale} ${viewportName}: ${err.message}`));
      page.on('response', (res) => {
        if (res.status() >= 400) badResponses.push(`${locale} ${viewportName}: ${res.status()} ${res.url()}`);
      });

      await page.goto(`${base}${prefix}simulations/`, { waitUntil: 'networkidle' });
      await checkPlayer(page, `${base}${prefix}simulations/`, locale);

      const picker = page.locator('[data-sim-picker]');
      for (const simId of simIds) {
        const href = await picker.locator(`option[value$="#sim-${simId}"]`).getAttribute('value');
        await picker.selectOption(href);
        await page.waitForURL(new URL(href, base).href);
        const root = page.locator(`[data-war-sim="${simId}"][data-ready="true"]`);
        await root.waitFor({ state: 'visible' });
        await page.evaluate(() => document.fonts.ready);
        await checkStage(root);
        const steps = await root.locator('[data-phase-step]').count();
        assert.equal(await root.locator('[data-study-jump] option').count(), steps);
        for (let step = 0; step < steps; step++) {
          await choosePhase(root, step);
          await page.waitForTimeout(30);
          const result = await auditState(page, simId, step);
          if (result.issues.length) {
            failures.push(`${locale} ${viewportName} ${simId} p${step}: ${result.issues.join('; ')}`);
          }
          if (step === 0 || step === steps - 1) {
            const interIssues = await auditInteractions(page, simId, locale, annexedBySim[simId]);
            if (interIssues.length) {
              failures.push(`${locale} ${viewportName} ${simId} p${step} [interact]: ${interIssues.join('; ')}`);
            }
          }
          if (shotsDir && locale === 'zh-HK' && viewportName === 'desktop' && (keyShots[simId] || []).includes(step)) {
            await root.scrollIntoViewIfNeeded();
            await page.waitForTimeout(40);
            await root.screenshot({ path: path.join(shotsDir, `${simId}-p${step}-zh-HK-desktop.png`) });
          }
          if (shotsDir && locale === 'en' && viewportName === 'desktop' && (
            (simId === 'han-xiongnu-silk-road' && step === 2)
            || (simId === 'tang-empire-maritime-routes' && step === 4)
            || (simId === 'chibi-feishui-tactical' && step === 4)
            || (simId === 'qin-unification-war' && step === 0)
            || (simId === 'sui-grand-canal' && step === 4)
            || (simId === 'neolithic-xia-shang-zhou' && step === 0)
            || (simId === 'north-south-migration-jiangnan' && step === 1)
            || (simId === 'sui-founding-conquest-chen' && step === 3)
            || (simId === 'tang-cultural-diplomacy-map' && step === 4)
            || (simId === 'tang-guangzhou-tuen-mun' && step === 4)
          )) {
            await root.scrollIntoViewIfNeeded();
            await page.waitForTimeout(40);
            await root.screenshot({ path: path.join(shotsDir, `${simId}-p${step}-en-desktop.png`) });
          }
          if (shotsDir && locale === 'zh-HK' && viewportName === 'mobile' && (
            (simId === 'qin-unification-war' && step === 0)
            || (simId === 'han-xiongnu-silk-road' && step === 2)
            || (simId === 'tang-empire-maritime-routes' && step === 4)
            || (simId === 'chibi-feishui-tactical' && step === 4)
            || (simId === 'qin-expansion-collapse' && step === 1)
            || (simId === 'neolithic-xia-shang-zhou' && step === 0)
            || (simId === 'north-south-migration-jiangnan' && step === 1)
            || (simId === 'sui-founding-conquest-chen' && step === 3)
            || (simId === 'tang-cultural-diplomacy-map' && step === 4)
            || (simId === 'tang-guangzhou-tuen-mun' && step === 4)
          )) {
            await root.scrollIntoViewIfNeeded();
            await page.waitForTimeout(40);
            await root.screenshot({ path: path.join(shotsDir, `${simId}-p${step}-zh-HK-mobile.png`) });
          }
        }
      }
      await page.close();
      console.log(`Checked ${locale} ${viewportName} map stages, controls and comparison exercise.`);
    }
  }));
} finally {
  await browser.close();
  await server.stop();
}

for (const e of pageErrors) failures.push(`pageerror: ${e}`);
for (const r of badResponses) failures.push(`http error: ${r}`);

if (failures.length) {
  if (reportOut) {
    mkdirSync(path.dirname(reportOut), { recursive: true });
    writeFileSync(reportOut, failures.join('\n') + '\n');
  }
  console.error(`simulation QA failed with ${failures.length} item(s):`);
  for (const failure of failures.slice(0, 60)) console.error(`- ${failure}`);
  if (failures.length > 60) console.error(`... and ${failures.length - 60} more (full list in ${reportOut || 'stdout'})`);
  process.exit(1);
}

console.log(`simulation QA: 0 failures across ${simIds.length} simulations, all phases, 3 locales, desktop and mobile.`);
