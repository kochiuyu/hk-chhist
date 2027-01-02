import { linkStudyGuide, linkTerms } from '../src/lib/term-links.mjs';
import { compareDates, datesAreDistinct } from '../src/lib/chronology.mjs';
import { hasHorizontalEllipsis, splitVerticalComicSpeech, verticalizeComicSpeech, VERTICAL_DASH } from '../src/lib/comic-speech.mjs';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const LOCALES = ['zh-HK', 'zh-CN', 'en'];
const errors = [];

function fail(message) {
  errors.push(message);
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function isLocalized(value) {
  return value && typeof value === 'object' && LOCALES.every((locale) => typeof value[locale] === 'string' && value[locale].trim() !== '');
}

function walkLocalized(value, path) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkLocalized(item, `${path}[${index}]`));
    return;
  }
  if (!value || typeof value !== 'object') return;
  const keys = Object.keys(value);
  if (keys.includes('zh-HK') || keys.includes('zh-CN') || keys.includes('en')) {
    if (!isLocalized(value)) fail(`Missing locale string at ${path}`);
    return;
  }
  for (const key of keys) walkLocalized(value[key], `${path}.${key}`);
}

function walkFiles(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walkFiles(path, acc);
    else acc.push(path);
  }
  return acc;
}

function loadGrade(grade) {
  return {
    periods: readJson(`src/data/${grade}/periods.json`),
    topics: readJson(`src/data/${grade}/topics.json`),
    readings: readJson(`src/data/${grade}/readings.json`),
    figures: readJson(`src/data/${grade}/figures.json`),
    glossary: readJson(`src/data/${grade}/glossary.json`),
    timeline: readJson(`src/data/${grade}/timeline.json`),
    visuals: readJson(`src/data/${grade}/visuals.json`),
    tables: readJson(`src/data/${grade}/tables.json`),
    maps: readJson(`src/data/${grade}/maps.json`),
    quizzes: readJson(`src/data/${grade}/quizzes.json`),
    comics: readJson(`src/data/${grade}/comics.json`),
  };
}

const curriculum = readJson('src/data/curriculum.json');
const ui = readJson('src/data/ui.json');
const grades = {
  s1: loadGrade('s1'),
  s2: loadGrade('s2'),
  s3: loadGrade('s3'),
};
const dseLessons = {
  s4: readJson('src/data/dse/s4.json'),
  s5: readJson('src/data/dse/s5.json'),
  s6: readJson('src/data/dse/s6.json'),
};
const allJuniorFigures = new Set(['s1', 's2', 's3'].flatMap((g) => grades[g].figures.map((f) => f.id)));
const allJuniorComics = new Set(['s1', 's2', 's3'].flatMap((g) => grades[g].comics.map((c) => c.id)));

walkLocalized(curriculum, 'curriculum');
walkLocalized(ui, 'ui');
for (const grade of ['s1', 's2', 's3']) {
  walkLocalized(grades[grade].periods, `${grade}.periods`);
  walkLocalized(grades[grade].topics, `${grade}.topics`);
  walkLocalized(grades[grade].figures, `${grade}.figures`);
  walkLocalized(grades[grade].glossary, `${grade}.glossary`);
  walkLocalized(grades[grade].timeline, `${grade}.timeline`);
  walkLocalized(grades[grade].visuals, `${grade}.visuals`);
  walkLocalized(grades[grade].tables, `${grade}.tables`);
  walkLocalized(grades[grade].maps, `${grade}.maps`);
  walkLocalized(grades[grade].quizzes, `${grade}.quizzes`);
  walkLocalized(grades[grade].comics, `${grade}.comics`);
}

const chinaBaseMap = readJson('src/data/simulations/china-base-map.json');
const eurasiaBaseMap = readJson('src/data/simulations/eurasia-silk-road-base-map.json');
const battlesBaseMap = readJson('src/data/battles-base-map.json');
const silkRoadBaseMap = readJson('src/data/simulations/silk-road-overland-base-map.json');
const yangtzeHuaiBaseMap = readJson('src/data/simulations/middle-yangtze-huai-base-map.json');
const pearlEstuaryBaseMap = readJson('src/data/simulations/pearl-river-estuary-base-map.json');
walkLocalized(chinaBaseMap, 'simulations.baseMap');
walkLocalized(eurasiaBaseMap, 'simulations.eurasiaBaseMap');
walkLocalized(battlesBaseMap, 'battlesBaseMap');
if (!battlesBaseMap.land?.coast) fail('battles base map missing true coastline paths');
if ((battlesBaseMap.projection?.frame?.lat1 ?? 0) < 54) fail('battles base map northern frame must extend past Yaksa');
if ((battlesBaseMap.yaksa?.y ?? 0) < 40) fail('Yaksa must sit inside the battles atlas, not on a clipped top edge');
if ((battlesBaseMap.rivers || []).length < 8) fail('battles base map missing full river network');
if ((battlesBaseMap.lakes || []).length < 5) fail('battles base map missing the five major lakes');
walkLocalized(silkRoadBaseMap, 'simulations.silkRoadBaseMap');
walkLocalized(yangtzeHuaiBaseMap, 'simulations.yangtzeHuaiBaseMap');
walkLocalized(pearlEstuaryBaseMap, 'simulations.pearlEstuaryBaseMap');
const simulationMaps = {
  'china-warring-states': chinaBaseMap,
  'eurasia-silk-road': eurasiaBaseMap,
  'silk-road-overland': silkRoadBaseMap,
  'middle-yangtze-huai': yangtzeHuaiBaseMap,
  'pearl-river-estuary': pearlEstuaryBaseMap,
};
if (eurasiaBaseMap.id !== 'eurasia-silk-road') fail('eurasia base map id mismatch');
if (silkRoadBaseMap.id !== 'silk-road-overland') fail('silk road overland base map id mismatch');
if (yangtzeHuaiBaseMap.id !== 'middle-yangtze-huai') fail('yangtze-huai base map id mismatch');
if (pearlEstuaryBaseMap.id !== 'pearl-river-estuary') fail('pearl-estuary base map id mismatch');
if (
  eurasiaBaseMap.viewBox !== '0 0 960 640'
  || silkRoadBaseMap.viewBox !== '0 0 960 640'
  || yangtzeHuaiBaseMap.viewBox !== '0 0 960 640'
  || pearlEstuaryBaseMap.viewBox !== '0 0 960 640'
) {
  fail('batch 3 base maps must use viewBox 0 0 960 640');
}
{
  const expected = [
    {
      file: 'neolithic-xia-shang-zhou.json',
      id: 'neolithic-xia-shang-zhou',
      topicId: 'origin-of-chinese-ethnicities',
      periodId: 'prehistoric-xia-shang-zhou',
      phases: 5,
      factions: 'yangshao,longshan,liangzhu,hongshan,xia,shang,zhou',
      places: {
        banpo: [109.05, 34.27],
        chengziya: [117.35, 36.73],
        liangzhu: [119.99, 30.39],
        hemudu: [121.35, 29.96],
        erlitou: [112.69, 34.69],
        zhengzhou: [113.68, 34.75],
        yinxu: [114.32, 36.12],
        haojing: [108.94, 34.26],
        muye: [113.90, 35.30],
        luoyi: [112.45, 34.62],
      },
    },
    {
      file: 'western-zhou-spring-autumn.json',
      id: 'western-zhou-spring-autumn',
      topicId: 'western-zhou-feudal',
      periodId: 'prehistoric-xia-shang-zhou',
      phases: 5,
      factions: 'zhou,shang,lords,wu,yue',
      places: {
        haojing: [108.94, 34.26],
        muye: [113.90, 35.30],
        zhaoge: [114.20, 35.61],
        luoyi: [112.45, 34.62],
        qufu: [116.99, 35.60],
        linzi: [118.31, 36.82],
        ji: [116.40, 39.90],
        ying: [112.19, 30.35],
        gusu: [120.62, 31.30],
        kuaiji: [120.58, 30.00],
      },
    },
    {
      file: 'warring-states-annexation-shift.json',
      id: 'warring-states-annexation-shift',
      topicId: 'spring-autumn-warring-states',
      periodId: 'prehistoric-xia-shang-zhou',
      phases: 5,
      factions: 'qin,jin,zhao,wei,han,qi,chu,yan',
      places: {
        xianyang: [108.71, 34.34],
        xintian: [111.35, 35.62],
        chengpu: [115.46, 35.72],
        handan: [114.49, 36.61],
        daliang: [114.31, 34.79],
        xinzheng: [113.74, 34.39],
        changping: [112.92, 35.80],
        linzi: [118.31, 36.82],
        ying: [112.19, 30.35],
        ji: [116.40, 39.90],
      },
    },
    {
      file: 'qin-unification-war.json',
      id: 'qin-unification-war',
      topicId: 'qin-unification',
      periodId: 'qin-han',
      phases: 7,
      factions: 'qin,han,zhao,wei,chu,yan,qi',
      territoriesMatchFactions: true,
    },
    {
      file: 'qin-expansion-collapse.json',
      id: 'qin-expansion-collapse',
      topicId: 'qin-unification',
      periodId: 'qin-han',
      phases: 5,
      factions: 'qin,xiongnu,rebels,chu,han',
      places: {
        xianyang: [108.71, 34.34],
        jiuyuan: [109.84, 40.66],
        yueyang: [113.13, 29.37],
        daze: [117.07, 33.54],
        julu: [115.03, 37.22],
        wuguan: [110.62, 33.28],
      },
    },
    {
      file: 'chu-han-contention.json',
      id: 'chu-han-contention',
      topicId: 'han-politics-exchange',
      periodId: 'qin-han',
      phases: 5,
      factions: 'han,chu,lords',
      places: {
        xianyang: [108.71, 34.34],
        hanzhong: [107.02, 33.07],
        pengcheng: [117.18, 34.26],
        xingyang: [113.38, 34.79],
        jingxing: [114.14, 38.03],
        gaixia: [117.56, 33.32],
      },
    },
    {
      file: 'han-xiongnu-silk-road.json',
      id: 'han-xiongnu-silk-road',
      topicId: 'han-politics-exchange',
      periodId: 'qin-han',
      baseMapId: 'silk-road-overland',
      phases: 5,
      factions: 'han,xiongnu,western,central-asia',
      places: {
        changan: [108.94, 34.26],
        dunhuang: [94.66, 40.14],
        loulan: [89.91, 40.52],
        qiuci: [82.96, 41.72],
        shule: [75.99, 39.47],
        dayuan: [71.78, 40.38],
        yuezhi: [66.90, 36.76],
        parthia: [51.39, 35.69],
      },
    },
    {
      file: 'zhangqian-banchao-missions.json',
      id: 'zhangqian-banchao-missions',
      topicId: 'han-politics-exchange',
      periodId: 'qin-han',
      baseMapId: 'silk-road-overland',
      phases: 5,
      factions: 'han,xiongnu,western,central-asia,west-asia',
      places: {
        changan: [108.94, 34.26],
        luoyang: [112.45, 34.62],
        dunhuang: [94.66, 40.14],
        wusun: [81.33, 43.92],
        shanshan: [88.17, 39.03],
        yutian: [79.93, 37.11],
        wulei: [84.25, 41.76],
        qiuci: [82.96, 41.72],
        shule: [75.99, 39.47],
        dayuan: [71.78, 40.38],
        kangju: [69.59, 42.32],
        daxia: [66.90, 36.76],
        shendu: [72.83, 33.75],
        parthia: [51.39, 35.69],
        tiaozhi: [47.80, 30.50],
      },
    },
    {
      file: 'three-kingdoms-jin.json',
      id: 'three-kingdoms-jin',
      topicId: 'wei-jin-division',
      periodId: 'three-kingdoms-jin-nb',
      phases: 5,
      factions: 'cao,yuan,liu-biao,sun,yi,liu-bei,jin',
      places: {
        luoyang: [112.45, 34.62],
        xuchang: [113.85, 34.04],
        guandu: [114.01, 34.72],
        yecheng: [114.51, 36.26],
        chibi: [113.62, 29.87],
        chengdu: [104.07, 30.67],
        jianye: [118.79, 32.06],
      },
    },
    {
      file: 'chibi-feishui-tactical.json',
      id: 'chibi-feishui-tactical',
      topicId: 'wei-jin-division',
      periodId: 'three-kingdoms-jin-nb',
      baseMapId: 'middle-yangtze-huai',
      phases: 5,
      factions: 'cao,sun-liu,qin,jin',
      places: {
        jiangling: [112.19, 30.35],
        wulin: [113.57, 29.88],
        chibi: [113.62, 29.87],
        xiakou: [114.30, 30.59],
        jianye: [118.79, 32.06],
        shouyang: [116.79, 32.57],
        luojian: [117.13, 32.65],
        bagong: [116.99, 32.63],
      },
    },
    {
      file: 'yongjia-feishui-southern-northern.json',
      id: 'yongjia-feishui-southern-northern',
      topicId: 'north-politics-jiangnan',
      periodId: 'three-kingdoms-jin-nb',
      phases: 5,
      factions: 'jin,north,south,sui',
      places: {
        luoyang: [112.45, 34.62],
        changan: [108.94, 34.26],
        jiankang: [118.79, 32.06],
        shouyang: [116.79, 32.57],
        pingcheng: [113.30, 40.08],
        yecheng: [114.51, 36.26],
      },
    },
    {
      file: 'north-south-migration-jiangnan.json',
      id: 'north-south-migration-jiangnan',
      topicId: 'north-politics-jiangnan',
      periodId: 'three-kingdoms-jin-nb',
      phases: 5,
      factions: 'han,hu,south,wei',
      places: {
        pingcheng: [113.30, 40.08],
        luoyang: [112.45, 34.62],
        changan: [108.94, 34.26],
        jiankang: [118.79, 32.06],
        jingkou: [119.45, 32.20],
        gusu: [120.62, 31.30],
        kuaiji: [120.58, 30.00],
      },
    },
    {
      file: 'wei-jin-grotto-transmission.json',
      id: 'wei-jin-grotto-transmission',
      topicId: 'wei-jin-culture',
      periodId: 'three-kingdoms-jin-nb',
      baseMapId: 'silk-road-overland',
      phases: 5,
      factions: 'gandhara,hexi,guanzhong,pingcheng,luoyang',
      places: {
        gandhara: [72.83, 33.75],
        kucha: [82.96, 41.72],
        dunhuang: [94.80, 40.04],
        binglingsi: [103.05, 35.81],
        maijishan: [106.00, 34.35],
        changan: [108.94, 34.26],
        yungang: [113.13, 40.11],
        longmen: [112.47, 34.55],
      },
    },
    {
      file: 'sui-founding-conquest-chen.json',
      id: 'sui-founding-conquest-chen',
      topicId: 'sui-kaihuang',
      periodId: 'sui-tang',
      phases: 5,
      factions: 'zhou,sui,chen',
      places: {
        daxing: [108.94, 34.26],
        jiankang: [118.79, 32.06],
      },
    },
    {
      file: 'sui-grand-canal.json',
      id: 'sui-grand-canal',
      topicId: 'sui-grand-canal',
      periodId: 'sui-tang',
      phases: 5,
      factions: 'sui,unlinked',
      places: {
        luoyang: [112.45, 34.62],
        changan: [108.94, 34.26],
        banzhu: [113.38, 34.86],
        chuzhou: [119.14, 33.50],
        jiangdu: [119.41, 32.39],
        jingkou: [119.45, 32.20],
        yuhang: [120.15, 30.27],
        zhuojun: [116.40, 39.90],
      },
    },
    {
      file: 'tang-founding-unification-frontier.json',
      id: 'tang-founding-unification-frontier',
      topicId: 'tang-founding-prosperity',
      periodId: 'sui-tang',
      phases: 5,
      factions: 'tang,central,south,turks',
      places: {
        taiyuan: [112.55, 37.87],
        changan: [108.94, 34.26],
        luoyang: [112.45, 34.62],
        hulao: [113.21, 34.84],
        jiangdu: [119.41, 32.39],
        jiangling: [112.19, 30.35],
        danyang: [119.57, 32.00],
        mayi: [112.43, 39.33],
      },
    },
    {
      file: 'tang-empire-maritime-routes.json',
      id: 'tang-empire-maritime-routes',
      topicId: 'tang-open-society',
      periodId: 'sui-tang',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'tang,turk,tibet,overseas',
      places: {
        changan: [108.94, 34.26],
        dunhuang: [94.66, 40.14],
        lhasa: [91.17, 29.65],
        nalanda: [85.44, 25.14],
        yangzhou: [119.41, 32.39],
        nara: [135.80, 34.69],
        guangzhou: [113.26, 23.13],
        tuenmun: [113.97, 22.39],
        kedah: [100.49, 5.65],
      },
    },
    {
      file: 'tang-cultural-diplomacy-map.json',
      id: 'tang-cultural-diplomacy-map',
      topicId: 'tang-open-society',
      periodId: 'sui-tang',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'tang,tibet,india,japan',
      places: {
        changan: [108.94, 34.26],
        dunhuang: [94.66, 40.14],
        gaochang: [89.53, 42.85],
        nalanda: [85.44, 25.14],
        lhasa: [91.17, 29.65],
        yangzhou: [119.41, 32.39],
        nara: [135.80, 34.69],
      },
    },
    {
      file: 'tang-guangzhou-tuen-mun.json',
      id: 'tang-guangzhou-tuen-mun',
      topicId: 'tang-open-society',
      periodId: 'sui-tang',
      baseMapId: 'pearl-river-estuary',
      phases: 5,
      factions: 'tang,overseas',
      places: {
        guangzhou: [113.26, 23.13],
        tuenmun: [113.97, 22.39],
        hongkong: [114.17, 22.28],
      },
    },
    {
      file: 'an-lushan-rebellion.json',
      id: 'an-lushan-rebellion',
      topicId: 'an-lushan-tang-decline',
      periodId: 'sui-tang',
      phases: 5,
      factions: 'tang,yan,fanzhen,huang',
      places: {
        fanyang: [116.40, 39.90],
        luoyang: [112.45, 34.62],
        tongguan: [110.24, 34.55],
        changan: [108.94, 34.26],
        chengdu: [104.07, 30.67],
        suiyang: [115.65, 34.39],
        lingwu: [106.33, 38.10],
        caizhou: [114.36, 33.00],
      },
    },
    {
      grade: 's2',
      file: 'five-dynasties-song-unification.json',
      id: 'five-dynasties-song-unification',
      topicId: 'five-dynasties-song-unification',
      periodId: 'song-yuan',
      phases: 5,
      factions: 'song,five,shu,south,nantang,beihan,liao',
      places: {
        bianjing: [114.31, 34.79],
        luoyang: [112.45, 34.62],
        taiyuan: [112.55, 37.87],
        youzhou: [116.40, 39.90],
        chengdu: [104.07, 30.67],
        jiangling: [112.19, 30.35],
        jinling: [118.79, 32.06],
        hangzhou: [120.15, 30.27],
      },
    },
    {
      grade: 's2',
      file: 'song-liao-jin-mongol.json',
      id: 'song-liao-jin-mongol',
      topicId: 'song-politics-economy',
      periodId: 'song-yuan',
      phases: 5,
      factions: 'song,liao,xixia,jin,mongol',
      places: {
        youzhou: [116.40, 39.90],
        xingqing: [106.27, 38.47],
        chanyuan: [115.03, 35.76],
        bianjing: [114.31, 34.79],
        xiangyang: [112.14, 32.01],
        linan: [120.15, 30.27],
      },
    },
    {
      grade: 's2',
      file: 'mongol-yuan-eurasia.json',
      id: 'mongol-yuan-eurasia',
      topicId: 'yuan-governance',
      periodId: 'song-yuan',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'yuan,xiajin,west,tibet,song',
      places: {
        karakoram: [102.85, 47.21],
        samarkand: [66.96, 39.65],
        xingqing: [106.27, 38.47],
        dadu: [116.40, 39.90],
        lhasa: [91.17, 29.65],
        linan: [120.15, 30.27],
        quanzhou: [118.67, 24.87],
        yamen: [113.07, 22.18],
      },
    },
    {
      grade: 's2',
      file: 'ming-founding-beijing.json',
      id: 'ming-founding-beijing',
      topicId: 'ming-autocracy',
      periodId: 'ming',
      baseMapId: 'china-warring-states',
      phases: 5,
      factions: 'yuan,ming,chen,zhang,rebels',
      places: {
        dadu: [116.40, 39.90],
        shanhaiguan: [119.75, 40.01],
        bianjing: [114.31, 34.79],
        wuchang: [114.30, 30.59],
        yingtian: [118.79, 32.06],
        pingjiang: [120.62, 31.30],
      },
    },
    {
      grade: 's2',
      file: 'zheng-he-ming-frontiers.json',
      id: 'zheng-he-ming-frontiers',
      topicId: 'ming-rise-fall',
      periodId: 'ming',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'ming,tributary,rebels,qing',
      places: {
        nanjing: [118.79, 32.06],
        beijing: [116.40, 39.90],
        jiayuguan: [98.22, 39.80],
        champa: [108.33, 15.88],
        malacca: [100.49, 5.65],
        calicut: [75.78, 11.26],
        arabia: [58.54, 23.61],
        yanan: [109.49, 36.60],
        shenyang: [123.43, 41.80],
      },
    },
    {
      grade: 's2',
      file: 'qing-multiethnic-consolidation.json',
      id: 'qing-multiethnic-consolidation',
      topicId: 'qing-multiethnic',
      periodId: 'qing',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'qing,mingzheng,feudatories,frontier',
      places: {
        shenyang: [123.43, 41.80],
        beijing: [116.40, 39.90],
        heilongjiang: [125.00, 47.00],
        xinan: [114.17, 22.30],
        taiwan: [120.20, 23.00],
        kunming: [102.71, 25.04],
        lhasa: [91.17, 29.65],
        ili: [81.33, 43.92],
      },
    },
    {
      grade: 's2',
      file: 'opium-wars-hong-kong-treaties.json',
      id: 'opium-wars-hong-kong-treaties',
      topicId: 'qing-external-internal',
      periodId: 'qing',
      baseMapId: 'pearl-river-estuary',
      phases: 5,
      factions: 'qing,britain-ceded,britain-leased',
      places: {
        guangzhou: [113.26, 23.13],
        humen: [113.66, 22.74],
        shenzhen: [114.12, 22.52],
        kowloon: [114.17, 22.33],
        hkIsland: [114.17, 22.28],
      },
    },
    {
      grade: 's2',
      file: 'late-qing-reforms-network.json',
      id: 'late-qing-reforms-network',
      topicId: 'late-qing-reforms',
      periodId: 'qing',
      baseMapId: 'china-warring-states',
      phases: 5,
      factions: 'qing-court,yangwu-hub,reform-base,uprising',
      places: {
        beijing: [116.40, 39.90],
        tianjin: [117.71, 38.98],
        weihaiwei: [122.12, 37.51],
        nanjing: [118.79, 32.06],
        shanghai: [121.47, 31.23],
        wuchang: [114.30, 30.59],
      },
    },
    {
      grade: 's3',
      file: 'xinhai-may-fourth.json',
      id: 'xinhai-may-fourth',
      topicId: 'xinhai-early-republic',
      periodId: 'republic-of-china',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'qing,republic,warlords,civic',
      places: {
        hongkong: [114.17, 22.28],
        tokyo: [139.69, 35.68],
        wuchang: [114.30, 30.59],
        nanjing: [118.79, 32.06],
        beijing: [116.40, 39.90],
        qingdao: [120.38, 36.07],
        shanghai: [121.47, 31.23],
      },
    },
    {
      grade: 's3',
      file: 'kmt-cpc-long-march.json',
      id: 'kmt-cpc-long-march',
      topicId: 'kmt-cpc-relations',
      periodId: 'republic-of-china',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'kmt,cpc,warlords,japan',
      places: {
        guangzhou: [113.26, 23.13],
        hongkong: [114.17, 22.28],
        shanghai: [121.47, 31.23],
        ruijin: [116.03, 25.89],
        yanan: [109.49, 36.60],
        xian: [108.94, 34.26],
        beijing: [116.40, 39.90],
      },
    },
    {
      grade: 's3',
      file: 'anti-japanese-war-front.json',
      id: 'anti-japanese-war-front',
      topicId: 'anti-japanese-war',
      periodId: 'republic-of-china',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'china-rear,guerrilla,japan,hk-front',
      places: {
        shenyang: [123.43, 41.80],
        beijing: [116.40, 39.90],
        nanjing: [118.79, 32.06],
        chongqing: [106.55, 29.56],
        yanan: [109.49, 36.60],
        hongkong: [114.17, 22.28],
        taipei: [121.56, 25.03],
        tokyo: [139.69, 35.68],
      },
    },
    {
      grade: 's3',
      file: 'civil-war-cross-strait.json',
      id: 'civil-war-cross-strait',
      topicId: 'civil-war',
      periodId: 'republic-of-china',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'kmt,cpc,hk-refuge',
      places: {
        chongqing: [106.55, 29.56],
        shenyang: [123.43, 41.80],
        beijing: [116.40, 39.90],
        xuzhou: [117.80, 34.70],
        nanjing: [118.79, 32.06],
        hongkong: [114.17, 22.28],
        taipei: [121.56, 25.03],
      },
    },
    {
      grade: 's3',
      file: 'prc-founding-diplomacy-hk.json',
      id: 'prc-founding-diplomacy-hk',
      topicId: 'prc-to-1978',
      periodId: 'prc',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'prc,soviet,asia-pacific,hongkong',
      places: {
        beijing: [116.40, 39.90],
        daqing: [125.10, 46.59],
        pyongyang: [125.76, 39.04],
        ussuri: [133.85, 46.49],
        tokyo: [139.69, 35.68],
        hongkong: [114.17, 22.28],
        newDelhi: [77.21, 28.61],
      },
    },
    {
      grade: 's3',
      file: 'reform-opening-prd-hk.json',
      id: 'reform-opening-prd-hk',
      topicId: 'reform-opening',
      periodId: 'prc',
      baseMapId: 'pearl-river-estuary',
      phases: 5,
      factions: 'prd-inland,sez,hongkong,gba-link',
      places: {
        guangzhou: [113.26, 23.13],
        dongguan: [113.75, 23.02],
        shenzhen: [114.06, 22.54],
        zhuhai: [113.57, 22.27],
        hongkong: [114.17, 22.28],
      },
    },
    {
      grade: 's4',
      file: 's4-enfeoffment-to-commanderies.json',
      id: 's4-enfeoffment-to-commanderies',
      topicId: 'a1',
      alsoTopicIds: ['a2', 'a3'],
      periodId: 's4-1',
      baseMapId: 'china-warring-states',
      phases: 5,
      factions: 'zhou,hegemon,qin-han,frontier',
      places: {
        hao: [108.94, 34.26],
        xianyang: [108.71, 34.33],
        luoyang: [112.45, 34.62],
        qufu: [116.99, 35.60],
        linzi: [118.30, 36.82],
        ji: [116.40, 39.90],
        handan: [114.49, 36.61],
        hexi: [103.83, 36.06],
      },
    },
    {
      grade: 's4',
      file: 's4-wei-jin-north-south-shift.json',
      id: 's4-wei-jin-north-south-shift',
      topicId: 'a5',
      alsoTopicIds: ['a4', 'a6'],
      periodId: 's4-2',
      baseMapId: 'china-warring-states',
      phases: 5,
      factions: 'han-court,northern-wei,eastern-jin,garrison',
      places: {
        changan: [108.94, 34.26],
        luoyang: [112.45, 34.62],
        pingcheng: [113.30, 40.08],
        taiyuan: [112.55, 37.87],
        jiankang: [118.79, 32.06],
        jingzhou: [112.24, 30.33],
        chengdu: [104.07, 30.67],
      },
    },
    {
      grade: 's4',
      file: 's4-sui-tang-prosperity-rebellion.json',
      id: 's4-sui-tang-prosperity-rebellion',
      topicId: 'a7',
      alsoTopicIds: ['a8'],
      periodId: 's4-3',
      baseMapId: 'china-warring-states',
      phases: 5,
      factions: 'sui,tang-court,rebels,jianghuai',
      places: {
        changan: [108.94, 34.26],
        luoyang: [112.45, 34.62],
        fanyang: [116.40, 39.90],
        taiyuan: [112.55, 37.87],
        suiyang: [115.65, 34.41],
        yangzhou: [119.41, 32.39],
        chengdu: [104.07, 30.67],
      },
    },
    {
      grade: 's4',
      file: 's4-song-yuan-ming-qing-centralization.json',
      id: 's4-song-yuan-ming-qing-centralization',
      topicId: 'a9',
      alsoTopicIds: ['a10', 'a11'],
      periodId: 's4-4',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'central,province,frontier,rival',
      places: {
        beijing: [116.40, 39.90],
        shenyang: [123.43, 41.80],
        nanjing: [118.79, 32.06],
        hangzhou: [120.15, 30.27],
        kunming: [102.71, 25.04],
        lhasa: [91.17, 29.65],
        ili: [81.33, 43.92],
        taiwan: [120.20, 23.00],
      },
    },
    {
      grade: 's5',
      file: 's5-treaty-ports-reforms-1911.json',
      id: 's5-treaty-ports-reforms-1911',
      topicId: 'b1',
      alsoTopicIds: ['b2', 'b3'],
      periodId: 's5-1',
      baseMapId: 'china-warring-states',
      phases: 5,
      factions: 'qing-court,reform,pressure,republic',
      places: {
        beijing: [116.40, 39.90],
        tianjin: [117.20, 39.13],
        weihai: [122.12, 37.51],
        shanghai: [121.47, 31.23],
        ningbo: [121.55, 29.87],
        nanjing: [118.79, 32.06],
        wuchang: [114.30, 30.55],
        chengdu: [104.07, 30.67],
      },
    },
    {
      grade: 's5',
      file: 's5-republic-frontiers-war-transition.json',
      id: 's5-republic-frontiers-war-transition',
      topicId: 'b5',
      alsoTopicIds: ['b4', 'b6', 'b7', 'b8'],
      periodId: 's5-2',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'republic,cpc,frontier,japan',
      places: {
        beijing: [116.40, 39.90],
        guangzhou: [113.26, 23.13],
        urga: [106.91, 47.92],
        kyakhta: [106.45, 50.35],
        lhasa: [91.17, 29.65],
        simla: [77.17, 31.10],
        yanan: [109.49, 36.59],
        nanjing: [118.79, 32.06],
        shenyang: [123.43, 41.80],
        chongqing: [106.55, 29.56],
        kunming: [102.71, 25.04],
      },
    },
    {
      grade: 's5',
      file: 's5-prc-economy-hk-diplomacy.json',
      id: 's5-prc-economy-hk-diplomacy',
      topicId: 'b11',
      alsoTopicIds: ['b9', 'b10', 'b12', 'b13'],
      periodId: 's5-3',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'prc-state,reform-zone,hk-taiwan,diplomacy',
      places: {
        beijing: [116.40, 39.90],
        shenyang: [123.43, 41.80],
        daqing: [125.10, 46.59],
        shanghai: [121.47, 31.23],
        hefei: [117.28, 31.86],
        hk: [114.17, 22.32],
        taipei: [121.56, 25.03],
        almaty: [76.89, 43.24],
      },
    },
    {
      grade: 's6',
      file: 's6-20c-traditional-culture.json',
      id: 's6-20c-traditional-culture',
      topicId: 'c1',
      alsoTopicIds: ['c2', 'c3'],
      periodId: 's6-1',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'new-culture,guocui,revolution,overseas',
      places: {
        beijing: [116.40, 39.90],
        shanghai: [121.47, 31.23],
        hk: [114.17, 22.32],
        taipei: [121.56, 25.03],
        tokyo: [139.69, 35.69],
      },
    },
    {
      grade: 's6',
      file: 's6-three-river-basins-capitals.json',
      id: 's6-three-river-basins-capitals',
      topicId: 'c4',
      alsoTopicIds: ['c5', 'c6'],
      periodId: 's6-2',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'yellow,yangzi,pearl,industry',
      places: {
        changan: [108.94, 34.26],
        luoyang: [112.45, 34.62],
        yangzhou: [119.41, 32.39],
        hangzhou: [120.15, 30.27],
        hanyang: [114.30, 30.55],
        guangzhou: [113.26, 23.13],
      },
    },
    {
      grade: 's6',
      file: 's6-intellectuals-and-times.json',
      id: 's6-intellectuals-and-times',
      topicId: 'c7',
      alsoTopicIds: ['c8', 'c9', 'c10', 'c11'],
      periodId: 's6-3',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'court,hk-civic,press,exile',
      places: {
        qufu: [116.99, 35.60],
        changan: [108.94, 34.26],
        kaifeng: [114.35, 34.80],
        hk: [114.17, 22.32],
        shanghai: [121.47, 31.23],
        yokohama: [139.64, 35.44],
      },
    },
    {
      grade: 's6',
      file: 's6-land-military-exam-systems.json',
      id: 's6-land-military-exam-systems',
      topicId: 'c12',
      alsoTopicIds: ['c13', 'c14'],
      periodId: 's6-4',
      baseMapId: 'china-warring-states',
      phases: 5,
      factions: 'land,army,exam,coastal',
      places: {
        pingcheng: [113.30, 40.08],
        changan: [108.94, 34.26],
        fanyang: [116.40, 39.90],
        kaifeng: [114.35, 34.80],
        nanjing: [118.79, 32.06],
        ningbo: [121.55, 29.87],
      },
    },
    {
      grade: 's6',
      file: 's6-religions-cultural-exchange.json',
      id: 's6-religions-cultural-exchange',
      topicId: 'c16',
      alsoTopicIds: ['c15', 'c17', 'c18'],
      periodId: 's6-5',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'daoism,buddhism,islam,christian',
      places: {
        changan: [108.94, 34.26],
        luoyang: [112.45, 34.62],
        nalanda: [85.44, 25.13],
        kunming: [102.71, 25.04],
        quanzhou: [118.68, 24.87],
        macao: [113.54, 22.19],
        beijing: [116.40, 39.90],
      },
    },
    {
      grade: 's6',
      file: 's6-womens-status-change.json',
      id: 's6-womens-status-change',
      topicId: 'c19',
      alsoTopicIds: ['c20', 'c21'],
      periodId: 's6-6',
      baseMapId: 'eurasia-silk-road',
      phases: 5,
      factions: 'tradition,modern-ed,law-work,market',
      places: {
        changan: [108.94, 34.26],
        beijing: [116.40, 39.90],
        nanjing: [118.79, 32.06],
        shanghai: [121.47, 31.23],
        tokyo: [139.69, 35.69],
        shenzhen: [114.06, 22.54],
      },
    },
  ];

  function rad(deg) { return (deg * Math.PI) / 180; }
  function round1(n) { return Math.round(n * 10) / 10; }
  function project(map, lon, lat) {
    const { lon0, lat0, standardParallels, fit } = map.projection;
    const [lat1, lat2] = standardParallels;
    const phi = rad(lat);
    const phi0 = rad(lat0);
    const phi1 = rad(lat1);
    const phi2 = rad(lat2);
    const n = (Math.sin(phi1) + Math.sin(phi2)) / 2;
    const c = Math.cos(phi1) ** 2 + 2 * n * Math.sin(phi1);
    const rho0 = Math.sqrt(c - 2 * n * Math.sin(phi0)) / n;
    const rho = Math.sqrt(Math.max(0, c - 2 * n * Math.sin(phi))) / n;
    const theta = n * rad(lon - lon0);
    const x = rho * Math.sin(theta);
    const y = rho0 - rho * Math.cos(theta);
    return [round1(fit.ox + (x - fit.minX) * fit.scale), round1(fit.oy + (fit.maxY - y) * fit.scale)];
  }

  const challenges = new Map();
  const questionsByLocale = new Map(LOCALES.map(locale => [locale, new Map()]));
  for (const grade of [...Object.keys(grades), ...Object.keys(dseLessons)]) {
    const entries = readJson(`src/data/${grade}/simulation-challenges.json`);
    for (const [id, challenge] of Object.entries(entries)) {
      challenges.set(`${grade}/${id}`, challenge);
    }
  }

  for (const spec of expected) {
    const grade = spec.grade ?? 's1';
    const isSenior = grade === 's4' || grade === 's5' || grade === 's6';
    const gTopics = new Set(isSenior ? dseLessons[grade].map((l) => l.code) : grades[grade].topics.map((topic) => topic.id));
    const gFigures = isSenior ? allJuniorFigures : new Set(grades[grade].figures.map((figure) => figure.id));
    const gComics = isSenior ? allJuniorComics : new Set(grades[grade].comics.map((comic) => comic.id));
    const sim = readJson(`src/data/${grade}/simulations/${spec.file}`);
    walkLocalized(sim, `${grade}.simulations.${spec.id}`);
    const key = `${grade}/${sim.id}`;
    const challenge = challenges.get(key);
    challenges.delete(key);
    if (!challenge) {
      fail(`${key} missing simulation challenge`);
    } else {
      const { from, to, question, evidence, explanation } = challenge;
      if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || from >= to || to >= sim.phases.length) {
        fail(`${key} invalid simulation challenge phases ${from} to ${to}`);
      }
      if (![question, evidence, explanation].every(isLocalized)) {
        fail(`${key} incomplete simulation challenge translation`);
      } else {
        for (const [locale, seen] of questionsByLocale) {
          const prompt = question[locale].trim();
          if (seen.has(prompt)) fail(`${key} repeats ${locale} simulation question from ${seen.get(prompt)}`);
          seen.set(prompt, key);
        }
      }
    }
    const factionIds = sim.factions.map((faction) => faction.id);
    const territoryIds = sim.territories.map((territory) => territory.id);
    if (sim.id !== spec.id) fail(`${spec.id} id mismatch`);
    if (sim.grade !== grade) fail(`${spec.id} grade mismatch`);
    if (sim.topicId !== spec.topicId) fail(`${spec.id} topic mismatch`);
    if (sim.periodId !== spec.periodId) fail(`${spec.id} period mismatch`);
    if (!gTopics.has(sim.topicId)) fail(`${spec.id} unknown topic ${sim.topicId}`);
    if (isSenior) {
      const lesson = dseLessons[grade].find((l) => l.code === sim.topicId);
      if (lesson && lesson.unit !== sim.periodId) fail(`${spec.id} senior unit mismatch ${lesson.unit} != ${sim.periodId}`);
    }
    for (const topicId of sim.alsoTopicIds ?? []) {
      if (!gTopics.has(topicId)) fail(`${spec.id} unknown alsoTopicId ${topicId}`);
    }
    if ((sim.alsoTopicIds ?? []).join() !== (spec.alsoTopicIds ?? []).join()) {
      fail(`${spec.id} alsoTopicIds mismatch`);
    }
    const expectedMapId = spec.baseMapId ?? 'china-warring-states';
    if ((sim.baseMapId ?? 'china-warring-states') !== expectedMapId) fail(`${spec.id} base map mismatch`);
    const baseMap = simulationMaps[expectedMapId];
    if (!baseMap) fail(`${spec.id} unknown base map ${expectedMapId}`);
    if (sim.phases.length !== spec.phases) fail(`${spec.id} must have ${spec.phases} phases`);
    if (factionIds.join() !== spec.factions) fail(`${spec.id} faction order mismatch`);
    if (spec.territoriesMatchFactions && territoryIds.join() !== factionIds.join()) {
      fail(`${spec.id} territories must match factions`);
    }
    for (const territory of sim.territories) {
      if (!factionIds.includes(territory.faction)) fail(`${spec.id} territory ${territory.id} has unknown faction`);
      if (!territory.d?.startsWith('M')) fail(`${spec.id} territory ${territory.id} missing path`);
    }
    for (const capital of sim.capitals) {
      if (!factionIds.includes(capital.faction)) fail(`${spec.id} capital ${capital.id} has unknown faction`);
      if (capital.x < 16 || capital.x > 944 || capital.y < 16 || capital.y > 624) {
        fail(`${spec.id} ${capital.id} projects outside the atlas crop`);
      }
      if (spec.places?.[capital.id]) {
        const [lon, lat] = spec.places[capital.id];
        if (capital.lon !== lon || capital.lat !== lat) fail(`${spec.id} ${capital.id} lat/lon mismatch`);
        const [x, y] = project(baseMap, lon, lat);
        if (capital.x !== x || capital.y !== y) fail(`${spec.id} ${capital.id} projection mismatch`);
      }
    }
    if (spec.places) {
      for (const id of Object.keys(spec.places)) {
        if (!sim.capitals.some((capital) => capital.id === id)) fail(`${spec.id} missing place ${id}`);
      }
    }
    for (const phase of sim.phases) {
      for (const id of territoryIds) {
        if (!factionIds.includes(phase.ownership[id])) fail(`${spec.id} ${phase.id} ownership missing ${id}`);
      }
      if (phase.fallen && !factionIds.includes(phase.fallen)) fail(`${spec.id} ${phase.id} unknown fallen faction`);
      for (const id of phase.highlightCapitals) {
        if (!sim.capitals.some((capital) => capital.id === id)) fail(`${spec.id} ${phase.id} unknown capital ${id}`);
      }
      for (const id of phase.relatedFigures) {
        if (!gFigures.has(id)) fail(`${spec.id} unknown figure ${id}`);
      }
      for (const id of phase.relatedComics) {
        if (!gComics.has(id)) fail(`${spec.id} unknown comic ${id}`);
      }
    }
  }
  for (const key of challenges.keys()) fail(`orphan simulation challenge ${key}`);
}

