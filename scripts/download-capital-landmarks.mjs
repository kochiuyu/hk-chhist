#!/usr/bin/env node
/**
 * Download and optimize Wikimedia Commons photographs for capital visitableSites.
 * Usage: node scripts/download-capital-landmarks.mjs
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { CAPITAL_LANDMARKS } from './capital-landmarks-source.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public/images/places');
const META_OUT = join(ROOT, 'scripts/capital-landmarks-photos.json');
const UA = 'hk-chhist-landmarks/1.0 (educational atlas; https://github.com/kochiuyu/hk-chhist)';

const FILES = Object.fromEntries(
  Object.values(CAPITAL_LANDMARKS).flatMap((sites) => sites.map((site) => [site.id, site.commons])),
);
const existingMeta = existsSync(META_OUT) ? JSON.parse(readFileSync(META_OUT, 'utf8')) : {};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function stripHtml(value) {
  return String(value || '')
    .replace(/<span[^>]*display:\s*none[^>]*>[\s\S]*?<\/span>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeLicense(shortName) {
  const text = String(shortName || '').trim();
  if (/^CC0/i.test(text)) return 'CC0';
  if (/^Public domain/i.test(text) || /^PD/i.test(text)) return 'Public domain';
  const match = text.match(/^(CC BY(?:-SA)?(?: \d\.\d)?)/i);
  if (match) return match[1].replace(/^cc/i, 'CC');
  return text;
}

function commonsFileUrl(title, info) {
  if (info?.descriptionurl?.startsWith('https://commons.wikimedia.org/wiki/File:')) return info.descriptionurl;
  return `https://commons.wikimedia.org/wiki/${title.replace(/ /g, '_')}`;
}

async function api(params) {
  const url = `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({ format: 'json', ...params })}`;
  let lastError;
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
      if (response.status === 429 || response.status >= 500) {
        const wait = Math.min(32000, 1000 * 2 ** attempt);
        console.warn(`API ${response.status}, retry in ${wait}ms`);
        await sleep(wait);
        continue;
      }
      if (!response.ok) throw new Error(`Commons API ${response.status}`);
      return await response.json();
    } catch (error) {
      lastError = error;
      const wait = Math.min(32000, 1000 * 2 ** attempt);
      console.warn(`API error ${error.message}, retry in ${wait}ms`);
      await sleep(wait);
    }
  }
  throw lastError || new Error('Commons API failed');
}

async function download(url) {
  let lastError;
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': UA } });
      if (response.status === 429 || response.status >= 500) {
        const wait = Math.min(32000, 1000 * 2 ** attempt);
        console.warn(`Download ${response.status}, retry in ${wait}ms`);
        await sleep(wait);
        continue;
      }
      if (!response.ok) throw new Error(`Download ${response.status} ${url}`);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      lastError = error;
      const wait = Math.min(32000, 1000 * 2 ** attempt);
      console.warn(`Download error ${error.message}, retry in ${wait}ms`);
      await sleep(wait);
    }
  }
  throw lastError || new Error(`Download failed ${url}`);
}

mkdirSync(OUT_DIR, { recursive: true });
const pending = Object.entries(FILES).filter(([id]) => !(existingMeta[id] && existsSync(join(OUT_DIR, `${id}.jpg`))));
const titles = pending.map(([, title]) => title);
const metaByTitle = new Map();
for (let i = 0; i < titles.length; i += 8) {
  const chunk = titles.slice(i, i + 8);
  const data = await api({
    action: 'query',
    titles: chunk.join('|'),
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata|canonicaltitle',
    iiurlwidth: '1280',
  });
  for (const page of Object.values(data.query?.pages || {})) {
    if (page.missing) throw new Error(`Missing Commons file ${page.title}`);
    metaByTitle.set(page.title, page.imageinfo?.[0]);
  }
  await sleep(800);
}

const visitable = { ...existingMeta };
for (const [id, title] of pending) {
  const info = metaByTitle.get(title) || [...metaByTitle.entries()].find(([key]) => key.replace(/_/g, ' ') === title)?.[1];
  if (!info) throw new Error(`No imageinfo for ${id} ${title}`);
  const meta = info.extmetadata || {};
  const license = normalizeLicense(meta.LicenseShortName?.value);
  let licenseUrl = String(meta.LicenseUrl?.value || '').replace(/\/$/, '');
  if (license === 'Public domain') licenseUrl = licenseUrl && /creativecommons\.org/.test(licenseUrl) ? licenseUrl : '';
  if (license === 'CC0' && !licenseUrl) licenseUrl = 'https://creativecommons.org/publicdomain/zero/1.0';
  const credit = stripHtml(meta.Artist?.value) || stripHtml(meta.Credit?.value) || stripHtml(meta.Attribution?.value);
  if (!credit) throw new Error(`No credit for ${id}`);
  const licenseOk = /^(Public domain|CC0|CC BY(?:-SA)?(?: \d\.\d)?)$/.test(license);
  if (!licenseOk) throw new Error(`Unsupported license for ${id}: ${license} (${meta.LicenseShortName?.value})`);
  const sourceUrl = info.thumburl || info.url;
  console.log(`Downloading ${id} ← ${title}`);
  const buffer = await download(sourceUrl);
  let image = sharp(buffer, { failOn: 'none' }).rotate().toColorspace('srgb');
  const original = await image.metadata();
  if ((original.width || 0) < (original.height || 0)) {
    const width = original.width || 800;
    const height = Math.round(width * 0.66);
    image = image.extract({
      left: 0,
      top: Math.max(0, Math.round(((original.height || height) - height) / 2)),
      width,
      height: Math.min(height, original.height || height),
    });
  }
  const output = await image
    .resize({ width: 800, withoutEnlargement: false })
    .jpeg({ quality: 85, progressive: false, chromaSubsampling: '4:2:0' })
    .toBuffer({ resolveWithObject: true });
  if (output.info.width < output.info.height) throw new Error(`${id} is not landscape after crop`);
  writeFileSync(join(OUT_DIR, `${id}.jpg`), output.data);
  visitable[id] = {
    file: `images/places/${id}.jpg`,
    width: output.info.width,
    height: output.info.height,
    credit,
    url: commonsFileUrl(title, info),
    license,
    licenseUrl,
  };
  console.log(`  ${output.info.width}x${output.info.height} ${license} ${credit}`);
  await sleep(700);
}

writeFileSync(META_OUT, `${JSON.stringify(visitable, null, 2)}\n`);
console.log(`Wrote ${Object.keys(visitable).length} records to scripts/capital-landmarks-photos.json`);
