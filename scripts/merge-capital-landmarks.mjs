#!/usr/bin/env node
/**
 * Merge capital visitableSites into place-names.json using the Eurasia Albers projection.
 * Usage: node scripts/merge-capital-landmarks.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projectOn } from './lib/projection.mjs';
import { CAPITAL_LANDMARKS, CAPITAL_PRIMARY_SITES } from './capital-landmarks-source.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MAP = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/eurasia-silk-road-base-map.json'), 'utf8'));
const ATLAS_PATH = join(ROOT, 'src/data/place-names.json');
const PHOTOS = JSON.parse(readFileSync(join(ROOT, 'scripts/capital-landmarks-photos.json'), 'utf8'));
const atlas = JSON.parse(readFileSync(ATLAS_PATH, 'utf8'));

function projectSite(site) {
  const [x, y] = projectOn(MAP, site.lon, site.lat);
  return { ...site, x, y };
}

let extraCount = 0;
for (const place of atlas.places) {
  const primary = CAPITAL_PRIMARY_SITES[place.id];
  const extras = CAPITAL_LANDMARKS[place.id];
  if (!primary || !extras) {
    delete place.visitableSites;
    continue;
  }
  if (!place.visitableSite) throw new Error(`Capital ${place.id} is missing visitableSite`);
  const first = projectSite({
    id: primary.id,
    lat: primary.lat,
    lon: primary.lon,
    name: place.visitableSite.name,
    note: place.visitableSite.note,
    file: place.visitableSite.file,
    width: place.visitableSite.width,
    height: place.visitableSite.height,
    credit: place.visitableSite.credit,
    url: place.visitableSite.url,
    license: place.visitableSite.license,
    licenseUrl: place.visitableSite.licenseUrl,
    kind: place.visitableSite.kind,
  });
  const rest = extras.map((site) => {
    const photo = PHOTOS[site.id];
    if (!photo) throw new Error(`Missing photo metadata for ${site.id}`);
    extraCount += 1;
    return projectSite({
      id: site.id,
      lat: site.lat,
      lon: site.lon,
      name: site.name,
      note: site.note,
      file: photo.file,
      width: photo.width,
      height: photo.height,
      credit: photo.credit,
      url: photo.url,
      license: photo.license,
      licenseUrl: photo.licenseUrl,
    });
  });
  place.visitableSites = [first, ...rest];
}

writeFileSync(ATLAS_PATH, `${JSON.stringify(atlas, null, 2)}\n`);
console.log(`Merged visitableSites for ${Object.keys(CAPITAL_PRIMARY_SITES).length} capitals (${extraCount} extra landmarks)`);