{
  const expected = [
    {
      file: 'western-zhou-feudalism.json',
      id: 'western-zhou-feudalism',
      topicId: 'western-zhou-feudal',
      periodId: 'prehistoric-xia-shang-zhou',
      modes: ['hierarchy', 'lineage', 'duties', 'decline'],
      requiredNodes: ['king', 'qi', 'lu', 'yan', 'jin', 'wey', 'song', 'ministers', 'shi', 'commons', 'heir', 'cadets'],
      phrases: {
        'zh-HK': ['授土', '朝覲', '大宗', '小宗', '平王東遷'],
        'zh-CN': ['授土', '朝觐', '大宗', '小宗', '平王东迁'],
        en: ['Zhou king', 'audience', 'senior line', 'King Ping'],
      },
    },
    {
      file: 'qin-central-commandery.json',
      id: 'qin-central-commandery',
      topicId: 'qin-unification',
      periodId: 'qin-han',
      modes: ['court', 'local', 'compare'],
      requiredNodes: ['emperor', 'chancellor', 'commandant', 'counsellor', 'nine', 'governor', 'junwei', 'jian', 'county'],
      phrases: {
        'zh-HK': ['丞相', '太尉', '御史大夫', '郡守', '不得世襲'],
        'zh-CN': ['丞相', '太尉', '御史大夫', '郡守', '不得世袭'],
        en: ['Chancellor', 'Grand commandant', 'Imperial counsellor', 'Governor'],
      },
    },
    {
      file: 'nine-rank-vs-imperial-exam.json',
      id: 'nine-rank-vs-imperial-exam',
      topicId: 'sui-kaihuang',
      periodId: 'sui-tang',
      alsoTopicIds: ['wei-jin-culture'],
      modes: ['nine-rank', 'exam', 'compare'],
      requiredNodes: ['assessor', 'saying', 'sui-wen', 'sui-yang', 'tang-exams', 'personnel-exam'],
      phrases: {
        'zh-HK': ['上品無寒門', '隋文帝', '進士科', '吏部選試'],
        'zh-CN': ['上品无寒门', '隋文帝', '进士科', '吏部选试'],
        en: ['Emperor Wen of Sui', 'jinshi', 'Personnel selection'],
      },
    },
    {
      file: 'tang-three-departments.json',
      id: 'tang-three-departments',
      topicId: 'tang-founding-prosperity',
      periodId: 'sui-tang',
      modes: ['edict'],
      requiredNodes: ['emperor', 'hall', 'zhongshu', 'menxia', 'shangshu', 'personnel', 'revenue', 'rites', 'war', 'justice', 'works'],
      phrases: {
        'zh-HK': ['中書省', '門下省', '尚書省', '封駁退回', '政事堂'],
        'zh-CN': ['中书省', '门下省', '尚书省', '封驳退回', '政事堂'],
        en: ['Secretariat', 'Chancellery', 'returned for revision'],
      },
    },
    {
      file: 'qin-unification-standards.json',
      id: 'qin-unification-standards',
      topicId: 'qin-unification',
      periodId: 'qin-han',
      modes: ['chaos', 'script-roads', 'money-measures'],
      requiredNodes: ['chaos-script', 'chaos-coins', 'chaos-carts', 'chaos-measures', 'small-seal', 'cart-gauge', 'banliang', 'du', 'liang', 'heng'],
      phrases: {
        'zh-HK': ['書同文', '車同軌', '半兩錢', '小篆', '度量衡'],
        'zh-CN': ['书同文', '车同轨', '半两钱', '小篆', '度量衡'],
        en: ['small seal', 'banliang', 'cart gauge'],
      },
    },
    {
      file: 'cailun-papermaking.json',
      id: 'cailun-papermaking',
      topicId: 'han-politics-exchange',
      periodId: 'qin-han',
      modes: ['materials', 'process', 'compare'],
      requiredNodes: ['cai-lun', 'bark', 'hemp', 'rags', 'nets', 'step-cut', 'step-pulp', 'step-sheet', 'step-press', 'step-dry', 'oracle', 'slips', 'silk', 'paper'],
      phrases: {
        'zh-HK': ['蔡倫', '樹皮', '麻頭', '破布', '舊漁網', '公元 105'],
        'zh-CN': ['蔡伦', '树皮', '麻头', '破布', '旧渔网', '公元 105'],
        en: ['Cai Lun', '105 CE', 'fishing nets'],
      },
    },
    {
      file: 'sui-census-granary-loop.json',
      id: 'sui-census-granary-loop',
      topicId: 'sui-kaihuang',
      periodId: 'sui-tang',
      modes: ['cycle'],
      requiredNodes: ['register', 'equal-field', 'tax-granary', 'yicang', 'kaihuang'],
      phrases: {
        'zh-HK': ['大索貌閱', '輸籍定樣', '均田', '義倉', '開皇之治'],
        'zh-CN': ['大索貌阅', '输籍定样', '均田', '义仓', '开皇之治'],
        en: ['Gao Jiong', 'equal-field', 'relief granaries'],
      },
    },
    {
      file: 'eastern-han-consort-eunuch.json',
      id: 'eastern-han-consort-eunuch',
      topicId: 'han-politics-exchange',
      periodId: 'qin-han',
      modes: ['cycle'],
      requiredNodes: ['child-emperor', 'consort', 'eunuch-coup', 'eunuch-power', 'cycle-centre'],
      phrases: {
        'zh-HK': ['外戚', '宦官', '戚宦政治', '黨錮之禍', '梁冀'],
        'zh-CN': ['外戚', '宦官', '戚宦政治', '党锢之祸', '梁冀'],
        en: ['consort-and-eunuch', 'Liang Ji', 'Partisan Prohibitions'],
      },
    },
    {
      file: 'dujiangyan-irrigation.json',
      id: 'dujiangyan-irrigation',
      topicId: 'spring-autumn-warring-states',
      periodId: 'prehistoric-xia-shang-zhou',
      modes: ['parts', 'dry-season', 'flood-season', 'no-dam'],
      requiredNodes: ['min-river', 'fish-mouth', 'inner-river', 'outer-river', 'bottle-neck', 'flying-sand', 'chengdu', 'no-dam'],
      phrases: {
        'zh-HK': ['魚嘴', '飛沙堰', '寶瓶口', '四六分水', '二八排沙', '無壩引水'],
        'zh-CN': ['鱼嘴', '飞沙堰', '宝瓶口', '四六分水', '二八排沙', '无坝引水'],
        en: ['Fish Mouth', 'Flying Sand Weir', 'Bottle-Neck', 'Chengdu'],
      },
    },
    {
      file: 'lingqu-flash-locks.json',
      id: 'lingqu-flash-locks',
      topicId: 'qin-unification',
      periodId: 'qin-han',
      modes: ['locks'],
      requiredNodes: ['xiang', 'huazui', 'tianping', 'south-canal', 'north-canal', 'lower-gate', 'chamber', 'upper-gate', 'grain-boat', 'li-pearl', 'lingnan'],
      phrases: {
        'zh-HK': ['鏵嘴', '陡門', '史祿', '漓江', '嶺南'],
        'zh-CN': ['铧嘴', '陡门', '史禄', '漓江', '岭南'],
        en: ['Ploughshare', 'flash-lock', 'Shi Lu', 'Lingnan'],
      },
    },
    {
      file: 'zhangheng-seismoscope.json',
      id: 'zhangheng-seismoscope',
      topicId: 'han-politics-exchange',
      periodId: 'qin-han',
      modes: ['layout', 'trigger', 'report'],
      requiredNodes: ['recon', 'vessel', 'dir-n', 'dir-s', 'dir-e', 'dir-w', 'pillar', 'lever', 'toad', 'longxi'],
      phrases: {
        'zh-HK': ['現代學者復原示意圖', '候風地動儀', '都柱', '牙機', '隴西', '後漢書'],
        'zh-CN': ['现代学者复原示意图', '候风地动仪', '都柱', '牙机', '陇西', '后汉书'],
        en: ['Scholarly reconstruction', 'Zhang Heng', '132', 'Longxi'],
      },
    },
    {
      file: 'tang-changan-grid.json',
      id: 'tang-changan-grid',
      topicId: 'tang-open-society',
      periodId: 'sui-tang',
      modes: ['axis', 'markets', 'curfew'],
      requiredNodes: ['palace', 'daming', 'imperial-city', 'avenue', 'west-market', 'east-market', 'wards-108', 'dawn-drum', 'dusk-drum'],
      phrases: {
        'zh-HK': ['朱雀大街', '太極宮', '大明宮', '西市', '東市', '宵禁'],
        'zh-CN': ['朱雀大街', '太极宫', '大明宫', '西市', '东市', '宵禁'],
        en: ['Vermilion Bird', 'Western Market', 'Eastern Market', 'curfew'],
      },
    },
    {
      file: 'chinese-script-evolution.json',
      id: 'chinese-script-evolution',
      topicId: 'origin-of-chinese-ethnicities',
      periodId: 'prehistoric-xia-shang-zhou',
      modes: ['sequence', 'uses', 'caution'],
      requiredNodes: ['oracle', 'bronze', 'small-seal', 'clerical'],
      phrases: {
        'zh-HK': ['甲骨文', '金文', '小篆', '隸書', '殷墟'],
        'zh-CN': ['甲骨文', '金文', '小篆', '隶书', '殷墟'],
        en: ['Oracle-bone script', 'Bronze inscriptions', 'Small seal script', 'Clerical script'],
      },
    },
    {
      file: 'well-field-shangyang.json',
      id: 'well-field-shangyang',
      topicId: 'spring-autumn-warring-states',
      periodId: 'prehistoric-xia-shang-zhou',
      modes: ['farming', 'fields', 'reforms'],
      requiredNodes: ['iron-plough', 'well-field', 'kai-qianmo', 'private-land', 'reward-farm', 'merit-rank', 'counties', 'measures'],
      phrases: {
        'zh-HK': ['鐵犁牛耕', '井田制', '開阡陌', '商鞅變法', '土地私有'],
        'zh-CN': ['铁犁牛耕', '井田制', '开阡陌', '商鞅变法', '土地私有'],
        en: ['Iron plough', 'Well-field', 'Shang Yang', 'private land'],
      },
    },
    {
      file: 'hundred-schools-matrix.json',
      id: 'hundred-schools-matrix',
      topicId: 'spring-autumn-warring-states',
      periodId: 'prehistoric-xia-shang-zhou',
      modes: ['schools', 'compare', 'inner'],
      requiredNodes: ['ru', 'dao', 'fa', 'mo', 'mencius', 'xunzi'],
      phrases: {
        'zh-HK': ['百家爭鳴', '儒家', '道家', '法家', '墨家', '兼愛', '非攻', '法、術、勢'],
        'zh-CN': ['百家争鸣', '儒家', '道家', '法家', '墨家', '兼爱', '非攻', '法、术、势'],
        en: ['Confucianism', 'Daoism', 'Legalism', 'Mohism', 'Hundred Schools'],
      },
    },
    {
      file: 'han-tui-en-ling.json',
      id: 'han-tui-en-ling',
      topicId: 'han-politics-exchange',
      periodId: 'qin-han',
      modes: ['parallel', 'revolt', 'favour'],
      requiredNodes: ['commandery', 'kingdom', 'jing', 'seven', 'king-root', 'hou-a', 'small-c'],
      phrases: {
        'zh-HK': ['郡國並行', '七國之亂', '推恩令', '主父偃', '公元前 154', '公元前 127'],
        'zh-CN': ['郡国并行', '七国之乱', '推恩令', '主父偃', '公元前 154', '公元前 127'],
        en: ['Commanderies and kingdoms', '154 BCE', '127 BCE', 'Zhufu Yan'],
      },
    },
    {
      file: 'xiaowen-sinicization.json',
      id: 'xiaowen-sinicization',
      topicId: 'north-politics-jiangnan',
      periodId: 'three-kingdoms-jin-nb',
      modes: ['move', 'land', 'measures', 'impact'],
      requiredNodes: ['pingcheng', 'xiaowen', 'luoyang', 'equal-field', 'three-heads', 'dress', 'speech', 'surname', 'marriage', 'rites', 'luoyang-register', 'mixing', 'six-garrisons'],
      phrases: {
        'zh-HK': ['平城', '洛陽', '穿漢服', '說漢語', '改漢姓', '通婚姻', '習漢禮', '均田制', '民族融和'],
        'zh-CN': ['平城', '洛阳', '穿汉服', '说汉语', '改汉姓', '通婚姻', '习汉礼', '均田制', '民族融和'],
        en: ['Pingcheng', 'Luoyang', 'Han dress', 'Yuan', 'Equal-field', 'Six Garrisons'],
      },
    },
    {
      file: 'jiangnan-development.json',
      id: 'jiangnan-development',
      topicId: 'north-politics-jiangnan',
      periodId: 'three-kingdoms-jin-nb',
      modes: ['migration', 'farming', 'trade'],
      requiredNodes: ['yongjia', 'yiguan', 'labour', 'wetland', 'waterworks', 'rice-silk', 'taihu', 'jiankang', 'ports', 'qiaozhi', 'uneven', 'growth'],
      phrases: {
        'zh-HK': ['衣冠南渡', '永嘉之亂', '建康', '太湖', '一歲或稔', '僑置'],
        'zh-CN': ['衣冠南渡', '永嘉之乱', '建康', '太湖', '一岁或稔', '侨置'],
        en: ['Yongjia', 'Jiankang', 'Taihu', 'Book of Song', 'tuduan'],
      },
    },
    {
      file: 'tang-juntian-fubing-shift.json',
      id: 'tang-juntian-fubing-shift',
      topicId: 'an-lushan-tang-decline',
      periodId: 'sui-tang',
      modes: ['early', 'strain', 'late'],
      requiredNodes: ['juntian', 'zuyongdiao', 'fubing', 'registers', 'land-strain', 'frontier', 'mubing', 'jiedushi', 'rebellion', 'liangshui', 'fanzhen', 'decline'],
      phrases: {
        'zh-HK': ['均田制', '租庸調', '府兵制', '募兵', '兩稅法', '節度使', '藩鎮', '安史之亂'],
        'zh-CN': ['均田制', '租庸调', '府兵制', '募兵', '两税法', '节度使', '藩镇', '安史之乱'],
        en: ['Equal-field', 'Fubing', 'Yang Yan', 'An Lushan', 'Zhu Wen'],
      },
    },
    {
      file: 'tang-open-society-hub.json',
      id: 'tang-open-society-hub',
      topicId: 'tang-open-society',
      periodId: 'sui-tang',
      modes: ['hub', 'women', 'faith', 'maritime'],
      requiredNodes: ['changan', 'women', 'figurine', 'marriage', 'silk-work', 'xuanzang', 'buddhism', 'envoys', 'sea-trade', 'tuen-mun', 'jianzhen', 'caution'],
      phrases: {
        'zh-HK': ['遣唐使', '玄奘西行', '騎馬女俑', '屯門鎮', '鑑真', '婦女生活與地位'],
        'zh-CN': ['遣唐使', '玄奘西行', '骑马女俑', '屯门镇', '鉴真', '妇女生活与地位'],
        en: ['Xuanzang', 'Jianzhen', 'Tuen Mun', 'Chang’an', 'polo'],
      },
    },
    {
      file: 'spring-autumn-hegemony-vs-annexation.json',
      id: 'spring-autumn-hegemony-vs-annexation',
      topicId: 'spring-autumn-warring-states',
      periodId: 'prehistoric-xia-shang-zhou',
      modes: ['hegemony', 'annexation', 'compare'],
      requiredNodes: ['zhou-weak', 'honour-king', 'hegemon', 'qi-huan', 'jin-wen', 'keep-ruler', 'kuiqiu', 'seven', 'annex-aim', 'changping', 'unify-221', 'c-sa', 'c-ws'],
      phrases: {
        'zh-HK': ['春秋爭霸', '尊王攘夷', '兼併', '城濮', '長平', '公元前 221'],
        'zh-CN': ['春秋争霸', '尊王攘夷', '兼并', '城濮', '长平', '公元前 221'],
        en: ['hegemony', 'annexation', 'Chengpu', 'Changping', '221 BCE'],
      },
    },
    {
      file: 'qin-rapid-collapse.json',
      id: 'qin-rapid-collapse',
      topicId: 'qin-unification',
      periodId: 'qin-han',
      modes: ['burdens', 'revolt', 'fall'],
      requiredNodes: ['great-wall', 'epang', 'mount-li', 'corvee', 'harvest-tax', 'harsh-law', 'burning-books', 'dazexiang', 'julu', 'ziying', 'chu-han', 'han-202'],
      phrases: {
        'zh-HK': ['徭役', '阿房宮', '驪山陵', '焚書坑儒', '陳勝', '楚漢相爭', '公元前 209'],
        'zh-CN': ['徭役', '阿房宫', '骊山陵', '焚书坑儒', '陈胜', '楚汉相争', '公元前 209'],
        en: ['compulsory labour', 'Epang', 'Dazexiang', 'Chu–Han', '209 BCE'],
      },
    },
    {
      file: 'han-recovery-to-emperor-wu.json',
      id: 'han-recovery-to-emperor-wu',
      topicId: 'han-politics-exchange',
      periodId: 'qin-han',
      modes: ['recovery', 'civil', 'military'],
      requiredNodes: ['found-202', 'low-tax', 'wen-jing', 'reserves', 'emperor-wu', 'confucian', 'academy', 'chaju', 'scholar-gov', 'wei-qing', 'zhang-qian', 'salt-iron'],
      phrases: {
        'zh-HK': ['休養生息', '文景之治', '獨尊儒術', '太學', '士人政府', '察舉', '衞青', '張騫'],
        'zh-CN': ['休养生息', '文景之治', '独尊儒术', '太学', '士人政府', '察举', '卫青', '张骞'],
        en: ['Emperor Wu', 'Imperial academy', 'Scholar bureaucracy', 'Zhang Qian', 'Wei Qing'],
      },
    },
    {
      file: 'shu-cloth-western-regions.json',
      id: 'shu-cloth-western-regions',
      topicId: 'han-politics-exchange',
      periodId: 'qin-han',
      modes: ['find', 'relay', 'network'],
      requiredNodes: ['first-mission', 'bactria-find', 'from-shendu', 'shu', 'relay-1', 'shendu', 'bactria', 'hexi', 'oases', 'network', 'west-goods', 'east-goods', 'protectorate', 'ban-chao'],
      phrases: {
        'zh-HK': ['蜀布', '大夏', '身毒', '絲綢之路', '西域都護', '班超', '張騫'],
        'zh-CN': ['蜀布', '大夏', '身毒', '丝绸之路', '西域都护', '班超', '张骞'],
        en: ['Shu cloth', 'Bactria', 'Shendu', 'Silk Road', 'Ban Chao', 'Zhang Qian'],
      },
    },
    {
      file: 'zhangqian-vs-banchao-comparison.json',
      id: 'zhangqian-vs-banchao-comparison',
      topicId: 'han-politics-exchange',
      periodId: 'qin-han',
      modes: ['western', 'eastern', 'compare'],
      requiredNodes: ['w-head', 'w-bg', 'w-first', 'w-second', 'w-reach', 'w-legacy', 'e-head', 'e-bg', 'e-shanshan', 'e-oases', 'e-office', 'e-ganying', 'c-wh-bg', 'c-eh-bg', 'c-wh-app', 'c-eh-app', 'c-wh-reach', 'c-eh-reach', 'c-wh-leg', 'c-eh-leg'],
      phrases: {
        'zh-HK': ['張騫', '班超', '西域都護', '甘英', '烏孫', '鄯善'],
        'zh-CN': ['张骞', '班超', '西域都护', '甘英', '乌孙', '鄯善'],
        en: ['Zhang Qian', 'Ban Chao', 'Protector', 'Gan Ying', 'Wusun', 'Shanshan'],
      },
    },
    {
      file: 'silk-road-two-way-exchange.json',
      id: 'silk-road-two-way-exchange',
      topicId: 'han-politics-exchange',
      periodId: 'qin-han',
      modes: ['westbound', 'eastbound', 'relay'],
      requiredNodes: ['silk', 'lacquer', 'iron', 'paper', 'grapes', 'alfalfa', 'walnut', 'pomegranate', 'horses', 'music', 'buddhism', 'han-start', 'hexi', 'oases', 'central', 'far-west', 'handoff', 'both-ways'],
      phrases: {
        'zh-HK': ['絲綢', '漆器', '鐵器', '造紙術', '葡萄', '苜蓿', '核桃', '石榴', '汗血馬', '佛教', '綠洲'],
        'zh-CN': ['丝绸', '漆器', '铁器', '造纸术', '葡萄', '苜蓿', '核桃', '石榴', '汗血马', '佛教', '绿洲'],
        en: ['Silk', 'Lacquerware', 'Iron goods', 'Papermaking', 'Grapes', 'Alfalfa', 'Walnuts', 'Pomegranates', 'Buddhism'],
      },
    },
    {
      file: 'cave-temples-cultural-exchange.json',
      id: 'cave-temples-cultural-exchange',
      topicId: 'wei-jin-culture',
      periodId: 'three-kingdoms-jin-nb',
      modes: ['arrival', 'sites', 'clues'],
      requiredNodes: ['silk-road', 'monks', 'grotto', 'mogao', 'yungang', 'longmen', 'robes', 'donors', 'jataka', 'exchange'],
      phrases: {
        'zh-HK': ['絲綢之路', '石窟藝術', '莫高窟', '雲岡', '龍門', '犍陀羅', '供養人', '九色鹿'],
        'zh-CN': ['丝绸之路', '石窟艺术', '莫高窟', '云冈', '龙门', '犍陀罗', '供养人', '九色鹿'],
        en: ['Silk Road', 'Mogao', 'Yungang', 'Longmen', 'Gandharan', 'nine-coloured deer'],
      },
    },
    {
      file: 'sui-founding-to-unification.json',
      id: 'sui-founding-to-unification',
      topicId: 'sui-kaihuang',
      periodId: 'sui-tang',
      modes: ['founding', 'prepare', 'unify'],
      requiredNodes: ['north-577', 'yang-jian', 'found-581', 'sui-north', 'gap-eight', 'chen-south', 'secure-north', 'turks', 'campaign-588', 'jiankang-589', 'unify', 'govern-south'],
      phrases: {
        'zh-HK': ['581', '589', '588', '577', '外戚', '開皇', '建康', '突厥', '楊素'],
        'zh-CN': ['581', '589', '588', '577', '外戚', '开皇', '建康', '突厥', '杨素'],
        en: ['581', '589', '588', '577', 'Kaihuang', 'Jiankang', 'Yang Su'],
      },
    },
    {
      file: 'grand-canal-benefit-burden.json',
      id: 'grand-canal-benefit-burden',
      topicId: 'sui-grand-canal',
      periodId: 'sui-tang',
      modes: ['benefit', 'burden', 'together'],
      requiredNodes: ['canal', 'caoyun', 'merchants', 'unity', 'corvee', 'farm-loss', 'tours-war', 'tang-later', 'both', 'fall-618'],
      phrases: {
        'zh-HK': ['漕運', '徭役', '高句麗', '618', '揚州', '皮日休', '既利民又勞民'],
        'zh-CN': ['漕运', '徭役', '高句丽', '618', '扬州', '皮日休', '既利民又劳民'],
        en: ['caoyun', 'Goguryeo', '618', 'Yangzhou', 'Pi Rixiu'],
      },
    },
    {
      file: 'tang-guangzhou-tuen-mun.json',
      id: 'tang-guangzhou-tuen-mun',
      topicId: 'tang-open-society',
      periodId: 'sui-tang',
      modes: ['approach', 'garrison', 'networks'],
      requiredNodes: ['south-sea', 'estuary', 'guangzhou', 'tuen-area', 'tuen-zhen', 'guard-route', 'why-apart', 'monsoon', 'east-asia', 'hk-role'],
      phrases: {
        'zh-HK': ['屯門鎮', '珠江口', '軍事據點', '季候風', '新羅', '阿拉伯'],
        'zh-CN': ['屯门镇', '珠江口', '军事据点', '季候风', '新罗', '阿拉伯'],
        en: ['Tuen Mun', 'Guangzhou', 'Pearl River', 'Silla', 'monsoon'],
      },
    },
    {
      file: 'plural-unity-artefacts.json',
      id: 'plural-unity-artefacts',
      topicId: 'origin-of-chinese-ethnicities',
      periodId: 'prehistoric-xia-shang-zhou',
      modes: ['diversity', 'unity', 'evidence'],
      requiredNodes: ['head', 'yangshao', 'liangzhu', 'hongshan', 'similar-cong', 'contact', 'shared', 'zhou-links', 'zhuxia', 'zhonghua', 'caution', 'houses'],
      phrases: {
        'zh-HK': ['仰韶', '良渚', '玉琮', '紅山', '中華民族', '諸夏', '半坡', '河姆渡'],
        'zh-CN': ['仰韶', '良渚', '玉琮', '红山', '中华民族', '诸夏', '半坡', '河姆渡'],
        en: ['Yangshao', 'Liangzhu', 'jade cong', 'Hongshan', 'Zhonghua minzu', 'Banpo', 'Hemudu'],
      },
    },
    {
      file: 'zhou-lords-later-hegemony.json',
      id: 'zhou-lords-later-hegemony',
      topicId: 'western-zhou-feudal',
      periodId: 'prehistoric-xia-shang-zhou',
      modes: ['guard', 'weaken', 'hegemony'],
      requiredNodes: ['head', 'king', 'local-troops', 'shield', 'hereditary', 'grain-army', 'distant-kin', 'east-move', 'depend', 'xuge', 'hegemony'],
      phrases: {
        'zh-HK': ['蕃屏', '鎬京', '世襲', '繻葛', '富辰', '771', '707'],
        'zh-CN': ['蕃屏', '镐京', '世袭', '繻葛', '富辰', '771', '707'],
        en: ['Fu Chen', 'Haojing', 'Xuge', '771', '707', 'Zheng'],
      },
    },
    {
      file: 'northern-peoples-coming-together.json',
      id: 'northern-peoples-coming-together',
      topicId: 'north-politics-jiangnan',
      periodId: 'three-kingdoms-jin-nb',
      modes: ['migrate', 'living', 'states'],
      requiredNodes: ['head', 'five-hu', 'mixed', 'reasons', 'farm-army', 'exchange', 'conflict', 'jin-weak', 'sixteen', 'former-qin', 'nwei', 'govern'],
      phrases: {
        'zh-HK': ['五胡', '胡人內徙', '十六國', '苻堅', '淝水', '439', '平城', '北涼'],
        'zh-CN': ['五胡', '胡人内徙', '十六国', '苻坚', '淝水', '439', '平城', '北凉'],
        en: ['Five Hu', 'Sixteen Kingdoms', 'Fu Jian', 'Fei River', '439', 'Pingcheng', 'Northern Liang'],
      },
    },
    {
      file: 'li-shimin-throne.json',
      id: 'li-shimin-throne',
      topicId: 'tang-founding-prosperity',
      periodId: 'sui-tang',
      modes: ['founding', 'prestige', 'succession'],
      requiredNodes: ['head', 'taiyuan', 'changan', 'found-618', 'jiancheng', 'shimin-war', 'hulao', 'rivalry', 'xuanwu', 'abdicate', 'taizong'],
      phrases: {
        'zh-HK': ['李淵', '李世民', '李建成', '李元吉', '玄武門', '618', '626', '虎牢', '貞觀'],
        'zh-CN': ['李渊', '李世民', '李建成', '李元吉', '玄武门', '618', '626', '虎牢', '贞观'],
        en: ['Li Yuan', 'Li Shimin', 'Li Jiancheng', 'Li Yuanji', 'Xuanwu', '618', '626', 'Hulao', 'Zhenguan'],
      },
    },
    {
      file: 'western-jin-north-south-regimes.json',
      id: 'western-jin-north-south-regimes',
      topicId: 'wei-jin-division',
      periodId: 'three-kingdoms-jin-nb',
      modes: ['unify', 'south', 'north'],
      requiredNodes: ['shu-263', 'jin-found', 'unify-280', 'eight-princes', 'yongjia', 'jin-end', 'migrate', 'sixteen', 'eastern-jin', 'feishui', 'southern', 'nwei-439', 'split-wei', 'qi-zhou', 'sui-589', 'reunify'],
      phrases: {
        'zh-HK': ['八王之亂', '永嘉之亂', '東晉', '淝水', '南朝', '十六國', '北魏', '589'],
        'zh-CN': ['八王之乱', '永嘉之乱', '东晋', '淝水', '南朝', '十六国', '北魏', '589'],
        en: ['Eight Princes', 'Yongjia', 'Eastern Jin', 'Fei River', 'Southern Dynasties', 'Sixteen Kingdoms', '589'],
      },
    },
    {
      file: 'cavalry-meets-yangzi.json',
      id: 'cavalry-meets-yangzi',
      topicId: 'wei-jin-division',
      periodId: 'three-kingdoms-jin-nb',
      modes: ['plains', 'river', 'jin-fleet'],
      requiredNodes: ['plains', 'cavalry', 'flank', 'yangzi', 'boats', 'navy', 'pottery', 'stirrups', 'supply', 'upper', 'wangjun', 'campaign', 'wu-fall', 'dual'],
      phrases: {
        'zh-HK': ['北方騎兵', '南方水軍', '長江', '王濬', '279', '280', '馬鐙'],
        'zh-CN': ['北方骑兵', '南方水军', '长江', '王濬', '279', '280', '马镫'],
        en: ['Northern cavalry', 'Southern navy', 'Yangzi', 'Wang Jun', '279', '280'],
      },
    },
    {
      file: 'wu-zetian-to-kaiyuan.json',
      id: 'wu-zetian-to-kaiyuan',
      topicId: 'tang-founding-prosperity',
      periodId: 'sui-tang',
      modes: ['wu', 'restore', 'kaiyuan'],
      requiredNodes: ['wu-power', 'wu-690', 'zhou-name', 'exams', 'guanlong', 'harsh', 'shenlong', 'restore', 'yao-keep', 'kaiyuan', 'ministers', 'markets', 'evidence', 'caution'],
      phrases: {
        'zh-HK': ['武則天', '690', '關隴', '酷吏', '神龍', '開元', '姚崇', '宋璟'],
        'zh-CN': ['武则天', '690', '关陇', '酷吏', '神龙', '开元', '姚崇', '宋璟'],
        en: ['Wu Zetian', '690', 'Guanlong', 'Shenlong', 'Kaiyuan', 'Yao Chong', 'Song Jing'],
      },
    },
    {
      file: 'xuanzang-brought-back.json',
      id: 'xuanzang-brought-back',
      topicId: 'tang-open-society',
      periodId: 'sui-tang',
      modes: ['journey', 'texts', 'records'],
      requiredNodes: ['differ', 'leave', 'tianzhu', 'nalanda', 'return-645', 'translate', 'dictate', 'bianji', 'records', 'visit-hear', 'workshop', 'bore', 'cien', 'readers'],
      phrases: {
        'zh-HK': ['玄奘', '那爛陀', '645', '大唐西域記', '辯機', '親踐', '傳聞', '般若', '慈恩寺'],
        'zh-CN': ['玄奘', '那烂陀', '645', '大唐西域记', '辩机', '亲践', '传闻', '般若', '慈恩寺'],
        en: ['Xuanzang', 'Nalanda', '645', 'Bianji', 'Ci’en', 'Western Regions'],
      },
    },
    {
      file: 'xia-shang-zhou-succession-evidence.json',
      id: 'xia-shang-zhou-succession-evidence',
      topicId: 'origin-of-chinese-ethnicities',
      periodId: 'prehistoric-xia-shang-zhou',
      modes: ['succession', 'evidence', 'reading'],
      requiredNodes: ['xia', 'shang', 'zhou', 'erlitou', 'yinxu', 'mandate', 'xia-debate', 'oracle-read', 'fuhao'],
      phrases: {
        'zh-HK': ['禪讓', '世襲', '二里頭', '殷墟', '甲骨', '婦好', '天命', '牧野'],
        'zh-CN': ['禅让', '世袭', '二里头', '殷墟', '甲骨', '妇好', '天命', '牧野'],
        en: ['shanrang', 'Erlitou', 'Yinxu', 'Fu Hao', 'Mandate', 'Muye'],
      },
    },
    {
      file: 'four-choices-in-disorder.json',
      id: 'four-choices-in-disorder',
      topicId: 'spring-autumn-warring-states',
      periodId: 'prehistoric-xia-shang-zhou',
      modes: ['four', 'compare', 'sources'],
      requiredNodes: ['confucius', 'goujian', 'suqin', 'jingke', 'teach', 'endure', 'hezong', 'strike'],
      phrases: {
        'zh-HK': ['孔子', '勾踐', '蘇秦', '荊軻', '合縱', '臥薪嘗膽', '公元前 227'],
        'zh-CN': ['孔子', '勾践', '苏秦', '荆轲', '合纵', '卧薪尝胆', '公元前 227'],
        en: ['Confucius', 'Goujian', 'Su Qin', 'Jing Ke', 'vertical alliance', '227 BCE'],
      },
    },
    {
      file: 'tang-horse-riding-woman-figurine.json',
      id: 'tang-horse-riding-woman-figurine',
      topicId: 'tang-open-society',
      periodId: 'sui-tang',
      modes: ['figurine', 'whose', 'other-sources'],
      requiredNodes: ['figurine', 'narrow', 'skirt', 'polo', 'wealthy', 'marriage-docs', 'remarriage', 'wu-zetian', 'silk-work', 'fangqi'],
      phrases: {
        'zh-HK': ['騎馬女俑', '窄袖', '打馬球', '武則天', '放妻書', '租庸調'],
        'zh-CN': ['骑马女俑', '窄袖', '打马球', '武则天', '放妻书', '租庸调'],
        en: ['narrow sleeves', 'polo', 'Wu Zetian', 'fangqi shu', 'zu-yong-diao'],
      },
    },
    {
      file: 'chibi-three-kingdoms-balance.json',
      id: 'chibi-three-kingdoms-balance',
      topicId: 'wei-jin-division',
      periodId: 'three-kingdoms-jin-nb',
      modes: ['shift', 'timing'],
      requiredNodes: ['han-crisis', 'cao-north', 'cao-south', 'sun-liu-ally', 'chibi-fire', 'wei-base', 'wu-base', 'shu-base', 'wei-220', 'wu-229', 'shu-221'],
      phrases: {
        'zh-HK': ['赤壁之戰', '孫權', '劉備', '曹丕建魏', '蜀漢', '229 年'],
        'zh-CN': ['赤壁之战', '孙权', '刘备', '曹丕建魏', '蜀汉', '229 年'],
        en: ['Red Cliffs', 'Sun Quan', 'Liu Bei', 'Wei (220)', 'Shu Han', '229'],
      },
    },
    {
      file: 'wei-jin-gentry-pedigree.json',
      id: 'wei-jin-gentry-pedigree',
      topicId: 'wei-jin-culture',
      periodId: 'three-kingdoms-jin-nb',
      modes: ['career', 'culture'],
      requiredNodes: ['nine-rank', 'clan-resources', 'high-post', 'commoner-gap', 'genealogy-marriage', 'qingtan-arts', 'lanting-353', 'summary-band'],
      phrases: {
        'zh-HK': ['九品中正制', '門第', '清談', '王羲之', '蘭亭集序', '上品無寒門'],
        'zh-CN': ['九品中正制', '门第', '清谈', '王羲之', '兰亭集序', '上品无寒门'],
        en: ['Nine-Rank System', 'pedigree', 'pure conversation', 'Wang Xizhi', 'Lanting Preface'],
      },
    },
    {
      file: 'sui-grand-canal-waterways.json',
      id: 'sui-grand-canal-waterways',
      topicId: 'sui-grand-canal',
      periodId: 'sui-tang',
      modes: ['south-to-north', 'five-basins'],
      requiredNodes: ['west-east-problem', 'jiangnan-canal', 'hangou-canal', 'tongji-canal', 'yongji-canal', 'qiantang-basin', 'yangzi-basin', 'huai-basin', 'yellow-basin', 'hai-basin', 'luoyang-hub'],
      phrases: {
        'zh-HK': ['江南河', '邗溝', '通濟渠', '永濟渠', '洛陽', '涿郡'],
        'zh-CN': ['江南河', '邗沟', '通济渠', '永济渠', '洛阳', '涿郡'],
        en: ['Jiangnan Canal', 'Hangou Canal', 'Tongji Canal', 'Yongji Canal', 'Luoyang', 'Zhuojun'],
      },
    },
    {
      file: 'late-tang-central-weakness.json',
      id: 'late-tang-central-weakness',
      topicId: 'an-lushan-tang-decline',
      periodId: 'sui-tang',
      modes: ['drains', 'loop'],
      requiredNodes: ['recovery-757', 'fanzhen', 'eunuchs', 'factions', 'weak-center', 'peasant-burden', 'tang-fall-907'],
      phrases: {
        'zh-HK': ['藩鎮', '宦禍', '牛李黨爭', '黃巢', '朱溫', '907'],
        'zh-CN': ['藩镇', '宦祸', '牛李党争', '黄巢', '朱温', '907'],
        en: ['fanzhen', 'eunuch', 'Niu–Li', 'Huang Chao', 'Zhu Wen', '907'],
      },
    },
    {
      file: 'song-centralization-policy.json',
      id: 'song-centralization-policy',
      grade: 's2',
      topicId: 'five-dynasties-song-unification',
      periodId: 'song-yuan',
      modes: ['measures', 'tradeoff'],
      requiredNodes: ['chenqiao-960', 'central-guards', 'central-tax', 'civil-officials', 'trunk-branch', 'no-coups', 'slow-response'],
      phrases: {
        'zh-HK': ['陳橋兵變', '禁軍', '強幹弱枝', '重文輕武', '知州', '冗費'],
        'zh-CN': ['陈桥兵变', '禁军', '强干弱枝', '重文轻武', '知州', '冗费'],
        en: ['Chenqiao', 'imperial guards', 'strong trunk, weak branches', 'civil over the military', 'Bianjing'],
      },
    },
    {
      file: 'song-jiaozi-commerce.json',
      id: 'song-jiaozi-commerce',
      grade: 's2',
      topicId: 'song-politics-economy',
      periodId: 'song-yuan',
      modes: ['jiaozi', 'south-trade'],
      requiredNodes: ['iron-coin-burden', 'deposit-receipt', 'official-jiaozi', 'trust-key', 'bianjing-markets', 'maritime-shibosi', 'hk-coast', 'credit-trade'],
      phrases: {
        'zh-HK': ['交子', '鐵錢', '清明上河圖', '夜市', '市舶司', '製鹽', '採珠', '宋王臺'],
        'zh-CN': ['交子', '铁钱', '清明上河图', '夜市', '市舶司', '制盐', '采珠', '宋王台'],
        en: ['jiaozi', 'iron coins', 'Bianjing', 'shibosi', 'Quanzhou', 'Guangzhou', 'Sung Wong Toi'],
      },
    },
    {
      file: 'yuan-provinces-four-classes.json',
      id: 'yuan-provinces-four-classes',
      grade: 's2',
      topicId: 'yuan-governance',
      periodId: 'song-yuan',
      modes: ['admin', 'four-classes'],
      requiredNodes: ['dadu-zhongshu', 'xingsheng', 'yizhan', 'xuanzheng', 'class-mongol', 'class-semu', 'class-han', 'class-nan', 'yuan-rule-summary'],
      phrases: {
        'zh-HK': ['中書省', '行中書省', '驛站', '宣政院', '四等人制', '色目人', '南人'],
        'zh-CN': ['中书省', '行中书省', '驿站', '宣政院', '四等人制', '色目人', '南人'],
        en: ['Zhongshusheng', 'xingsheng', 'Xuanzhengyuan', 'Semu', 'Hanren', 'Nanren'],
      },
    },
    {
      file: 'ming-autocracy-structure.json',
      id: 'ming-autocracy-structure',
      grade: 's2',
      topicId: 'ming-autocracy',
      periodId: 'ming',
      modes: ['central', 'piao-pi'],
      requiredNodes: ['emperor', 'six-ministries', 'three-offices', 'changwei', 'baguwen', 'neige', 'eunuch-pihong', 'power-concentrated', 'eunuch-risk'],
      phrases: {
        'zh-HK': ['廢丞相', '六部', '三司', '錦衣衛', '東廠', '八股文', '票擬', '批紅'],
        'zh-CN': ['废丞相', '六部', '三司', '锦衣卫', '东厂', '八股文', '票拟', '批红'],
        en: ['Six Ministries', 'Jinyiwei', 'Eastern Depot', 'piao ni', 'pi hong', 'Wei Zhongxian'],
      },
    },
    {
      file: 'ming-fiscal-crisis-loop.json',
      id: 'ming-fiscal-crisis-loop',
      grade: 's2',
      topicId: 'ming-rise-fall',
      periodId: 'ming',
      modes: ['spiral', 'contrast'],
      requiredNodes: ['early-peak', 'court-strife', 'liaodong-cost', 'liaoxiang', 'shaanbei-famine', 'peasant-revolt', 'more-tax', 'fall-1644'],
      phrases: {
        'zh-HK': ['遼餉', '陝北', '李自成', '張獻忠', '東林黨', '1644'],
        'zh-CN': ['辽饷', '陕北', '李自成', '张献忠', '东林党', '1644'],
        en: ['liaoxiang', 'Shaanbei', 'Li Zicheng', 'Zhang Xianzhong', 'Donglin', '1644'],
      },
    },
    {
      file: 'qing-multiethnic-governance.json',
      id: 'qing-multiethnic-governance',
      grade: 's2',
      topicId: 'qing-multiethnic',
      periodId: 'qing',
      modes: ['regional', 'pressure'],
      requiredNodes: ['qing-throne', 'inland-han', 'mongol-banners', 'tibet-amban', 'xinjiang-ili', 'sw-gaitu', 'hk-coastal', 'prosperity-note', 'mid-decline'],
      phrases: {
        'zh-HK': ['軍機處', '攤丁入畝', '文字獄', '盟旗制度', '駐藏大臣', '金瓶掣籤', '伊犁將軍', '改土歸流', '遷界'],
        'zh-CN': ['军机处', '摊丁入亩', '文字狱', '盟旗制度', '驻藏大臣', '金瓶掣签', '伊犁将军', '改土归流', '迁界'],
        en: ['Grand Council', 'Golden Urn', 'General of Ili', 'gaitu guiliu', 'White Lotus', '1796'],
      },
    },
    {
      file: 'late-qing-treaty-impact.json',
      id: 'late-qing-treaty-impact',
      grade: 's2',
      topicId: 'qing-external-internal',
      periodId: 'qing',
      modes: ['hk-three', 'crisis-chain'],
      requiredNodes: ['nanjing-1842', 'beijing-1860', 'nt-1898', 'taiping-1851', 'governors-rise', 'maguan-1895', 'xinchou-1901', 'sovereignty-loss'],
      phrases: {
        'zh-HK': ['南京條約', '北京條約', '展拓香港界址', '割讓', '租借', '太平天國', '馬關條約', '辛丑條約'],
        'zh-CN': ['南京条约', '北京条约', '展拓香港界址', '割让', '租借', '太平天国', '马关条约', '辛丑条约'],
        en: ['Hong Kong Island', 'Boundary Street', '99-year lease', 'Taiping', 'Shimonoseki', 'Boxer Protocol'],
      },
    },
    {
      file: 'late-qing-three-reforms.json',
      id: 'late-qing-three-reforms',
      grade: 's2',
      topicId: 'late-qing-reforms',
      periodId: 'qing',
      modes: ['stages', 'why-fell'],
      requiredNodes: ['crisis-trigger', 'yangwu', 'wuxu', 'xinzheng', 'yangwu-works', 'wuxu-block', 'xinzheng-shift', 'wuchang-1911'],
      phrases: {
        'zh-HK': ['洋務運動', '江南製造局', '戊戌維新', '京師大學堂', '清末新政', '皇族內閣', '武昌起義'],
        'zh-CN': ['洋务运动', '江南制造局', '戊戌维新', '京师大学堂', '清末新政', '皇族内阁', '武昌起义'],
        en: ['Self-Strengthening', 'Beiyang Fleet', 'Imperial University', 'New Policies', 'Royal Cabinet', 'Wuchang'],
      },
    },
    {
      file: 'xinhai-warlords-may4.json',
      id: 'xinhai-warlords-may4',
      grade: 's3',
      topicId: 'xinhai-early-republic',
      periodId: 'republic-of-china',
      modes: ['republic-shift', 'may4-culture'],
      requiredNodes: ['hk-tongmenghui', 'xinhai-1912', 'yuan-warlords', 'twenty-one-paris', 'may4-action', 'new-culture', 'urban-society', 'republic-takeaway'],
      phrases: {
        'zh-HK': ['興中會', '同盟會', '武昌起義', '北洋軍閥', '二十一條', '五四運動', '白話文'],
        'zh-CN': ['兴中会', '同盟会', '武昌起义', '北洋军阀', '二十一条', '五四运动', '白话文'],
        en: ['Tongmenghui', 'Wuchang', 'Warlord', 'Shandong', 'May Fourth', 'Vernacular'],
      },
    },
    {
      file: 'kmt-cpc-two-fronts.json',
      id: 'kmt-cpc-two-fronts',
      grade: 's3',
      topicId: 'kmt-cpc-relations',
      periodId: 'republic-of-china',
      modes: ['cooperation-cycle', 'hk-canton-link'],
      requiredNodes: ['first-front', 'purge-1927', 'long-march', 'xian-1936', 'second-front', 'hk-seamen-1922', 'canton-hk-1925', 'hk-port-impact', 'pattern-note'],
      phrases: {
        'zh-HK': ['聯俄容共', '黃埔軍校', '清黨', '長征', '遵義會議', '西安事變', '省港大罷工'],
        'zh-CN': ['联俄容共', '黄埔军校', '清党', '长征', '遵义会议', '西安事变', '省港大罢工'],
        en: ['Whampoa', 'Long March', 'Zunyi', 'Xi’an Incident', 'Seamen’s Strike', 'Canton–HK Strike'],
      },
    },
    {
      file: 'anti-japanese-protracted-war.json',
      id: 'anti-japanese-protracted-war',
      grade: 's3',
      topicId: 'anti-japanese-war',
      periodId: 'republic-of-china',
      modes: ['war-strategy', 'wartime-hk'],
      requiredNodes: ['sept-18', 'july-7', 'frontline', 'guerrilla', 'inland-move', 'hk-ration', 'hk-brigade', 'victory-un'],
      phrases: {
        'zh-HK': ['九一八事變', '七七事變', '南京大屠殺', '重慶', '港九大隊', '東江縱隊', '三年零八個月'],
        'zh-CN': ['九一八事变', '七七事变', '南京大屠杀', '重庆', '港九大队', '东江纵队', '三年零八个月'],
        en: ['Sept 18', 'Lugouqiao', 'Chongqing', 'Guerrilla', 'Rationing', 'East River Column'],
      },
    },
    {
      file: 'civil-war-turning-point.json',
      id: 'civil-war-turning-point',
      grade: 's3',
      topicId: 'civil-war',
      periodId: 'republic-of-china',
      modes: ['why-war', 'campaigns-1949'],
      requiredNodes: ['chongqing-talks', 'core-deadlock', 'overstretch-inflation', 'three-campaigns', 'yangzi-oct1949', 'taipei-dec1949', 'hk-inflow', 'summary-1949'],
      phrases: {
        'zh-HK': ['雙十協定', '三大戰役', '遼瀋', '淮海', '平津', '渡江', '台北'],
        'zh-CN': ['双十协定', '三大战役', '辽沈', '淮海', '平津', '渡江', '台北'],
        en: ['Double Tenth', 'Inflation', 'Liaoshen', 'Huaihai', 'Pingjin', 'Taipei'],
      },
    },
    {
      file: 'prc-economy-diplomacy-1949-78.json',
      id: 'prc-economy-diplomacy-1949-78',
      grade: 's3',
      topicId: 'prc-to-1978',
      periodId: 'prc',
      modes: ['domestic-path', 'diplomacy-hk'],
      requiredNodes: ['land-reform', 'fyp-collectivise', 'glf-cr', 'lean-soviet', 'sino-soviet-split', 'un-1972', 'hk-trade-water', 'hk-1967', 'bridge-1978'],
      phrases: {
        'zh-HK': ['土地改革', '大躍進', '一邊倒', '萬隆會議', '2758', '東江水', '1967'],
        'zh-CN': ['土地改革', '大跃进', '一边倒', '万隆会议', '2758', '东江水', '1967'],
        en: ['Land Reform', 'Great Leap', 'Bandung', '2758', 'Dongjiang', '1967'],
      },
    },
    {
      file: 'reform-opening-hk-handover.json',
      id: 'reform-opening-hk-handover',
      grade: 's3',
      topicId: 'reform-opening',
      periodId: 'prc',
      modes: ['reform-engine', 'hk-basic-law'],
      requiredNodes: ['plenum-1978', 'domestic-reform', 'sez-wto', 'front-back', 'joint-decl-1984', 'basic-law-1990', 'hksar-1997', 'daily-life-change'],
      phrases: {
        'zh-HK': ['家庭聯產承包', '經濟特區', '世界貿易組織', '前店後廠', '中英聯合聲明', '基本法', '一國兩制'],
        'zh-CN': ['家庭联产承包', '经济特区', '世界贸易组织', '前店后厂', '中英联合声明', '基本法', '一国两制'],
        en: ['Third Plenum', 'WTO', 'Front Shop', 'Joint Declaration', 'Basic Law', 'One Country, Two Systems'],
      },
    },
    {
      file: 's4-zhou-qin-han-governance.json',
      id: 's4-zhou-qin-han-governance',
      grade: 's4',
      topicId: 'a1',
      alsoTopicIds: ['a2', 'a3'],
      periodId: 's4-1',
      modes: ['zhou-warring', 'qin-han-compare'],
      requiredNodes: ['zhou-1', 'zhou-2', 'shang-yang', 'qin-rule', 'han-wu', 'outcome'],
      phrases: {
        'zh-HK': ['冊命', '什伍編戶', '郡縣', '外儒內法', '鹽鐵專賣'],
        'zh-CN': ['册命', '什伍编户', '郡县', '外儒内法', '盐铁专卖'],
        en: ['First enfeoffment', 'Second enfeoffment', 'Shang Yang', 'granary', 'monopolies'],
      },
    },
    {
      file: 's4-han-court-weijin-elites.json',
      id: 's4-han-court-weijin-elites',
      grade: 's4',
      topicId: 'a4',
      alsoTopicIds: ['a5', 'a6'],
      periodId: 's4-2',
      modes: ['han-power', 'weijin-elites'],
      requiredNodes: ['regent', 'eunuch', 'warlord', 'xiaowen', 'shizu', 'hanmen'],
      phrases: {
        'zh-HK': ['太后臨朝', '外戚', '宦官', '189', '定姓族', '中書舍人'],
        'zh-CN': ['太后临朝', '外戚', '宦官', '189', '定姓族', '中书舍人'],
        en: ['Empress Dowager', 'eunuchs', '189 CE', 'Luoyang', 'lesser lineages'],
      },
    },
    {
      file: 's4-sui-tang-golden-ages-survival.json',
      id: 's4-sui-tang-golden-ages-survival',
      grade: 's4',
      topicId: 'a7',
      alsoTopicIds: ['a8'],
      periodId: 's4-3',
      modes: ['three-eras', 'tang-survival'],
      requiredNodes: ['kaihuang', 'zhenguan', 'kaiyuan', 'fanyang', 'suiyang', 'jianghuai'],
      phrases: {
        'zh-HK': ['大索貌閱', '封駁', '節度使', '睢陽', '江淮'],
        'zh-CN': ['大索貌阅', '封驳', '节度使', '睢阳', '江淮'],
        en: ['Kaihuang', 'Zhenguan', 'Kaiyuan', 'Suiyang', 'Jiang-Huai'],
      },
    },
    {
      file: 's4-song-to-qing-autocracy-empire.json',
      id: 's4-song-to-qing-autocracy-empire',
      grade: 's4',
      topicId: 'a9',
      alsoTopicIds: ['a10', 'a11'],
      periodId: 's4-4',
      modes: ['song-yuan-central', 'ming-qing-frontier'],
      requiredNodes: ['song-split', 'yuan-province', 'ming-cabinet', 'qing-council', 'frontier-adapt', 'central-verdict'],
      phrases: {
        'zh-HK': ['強幹弱枝', '行省', '票擬', '批紅', '軍機處', '改土歸流'],
        'zh-CN': ['强干弱枝', '行省', '票拟', '批红', '军机处', '改土归流'],
        en: ['Song', 'Yuan', 'piaoni', 'Grand Council', 'gaitu guiliu'],
      },
    },
    {
      file: 's5-late-qing-sovereignty-reform.json',
      id: 's5-late-qing-sovereignty-reform',
      grade: 's5',
      topicId: 'b2',
      alsoTopicIds: ['b1', 'b3'],
      periodId: 's5-1',
      modes: ['sovereignty-squeeze', 'reform-1911'],
      requiredNodes: ['treaty-1842', 'indemnity-1901', 'self-strength', 'reform-1898-1905', 'crisis-1911', 'outcome'],
      phrases: {
        'zh-HK': ['協定關稅', '領事裁判', '辛丑條約', '船政', '停科舉', '武昌起義'],
        'zh-CN': ['协定关税', '领事裁判', '辛丑条约', '船政', '停科举', '武昌起义'],
        en: ['negotiated tariffs', '450M taels', 'Fuzhou Shipyard', '1905', 'Wuchang'],
      },
    },
    {
      file: 's5-republic-coalitions-legitimacy.json',
      id: 's5-republic-coalitions-legitimacy',
      grade: 's5',
      topicId: 'b6',
      alsoTopicIds: ['b4', 'b5', 'b7', 'b8'],
      periodId: 's5-2',
      modes: ['republic-frontiers', 'fronts-1949'],
      requiredNodes: ['early-rep', 'frontiers', 'uf-1924', 'war-1937', 'civil-1945', 'outcome'],
      phrases: {
        'zh-HK': ['恰克圖', '西姆拉', '黃埔', '西南聯大', '金圓券'],
        'zh-CN': ['恰克图', '西姆拉', '黄埔', '西南联大', '金圆券'],
        en: ['Kyakhta', 'Simla', 'Whampoa', '1936', 'hyperinflation'],
      },
    },
    {
      file: 's5-prc-production-opening-diplomacy.json',
      id: 's5-prc-production-opening-diplomacy',
      grade: 's5',
      topicId: 'b9',
      alsoTopicIds: ['b10', 'b11', 'b12', 'b13'],
      periodId: 's5-3',
      modes: ['planning-cr', 'opening-diplomacy'],
      requiredNodes: ['fyp-glf', 'cr-1966', 'reform-1978', 'hk-tw', 'diplomacy', 'outcome'],
      phrases: {
        'zh-HK': ['統購統銷', '三結合', '雙軌價', '附件三', '2758'],
        'zh-CN': ['统购统销', '三结合', '双轨价', '附件三', '2758'],
        en: ['1st FYP', 'three-in-one', 'dual-track', 'Annex III', 'Resolution 2758'],
      },
    },
    {
      file: 's6-20c-culture-debates.json',
      id: 's6-20c-culture-debates',
      grade: 's6',
      topicId: 'c1',
      alsoTopicIds: ['c2', 'c3'],
      periodId: 's6-1',
      modes: ['may4-methods', 'post-1949'],
      requiredNodes: ['guocui', 'new-youth', 'vernacular-gugu', 'class-four-olds', 'new-asia-1980s', 'outcome'],
      phrases: {
        'zh-HK': ['國粹學報', '新青年', '紅樓夢', '破四舊', '新亞書院', '1982'],
        'zh-CN': ['国粹学报', '新青年', '红楼梦', '破四旧', '新亚书院', '1982'],
        en: ['Guocui', 'Youth Magazine', 'Red Chamber', 'Four Olds', 'New Asia', '1982'],
      },
    },
    {
      file: 's6-three-basins-resources.json',
      id: 's6-three-basins-resources',
      grade: 's6',
      topicId: 'c4',
      alsoTopicIds: ['c5', 'c6'],
      periodId: 's6-2',
      modes: ['granary-and-capital', 'ports-and-industry'],
      requiredNodes: ['yellow-changan', 'sanmenxia', 'yangzi-linan', 'pearl-hongs', 'hanyang-freight', 'outcome'],
      phrases: {
        'zh-HK': ['鄭國渠', '裴耀卿', '瓦舍', '桑基魚塘', '黃埔', '萍鄉煤礦'],
        'zh-CN': ['郑国渠', '裴耀卿', '瓦舍', '桑基鱼塘', '黄埔', '萍乡煤矿'],
        en: ['Zhengguo Canal', 'Pei Yaoqing', 'washe', 'Whampoa', 'Pingxiang coal'],
      },
    },
    {
      file: 's6-five-intellectuals-paths.json',
      id: 's6-five-intellectuals-paths',
      grade: 's6',
      topicId: 'c7',
      alsoTopicIds: ['c8', 'c9', 'c10', 'c11'],
      periodId: 's6-3',
      modes: ['classical-court', 'modern-public'],
      requiredNodes: ['confucius', 'sima-qian', 'wang-anshi', 'ho-kai', 'liang-qichao', 'outcome'],
      phrases: {
        'zh-HK': ['互見法', '免役', '雅麗氏', '時務報', '橫濱'],
        'zh-CN': ['互见法', '免役', '雅丽氏', '时务报', '横滨'],
        en: ['Confucius', 'Shiji', 'Wang Anshi', 'Ho Kai', 'Shiwu Bao'],
      },
    },
    {
      file: 's6-land-army-exam-evolution.json',
      id: 's6-land-army-exam-evolution',
      grade: 's6',
      topicId: 'c12',
      alsoTopicIds: ['c13', 'c14'],
      periodId: 's6-4',
      modes: ['land-and-army', 'exam-fairness'],
      requiredNodes: ['land-equal', 'tang-fubing', 'ming-weisuo', 'exam-process', 'exam-quota', 'outcome'],
      phrases: {
        'zh-HK': ['兩稅法', '折衝府', '鴛鴦陣', '糊名', '南北分卷', '1397'],
        'zh-CN': ['两税法', '折冲府', '鸳鸯阵', '糊名', '南北分卷', '1397'],
        en: ['Two-Tax', 'Fubing', 'Weisuo', 'Qi Jiguang', '1397'],
      },
    },
    {
      file: 's6-four-religions-adaptation.json',
      id: 's6-four-religions-adaptation',
      grade: 's6',
      topicId: 'c16',
      alsoTopicIds: ['c15', 'c17', 'c18'],
      periodId: 's6-5',
      modes: ['medieval-exchange', 'jesuit-rites'],
      requiredNodes: ['daoism', 'buddhism', 'islam', 'jesuit-science', 'rites-conflict', 'outcome'],
      phrases: {
        'zh-HK': ['三洞', '般若', '蕃坊', '青花瓷', '幾何原本', '1724'],
        'zh-CN': ['三洞', '般若', '蕃坊', '青花瓷', '几何原本', '1724'],
        en: ['Three Caverns', 'prajna', 'Semu', '1629', '1724'],
      },
    },
    {
      file: 's6-womens-status-metrics.json',
      id: 's6-womens-status-metrics',
      grade: 's6',
      topicId: 'c19',
      alsoTopicIds: ['c20', 'c21'],
      periodId: 's6-6',
      modes: ['norms-to-1949', 'post-1949-women'],
      requiredNodes: ['norms-sources', 'schools-1907', 'suffrage-mills', 'marriage-housing', 'work-fertility', 'outcome'],
      phrases: {
        'zh-HK': ['女誡', '1907', '唐群英', '1950', '1986'],
        'zh-CN': ['女诫', '1907', '唐群英', '1950', '1986'],
        en: ['Genealogies', '1907', '1912', '1950', '1986'],
      },
    },
  ];

  const activeGrades = [...new Set(expected.map((item) => item.grade ?? 's1'))];
  const practice = new Map();
  const guides = new Map();
  const seenQuestions = new Set();
  for (const grade of activeGrades) {
    const dir = `src/data/${grade}/diagrams`;
    if (!existsSync(dir)) fail(`missing ${dir}`);
    const files = existsSync(dir) ? readdirSync(dir).filter((name) => name.endsWith('.json')).sort() : [];
    const expectedFiles = expected.filter((item) => (item.grade ?? 's1') === grade).map((item) => item.file).sort();
    const tasks = readJson(`src/data/${grade}/diagram-practice.json`);
    if (Object.keys(tasks).map(id => id + '.json').sort().join() !== expectedFiles.join()) {
      fail(`${grade} diagram practice IDs must match the diagrams`);
    }
    practice.set(grade, tasks);
    const cues = readJson(`src/data/${grade}/diagram-guide.json`);
    if (Object.keys(cues).sort().join() !== Object.keys(tasks).sort().join()) fail(`${grade} diagram guide IDs mismatch`);
    guides.set(grade, cues);
    if (files.join() !== expectedFiles.join()) {
      fail(`${grade} diagrams files mismatch: ${files.join(', ')}`);
    }
  }

  for (const spec of expected) {
    const grade = spec.grade ?? 's1';
    const isSenior = grade === 's4' || grade === 's5' || grade === 's6';
    const gTopics = new Set(isSenior ? dseLessons[grade].map((l) => l.code) : grades[grade].topics.map((topic) => topic.id));
    const diagram = readJson(`src/data/${grade}/diagrams/${spec.file}`);
    const guide = guides.get(grade)[diagram.id] ?? {};
    const steps = diagram.modes.flatMap(m => m.steps.map(s => s.id));
    if (steps.sort().join() !== Object.keys(guide).sort().join()) fail(`${spec.id} diagram guide step IDs mismatch`);
    for (const locale of LOCALES) {
      const cues = steps.map(id => guide[id]?.[locale]?.trim());
      if (cues.some(cue => !cue) || new Set(cues).size !== cues.length) fail(`${spec.id} missing or repeated ${locale} diagram cues`);
    }
    const task = practice.get(grade)[diagram.id];
    if (!task) {
      fail(`${spec.id} missing practice`);
    } else {
      if (!diagram.modes.find(m => m.id === task.mode)?.steps.some(step => step.id === task.step)) {
        fail(`${spec.id} practice points to an unknown mode or step`);
      }
      if (!Number.isInteger(task.answer) || task.answer < 0 || task.answer >= 4) fail(`${spec.id} invalid practice answer`);
      if (!Array.isArray(task.choices) || task.choices.length !== 4 ||
          ![task.question, task.rationale, task.prompt, task.model, ...task.choices].every(isLocalized)) {
        fail(`${spec.id} incomplete diagram practice translations or choices`);
      } else {
        for (const locale of LOCALES) {
          if (new Set(task.choices.map(c => c[locale].trim())).size !== 4) fail(`${spec.id} repeated ${locale} choice`);
          for (const text of [task.question, task.prompt]) {
            const key = locale + '/' + text[locale].trim();
            if (seenQuestions.has(key)) fail(`${spec.id} duplicate ${locale} diagram question`);
            seenQuestions.add(key);
          }
        }
      }
    }
    walkLocalized(diagram, `${grade}.diagrams.${spec.id}`);
    if (diagram.id !== spec.id) fail(`${spec.id} id mismatch`);
    if (diagram.grade !== grade) fail(`${spec.id} grade mismatch`);
    if (diagram.topicId !== spec.topicId) fail(`${spec.id} topic mismatch`);
    if (diagram.periodId !== spec.periodId) fail(`${spec.id} period mismatch`);
    if (diagram.viewBox !== '0 0 960 560') fail(`${spec.id} viewBox must be 0 0 960 560`);
    if (!gTopics.has(diagram.topicId)) fail(`${spec.id} unknown topic ${diagram.topicId}`);
    for (const topicId of diagram.alsoTopicIds ?? []) {
      if (!gTopics.has(topicId)) fail(`${spec.id} unknown alsoTopicId ${topicId}`);
    }
    if ((diagram.alsoTopicIds ?? []).join() !== (spec.alsoTopicIds ?? []).join()) {
      fail(`${spec.id} alsoTopicIds mismatch`);
    }
    const nodeIds = diagram.nodes.map((node) => node.id);
    const edgeIds = diagram.edges.map((edge) => edge.id);
    if (new Set(nodeIds).size !== nodeIds.length) fail(`${spec.id} duplicate node id`);
    if (new Set(edgeIds).size !== edgeIds.length) fail(`${spec.id} duplicate edge id`);
    for (const id of spec.requiredNodes) {
      if (!nodeIds.includes(id)) fail(`${spec.id} missing node ${id}`);
    }
    for (const node of diagram.nodes) {
      if (node.x < 8 || node.y < 8 || node.x + node.w > 952 || node.y + node.h > 552) {
        fail(`${spec.id} node ${node.id} sits outside the 960×560 frame`);
      }
      if (node.w < 48 || node.h < 40) fail(`${spec.id} node ${node.id} is too small for a label`);
    }
    for (const edge of diagram.edges) {
      if (!nodeIds.includes(edge.from) || !nodeIds.includes(edge.to)) fail(`${spec.id} edge ${edge.id} references a missing node`);
    }
    if (diagram.modes.map((mode) => mode.id).join() !== spec.modes.join()) fail(`${spec.id} mode order mismatch`);
    for (const mode of diagram.modes) {
      if (!mode.steps.length) fail(`${spec.id} mode ${mode.id} has no steps`);
      for (const step of mode.steps) {
        if (!step.highlightNodes.length || ![step.label, step.summary, step.takeaway].every(isLocalized)) {
          fail(`${spec.id} ${step.id} missing highlighted boxes or walkthrough text`);
        }
        for (const id of [...step.visibleNodes, ...step.highlightNodes]) {
          if (!nodeIds.includes(id)) fail(`${spec.id} ${step.id} unknown node ${id}`);
        }
        for (const id of [...step.visibleEdges, ...step.highlightEdges]) {
          if (!edgeIds.includes(id)) fail(`${spec.id} ${step.id} unknown edge ${id}`);
        }
        for (const id of step.highlightNodes) {
          if (!step.visibleNodes.includes(id)) fail(`${spec.id} ${step.id} highlights hidden node ${id}`);
        }
        for (const id of step.highlightEdges) {
          if (!step.visibleEdges.includes(id)) fail(`${spec.id} ${step.id} highlights hidden edge ${id}`);
        }
      }
    }
    const blob = JSON.stringify(diagram);
    for (const locale of LOCALES) {
      for (const phrase of spec.phrases[locale]) {
        if (!blob.includes(phrase)) fail(`${spec.id} missing ${locale} phrase ${phrase}`);
      }
    }
  }
}

