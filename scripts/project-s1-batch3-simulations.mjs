#!/usr/bin/env node
/**
 * Project Batch 3 S1 atlas simulations.
 * Han–Xiongnu / Silk Road and Tang maritime routes use the Eurasia Albers map.
 * Chibi / Feishui uses the zoomed Middle Yangtze–Huai Albers map.
 *
 * Usage: node scripts/project-s1-batch3-simulations.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'src/data/s1/simulations');
const EURASIA = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/eurasia-silk-road-base-map.json'), 'utf8'));
const YANGTZE = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/middle-yangtze-huai-base-map.json'), 'utf8'));

function rad(deg) { return (deg * Math.PI) / 180; }
function round1(n) { return Math.round(n * 10) / 10; }

function projectOn(map, lon, lat) {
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

function densify(points, step = 0.28) {
  const out = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.round(dist / step));
    for (let k = 1; k <= n; k++) {
      const t = k / n;
      out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
    }
  }
  return out;
}

function pathFrom(map, points) {
  const projected = densify(points.map(([lon, lat]) => projectOn(map, lon, lat)), 7.5);
  return `M${projected[0][0]} ${projected[0][1]}${projected.slice(1).map(([x, y]) => `L${round1(x)} ${round1(y)}`).join('')}Z`;
}

function loc(zhHK, zhCN, en) {
  return { 'zh-HK': zhHK, 'zh-CN': zhCN, en };
}

function xy(map, lon, lat) {
  const [x, y] = projectOn(map, lon, lat);
  return { lon, lat, x, y };
}

function arrowGeom(from, to, bend = 26) {
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2;
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  return {
    from,
    to,
    controlPoint: [round1(mx - (dy / len) * bend), round1(my + (dx / len) * bend)],
  };
}

function makeArrow(id, fromPlace, toPlace, label, bend, labelOffset, labelOffsetEn, kind) {
  const from = [fromPlace.x, fromPlace.y];
  const to = [toPlace.x, toPlace.y];
  const arrow = { id, ...arrowGeom(from, to, bend), label, labelOffset, labelOffsetEn };
  if (kind) arrow.kind = kind;
  return arrow;
}

function territory(map, id, faction, annexedYear, ring, labelLonLat, note) {
  const [x, y] = projectOn(map, labelLonLat[0], labelLonLat[1]);
  return { id, faction, annexedYear, d: pathFrom(map, ring), label: { x, y }, note };
}

function capital(map, id, faction, name, lon, lat, label, labelEn, note) {
  return { id, faction, name, ...xy(map, lon, lat), label, labelEn, note };
}

const DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，疆域只顯示相對範圍與進軍方向，並非精確古界。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，疆域只显示相对范围与进军方向，并非精确古界。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Territories show approximate relative extent and campaign directions, not precise ancient borders.',
);

const hanPlaces = {
  changan: xy(EURASIA, 108.94, 34.26),
  dunhuang: xy(EURASIA, 94.66, 40.14),
  loulan: xy(EURASIA, 89.91, 40.52),
  qiuci: xy(EURASIA, 82.96, 41.72),
  shule: xy(EURASIA, 75.99, 39.47),
  dayuan: xy(EURASIA, 71.78, 40.38),
  yuezhi: xy(EURASIA, 66.90, 36.76),
  parthia: xy(EURASIA, 51.39, 35.69),
};

const hanXiongnu = {
  id: 'han-xiongnu-silk-road',
  grade: 's1',
  topicId: 'han-politics-exchange',
  periodId: 'qin-han',
  baseMapId: 'eurasia-silk-road',
  showPasses: false,
  homeFactionId: 'han',
  title: loc('漢匈戰爭與陸上絲綢之路', '汉匈战争与陆上丝绸之路', 'Han–Xiongnu wars and the overland Silk Road'),
  subtitle: loc('前 138–公元 97 年｜由張騫鑿空到班超再通西域', '前 138–公元 97 年｜由张骞凿空到班超再通西域', '138 BCE–97 CE · From Zhang Qian’s opening of the routes to Ban Chao'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('漢與匈奴', '汉与匈奴', 'Han and Xiongnu'),
  unifiedNote: loc('絲路貫通：長安經河西、塔里木綠洲連到中亞與安息方向。', '丝路贯通：长安经河西、塔里木绿洲连到中亚与安息方向。', 'The routes linked Chang’an through Hexi and the Tarim oases towards Central Asia and Parthia.'),
  factions: [
    { id: 'han', name: loc('漢', '汉', 'Han'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'xiongnu', name: loc('匈奴', '匈奴', 'Xiongnu'), color: '#3d5a4c', ink: '#fff8ee' },
    { id: 'western', name: loc('西域', '西域', 'Western Regions'), color: '#3d6f78', ink: '#fff8ee' },
    { id: 'central-asia', name: loc('中亞', '中亚', 'Central Asia'), color: '#6a4d7a', ink: '#fff8ee' },
  ],
  territories: [
    territory(EURASIA, 'guanzhong', 'han', null, [[104.2, 32.4], [111.8, 32.6], [114.6, 35.8], [112.2, 39.4], [106.4, 39.2], [103.6, 35.6]], [112.6, 37.4], loc('關中以長安為中心，是漢廷遣使與出兵西域的起點。', '关中以长安为中心，是汉廷遣使与出兵西域的起点。', 'Guanzhong, centred on Chang’an, was the starting point for Han missions and armies going west.')),
    territory(EURASIA, 'hexi', 'xiongnu', -121, [[93.2, 37.4], [102.8, 36.6], [104.4, 39.8], [100.2, 41.6], [94.4, 41.2]], [101.6, 36.4], loc('河西走廊介於祁連山與北面沙漠之間，是中原通往西域的門戶。', '河西走廊介于祁连山与北面沙漠之间，是中原通往西域的门户。', 'The Hexi Corridor, between the Qilian mountains and the northern desert, was the gateway from the Central Plains to the Western Regions.')),
    territory(EURASIA, 'tarim', 'western', -60, [[76.2, 36.4], [91.6, 36.8], [93.4, 42.4], [86.2, 43.6], [77.4, 42.2]], [84.8, 36.6], loc('塔里木盆地南北緣有綠洲城邦，商旅沿水源前進。', '塔里木盆地南北缘有绿洲城邦，商旅沿水源前进。', 'Oasis states lined the Tarim Basin. Travellers moved from water source to water source.')),
    territory(EURASIA, 'steppe', 'xiongnu', null, [[96.0, 42.4], [112.5, 41.8], [114.8, 46.6], [100.4, 47.2], [94.2, 45.0]], [108.8, 46.2], loc('匈奴控制漠南漠北，漢初主要以和親與財物減少衝突。', '匈奴控制漠南漠北，汉初主要以和亲与财物减少冲突。', 'The Xiongnu held the steppe. Early Han rulers used marriage alliances and gifts to limit conflict.')),
    territory(EURASIA, 'central-asia', 'central-asia', null, [[62.4, 35.2], [75.2, 35.6], [76.4, 41.8], [70.2, 43.2], [63.0, 40.4]], [62.6, 36.8], loc('大宛、大月氏在蔥嶺以西。張騫西使原為聯絡大月氏。', '大宛、大月氏在葱岭以西。张骞西使原为联络大月氏。', 'Dayuan and the Yuezhi lay west of the Pamirs. Zhang Qian’s first mission sought an alliance with the Yuezhi.')),
  ],
  capitals: [
    capital(EURASIA, 'changan', 'han', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('西漢都城。張騫由此出發西使。', '西汉都城。张骞由此出发西使。', 'Western Han capital. Zhang Qian set out from here.')),
    capital(EURASIA, 'dunhuang', 'han', loc('敦煌／玉門關', '敦煌／玉门关', 'Dunhuang / Yumen'), 94.66, 40.14, { dx: 16, dy: -18 }, { dx: 18, dy: -20 }, loc('河西西端。漢在此設郡，並以玉門關控扼通往西域的道路。', '河西西端。汉在此设郡，并以玉门关控扼通往西域的道路。', 'Western end of Hexi. Han set a commandery here and guarded the road west at Yumen Pass.')),
    capital(EURASIA, 'loulan', 'western', loc('樓蘭', '楼兰', 'Loulan'), 89.91, 40.52, { dx: 34, dy: 28 }, { dx: 38, dy: 30 }, loc('塔里木東緣綠洲，是出敦煌後南北道分途前後的重要據點。', '塔里木东缘绿洲，是出敦煌后南北道分途前后的重要据点。', 'An oasis on the eastern Tarim, important after the routes left Dunhuang.')),
    capital(EURASIA, 'qiuci', 'western', loc('龜茲', '龟兹', 'Qiuci'), 82.96, 41.72, { dx: 14, dy: -18 }, { dx: 16, dy: -20 }, loc('天山南麓綠洲，位於塔里木北道。', '天山南麓绿洲，位于塔里木北道。', 'An oasis south of the Tian Shan on the northern Tarim route.')),
    capital(EURASIA, 'shule', 'western', loc('疏勒', '疏勒', 'Shule'), 75.99, 39.47, { dx: -14, dy: -16 }, { dx: -16, dy: -18 }, loc('塔里木西緣綠洲，近蔥嶺東口。', '塔里木西缘绿洲，近葱岭东口。', 'A western Tarim oasis near the eastern approach to the Pamirs.')),
    capital(EURASIA, 'dayuan', 'central-asia', loc('大宛', '大宛', 'Dayuan'), 71.78, 40.38, { dx: 18, dy: -16 }, { dx: 22, dy: -18 }, loc('費爾干納一帶。張騫副使曾到大宛。', '费尔干纳一带。张骞副使曾到大宛。', 'The Fergana region. Zhang Qian’s deputies visited Dayuan.')),
    capital(EURASIA, 'yuezhi', 'central-asia', loc('大月氏', '大月氏', 'Yuezhi'), 66.90, 36.76, { dx: 16, dy: 18 }, { dx: 20, dy: 20 }, loc('張騫西使原欲聯絡大月氏。他抵達時，大月氏已在西面找到新的牧地。', '张骞西使原欲联络大月氏。他抵达时，大月氏已在西面找到新的牧地。', 'Zhang Qian first sought the Yuezhi. By the time he arrived they had settled farther west.')),
    capital(EURASIA, 'parthia', 'central-asia', loc('安息方向', '安息方向', 'Parthia'), 51.39, 35.69, { dx: 16, dy: -12 }, { dx: 18, dy: -14 }, loc('圖上標示通往安息的方向。公元 97 年甘英西行，止於大海，未再前進。', '图上标示通往安息的方向。公元 97 年甘英西行，止于大海，未再前进。', 'The marker shows the direction of Parthia. In 97 CE Gan Ying travelled west, reached the sea and turned back.')),
  ],
  phases: [
    {
      id: 'zhang-qian-first',
      year: -138,
      yearLabel: loc('前 138–126 年', '前 138–126 年', '138–126 BCE'),
      fallen: null,
      label: loc('張騫首使西域', '张骞首使西域', 'Zhang Qian’s first western mission'),
      summary: loc('漢武帝遣張騫出長安，原為聯絡大月氏夾擊匈奴。張騫被匈奴扣留多年，雖未結盟，卻帶回西域地理與交通消息。史家稱此行「鑿空」。', '汉武帝遣张骞出长安，原为联络大月氏夹击匈奴。张骞被匈奴扣留多年，虽未结盟，却带回西域地理与交通消息。史家称此行「凿空」。', 'Emperor Wu sent Zhang Qian from Chang’an to seek a Yuezhi alliance against the Xiongnu. Detained for years, Zhang Qian failed to secure the alliance but brought back news of routes and places. Historians call this opening of the routes zao kong.'),
      keyTakeaway: loc('一次尋求軍事盟友的出使，帶回了後來商路與外交所依據的地理知識。', '一次寻求军事盟友的出使，带回了后来商路与外交所依据的地理知识。', 'A mission meant to find a military ally brought back the geographic knowledge later routes and diplomacy relied on.'),
      ownership: { guanzhong: 'han', hexi: 'xiongnu', tarim: 'western', steppe: 'xiongnu', 'central-asia': 'central-asia' },
      arrows: [makeArrow('zhang-west', hanPlaces.changan, hanPlaces.yuezhi, loc('張騫西使', '张骞西使', 'Zhang Qian west'), 108, { x: -14, y: 82 }, { x: -18, y: 84 })],
      highlightCapitals: ['changan', 'yuezhi'],
      relatedFigures: ['emperor-wu', 'zhang-qian'],
      relatedComics: ['zhangqian-western-regions'],
    },
    {
      id: 'hexi-mobei',
      year: -121,
      yearLabel: loc('前 121–119 年', '前 121–119 年', '121–119 BCE'),
      fallen: null,
      label: loc('收復河西與漠北之戰', '收复河西与漠北之战', 'Hexi recovered and the Mobei campaign'),
      summary: loc('前 121 年霍去病進軍河西。漢廷其後在河西設郡、駐兵和屯田。前 119 年衞青、霍去病分路深入漠北。河西走廊打通後，中原通往西域的門戶不再由匈奴獨控。', '前 121 年霍去病进军河西。汉廷其后在河西设郡、驻兵和屯田。前 119 年卫青、霍去病分路深入漠北。河西走廊打通后，中原通往西域的门户不再由匈奴独控。', 'In 121 BCE Huo Qubing campaigned in Hexi. Han then set commanderies, garrisons and farm colonies there. In 119 BCE Wei Qing and Huo Qubing advanced separately north of the Gobi. After Hexi was secured, the Xiongnu no longer solely controlled the gateway to the Western Regions.'),
      keyTakeaway: loc('河西四郡把長安與西域綠洲連成一條較穩定的通道。', '河西四郡把长安与西域绿洲连成一条较稳定的通道。', 'The Hexi commanderies linked Chang’an to the Western Region oases by a more stable corridor.'),
      ownership: { guanzhong: 'han', hexi: 'han', tarim: 'western', steppe: 'xiongnu', 'central-asia': 'central-asia' },
      arrows: [
        makeArrow('huo-hexi', hanPlaces.changan, hanPlaces.dunhuang, loc('霍去病出河西', '霍去病出河西', 'Huo Qubing to Hexi'), 36, { x: -8, y: -32 }, { x: -10, y: -34 }),
      ],
      highlightCapitals: ['changan', 'dunhuang'],
      relatedFigures: ['emperor-wu', 'wei-qing', 'huo-qubing'],
      relatedComics: [],
    },
    {
      id: 'protectorate',
      year: -60,
      yearLabel: loc('前 119–前 60 年', '前 119–前 60 年', '119–60 BCE'),
      fallen: null,
      label: loc('再使西域與設西域都護', '再使西域与设西域都护', 'Second mission and the Protectorate'),
      summary: loc('張騫第二次出使以烏孫為主要對象，又派副使分赴大宛、安息等地。漢與西域往來增加。漢宣帝神爵二年，即公元前 60 年，設西域都護，漢廷能更持續地與綠洲各國交涉。', '张骞第二次出使以乌孙为主要对象，又派副使分赴大宛、安息等地。汉与西域往来增加。汉宣帝神爵二年，即公元前 60 年，设西域都护，汉廷能更持续地与绿洲各国交涉。', 'Zhang Qian’s second mission went chiefly to the Wusun, with deputies to Dayuan, Parthia and other places. Contact increased. In 60 BCE, the second year of Shenjue under Emperor Xuan, Han established the Protectorate of the Western Regions.'),
      keyTakeaway: loc('西域都護使漢廷能較持續地保護往來，而不只靠一次出使。', '西域都护使汉廷能较持续地保护往来，而不只靠一次出使。', 'The Protectorate let the Han court deal with the oasis states more continuously than a single mission could.'),
      ownership: { guanzhong: 'han', hexi: 'han', tarim: 'han', steppe: 'xiongnu', 'central-asia': 'central-asia' },
      arrows: [makeArrow('to-tarim', hanPlaces.dunhuang, hanPlaces.qiuci, loc('北道綠洲', '北道绿洲', 'Northern oases'), 62, { x: -28, y: 92 }, { x: -32, y: 94 })],
      highlightCapitals: ['dunhuang', 'loulan', 'qiuci', 'shule'],
      relatedFigures: ['zhang-qian', 'emperor-wu'],
      relatedComics: ['zhangqian-western-regions'],
    },
    {
      id: 'ban-chao',
      year: 73,
      yearLabel: loc('公元 73–97 年', '公元 73–97 年', '73–97 CE'),
      fallen: null,
      label: loc('班超經營西域與甘英西行', '班超经营西域与甘英西行', 'Ban Chao and Gan Ying'),
      summary: loc('東漢班超投筆從戎，在西域聯合當地勢力，恢復與多地的聯繫。公元 97 年，班超派甘英出使大秦。甘英到了大海邊，聽說航程漫長而折返。', '东汉班超投笔从戎，在西域联合当地势力，恢复与多地的联系。公元 97 年，班超派甘英出使大秦。甘英到了大海边，听说航程漫长而折返。', 'Under Eastern Han, Ban Chao left clerical work for the Western Regions and rebuilt ties with local powers. In 97 CE he sent Gan Ying towards Daqin. Gan Ying reached the sea, heard how long the voyage could be, and turned back.'),
      keyTakeaway: loc('東漢再通西域，使陸上往來重新活躍，但甘英並未抵達大秦本土。', '东汉再通西域，使陆上往来重新活跃，但甘英并未抵达大秦本土。', 'Eastern Han restored overland contact. Gan Ying did not reach the Roman heartland.'),
      ownership: { guanzhong: 'han', hexi: 'han', tarim: 'han', steppe: 'xiongnu', 'central-asia': 'central-asia' },
      arrows: [makeArrow('gan-ying', hanPlaces.shule, hanPlaces.parthia, loc('甘英西行', '甘英西行', 'Gan Ying west'), 88, { x: 18, y: 72 }, { x: 22, y: 74 })],
      highlightCapitals: ['shule', 'parthia', 'changan'],
      relatedFigures: ['ban-chao'],
      relatedComics: [],
    },
    {
      id: 'silk-exchange',
      year: 97,
      yearLabel: loc('絲路交流', '丝路交流', 'Silk Road exchange'),
      fallen: null,
      label: loc('絲綢、良馬與佛教往來', '丝绸、良马与佛教往来', 'Silk, horses and Buddhist teaching'),
      summary: loc('陸上絲路貫通長安、河西走廊、塔里木南北道至中亞與安息方向。絲綢、漆器向西流傳；葡萄、苜蓿、良馬向東傳入。佛教也隨僧侶和商旅逐漸東傳。一匹蜀布可以幾經轉手，每個商人只走一段路。', '陆上丝路贯通长安、河西走廊、塔里木南北道至中亚与安息方向。丝绸、漆器向西流传；葡萄、苜蓿、良马向东传入。佛教也随僧侣和商旅逐渐东传。一匹蜀布可以几经转手，每个商人只走一段路。', 'The overland routes linked Chang’an, Hexi and the Tarim oases towards Central Asia and Parthia. Silk and lacquerware travelled west. Grapes, alfalfa and horses travelled east, as did Buddhist teachings. A length of cloth could change hands many times.'),
      keyTakeaway: loc('絲綢之路是多條商路連成的網絡，不是單一次遠行就能走完的直線。', '丝绸之路是多条商路连成的网络，不是单一次远行就能走完的直线。', 'The Silk Road was a network of connected routes, not a single unbroken journey.'),
      ownership: { guanzhong: 'han', hexi: 'han', tarim: 'han', steppe: 'xiongnu', 'central-asia': 'central-asia' },
      arrows: [
        makeArrow('silk-west', hanPlaces.changan, hanPlaces.shule, loc('絲綢西行', '丝绸西行', 'Silk west'), -44, { x: 0, y: 30 }, { x: 0, y: 32 }),
        makeArrow('horses-east', hanPlaces.dayuan, hanPlaces.changan, loc('良馬東來', '良马东来', 'Horses east'), 60, { x: 0, y: -36 }, { x: 0, y: -38 }),
      ],
      highlightCapitals: ['changan', 'dunhuang', 'dayuan'],
      relatedFigures: ['zhang-qian', 'ban-chao', 'emperor-wu'],
      relatedComics: [],
    },
  ],
};

const tangPlaces = {
  changan: xy(EURASIA, 108.94, 34.26),
  dunhuang: xy(EURASIA, 94.66, 40.14),
  lhasa: xy(EURASIA, 91.17, 29.65),
  nalanda: xy(EURASIA, 85.44, 25.14),
  yangzhou: xy(EURASIA, 119.41, 32.39),
  nara: xy(EURASIA, 135.80, 34.69),
  guangzhou: xy(EURASIA, 113.26, 23.13),
  tuenmun: xy(EURASIA, 113.97, 22.39),
  kedah: xy(EURASIA, 100.49, 5.65),
};

const tangMaritime = {
  id: 'tang-empire-maritime-routes',
  grade: 's1',
  topicId: 'tang-open-society',
  periodId: 'sui-tang',
  baseMapId: 'eurasia-silk-road',
  showPasses: false,
  homeFactionId: 'tang',
  title: loc('唐朝盛世疆域與海陸交通', '唐朝盛世疆域与海陆交通', 'Tang routes by land and sea'),
  subtitle: loc('618–755 年｜由貞觀開放到廣州與屯門海路', '618–755 年｜由贞观开放到广州与屯门海路', '618–755 · From the Zhenguan opening to Guangzhou and Tuen Mun'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('唐初', '唐初', 'Early Tang'),
  unifiedNote: loc('海陸並用：長安、西域、天竺、廣州、屯門與日本都在唐代交通網中。', '海陆并用：长安、西域、天竺、广州、屯门与日本都在唐代交通网中。', 'Tang routes by land and sea linked Chang’an, the Western Regions, India, Guangzhou, Tuen Mun and Japan.'),
  factions: [
    { id: 'tang', name: loc('唐', '唐', 'Tang'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'turk', name: loc('東突厥', '东突厥', 'Eastern Turks'), color: '#3d5a4c', ink: '#fff8ee' },
    { id: 'tibet', name: loc('吐蕃', '吐蕃', 'Tibet'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'overseas', name: loc('海外', '海外', 'Overseas'), color: '#3d6f78', ink: '#fff8ee' },
  ],
  territories: [
    territory(EURASIA, 'tang-core', 'tang', null, [[102.4, 28.6], [118.8, 28.2], [121.4, 36.8], [114.2, 41.2], [104.6, 40.4], [101.2, 34.8]], [116.4, 36.2], loc('唐都長安。貞觀年間擊敗東突厥後，北方形勢改變。', '唐都长安。贞观年间击败东突厥后，北方形势改变。', 'Tang ruled from Chang’an. Defeat of the Eastern Turks in the Zhenguan era changed the northern balance.')),
    territory(EURASIA, 'north-steppe', 'turk', 630, [[96.0, 41.6], [118.0, 41.2], [120.4, 46.8], [100.2, 47.2]], [106.4, 45.6], loc('東突厥在唐初仍是北方強敵。630 年唐軍擊敗東突厥。', '东突厥在唐初仍是北方强敌。630 年唐军击败东突厥。', 'The Eastern Turks remained a northern power early in Tang. Tang armies defeated them in 630.')),
    territory(EURASIA, 'tibet', 'tibet', null, [[80.4, 28.2], [96.8, 28.0], [98.2, 33.6], [90.4, 35.2], [81.6, 33.4]], [84.6, 32.8], loc('吐蕃在青藏高原。641 年文成公主經唐蕃古道入拉薩。', '吐蕃在青藏高原。641 年文成公主经唐蕃古道入拉萨。', 'Tibet occupied the plateau. In 641 Princess Wencheng travelled the Tang–Tibet route to Lhasa.')),
    territory(EURASIA, 'western', 'tang', null, [[76.0, 36.2], [94.2, 36.6], [95.4, 42.8], [84.0, 43.8], [76.4, 41.6]], [88.8, 38.6], loc('唐在西域設安西都護府。玄奘西行經河西與中亞前往天竺。', '唐在西域设安西都护府。玄奘西行经河西与中亚前往天竺。', 'Tang set the Anxi Protectorate in the Western Regions. Xuanzang travelled through Hexi and Central Asia towards India.')),
    territory(EURASIA, 'lingnan', 'tang', null, [[108.4, 20.6], [116.8, 20.8], [117.2, 25.4], [110.2, 25.8]], [110.2, 21.4], loc('廣州是海外商船雲集的港口。珠江口外的屯門一帶駐軍，守衞進出廣州的航道。', '广州是海外商船云集的港口。珠江口外的屯门一带驻军，守卫进出广州的航道。', 'Guangzhou drew overseas shipping. Troops in the Tuen Mun area guarded the sea approach through the Pearl River estuary.')),
    territory(EURASIA, 'japan', 'overseas', null, [[130.4, 31.2], [140.8, 33.4], [141.6, 38.8], [136.2, 37.4], [131.2, 34.0]], [138.2, 35.4], loc('日本多次遣唐使。753 年鑑真到達日本，後來在奈良傳授戒律。', '日本多次遣唐使。753 年鉴真到达日本，后来在奈良传授戒律。', 'Japan sent missions to Tang. In 753 Jianzhen reached Japan and later taught monastic rules at Nara.')),
    territory(EURASIA, 'india', 'overseas', null, [[78.2, 20.4], [88.6, 21.2], [89.4, 27.2], [80.0, 28.4]], [81.8, 22.4], loc('天竺那爛陀寺是玄奘、義淨求學之地。', '天竺那烂陀寺是玄奘、义净求学之地。', 'Nalanda in India was a centre where Xuanzang and Yijing studied.')),
  ],
  capitals: [
    capital(EURASIA, 'changan', 'tang', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: -16, dy: -16 }, { dx: -18, dy: -18 }, loc('唐都。玄奘由此西行，645 年回到長安譯經。', '唐都。玄奘由此西行，645 年回到长安译经。', 'Tang capital. Xuanzang left from here and returned in 645 to translate texts.')),
    capital(EURASIA, 'dunhuang', 'tang', loc('敦煌', '敦煌', 'Dunhuang'), 94.66, 40.14, { dx: 16, dy: 16 }, { dx: 18, dy: 18 }, loc('河西重鎮。西行者出玉門關後，經綠洲繼續西進。', '河西重镇。西行者出玉门关后，经绿洲继续西进。', 'A Hexi hub. Westbound travellers passed Yumen and continued by oasis stages.')),
    capital(EURASIA, 'lhasa', 'tibet', loc('邏些／拉薩', '逻些／拉萨', 'Lhasa'), 91.17, 29.65, { dx: 16, dy: 18 }, { dx: 20, dy: 18 }, loc('吐蕃都城一帶。文成公主入藏後，唐蕃使節與工匠往來增加。', '吐蕃都城一带。文成公主入藏后，唐蕃使节与工匠往来增加。', 'The Tibetan royal centre. After Wencheng’s marriage, envoys and craftspeople travelled more often.')),
    capital(EURASIA, 'nalanda', 'overseas', loc('那爛陀', '那烂陀', 'Nalanda'), 85.44, 25.14, { dx: -18, dy: 18 }, { dx: -22, dy: 18 }, loc('天竺寺院。玄奘在此跟隨戒賢學習；義淨後來也到那爛陀求學。', '天竺寺院。玄奘在此跟随戒贤学习；义净后来也到那烂陀求学。', 'An Indian monastery. Xuanzang studied here under Shilabhadra; Yijing later studied at Nalanda as well.')),
    capital(EURASIA, 'yangzhou', 'tang', loc('揚州', '扬州', 'Yangzhou'), 119.41, 32.39, { dx: 18, dy: 18 }, { dx: 22, dy: 18 }, loc('長江下游港口。鑑真多次從這一帶出發東渡。', '长江下游港口。鉴真多次从这一带出发东渡。', 'A lower Yangtze port. Jianzhen set out from this region on repeated attempts to reach Japan.')),
    capital(EURASIA, 'nara', 'overseas', loc('奈良', '奈良', 'Nara'), 135.80, 34.69, { dx: -20, dy: 18 }, { dx: -24, dy: 18 }, loc('日本都城。鑑真 753 年抵日後，在奈良傳授戒律。', '日本都城。鉴真 753 年抵日后，在奈良传授戒律。', 'Japanese capital. After arriving in 753, Jianzhen taught monastic rules at Nara.')),
    capital(EURASIA, 'guangzhou', 'tang', loc('廣州', '广州', 'Guangzhou'), 113.26, 23.13, { dx: -28, dy: -16 }, { dx: -36, dy: -16 }, loc('唐代海外商船雲集的港口。671 年義淨從廣州乘商船出海。', '唐代海外商船云集的港口。671 年义净从广州乘商船出海。', 'A Tang port crowded with overseas ships. In 671 Yijing sailed from Guangzhou.')),
    capital(EURASIA, 'tuenmun', 'tang', loc('屯門', '屯门', 'Tuen Mun'), 113.97, 22.39, { dx: 22, dy: 18 }, { dx: 28, dy: 18 }, loc('今天香港屯門一帶靠近珠江口。唐朝在這裏設屯門鎮，駐兵守衞進出廣州的航道。確切軍營位置仍有爭議。', '今天香港屯门一带靠近珠江口。唐朝在这里设屯门镇，驻兵守卫进出广州的航道。确切军营位置仍有争议。', 'Present-day Tuen Mun lies near the Pearl River estuary. Tang stationed troops at the Tuen Mun garrison to guard the approach to Guangzhou. The exact camp site is still debated.')),
    capital(EURASIA, 'kedah', 'overseas', loc('吉打航路', '吉打航路', 'Kedah route'), 100.49, 5.65, { dx: 18, dy: -16 }, { dx: 22, dy: -18 }, loc('南海通往印度洋的海峽北口。義淨先在東南亞的室利佛逝學習梵文，再往印度。室利佛逝中心在今巨港，位於本圖南框之外，故以海峽北口標示海路。', '南海通往印度洋的海峡北口。义净先在东南亚的室利佛逝学习梵文，再往印度。室利佛逝中心在今巨港，位于本图南框之外，故以海峡北口标示海路。', 'The northern mouth of the strait between the South China Sea and the Indian Ocean. Yijing studied Sanskrit at Srivijaya before going to India. Srivijaya’s centre at Palembang lies south of this crop, so the northern strait marks the sea route.')),
  ],
  phases: [
    {
      id: 'founding-turks',
      year: 618,
      yearLabel: loc('618–630 年', '618–630 年', '618–630'),
      fallen: 'turk',
      label: loc('李淵建唐與平定東突厥', '李渊建唐与平定东突厥', 'Tang founding and the Eastern Turks'),
      summary: loc('618 年李淵建唐。唐太宗時，唐軍於 630 年擊敗東突厥，朝廷又在西域設安西都護府。貞觀年間社會漸趨安定，國力增強。', '618 年李渊建唐。唐太宗时，唐军于 630 年击败东突厥，朝廷又在西域设安西都护府。贞观年间社会渐趋安定，国力增强。', 'Li Yuan founded Tang in 618. Under Taizong, Tang armies defeated the Eastern Turks in 630 and the court set the Anxi Protectorate. The Zhenguan years brought greater stability and growing power.'),
      keyTakeaway: loc('北方軍事形勢改變後，唐朝更能經營西域與對外交通。', '北方军事形势改变后，唐朝更能经营西域与对外交通。', 'Once the northern threat eased, Tang could invest more in the Western Regions and long-distance routes.'),
      ownership: { 'tang-core': 'tang', 'north-steppe': 'tang', tibet: 'tibet', western: 'tang', lingnan: 'tang', japan: 'overseas', india: 'overseas' },
      arrows: [makeArrow('defeat-turks', tangPlaces.changan, xy(EURASIA, 108.0, 44.4), loc('北滅東突厥', '北灭东突厥', 'Against the Turks'), 28, { x: 36, y: 8 }, { x: 42, y: 10 })],
      highlightCapitals: ['changan'],
      relatedFigures: ['li-yuan', 'tang-taizong', 'li-jing'],
      relatedComics: [],
    },
    {
      id: 'xuanzang',
      year: 629,
      yearLabel: loc('629–645 年', '629–645 年', '629–645'),
      fallen: null,
      label: loc('玄奘西行天竺取經', '玄奘西行天竺取经', 'Xuanzang’s journey to India'),
      summary: loc('玄奘在貞觀初年離開長安，經河西、西域與中亞前往天竺，在那爛陀寺等地學習。645 年他帶着佛經回到長安，與其他僧人合作翻譯，並留下《大唐西域記》。', '玄奘在贞观初年离开长安，经河西、西域与中亚前往天竺，在那烂陀寺等地学习。645 年他带着佛经回到长安，与其他僧人合作翻译，并留下《大唐西域记》。', 'Early in the Zhenguan era Xuanzang left Chang’an, travelled through Hexi, the Western Regions and Central Asia, and studied at Nalanda and elsewhere. In 645 he returned with texts, translated them with other monks, and left the Great Tang Records on the Western Regions.'),
      keyTakeaway: loc('陸路取經依靠綠洲補給與寺院網絡，不是一條無人支援的直線。', '陆路取经依靠绿洲补给与寺院网络，不是一条无人支援的直线。', 'The overland pilgrimage depended on oasis supplies and monastic networks, not an unsupported straight line.'),
      ownership: { 'tang-core': 'tang', 'north-steppe': 'tang', tibet: 'tibet', western: 'tang', lingnan: 'tang', japan: 'overseas', india: 'overseas' },
      arrows: [makeArrow('xuanzang-west', tangPlaces.changan, tangPlaces.nalanda, loc('玄奘西行', '玄奘西行', 'Xuanzang west'), 52, { x: -18, y: 24 }, { x: -22, y: 26 })],
      highlightCapitals: ['changan', 'dunhuang', 'nalanda'],
      relatedFigures: ['xuanzang', 'tang-taizong'],
      relatedComics: [],
    },
    {
      id: 'wencheng',
      year: 641,
      yearLabel: loc('641 年', '641 年', '641'),
      fallen: null,
      label: loc('文成公主入藏', '文成公主入藏', 'Princess Wencheng enters Tibet'),
      summary: loc('641 年，唐太宗以文成公主和親吐蕃松贊干布。公主經唐蕃古道入邏些。這次婚姻為唐蕃使節、工匠和物品往來提供機會。', '641 年，唐太宗以文成公主和亲吐蕃松赞干布。公主经唐蕃古道入逻些。这次婚姻为唐蕃使节、工匠和物品往来提供机会。', 'In 641 Taizong sent Princess Wencheng to marry Songtsen Gampo of Tibet. She travelled the Tang–Tibet route to Lhasa. The marriage encouraged exchanges of envoys, craftspeople and goods.'),
      keyTakeaway: loc('唐廷對吐蕃用和親，對東突厥用兵，兩種做法回應不同的邊疆局勢。', '唐廷对吐蕃用和亲，对东突厥用兵，两种做法回应不同的边疆局势。', 'Tang used marriage with Tibet and war against the Eastern Turks. Each answered a different frontier situation.'),
      ownership: { 'tang-core': 'tang', 'north-steppe': 'tang', tibet: 'tibet', western: 'tang', lingnan: 'tang', japan: 'overseas', india: 'overseas' },
      arrows: [makeArrow('wencheng-tibet', tangPlaces.changan, tangPlaces.lhasa, loc('唐蕃古道', '唐蕃古道', 'Tang–Tibet route'), 38, { x: 28, y: 18 }, { x: 34, y: 20 })],
      highlightCapitals: ['changan', 'lhasa'],
      relatedFigures: ['princess-wencheng', 'songtsen-gampo', 'tang-taizong'],
      relatedComics: [],
    },
    {
      id: 'sea-pilgrims',
      year: 671,
      yearLabel: loc('671–753 年', '671–753 年', '671–753'),
      fallen: null,
      label: loc('義淨海路求法與鑑真東渡', '义净海路求法与鉴真东渡', 'Yijing by sea and Jianzhen to Japan'),
      summary: loc('671 年，義淨從廣州乘商船出海，先在東南亞的室利佛逝學習梵文，再往印度。鑑真多次渡海失敗，753 年終於到達日本，後來在奈良傳授戒律。', '671 年，义净从广州乘商船出海，先在东南亚的室利佛逝学习梵文，再往印度。鉴真多次渡海失败，753 年终于到达日本，后来在奈良传授戒律。', 'In 671 Yijing sailed from Guangzhou, studied Sanskrit at Srivijaya, then continued to India. After repeated failed crossings, Jianzhen reached Japan in 753 and later taught monastic rules at Nara.'),
      keyTakeaway: loc('求法者與遣唐使都依靠商人使用的海港和航線。', '求法者与遣唐使都依靠商人使用的海港和航线。', 'Pilgrims and Japanese missions used the same ports and sea lanes as merchants.'),
      ownership: { 'tang-core': 'tang', 'north-steppe': 'tang', tibet: 'tibet', western: 'tang', lingnan: 'tang', japan: 'overseas', india: 'overseas' },
      arrows: [
        makeArrow('yijing-sea', tangPlaces.guangzhou, tangPlaces.kedah, loc('義淨海路', '义净海路', 'Yijing by sea'), 36, { x: -22, y: 12 }, { x: -26, y: 14 }, 'canal'),
        makeArrow('jianzhen-east', tangPlaces.yangzhou, tangPlaces.nara, loc('鑑真東渡', '鉴真东渡', 'Jianzhen east'), -38, { x: 0, y: -22 }, { x: 0, y: -24 }, 'canal'),
      ],
      highlightCapitals: ['guangzhou', 'kedah', 'yangzhou', 'nara'],
      relatedFigures: ['yijing', 'jianzhen'],
      relatedComics: [],
    },
    {
      id: 'tuen-mun',
      year: 736,
      yearLabel: loc('開元至貞元', '开元至贞元', 'Kaiyuan to Zhenyuan'),
      fallen: null,
      label: loc('廣州通海夷道與屯門軍鎮', '广州通海夷道与屯门军镇', 'Guangzhou sea route and Tuen Mun'),
      summary: loc('唐代廣州是海外商船雲集的港口。今天香港的屯門一帶靠近珠江口，唐朝在這裏設屯門鎮，駐兵守衞進出廣州的航道。後來《新唐書》保存的海路記述提到船從廣州經屯門山出海。賈耽整理中外交通資料，編製地圖和地理著作。', '唐代广州是海外商船云集的港口。今天香港的屯门一带靠近珠江口，唐朝在这里设屯门镇，驻兵守卫进出广州的航道。后来《新唐书》保存的海路记述提到船从广州经屯门山出海。贾耽整理中外交通资料，编制地图和地理著作。', 'Tang Guangzhou attracted overseas shipping. The Tuen Mun area of present-day Hong Kong lies near the Pearl River estuary, where Tang stationed the Tuen Mun garrison. The sea itinerary preserved in the New Book of Tang mentions vessels sailing from Guangzhou past Tuen Mun Shan. Jia Dan compiled maps and geographical works from such route accounts.'),
      keyTakeaway: loc('屯門離廣州還有一段距離，卻靠近商船進入珠江口的航道，適合在船隻抵港前監察海上動靜。', '屯门离广州还有一段距离，却靠近商船进入珠江口的航道，适合在船只抵港前监察海上动静。', 'Tuen Mun stood some distance from Guangzhou, yet close to the estuary route, where a garrison could watch shipping before it reached the port.'),
      ownership: { 'tang-core': 'tang', 'north-steppe': 'tang', tibet: 'tibet', western: 'tang', lingnan: 'tang', japan: 'overseas', india: 'overseas' },
      arrows: [makeArrow('gz-tuenmun', tangPlaces.guangzhou, tangPlaces.tuenmun, loc('珠江口航道', '珠江口航道', 'Estuary route'), 18, { x: 28, y: -8 }, { x: 34, y: -10 }, 'canal')],
      highlightCapitals: ['guangzhou', 'tuenmun'],
      relatedFigures: ['jia-dan'],
      relatedComics: [],
    },
  ],
};

const battlePlaces = {
  jiangling: xy(YANGTZE, 112.19, 30.35),
  wulin: xy(YANGTZE, 113.57, 29.88),
  chibi: xy(YANGTZE, 113.62, 29.87),
  xiakou: xy(YANGTZE, 114.30, 30.59),
  jianye: xy(YANGTZE, 118.79, 32.06),
  shouyang: xy(YANGTZE, 116.79, 32.57),
  luojian: xy(YANGTZE, 117.13, 32.65),
  bagong: xy(YANGTZE, 116.99, 32.63),
};

const chibiFeishui = {
  id: 'chibi-feishui-tactical',
  grade: 's1',
  topicId: 'wei-jin-division',
  periodId: 'three-kingdoms-jin-nb',
  baseMapId: 'middle-yangtze-huai',
  homeFactionId: 'cao',
  title: loc('赤壁與淝水：以少勝多戰術對照', '赤壁与淝水：以少胜多战术对照', 'Red Cliffs and Feishui: two river battles'),
  subtitle: loc('208 / 383 年｜同一長江—淮河戰場上的兩次南下受挫', '208 / 383 年｜同一长江—淮河战场上的两次南下受挫', '208 / 383 · Two northern advances checked on the Yangtze–Huai theatre'),
  schematicDisclaimer: loc(
    '此圖為歷史示意圖：長江、漢水、淮河與湖泊按真實地理投影繪製。赤壁確切戰場仍有不同說法，圖上標示長江中游相對位置。',
    '此图为历史示意图：长江、汉水、淮河与湖泊按真实地理投影绘制。赤壁确切战场仍有不同说法，图上标示长江中游相对位置。',
    'This schematic map projects the Yangtze, Han and Huai rivers and the lakes. The exact Red Cliffs battlefield is still debated; the marker shows the middle Yangtze location used in this lesson.',
  ),
  openingLabel: loc('赤壁前夕', '赤壁前夕', 'Before Red Cliffs'),
  unifiedNote: loc('兩戰之後，南方政權都保住了長江防線。', '两战之后，南方政权都保住了长江防线。', 'After both battles, southern regimes kept the Yangtze line.'),
  factions: [
    { id: 'cao', name: loc('曹軍', '曹军', 'Cao Cao'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'sun-liu', name: loc('孫劉', '孙刘', 'Sun–Liu'), color: '#3d6f78', ink: '#fff8ee' },
    { id: 'qin', name: loc('前秦', '前秦', 'Former Qin'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'jin', name: loc('東晉', '东晋', 'Eastern Jin'), color: '#3d5a4c', ink: '#fff8ee' },
  ],
  territories: [
    territory(YANGTZE, 'jingzhou', 'cao', null, [[110.4, 29.4], [113.4, 29.2], [114.2, 31.2], [112.6, 32.4], [110.6, 31.8]], [111.4, 31.2], loc('江陵／荊州扼漢水與長江交匯的上游。208 年劉琮投降，曹操接收荊州部分水軍。', '江陵／荆州扼汉水与长江交汇的上游。208 年刘琮投降，曹操接收荆州部分水军。', 'Jiangling / Jingzhou controlled the upper middle Yangtze. Liu Cong’s surrender in 208 gave Cao Cao part of the Jingzhou fleet.')),
    territory(YANGTZE, 'south-bank', 'sun-liu', null, [[113.2, 28.4], [116.4, 28.5], [116.8, 30.2], [114.4, 30.6], [113.0, 29.8]], [115.4, 28.8], loc('赤壁一帶在長江南岸。孫劉聯軍隔江駐守，利用水戰與火攻。', '赤壁一带在长江南岸。孙刘联军隔江驻守，利用水战与火攻。', 'The Red Cliffs area lay on the south bank. The Sun–Liu allies held the river line and used fire against the northern fleet.')),
    territory(YANGTZE, 'jiangdong', 'sun-liu', null, [[116.8, 30.4], [119.6, 30.6], [119.7, 32.8], [117.4, 32.6], [116.6, 31.4]], [118.8, 30.8], loc('建業／建康在江東。孫權保住江東；後來東晉也以建康為根本。', '建业／建康在江东。孙权保住江东；后来东晋也以建康为根本。', 'Jianye / Jiankang lay in Jiangdong. Sun Quan kept this base; Eastern Jin later ruled from Jiankang.')),
    territory(YANGTZE, 'huainan', 'cao', null, [[114.8, 31.8], [118.2, 31.9], [118.6, 34.1], [115.2, 34.2], [114.6, 33.0]], [115.6, 33.8], loc('淮河流域的壽陽是南北爭奪的重鎮。383 年前秦大軍南下至此。', '淮河流域的寿阳是南北争夺的重镇。383 年前秦大军南下至此。', 'Shouyang on the Huai was a contested stronghold. Former Qin’s army reached it in 383.')),
    territory(YANGTZE, 'han-valley', 'cao', null, [[110.4, 31.6], [113.2, 31.4], [113.6, 33.6], [111.0, 34.1], [110.3, 32.8]], [111.2, 33.6], loc('漢水谷地可北通中原，是荊州對北方的門戶。', '汉水谷地可北通中原，是荆州对北方的门户。', 'The Han River valley led north towards the Central Plains and was Jingzhou’s northern gate.')),
  ],
  capitals: [
    capital(YANGTZE, 'jiangling', 'cao', loc('江陵', '江陵', 'Jiangling'), 112.19, 30.35, { dx: -22, dy: -16 }, { dx: -28, dy: -18 }, loc('荊州治所一帶。曹操南下先取江陵。', '荆州治所一带。曹操南下先取江陵。', 'Jingzhou’s seat. Cao Cao took Jiangling as he moved south.')),
    capital(YANGTZE, 'wulin', 'cao', loc('烏林', '乌林', 'Wulin'), 113.57, 29.88, { dx: -42, dy: 18 }, { dx: -54, dy: 18 }, loc('長江南岸相對的北岸營地。曹軍屯兵烏林，與南岸赤壁隔江相對。', '长江南岸相对的北岸营地。曹军屯兵乌林，与南岸赤壁隔江相对。', 'A north-bank camp opposite the southern shore. Cao Cao’s army lay at Wulin, facing Red Cliffs across the river.')),
    capital(YANGTZE, 'chibi', 'sun-liu', loc('赤壁', '赤壁', 'Red Cliffs'), 113.62, 29.87, { dx: 28, dy: 20 }, { dx: 36, dy: 20 }, loc('208 年孫劉聯軍在長江中游以火攻破曹。確切戰場仍有不同說法。', '208 年孙刘联军在长江中游以火攻破曹。确切战场仍有不同说法。', 'In 208 the Sun–Liu allies used fire against Cao Cao on the middle Yangtze. The exact battlefield is still debated.')),
    capital(YANGTZE, 'xiakou', 'sun-liu', loc('夏口', '夏口', 'Xiakou'), 114.30, 30.59, { dx: 18, dy: -16 }, { dx: 22, dy: -18 }, loc('漢水入江處，即今武漢一帶，是中游水陸交通樞紐。', '汉水入江处，即今武汉一带，是中游水陆交通枢纽。', 'Where the Han enters the Yangtze, today’s Wuhan area, a middle-river hub.')),
    capital(YANGTZE, 'jianye', 'sun-liu', loc('建業／建康', '建业／建康', 'Jianye / Jiankang'), 118.79, 32.06, { dx: 18, dy: 18 }, { dx: 24, dy: 20 }, loc('孫吳都城；東晉仍都建康。淝水戰前，建康依靠淮西前線。', '孙吴都城；东晋仍都建康。淝水战前，建康依靠淮西前线。', 'Wu’s capital, later Eastern Jin’s Jiankang. Before Feishui, Jiankang depended on the Huai frontier.')),
    capital(YANGTZE, 'shouyang', 'qin', loc('壽陽', '寿阳', 'Shouyang'), 116.79, 32.57, { dx: -40, dy: -16 }, { dx: -52, dy: -16 }, loc('即壽春／壽縣一帶。383 年前秦軍抵壽陽。', '即寿春／寿县一带。383 年前秦军抵寿阳。', 'The Shouchun / Shou County area. Former Qin’s army reached Shouyang in 383.')),
    capital(YANGTZE, 'luojian', 'jin', loc('洛澗', '洛涧', 'Luojiàn'), 117.13, 32.65, { dx: 28, dy: -20 }, { dx: 36, dy: -20 }, loc('淝水前哨。晉將劉牢之在此擊敗前秦前鋒。', '淝水前哨。晋将刘牢之在此击败前秦前锋。', 'A Feishui outpost. Jin general Liu Laozhi defeated the Former Qin vanguard here.')),
    capital(YANGTZE, 'bagong', 'jin', loc('八公山', '八公山', 'Bagong Hills'), 116.99, 32.63, { dx: 22, dy: 28 }, { dx: 28, dy: 30 }, loc('壽陽附近山地。淝水敗後，苻堅北逃，望見八公山草木，以為皆是晉兵。', '寿阳附近山地。淝水败后，苻坚北逃，望见八公山草木，以为皆是晋兵。', 'Hills near Shouyang. After the Feishui collapse, Fu Jian fled north and took the grass and trees on Bagong Hills for Jin troops.')),
  ],
  phases: [
    {
      id: 'chibi-standoff',
      year: 208,
      yearLabel: loc('208 年冬', '208 年冬', 'Winter 208'),
      fallen: null,
      label: loc('赤壁對峙', '赤壁对峙', 'Standoff at Red Cliffs'),
      summary: loc('208 年曹操南下，先取江陵，屯兵長江北岸烏林。北兵不習水戰，船艦以鐵索相連。孫權和劉備若各自迎戰，便可能被逐一擊破，於是聯手隔江駐守。', '208 年曹操南下，先取江陵，屯兵长江北岸乌林。北兵不习水战，船舰以铁索相连。孙权和刘备若各自迎战，便可能被逐一击破，于是联手隔江驻守。', 'In 208 Cao Cao moved south, took Jiangling and camped at Wulin on the north bank. Northern troops were unused to river fighting and chained their ships. Sun Quan and Liu Bei might have been defeated one by one, so they joined forces across the river.'),
      keyTakeaway: loc('曹操已控制北方，仍要爭荊州，因為從荊州可沿江東下。', '曹操已控制北方，仍要争荆州，因为从荆州可沿江东下。', 'Cao Cao already held the north, yet still needed Jingzhou, from which fleets could move downriver.'),
      ownership: { jingzhou: 'cao', 'south-bank': 'sun-liu', jiangdong: 'sun-liu', huainan: 'cao', 'han-valley': 'cao' },
      arrows: [makeArrow('cao-jiangling', battlePlaces.jiangling, battlePlaces.wulin, loc('曹軍沿江東下', '曹军沿江东下', 'Cao Cao downriver'), 36, { x: 0, y: -36 }, { x: 0, y: -38 })],
      highlightCapitals: ['jiangling', 'wulin', 'chibi'],
      relatedFigures: ['cao-cao', 'liu-bei', 'zhou-yu'],
      relatedComics: ['chibi-red-cliffs'],
    },
    {
      id: 'chibi-fire',
      year: 208,
      yearLabel: loc('208 年冬', '208 年冬', 'Winter 208'),
      fallen: null,
      label: loc('赤壁火攻', '赤壁火攻', 'Fire attack at Red Cliffs'),
      summary: loc('黃蓋詐降，率蒙衝鬥艦順風衝入曹軍船陣縱火。曹軍大亂北退。赤壁一戰讓南方勢力有時間壯大，其後才形成魏、蜀、吳三國鼎立。', '黄盖诈降，率蒙冲斗舰顺风冲入曹军船阵纵火。曹军大乱北退。赤壁一战让南方势力有时间壮大，其后才形成魏、蜀、吴三国鼎立。', 'Huang Gai feigned surrender and drove fire ships into Cao Cao’s chained fleet. Cao Cao’s army broke and withdrew north. Defeat at Red Cliffs gave the southern powers time to grow, before Wei, Shu and Wu emerged.'),
      keyTakeaway: loc('長江天險加上風向與火攻，使不習水戰的北方大軍難以發揮人數優勢。', '长江天险加上风向与火攻，使不习水战的北方大军难以发挥人数优势。', 'The Yangtze barrier, wind and fire kept a larger northern army from using its numbers on the water.'),
      ownership: { jingzhou: 'cao', 'south-bank': 'sun-liu', jiangdong: 'sun-liu', huainan: 'cao', 'han-valley': 'cao' },
      arrows: [makeArrow('huang-gai', battlePlaces.chibi, battlePlaces.wulin, loc('黃蓋火攻', '黄盖火攻', 'Huang Gai’s fire ships'), 22, { x: 24, y: 16 }, { x: 28, y: 18 })],
      highlightCapitals: ['chibi', 'wulin', 'xiakou'],
      relatedFigures: ['huang-gai', 'zhou-yu', 'cao-cao', 'zhuge-liang'],
      relatedComics: ['chibi-red-cliffs'],
    },
    {
      id: 'feishui-prelude',
      year: 383,
      yearLabel: loc('383 年秋', '383 年秋', 'Autumn 383'),
      fallen: null,
      label: loc('淝水前哨與洛澗首捷', '淝水前哨与洛涧首捷', 'Feishui outposts and Luojiàn'),
      summary: loc('383 年前秦苻堅率軍南下，前鋒抵壽陽。東晉謝安主持朝政，謝玄遣劉牢之奇襲洛澗，擊敗前秦前鋒，穩住建康方面的信心。', '383 年前秦苻坚率军南下，前锋抵寿阳。东晋谢安主持朝政，谢玄遣刘牢之奇袭洛涧，击败前秦前锋，稳住建康方面的信心。', 'In 383 Fu Jian of Former Qin marched south and the vanguard reached Shouyang. Xie An directed the Eastern Jin court. Xie Xuan sent Liu Laozhi to raid Luojiàn and beat the Qin vanguard, steadying Jiankang.'),
      keyTakeaway: loc('淝水決戰前，晉軍先在洛澗挫敗前秦前鋒。', '淝水决战前，晋军先在洛涧挫败前秦前锋。', 'Before the main Feishui clash, Jin first checked the Qin vanguard at Luojiàn.'),
      ownership: { jingzhou: 'qin', 'south-bank': 'jin', jiangdong: 'jin', huainan: 'qin', 'han-valley': 'qin' },
      arrows: [makeArrow('qin-shouyang', xy(YANGTZE, 115.4, 33.8), battlePlaces.shouyang, loc('前秦南下', '前秦南下', 'Former Qin south'), 20, { x: -22, y: -18 }, { x: -26, y: -20 })],
      highlightCapitals: ['shouyang', 'luojian', 'jianye'],
      relatedFigures: ['fu-jian', 'xie-an'],
      relatedComics: [],
    },
    {
      id: 'feishui-battle',
      year: 383,
      yearLabel: loc('383 年冬', '383 年冬', 'Winter 383'),
      fallen: 'qin',
      label: loc('淝水決戰', '淝水决战', 'Battle of the Fei River'),
      summary: loc('晉軍請秦軍稍退，讓晉兵渡淝水決戰。秦軍一退即亂。降晉的朱序在陣後呼喊秦軍已敗。苻堅北逃時，望見八公山草木，以為都是晉兵。東晉在淝水取勝，阻止前秦統一南北。', '晋军请秦军稍退，让晋兵渡淝水决战。秦军一退即乱。降晋的朱序在阵后呼喊秦军已败。苻坚北逃时，望见八公山草木，以为都是晋兵。东晋在淝水取胜，阻止前秦统一南北。', 'Jin asked Qin to draw back so Jin troops could cross the Fei River. Once Qin began to withdraw, the army broke. Zhu Xu, who had gone over to Jin, shouted from the rear that Qin had lost. As Fu Jian fled north he took the grass and trees on Bagong Hills for Jin soldiers. Eastern Jin stopped Former Qin from uniting north and south.'),
      keyTakeaway: loc('秦軍人數雖多，內部並不穩固；半渡而擊與陣後驚呼，使撤退變成潰敗。', '秦军人数虽多，内部并不稳固；半渡而击与阵后惊呼，使撤退变成溃败。', 'Qin’s army was large but not cohesive. A requested withdrawal and panic in the rear turned retreat into collapse.'),
      ownership: { jingzhou: 'qin', 'south-bank': 'jin', jiangdong: 'jin', huainan: 'jin', 'han-valley': 'qin' },
      arrows: [makeArrow('jin-feishui', battlePlaces.jianye, battlePlaces.shouyang, loc('晉軍迎戰', '晋军迎战', 'Jin counter-attack'), -36, { x: 8, y: 30 }, { x: 10, y: 32 })],
      highlightCapitals: ['shouyang', 'bagong', 'luojian'],
      relatedFigures: ['fu-jian', 'xie-an'],
      relatedComics: [],
    },
    {
      id: 'two-battles',
      year: 383,
      yearLabel: loc('戰術對照', '战术对照', 'Comparing the battles'),
      fallen: null,
      label: loc('地理、天時與軍心', '地理、天时与军心', 'Rivers, timing and morale'),
      summary: loc('赤壁依長江天險與風向火攻；淝水借淮河支流的水線與前秦內部不穩。兩戰相隔一百七十多年，戰場都在長江—淮河水網。北方大軍南下，若不習水戰或軍心不齊，人數優勢便難以在水網地帶發揮。', '赤壁依长江天险与风向火攻；淝水借淮河支流的水线与前秦内部不稳。两战相隔一百七十多年，战场都在长江—淮河水网。北方大军南下，若不习水战或军心不齐，人数优势便难以在水网地带发挥。', 'Red Cliffs used the Yangtze barrier, wind and fire. Feishui used a Huai tributary and Former Qin’s unstable ranks. More than 170 years apart, both battles were fought in the Yangtze–Huai river country. A northern army that could not fight on water, or whose troops were not united, struggled to use superior numbers there.'),
      keyTakeaway: loc('讀這兩戰，要同時看河流、季節風向和軍隊是否齊心，不能只比較兵力多少。', '读这两战，要同时看河流、季节风向和军队是否齐心，不能只比较兵力多少。', 'To read both battles, look at rivers, seasonal winds and whether an army held together, not only at troop numbers.'),
      ownership: { jingzhou: 'qin', 'south-bank': 'jin', jiangdong: 'jin', huainan: 'jin', 'han-valley': 'qin' },
      arrows: [
        makeArrow('compare-chibi', battlePlaces.chibi, battlePlaces.wulin, loc('赤壁', '赤壁', 'Red Cliffs'), 22, { x: -28, y: 18 }, { x: -32, y: 20 }),
        makeArrow('compare-feishui', battlePlaces.luojian, battlePlaces.bagong, loc('淝水', '淝水', 'Feishui'), 22, { x: 28, y: -28 }, { x: 32, y: -30 }),
      ],
      highlightCapitals: ['chibi', 'shouyang', 'bagong'],
      relatedFigures: ['cao-cao', 'zhou-yu', 'fu-jian', 'xie-an'],
      relatedComics: ['chibi-red-cliffs'],
    },
  ],
};

function assertPlaces(sim, map) {
  for (const capital of sim.capitals) {
    if (capital.x < 16 || capital.x > 944 || capital.y < 16 || capital.y > 624) {
      throw new Error(`${sim.id} ${capital.id} projects outside the atlas crop: ${capital.x}, ${capital.y}`);
    }
    const [x, y] = projectOn(map, capital.lon, capital.lat);
    if (capital.x !== x || capital.y !== y) throw new Error(`${sim.id} ${capital.id} projection mismatch`);
  }
}

assertPlaces(hanXiongnu, EURASIA);
assertPlaces(tangMaritime, EURASIA);
assertPlaces(chibiFeishui, YANGTZE);

writeFileSync(join(OUT_DIR, 'han-xiongnu-silk-road.json'), `${JSON.stringify(hanXiongnu, null, 2)}\n`);
writeFileSync(join(OUT_DIR, 'tang-empire-maritime-routes.json'), `${JSON.stringify(tangMaritime, null, 2)}\n`);
writeFileSync(join(OUT_DIR, 'chibi-feishui-tactical.json'), `${JSON.stringify(chibiFeishui, null, 2)}\n`);
console.log('Wrote Batch 3 simulations');
for (const sim of [hanXiongnu, tangMaritime, chibiFeishui]) {
  console.log(sim.id, sim.capitals.map((c) => `${c.id}:${c.x},${c.y}`).join(' | '));
}
