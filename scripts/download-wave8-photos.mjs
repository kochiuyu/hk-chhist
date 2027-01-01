#!/usr/bin/env node
/**
 * Download and optimize Wave 8 Wikimedia Commons photographs.
 * Usage: node scripts/download-wave8-photos.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public/images/places');
const META_OUT = join(ROOT, 'scripts/wave8-visitable.json');
const UA = 'hk-chhist-wave8/1.0 (educational atlas; https://github.com/kochiuyu/hk-chhist)';

const FILES = {
  langfang: 'File:Shengfang Railway Station (20160308094650).jpg',
  lvliang: 'File:Lüliang.jpg',
  binzhou: 'File:魏氏故宅樹德堂.JPG',
  huludao: 'File:Xingcheng Defensive wall 2010.09.JPG',
  liaoyang: 'File:辽阳白塔远景.jpg',
  fushun: 'File:Yongling Tomb of Qing Dynasty - 0.JPG',
  benxi: 'File:Old city wall at Wunüshan.JPG',
  'chaoyang-ln': 'File:Chaoyang Bei ta 08.jpg',
  tonghua: 'File:好太王陵.jpg',
  mudanjiang: 'File:渤海国上京龙泉府宫城北门址.jpg',
  xinxiang: 'File:20240803 Mausoleum of the Prince Jian of Lu 01.jpg',
  pingdingshan: 'File:20260408 Goose-Shaped Bronze He.jpg',
  jiyuan: 'File:20250716 Jidu Temple 03.jpg',
  yanbian: 'File:旧龍井劇場.jpg',
  shangluo: 'File:Skyline of Shangluo, April 30 2023.jpg',
  dingxi: 'File:临洮街景 - panoramio.jpg',
  tongchuan: 'File:耀州窑青釉刻花牡丹纹梅瓶.JPG',
  gannan: 'File:拉卜楞寺俯瞰.jpg',
  haidong: 'File:Qutan Gruschke.jpg',
  yushu: 'File:Yushu city, Qinghai province, China.jpg',
  hulunbuir: 'File:海拉尔 俯瞰城区 01.jpg',
  alxa: 'File:Khara-khoto.jpg',
  ngari: 'File:Tsaparang citadel.jpg',
  huangnan: 'File:Longwu Monastery 1.jpeg',
  fuyang: 'File:IMG pppo.jpg',
  jingmen: 'File:Mingxianling minglou.jpg',
  loudi: "File:Tseng Kuo-fan's Former Residence 036.JPG",
  bengbu: 'File:CNAH-552-001汤和墓享堂-09-23-2017.jpg',
  'suzhou-ah': 'File:Gaixia Site in Guzhen (9974483164).jpg',
  luan: 'File:Dizangsi Temple near Luan Station.jpg',
  'fuzhou-jx': 'File:Ancient Well of Baoying Temple 04 2026-10.jpg',
  huangshi: 'File:Partial Restoration of Spring and Autumn Period mining sites in Tonglü Mountain.jpg',
  xiangtan: 'File:Main Hall of Tangxing Temple.jpg',
  huaihua: 'File:Statue in front of the Former Site of the Japanese Surrender Ceremony.jpg',
  zhangjiajie: 'File:Puguang chansi 0184.jpg',
  xianning: 'File:20241228-汀泗桥镇全景.jpg',
  tianmen: 'File:Tianmen, Hubei, China - panoramio.jpg',
  dazhou: 'File:Fenghuan Que Quxian.JPG',
  bijie: 'File:Azaleas Area.JPG',
  tongren: 'File:Buddhist temple on Red Clouds Golden Summit, Mount Fanjing, 31 March 2020b.jpg',
  qingyuan: 'File:Lienchow Museum 20140617.jpg',
  saiyingpun: 'File:Facade of the Old Mental Hospital.jpg',
  ziyang: 'File:卧佛院摩崖造像.jpg',
  aba: 'File:松州古城 3.jpg',
  ganzi: 'File:Parkhang, Degé, Kham.jpg',
  diqing: 'File:松赞林寺 - 全景 - 2025-05-07 09 (cropped).jpg',
  xishuangbanna: 'File:Manfeilong Pagoda Jinghong.jpg',
  jieyang: 'File:Jieyang Xuegong 2013.10.27 15-12-27.jpg',
  hsinchu: 'File:新竹都城隍廟.jpg',
  tsimshatsui: 'File:Hong Kong Clock Tower & HKCC in 2019-07.jpg',
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function stripHtml(value) {
  return String(value || '')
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
const titles = Object.values(FILES);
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

const visitable = {};
for (const [id, title] of Object.entries(FILES)) {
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
console.log(`Wrote ${Object.keys(visitable).length} records to scripts/wave8-visitable.json`);