if (curriculum.sources.frameworkBilingual !== 'https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/references-and-resources/chinese-history/chinese_history_framework_bilingual_r.pdf') {
  fail('curriculum framework URL mismatch');
}
if (curriculum.sources.curriculumGuide !== 'https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/CHist_Curr_Guide_S1-3_Chi_final.pdf') {
  fail('curriculum guide URL mismatch');
}
if (curriculum.totals.lessonsPerYear !== 50 || curriculum.totals.lessonsTotal !== 150) fail('lesson totals must be 50/year and 150 total');
if (curriculum.periods.length !== 9) fail(`expected 9 periods, got ${curriculum.periods.length}`);

const expectedStrands = {
  s1: { political: 38, cultural: 11, hongkong: 1 },
  s2: { political: 38, cultural: 7, hongkong: 5 },
  s3: { political: 38, cultural: 3, hongkong: 9 },
};
for (const grade of curriculum.grades) {
  if (grade.lessons !== 50) fail(`${grade.id} lessons must be 50`);
  if (grade.status !== 'available') fail(`${grade.id} should be available`);
  for (const strand of ['political', 'cultural', 'hongkong']) {
    if (grade.strandLessons[strand] !== expectedStrands[grade.id][strand]) {
      fail(`${grade.id} ${strand} lessons mismatch`);
    }
  }
}

