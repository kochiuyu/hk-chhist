#!/usr/bin/env node
/**
 * Download and optimize Wave 5 Wikimedia Commons photographs.
 * Usage: node scripts/download-wave5-photos.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public/images/places');
const META_OUT = join(ROOT, 'scripts/wave5-visitable.json');
const UA = 'hk-chhist-wave5/1.0 (educational atlas; https://github.com/kochiuyu/hk-chhist)';

const FILES = {
  dezhou: 'File:德州苏禄王墓.jpg',
  jining: 'File:济宁 太白楼.jpg',
  zoucheng: 'File:孟庙牌楼.JPG',
  weifang: 'File:20211114 青州古城景区 偶园街 06.jpg',
  puyang: 'File:戚城 石碑.jpg',
  xinzheng: 'File:Xinzheng Ancient City Wall of Rammed Earth, Eastern Zhou, c. 770-230 BC.jpg',
  sanmenxia: 'File:Guo State Museum.jpg',
  xibaipo: 'File:Xibaipo Memorial Hall (20240609100945).jpg',
  zhangjiakou: 'File:Dajingmen (20171008104017).jpg',
  wutai: 'File:佛光寺东大殿左侧面.jpg',
  yingxian: 'File:Yingxian Fogong Si Shijia Ta 2013.08.30 12-55-37.jpg',
  huangling: "File:Sacrificial hall of the Xuanyuan Temple in Huangling, Yan'an, Shaanxi.jpg",
  dandong: 'File:虎山长城入口 - Entrance of Hushan Great Wall - 2011.05 - panoramio.jpg',
  jinzhou: 'File:Liaoshen Campaign Memorial Hall.jpg',
  yulin: 'File:镇北台全貌.jpg',
  hancheng: 'File:Temple of Sima Qian, Hancheng (20250113111702).jpg',
  pingliang: 'File:崆峒山.jpg',
  xanadu: 'File:Yuan Shangdu.jpg',
  baotou: 'File:美岱召博物馆西侧图.jpg',
  chifeng: 'File:赤峰红山文化博物馆 2021-07-09.jpg',
  korla: 'File:Iron gate pass 2009 09 29.jpg',
  aksu: 'File:克孜尔尕哈烽燧 Kizilgaha beacon tower in October, 2026.jpg',
  shannan: 'File:Samye Monastery from above 2014-06-17.jpg',
  gyantse: 'File:Gyantse-Dzong-12-gje.jpg',
  kunshan: 'File:Zhouzhuang 周庄 (7440253794).jpg',
  'taizhou-js': 'File:Mei Lanfang Memorial Museum 20260610.jpg',
  lianyungang: 'File:連雲港海州區孔望山龍洞.jpg',
  quzhou: 'File:Kongshi nanzong jiamiao 9374.jpg',
  'taizhou-zj': 'File:Linhai Ancient City Wall 03.jpg',
  bozhou: 'File:20260210 Huaxilou 01.jpg',
  chuzhou: 'File:醉翁亭.jpg',
  ganzhou: 'File:Ganzhou Chengqiang 2016.06.17 14-09-41.jpg',
  ruijin: 'File:Ruijin Yeping 2018.10.06 11-24-21.jpg',
  suizhou: 'File:曾侯乙墓外棺，2014-04-06 02.jpg',
  shiyan: 'File:武当山金殿.JPG',
  hengyang: 'File:Shigu-Academy.jpg',
  shaoshan: 'File:The former residence of Mao Zedong 1.jpg',
  guangyuan: 'File:Jianmenguan.JPG',
  yibin: 'File:Lizhuang Cultural Anti-Japanese War Museum (20250117172456).jpg',
  luding: 'File:Luding Bridge over the Dadu River, in Luding County, Sichuan, China, 2018.jpg',
  xichang: 'File:Buddist Temple In Xichang Sichuan (20467551).jpeg',
  jianshui: 'File:Jianshui Confucian Temple - P1360934.JPG',
  beihai: 'File:北海市 百年老街 - panoramio.jpg',
  putian: 'File:天后宫 - panoramio (1).jpg',
  shaoguan: 'File:Nanhua Temple 1.jpg',
  zhanjiang: 'File:Zhanjiang Guangzhouwan Faguo Gongshishu Jiuzhi he Fajun Zhihuibu Jiuzhi 2014.02.27 09-05-29.jpg',
  kaohsiung: "File:Former British Consul's Residence at Takow, Former British Consulate at Takow - Kaohsiung (2026) - img 07.jpg",
  kinmen: 'File:Juguang Tower.jpg',
  cheungchau: 'File:Yuk Hui Temple, Cheung Chau (Hong Kong).jpg',
  fanling: 'File:Tang Chung Ling Ancestral Hall 01.JPG',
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
console.log(`Wrote ${Object.keys(visitable).length} records to scripts/wave5-visitable.json`);
