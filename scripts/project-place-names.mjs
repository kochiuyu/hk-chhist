#!/usr/bin/env node
/**
 * Project curated historical place names onto the Natural Earth Albers
 * Eurasia Silk Road base map used by the site simulations.
 *
 * Usage: node scripts/project-place-names.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projectOn, round1 } from './lib/projection.mjs';
import { LABEL_PRIORITY, MAP_REGIONS, PERIOD_FILTERS, placeSources as basePlaces } from './place-names-source.mjs';
import { enrichPlaceAtlas } from './place-dynasty-names.mjs';
import { wave2Places } from './place-names-wave2.mjs';
import { wave3Places } from './place-names-wave3.mjs';
import { wave4Places } from './place-names-wave4.mjs';
import { wave5Places } from './place-names-wave5.mjs';
import { wave6Places } from './place-names-wave6.mjs';
import { wave7Places } from './place-names-wave7.mjs';
import { wave8Places } from './place-names-wave8.mjs';
import { wave9Places } from './place-names-wave9.mjs';

const wavePhotos = {
  ...JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'wave2-visitable.json'), 'utf8')),
  ...JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'wave3-visitable.json'), 'utf8')),
  ...JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'wave4-visitable.json'), 'utf8')),
  ...JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'wave5-visitable.json'), 'utf8')),
  ...JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'wave6-visitable.json'), 'utf8')),
  ...JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'wave7-visitable.json'), 'utf8')),
  ...JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'wave8-visitable.json'), 'utf8')),
  ...JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'wave9-visitable.json'), 'utf8')),
};
const placeSources = [...basePlaces, ...wave2Places, ...wave3Places, ...wave4Places, ...wave5Places, ...wave6Places, ...wave7Places, ...wave8Places, ...wave9Places].map((place) => {
  const photo = wavePhotos[place.id];
  if (!photo || !place.visitableSite) return place;
  return { ...place, visitableSite: { ...place.visitableSite, ...photo } };
});

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MAP = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/eurasia-silk-road-base-map.json'), 'utf8'));
const OUT = join(ROOT, 'src/data/place-names.json');
const existing = JSON.parse(readFileSync(OUT, 'utf8'));
const visitableById = new Map((existing.places ?? []).map((place) => [place.id, place.visitableSite]));
const visitableSitesById = new Map((existing.places ?? []).map((place) => [place.id, place.visitableSites]));

function estimateWidth(text) {
  let width = 0;
  for (const char of text) width += /[\u3400-\u9fff]/.test(char) ? 11.2 : 6.6;
  return Math.max(18, width + 3);
}

function boxesOverlap(a, b, pad = 1.6) {
  return a.x < b.x + b.w + pad && a.x + a.w + pad > b.x && a.y < b.y + b.h + pad && a.y + a.h + pad > b.y;
}

function labelBox(x, y, dx, dy, text, anchor) {
  const w = estimateWidth(text);
  const h = 13;
  const left = anchor === 'end' ? x + dx - w : anchor === 'middle' ? x + dx - w / 2 : x + dx;
  return { x: left, y: y + dy - h + 2, w, h };
}

function longestLabel(place) {
  const texts = [
    place.short['zh-HK'],
    place.short.en,
    ...PERIOD_FILTERS.flatMap((id) => [place.periodNames[id]['zh-HK'], place.periodNames[id].en]),
  ];
  return texts.reduce((best, text) => (estimateWidth(text) > estimateWidth(best) ? text : best), texts[0]);
}

function makeOffsets() {
  const offsets = [];
  for (const r of [11, 15, 19, 24, 30, 38, 48, 60, 74, 90, 108, 128, 150, 172]) {
    offsets.push(
      [r, -3, 'start'],
      [r, 11, 'start'],
      [-r, -3, 'end'],
      [-r, 11, 'end'],
      [0, -r, 'middle'],
      [0, r + 5, 'middle'],
      [Math.round(r * 0.75), -r, 'start'],
      [-Math.round(r * 0.75), -r, 'end'],
      [Math.round(r * 0.75), r + 4, 'start'],
      [-Math.round(r * 0.75), r + 4, 'end'],
      [r, -Math.round(r * 0.55), 'start'],
      [-r, -Math.round(r * 0.55), 'end'],
      [r, Math.round(r * 0.55) + 4, 'start'],
      [-r, Math.round(r * 0.55) + 4, 'end'],
    );
  }
  return offsets;
}

const OFFSETS = makeOffsets();

const projected = placeSources.map((place) => {
  const [x, y] = projectOn(MAP, place.lon, place.lat);
  return { ...place, x, y };
});

const xs = projected.map((place) => place.x);
const ys = projected.map((place) => place.y);
const padX = 128;
const padY = 78;
const minX = round1(Math.min(...xs) - padX);
const minY = round1(Math.min(...ys) - padY);
const maxX = round1(Math.max(...xs) + padX);
const maxY = round1(Math.max(...ys) + padY);
const viewBox = `${minX} ${minY} ${round1(maxX - minX)} ${round1(maxY - minY)}`;

function neighbourCount(place) {
  return projected.filter((other) => other !== place && Math.hypot(other.x - place.x, other.y - place.y) < 42).length;
}

const ordered = [...projected].sort((a, b) => neighbourCount(b) - neighbourCount(a) || a.id.localeCompare(b.id));
const occupied = projected.map((place) => ({ x: place.x - 6, y: place.y - 6, w: 12, h: 12 }));

for (const place of ordered) {
  const text = longestLabel(place);
  let chosen = null;
  for (const [dx, dy, anchor] of OFFSETS) {
    const box = labelBox(place.x, place.y, dx, dy, text, anchor);
    if (box.x < minX + 3 || box.y < minY + 3 || box.x + box.w > maxX - 3 || box.y + box.h > maxY - 3) continue;
    if (occupied.some((other) => boxesOverlap(box, other))) continue;
    chosen = { dx, dy, anchor, box };
    break;
  }
  if (!chosen) {
    const [dx, dy, anchor] = OFFSETS[0];
    chosen = { dx, dy, anchor, box: labelBox(place.x, place.y, dx, dy, text, anchor) };
  }
  occupied.push(chosen.box);
  place.label = { dx: chosen.dx, dy: chosen.dy, anchor: chosen.anchor };
}

const payload = {
  mapId: MAP.id,
  viewBox,
  mobileViewBox: viewBox,
  periodFilters: PERIOD_FILTERS,
  places: projected.map((place) => ({
    id: place.id,
    kind: place.kind,
    lon: place.lon,
    lat: place.lat,
    x: place.x,
    y: place.y,
    coordSource: place.coordSource,
    modern: place.modern,
    short: place.short,
    region: place.region,
    aliases: place.aliases,
    periodNames: place.periodNames,
    timeline: place.timeline,
    significance: place.significance,
    lessons: place.lessons,
    simulations: place.simulations,
    events: place.events,
    mapRegion: MAP_REGIONS[place.id],
    labelPriority: LABEL_PRIORITY.includes(place.id),
    ...(place.visitableSite || visitableById.get(place.id)
      ? { visitableSite: place.visitableSite || visitableById.get(place.id) }
      : {}),
    ...(place.visitableSites || visitableSitesById.get(place.id)
      ? { visitableSites: place.visitableSites || visitableSitesById.get(place.id) }
      : {}),
    label: place.label,
  })),
};

const enriched = enrichPlaceAtlas(payload);
writeFileSync(OUT, `${JSON.stringify(enriched, null, 2)}\n`);
console.log(`Wrote ${enriched.places.length} places to src/data/place-names.json`);
console.log(`viewBox ${viewBox}`);