const expectedPeriods = {
  s1: {
    'prehistoric-xia-shang-zhou': { lessons: 10, topics: 3 },
    'qin-han': { lessons: 14, topics: 2 },
    'three-kingdoms-jin-nb': { lessons: 10, topics: 3 },
    'sui-tang': { lessons: 16, topics: 5 },
  },
  s2: {
    'song-yuan': { lessons: 15, topics: 3 },
    ming: { lessons: 10, topics: 2 },
    qing: { lessons: 25, topics: 3 },
  },
  s3: {
    'republic-of-china': { lessons: 27, topics: 4 },
    prc: { lessons: 23, topics: 2 },
  },
};

const expectedTopics = {
  'origin-of-chinese-ethnicities': { maxLessons: 3, name: '中華民族與早期國家的起源' },
  'western-zhou-feudal': { maxLessons: 3, name: '西周的封建' },
  'spring-autumn-warring-states': { maxLessons: 4, name: '春秋戰國時期的變局' },
  'qin-unification': { maxLessons: 5, name: '秦朝的統一、統治措施及衰亡' },
  'han-politics-exchange': { maxLessons: 9, name: '兩漢的政治發展與中外文化交流' },
  'wei-jin-division': { maxLessons: 4, name: '魏晉南北朝的分裂與政權的更替' },
  'north-politics-jiangnan': { maxLessons: 4, name: '北方政局與江南地區的開發' },
  'wei-jin-culture': { maxLessons: 2, name: '魏晉南北朝的社會文化發展' },
  'sui-kaihuang': { maxLessons: 3, name: '隋朝的統一與開皇之治' },
  'sui-grand-canal': { maxLessons: 2, name: '隋代大運河的開通與作用' },
  'tang-founding-prosperity': { maxLessons: 3, name: '唐的建國與盛世' },
  'an-lushan-tang-decline': { maxLessons: 5, name: '安史之亂與唐的衰亡' },
  'tang-open-society': { maxLessons: 3, name: '開放的唐朝社會' },
  'five-dynasties-song-unification': { maxLessons: 3, name: '五代的興替與宋的統一' },
  'song-politics-economy': { maxLessons: 8, name: '兩宋政治及經濟的發展' },
  'yuan-governance': { maxLessons: 4, name: '元朝的統治' },
  'ming-autocracy': { maxLessons: 4, name: '明代的君主集權政治' },
  'ming-rise-fall': { maxLessons: 6, name: '明代國勢的張弛' },
  'qing-multiethnic': { maxLessons: 7, name: '清朝與統一多民族國家的鞏固與發展' },
  'qing-external-internal': { maxLessons: 13, name: '外力衝擊與內憂' },
  'late-qing-reforms': { maxLessons: 5, name: '清廷的圖強' },
  'xinhai-early-republic': { maxLessons: 13, name: '辛亥革命與民初政局' },
  'kmt-cpc-relations': { maxLessons: 5, name: '國共合作與分裂' },
  'anti-japanese-war': { maxLessons: 7, name: '日本侵華與抗日戰爭' },
  'civil-war': { maxLessons: 2, name: '國共內戰' },
  'prc-to-1978': { maxLessons: 13, name: '建國至 1978 年間的內政與外交' },
  'reform-opening': { maxLessons: 10, name: '改革開放政策' },
};

for (const gradeId of ['s1', 's2', 's3']) {
  const periods = curriculum.periods.filter((period) => period.grade === gradeId);
  const spec = expectedPeriods[gradeId];
  if (periods.length !== Object.keys(spec).length) fail(`${gradeId} period count mismatch`);
  for (const period of periods) {
    const periodSpec = spec[period.id];
    if (!periodSpec) fail(`unexpected ${gradeId} period ${period.id}`);
    else {
      if (period.lessons !== periodSpec.lessons) fail(`${period.id} lesson cap ${period.lessons} != ${periodSpec.lessons}`);
      if (period.topics.length !== periodSpec.topics) fail(`${period.id} topic count mismatch`);
    }
    if (period.status !== 'available') fail(`${period.id} should be available`);
    for (const topic of period.topics) {
      const topicSpec = expectedTopics[topic.id];
      if (!topicSpec) fail(`unexpected topic ${topic.id}`);
      else {
        if (topic.maxLessons !== topicSpec.maxLessons) fail(`${topic.id} maxLessons mismatch`);
        if (topic.name['zh-HK'] !== topicSpec.name) fail(`${topic.id} official zh-HK title mismatch`);
      }
    }
  }
}

const s1 = curriculum.periods.filter((period) => period.grade === 's1');
const s2 = curriculum.periods.filter((period) => period.grade === 's2');
const s3 = curriculum.periods.filter((period) => period.grade === 's3');
if (s1.reduce((sum, period) => sum + period.topics.length, 0) !== 13) fail('S1 must have 13 topics');
if (s2.reduce((sum, period) => sum + period.topics.length, 0) !== 8) fail('S2 must have 8 topics');
if (s3.reduce((sum, period) => sum + period.topics.length, 0) !== 6) fail('S3 must have 6 topics');

const culture = s1.find((period) => period.id === 'three-kingdoms-jin-nb')?.topics.find((topic) => topic.id === 'wei-jin-culture');
if (!culture || culture.kind !== 'elective' || culture.electiveChoose !== 2 || culture.electives?.length !== 2) {
  fail('Wei-Jin culture must be 二選一 with two electives');
}
const openTang = s1.find((period) => period.id === 'sui-tang')?.topics.find((topic) => topic.id === 'tang-open-society');
if (!openTang || openTang.kind !== 'elective' || openTang.electiveChoose !== 3 || openTang.electives?.length !== 3) {
  fail('Tang open society must be 三選一 with three electives');
}
const mingRise = s2.find((period) => period.id === 'ming')?.topics.find((topic) => topic.id === 'ming-rise-fall');
if (!mingRise || mingRise.electiveChoose !== 2 || mingRise.electives?.length !== 2) {
  fail('Ming rise and fall must offer 二選一 Great Wall / Beijing');
}

const extendedIds = [
  ['spring-autumn-warring-states', '人物個案研習'],
  ['han-politics-exchange', '道教的形成'],
  ['wei-jin-division', '南方水軍與北方騎兵'],
  ['tang-founding-prosperity', '武后施政'],
  ['song-politics-economy', '邊疆民族政權'],
  ['yuan-governance', '重要發明西傳'],
  ['ming-rise-fall', '基督宗教再度來華'],
  ['reform-opening', '衣、食、住、行'],
];
for (const [topicId, needle] of extendedIds) {
  const topic = curriculum.periods.flatMap((period) => period.topics).find((item) => item.id === topicId);
  if (!topic?.extended?.some((item) => item['zh-HK'].includes(needle))) {
    fail(`extended label missing for ${topicId}: ${needle}`);
  }
}

const qin = s1.find((period) => period.id === 'qin-han')?.topics.find((topic) => topic.id === 'qin-unification');
if (!qin?.hongKong?.['zh-HK']?.includes('香港正式成為中國版圖的一部分')) fail('Qin Hong Kong development label missing');
if (!openTang?.hongKong) fail('Tang open society Hong Kong callout missing');

const hkNeedles = [
  ['song-politics-economy', '製鹽業'],
  ['qing-multiethnic', '遷界'],
  ['qing-external-internal', '香港島'],
  ['qing-external-internal', '新界'],
  ['xinhai-early-republic', '香港在革命運動中的角色'],
  ['kmt-cpc-relations', '1920 年代內地與香港的關係'],
  ['anti-japanese-war', '香港的淪陷'],
  ['prc-to-1978', '建國以來內地與香港的關係'],
  ['reform-opening', '改革開放中香港發揮的作用'],
  ['reform-opening', '基本法'],
];
for (const [topicId, needle] of hkNeedles) {
  const topic = curriculum.periods.flatMap((period) => period.topics).find((item) => item.id === topicId);
  const hay = `${topic?.hongKong?.['zh-HK'] || ''} ${topic?.expected?.map((item) => item['zh-HK']).join(' ') || ''}`;
  if (!hay.includes(needle)) fail(`Hong Kong development label missing for ${topicId}: ${needle}`);
}

const songPolicy = s2.find((period) => period.id === 'song-yuan')?.topics.find((topic) => topic.id === 'five-dynasties-song-unification');
if (!songPolicy?.expected?.some((item) => item['zh-HK'].includes('強幹弱枝') || item['zh-HK'].includes('強榦弱枝'))) {
  fail('Song founding policy label missing');
}

function validateReading(entry, chinese, path) {
  const syllables = chinese.split('（').map((name) => name.match(/\p{Script=Han}/gu)?.length);
  for (const [code, reading, pattern] of [
    ['yue', entry.jyutping, /^[a-z]+[1-6]$/],
    ['cmn', entry.pinyin, /^[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+$/],
  ]) {
    const names = reading?.split(' / ');
    if (names?.length !== syllables.length || names.some((name, index) => {
      const parts = name.split(' ');
      return parts.length !== syllables[index] || !parts.every((part) => pattern.test(part));
    })) fail(`invalid ${code} pronunciation for ${entry.id}`);
    if (!/^[a-z0-9/-]+$/.test(path)) fail(`invalid pronunciation path ${path} for ${entry.id}`);
  }
}

if (existsSync('public/pronunciation')) fail('public/pronunciation should be removed; serve clips from the external audio-2 host');
if (existsSync('public/audio/narration')) fail('public/audio/narration should be removed; serve clips from the external audio-2 host');

function validateGrade(gradeId) {
  const data = grades[gradeId];
  const periods = curriculum.periods.filter((period) => period.grade === gradeId);
  const expectedPeriodCount = Object.keys(expectedPeriods[gradeId]).length;
  const expectedTopicCount = periods.reduce((sum, period) => sum + period.topics.length, 0);
  if (data.periods.length !== expectedPeriodCount) fail(`${gradeId}/periods.json must have ${expectedPeriodCount} periods`);
  if (data.topics.length !== expectedTopicCount) fail(`${gradeId}/topics.json must have ${expectedTopicCount} topics`);

  const curriculumTopicIds = new Set(periods.flatMap((period) => period.topics.map((topic) => topic.id)));
  for (const topic of data.topics) {
    if (!curriculumTopicIds.has(topic.id)) fail(`topic content ${topic.id} not in curriculum`);
    const period = periods.find((item) => item.id === topic.periodId);
    if (!period?.topics.some((item) => item.id === topic.id)) fail(`topic ${topic.id} period mismatch`);
    if (!topic.sections?.length) fail(`topic ${topic.id} has no study sections`);
    if (!topic.keyPoints?.length) fail(`topic ${topic.id} has no key points`);
  }
  for (const id of curriculumTopicIds) {
    if (!data.topics.some((topic) => topic.id === id)) fail(`missing study notes for ${id}`);
  }
  for (const period of periods) {
    const content = data.periods.find((item) => item.id === period.id);
    if (!content) fail(`missing period content for ${period.id}`);
    else if (!content.mapId) fail(`period ${period.id} missing mapId`);
  }

  const sectionIds = new Map(data.topics.map((topic) => [topic.id, new Set(topic.sections.map((section) => section.id))]));
  const periodIds = new Set(periods.map((period) => period.id));

  for (const figure of data.figures) {
    // A second profile for the same person can reuse the name without its period label.
    const source = figure.audioId ? data.figures.find((f) => f.id === figure.audioId) : figure;
    if (!source || source.audioId || source.jyutping !== figure.jyutping || source.pinyin !== figure.pinyin
        || !figure.name['zh-HK'].startsWith(source.name['zh-HK'])) {
      fail(`invalid shared pronunciation for ${figure.id}`);
    } else {
      validateReading(figure, source.name['zh-HK'], `figures/${source.id}`);
    }
    if (!periodIds.has(figure.periodId)) fail(`figure ${figure.id} unknown period`);
    for (const topicId of figure.topicIds) {
      if (!curriculumTopicIds.has(topicId)) fail(`figure ${figure.id} unknown topic ${topicId}`);
    }
  }
  for (const term of data.glossary) {
    if (!periodIds.has(term.periodId)) fail(`glossary ${term.id} unknown period`);
    for (const topicId of term.topicIds || []) {
      if (!curriculumTopicIds.has(topicId)) fail(`glossary ${term.id} unknown topic ${topicId}`);
    }
  }
  for (const [index, event] of data.timeline.entries()) {
    const previous = data.timeline[index - 1];
    if (!Number.isInteger(event.year) || (event.month !== undefined &&
        (!Number.isInteger(event.month) || event.month < 1 || event.month > 12))) fail(`invalid date for ${event.id}`);
    if (event.day !== undefined && (!event.month || !Number.isInteger(event.day) || event.day < 1 ||
        event.day > new Date(Date.UTC(event.year, event.month, 0)).getUTCDate())) fail(`invalid day for ${event.id}`);
    if (previous && compareDates(previous, event) > 0) {
      fail(`timeline out of order at ${event.id}`);
    }
    for (const key of ['yearLabel', 'era', 'title', 'background', 'detail']) {
      if (!isLocalized(event[key])) fail(`missing ${key} for ${event.id}`);
    }
    if (!['core', 'supplement', 'extension'].includes(event.level)) fail(`invalid study level for ${event.id}`);
    if (!sectionIds.get(event.topicId)?.has(event.noteAnchor)
        || !data.topics.some((t) => t.id === event.topicId && t.periodId === event.periodId)) {
      fail(`invalid timeline lesson link for ${event.id}`);
    }
    if (!periodIds.has(event.periodId)) fail(`timeline ${event.id} unknown period`);
    if (!['political', 'cultural', 'hongkong'].includes(event.strand)) fail(`timeline ${event.id} bad strand`);
  }
  for (const id of curriculumTopicIds) {
    for (const sectionId of sectionIds.get(id) ?? []) {
      if (!data.timeline.some((event) => event.topicId === id && event.noteAnchor === sectionId)) {
        fail(`missing timeline event for ${id}/${sectionId}`);
      }
    }
  }

  const visualIds = new Set(data.visuals.map((visual) => visual.topicId));
  if (data.visuals.length !== expectedTopicCount || [...curriculumTopicIds].some((id) => !visualIds.has(id))) {
    fail(`${gradeId} needs one map and photo study per topic`);
  }

  const tables = new Map(data.tables.map((table) => [table.topicId, table]));
  if (data.tables.length !== expectedTopicCount) fail(`${gradeId} needs one table per topic`);
  for (const id of curriculumTopicIds) {
    const table = tables.get(id);
    if (!table || !sectionIds.get(id)?.has(table.section) || !isLocalized(table.title) || !isLocalized(table.detail)
      || table.headers.length !== 3 || !table.headers.every(isLocalized) || table.rows.length !== 3
      || !table.rows.every((row) => row.length === table.headers.length && row.every(isLocalized))) {
      fail(`invalid study table for ${id}`);
    }
  }

  const questions = new Map(data.quizzes.questions.map((question) => [question.id, question]));
  for (const question of data.quizzes.questions) {
    if (!curriculumTopicIds.has(question.topicId)) fail(`quiz ${question.id} unknown topicId`);
    if (!periodIds.has(question.periodId)) fail(`quiz ${question.id} unknown periodId`);
    if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.options.length) {
      fail(`quiz ${question.id} invalid answer index`);
    }
    if (!sectionIds.get(question.topicId)?.has(question.noteAnchor)) {
      fail(`quiz ${question.id} noteAnchor ${question.noteAnchor} missing`);
    }
  }
  for (const set of data.quizzes.sets) {
    for (const id of set.questionIds) {
      if (!questions.has(id)) fail(`quiz set ${set.id} unknown question ${id}`);
    }
  }
  for (const topicId of curriculumTopicIds) {
    if (!data.quizzes.sets.some((set) => set.id === `topic-${topicId}`)) fail(`missing topic quiz ${topicId}`);
  }
  for (const period of periods) {
    if (!data.quizzes.sets.some((set) => set.id === `period-${period.id}`)) fail(`missing period quiz ${period.id}`);
  }
  if (!data.quizzes.sets.some((set) => set.id === `${gradeId}-mixed` && set.kind === gradeId)) {
    fail(`missing mixed quiz ${gradeId}-mixed`);
  }
}

