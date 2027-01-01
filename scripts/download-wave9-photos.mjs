#!/usr/bin/env node
/**
 * Download and optimize Wave 9 Wikimedia Commons photographs.
 * Usage: node scripts/download-wave9-photos.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public/images/places');
const META_OUT = join(ROOT, 'scripts/wave9-visitable.json');
const UA = 'hk-chhist-wave9/1.0 (educational atlas; https://github.com/kochiuyu/hk-chhist)';

const FILES = {
  anshan: 'File:Qianshan National Park 1, China.jpg',
  yingkou: 'File:Laoyege Pavilion, Yingkou.jpg',
  tieling: 'File:Tieling - Yingang Shuyuan.jpg',
  siping: 'File:Siping Martyr Cenotaph 2017.jpg',
  baicheng: 'File:白城清真寺130451.jpg',
  jiamusi: 'File:10th Anniversary Memorial Tower of the founding of PRC, Jiamusi, Aug 2019.jpg',
  songyuan: 'File:大金得胜陀颂碑9.jpg',
  zhumadian: 'File:20231005 North Gate of Runan from Runing Stone Bridge.jpg',
  hebi: 'File:20241201 Great Buddha of Dapi Mountain 03.jpg',
  laiwu: 'File:莱芜市核心城区天际线.jpg',
  jinzhong: 'File:常家庄园东艮吉堡门 20130212.jpg',
  panjin: 'File:Liaohe oil field.jpg',
  liaoyuan: 'File:Longshou Mountain, Liaoyuan 2.jpg',
  suihua: 'File:绥化市人民广场.jpg',
  jinchang: 'File:Yongchang, Jinchang, Gansu, China - panoramio (17).jpg',
  shizuishan: 'File:沙湖-2008 - panoramio.jpg',
  wuhai: 'File:G6 and Chinggis Khan Statue (20171006144102).jpg',
  bayannur: 'File:ChinaBayannurLinhe.png',
  ulanqab: 'File:集宁南站夜景1.jpg',
  bortala: 'File:Sayram Lake scenery.jpg',
  kizilsu: 'File:喀拉库勒湖 - Karakul Lake - 2015.04 - panoramio.jpg',
  nagqu: 'File:Nagqu Town.jpg',
  haixi: 'File:茶卡盐湖湖面03.jpg',
  'xingan-nm': 'File:Ulanhot Genghis Khan Park - Genghis Khan Temple.jpg',
  xinyu: 'File:2012 江西 新余 仙女湖 - panoramio.jpg',
  pingxiang: 'File:Pingxiang Anyuan 2018.07.01 08-31-24.jpg',
  xiantao: 'File:Xiantao, Hubei, China - panoramio (16).jpg',
  qianjiang: 'File:Han River (Qianjiang).jpg',
  yiyang: 'File:宝塔湖.jpg',
  shaoyang: 'File:Shaoyang Bei Pagoda0521.jpg',
  huaibei: 'File:淮北市博物馆 - panoramio.jpg',
  chaohu: 'File:安徽巢湖中庙和姥山岛.jpg',
  yongshun: 'File:1 furong panorama 2012.jpg',
  jishou: 'File:Dehang - panoramio.jpg',
  shennongjia: 'File:VM 5318 Muyu Town.jpg',
  honghu: 'File:Xintan Town - on the levee - P1540381.JPG',
  dangyang: 'File:当阳玉泉寺.jpg',
  shamshuipo: 'File:Lei Cheng Uk Han Tomb Museum (Hong Kong).jpg',
  pokfulam: 'File:HK Béthanie Front.JPG',
  panzhihua: 'File:Baguanhe near Hemenkou.jpg',
  guangan: 'File:Former residence of Deng Xiaoping (20250115093513).jpg',
  yuxi: 'File:Hongta, Yuxi, Yunnan, China - panoramio.jpg',
  zhaotong: 'File:凤凰山上看昭通 - panoramio.jpg',
  dehong: 'File:南甸宣抚司署 - 正门 - 2024-05-29.jpg',
  qinzhou: 'File:冯子材故居01.jpg',
  chongzuo: 'File:The main gate of Friendship Pass in China.jpg',
  ningde: 'File:宁德江滨路 - Jiangbin Road - 2015.05 - panoramio.jpg',
  nanping: 'File:Jianyang, Nanping, Fujian, China - panoramio (2).jpg',
  maoming: 'File:Changpo Old City Xiantai Temple 20210919.png',
  keelung: 'File:Ershawan Battery 0001.jpg',
};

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
console.log(`Wrote ${Object.keys(visitable).length} records to scripts/wave9-visitable.json`);
