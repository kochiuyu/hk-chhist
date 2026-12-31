#!/usr/bin/env node
/**
 * Download and optimize Wave 6 Wikimedia Commons photographs.
 * Usage: node scripts/download-wave6-photos.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public/images/places');
const META_OUT = join(ROOT, 'scripts/wave6-visitable.json');
const UA = 'hk-chhist-wave6/1.0 (educational atlas; https://github.com/kochiuyu/hk-chhist)';

const FILES = {
  zunhua: 'File:Eastern Qing Tombs.jpg',
  'yixian-hb': 'File:Western Qing Tombs, 2016-09-07 01.jpg',
  zhaoxian: 'File:Anji Bridge, Zhao County, 2020-09-06 05.jpg',
  xingtai: 'File:邢台開元寺.jpg',
  'qixian-sx': 'File:Qiao Family Compound.jpg',
  changzhi: "File:20260405 Lu'an Fu Yamen (Shangdang Gate) 01.jpg",
  fufeng: 'File:Famen temple 16.jpg',
  weinan: 'File:西岳庙.JPG',
  liaocheng: 'File:光岳楼 04.jpg',
  linyi: 'File:Yinqueshan Han tomb museum.jpg',
  zaozhuang: 'File:Taierzhuang Ancient Town.jpg',
  zhoukou: 'File:太昊陵.jpg',
  xinyang: 'File:Jigongshan (Rooster Mountain) Villa.jpg',
  heihe: 'File:Main Exhibition Hall, Aihui History Museum.jpg',
  linxia: 'File:Bingling Temple 02.jpg',
  qingyang: 'File:庆阳博物馆 (2).jpg',
  zhongwei: 'File:IGP4703Zhongwei Temple Gaomiao.jpg',
  guyuan: 'File:Xumishan Grottoes.jpg',
  ordos: 'File:成吉思汗陵2021.jpg',
  manzhouli: 'File:Manzhouli Railway Station.jpg',
  tacheng: 'File:塔城红楼外侧.jpg',
  jimsar: 'File:北庭故城遗址局部.jpg',
  qamdo: 'File:强巴林寺.jpg',
  haibei: 'File:青海原子城國家級愛國主義教育示範基地 - panoramio.jpg',
  yixing: 'File:20140110宜兴 DSC0872 Panorama-HD (11940168726).jpg',
  suqian: 'File:宿迁项王故里英风阁 3.jpg',
  zhoushan: 'File:20240225 Yushu Lou.jpg',
  lishui: 'File:龙泉青瓷博物馆 - panoramio.jpg',
  xuancheng: 'File:Jingxian Zhaji 2017.08.19 17-01-03.jpg',
  chizhou: 'File:Jiuhuashan Tiantai.jpg',
  fengyang: 'File:20240808 Wu Men, Fengyang.jpg',
  shangrao: 'File:Ehu shuyuan 0230.jpg',
  'jian-jx': "File:Ji'an Bailuzhou Shuyuan 2018.05.15 18-07-38.jpg",
  huanggang: 'File:东坡赤壁建筑群.JPG',
  ezhou: 'File:湖北鄂州市观音阁.jpg',
  chenzhou: 'File:苏仙岭 20240125.jpg',
  changde: 'File:常德将士墓省保 20240301.jpg',
  yaan: 'File:Shangli Ancient Town.jpg',
  luzhou: 'File:泸州大曲老窖池照片.JPG',
  mianyang: 'File:LiBaimemorialhall011.jpg',
  dazu: 'File:大足石刻.JPG',
  kaili: 'File:贵州-镇远-青龙洞 - panoramio.jpg',
  tengchong: 'File:和顺古镇 - 景区全景图 - 2023-08-02.jpg',
  nanning: 'File:Nanning Confucian Temple and Mount Qingxiu Shan, June 2023.jpg',
  wuzhou: 'File:Longmu Temple (1).jpg',
  longyan: 'File:古田会议会址 20210620 09.jpg',
  dongguan: 'File:20160210 Keyuan, Dongguan 01.jpg',
  taichung: "File:霧峰林家宮保第 Wufeng Lin's Gongbaodi - panoramio.jpg",
  shatin: 'File:HK Tsang Tai Uk.jpg',
  aberdeen: 'File:Aberdeen Harbour, Hong Kong (32595434325).jpg',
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
console.log(`Wrote ${Object.keys(visitable).length} records to scripts/wave6-visitable.json`);