validateGrade('s1');
validateGrade('s2');
validateGrade('s3');

for (const name of ['孔子', '勾踐', '蘇秦', '荊軻']) {
  if (!grades.s1.figures.some((figure) => figure.name['zh-HK'] === name && figure.extended)) {
    fail(`extended case-study figure missing: ${name}`);
  }
}

// Term IDs and links are shared across grades. A later lesson can revisit an earlier term.
const glossary = Object.values(grades).flatMap((grade) => grade.glossary);
const allTopics = Object.values(grades).flatMap((grade) => grade.topics);
const glossaryIds = new Set(glossary.map((term) => term.id));
if (glossaryIds.size !== glossary.length) fail('duplicate glossary ID');
for (const term of glossary) {
  if (!/^[a-z0-9-]+$/.test(term.id) || !term.topicIds.length) fail(`invalid glossary entry ${term.id}`);
  for (const key of ['term', 'short', 'definition', 'example']) {
    if (!isLocalized(term[key])) fail(`missing ${key} for ${term.id}`);
  }
  // Read the resolution number in 第 2758 號決議 in full.
  validateReading(term, term.term['zh-HK'].replace('2758', '二千七百五十八'), term.id);
  for (const id of term.topicIds) {
    const topic = allTopics.find((topic) => topic.id === id);
    const section = topic?.sections.find((section) => section.id === term.noteAnchor);
    if (topic?.periodId !== term.periodId || !section?.terms?.[term.id]) {
      fail(`glossary entry ${term.id} must link back to a section explaining it in ${id}`);
    }
  }
}

const quizPassages = new Map(Object.values(grades).flatMap(({ quizzes }) =>
  quizzes.questions.filter(q => q.source).map(q => [q.id, q])));
const sourceBooks = new Map(['sources', 'seminar-sources', 'witnesses'].map(name =>
  [name, readJson(`src/data/dse/${name}.json`)]));

function checkRequirements(topic) {
  const paragraphs = topic.sections.flatMap(section => section.body);
  const points = [...paragraphs, ...topic.keyPoints].flatMap(p => p.point ? [p.point] : []);
  const outline = curriculum.periods.find(p => p.id === topic.periodId)?.topics.find(t => t.id === topic.id);
  if (!outline || !points.length || !Number.isInteger(topic.frameworkPage) || topic.frameworkPage < 1) {
    return fail(`incomplete curriculum references in ${topic.id}`);
  }
  const ids = new Set(points.map(p => p.id));
  if (ids.size !== points.length) fail(`duplicate study point in ${topic.id}`);
  for (const point of points) {
    if (!/^[a-z0-9-]+$/.test(point.id ?? '') || !isLocalized(point.phrase) || !isLocalized(point.heading)) {
      return fail(`invalid study point in ${topic.id}`);
    }
  }
  for (const elective of outline.electives ?? []) {
    if (!ids.has(topic.electiveLinks?.[elective.id])) fail(`missing elective target for ${elective.id}`);
  }
  if (!Object.keys(topic.reviewLinks ?? {}).length) fail(`missing review links in ${topic.id}`);
  for (const [id, phrase] of Object.entries(topic.reviewLinks ?? {})) {
    if (!isLocalized(phrase) || !paragraphs.some(p => p.point?.id === id)) fail(`invalid review link ${id} in ${topic.id}`);
  }
  // Two Hong Kong outcomes are additional rows in the EDB framework.
  // Other local outcomes are already in the main expected learning content.
  const separateLocal = ['song-politics-economy', 'qing-multiethnic'].includes(topic.id);
  for (const locale of LOCALES) {
    try {
      const { requirements, extended, hongKong, keyPoints } = linkStudyGuide(topic, outline, locale);
      const rows = [...requirements, ...extended, ...hongKong];
      const linked = rows.flat().filter(p => p.id);
      if (linked.length !== ids.size || rows.some(row => !row.some(p => p.id))) {
        fail(`unlinked curriculum row or explanation in ${topic.id} (${locale})`);
      }
      const content = [...outline.expected, ...(outline.extended ?? []), ...(separateLocal ? [outline.hongKong] : [])];
      for (const [parts, text] of [[rows, content], [keyPoints, topic.keyPoints]]) {
        if (parts.length !== text.length || parts.some((row, i) => row.map(part => part.text).join('') !== text[i][locale])) {
          fail(`study links changed the text for ${topic.id} (${locale})`);
        }
      }
    } catch (error) {
      fail(error.message);
    }
  }
}

const juniorReadings = Object.assign({}, ...Object.values(grades).map(g => g.readings));
for (const topic of allTopics) {
  checkRequirements(topic);
  const passages = new Set();
  for (const section of topic.sections) {
    if (!section.body.some(p => p.point)) fail(`no curriculum target in ${section.id}`);
    for (const { evidence, subheading } of section.body) {
      if (subheading && !isLocalized(subheading)) fail(`missing subheading translation in ${section.id}`);
      if (!evidence) continue;
      const { sourceId, collection } = evidence;
      let passage = evidence;
      if (collection === 'quiz') {
        const q = quizPassages.get(sourceId);
        if (q?.topicId !== topic.id || q?.noteAnchor !== section.id) fail(`unrelated quiz source ${sourceId} in ${section.id}`);
        passage = q?.source;
      } else if (collection) {
        passage = sourceBooks.get(collection)?.[sourceId];
      }
      if (!passage) {
        fail(`missing source ${sourceId} in ${section.id}`);
        continue;
      }
      checkCitation(passage, section.id);
      if (passages.has(passage.original)) fail(`duplicate lesson passage in ${topic.id}`);
      passages.add(passage.original);
      if (collection && !isLocalized(evidence.reading ?? passage.reading)) fail(`missing source reading in ${section.id}`);
      if (!isLocalized(evidence.question) || !isLocalized(evidence.answer)) fail(`missing source question or answer in ${section.id}`);
    }
    const reference = section.caseStudy?.reference;
    if (reference && (!isLocalized(reference.label) || !isHttps(reference.url))) fail(`invalid case study reference in ${section.id}`);
    const refs = Object.entries(section.terms ?? {});
    if (!refs.length) fail(`missing glossary links in ${section.id}`);
    for (const [id, phrase] of refs) {
      if (!glossaryIds.has(id) || !isLocalized(phrase)) fail(`invalid term link ${id} in ${section.id}`);
    }
    for (const locale of LOCALES) {
      try {
        linkTerms(section, locale);
      } catch (error) {
        fail(error.message);
      }
    }
    for (const key of ['explanation', 'caseStudy']) {
      const reading = section[key];
      if (!isLocalized(reading?.title) || !Array.isArray(reading.paragraphs)
        || reading.paragraphs.length < 2 || !reading.paragraphs.every(isLocalized)) {
        fail(`incomplete ${key} in ${section.id}`);
      }
    }
    const pair = section.comparison;
    if (pair && (!isLocalized(pair.title) || pair.items.length !== 2
      || pair.items.some((item) => !isLocalized(item.label) || !isLocalized(item.text)))) {
      fail(`incomplete comparison in ${section.id}`);
    }
  }
  if (passages.has(juniorReadings[topic.id]?.source.original)) fail('repeated guided source in ' + topic.id);
  if (passages.size < 5) fail(`missing written source practice in ${topic.id}`);
}

// Check shared maps, practice sets and source studies.
const { figures } = grades.s1;
const timeline = Object.values(grades).flatMap((grade) => grade.timeline);
if (new Set(timeline.map((event) => event.id)).size !== timeline.length) fail('duplicate timeline ID');
if (timeline.length < 505) fail('incomplete S1–S3 timeline');
const timelineImageDir = 'public/images/timeline';
if (!existsSync(timelineImageDir)) fail('missing public/images/timeline');
else {
  const imageIds = new Set(timeline.map((event) => event.id));
  const imageFiles = readdirSync(timelineImageDir).filter((name) => name.endsWith('.jpg'));
  for (const event of timeline) {
    const path = `${timelineImageDir}/${event.id}.jpg`;
    if (!existsSync(path) || statSync(path).size === 0) fail(`missing timeline illustration ${event.id}`);
  }
  for (const name of imageFiles) {
    if (!imageIds.has(name.slice(0, -4))) fail(`orphan timeline illustration ${name}`);
  }
  if (imageFiles.length !== timeline.length) {
    fail(`timeline illustration count ${imageFiles.length} != ${timeline.length}`);
  }
}
const dynastyRuler = readJson('src/data/dynasty-ruler.json');
walkLocalized(dynastyRuler, 'dynasty-ruler');
const timelineByEventId = new Map(timeline.map((event) => [event.id, event]));
const regimeIds = new Set();
for (const regime of dynastyRuler.regimes ?? []) {
  if (!regime.id || regimeIds.has(regime.id)) fail(`duplicate or missing dynasty regime id ${regime.id}`);
  regimeIds.add(regime.id);
  if (![0, 1, 2].includes(regime.lane)) fail(`dynasty regime ${regime.id} has invalid lane`);
  if (!(regime.start < regime.end)) fail(`dynasty regime ${regime.id} has inverted span`);
  if (regime.startEvent) {
    const event = timelineByEventId.get(regime.startEvent);
    if (!event) fail(`dynasty regime ${regime.id} unknown start event ${regime.startEvent}`);
    else if (event.year !== regime.start) fail(`dynasty regime ${regime.id} start ${regime.start} != ${regime.startEvent} (${event.year})`);
  }
  if (regime.endEvent) {
    const event = timelineByEventId.get(regime.endEvent);
    if (!event) fail(`dynasty regime ${regime.id} unknown end event ${regime.endEvent}`);
    else if (event.year !== regime.end) fail(`dynasty regime ${regime.id} end ${regime.end} != ${regime.endEvent} (${event.year})`);
  }
}
for (const id of ['wei', 'shu-han', 'wu', 'eastern-jin', 'sixteen-kingdoms', 'southern-dynasties', 'northern-wei', 'northern-song', 'liao', 'western-xia', 'southern-song', 'jin', 'mongols', 'republic', 'anti-japanese-war', 'civil-war', 'prc']) {
  if (!regimeIds.has(id)) fail(`dynasty ruler missing parallel regime ${id}`);
}
const periods = Object.values(grades).flatMap((grade) => grade.periods);
const quizzes = {
  questions: Object.values(grades).flatMap((grade) => grade.quizzes.questions),
  sets: Object.values(grades).flatMap((grade) => grade.quizzes.sets),
};
const gradeForPeriod = new Map(curriculum.periods.map(({ id, grade }) => [id, grade]));
const curriculumTopicIds = new Set(s1.flatMap((period) => period.topics.map((topic) => topic.id)));
const localSources = readJson('src/data/s1/local-sources.json');
const atlas = Object.assign({}, ...Object.values(grades).map((grade) => grade.maps));
walkLocalized(localSources, 's1.localSources');
const sectionIds = new Map(allTopics.map((topic) => [topic.id, new Set(topic.sections.map((section) => section.id))]));
// A lesson and its map link to each other. Both ends must exist in every locale.
const mapped = new Map();
const pointTypes = ['capital', 'site', 'ceded', 'battle', 'region', 'water'];
const pathTypes = ['ties', 'canal', 'trade', 'shipping', 'move', 'flight', 'wall', 'rail', 'road', 'bridge', 'equator', 'river', 'lake', 'mountain'];
function checkDrawing({ base, points, paths }, topicId) {
  if (!existsSync(`public/maps/${base}.svg`)) fail(`map ${topicId} missing base ${base}`);
  if (!points.some((p) => ['capital', 'site', 'battle'].includes(p.type))) fail(`map ${topicId} needs a place to identify`);
  for (const { type, x, y, dx, dy, label } of points) {
    if (!isLocalized(label) || !pointTypes.includes(type)) fail(`map ${topicId} invalid point ${type}`);
    if (![x, y, dx, dy].every(Number.isFinite) || x < 0 || x > 400 || y < 0 || y > 310) fail(`map ${topicId} invalid coordinates`);
  }
  for (const { type, d } of paths) {
    if (!pathTypes.includes(type) || !d?.startsWith('M')) fail(`map ${topicId} invalid path ${type}`);
  }
}

function checkPhotoNotes(photo, id) {
  if (!photo.licenseUrl?.startsWith('https://') || photo.notes?.length !== 2
    || photo.notes.some(({ x, y, text }) => !isLocalized(text) || ![x, y].every((v) => Number.isFinite(v) && v > 0 && v < 100))) {
    fail(`invalid photo annotations or licence for ${id}`);
  }
}

function checkImage(image, id) {
  const { file, caption, credit, url, license, licenseUrl, width, height } = image;
  if (!existsSync(`public/${file}`) || !isLocalized(caption) || !credit || !url?.startsWith('https://')
    || !license || (license !== 'Public domain' && !licenseUrl?.startsWith('https://')) || !(width > 0 && height > 0)) {
    fail(`invalid image or credit for ${id}`);
  }
}

const usedPhotos = new Set(quizzes.questions.filter((q) => q.image).map((q) => q.image.url));
for (const { topicId, section, title, map, photo, question, answer } of Object.values(grades).flatMap((g) => g.visuals)) {
  if (!sectionIds.get(topicId)?.has(section) || ![title, question, answer].every(isLocalized)) {
    fail(`invalid map and photo study for ${topicId}`);
  }
  checkDrawing(map, topicId);
  if (map.notes.length !== 2 || !map.notes.every(isLocalized)
    || map.points.length < 2 || map.points.slice(0, 2).some((point) => point.type !== 'site')) {
    fail(`missing map markers or notes for ${topicId}`);
  }
  checkImage(photo, topicId);
  if (usedPhotos.has(photo.url)) fail(`duplicate lesson photograph for ${topicId}`);
  usedPhotos.add(photo.url);
  checkPhotoNotes(photo, topicId);
}

for (const period of periods) {
  const views = atlas[period.mapId];
  if (!views?.length) {
    fail(`missing atlas for ${period.id}`);
    continue;
  }
  for (const view of views) {
    const { topicId, section } = view;
    const key = view.id ?? topicId;
    if (!key || mapped.has(key)) fail(`invalid or duplicate map id ${key}`);
    mapped.set(key, view);
    if (!allTopics.some((topic) => topic.id === topicId && topic.periodId === period.id)) fail(`map ${topicId} in wrong period`);
    if (!sectionIds.get(topicId)?.has(section)) fail(`map ${topicId} links to missing section ${section}`);
    checkDrawing(view, key);
    if (view.reference && (!isLocalized(view.reference.label) || !view.reference.url?.startsWith('https://'))) {
      fail(`invalid map reference for ${key}`);
    }
    for (const key of ['label', 'title', 'era', 'reading', 'question', 'answer']) {
      if (!isLocalized(view[key])) fail(`map ${topicId} missing ${key}`);
    }
  }
}
for (const { id } of allTopics) {
  const views = [...mapped.values()].filter((view) => view.topicId === id);
  for (const key of [id, `detail-${id}`, `explore-${id}`, `focus-${id}`, `context-${id}`]) {
    if (mapped.get(key)?.topicId !== id) fail(`missing map ${key}`);
  }
  for (const key of [`focus-${id}`, `context-${id}`]) {
    if (!mapped.get(key)?.reference) fail(`missing historical reference for ${key}`);
  }
  if (new Set(views.map((view) => JSON.stringify([view.base, view.points]))).size !== views.length) {
    fail(`duplicate atlas views for ${id}`);
  }
}

for (const event of timeline) {
  if (event.mapId !== undefined && mapped.get(event.mapId)?.topicId !== event.topicId) {
    fail(`unrelated map for event ${event.id}`);
  }
}
const profiles = Object.values(grades).flatMap((g) => g.figures);
for (const { id } of allTopics) {
  if (profiles.filter((person) => person.topicIds.includes(id)).length < 3) fail(`missing profiles for ${id}`);
}
if (new Set(profiles.map((f) => f.id)).size !== profiles.length) fail('duplicate figure ID');
for (const figure of profiles) {
  if (figure.noteAnchor && !sectionIds.get(figure.topicIds[0])?.has(figure.noteAnchor)) {
    fail(`unrelated section for ${figure.id}`);
  }
  if ((figure.question || figure.answer) && ![figure.question, figure.answer].every(isLocalized)) {
    fail(`incomplete profile question for ${figure.id}`);
  }
  if (figure.portrait) {
    const { file, width, height, alt } = figure.portrait;
    if (!file?.startsWith('images/figures/') || !existsSync(`public/${file}`)) {
      fail(`missing figure portrait for ${figure.id}: ${file}`);
    }
    if (!(width > 0 && height > 0)) fail(`invalid figure portrait size for ${figure.id}`);
    if (!isLocalized(alt)) fail(`incomplete figure portrait alt for ${figure.id}`);
  }
}
const periodIds = new Set(s1.map((period) => period.id));

for (const figure of figures) {
  if (!sectionIds.get(figure.topicIds[0])?.has(figure.noteAnchor)) fail(`invalid figure note for ${figure.id}`);
  if (!isLocalized(figure.question) || !isLocalized(figure.answer)) fail(`missing figure question for ${figure.id}`);
  if (!periodIds.has(figure.periodId)) fail(`figure ${figure.id} unknown period`);
  for (const topicId of figure.topicIds) {
    if (!curriculumTopicIds.has(topicId)) fail(`figure ${figure.id} unknown topic ${topicId}`);
  }
}
function isHttps(url) {
  return URL.canParse(url) && new URL(url).protocol === 'https:';
}
function checkSource(source, id) {
  checkCitation(source, id);
  if (!isLocalized(source.reading)) fail(`${id} missing reading`);
}
function checkCitation(source, id) {
  if (!isLocalized(source.citation)) fail(`${id} missing citation`);
  if (!source.original?.trim() || !isHttps(source.url)) {
    fail(`${id} missing original text or HTTPS source link`);
  }
}
for (const [id, study] of Object.entries(localSources)) {
  if (!curriculumTopicIds.has(id) || study.passages.length < 2) fail(`invalid source comparison for ${id}`);
  for (const source of study.passages) checkSource(source, id);
}

const eventById = new Map(timeline.map((event) => [event.id, event]));
for (const [grade, { topics, readings }] of Object.entries(grades)) {
  if (Object.keys(readings).length !== topics.length) fail(grade + ' needs one reading per lesson');
  for (const { id, sections } of topics) {
    const chapter = readings[id];
    if (!chapter) {
      fail('missing junior reading for ' + id);
      continue;
    }
    const { overview, leads, source, maps, milestones, headers, rows, summary } = chapter;
    if (![overview, summary].every(list => list.length === 2 && list.every(isLocalized))
        || Object.keys(leads).length !== sections.length || sections.some(s => !isLocalized(leads[s.id]))) {
      fail('incomplete overview, section introductions or summary in ' + id);
    }
    if (headers.length !== 3 || !headers.every(isLocalized) || rows.length !== 3
        || rows.some(row => row.length !== headers.length || !row.every(isLocalized))) {
      fail('invalid junior summary table in ' + id);
    }
    checkSource(source, id);
    for (const task of [source, maps]) {
      if (!sectionIds.get(id).has(task.section) || !isLocalized(task.question) || !isLocalized(task.answer)) {
        fail('missing or misplaced guided question in ' + id);
      }
    }
    if (maps.pair.length !== 2 || new Set(maps.pair.map(item => item.map)).size !== 2) {
      fail('need two different maps in ' + id);
    }
    for (const { map, pins } of maps.pair) {
      const sheet = mapped.get(map);
      if (sheet?.topicId !== id || pins.length !== 2 || new Set(pins.map(p => p.point)).size !== 2
          || pins.some(({ point, x, y, text }) => !Number.isInteger(point)
            || !['capital', 'site', 'ceded', 'battle'].includes(sheet.points[point]?.type)
            || ![x, y].every(Number.isFinite) || x < 14 || x > 386 || y < 14 || y > 296 || !isLocalized(text))) {
        fail('invalid map or annotation in ' + id + ' / ' + map);
      }
    }
    const dates = milestones.map(key => eventById.get(key));
    if (dates.length < 4 || dates.length > 6 || new Set(milestones).size !== dates.length
        || dates.some(event => event?.topicId !== id || event.level === 'extension')
        || dates.some((event, i) => i > 0 && compareDates(dates[i - 1], event) > 0)) {
      fail('invalid junior key dates in ' + id);
    }
  }
}

function checkTimelineQuestion(question, chapter) {
  const { skill, eventIds } = question.timeline;
  const events = eventIds.map((id) => eventById.get(id));
  const sizes = chapter ? { sequence: 3, earliest: 4, latest: 4 } : { sequence: 3, connection: 2 };
  const inScope = chapter ? eventIds.every(id => chapter.events.includes(id))
    : events.every(e => e?.periodId === question.periodId) && events.some(e => e?.topicId === question.topicId);
  if (events.length !== sizes[skill] || new Set(eventIds).size !== events.length || !inScope || events.some(e => !e)) {
    fail(`invalid timeline events for ${question.id}`);
    return;
  }
  if (skill === 'connection') return;
  const ordered = [...events].sort(compareDates);
  for (let i = 1; i < ordered.length; i++) {
    const a = ordered[i - 1], b = ordered[i];
    if (!datesAreDistinct(a, b)) fail(`ambiguous dates in ${question.id}`);
  }
  if (skill !== 'sequence') {
    const target = skill === 'earliest' ? ordered[0] : ordered.at(-1);
    for (const locale of LOCALES) {
      const options = question.options.map(o => o[locale]);
      if (options[question.answer] !== target.title[locale] || events.some(e => !options.includes(e.title[locale]))) {
        fail(`invalid ${locale} chronological comparison in ${question.id}`);
      }
    }
    return;
  }
  const correct = ordered.map((e) => events.indexOf(e) + 1).join(' → ');
  for (const locale of LOCALES) {
    const options = question.options.map((option) => option[locale]);
    if (options[question.answer] !== correct || options.some((option) => option.split(' → ').sort().join(',') !== '1,2,3')) {
      fail(`invalid ${locale} sequence in ${question.id}`);
    }
  }
}

const questions = new Map(quizzes.questions.map((question) => [question.id, question]));
if (questions.size !== quizzes.questions.length) fail('duplicate quiz question ids');
for (const [key, view] of mapped) {
  if (!timeline.some((event) => event.mapId === key && event.topicId === view.topicId)) {
    fail(`missing timeline connection for ${key}`);
  }
  const question = questions.get(`q-map-${key}`);
  if (question?.map !== (view.id ?? true) || question?.topicId !== view.topicId) {
    fail(`missing matching atlas question for ${key}`);
  }
}
const quizSets = new Map(quizzes.sets.map((set) => [set.id, set]));
if (quizSets.size !== quizzes.sets.length || quizSets.has('missed')) fail('duplicate or reserved quiz set id');
for (const question of quizzes.questions) {
  const required = [`topic-${question.topicId}`, `period-${question.periodId}`];
  if (!isLocalized(question.stem) || !isLocalized(question.explanation)) fail(`incomplete question ${question.id}`);
  if (question.options.length < 2 || !question.options.every(isLocalized)) fail(`invalid choices for ${question.id}`);
  for (const locale of LOCALES) {
    if (new Set(question.options.map((option) => option[locale])).size !== question.options.length) {
      fail(`duplicate ${locale} choice in ${question.id}`);
    }
  }
  if (question.timeline) {
    checkTimelineQuestion(question);
    required.push(`${gradeForPeriod.get(question.periodId)}-timeline`);
  }
  if (question.source) {
    checkSource(question.source, question.id);
    const { phrase, original, hint } = question.source;
    if (!phrase || !original?.includes(phrase) || !isLocalized(hint)) fail(`invalid word note for ${question.id}`);
    required.push(`${gradeForPeriod.get(question.periodId)}-sources`);
  }
  if (question.map) {
    const key = question.map === true ? question.topicId : question.map;
    if (mapped.get(key)?.topicId !== question.topicId) fail(`invalid quiz map for ${question.id}`);
    required.push(`${gradeForPeriod.get(question.periodId)}-maps`);
  }
  if (question.imageFrom) {
    const companion = questions.get(question.imageFrom);
    if (question.image || !companion?.image || companion.topicId !== question.topicId) {
      fail(`invalid companion image for ${question.id}`);
    }
    required.push(`${gradeForPeriod.get(question.periodId)}-pictures`);
  }
  if (question.image) {
    checkImage(question.image, question.id);
    if (question.image.notes) checkPhotoNotes(question.image, question.id);
    required.push(`${gradeForPeriod.get(question.periodId)}-pictures`);
  }
  for (const setId of required) {
    if (!quizSets.get(setId)?.questionIds.includes(question.id)) fail(`${question.id} missing from ${setId}`);
  }
}
for (const set of quizzes.sets) {
  if (!set.questionIds.length || new Set(set.questionIds).size !== set.questionIds.length) fail(`invalid question list for ${set.id}`);
  for (const id of set.questionIds) {
    const question = questions.get(id);
    if (!question) fail(`quiz set ${set.id} unknown question ${id}`);
    else if (set.id.endsWith('-timeline') && (!question.timeline || gradeForPeriod.get(question.periodId) !== set.kind)) {
      fail(`unrelated question ${id} in ${set.id}`);
    }
    else if ((set.periodId && set.periodId !== question.periodId) || (set.topicId && set.topicId !== question.topicId)) {
      fail(`question ${id} does not belong in ${set.id}`);
    }
  }
}
const practiceSkills = { comparisons: ['compare', 'contrast'], causes: ['cause', 'effect'] };
for (const [grade, data] of Object.entries(grades)) {
  for (const [kind, skills] of Object.entries(practiceSkills)) {
    const set = quizSets.get(`${grade}-${kind}`);
    const expected = data.topics.flatMap((topic) => skills.map((skill) => `q-${skill}-${topic.id}`));
    if (set?.kind !== grade || set.questionIds.length !== expected.length ||
        expected.some((id) => !set.questionIds.includes(id))) {
      fail(`incomplete ${grade} ${kind} practice set`);
    }
  }
}
for (const { id: topicId } of allTopics) {
  const ids = quizSets.get(`topic-${topicId}`)?.questionIds ?? [];
  const lesson = ids.map((id) => questions.get(id)).filter(Boolean);
  if (lesson.length < 25 || lesson.some((q) => q.options.length !== 4)) {
    fail(`${topicId} needs at least 25 four-choice questions`);
  }
  for (const view of mapped.values()) {
    if (view.topicId === topicId && !ids.includes(`q-map-${view.id ?? topicId}`)) {
      fail(`lesson quiz missing map ${view.id ?? topicId}`);
    }
  }
  for (const locale of LOCALES) {
    const stems = lesson.map((q) => q.stem[locale].trim());
    if (new Set(stems).size !== lesson.length) fail(`duplicate ${locale} question in ${topicId}`);
  }
  for (const skill of ['sequence', 'connection']) {
    if (!lesson.some((q) => q.timeline?.skill === skill)) fail(`missing ${skill} practice for ${topicId}`);
  }
  for (const skill of Object.values(practiceSkills).flat()) {
    if (!ids.includes(`q-${skill}-${topicId}`)) fail(`missing ${skill} question for ${topicId}`);
  }
  if (curriculumTopicIds.has(topicId) && !ids.includes(`q-test-claim-${topicId}`)) {
    fail(`missing S1 evidence question for ${topicId}`);
  }
  const passages = lesson.flatMap((q) => q.source ? [q.source] : []);
  const originals = passages.map((s) => s.original.replace(/[\s\p{P}]/gu, ''));
  if (new Set(originals).size < 3 || new Set(passages.map((s) => s.url)).size < 2) {
    fail(`needs three different passages from at least two texts in ${topicId}`);
  }
  const pictures = lesson.flatMap((q) => q.image ? [q.image] : []);
  if (new Set(pictures.map((p) => p.file)).size < 4 || new Set(pictures.map((p) => p.url)).size < 4) {
    fail(`needs four different pictures in ${topicId}`);
  }
  if (pictures.filter((p) => p.notes).length < 2) fail(`missing annotated photos in ${topicId}`);
  if (!questions.get(`q-scene-${topicId}`)?.image) fail(`missing second picture for ${topicId}`);
  if (questions.get(`q-map-detail-${topicId}`)?.map !== `detail-${topicId}`) fail(`missing second map question for ${topicId}`);
  if (questions.get(`q-map-explore-${topicId}`)?.map !== `explore-${topicId}`) fail(`missing third map question for ${topicId}`);
  if (!questions.get(`q-photo-${topicId}`)?.image) fail(`missing picture question for ${topicId}`);
  if (!questions.has(`q-evidence-${topicId}`)) fail(`missing evidence question for ${topicId}`);
  if (!questions.get(`q-map-${topicId}`)?.map) fail(`missing map question for ${topicId}`);
}
for (const topicId of curriculumTopicIds) {
  if (!quizzes.sets.some((set) => set.id === `topic-${topicId}`)) fail(`missing topic quiz ${topicId}`);
}

