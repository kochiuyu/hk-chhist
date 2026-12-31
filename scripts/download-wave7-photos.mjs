#!/usr/bin/env node
/**
 * Download and optimize Wave 7 Wikimedia Commons photographs.
 * Usage: node scripts/download-wave7-photos.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public/images/places');
const META_OUT = join(ROOT, 'scripts/wave7-visitable.json');
const UA = 'hk-chhist-wave7/1.0 (educational atlas; https://github.com/kochiuyu/hk-chhist)';

const FILES = {
  tangshan: 'File:Tangshan Earthquake Memorial Park.jpg',
  cangzhou: 'File:沧州铁狮子2020 (4).jpg',
  hengshui: 'File:景州塔 Jingzhou Pagoda.JPG',
  shijiazhuang: 'File:水陆画 segment showing guan yu 石家庄毗卢寺水陆画.jpg',
  shuozhou: 'File:崇福寺山门.jpg',
  xinzhou: 'File:Yanmen Pass (20250712164217).jpg',
  jincheng: 'File:Huangcheng Xiangfu 2.JPG',
  yangquan: 'File:Niangzi Pass.jpg',
  dongying: 'File:廣饒關帝廟大殿.JPG',
  heze: 'File:Juye Wenmiao Dacheng Dian, Juye.jpg',
  rizhao: 'File:City wall of Shijiusuo 02 2024-08.jpg',
  jiaozuo: 'File:20260322 Jiaying Guan 18.jpg',
  luohe: 'File:20240818 Xiaoshang Bridge 01.jpg',
  qiqihar: 'File:卜奎清真寺 窑殿 2017.jpg',
  qianxian: 'File:Qianling Mausoleum 03 2013-08.JPG',
  ankang: 'File:汉江.jpg',
  longnan: 'File:甘肃陇南礼县大堡子山-垂鳞纹秦公铜鼎-春秋-甘肃省博物馆.jpg',
  baiyin: 'File:会师塔.jpg',
  wuzhong: 'File:108 stupas from corner.jpg',
  tongliao: 'File:Zhurihe Ranch, Tongliao.jpg',
  xilinhot: 'File:Xilin Hot winter.png',
  shache: 'File:Yarkand-aman-is-khan-d04.jpg',
  altay: 'File:20251026 Stone Turkic Man.jpg',
  nyingchi: 'File:LamaLing-wiki.jpg',
  yancheng: 'File:Lu Xiufu Temple.jpg',
  taicang: 'File:太仓浏河镇天妃宫.JPG',
  haining: 'File:Haining Seawall in Laoyancang 06 2015-02.JPG',
  yiwu: 'File:Guyue Bridge 05 2022-02.jpg',
  wuhu: 'File:芜湖广济寺20230125 03.jpg',
  maanshan: 'File:当涂李白墓, 2026-10-31 05.jpg',
  tongling: 'File:Tongling Museum.jpg',
  'yichun-jx': 'File:Yichun Yuanzhou Qiaolou 2018.06.30 16-17-28.jpg',
  yingtan: 'File:Tianshi Fu.jpg',
  xiaogan: 'File:Bamboo Slips of Qin Dynasty Unearthed from Shuihudi 2013-01.JPG',
  enshi: 'File:Show in Enshi Tusi City.jpg',
  zhuzhou: 'File:Mausoleum of Emperor Yan, Hunan (20250123134405).jpg',
  yongzhou: 'File:Gate of Liuzi Temple2.jpg',
  suining: 'File:广德寺 大雄宝殿.JPG',
  bazhong: 'File:南龛摩崖造像照片.jpg',
  neijiang: 'File:Shengshui Temple Neijiang.JPG',
  anshun: 'File:China Guizhou Tianlong Tunpu ancient town1.jpg',
  chuxiong: 'File:元谋物茂土林 06.jpg',
  puer: 'File:那柯里的箐里人家 Nakeli village - panoramio.jpg',
  liuzhou: 'File:Liuhou Temple 1.jpg',
  baise: 'File:Baise Uprising Memorial Hall (20230403093423).jpg',
  sanming: 'File:尚书第 - panoramio.jpg',
  yangjiang: 'File:Maritime Silk Road Museum of Guangdong.jpg',
  chiayi: 'File:Singang Fengtian Temple 20081012.jpg',
  tsuenwan: 'File:Sam Tung Uk Museum 202007.jpg',
  wanchai: 'File:Old Wan Chai Post Office.jpg',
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
console.log(`Wrote ${Object.keys(visitable).length} records to scripts/wave7-visitable.json`);
