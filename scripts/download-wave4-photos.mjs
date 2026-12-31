#!/usr/bin/env node
/**
 * Download and optimize Wave 4 Wikimedia Commons photographs.
 * Usage: node scripts/download-wave4-photos.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public/images/places');
const META_OUT = join(ROOT, 'scripts/wave4-visitable.json');
const UA = 'hk-chhist-wave4/1.0 (educational atlas; https://github.com/kochiuyu/hk-chhist)';

const FILES = {
  linzi: 'File:Linzi football museum.jpg',
  shangqiu: 'File:ShangqiuGucheng-Paifang.jpg',
  xuchang: 'File:Chunqiu Lou, Xuchang 20240812 12.jpg',
  nanyang: 'File:20251004 Temple of Marquis Wu, Nanyang 01.jpg',
  handan: 'File:Congtai Park 1.jpg',
  baoding: 'File:保定直隶总督署.jpg',
  zhengding: 'File:Zhengding Longxing Si 2013.08.31 15-50-10.jpg',
  linfen: 'File:洪洞大槐树根组纪念园 06.jpg',
  yuncheng: 'File:Yongle Palace - Chunyang Hall.JPG',
  baoji: 'File:Baoji Bronze Museum (9925214753).jpg',
  penglai: 'File:PenglaiPavilion.jpg',
  yantai: 'File:Yantai2017.jpg',
  changchun: 'File:25238-Changchun, Museum of the Imperial Palace of Manchukuo.jpg',
  jilin: 'File:Confucian temple, Jilin City 9.jpg',
  hanzhong: 'File:Hantai, Hanzhong, Shaanxi, China - panoramio (10).jpg',
  tianshui: 'File:Majishan entire hill 20090226.jpg',
  jiuquan: 'File:中国甘肃酒泉鼓楼 - panoramio.jpg',
  xining: 'File:Skyline of Kumbum Monastery.jpg',
  yinchuan: 'File:Western Xia mausoleums 29.jpg',
  urumqi: 'File:新疆博物馆 全景（2021）.jpg',
  kuqa: 'File:Kizil Caves Kuqa Xinjiang China 新疆 库车 克孜尔千佛洞 - panoramio.jpg',
  hotan: 'File:In the Khotan Oasis.jpg',
  hami: 'File:哈密回王墓.jpg',
  shigatse: 'File:Tashilhunpo 11.jpg',
  jiaxing: 'File:嘉兴南湖红船, 2021-10-30 02.jpg',
  huzhou: 'File:Nanxun - Ancient water town - 0081.jpg',
  wenzhou: 'File:Jiangxin Yu Jiangxin si.jpg',
  jinhua: 'File:King of Shi Mansion of the Taiping Heavenly Kingdom 04 2019-11.jpg',
  changzhou: 'File:20240805 Yancheng (085912).jpg',
  nantong: 'File:Nantong Museum 01 2013-01.JPG',
  huaian: 'File:淮安府大堂.JPG',
  huangshan: 'File:Yuezhao Lake, Hongcun, Anhui, China.jpg',
  anqing: 'File:迎江寺.jpg',
  jiujiang: 'File:White Deer Grotto Academy in Jiujiang, Jiangxi province.jpg',
  xiangyang: 'File:Xiangyang City Wall 06.jpg',
  yichang: 'File:Three Gorges Dam 2014.jpg',
  fenghuang: 'File:1 fenghuang ancient town hunan china.jpg',
  langzhong: 'File:Langzhong Ancient Town.jpg',
  meishan: 'File:三苏祠.jpg',
  zigong: 'File:Image-Zigong Salt.jpg',
  guiyang: 'File:Jiaxiu Pavilion, Guiyang.jpg',
  zhangzhou: 'File:20260323 福建土楼（高北土楼群）.jpg',
  wuyishan: 'File:Wuyi Shan Fengjing Mingsheng Qu 2012.08.23 17-21-52.jpg',
  meizhou: 'File:Hakka WeiLong House in Xingning City.jpg',
  zhaoqing: 'File:七星岩远眺.JPG',
  huizhou: 'File:惠州西湖 6004.jpg',
  lukang: 'File:Lukang Longshan Temple, Lukang (Taiwan).jpg',
  yuenlong: 'File:HK KamTin KatHingWai 2014.jpg',
  saikung: 'File:Yim Tin Tsai Salt Pan 2025.jpg',
  sheungwan: 'File:HK - Man Mo Temple (2026) - IMG 01.jpg',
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
console.log(`Wrote ${Object.keys(visitable).length} records to scripts/wave4-visitable.json`);