const requiredUi = ['navS1', 'navS2', 'navS3', 'navTimeline', 'navEvents', 'navFigures', 'navComics', 'navGlossary', 'navSimulations', 'navRevision', 'checkAnswer', 'reset', 'retryMissed', 'clearProgress', 'filterGrade', 'startS2', 'startS3'];
for (const key of requiredUi) {
  if (!isLocalized(ui[key])) fail(`UI key ${key} incomplete`);
}
if (ui.navS2['zh-HK'].includes('即將推出') || ui.navS3['en'].includes('Coming Soon')) {
  fail('S2/S3 nav must not be marked coming soon');
}

const astroFiles = walkFiles('src').filter((path) => path.endsWith('.astro') || path.endsWith('.ts'));
for (const file of astroFiles) {
  const text = readFileSync(file, 'utf8');
  const matches = text.matchAll(/uiText\('([^']+)'/g);
  for (const match of matches) {
    if (!ui[match[1]]) fail(`${file} uses missing UI key ${match[1]}`);
  }
}

// Each written enquiry draws all three sources from its own lesson.
const enquiries = readJson('src/data/enquiries.json');
const senior = readJson('src/data/senior.json');
const synthesis = readJson('src/data/synthesis.json');
const studyLabels = readJson('src/data/study-labels.json');
if (!Object.values(studyLabels).every(isLocalized)) fail('missing study translation');
if (enquiries.length !== allTopics.length) fail('expected one written set per lesson');
for (const { id } of allTopics) {
  if (enquiries.filter((s) => s.topic === id).length !== 1) fail('missing or duplicate written set for ' + id);
  if (senior.filter((u) => u.grade !== 's6' && u.topics.includes(id)).length !== 1) fail('missing or ambiguous senior link for ' + id);
}
function checkParts(parts, lengths, id) {
  if (parts.length !== lengths.length) fail('incorrect number of parts in ' + id);
  parts.forEach(({ prompt, points, criteria }, i) => {
    if (points.length !== lengths[i] || criteria.length !== lengths[i] ||
        ![prompt, ...points, ...criteria].every(isLocalized)) fail('incomplete answer or scheme for ' + id + '/' + i);
  });
}
for (const { topic, title, caption, map, picture, text, parts } of enquiries) {
  const a = questions.get(picture);
  const c = questions.get(text);
  if (!isLocalized(caption) || !isLocalized(title) || !a?.image || a.topicId !== topic || mapped.get(map)?.topicId !== topic ||
      !c?.source || c.topicId !== topic) fail('invalid source set for ' + topic);
  checkParts(parts, [2, 2, 3], topic);
}
checkParts(synthesis, [4, 4], 'cross-period paper');
if (new Set(senior.map((u) => u.id)).size !== senior.length) fail('duplicate senior unit id');
for (const [stage, count] of Object.entries({ s4: 4, s5: 3, s6: 6 })) {
  if (senior.filter((u) => u.grade === stage).length !== count) fail('unexpected unit count for ' + stage);
}
for (const u of senior) {
  if (!u.id.startsWith(u.grade + '-') || !u.topics.length || u.topics.some((t) => !enquiries.some((s) => s.topic === t))
    || u.paragraphs.length < 2 || u.criteria.length !== 3
    || ![u.title, u.question, ...u.paragraphs, u.task, u.guide, u.model, ...u.criteria].every(isLocalized)) {
    fail('invalid senior reading ' + u.id);
  }
}


const comicIds = new Set();
const comicTails = new Set(['left', 'right', 'top', 'bottom']);
const figureIds = new Set(Object.values(grades).flatMap((grade) => grade.figures.map((figure) => figure.id)));
const timelineIds = new Set(timeline.map((event) => event.id));
function validPlace(place, path) {
  if (!place || ![place.x, place.y].every((value) => Number.isFinite(value) && value >= 0 && value <= 100)) {
    fail(`invalid comic overlay position at ${path}`);
    return;
  }
  if (place.w !== undefined && !(Number.isFinite(place.w) && place.w > 0 && place.w <= 100)) {
    fail(`invalid comic overlay width at ${path}`);
  }
}
for (const grade of ['s1', 's2', 's3']) {
  if (!Array.isArray(grades[grade].comics)) {
    fail(`${grade}/comics.json must be an array`);
    continue;
  }
  const topicIds = new Set(curriculum.periods.filter((period) => period.grade === grade).flatMap((period) => period.topics.map((topic) => topic.id)));
  const sections = new Map(grades[grade].topics.map((topic) => [topic.id, new Set(topic.sections.map((section) => section.id))]));
  for (const comic of grades[grade].comics) {
    if (!comic?.id || !/^[a-z0-9-]+$/.test(comic.id) || comicIds.has(comic.id)) fail(`invalid or duplicate comic id ${comic?.id}`);
    comicIds.add(comic.id);
    if (comic.grade !== grade) fail(`comic ${comic.id} grade mismatch`);
    if (!topicIds.has(comic.topicId) || !curriculum.periods.some((period) => period.id === comic.periodId && period.topics.some((topic) => topic.id === comic.topicId))) {
      fail(`comic ${comic.id} unknown topic or period`);
    }
    if (!sections.get(comic.topicId)?.has(comic.section)) fail(`comic ${comic.id} unknown section ${comic.section}`);
    if (!isLocalized(comic.title)) fail(`comic ${comic.id} missing title`);
    if (comic.lead && !isLocalized(comic.lead)) fail(`comic ${comic.id} incomplete lead`);
    if (comic.timelineEventId && !timelineIds.has(comic.timelineEventId)) fail(`comic ${comic.id} unknown timeline event`);
    if (!Array.isArray(comic.panels) || comic.panels.length < 1) fail(`comic ${comic.id} needs panels`);
    const panelIds = new Set();
    for (const [index, panel] of (comic.panels ?? []).entries()) {
      const path = `${comic.id}[${index}]`;
      if (!panel?.id || panelIds.has(panel.id)) fail(`invalid panel id in ${path}`);
      panelIds.add(panel.id);
      if (!panel.image?.startsWith('images/comics/') || !existsSync(`public/${panel.image}`)) fail(`missing comic image for ${path}: ${panel.image}`);
      if (!(panel.width > 0 && panel.height > 0)) fail(`invalid comic image size for ${path}`);
      for (const key of ['alt', 'narration']) {
        if (!isLocalized(panel[key])) fail(`comic ${path} missing ${key}`);
      }
      if (!isLocalized(panel.caption?.title) || !isLocalized(panel.caption?.text)) fail(`comic ${path} incomplete caption`);
      for (const plate of panel.nameplates ?? []) {
        if (!isLocalized(plate.name) || !isLocalized(plate.role)) fail(`comic ${path} incomplete nameplate`);
        if (plate.figureId && !figureIds.has(plate.figureId)) fail(`comic ${path} unknown figure ${plate.figureId}`);
        if (plate.figureId) {
          const figure = profiles.find((person) => person.id === plate.figureId);
          if (figure && figure.name['zh-HK'] !== plate.name['zh-HK']) {
            fail(`comic ${path} nameplate ${plate.figureId} does not match the figure name`);
          }
        }
      }
      for (const bubble of panel.bubbles ?? []) {
        if (!isLocalized(bubble.text)) fail(`comic ${path} incomplete speech bubble`);
        for (const locale of ['zh-HK', 'zh-CN']) {
          const source = bubble.text?.[locale] ?? '';
          const display = verticalizeComicSpeech(source);
          if (display.length !== source.length) fail(`comic ${path} ${locale} vertical speech mapping changed length`);
          if (hasHorizontalEllipsis(source)) {
            const ellipsis = splitVerticalComicSpeech(source).filter((part) => part.type === 'ellipsis');
            if (!ellipsis.length || ellipsis.some((part) => part.dots !== 3 && part.dots !== 6)) {
              fail(`comic ${path} ${locale} ellipsis was not split into 3-dot or 6-dot vertical marks`);
            }
            if (source.includes('……') && !ellipsis.some((part) => part.dots === 6)) {
              fail(`comic ${path} ${locale} double ellipsis must render as six vertical dots`);
            }
          }
        }
      }
      for (const script of ['chinese', 'english']) {
        const layout = panel.layout?.[script];
        if (!layout) {
          fail(`comic ${path} missing ${script} layout`);
          continue;
        }
        if (panel.narration && !layout.narration) fail(`comic ${path} missing ${script} narration box`);
        if (layout.narration) validPlace(layout.narration, `${path}.${script}.narration`);
        if ((layout.nameplates?.length ?? 0) !== (panel.nameplates?.length ?? 0)) fail(`comic ${path} ${script} nameplate layout mismatch`);
        if ((layout.bubbles?.length ?? 0) !== (panel.bubbles?.length ?? 0)) fail(`comic ${path} ${script} bubble layout mismatch`);
        for (const [i, place] of (layout.nameplates ?? []).entries()) validPlace(place, `${path}.${script}.nameplates[${i}]`);
        for (const [i, place] of (layout.bubbles ?? []).entries()) {
          validPlace(place, `${path}.${script}.bubbles[${i}]`);
          if (!comicTails.has(place.tail)) fail(`comic ${path} ${script} bubble ${i} needs a tail direction`);
          if (place.breakAt !== undefined) {
            const text = panel.bubbles?.[i]?.text;
            const lengths = ['zh-HK', 'zh-CN'].map((locale) => text?.[locale]?.length ?? 0);
            if (script !== 'chinese' || !Number.isInteger(place.breakAt) || place.breakAt < 1 || lengths.some((length) => place.breakAt >= length) || lengths[0] !== lengths[1]) {
              fail(`comic ${path} ${script} bubble ${i} has an invalid column break`);
            }
          }
        }
      }
      if (panel.faceZones !== undefined) {
        if (!Array.isArray(panel.faceZones)) {
          fail(`comic ${path} faceZones must be an array`);
        } else {
          for (const [i, zone] of panel.faceZones.entries()) {
            const validNum = (n) => typeof n === 'number' && Number.isFinite(n);
            if (
              !zone
              || !validNum(zone.x) || !validNum(zone.y) || !validNum(zone.w) || !validNum(zone.h)
              || zone.x < 0 || zone.x >= 100
              || zone.y < 0 || zone.y >= 100
              || zone.w <= 0 || zone.x + zone.w > 100
              || zone.h <= 0 || zone.y + zone.h > 100
            ) {
              fail(`comic ${path} faceZones[${i}] has invalid bounds`);
            }
            if (zone.label !== undefined && (typeof zone.label !== 'string' || zone.label.trim() === '')) {
              fail(`comic ${path} faceZones[${i}] label must be a non-empty string`);
            }
          }
        }
      }
      if ((panel.bubbles?.length ?? 0) > 0 && (!Array.isArray(panel.faceZones) || panel.faceZones.length === 0)) {
        fail(`comic ${path} has speech bubbles and must declare faceZones`);
      }
    }
  }
}
const comicStrip = readFileSync('src/components/ComicStrip.astro', 'utf8');
if (!comicStrip.includes("from '../lib/comic-speech.mjs'") || !comicStrip.includes('splitVerticalComicSpeech')) {
  fail('ComicStrip must split Chinese speech so vertical ellipsis can be drawn as dots');
}
if (!comicStrip.includes('class="v-ellipsis"') || !comicStrip.includes('data-dots')) {
  fail('ComicStrip must draw vertical omission dots with the v-ellipsis mark');
}
if (comicStrip.includes('\uFE19') || comicStrip.includes('︙')) {
  fail('ComicStrip must not substitute U+FE19 presentation ellipsis glyphs');
}
if (!/\.bubble-zh\s*\{[^}]*writing-mode:\s*horizontal-tb;/s.test(comicStrip)
    || !comicStrip.includes('zh-glyph')
    || !/\.bubble-zh p\s*\{[^}]*flex-direction:\s*row-reverse;/s.test(comicStrip)
    || !/\.bubble-zh \.zh-col\s*\{[^}]*flex-direction:\s*column;/s.test(comicStrip)) {
  fail('Chinese comic bubbles must stack horizontal glyphs in right-to-left columns');
}
if (/\.bubble-zh\s*\{[^}]*writing-mode:\s*vertical-rl;/s.test(comicStrip)) {
  fail('Chinese comic bubbles must not use vertical-rl, which drops 一 and punctuation in Chromium fallback fonts');
}
if (!comicStrip.includes('centerComicPunctuation') || !/\.bubble-zh \.zh-punct\s*\{[^}]*text-align:\s*center;/s.test(comicStrip)) {
  fail('Chinese comic punctuation must be centered on the column ink axis');
}
if (!/\.plate-zh\s*\{[^}]*writing-mode:\s*vertical-rl;[^}]*text-orientation:\s*mixed;/s.test(comicStrip)) {
  fail('Chinese comic nameplates must use vertical-rl with mixed text orientation');
}
if (!/\.nameplate\s*\{[^}]*display:\s*inline-flex;[^}]*height:\s*auto;/s.test(comicStrip)
    || !/\.plate-zh\s*\{[^}]*height:\s*auto;/s.test(comicStrip)) {
  fail('Comic nameplates must grow with their text instead of clipping longer names');
}
if (!/\.plate-zh\s*\{[^}]*font-family:[^}]*Droid Sans Fallback/s.test(comicStrip)
    || !/\.plate-zh\s*\{[^}]*font-family:[^}]*PingFang HK/s.test(comicStrip)) {
  fail('Chinese comic nameplates must use a CJK font stack that keeps vertical glyphs centered');
}
if (/\.bubble-zh\s*\{[^}]*text-orientation:\s*upright;/s.test(comicStrip) || /\.plate-zh\s*\{[^}]*text-orientation:\s*upright;/s.test(comicStrip)) {
  fail('Chinese comic overlays must not use text-orientation: upright');
}
if (splitVerticalComicSpeech('撤軍北還……江南未可輕取。').find((part) => part.type === 'ellipsis')?.dots !== 6) {
  fail('vertical comic speech must treat …… as a six-dot omission mark');
}
if (verticalizeComicSpeech('甲——乙') !== `甲${VERTICAL_DASH}${VERTICAL_DASH}乙`) {
  fail('vertical comic speech must map em dashes to U+FE31');
}
if (!comicStrip.includes('<svg class="v-ellipsis"') || !comicStrip.includes('<circle ')) {
  fail('ComicStrip must draw vertical omission dots as SVG circles');
}
if (!/\.bubble-zh \.v-ellipsis\s*\{[^}]*height:\s*2\.4em;/s.test(comicStrip)
    || !/\.bubble-zh \.v-ellipsis\s*\{[^}]*width:\s*1\.08em;/s.test(comicStrip)
    || !/\.bubble-zh \.v-ellipsis\s*\{[^}]*line-height:\s*2\.4em;/s.test(comicStrip)) {
  fail('vertical comic ellipsis must occupy a two-character column and stack dots top-to-bottom');
}

if (![...comicIds].includes('chibi-red-cliffs')) fail('missing Red Cliffs comic series');
const redCliffs = grades.s1.comics.find((comic) => comic.id === 'chibi-red-cliffs');
if (redCliffs && (redCliffs.topicId !== 'wei-jin-division' || redCliffs.periodId !== 'three-kingdoms-jin-nb'
    || redCliffs.timelineEventId !== 'red-cliffs-208' || redCliffs.panels.length !== 5
    || redCliffs.title['zh-HK'] !== '赤壁火攻（公元 208 年）' || redCliffs.title.en !== 'Fire Attack at Red Cliffs (208 CE)')) {
  fail('Red Cliffs comic series metadata mismatch');
}
if (![...comicIds].includes('wuchao-night-raid')) fail('missing Wuchao comic series');
const wuchao = grades.s1.comics.find((comic) => comic.id === 'wuchao-night-raid');
if (wuchao && (wuchao.topicId !== 'wei-jin-division' || wuchao.periodId !== 'three-kingdoms-jin-nb'
    || wuchao.timelineEventId !== 'three-kingdoms-200' || wuchao.panels.length !== 5
    || wuchao.title['zh-HK'] !== '官渡之戰：夜襲烏巢（公元 200 年）'
    || wuchao.title.en !== 'Battle of Guandu: Night Raid on Wuchao (200 CE)')) {
  fail('Wuchao comic series metadata mismatch');
}
if (grades.s1.comics.findIndex((comic) => comic.id === 'wuchao-night-raid')
    > grades.s1.comics.findIndex((comic) => comic.id === 'chibi-red-cliffs')) {
  fail('Wuchao comic series should appear before Red Cliffs');
}
if (![...comicIds].includes('jingke-assassination')) fail('missing Jing Ke comic series');
const jingke = grades.s1.comics.find((comic) => comic.id === 'jingke-assassination');
if (jingke && (jingke.topicId !== 'spring-autumn-warring-states' || jingke.periodId !== 'prehistoric-xia-shang-zhou'
    || jingke.section !== 'case-studies' || jingke.timelineEventId !== 'jing-ke-227' || jingke.panels.length !== 5
    || jingke.title['zh-HK'] !== '荊軻刺秦（公元前 227 年）'
    || jingke.title.en !== 'Jing Ke Assassinates the King of Qin (227 BCE)')) {
  fail('Jing Ke comic series metadata mismatch');
}
if (grades.s1.comics.findIndex((comic) => comic.id === 'jingke-assassination')
    > grades.s1.comics.findIndex((comic) => comic.id === 'qin-unification-standards')) {
  fail('Jing Ke comic series should appear before Qin unification');
}
if (![...comicIds].includes('qin-unification-standards')) fail('missing Qin unification comic series');
const qinStandards = grades.s1.comics.find((comic) => comic.id === 'qin-unification-standards');
if (qinStandards && (qinStandards.topicId !== 'qin-unification' || qinStandards.periodId !== 'qin-han'
    || qinStandards.section !== 'qin-effects' || qinStandards.timelineEventId !== 'qin-effects-221bc'
    || qinStandards.panels.length !== 5
    || qinStandards.title['zh-HK'] !== '秦始皇書同文、統一度量衡（公元前 221 年）'
    || qinStandards.title.en !== 'Qin Shi Huang Unifies Script, Weights and Measures (221 BCE)')) {
  fail('Qin unification comic series metadata mismatch');
}
if (grades.s1.comics.findIndex((comic) => comic.id === 'qin-unification-standards')
    > grades.s1.comics.findIndex((comic) => comic.id === 'wuchao-night-raid')) {
  fail('Qin unification comic series should appear before Wuchao');
}
if (![...comicIds].includes('lingqu-lingnan')) fail('missing Lingqu and Lingnan comic series');
const lingqu = grades.s1.comics.find((comic) => comic.id === 'lingqu-lingnan');
if (lingqu && (lingqu.topicId !== 'qin-unification' || lingqu.periodId !== 'qin-han'
    || lingqu.section !== 'qin-measures' || lingqu.timelineEventId !== 'lingnan-214'
    || lingqu.panels.length !== 5
    || lingqu.title['zh-HK'] !== '開鑿靈渠、平定嶺南（前 214 年）'
    || lingqu.title.en !== 'Digging the Lingqu Canal and Pacifying Lingnan (214 BCE)')) {
  fail('Lingqu and Lingnan comic series metadata mismatch');
}
if (grades.s1.comics.findIndex((comic) => comic.id === 'qin-unification-standards')
    > grades.s1.comics.findIndex((comic) => comic.id === 'lingqu-lingnan')) {
  fail('Qin unification comic series should appear before Lingqu and Lingnan');
}
const comicFigureIds = new Set(Object.values(grades).flatMap((grade) =>
  (grade.comics ?? []).flatMap((comic) => comic.panels.flatMap((panel) =>
    (panel.nameplates ?? []).map((plate) => plate.figureId).filter(Boolean)))));
for (const id of comicFigureIds) {
  const figure = profiles.find((person) => person.id === id);
  if (!figure) fail(`comic figure ${id} is missing from the figure directory`);
  else if (!figure.portrait) fail(`comic figure ${id} needs a portrait`);
}
for (const id of ['cao-cao', 'zhou-yu', 'huang-gai']) {
  if (!comicFigureIds.has(id)) fail(`Red Cliffs comic is missing nameplate figure ${id}`);
}
for (const id of ['cao-cao', 'xu-you', 'yuan-shao']) {
  if (!comicFigureIds.has(id)) fail(`Wuchao comic is missing nameplate figure ${id}`);
}
for (const id of ['qin-shi-huang', 'li-si']) {
  if (!comicFigureIds.has(id)) fail(`Qin unification comic is missing nameplate figure ${id}`);
}
for (const id of ['jing-ke', 'yan-taizi-dan', 'qin-wu-yang', 'gao-jian-li', 'qin-shi-huang']) {
  if (!comicFigureIds.has(id)) fail(`Jing Ke comic is missing nameplate figure ${id}`);
}
for (const id of ['qin-shi-huang', 'shi-lu', 'ren-xiao', 'zhao-tuo']) {
  if (!comicFigureIds.has(id)) fail(`Lingqu and Lingnan comic is missing nameplate figure ${id}`);
}

const dse = (file) => readJson('src/data/dse/' + file + '.json');
const texts = dse('sources');
const charts = dse('maps');
const challenges = dse('dbq');
const chapters = dse('chapters');
const papers = dse('papers');
const furtherTexts = new Map(papers.flatMap((paper) => paper.sets.flatMap((set) => set.documents)
  .map((doc, index) => ['paper-' + paper.id + '-' + (index + 1), doc])));
const remainingChapters = new Set(Object.keys(chapters));
const chapterAnswers = new Set();
function checkChapter(lesson) {
  const { code } = lesson;
  const chapter = chapters[code];
  if (!remainingChapters.delete(code) || !chapter) return fail('missing chapter ' + code);
  const { opening, inquiry, cases, prompt, plan, claim, worked, focus, related } = chapter;
  if (!opening?.paragraphs.length || cases.length !== 3 || worked.length !== 2 || focus.length !== 4 ||
      ![opening.title, ...opening.paragraphs, inquiry, prompt, plan, claim, ...worked, ...focus,
        ...cases.flatMap(({ title, evidence, analysis }) => [title, evidence, analysis])].every(isLocalized) ||
      related === code || !Object.hasOwn(chapters, related)) fail('incomplete chapter ' + code);
  for (const [field, ids] of [['events', timelineIds], ['people', figureIds], ['terms', glossaryIds]]) {
    const refs = chapter[field];
    if (!refs.length || new Set(refs).size !== refs.length || refs.some((id) => !ids.has(id))) {
      fail('invalid chapter ' + field + ' in ' + code);
    }
  }
  if (chapter.discussion?.length !== 3) fail('expected three essay steps in ' + code);
  for (const { question, answer } of chapter.discussion ?? []) {
    if (!isLocalized(question) || !isLocalized(answer)) fail('missing essay step translation in ' + code);
    for (const locale of ['zh-HK', 'zh-CN', 'en']) {
      const text = locale + ':' + answer[locale];
      if (chapterAnswers.has(text)) fail('duplicate model paragraph in ' + code);
      chapterAnswers.add(text);
    }
  }
  const maps = [...lesson.maps, ...chapter.maps];
  if (maps.length < 4 || new Set(maps).size !== maps.length ||
      maps.some((id) => !mapped.has(id) && !Object.hasOwn(charts, id))) fail('invalid chapter maps ' + code);
  const sources = [...lesson.sources, lesson.workshop.document, ...chapter.sources];
  const extracts = sources.map((key) => (texts[key] ?? questions.get(key)?.source ?? furtherTexts.get(key))?.original);
  if (chapter.sources.length !== 3 || extracts.includes(undefined) || new Set(extracts).size !== extracts.length) {
    fail('missing or repeated chapter text ' + code);
  }
}
const remainingChallenges = new Set(Object.keys(challenges));
if (!Object.values(dse('labels')).every(isLocalized)) fail('missing senior course translation');
for (const [key, doc] of Object.entries(texts)) {
  if (questions.has(key) || !doc.original.trim() || !doc.url.startsWith('https://') ||
      ![doc.citation, doc.reading].every(isLocalized)) fail('invalid senior document ' + key);
}
for (const [key, chart] of Object.entries(charts)) {
  if (mapped.has(key) || !existsSync('public/maps/' + chart.base + '.svg') ||
      ![chart.era, chart.reading, chart.question, chart.answer].every(isLocalized) ||
      !chart.points.length || chart.points.some(({x,y,label}) =>
        !(x >= 0 && x <= 400 && y >= 0 && y <= 310 && isLocalized(label)))) fail('invalid senior map ' + key);
}
const comparisonImages = new Set([
  ...quizzes.questions.filter((q) => q.image).map((q) => q.id),
  ...Object.values(grades).flatMap((g) => g.visuals.map((item) => item.topicId)),
]);
const readingSections = new Map(allTopics.flatMap((t) => t.sections.map((s) => [s.id, s])));
const seniorImages = new Set();
for (const [grade, prefix, sizes] of [
  ['s4', 'a', [3,3,2,3]], ['s5', 'b', [3,5,5]], ['s6', 'c', [3,3,5,3,4,3]],
]) {
  const course = dse(grade);
  const units = sizes.flatMap((n, i) => Array(n).fill(grade + '-' + (i+1)));
  if (course.length !== units.length) fail('incomplete senior course ' + grade);
  course.forEach((lesson, i) => {
    const { code, unit, headings, paragraphs, question, answer, essay, model, sources, maps } = lesson;
    if (lesson.grade !== grade || unit !== units[i] || code !== prefix + (i+1) ||
        !senior.some((u) => u.id === unit)) fail('incorrect course position ' + code);
    const { photo, readings, document, comparison, question: visualQ, answer: visualA } = lesson.workshop;
    checkChapter(lesson);
    const challenge = challenges[code];
    if (!remainingChallenges.delete(code) || !maps.includes(challenge.map) ||
        !['photo', 'comparison'].includes(challenge.image) ||
        !(Object.hasOwn(texts, challenge.source) || questions.get(challenge.source)?.source) ||
        ![challenge.caption, challenge.gloss, challenge.alternative].every(isLocalized) ||
        challenge.parts.length !== 3 || challenge.parts.some(({ question, model }, n) =>
          !isLocalized(question) || model.length !== [2, 2, 3][n] || !model.every(isLocalized))) {
      fail('incomplete senior data-based exercise ' + code);
    }
    checkImage(photo, code);
    if (seniorImages.has(photo.file) || !comparisonImages.has(comparison)) fail('invalid image pair ' + code);
    seniorImages.add(photo.file);
    if (sources.includes(document) || (!Object.hasOwn(texts, document) && !questions.get(document)?.source)) {
      fail('missing or repeated workshop document ' + code);
    }
    if (readings.length !== 2 || readings.some(({ section, kind }) =>
      !['caseStudy', 'explanation'].includes(kind) || !readingSections.get(section)?.[kind]?.paragraphs.length)) {
      fail('missing case study ' + code);
    }
    if (model.length < 5 || !model.every(isLocalized) ||
        LOCALES.some((locale) => new Set(model.map((part) => part[locale])).size !== model.length)) {
      fail('incomplete essay ' + code);
    }
    if (![lesson.title, lesson.focus.title, lesson.focus.body, question, answer, visualQ, visualA, essay].every(isLocalized) ||
        [headings, paragraphs].some((items) => items.length !== 3 || !items.every(isLocalized))) {
      fail('incomplete senior lesson ' + code);
    }
    if (sources.length < 2 || sources.length > 3 || new Set(sources).size !== sources.length ||
        sources.some((key) => !Object.hasOwn(texts, key) && !questions.get(key)?.source)) fail('invalid source set ' + code);
    if (maps.length < 2 || new Set(maps).size !== maps.length ||
        maps.some((key) => !Object.hasOwn(charts, key) && !mapped.has(key))) fail('invalid map set ' + code);
  });
}

if (remainingChapters.size) fail('orphan chapter ' + [...remainingChapters].join(', '));
const paperIds = new Set();
const paperImages = new Set(['s4', 's5', 's6'].flatMap((grade) => dse(grade).map((l) => l.code)));
if (papers.length < 6) fail('expected six additional compulsory papers');
for (const { id, title, sets, comparison, alternative } of papers) {
  if (paperIds.has(id) || !/^[a-z-]+$/.test(id) || !isLocalized(title) ||
      !isLocalized(alternative) || sets.length !== 2) fail('invalid compulsory paper ' + id);
  paperIds.add(id);
  if (sets[0].map === sets[1].map || sets[0].picture === sets[1].picture ||
      new Set(sets.flatMap((set) => set.documents.map((d) => d.original))).size !== 4)
    fail('repeated material in ' + id);
  for (const set of sets) {
    if (!isLocalized(set.title) || !isLocalized(set.caption) || (!mapped.has(set.map) && !Object.hasOwn(charts, set.map)) ||
        (!paperImages.has(set.picture) && !questions.get(set.picture)?.image) ||
        set.documents.some((doc) => !doc.original.trim() || !doc.url.startsWith('https://zh.wikisource.org/wiki/') ||
          !['zh-Hant', 'zh-Hans'].includes(doc.lang) || ![doc.citation, doc.reading].every(isLocalized)) ||
        set.documents.length !== 2) fail('invalid paper sources in ' + id);
    checkParts(set.parts, [2, 4], id);
  }
  checkParts(comparison, [3, 5], id);
  const rows = [...sets.flatMap((s) => s.parts), ...comparison].flatMap((p) => p.criteria);
  if (rows.length * 2 !== 40 || rows.some((row) => LOCALES.some((l) =>
    row[l].split(/[／/]/).filter((x) => x.trim()).length !== 2))) fail('invalid marking in ' + id);
}

// Senior supplements share chapter IDs, audio files and the lesson draft store.
const entryQuestions = dse('entry-questions');
const paths = dse('paths');
if (Object.keys(paths).length !== Object.keys(chapters).length) fail('incomplete Turning points coverage');
for (const [code, path] of Object.entries(paths)) {
  if (!Object.hasOwn(chapters, code) || !Number.isInteger(path.page) || path.page < 12 || path.page > 34
    || ![path.title, path.question, path.answer].every(isLocalized)
    || path.stages.length !== 3 || new Set(path.stages.map(s => s.title.en)).size !== 3
    || path.stages.some(s => ![s.when, s.title, s.body].every(isLocalized))) {
    fail('invalid historical sequence ' + code);
  }
}
// Each activity belongs to one passage per linked lesson, including secondary
// topic links. A shared senior player can start on a different step each time.
const numbered = (name, entries) => entries.map((_, i) => name + '-' + (i + 1));
const seniorMedia = dse('lesson-media');
for (const grade of [...Object.keys(grades), ...Object.keys(dseLessons)]) {
  const junior = grades[grade];
  const placements = junior ? readJson(`src/data/${grade}/lesson-media.json`) : seniorMedia;
  const catalogue = { comics: junior?.comics ?? [] };
  for (const kind of ['simulations', 'diagrams']) {
    const dir = `src/data/${grade}/${kind}`;
    catalogue[kind] = readdirSync(dir).filter(file => file.endsWith('.json')).map(file => readJson(join(dir, file)));
  }
  for (const key of Object.keys(placements)) {
    if (junior ? !junior.topics.some(topic => topic.id === key) : !Object.hasOwn(chapters, key)) {
      fail('Unknown lesson for media ' + key);
    }
  }
  for (const lesson of junior?.topics ?? dseLessons[grade]) {
    const key = lesson.id ?? lesson.code;
    const anchors = junior ? lesson.sections.flatMap(section => [
      ...numbered('body', section.body),
      ...numbered('explanation', section.explanation.paragraphs),
      ...numbered('case', section.caseStudy.paragraphs),
    ].map(anchor => section.id + '/' + anchor)) : [
      ...numbered('opening', chapters[key].opening.paragraphs),
      ...numbered('path', paths[key].stages), 'cases', 'comparison',
    ];
    const remaining = new Map();
    for (const [kind, items] of Object.entries(catalogue)) {
      for (const item of items) {
        if (item.topicId === key || item.alsoTopicIds?.includes(key)) remaining.set(kind + '/' + item.id, item);
      }
    }
    let previous = -1;
    for (const entry of placements[key] ?? []) {
      const anchor = (entry.section ? entry.section + '/' : '') + entry.after;
      const index = anchors.indexOf(anchor);
      const label = key + '/' + anchor;
      if (index <= previous) fail('Missing, repeated or unordered lesson passage ' + label);
      previous = index;
      if (entry.cue !== undefined && !isLocalized(entry.cue)) fail('Missing activity translation at ' + label);
      if (!Object.keys(catalogue).some(kind => entry[kind]?.length)) fail('Empty placement at ' + label);
      for (const [field, kind] of [['phase', 'simulations'], ['stage', 'diagrams']]) {
        if (entry[field] === undefined) continue;
        const item = remaining.get(kind + '/' + entry[kind]?.[0]);
        const length = item?.phases?.length ?? item?.modes?.flatMap(mode => mode.steps).length ?? 0;
        if (entry[kind]?.length !== 1 || !Number.isInteger(entry[field]) || entry[field] < 1 || entry[field] > length) {
          fail(`Invalid ${field} at ${label}`);
        }
      }
      for (const kind of Object.keys(catalogue)) {
        for (const id of entry[kind] ?? []) {
          const name = kind + '/' + id;
          if (kind === 'comics' && remaining.get(name)?.section !== entry.section) fail('Wrong section for ' + name);
          if (!remaining.delete(name)) fail(`Unexpected or duplicate ${name} at ${label}`);
        }
      }
    }
    for (const name of remaining.keys()) fail(`Missing placement for ${name} in ${key}`);
  }
}

const policyLines = dse('policy-lines');
for (const [code, diagram] of Object.entries(policyLines)) {
  if (!Object.hasOwn(paths, code) || !isLocalized(diagram.title) || diagram.lines.length !== 2
    || diagram.lines.some(line => line.nodes.length !== 3 || ![line.name, ...line.nodes].every(isLocalized))) {
    fail('invalid policy diagram ' + code);
  }
}
const comparisons = dse('comparisons');
const seniorProfiles = dse('profiles');
const pairedMaps = dse('comparison-maps');
const seminarSources = dse('seminar-sources');
const electives = dse('elective-practice');
const enrolled = new Map(['s4','s5','s6'].flatMap(g => dse(g).map(l => [l.code, l.unit])));
for (const [code, chapter] of Object.entries(chapters)) {
  const entry = entryQuestions[code];
  if (!chapter.terms.includes(entry?.term) || !entry.english || !isLocalized(entry.text)
      || LOCALES.some(locale => entry.text[locale].split('#').length !== 2)) fail('invalid entry question ' + code);
  const topic = comparisons[code];
  if (!isLocalized(topic?.question) || topic.cases.length !== 3 || topic.model.length !== 3
      || [...topic.cases, topic.model].some(row => row.length !== 3 || !row.every(isLocalized))) {
    fail('incomplete senior comparison ' + code);
  }
}
for (const person of seniorProfiles) {
  if (!person.lessons.length || person.lessons.some(k => !enrolled.has(k))
      || ![person.name, person.dates, person.bio, person.question].every(isLocalized)) fail('invalid profile ' + person.id);
  validateReading(person, person.name['zh-HK'], 'figures/' + person.id);
}
for (const [code, map] of Object.entries(pairedMaps)) {
  if (!enrolled.has(code) || !existsSync('public/maps/' + map.base + '.svg')
      || ![map.title, map.reading, map.question, ...map.points.map(p => p.label)].every(isLocalized)
      || map.points.some(p => !(p.x >= 0 && p.x <= 400 && p.y >= 0 && p.y <= 310))) fail('invalid paired map ' + code);
}
const outputData = dse('output');
for (const series of outputData.series) {
  if (!series.url.startsWith('https://www.stats.gov.cn/') || series.values.length !== outputData.years.length
      || !series.values.every(n => Number.isFinite(n) && n >= 0)
      || ![series.label, series.note, series.unit].every(isLocalized)) fail('invalid output chart ' + series.url);
}
for (const revision of dse('revisions')) {
  if (!enrolled.has(revision.code) || ![revision.skill, revision.weak, revision.issue, revision.improved].every(isLocalized)) {
    fail('invalid paragraph revision ' + revision.code);
  }
}
const seenExtracts = new Set();
for (const [key, doc] of Object.entries(seminarSources)) {
  if (seenExtracts.has(doc.original) || !doc.original.trim() || !isLocalized(doc.citation) || !isLocalized(doc.reading)
      || !doc.url.startsWith('https://zh.wikisource.org/wiki/') || !doc.lessons.length
      || doc.lessons.some(k => !enrolled.has(k))) fail('invalid close reading ' + key);
  seenExtracts.add(doc.original);
}
if (new Set(Object.keys(electives).map(k => enrolled.get(k))).size !== 6) fail('expected practice for six electives');
for (const [code, task] of Object.entries(electives)) {
  if (!enrolled.get(code)?.startsWith('s6-') || !enrolled.has(task.image)
      || (!mapped.has(task.map) && !Object.hasOwn(charts, task.map))
      || !seminarSources[task.document]?.lessons.includes(code)
      || Object.values(seminarSources).filter(doc => doc.lessons.includes(code)).length !== 1
      || task.model.length !== 4 || task.criteria.length !== 4
      || ![task.prompt, task.caption, ...task.model, ...task.criteria].every(isLocalized)
      || task.criteria.some(row => LOCALES.some(lang => row[lang].split(/[／/]/).length !== 2))) {
    fail('invalid elective source challenge ' + code);
  }
}

const witnesses = dse('witnesses');
if (Object.keys(witnesses).length !== enrolled.size) fail('incomplete source evaluation coverage');
for (const [code, reading] of Object.entries(witnesses)) {
  if (!enrolled.has(code) || seenExtracts.has(reading.original) || !reading.original.trim()
      || !['zh-Hans', 'zh-Hant'].includes(reading.lang) || !reading.url.startsWith('https://zh.wikisource.org/wiki/')
      || reading.marks.length !== 2 || reading.model.length !== 2
      || ![reading.citation, reading.question, reading.reading, reading.sense, ...reading.model, ...reading.marks].every(isLocalized)
      || reading.marks.some(mark => LOCALES.some(locale => mark[locale].split(/[／/]/).filter(s => s.trim()).length !== 2))) {
    fail('invalid source evaluation ' + code);
  }
  seenExtracts.add(reading.original);
}

// EDB Curriculum and Assessment Guide, §2.2.1. These are PDF page numbers.
// B2 and B3 share the two reform/revolution points. C12–14 have separate
// rows for the seven subpoints. C4–6 give each geographic subpoint a heading.
const seniorCoverage = {
  a1: [20, 2], a2: [20, 3], a3: [21, 4], a4: [21, 2], a5: [22, 2], a6: [22, 2],
  a7: [23, 2], a8: [23, 2], a9: [24, 2], a10: [24, 2], a11: [24, 1],
  b1: [25, 2], b2: [25, 2], b3: [25, 2], b4: [26, 2], b5: [26, 1], b6: [26, 3],
  b7: [27, 3], b8: [27, 1], b9: [28, 2], b10: [28, 2], b11: [28, 1], b12: [28, 1], b13: [29, 2],
  c1: [31, 1], c2: [31, 2], c3: [31, 2], c4: [33, 2], c5: [33, 2], c6: [34, 2],
  c7: [35, 1], c8: [35, 1], c9: [35, 1], c10: [35, 1], c11: [35, 1],
  c12: [37, 4], c13: [37, 4], c14: [38, 5], c15: [39, 2], c16: [39, 2],
  c17: [39, 2], c18: [40, 2], c19: [41, 2], c20: [42, 2], c21: [42, 1],
};
const geographyTopics = {
  c4: ['自然環境與農耕文化', '戰亂對國都興廢與政治發展的影響', '長安的盛衰', '長安的文化面貌'],
  c5: ['自然環境與水利開發', '江南開發與經濟重心南移', '背海建都的特點', '工商業與文化的發展'],
  c6: ['自然環境與農業開拓', '海外貿易與工商發展', '一口通商與十三行貿易', '商品經濟與文化交流'],
};
const guides = dse('requirements');
const backgrounds = dse('period-backgrounds');
const usedReadings = new Set();
const learningPoints = new Set();
if (Object.keys(guides).length !== enrolled.size || backgrounds.length !== 8 ||
    backgrounds.some(p => !p.codes.length || p.codes.some(c => !enrolled.has(c)) ||
      !isLocalized(p.title) || !isLocalized(p.body))) fail('invalid senior curriculum or period overviews');
for (const [code, unit] of enrolled) {
  const [page, size] = seniorCoverage[code] ?? [];
  const { rows, test } = guides[code] ?? {};
  const overviewCount = backgrounds.filter(p => p.codes.includes(code)).length;
  if (!page || rows?.length !== size || overviewCount !== (unit.startsWith('s6') ? 0 : 1)) {
    fail('missing learning points or wrong period for ' + code);
    continue;
  }
  for (const row of rows) {
    if (row.page !== page || !isLocalized(row.point) || !row.parts.length) fail('invalid EDB reference for ' + code);
    learningPoints.add(row.point['zh-HK']);
    for (const part of row.parts) {
      if (!isLocalized(part.title) || !isLocalized(part.body)) fail('incomplete senior reading for ' + code);
      for (const lang of LOCALES) {
        const key = lang + ':' + part.body[lang];
        if (usedReadings.has(key)) fail('repeated senior reading for ' + code);
        usedReadings.add(key);
      }
    }
  }
  const headings = rows.flatMap(r => r.parts.map(part => part.title['zh-HK']));
  if (headings.length < 5 || geographyTopics[code]?.some(label => !headings.includes(label))) {
    fail('incomplete detailed coverage for ' + code);
  }
  if (!isLocalized(test?.prompt) || test.model?.length !== 2 || !test.model.every(isLocalized) ||
      LOCALES.some(lang => test.prompt[lang] === witnesses[code]?.question[lang])) {
    fail('missing or repeated contextual source exercise for ' + code);
  }
}
if (learningPoints.size !== 88) fail('missing distinct learning points in senior curriculum');
// All teaching sequences retain the published destinations used in quizzes and the guide.
const readingFiles = new Set(readdirSync('src/data/dse/readings'));
for (const lesson of Object.values(dseLessons).flat()) {
  const { code } = lesson;
  if (!readingFiles.delete(code + '.json')) {
    fail('missing teaching chapter ' + code);
    continue;
  }
  const book = dse('readings/' + code);
  const { sections, overview, milestones, columns, table, summary, references, backgroundRefs } = book;
  const { rows } = guides[code];
  const parts = rows.flatMap((row, i) => row.parts.map((_, j) => 'study-' + code + '-' + (i+1) + '-' + (j+1)));
  const unplaced = new Set(parts);
  const validLinks = keys => keys.every(key => {
    const ref = references[key];
    return isLocalized(ref?.label) && ref.url.startsWith('https://');
  });
  if (!overview.length || !summary.length || ![...overview, ...summary, ...columns].every(isLocalized)
      || !backgroundRefs.length || !validLinks(backgroundRefs) || columns.length !== 3 || table.length < 3 ||
      table.some(row => row.length !== columns.length || !row.every(isLocalized))) {
    fail('missing introduction, sources or summary in ' + code);
  }
  if (new Set(sections.map(s => s.point)).size !== rows.length || sections.filter(s => s.opening).length !== 1 ||
      sections.filter(s => s.turningPoints).length > 1 || sections.filter(s => s.maps).length !== 1) {
    fail('incomplete learning points or misplaced reading material in ' + code);
  }
  const dates = milestones.map(m => typeof m === 'string' ? eventById.get(m) : m);
  if (dates.length < 6 || dates.length > 10 || new Set(milestones.map(m => JSON.stringify(m))).size !== dates.length ||
      milestones.some(m => typeof m === 'string' ? !chapters[code].events.includes(m)
        : !isLocalized(m.title) || !isLocalized(m.yearLabel) || !Number.isInteger(m.year) || !parts.includes(m.target)) ||
      dates.some((date, i) => !date || (i && compareDates(dates[i-1], date) > 0))) {
    fail('invalid narrative chronology in ' + code);
  }
  const prose = sections.flatMap(s => s.paragraphs.filter(p => p.text).map(p => p.text));
  for (const locale of LOCALES) {
    const size = passages => passages.reduce((sum, text) => sum + (text?.[locale]?.trim().length ?? 0), 0);
    // Count only the chapter's original paragraphs, excluding reused texts and captions.
    if (size(overview) < 220 || size(summary) < 260 || size(prose) < (locale === 'en' ? 3500 : 1350)) {
      fail('incomplete chapter prose in ' + code + ' (' + locale + ')');
    }
  }
  const extracts = new Set();
  for (const section of sections) {
    const { point, paragraphs, evidence, maps, related, lead } = section;
    if (!rows[point-1] || (section.title ? !isLocalized(section.title) : !lead && !section.opening) ||
        (lead && (!lead.startsWith('study-' + code + '-' + point + '-') || !paragraphs.some(p => p.part === lead))) ||
        !validLinks(section.references) || (!paragraphs.length && !section.opening) ||
        paragraphs.some(p => p.part ? !unplaced.delete(p.part) : !isLocalized(p.text)) ||
        (related && (!isLocalized(related.label) || !related.target))) fail('invalid passage in ' + code);
    for (const item of evidence ?? []) {
      const { source, document, witness, seminar, heading, comment } = item;
      const doc = source ? texts[source] ?? questions.get(source)?.source ?? furtherTexts.get(source)
        : witness ? witnesses[code] : seminar ? seminarSources[seminar] : document;
      if ([source, document, witness, seminar].filter(Boolean).length !== 1 ||
          (source && ![...chapters[code].sources, ...lesson.sources, lesson.workshop.document].includes(source)) ||
          (seminar && !doc?.lessons.includes(code)) || !doc?.url.startsWith('https://') ||
          !isLocalized(doc.citation) || !doc.original.trim() || !isLocalized(comment ?? doc.reading) ||
          (heading && !isLocalized(heading))) fail('invalid narrative evidence in ' + code);
      extracts.add(doc?.original.trim());
    }
    if (maps) {
      if (!isLocalized(maps.question) || !maps.response.length || !maps.response.every(isLocalized) ||
          maps.pair.length !== 2 || new Set(maps.pair.map(item => item.map)).size !== 2) {
        fail('incomplete narrative map pair in ' + code);
      }
      for (const { map, title, date, pins } of maps.pair) {
        const chart = charts[map] ?? mapped.get(map);
        if (![...chapters[code].maps, ...lesson.maps].includes(map) || !isLocalized(title) || !isLocalized(date)
            || pins.length < 2 || new Set(pins.map(p => p.point)).size !== pins.length ||
            pins.some(p => !chart?.points[p.point] || !isLocalized(p.text) || !(p.x >= 13 && p.x <= 387 && p.y >= 13 && p.y <= 297))) {
          fail('invalid narrative annotation on ' + map);
        }
      }
    }
  }
  if (extracts.size < 6) fail('expected six distinct source readings in ' + code);
  if (unplaced.size) fail('missing reading anchors ' + [...unplaced].join(', '));
}
if (readingFiles.size) fail('unused chapter readings ' + [...readingFiles].join(', '));

const mockEssays = dse('mock-essays');
const mockGroups = ['paper1', 's6-1', 's6-2', 's6-3', 's6-4', 's6-5', 's6-6'];
if (mockEssays.length !== 24 || ['zh-HK','zh-CN','en'].some(locale =>
  new Set(mockEssays.map(q => q.question[locale])).size !== 24)) fail('expected 24 distinct mock essays');
for (const unit of mockGroups) {
  const group = mockEssays.filter(q => q.unit === unit);
  if (group.length !== (unit === 'paper1' ? 6 : 3)) fail('wrong question count for ' + unit);
  group.forEach(({question, refs, model, focus}, i) => {
    if (!refs.length || refs.some(k => !enrolled.has(k) ||
        (unit === 'paper1' ? !k.startsWith(i < 3 ? 'a' : 'b') : enrolled.get(k) !== unit))
        || model.length !== 5 || focus.length !== 4 || ![question, ...model, ...focus].every(isLocalized))
      fail('invalid mock essay ' + unit + ' ' + (i + 1));
  });
}
if (remainingChallenges.size) fail('orphan data-based exercise ' + [...remainingChallenges].join(', '));

const importantEvents = readJson('src/data/important-events.json');
const extraExpected = [
  'feudal-effects-841bc',
  'zhao-riding',
  'qin-fall-207bc',
  'han-founding-wu-154bc',
  'nanyue-annexed',
  'three-kingdoms-196',
  'battle-yiling',
  'gaopingling',
  'yongjia-311',
  'kumarajiva-changan',
  'jin-nanbeichao-577',
  'tang-founding-612',
  'jiangdu-mutiny',
  'late-tang-805',
  'plural-unity-7000bc',
  'plural-unity-5000bc',
  'xia-shang-zhou-1800bc',
  'yinxu-workshops',
  'lu-acreage-tax',
  'libing-irrigation',
  'qin-measures-214bc',
  'nine-ranks',
  'grotto-art-460',
  'northern-wei-land',
  'three-heads',
  'longmen-guyang',
  'kaihuang-law',
  'xuanzang-629',
  'tang-women-720',
  'tuen-mun-tang',
  'literati-reform-1043',
  'autocratic-measures-1420',
  'land-survey',
  'late-ming-1581',
  'taiwan-prefecture',
];
if (!Array.isArray(importantEvents.extraEventIds) || importantEvents.extraEventIds.join() !== extraExpected.join()) {
  fail('important-events.json extraEventIds must list the agreed supplementary events in order');
}
const timelineById = new Map(
  ['s1', 's2', 's3'].flatMap((grade) => grades[grade].timeline.map((event) => [event.id, { ...event, grade }])),
);
const comicById = new Map(
  ['s1', 's2', 's3'].flatMap((grade) => grades[grade].comics.map((comic) => [comic.id, comic])),
);
const dedicatedComicEvents = new Set(
  ['s1', 's2', 's3'].flatMap((grade) => grades[grade].comics.map((comic) => comic.timelineEventId).filter(Boolean)),
);
for (const id of importantEvents.extraEventIds ?? []) {
  const event = timelineById.get(id);
  if (!event) fail(`important extra event ${id} is missing from the timeline`);
  else if (event.level !== 'supplement') fail(`important extra event ${id} must remain a supplementary timeline event`);
}
const juniorDiagramIds = new Set(
  ['s1', 's2', 's3'].flatMap((grade) =>
    readdirSync(`src/data/${grade}/diagrams`).filter((name) => name.endsWith('.json')).map((name) => name.replace(/\.json$/, '')),
  ),
);
const juniorSimulationIds = new Set(
  ['s1', 's2', 's3'].flatMap((grade) =>
    readdirSync(`src/data/${grade}/simulations`).filter((name) => name.endsWith('.json')).map((name) => name.replace(/\.json$/, '')),
  ),
);
const importantEventIds = new Set(
  [...timelineById.values()]
    .filter((event) => event.level === 'core' || extraExpected.includes(event.id))
    .map((event) => event.id),
);
function checkVisualMap(map, ids, label) {
  if (!map || typeof map !== 'object' || Array.isArray(map)) {
    fail(`important-events.json ${label} must be an object`);
    return;
  }
  for (const [eventId, visualIds] of Object.entries(map)) {
    if (!importantEventIds.has(eventId)) fail(`${label} mapping uses unknown or non-important event ${eventId}`);
    if (!Array.isArray(visualIds) || visualIds.length === 0) {
      fail(`${label} mapping ${eventId} must be a non-empty array`);
      continue;
    }
    if (new Set(visualIds).size !== visualIds.length) fail(`${label} mapping ${eventId} repeats an id`);
    for (const visualId of visualIds) {
      if (!ids.has(visualId)) fail(`${label} mapping ${eventId} uses unknown id ${visualId}`);
    }
  }
}
checkVisualMap(importantEvents.relatedDiagrams, juniorDiagramIds, 'relatedDiagrams');
checkVisualMap(importantEvents.relatedSimulations, juniorSimulationIds, 'relatedSimulations');
if (!importantEvents.relatedComics || typeof importantEvents.relatedComics !== 'object' || Array.isArray(importantEvents.relatedComics)) {
  fail('important-events.json relatedComics must be an object');
} else {
  for (const [eventId, comicId] of Object.entries(importantEvents.relatedComics)) {
    const event = timelineById.get(eventId);
    if (!event) fail(`related comic mapping uses unknown event ${eventId}`);
    else if (event.level !== 'core' && !extraExpected.includes(eventId)) {
      fail(`related comic mapping ${eventId} is not an important event`);
    }
    if (dedicatedComicEvents.has(eventId)) fail(`related comic mapping ${eventId} already has its own strip`);
    if (!comicById.has(comicId)) fail(`related comic mapping ${eventId} uses unknown comic ${comicId}`);
  }
}

function readJpegSize(path) {
  const buf = readFileSync(path);
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset < buf.length - 8) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buf[offset + 1];
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
    }
    const size = buf.readUInt16BE(offset + 2);
    if (!size) break;
    offset += 2 + size;
  }
  return null;
}

const { projectOn } = await import('./lib/projection.mjs');
const placeAtlas = readJson('src/data/place-names.json');
const placeMap = readJson('src/data/simulations/eurasia-silk-road-base-map.json');
const topicKeys = new Set(curriculum.periods.flatMap((period) => period.topics.map((topic) => `${period.id}/${topic.id}`)));
const eventIds = new Set(['s1', 's2', 's3'].flatMap((grade) => grades[grade].timeline.map((event) => event.id)));
const simulationIds = new Set(
  walkFiles('src/data')
    .filter((path) => path.includes('/simulations/') && path.endsWith('.json') && !path.endsWith('base-map.json'))
    .map((path) => readJson(path).id)
    .filter(Boolean),
);
if (placeAtlas.mapId !== 'eurasia-silk-road') fail('place-names.json must reuse the Eurasia Silk Road Albers map');
if (!Array.isArray(placeAtlas.places) || placeAtlas.places.length !== 400) {
  fail(`place-names.json should contain 400 locations, found ${placeAtlas.places?.length ?? 0}`);
}
const placeIds = new Set();
const periodFilters = ['prehistoric-xia-shang-zhou', 'qin-han', 'three-kingdoms-jin-nb', 'sui-tang', 'song-yuan', 'ming', 'qing', 's3'];
const dynastyFilters = ['xia-shang-zhou', 'qin', 'han', 'three-kingdoms', 'jin-nb', 'sui', 'tang', 'northern-song', 'southern-song', 'yuan', 'ming', 'qing', 'roc', 'prc'];
if (JSON.stringify(placeAtlas.dynastyFilters) !== JSON.stringify(dynastyFilters)) {
  fail('place-names.json dynastyFilters must list the 14 individual dynasties');
}
for (const place of placeAtlas.places ?? []) {
  if (!place.id || placeIds.has(place.id)) fail(`duplicate or missing place id ${place.id}`);
  placeIds.add(place.id);
  if (!['north', 'jiangnan', 'gba', 'west'].includes(place.mapRegion)) fail(`place ${place.id} needs a mapRegion`);
  if (![place.lon, place.lat, place.x, place.y].every((value) => Number.isFinite(value))) fail(`place ${place.id} has invalid coordinates`);
  if (place.lon < 70 || place.lon > 135 || place.lat < 18 || place.lat > 54) fail(`place ${place.id} coordinates out of expected range`);
  const [x, y] = projectOn(placeMap, place.lon, place.lat);
  if (Math.abs(x - place.x) > 0.15 || Math.abs(y - place.y) > 0.15) fail(`place ${place.id} projection mismatch`);
  for (const field of ['modern', 'short', 'region', 'significance']) {
    if (!isLocalized(place[field])) fail(`place ${place.id} missing trilingual ${field}`);
  }
  if (!Array.isArray(place.aliases) || place.aliases.length < 2) fail(`place ${place.id} needs searchable aliases`);
  if (!Array.isArray(place.timeline) || place.timeline.length < 2) fail(`place ${place.id} needs a name-change timeline`);
  for (const [index, step] of (place.timeline ?? []).entries()) {
    if (!isLocalized(step.dynasty) || !isLocalized(step.name)) fail(`place ${place.id} timeline[${index}] incomplete`);
  }
  for (const periodId of periodFilters) {
    if (!isLocalized(place.periodNames?.[periodId])) fail(`place ${place.id} missing period name ${periodId}`);
  }
  if (!Array.isArray(place.relevantDynasties) || place.relevantDynasties.length < 1) {
    fail(`place ${place.id} needs at least one relevant dynasty`);
  } else {
    const seen = new Set();
    for (const dynastyId of place.relevantDynasties) {
      if (!dynastyFilters.includes(dynastyId)) fail(`place ${place.id} has unknown relevant dynasty ${dynastyId}`);
      if (seen.has(dynastyId)) fail(`place ${place.id} repeats relevant dynasty ${dynastyId}`);
      seen.add(dynastyId);
    }
  }
  for (const dynastyId of dynastyFilters) {
    if (!isLocalized(place.dynastyNames?.[dynastyId])) fail(`place ${place.id} missing dynasty name ${dynastyId}`);
    const zhHK = place.dynastyNames?.[dynastyId]?.['zh-HK'] || '';
    if (/[／/]/.test(zhHK) && !(place.id === 'hongkong' && dynastyId === 'qing')) {
      fail(`place ${place.id} dynasty ${dynastyId} still uses a slashed multi-name ${zhHK}`);
    }
  }
  for (const lesson of place.lessons ?? []) {
    if (!topicKeys.has(`${lesson.periodId}/${lesson.topicId}`)) fail(`place ${place.id} unknown lesson ${lesson.periodId}/${lesson.topicId}`);
  }
  for (const simulationId of place.simulations ?? []) {
    if (!simulationIds.has(simulationId)) fail(`place ${place.id} unknown simulation ${simulationId}`);
  }
  for (const eventId of place.events ?? []) {
    if (!eventIds.has(eventId)) fail(`place ${place.id} unknown event ${eventId}`);
  }
  if (place.visitableSite) {
    const site = place.visitableSite;
    const kind = site.kind ?? 'photo';
    if (kind !== 'photo' && kind !== 'illustration') fail(`place ${place.id} visitableSite kind must be photo or illustration`);
    if (!isLocalized(site.name) || !isLocalized(site.note)) fail(`place ${place.id} visitableSite needs trilingual name and note`);
    if (site.file !== `images/places/${place.id}.jpg` || !existsSync(`public/${site.file}`)) {
      fail(`place ${place.id} visitableSite file missing or unexpected`);
    }
    if (!(site.width > 0 && site.height > 0) || site.width < site.height) {
      fail(`place ${place.id} visitableSite needs positive landscape dimensions`);
    }
    if (kind === 'illustration') {
      if (!site.credit?.trim()) fail(`place ${place.id} illustration visitableSite needs a credit`);
    } else {
      const licenseOk = /^(Public domain|CC0|CC BY(?:-SA)?(?: \d\.\d)?)$/.test(site.license || '');
      const licenseUrlOk = !site.licenseUrl
        ? site.license === 'Public domain'
        : /^https?:\/\/creativecommons\.org\//.test(site.licenseUrl);
      if (!site.credit?.trim() || !site.url?.startsWith('https://commons.wikimedia.org/wiki/File:') || !licenseOk || !licenseUrlOk) {
        fail(`place ${place.id} visitableSite needs Commons credit, file URL and open license`);
      }
    }
  }
  if (place.visitableSites) {
    if (!Array.isArray(place.visitableSites) || place.visitableSites.length < 2) {
      fail(`place ${place.id} visitableSites must list at least two landmarks`);
    }
    const siteIds = new Set();
    for (const [index, site] of (place.visitableSites ?? []).entries()) {
      if (!site?.id || siteIds.has(site.id)) fail(`place ${place.id} visitableSites[${index}] needs a unique id`);
      siteIds.add(site.id);
      if (!isLocalized(site.name) || !isLocalized(site.note)) fail(`place ${place.id} visitableSites[${index}] needs trilingual name and note`);
      if (![site.lon, site.lat, site.x, site.y].every((value) => Number.isFinite(value))) {
        fail(`place ${place.id} visitableSites[${index}] has invalid coordinates`);
      }
      const [x, y] = projectOn(placeMap, site.lon, site.lat);
      if (Math.abs(x - site.x) > 0.15 || Math.abs(y - site.y) > 0.15) {
        fail(`place ${place.id} visitableSites[${index}] projection mismatch`);
      }
      if (!site.file?.startsWith('images/places/') || !site.file.endsWith('.jpg') || !existsSync(`public/${site.file}`)) {
        fail(`place ${place.id} visitableSites[${index}] file missing or unexpected`);
      } else {
        const jpeg = readJpegSize(`public/${site.file}`);
        if (!jpeg) fail(`place ${place.id} visitableSites[${index}] is not a JPEG`);
        else if (jpeg.width !== site.width || jpeg.height !== site.height) {
          fail(`place ${place.id} visitableSites[${index}] dimensions ${site.width}x${site.height} do not match JPEG ${jpeg.width}x${jpeg.height}`);
        }
      }
      if (!(site.width > 0 && site.height > 0) || site.width < site.height) {
        fail(`place ${place.id} visitableSites[${index}] needs positive landscape dimensions`);
      }
      const licenseOk = /^(Public domain|CC0|CC BY(?:-SA)?(?: \d\.\d)?)$/.test(site.license || '');
      const licenseUrlOk = !site.licenseUrl
        ? site.license === 'Public domain'
        : /^https?:\/\/creativecommons\.org\//.test(site.licenseUrl);
      if (!site.credit?.trim() || !site.url?.startsWith('https://commons.wikimedia.org/wiki/File:') || !licenseOk || !licenseUrlOk) {
        fail(`place ${place.id} visitableSites[${index}] needs Commons credit, file URL and open license`);
      }
    }
    const primary = place.visitableSites[0];
    if (place.visitableSite && (primary?.file !== place.visitableSite.file || primary?.name?.['zh-HK'] !== place.visitableSite.name['zh-HK'])) {
      fail(`place ${place.id} visitableSites[0] must keep the existing primary visitableSite`);
    }
  }
}
for (const dynastyId of dynastyFilters) {
  const spec = placeAtlas.dynastyKeyPlaces?.[dynastyId];
  if (!spec?.capitals?.length) fail(`dynastyKeyPlaces.${dynastyId} needs capitals`);
  if (!Array.isArray(spec?.keyCities) || spec.keyCities.length < 12 || spec.keyCities.length > 20) {
    fail(`dynastyKeyPlaces.${dynastyId} needs 12–20 key cities, found ${spec?.keyCities?.length ?? 0}`);
  }
  for (const id of [...(spec?.capitals ?? []), ...(spec?.keyCities ?? [])]) {
    if (!placeIds.has(id)) fail(`dynastyKeyPlaces.${dynastyId} unknown place ${id}`);
    const place = (placeAtlas.places ?? []).find((entry) => entry.id === id);
    if (!place?.relevantDynasties?.includes(dynastyId)) {
      fail(`dynastyKeyPlaces.${dynastyId} place ${id} must include ${dynastyId} in relevantDynasties`);
    }
  }
}
const omittedAncient = ['shenzhen', 'qingdao', 'harbin', 'dalian', 'wanchai', 'tsimshatsui', 'saiyingpun', 'pokfulam', 'taipei', 'keelung', 'baise'];
for (const id of omittedAncient) {
  const place = (placeAtlas.places ?? []).find((entry) => entry.id === id);
  if (place?.relevantDynasties?.includes('xia-shang-zhou') || place?.relevantDynasties?.includes('qin')) {
    fail(`place ${id} should be omitted from Xia-Shang-Zhou and Qin`);
  }
}
const keptAncientQin = ['yinxu', 'xian', 'luoyang', 'xianyang', 'qufu', 'linzi', 'guangzhou', 'chengdu', 'nanjing', 'hangzhou', 'suzhou'];
for (const id of keptAncientQin) {
  const place = (placeAtlas.places ?? []).find((entry) => entry.id === id);
  if (id !== 'xianyang' && id !== 'hangzhou' && !place?.relevantDynasties?.includes('xia-shang-zhou')) {
    fail(`place ${id} should remain relevant in Xia-Shang-Zhou`);
  }
  if (!place?.relevantDynasties?.includes('qin')) fail(`place ${id} should remain relevant in Qin`);
}
const tuenmun = (placeAtlas.places ?? []).find((entry) => entry.id === 'tuenmun');
if (tuenmun?.relevantDynasties?.includes('qin') || tuenmun?.relevantDynasties?.includes('han')) {
  fail('tuenmun should stay omitted from Qin and Han unless its timeline cites Qin-Han');
}
const canonicalDynastyNames = [
  ['xian', 'xia-shang-zhou', '鎬京'],
  ['xian', 'qin', '咸陽渭南'],
  ['xianyang', 'qin', '咸陽'],
  ['xian', 'han', '長安'],
  ['xian', 'sui', '大興'],
  ['xian', 'tang', '長安'],
  ['xian', 'ming', '西安'],
  ['beijing', 'han', '幽州'],
  ['beijing', 'sui', '涿郡'],
  ['beijing', 'tang', '幽州'],
  ['beijing', 'northern-song', '幽州（遼南京）'],
  ['beijing', 'southern-song', '燕京（金中都）'],
  ['beijing', 'yuan', '大都'],
  ['beijing', 'roc', '北平'],
  ['beijing', 'prc', '北京'],
  ['nanjing', 'three-kingdoms', '建業'],
  ['nanjing', 'jin-nb', '建康'],
  ['nanjing', 'ming', '應天（南京）'],
  ['nanjing', 'qing', '江寧'],
  ['kaifeng', 'northern-song', '東京（汴京）'],
  ['hangzhou', 'southern-song', '臨安'],
  ['hangzhou', 'northern-song', '杭州'],
  ['luoyang', 'xia-shang-zhou', '洛邑'],
  ['guangzhou', 'han', '番禺'],
  ['hongkong', 'tang', '屯門軍鎮'],
  ['hongkong', 'southern-song', '官富場（宋皇臺）'],
  ['hongkong', 'qing', '新安縣／香港'],
  ['yangzhou', 'sui', '江都'],
  ['yangzhou', 'tang', '揚州'],
  ['datong', 'jin-nb', '平城'],
  ['shenyang', 'qing', '盛京'],
  ['chongqing', 'roc', '陪都重慶'],
  ['dunhuang', 'tang', '沙州'],
];
for (const [id, dynastyId, expected] of canonicalDynastyNames) {
  const place = (placeAtlas.places ?? []).find((entry) => entry.id === id);
  if (place?.dynastyNames?.[dynastyId]?.['zh-HK'] !== expected) {
    fail(`canonical dynasty name ${id} ${dynastyId} should be ${expected}, found ${place?.dynastyNames?.[dynastyId]?.['zh-HK']}`);
  }
}
const visitableCount = (placeAtlas.places ?? []).filter((place) => place.visitableSite).length;
if (visitableCount < 400) fail(`place-names.json should keep a visual for every location, found ${visitableCount}`);
const galleryCapitals = ['beijing', 'xian', 'nanjing', 'luoyang', 'hangzhou', 'guangzhou', 'kaifeng', 'suzhou', 'chengdu', 'shanghai'];
for (const id of galleryCapitals) {
  const place = (placeAtlas.places ?? []).find((entry) => entry.id === id);
  const count = place?.visitableSites?.length ?? 0;
  if (count < 7 || count > 9) fail(`capital ${id} should have 7–9 visitableSites, found ${count}`);
}
const extraLandmarkPhotos = (placeAtlas.places ?? []).reduce((sum, place) => sum + Math.max(0, (place.visitableSites?.length ?? 0) - 1), 0);
if (extraLandmarkPhotos < 60 || extraLandmarkPhotos > 72) {
  fail(`expected 60–72 extra capital landmark photos, found ${extraLandmarkPhotos}`);
}
for (const key of ['navPlaces', 'placesTitle', 'placesIntro', 'placesSearch', 'placesPeriodAll', 'placesDynastyXiaShangZhou', 'placesDynastyQin', 'placesDynastyHan', 'placesDynastyThreeKingdoms', 'placesDynastyJinNb', 'placesDynastySui', 'placesDynastyTang', 'placesDynastyNorthernSong', 'placesDynastySouthernSong', 'placesDynastyYuan', 'placesDynastyMing', 'placesDynastyQing', 'placesDynastyRoc', 'placesDynastyPrc', 'placesAllLink', 'placesVisitableBadge', 'placesIllustrationBadge', 'placesIllustrationCredit', 'placesCardsTitle', 'placesRegionNav', 'placesRegionHongKong', 'placesZoomReset', 'placesCardCount', 'placesShownCount', 'placesRelevantCount', 'placesDynastyMultiHint', 'placesShowMore', 'placesShowMoreRows', 'placesClusters', 'placesAllPins', 'placesPinCount', 'placesLodCount', 'placesSitesBadge', 'placesGalleryPrev', 'placesGalleryNext', 'placesGalleryCount', 'placesZoomLandmarks', 'placesZoomOutLandmarks']) {
  if (!isLocalized(ui[key])) fail(`UI key ${key} incomplete`);
}
const placesBaseMap = readJson('src/data/places-base-map.json');
if (placesBaseMap.sourceMapId !== 'eurasia-silk-road') fail('places-base-map.json must be simplified from the Eurasia Silk Road atlas');
if (!placesBaseMap.land?.d || placesBaseMap.land.d.length > 90000) fail('places-base-map.json land path is missing or unexpectedly large');
if (placesBaseMap.land.fill !== '#f4efe4') fail('places-base-map.json must use a solid parchment fill');

// Each self-check links to the curriculum reading that teaches the answer.
// The same ID is used for a question across all locales and revision views.
const practiceIds = new Set(questions.keys());
function checkPracticeReference(q, lesson, readings) {
  if (q.accepted || !lesson.code) return readings.has(q.noteAnchor);
  const chapter = chapters[lesson.code];
  const anchor = q.noteAnchor;
  const matchesAnswer = label => label && LOCALES.every(lang => label[lang] === q.options?.[q.answer]?.[lang]);
  if (q.courseSource) {
    if (q.courseReading) {
      const doc = texts[q.courseSource] ?? furtherTexts.get(q.courseSource) ?? questions.get(q.courseSource)?.source;
      if (!isLocalized(q.courseReading) || !LOCALES.every(lang => doc?.reading[lang].startsWith(q.courseReading[lang]))) return false;
    }
    return (anchor === 'chapter-texts' && chapter.sources.includes(q.courseSource)) ||
      (anchor === 'sources' && lesson.sources.includes(q.courseSource));
  }
  if (q.courseMap) return lesson.maps.includes(q.courseMap) && anchor === 'atlas-' + lesson.maps.indexOf(q.courseMap);
  if (q.workshopCaption) return anchor === 'workshop' && isLocalized(q.workshopCaption);
  if (q.matching) {
    if ([...q.matching].sort().join() !== '0,1,2') return false;
    const answer = [0, 1, 2].map(i => (i + 1) + '–' + 'XYZ'[q.matching.indexOf(i)]).join(' · ');
    return anchor === 'compare' && LOCALES.every(locale => q.options[q.answer]?.[locale] === answer);
  }
  if (q.timeline) {
    checkTimelineQuestion(q, chapter);
    return q.timeline.eventIds.some(id => anchor === 'chapter-date-' + id);
  }
  if (q.extract) return guides[lesson.code].rows.some((row, i) => row.parts.some((part, j) =>
    anchor === `study-${lesson.code}-${i + 1}-${j + 1}` && matchesAnswer(part.title) &&
    LOCALES.every(lang => q.extract[lang] && part.body[lang].startsWith(q.extract[lang]))));
  if (readings.has(anchor)) return true;
  return chapter.people.some(id => anchor === 'chapter-person-' + id && matchesAnswer(profiles.find(p => p.id === id)?.name))
    || chapter.terms.some(id => anchor === 'chapter-term-' + id && matchesAnswer(glossary.find(t => t.id === id)?.term));
}
for (const grade of [...Object.keys(grades), ...Object.keys(dseLessons)]) {
  const bank = readJson(`src/data/practice/${grade}.json`);
  const lessons = grades[grade]?.topics ?? dseLessons[grade];
  if (Object.keys(bank).length !== lessons.length) fail(`${grade}: unexpected chapter quiz count`);
  for (const lesson of lessons) {
    const key = lesson.code ?? lesson.id;
    const items = bank[key] ?? [];
    const readings = new Map();
    if (lesson.sections) {
      for (const section of lesson.sections) {
        let paragraphs;
        for (const paragraph of section.body) {
          if (paragraph.point) {
            paragraphs = [];
            readings.set('study-' + paragraph.point.id, paragraphs);
          }
          paragraphs?.push(paragraph);
        }
      }
    } else {
      guides[key].rows.forEach((row, i) => row.parts.forEach((part, j) =>
        readings.set(`study-${key}-${i + 1}-${j + 1}`, [part.body])));
    }
    const choices = items.filter(q => !q.accepted);
    const existing = lesson.code ? 0 : quizSets.get('topic-' + key)?.questionIds.length;
    if (choices.length + existing !== 30 || items.length - choices.length < 10 ||
        new Set(choices.map(q => q.answer)).size !== 4) fail(`${key}: unbalanced chapter practice`);
    if (lesson.code && (!choices.some(q => q.courseMap) || !choices.some(q => q.workshopCaption) ||
        new Set(choices.map(q => q.courseSource).filter(Boolean)).size < 2 ||
        !choices.some(q => q.timeline?.skill === 'sequence') || !choices.some(q => q.matching))) {
      fail(`${key}: missing senior evidence questions`);
    }
    for (const locale of LOCALES) {
      if (new Set(items.map(q => q.stem[locale])).size !== items.length) fail(`${key}: repeated ${locale} prompt`);
    }
    for (const q of items) {
      if (!q.id?.startsWith(`q-${q.accepted ? 'blank' : 'study'}-${key}-`) || practiceIds.has(q.id) ||
          !checkPracticeReference(q, lesson, readings) || !isLocalized(q.stem)) fail(`${key}: invalid practice item ${q.id}`);
      practiceIds.add(q.id);
      if (q.accepted) {
        for (const locale of LOCALES) {
          const forms = q.accepted[locale];
          if (q.stem[locale].split('_').length !== 2 || !Array.isArray(forms) || !forms.length ||
              forms.some(text => typeof text !== 'string' || !text.trim()) || new Set(forms).size !== forms.length) {
            fail(`${q.id}: invalid ${locale} blank or answer variants`);
          } else if (!readings.get(q.noteAnchor)?.some(p =>
            forms.some(answer => p[locale].toLowerCase().includes(answer.toLowerCase())))) {
            fail(`${q.id}: no accepted ${locale} answer in the linked reading`);
          }
        }
      } else if (q.options?.length !== 4 || !q.options.every(isLocalized) || !isLocalized(q.explanation) ||
          ![0,1,2,3].includes(q.answer) || LOCALES.some(lang => new Set(q.options.map(o => o[lang])).size !== 4)) {
        fail(`${q.id}: invalid choice or explanation`);
      }
    }
  }
}

const glossaryVisuals = readJson('src/data/glossary-visuals.json');
const glossaryVisualStyles = new Set(['concrete_manhua', 'institutional_diagram', 'historical_map']);
const glossaryImageDir = 'public/images/glossary';
const allDiagramIds = new Set(
  ['s1', 's2', 's3', 's4', 's5', 's6'].flatMap((grade) =>
    readdirSync(`src/data/${grade}/diagrams`).filter((name) => name.endsWith('.json')).map((name) => name.replace(/\.json$/, '')),
  ),
);
const allSimulationIds = new Set(
  ['s1', 's2', 's3', 's4', 's5', 's6'].flatMap((grade) =>
    readdirSync(`src/data/${grade}/simulations`).filter((name) => name.endsWith('.json')).map((name) => name.replace(/\.json$/, '')),
  ),
);
if (!existsSync(glossaryImageDir)) fail('missing public/images/glossary');
else {
  const imageIds = new Set(glossary.map((term) => term.id));
  const imageFiles = readdirSync(glossaryImageDir).filter((name) => name.endsWith('.jpg'));
  const companionFiles = new Set();
  const dualVisualIds = [
    'muye-battlefield', 'julu-battlefield', 'gaixia-battlefield', 'red-cliffs', 'suiyang-fortress',
    'yamen', 'yellow-sea-battle', 'dagu-forts', 'taierzhuang-battlefield',
    'chengpu-battlefield', 'changping-battlefield', 'guandu-battlefield', 'yiling-battlefield',
    'feishui-battlefield', 'tumubao-fortress', 'sarhu-battlefield', 'xiangyang-fortress', 'songhu-battlefield',
    'mobei-battle', 'jin-conquest-of-wu', 'sui-conquest-of-chen', 'battle-of-talas',
    'yellow-turban-rebellion', 'battle-of-kunyang', 'battle-of-zhuolu', 'guiling-maling-battles',
    'battle-of-yancheng', 'battle-of-poyang-lake', 'jingnan-campaign', 'battle-of-ningyuan',
    'defense-of-beijing-1449', 'battle-of-diaoyucheng', 'battle-of-caishi', 'battle-of-yaksa',
    'battle-of-wuhan', 'hundred-regiments-offensive', 'battle-of-hong-kong', 'yangtze-crossing-campaign',
    'huanghuagang-uprising', 'battle-of-pingxingguan', 'korean-war', 'tingsiqiao-heshengqiao',
    'battle-of-xiangzhou', 'battle-of-humen',
  ];
  function jpegInfo(path) {
    const data = readFileSync(path);
    if (data.length < 4 || data[0] !== 0xff || data[1] !== 0xd8) return null;
    let i = 2;
    while (i < data.length - 8) {
      if (data[i] !== 0xff) {
        i += 1;
        continue;
      }
      const marker = data[i + 1];
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        return { height: data.readUInt16BE(i + 5), width: data.readUInt16BE(i + 7), components: data[i + 9] };
      }
      if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        i += 2;
        continue;
      }
      i += 2 + data.readUInt16BE(i + 2);
    }
    return null;
  }
  for (const term of glossary) {
    const path = `${glossaryImageDir}/${term.id}.jpg`;
    if (!existsSync(path) || statSync(path).size === 0) fail(`missing glossary illustration ${term.id}`);
    const visual = glossaryVisuals[term.id];
    if (!visual) fail(`missing glossary visual ${term.id}`);
    else {
      if (!glossaryVisualStyles.has(visual.visualStyle)) fail(`glossary ${term.id} has invalid visualStyle`);
      if (!Array.isArray(visual.diagrams) || !Array.isArray(visual.simulations)) {
        fail(`glossary ${term.id} visual links must be arrays`);
      } else {
        if (new Set(visual.diagrams).size !== visual.diagrams.length) fail(`glossary ${term.id} repeats a diagram`);
        if (new Set(visual.simulations).size !== visual.simulations.length) fail(`glossary ${term.id} repeats a simulation`);
        for (const diagramId of visual.diagrams) {
          if (!allDiagramIds.has(diagramId)) fail(`glossary ${term.id} unknown diagram ${diagramId}`);
        }
        for (const simulationId of visual.simulations) {
          if (!allSimulationIds.has(simulationId)) fail(`glossary ${term.id} unknown simulation ${simulationId}`);
        }
      }
      const hasCompanion = Boolean(visual.companionImage || visual.companionStyle);
      if (hasCompanion) {
        if (!visual.companionImage || !visual.companionStyle) fail(`glossary ${term.id} companion visual is incomplete`);
        else {
          if (!glossaryVisualStyles.has(visual.companionStyle)) fail(`glossary ${term.id} has invalid companionStyle`);
          if (visual.companionStyle === visual.visualStyle) fail(`glossary ${term.id} companionStyle must differ from visualStyle`);
          const expected = visual.companionStyle === 'historical_map' ? `${term.id}-map.jpg` : `${term.id}-scene.jpg`;
          if (visual.companionImage !== expected) fail(`glossary ${term.id} companionImage ${visual.companionImage} != ${expected}`);
          const companionPath = `${glossaryImageDir}/${visual.companionImage}`;
          if (!existsSync(companionPath) || statSync(companionPath).size === 0) fail(`missing glossary companion illustration ${visual.companionImage}`);
          else {
            const info = jpegInfo(companionPath);
            if (!info || info.width !== 768 || info.height !== 512 || info.components !== 3) {
              fail(`glossary companion ${visual.companionImage} must be a 768x512 RGB JPEG`);
            }
          }
          companionFiles.add(visual.companionImage);
        }
      }
    }
  }
  if (dualVisualIds.length !== 44) fail('dual-visual battle list must contain 44 ids');
  for (const id of dualVisualIds) {
    const visual = glossaryVisuals[id];
    if (!visual?.companionImage || !visual?.companionStyle) fail(`dual-visual battle ${id} is missing a companion visual`);
    const styles = new Set([visual?.visualStyle, visual?.companionStyle]);
    if (!styles.has('concrete_manhua') || !styles.has('historical_map')) {
      fail(`dual-visual battle ${id} must include both a historical scene and a battle map`);
    }
  }
  for (const [id, visual] of Object.entries(glossaryVisuals)) {
    if ((visual.companionImage || visual.companionStyle) && !dualVisualIds.includes(id)) {
      fail(`unexpected companion visual on ${id}`);
    }
  }
  for (const name of imageFiles) {
    if (!imageIds.has(name.slice(0, -4)) && !companionFiles.has(name)) fail(`orphan glossary illustration ${name}`);
  }
  if (imageFiles.length !== glossary.length + companionFiles.size) {
    fail(`glossary illustration count ${imageFiles.length} != ${glossary.length + companionFiles.size}`);
  }
  if (companionFiles.size !== 44) fail(`glossary companion illustration count ${companionFiles.size} != 44`);
  if (glossary.length !== 462) fail(`glossary term count ${glossary.length} != 462`);
  for (const id of Object.keys(glossaryVisuals)) {
    if (!imageIds.has(id)) fail(`orphan glossary visual ${id}`);
  }
}

const glossaryMapLocators = readJson('src/data/glossary-map-locators.json');
const glossaryLocatorBase = readJson('src/data/glossary-locator-base.json');
const eurasiaMap = readJson('src/data/simulations/eurasia-silk-road-base-map.json');
const locatorFrame = eurasiaMap.projection.frame;
const locatorView = String(glossaryLocatorBase.viewBox || '').split(/\s+/).map(Number);
const locatorComponent = readFileSync('src/components/ChinaLocator.astro', 'utf8');
if (!locatorComponent.includes('<g id="china-locator-base"')) fail('China locator base must be a <g> so <use> keeps the same origin');
if (locatorComponent.includes('<symbol id="china-locator-base"')) fail('China locator base must not use a symbol viewBox');
if (!locatorComponent.includes('id="china-locator-clip"')) fail('China locator base must clip to the locator viewBox');
if (glossaryLocatorBase.sourceMapId !== 'eurasia-silk-road') fail('glossary locator base must reuse the Eurasia Silk Road map');
if (glossaryLocatorBase.sourcePlacesMapId !== 'places-base-map') fail('glossary locator base must reuse the places Natural Earth silhouette');
if (!glossaryLocatorBase.land?.d || glossaryLocatorBase.land.d.length < 1000) fail('glossary locator base missing simplified coastline');
{
  const [vx, vy, vw, vh] = locatorView;
  const coords = [...String(glossaryLocatorBase.land.d).matchAll(/-?\d*\.?\d+/g)].map((match) => Number(match[0]));
  for (let i = 0; i < coords.length; i += 2) {
    const x = coords[i];
    const y = coords[i + 1];
    if (x < vx - 0.05 || x > vx + vw + 0.05 || y < vy - 0.05 || y > vy + vh + 0.05) {
      fail(`glossary locator land coordinate ${x},${y} sits outside the locator viewBox`);
      break;
    }
  }
}
if (!Array.isArray(glossaryLocatorBase.rivers) || glossaryLocatorBase.rivers.map((river) => river.id).join(',') !== 'yellow-river,yangtze-river') {
  fail('glossary locator base must include Yellow River and Yangtze River');
}
if (locatorView.length !== 4 || locatorView.some((value) => !Number.isFinite(value))) fail('glossary locator base has invalid viewBox');
const historicalMapIds = Object.entries(glossaryVisuals)
  .filter(([, visual]) => visual.visualStyle === 'historical_map')
  .map(([id]) => id);
if (historicalMapIds.length !== 141) fail(`historical_map count ${historicalMapIds.length} != 141`);
const extraLocatorIds = [
  'muye-battlefield', 'julu-battlefield', 'gaixia-battlefield', 'red-cliffs', 'suiyang-fortress',
  'yamen', 'yellow-sea-battle', 'dagu-forts', 'taierzhuang-battlefield',
  'chu-han', 'jingkang-incident', 'red-turbans', 'taiping', 'jiawu-war', 'boxers', 'xinhai',
  'northern-expedition', 'long-march', 'mukden', 'july-seventh', 'hk-occupation', 'east-river-column',
  'civil-war', 'campaigns',
  'yangshao', 'liangzhu', 'hemudu-culture', 'hongshan-culture', 'sanxingdui-site', 'qufu-confucian-site',
  'yungang-longmen-grottos', 'mogao-caves', 'leechenguk-han-tomb', 'tuen-mun', 'bianjing', 'dadu',
  'beijing-capital', 'ming-wall', 'jingdezhen-porcelain', 'chengde-mountain-resort', 'lhasa-tibet-city',
  'yuanmingyuan-gardens', 'guanfuchang-sung-wong-toi', 'hk-lineage-walled-villages', 'zunyi-conference-site',
  'whampoa-academy', 'lingnan', 'western-regions', 'silk-road', 'southward-migration', 'grand-canal',
  'xuanzang-journey', 'zheng-he-voyages', 'treaty-ports', 'foreign-concessions', 'chenqiao',
  'southern-crossing', 'xian-incident', 'liberation-hk', 'bandung-conference',
  'mobei-battle', 'jin-conquest-of-wu', 'sui-conquest-of-chen', 'battle-of-talas',
  'yellow-turban-rebellion', 'battle-of-kunyang', 'battle-of-zhuolu', 'guiling-maling-battles',
  'battle-of-yancheng', 'battle-of-poyang-lake', 'jingnan-campaign', 'battle-of-ningyuan',
  'defense-of-beijing-1449', 'battle-of-diaoyucheng', 'battle-of-caishi', 'battle-of-yaksa',
  'battle-of-wuhan', 'hundred-regiments-offensive', 'battle-of-hong-kong', 'yangtze-crossing-campaign',
  'huanghuagang-uprising', 'battle-of-pingxingguan', 'korean-war', 'tingsiqiao-heshengqiao',
  'battle-of-xiangzhou', 'battle-of-humen',
];
const locatorIds = [...historicalMapIds, ...extraLocatorIds];
function locatorCoordOk(lon, lat, scope) {
  const latMax = scope === 'eurasia' ? 54.2 : locatorFrame.lat1;
  return Number.isFinite(lon) && Number.isFinite(lat)
    && lon >= locatorFrame.lon0 && lon <= locatorFrame.lon1
    && lat >= locatorFrame.lat0 && lat <= latMax;
}
function locatorProjectedOk(lon, lat) {
  const [x, y] = projectOn(eurasiaMap, lon, lat);
  const [vx, vy, vw, vh] = locatorView;
  return x >= vx && x <= vx + vw && y >= vy && y <= vy + vh;
}
for (const id of locatorIds) {
  const locator = glossaryMapLocators[id];
  if (!locator) {
    fail(`missing glossary map locator ${id}`);
    continue;
  }
  if (locator.scope !== 'china' && locator.scope !== 'eurasia') fail(`glossary locator ${id} has invalid scope`);
  if (!Array.isArray(locator.center) || locator.center.length !== 2 || !locatorCoordOk(locator.center[0], locator.center[1], locator.scope)) {
    fail(`glossary locator ${id} has invalid center`);
  } else if (!locatorProjectedOk(locator.center[0], locator.center[1])) {
    fail(`glossary locator ${id} center projects outside the locator viewBox`);
  }
  if (!isLocalized(locator.caption)) fail(`glossary locator ${id} caption incomplete`);
  if (locator.bbox) {
    if (!Array.isArray(locator.bbox) || locator.bbox.length !== 4 || locator.bbox.some((value) => !Number.isFinite(value))) {
      fail(`glossary locator ${id} has invalid bbox`);
    } else {
      const [minLon, minLat, maxLon, maxLat] = locator.bbox;
      if (!(minLon < maxLon && minLat < maxLat)) fail(`glossary locator ${id} bbox is inverted`);
      for (const [lon, lat] of [[minLon, minLat], [minLon, maxLat], [maxLon, minLat], [maxLon, maxLat], locator.center]) {
        if (!locatorCoordOk(lon, lat, locator.scope) || !locatorProjectedOk(lon, lat)) fail(`glossary locator ${id} bbox is outside locator bounds`);
      }
    }
  }
  if (locator.points) {
    if (!Array.isArray(locator.points) || locator.points.length < 2) fail(`glossary locator ${id} needs at least two route points`);
    else {
      for (const point of locator.points) {
        if (!Array.isArray(point) || point.length !== 2 || !locatorCoordOk(point[0], point[1], locator.scope) || !locatorProjectedOk(point[0], point[1])) {
          fail(`glossary locator ${id} has an out-of-bounds route point`);
        }
      }
    }
  }
}
for (const id of extraLocatorIds) {
  if (historicalMapIds.includes(id)) fail(`extra glossary locator ${id} is already a historical_map`);
}
for (const id of Object.keys(glossaryMapLocators)) {
  if (!locatorIds.includes(id)) fail(`orphan glossary map locator ${id}`);
}
if (Object.keys(glossaryMapLocators).length !== locatorIds.length) {
  fail(`glossary map locator count ${Object.keys(glossaryMapLocators).length} != ${locatorIds.length}`);
}
if (locatorIds.length !== 227) fail(`glossary locator id count ${locatorIds.length} != 227`);

if (errors.length) {
  console.error(`check failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('check: curriculum, S1–S6 data, locales, comics, diagrams, and quizzes look consistent.');
