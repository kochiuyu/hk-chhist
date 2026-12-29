#!/usr/bin/env node
/**
 * Project Batch 3 S1 atlas simulations:
 *  - han-xiongnu-silk-road on dedicated silk-road-overland-base-map.json
 *  - tang-empire-maritime-routes on eurasia-silk-road-base-map.json (sea waypoints + Pearl River inset)
 *  - chibi-feishui-tactical on middle-yangtze-huai-base-map.json (non-overlapping zones + 2 zoom insets)
 *
 * Usage: node scripts/project-s1-batch3-simulations.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  assertSimTopology,
  capital,
  ensureCCW,
  extractGeoChain,
  extractGeoRing,
  loadCachedGeojson,
  loc,
  makeArrow,
  makeWaypointArrow,
  nearestIdx,
  parseSvgPolyline,
  projectOn,
  projectPts,
  rev,
  simplifyDP,
  stitchSvg,
  svgPathFrom,
  svgTerritory,
  clipOrExtendEast,
  xy,
} from './lib/projection.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'src/data/s1/simulations');
const SILK = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/silk-road-overland-base-map.json'), 'utf8'));
const EURASIA = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/eurasia-silk-road-base-map.json'), 'utf8'));
const YANGTZE = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/middle-yangtze-huai-base-map.json'), 'utf8'));
const GEO = loadCachedGeojson('ne_10m_geography_regions_polys.geojson');
const ADM1 = loadCachedGeojson('ne_10m_admin_1_states_provinces.geojson');
const byName = (n) => (f) => (f.properties.NAME || f.properties.name) === n;
const cnAdm = (n) => (f) => f.properties.admin === 'China' && f.properties.name === n;

const DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，分區邊界貼合地形、高原與水系，只顯示相對範圍與進軍方向，並非精確古界。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，分区边界贴合地形、高原与水系，只显示相对范围与进军方向，并非精确古界。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Zones snap to terrain basins, plateaus and rivers to show approximate extent and directions, not precise ancient borders.',
);

// ───────────────────────────────────────────────────────────────────────────
// 1. Han–Xiongnu Wars & Overland Silk Road (landform-snapped NE 1:10m!)
// ───────────────────────────────────────────────────────────────────────────
const SR_P_GZ_HX_S = projectOn(SILK, 102.6, 36.2);
const SR_P_GZ_HX_N = projectOn(SILK, 103.6, 40.9);
const SR_P_HX_TR_N = projectOn(SILK, 93.4, 41.9);
const SR_P_HX_TR_S = projectOn(SILK, 92.6, 37.0);
const SR_P_TR_CA_N = projectOn(SILK, 75.0, 42.1);
const SR_P_TR_CA_S = projectOn(SILK, 74.8, 36.6);
const SR_P_GZ_ST_E = projectOn(SILK, 117.2, 41.2);

// Shared frontiers defined ONCE
const SR_GZ_HX = stitchSvg([SR_P_GZ_HX_S], projectPts(SILK, [[103.2, 38.8]]), [SR_P_GZ_HX_N]);
const SR_GZ_ST = stitchSvg([SR_P_GZ_HX_N], projectPts(SILK, [[107.2, 41.4], [111.5, 41.3], [114.8, 41.5]]), [SR_P_GZ_ST_E]);
const SR_HX_ST = stitchSvg([SR_P_HX_TR_N], projectPts(SILK, [[96.8, 42.3], [100.4, 42.0]]), [SR_P_GZ_HX_N]);
const SR_HX_TR = stitchSvg([SR_P_HX_TR_N], projectPts(SILK, [[92.8, 39.6]]), [SR_P_HX_TR_S]);
const SR_TR_CA = stitchSvg([SR_P_TR_CA_N], projectPts(SILK, [[74.2, 40.2], [74.4, 38.2]]), [SR_P_TR_CA_S]);

const hanPlaces = {
  changan: xy(SILK, 108.94, 34.26),
  dunhuang: xy(SILK, 94.66, 40.14),
  loulan: xy(SILK, 89.91, 40.52),
  qiuci: xy(SILK, 82.96, 41.72),
  shule: xy(SILK, 75.99, 39.47),
  dayuan: xy(SILK, 71.78, 40.38),
  yuezhi: xy(SILK, 66.90, 36.76),
  parthia: xy(SILK, 51.39, 35.69),
};

const pt = (m, lon, lat) => { const [x, y] = projectOn(m, lon, lat); return { x, y }; };

const hanXiongnu = {
  id: 'han-xiongnu-silk-road',
  grade: 's1',
  topicId: 'han-politics-exchange',
  periodId: 'qin-han',
  baseMapId: 'silk-road-overland',
  showPasses: false,
  homeFactionId: 'han',
  balanceMode: 'network',
  balanceTitle: loc('絲路貫通範圍', '丝路贯通范围', 'Silk Road reach'),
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
    // Han heartland: clipped cleanly to real Bohai/Yellow/East China coast, Sichuan/Qinling west
    svgTerritory(SILK, 'guanzhong', 'han', null, stitchSvg(
      SR_GZ_HX,
      SR_GZ_ST,
      projectPts(SILK, [[120.5, 40.6], [122.4, 38.0], [122.8, 34.0], [121.8, 29.8], [116.5, 29.2], [110.2, 29.6], [104.0, 30.8], [102.2, 33.4]]),
    ), [110.2, 36.8], loc('關中與中原以長安為中心，是漢廷遣使與出兵西域的起點。', '关中与中原以长安为中心，是汉廷遣使与出兵西域的起点。', 'Guanzhong and the Han heartland, centred on Chang’an, launched missions and campaigns west.'), {
      name: loc('漢朝本部', '汉朝本部', 'Han heartland'),
      capitalId: 'changan',
    }),
    // Xiongnu steppe: organic Mongolian Plateau contour meeting Great Wall & Hexi & eastern Tian Shan
    svgTerritory(SILK, 'steppe', 'xiongnu', null, stitchSvg(
      [SR_P_HX_TR_N],
      projectPts(SILK, [[91.2, 44.2], [93.4, 46.8], [97.8, 48.2], [103.5, 48.8], [110.0, 48.2], [114.6, 46.4], [117.4, 43.8]]),
      rev(SR_GZ_ST),
      rev(SR_HX_ST),
    ), [104.2, 45.2], loc('匈奴控制漠南漠北，漢初主要以和親與財物減少衝突。', '匈奴控制漠南漠北，汉初主要以和亲与财物减少冲突。', 'The Xiongnu held the steppe. Early Han rulers used marriage alliances and gifts to limit conflict.'), {
      name: loc('匈奴草原', '匈奴草原', 'Xiongnu steppe'),
      capitalId: null,
    }),
    // Hexi Corridor: narrow gateway between Qilian range and northern Gobi edge
    svgTerritory(SILK, 'hexi', 'xiongnu', -121, stitchSvg(
      SR_GZ_HX,
      rev(SR_HX_ST),
      SR_HX_TR,
      projectPts(SILK, [[95.2, 38.4], [98.0, 37.6], [100.6, 36.8]]),
    ), [98.2, 39.2], loc('河西走廊介於祁連山與北面沙漠之間，是中原通往西域的門戶。', '河西走廊介于祁连山与北面沙漠之间，是中原通往西域的门户。', 'The Hexi Corridor, between the Qilian mountains and the northern desert, was the gateway from the Central Plains to the Western Regions.'), {
      name: loc('河西走廊', '河西走廊', 'Hexi Corridor'),
      capitalId: 'dunhuang',
    }),
    // Tarim Basin: follows NE 1:10m Tian Shan / Kunlun / Pamirs basin curve
    svgTerritory(SILK, 'tarim', 'western', -60, stitchSvg(
      [SR_P_HX_TR_N],
      projectPts(SILK, [[90.4, 42.9], [86.0, 43.0], [81.6, 42.6], [77.8, 41.9]]),
      SR_TR_CA,
      projectPts(SILK, [[78.6, 35.9], [83.4, 35.7], [88.2, 36.0]]),
      rev(SR_HX_TR),
    ), [85.5, 36.8], loc('塔里木盆地南北緣有綠洲城邦，商旅沿水源前進。', '塔里木盆地南北缘有绿洲城邦，商旅沿水源前进。', 'Oasis states lined the Tarim Basin. Travellers moved from water source to water source.'), {
      labelEnLonLat: [86.4, 36.7],
      name: loc('西域（塔里木）', '西域（塔里木）', 'Tarim oases'),
      capitalId: 'qiuci',
    }),
    // Central Asia: organic Fergana / Transoxiana / Bactria envelope bounded east by Pamirs
    svgTerritory(SILK, 'central-asia', 'central-asia', null, stitchSvg(
      rev(SR_TR_CA),
      projectPts(SILK, [[71.8, 42.9], [67.8, 42.2], [63.8, 40.4], [61.2, 37.8], [62.2, 35.2], [66.2, 34.8], [70.6, 35.6]]),
    ), [65.2, 38.6], loc('大宛、大月氏在蔥嶺以西。張騫西使原為聯絡大月氏。', '大宛、大月氏在葱岭以西。张骞西使原为联络大月氏。', 'Dayuan and the Yuezhi lay west of the Pamirs. Zhang Qian’s first mission sought an alliance with the Yuezhi.'), {
      name: loc('中亞（蔥嶺以西）', '中亚（葱岭以西）', 'Central Asia'),
      capitalId: 'dayuan',
    }),
  ],
  capitals: [
    capital(SILK, 'changan', 'han', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: 14, dy: -10 }, { dx: 14, dy: -10 }, loc('西漢都城。張騫由此出發西使。', '西汉都城。张骞由此出发西使。', 'Western Han capital. Zhang Qian set out from here.'), { territoryId: 'guanzhong' }),
    capital(SILK, 'dunhuang', 'han', loc('敦煌', '敦煌', 'Dunhuang'), 94.66, 40.14, { dx: 14, dy: -12 }, { dx: 16, dy: -14 }, loc('河西西端。漢在此設郡，並以玉門關控扼通往西域的道路。', '河西西端。汉在此设郡，并以玉门关控扼通往西域的道路。', 'Western end of Hexi. Han set a commandery here and guarded the road west at Yumen Pass.'), { territoryId: 'hexi' }),
    capital(SILK, 'loulan', 'western', loc('樓蘭', '楼兰', 'Loulan'), 89.91, 40.52, { dx: -12, dy: -14 }, { dx: -14, dy: -14 }, loc('塔里木東緣綠洲，是出敦煌後南北道分途前後的重要據點。', '塔里木东缘绿洲，是出敦煌后南北道分途前后的重要据点。', 'An oasis on the eastern Tarim, important after the routes left Dunhuang.'), { territoryId: 'tarim' }),
    capital(SILK, 'qiuci', 'western', loc('龜茲', '龟兹', 'Qiuci'), 82.96, 41.72, { dx: 0, dy: -14 }, { dx: 0, dy: -16 }, loc('天山南麓綠洲，位於塔里木北道。', '天山南麓绿洲，位于塔里木北道。', 'An oasis south of the Tian Shan on the northern Tarim route.'), { territoryId: 'tarim' }),
    capital(SILK, 'shule', 'western', loc('疏勒', '疏勒', 'Shule'), 75.99, 39.47, { dx: 14, dy: 16 }, { dx: 16, dy: 16 }, loc('塔里木西緣綠洲，近蔥嶺東口。', '塔里木西缘绿洲，近葱岭东口。', 'A western Tarim oasis near the eastern approach to the Pamirs.'), { territoryId: 'tarim' }),
    capital(SILK, 'dayuan', 'central-asia', loc('大宛', '大宛', 'Dayuan'), 71.78, 40.38, { dx: -12, dy: -14 }, { dx: -14, dy: -14 }, loc('費爾干納一帶。張騫副使曾到大宛。', '费尔干纳一带。张骞副使曾到大宛。', 'The Fergana region. Zhang Qian’s deputies visited Dayuan.'), { territoryId: 'central-asia' }),
    capital(SILK, 'yuezhi', 'central-asia', loc('大月氏', '大月氏', 'Yuezhi'), 66.90, 36.76, { dx: 0, dy: 20 }, { dx: 0, dy: 22 }, loc('張騫西使原欲聯絡大月氏。他抵達時，大月氏已在西面找到新的牧地。', '张骞西使原欲联络大月氏。他抵达时，大月氏已在西面找到新的牧地。', 'Zhang Qian first sought the Yuezhi. By the time he arrived they had settled farther west.'), { territoryId: 'central-asia' }),
    capital(SILK, 'parthia', 'central-asia', loc('安息方向', '安息方向', 'Parthia'), 51.39, 35.69, { dx: 0, dy: -14 }, { dx: 0, dy: -16 }, loc('圖上標示通往安息的方向。公元 97 年甘英西行，止於大海，未再前進。', '图上标示通往安息的方向。公元 97 年甘英西行，止于大海，未再前进。', 'The marker shows the direction of Parthia. In 97 CE Gan Ying travelled west, reached the sea and turned back.'), { territoryId: 'central-asia' }),
  ],
  phases: [
    {
      id: 'zhang-qian-first',
      year: -138,
      yearLabel: loc('前 138–126 年', '前 138–126 年', '138–126 BCE'),
      stepLabel: loc('張騫鑿空', '张骞凿空', 'Zhang Qian'),
      balanceNote: loc('漢使穿過匈奴控制的河西，西抵大月氏。', '汉使穿过匈奴控制的河西，西抵大月氏。', 'Zhang Qian crosses Hexi and the Tarim to reach the Yuezhi.'),
      fallen: null,
      label: loc('張騫首使西域', '张骞首使西域', 'Zhang Qian’s first western mission'),
      summary: loc('漢武帝遣張騫出長安，原為聯絡大月氏夾擊匈奴。張騫被匈奴扣留多年，雖未結盟，卻帶回西域地理與交通消息。史家稱此行「鑿空」。', '汉武帝遣张骞出长安，原为联络大月氏夹击匈奴。张骞被匈奴扣留多年，虽未结盟，却带回西域地理与交通消息。史家称此行“凿空”。', 'Emperor Wu sent Zhang Qian from Chang’an to seek a Yuezhi alliance against the Xiongnu. Detained for years, Zhang Qian failed to secure the alliance but brought back news of routes and places. Historians call this opening of the routes zao kong.'),
      keyTakeaway: loc('一次尋求軍事盟友的出使，帶回了後來商路與外交所依據的地理知識。', '一次寻求军事盟友的出使，带回了后来商路与外交所依据的地理知识。', 'A mission meant to find a military ally brought back the geographic knowledge later routes and diplomacy relied on.'),
      ownership: { guanzhong: 'han', hexi: 'xiongnu', tarim: 'western', steppe: 'xiongnu', 'central-asia': 'central-asia' },
      arrows: [
        makeWaypointArrow(SILK, 'zhang-west', [[108.94, 34.26], [102.0, 38.2], [94.66, 40.14], [89.91, 40.52], [82.96, 41.72], [75.99, 39.47], [71.78, 40.38], [66.90, 36.76]], loc('張騫西使', '张骞西使', 'Zhang Qian west'), 'trade', {
          labelPos: pt(SILK, 97.5, 42.2),
          labelPosEn: pt(SILK, 97.5, 42.2),
        }),
      ],
      highlightCapitals: ['changan', 'yuezhi'],
      relatedFigures: ['emperor-wu', 'zhang-qian'],
      relatedComics: ['zhangqian-western-regions'],
    },
    {
      id: 'hexi-mobei',
      year: -121,
      yearLabel: loc('前 121–119 年', '前 121–119 年', '121–119 BCE'),
      stepLabel: loc('收復河西', '收复河西', 'Hexi won'),
      balanceNote: loc('河西走廊歸漢，設河西四郡打通西域門戶。', '河西走廊归汉，设河西四郡打通西域门户。', 'Han secures the Hexi Corridor and opens the gateway west.'),
      fallen: null,
      label: loc('收復河西與漠北之戰', '收复河西与漠北之战', 'Hexi recovered and the Mobei campaign'),
      summary: loc('前 121 年霍去病進軍河西。漢廷其後在河西設郡、駐兵和屯田。前 119 年衞青、霍去病分路深入漠北。河西走廊打通後，中原通往西域的門戶不再由匈奴獨控。', '前 121 年霍去病进军河西。汉廷其后在河西设郡、驻兵和屯田。前 119 年卫青、霍去病分路深入漠北。河西走廊打通后，中原通往西域的门户不再由匈奴独控。', 'In 121 BCE Huo Qubing campaigned in Hexi. Han then set commanderies, garrisons and farm colonies there. In 119 BCE Wei Qing and Huo Qubing advanced separately north of the Gobi. After Hexi was secured, the Xiongnu no longer solely controlled the gateway to the Western Regions.'),
      keyTakeaway: loc('河西四郡把長安與西域綠洲連成一條較穩定的通道。', '河西四郡把长安与西域绿洲连成一条较稳定的通道。', 'The Hexi commanderies linked Chang’an to the Western Region oases by a more stable corridor.'),
      ownership: { guanzhong: 'han', hexi: 'han', tarim: 'western', steppe: 'xiongnu', 'central-asia': 'central-asia' },
      arrows: [
        makeWaypointArrow(SILK, 'huo-hexi', [[108.94, 34.26], [103.5, 36.8], [98.6, 39.2], [94.66, 40.14]], loc('霍去病出河西', '霍去病出河西', 'Huo Qubing to Hexi'), 'campaign', {
          labelOffset: { x: 18, y: -18 },
          labelOffsetEn: { x: 22, y: -20 },
        }),
      ],
      highlightCapitals: ['changan', 'dunhuang'],
      relatedFigures: ['emperor-wu', 'wei-qing', 'huo-qubing'],
      relatedComics: [],
    },
    {
      id: 'protectorate',
      year: -60,
      yearLabel: loc('前 119–前 60 年', '前 119–前 60 年', '119–60 BCE'),
      stepLabel: loc('西域都護', '西域都护', 'Protectorate'),
      balanceNote: loc('前 60 年設西域都護，塔里木南北道納入護衛。', '前 60 年设西域都护，塔里木南北道纳入护卫。', 'In 60 BCE the Protectorate links both Tarim routes.'),
      fallen: null,
      label: loc('再使西域與設西域都護', '再使西域与设西域都护', 'Second mission and the Protectorate'),
      summary: loc('張騫第二次出使以烏孫為主要對象，又派副使分赴大宛、安息等地。漢與西域往來增加。漢宣帝神爵二年，即公元前 60 年，設西域都護，漢廷能更持續地與綠洲各國交涉。', '张骞第二次出使以乌孙为主要对象，又派副使分赴大宛、安息等地。汉与西域往来增加。汉宣帝神爵二年，即公元前 60 年，设西域都护，汉廷能更持续地与绿洲各国交涉。', 'Zhang Qian’s second mission went chiefly to the Wusun, with deputies to Dayuan, Parthia and other places. Contact increased. In 60 BCE, the second year of Shenjue under Emperor Xuan, Han established the Protectorate of the Western Regions.'),
      keyTakeaway: loc('西域都護使漢廷能較持續地保護往來，而不只靠一次出使。', '西域都护使汉廷能较持续地保护往来，而不只靠一次出使。', 'The Protectorate let the Han court deal with the oasis states more continuously than a single mission could.'),
      ownership: { guanzhong: 'han', hexi: 'han', tarim: 'han', steppe: 'xiongnu', 'central-asia': 'central-asia' },
      arrows: [
        makeWaypointArrow(SILK, 'tarim-north', [[94.66, 40.14], [89.91, 40.52], [86.2, 41.8], [82.96, 41.72], [75.99, 39.47]], loc('北道', '北道', 'North route'), 'trade', {
          labelOffset: { x: 24, y: -16 },
          labelOffsetEn: { x: 24, y: -18 },
        }),
        makeWaypointArrow(SILK, 'tarim-south', [[94.66, 40.14], [88.5, 39.0], [82.0, 37.3], [77.5, 37.6], [75.99, 39.47]], loc('南道', '南道', 'South route'), 'trade', {
          labelOffset: { x: 0, y: 20 },
          labelOffsetEn: { x: 0, y: 22 },
        }),
      ],
      highlightCapitals: ['dunhuang', 'loulan', 'qiuci', 'shule'],
      relatedFigures: ['zhang-qian', 'emperor-wu'],
      relatedComics: ['zhangqian-western-regions'],
    },
    {
      id: 'ban-chao',
      year: 73,
      yearLabel: loc('公元 73–97 年', '公元 73–97 年', '73–97 CE'),
      stepLabel: loc('班超甘英', '班超甘英', 'Ban Chao'),
      balanceNote: loc('東漢再通西域，甘英西行止於安息海邊。', '东汉再通西域，甘英西行止于安息海边。', 'Eastern Han reopens the routes; Gan Ying reaches Parthia.'),
      fallen: null,
      label: loc('班超經營西域與甘英西行', '班超经营西域与甘英西行', 'Ban Chao and Gan Ying'),
      summary: loc('東漢班超投筆從戎，在西域聯合當地勢力，恢復與多地的聯繫。公元 97 年，班超派甘英出使大秦。甘英到了大海邊，聽說航程漫長而折返。', '东汉班超投笔从戎，在西域联合当地势力，恢复与多地的联系。公元 97 年，班超派甘英出使大秦。甘英到了大海边，听说航程漫长而折返。', 'Under Eastern Han, Ban Chao left clerical work for the Western Regions and rebuilt ties with local powers. In 97 CE he sent Gan Ying towards Daqin. Gan Ying reached the sea, heard how long the voyage could be, and turned back.'),
      keyTakeaway: loc('東漢再通西域，使陸上往來重新活躍，但甘英並未抵達大秦本土。', '东汉再通西域，使陆上往来重新活跃，但甘英并未抵达大秦本土。', 'Eastern Han restored overland contact. Gan Ying did not reach the Roman heartland.'),
      ownership: { guanzhong: 'han', hexi: 'han', tarim: 'han', steppe: 'xiongnu', 'central-asia': 'central-asia' },
      arrows: [
        makeWaypointArrow(SILK, 'gan-ying', [[75.99, 39.47], [68.0, 38.4], [60.0, 37.0], [51.39, 35.69]], loc('甘英西行', '甘英西行', 'Gan Ying west'), 'trade', {
          labelOffset: { x: -46, y: -28 },
          labelOffsetEn: { x: -50, y: -30 },
        }),
      ],
      highlightCapitals: ['shule', 'parthia', 'changan'],
      relatedFigures: ['ban-chao'],
      relatedComics: [],
    },
    {
      id: 'silk-exchange',
      year: 97,
      yearLabel: loc('絲路交流', '丝路交流', 'Silk exchange'),
      stepLabel: loc('絲路交流', '丝路交流', 'Exchange'),
      balanceNote: loc('絲綢漆器西行，良馬葡萄與佛教東傳。', '丝绸漆器西行，良马葡萄与佛教东传。', 'Silk travels west; horses, grapes and Buddhism travel east.'),
      fallen: null,
      label: loc('絲綢、良馬與佛教往來', '丝绸、良马与佛教往来', 'Silk, horses and Buddhist teaching'),
      summary: loc('陸上絲路貫通長安、河西走廊、塔里木南北道至中亞與安息方向。絲綢、漆器向西流傳；葡萄、苜蓿、良馬向東傳入。佛教也隨僧侶和商旅逐漸東傳。一匹蜀布可以幾經轉手，每個商人只走一段路。', '陆上丝路贯通长安、河西走廊、塔里木南北道至中亚与安息方向。丝绸、漆器向西流传；葡萄、苜蓿、良马向东传入。佛教也随僧侣和商旅逐渐东传。一匹蜀布可以几经转手，每个商人只走一段路。', 'The overland routes linked Chang’an, Hexi and the Tarim oases towards Central Asia and Parthia. Silk and lacquerware travelled west. Grapes, alfalfa and horses travelled east, as did Buddhist teachings. A length of cloth could change hands many times.'),
      keyTakeaway: loc('絲綢之路是多條商路連成的網絡，不是單一次遠行就能走完的直線。', '丝绸之路是多条商路连成的网络，不是单一次远行就能走完的直线。', 'The Silk Road was a network of connected routes, not a single unbroken journey.'),
      ownership: { guanzhong: 'han', hexi: 'han', tarim: 'han', steppe: 'xiongnu', 'central-asia': 'central-asia' },
      arrows: [
        makeWaypointArrow(SILK, 'silk-west', [[108.94, 34.26], [100.5, 39.2], [94.66, 40.14], [86.0, 42.2], [75.99, 39.47], [63.0, 38.0], [51.39, 35.69]], loc('絲綢西行', '丝绸西行', 'Silk west'), 'trade', {
          labelPos: pt(SILK, 97.5, 42.2),
          labelPosEn: pt(SILK, 97.5, 42.2),
        }),
        makeWaypointArrow(SILK, 'horses-east', [[71.78, 40.38], [76.8, 37.8], [84.5, 37.0], [92.5, 37.6], [102.0, 36.2], [108.94, 34.26]], loc('良馬與佛教東來', '良马与佛教东来', 'Horses & Buddhism east'), 'migration', {
          labelOffset: { x: 0, y: 12 },
          labelOffsetEn: { x: 0, y: 14 },
        }),
      ],
      highlightCapitals: ['changan', 'dunhuang', 'dayuan'],
      relatedFigures: ['zhang-qian', 'ban-chao', 'emperor-wu'],
      relatedComics: [],
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// 2. Tang Empire & Maritime Routes (sea waypoints + Pearl River inset!)
// ───────────────────────────────────────────────────────────────────────────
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

// Shared Tang maritime frontiers defined once for zero-gap, zero-overlap joins
const T_P_LN_W = projectOn(EURASIA, 107.6, 25.8);
const T_P_LN_E = projectOn(EURASIA, 119.8, 26.2);
const T_P_NW_N = projectOn(EURASIA, 93.6, 41.8);
const T_P_NE_N = projectOn(EURASIA, 118.8, 41.2);
const T_P_WT_E = projectOn(EURASIA, 93.2, 37.8);
const T_P_TB_SE = projectOn(EURASIA, 100.6, 27.6);
const T_P_WT_W = projectOn(EURASIA, 76.0, 36.4);
const T_P_TI_W = projectOn(EURASIA, 79.5, 29.2);
const T_P_TI_E = projectOn(EURASIA, 95.5, 27.6);

const T_LINGNAN = stitchSvg([T_P_LN_W], projectPts(EURASIA, [[110.8, 25.4], [113.8, 25.6], [116.8, 25.4]]), [T_P_LN_E]);
const T_NORTH = stitchSvg([T_P_NW_N], projectPts(EURASIA, [[97.8, 41.6], [103.5, 41.2], [111.0, 41.1]]), [T_P_NE_N]);
const T_WEST_E = stitchSvg([T_P_WT_E], projectPts(EURASIA, [[93.4, 39.8]]), [T_P_NW_N]);
const T_TIBET_EAST = stitchSvg([T_P_TB_SE], projectPts(EURASIA, [[101.2, 31.8], [99.8, 35.6]]), [T_P_WT_E]);
const T_TIBET_WEST = stitchSvg([T_P_WT_E], projectPts(EURASIA, [[87.5, 36.8], [81.5, 36.2]]), [T_P_WT_W]);
const T_TIBET_INDIA = stitchSvg([T_P_TI_W], projectPts(EURASIA, [[84.5, 27.8], [90.0, 27.2]]), [T_P_TI_E]);

const tangMaritime = {
  id: 'tang-empire-maritime-routes',
  grade: 's1',
  topicId: 'tang-open-society',
  periodId: 'sui-tang',
  baseMapId: 'eurasia-silk-road',
  showPasses: false,
  homeFactionId: 'tang',
  balanceMode: 'network',
  balanceTitle: loc('疆域與交通網', '疆域与交通网', 'Tang reach'),
  title: loc('唐朝盛世疆域與海陸交通', '唐朝盛世疆域与海陆交通', 'Tang routes by land and sea'),
  subtitle: loc('618–805 年｜由貞觀開放到廣州與屯門海路', '618–805 年｜由贞观开放到广州与屯门海路', '618–805 · From the Zhenguan opening to Guangzhou and Tuen Mun'),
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
    svgTerritory(EURASIA, 'tang-core', 'tang', null, stitchSvg(
      T_LINGNAN,
      projectPts(EURASIA, [[120.8, 28.0], [122.4, 31.4], [121.8, 35.5], [122.7, 37.6], [120.2, 40.4]]),
      rev(T_NORTH),
      rev(T_WEST_E),
      rev(T_TIBET_EAST),
      projectPts(EURASIA, [[103.8, 25.8]]),
    ), [112.2, 36.2], loc('唐都長安，並經河西走廊連通敦煌與西域。', '唐都长安，并经河西走廊连通敦煌与西域。', 'Tang ruled from Chang’an and linked Hexi and Dunhuang to the Western Regions.'), {
      name: loc('唐朝本土與河西', '唐朝本土与河西', 'Tang heartland'),
      capitalId: 'changan',
    }),
    svgTerritory(EURASIA, 'north-steppe', 'turk', 630, stitchSvg(
      T_NORTH,
      projectPts(EURASIA, [[120.2, 42.8], [120.8, 46.0], [115.5, 48.0], [106.5, 48.8], [97.5, 48.2], [92.5, 45.2]]),
    ), [106.8, 44.8], loc('東突厥在唐初仍是北方強敵。630 年唐軍擊敗東突厥。', '东突厥在唐初仍是北方强敌。630 年唐军击败东突厥。', 'The Eastern Turks remained a northern power early in Tang. Tang armies defeated them in 630.'), {
      name: loc('漠北草原', '漠北草原', 'Northern steppe'),
      capitalId: null,
    }),
    svgTerritory(EURASIA, 'tibet', 'tibet', null, stitchSvg(
      T_TIBET_EAST,
      T_TIBET_WEST,
      projectPts(EURASIA, [[75.6, 33.4], [77.2, 30.8]]),
      T_TIBET_INDIA,
      projectPts(EURASIA, [[98.2, 27.2]]),
    ), [86.8, 32.2], loc('吐蕃在青藏高原。641 年文成公主經唐蕃古道入拉薩。', '吐蕃在青藏高原。641 年文成公主经唐蕃古道入拉萨。', 'Tibet occupied the plateau. In 641 Princess Wencheng travelled the Tang–Tibet route to Lhasa.'), {
      name: loc('吐蕃', '吐蕃', 'Tibet'),
      capitalId: 'lhasa',
    }),
    svgTerritory(EURASIA, 'western', 'tang', null, stitchSvg(
      T_WEST_E,
      projectPts(EURASIA, [[90.5, 42.8], [84.0, 43.4], [76.5, 42.2], [74.8, 39.2]]),
      rev(T_TIBET_WEST),
    ), [85.2, 39.2], loc('唐在西域設安西都護府。玄奘西行經河西與中亞前往天竺。', '唐在西域设安西都护府。玄奘西行经河西与中亚前往天竺。', 'Tang set the Anxi Protectorate in the Western Regions. Xuanzang travelled through Hexi and Central Asia towards India.'), {
      name: loc('安西西域', '安西西域', 'Western Regions'),
      capitalId: 'dunhuang',
    }),
    svgTerritory(EURASIA, 'lingnan', 'tang', null, stitchSvg(
      rev(T_LINGNAN),
      projectPts(EURASIA, [[107.6, 21.8], [108.4, 19.6], [109.8, 18.2], [111.0, 20.6], [114.6, 21.6], [117.2, 23.2]]),
    ), [112.4, 24.4], loc('廣州是海外商船雲集的港口。珠江口外的屯門一帶駐軍，守衞進出廣州的航道。', '广州是海外商船云集的港口。珠江口外的屯门一带驻军，守卫进出广州的航道。', 'Guangzhou drew overseas shipping. Troops in the Tuen Mun area guarded the sea approach through the Pearl River estuary.'), {
      name: loc('嶺南（廣州／屯門）', '岭南（广州／屯门）', 'Lingnan'),
      capitalId: 'guangzhou',
    }),
    svgTerritory(EURASIA, 'japan', 'overseas', null, projectPts(EURASIA, [
      [129.8, 31.2], [131.6, 31.0], [134.8, 32.8], [137.8, 34.4], [140.4, 35.0], [141.6, 37.8], [141.2, 40.0],
      [139.2, 39.6], [137.6, 37.4], [134.8, 35.6], [131.8, 34.6], [129.8, 33.4],
    ]), [138.8, 35.8], loc('日本多次遣唐使。753 年鑑真到達日本，後來在奈良傳授戒律。', '日本多次遣唐使。753 年鉴真到达日本，后来在奈良传授戒律。', 'Japan sent missions to Tang. In 753 Jianzhen reached Japan and later taught monastic rules at Nara.'), {
      name: loc('日本', '日本', 'Japan'),
      capitalId: 'nara',
      showLabel: true,
    }),
    svgTerritory(EURASIA, 'india', 'overseas', null, stitchSvg(
      T_TIBET_INDIA,
      projectPts(EURASIA, [[93.0, 24.4], [89.4, 22.2], [85.5, 19.6], [80.6, 17.6], [77.4, 19.0], [75.5, 23.0], [77.0, 27.5]]),
    ), [80.2, 20.8], loc('天竺那爛陀寺是玄奘、義淨求學之地。', '天竺那烂陀寺是玄奘、义净求学之地。', 'Nalanda in India was a centre where Xuanzang and Yijing studied.'), {
      name: loc('天竺', '天竺', 'India'),
      capitalId: 'nalanda',
      showLabel: true,
    }),
  ],
  capitals: [
    capital(EURASIA, 'changan', 'tang', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: -14, dy: -12 }, { dx: -16, dy: -14 }, loc('唐都。玄奘由此西行，645 年回到長安譯經。', '唐都。玄奘由此西行，645 年回到长安译经。', 'Tang capital. Xuanzang left from here and returned in 645 to translate texts.'), { territoryId: 'tang-core' }),
    capital(EURASIA, 'dunhuang', 'tang', loc('敦煌', '敦煌', 'Dunhuang'), 94.66, 40.14, { dx: 12, dy: -12 }, { dx: 14, dy: -14 }, loc('河西重鎮。西行者出玉門關後，經綠洲繼續西進。', '河西重镇。西行者出玉门关后，经绿洲继续西进。', 'A Hexi hub. Westbound travellers passed Yumen and continued by oasis stages.'), { territoryId: 'tang-core' }),
    capital(EURASIA, 'lhasa', 'tibet', loc('拉薩', '拉萨', 'Lhasa'), 91.17, 29.65, { dx: 14, dy: 4 }, { dx: 16, dy: 4 }, loc('古稱邏些，吐蕃都城一帶。文成公主入藏後，唐蕃使節與工匠往來增加。', '古称逻些，吐蕃都城一带。文成公主入藏后，唐蕃使节与工匠往来增加。', 'Known historically as Ra-sa / Luoxie, the Tibetan royal centre. After Wencheng’s marriage, envoys and craftspeople travelled more often.'), { territoryId: 'tibet' }),
    capital(EURASIA, 'nalanda', 'overseas', loc('那爛陀', '那烂陀', 'Nalanda'), 85.44, 25.14, { dx: -12, dy: 4 }, { dx: -14, dy: 4 }, loc('天竺寺院。玄奘在此跟隨戒賢學習；義淨後來也到那爛陀求學。', '天竺寺院。玄奘在此跟随戒贤学习；义净后来也到那烂陀求学。', 'An Indian monastery. Xuanzang studied here under Shilabhadra; Yijing later studied at Nalanda as well.'), { territoryId: 'india' }),
    capital(EURASIA, 'yangzhou', 'tang', loc('揚州', '扬州', 'Yangzhou'), 119.41, 32.39, { dx: 14, dy: 14 }, { dx: 16, dy: 14 }, loc('長江下游港口。鑑真多次從這一帶出發東渡。', '长江下游港口。鉴真多次从这一带出发东渡。', 'A lower Yangtze port. Jianzhen set out from this region on repeated attempts to reach Japan.'), { territoryId: 'tang-core' }),
    capital(EURASIA, 'nara', 'overseas', loc('奈良', '奈良', 'Nara'), 135.80, 34.69, { dx: -14, dy: 14 }, { dx: -16, dy: 14 }, loc('日本都城。鑑真 753 年抵日後，在奈良傳授戒律。', '日本都城。鉴真 753 年抵日后，在奈良传授戒律。', 'Japanese capital. After arriving in 753, Jianzhen taught monastic rules at Nara.'), { territoryId: 'japan' }),
    capital(EURASIA, 'guangzhou', 'tang', loc('廣州', '广州', 'Guangzhou'), 113.26, 23.13, { dx: -16, dy: -10 }, { dx: -18, dy: -10 }, loc('唐代海外商船雲集的港口。671 年義淨從廣州乘商船出海。', '唐代海外商船云集的港口。671 年义净从广州乘商船出海。', 'A Tang port crowded with overseas ships. In 671 Yijing sailed from Guangzhou.'), { territoryId: 'lingnan' }),
    capital(EURASIA, 'tuenmun', 'tang', loc('屯門', '屯门', 'Tuen Mun'), 113.97, 22.39, { dx: -14, dy: 16 }, { dx: -16, dy: 16 }, loc('今天香港屯門一帶靠近珠江口。唐朝在這裏設屯門鎮，駐兵守衞進出廣州的航道。確切軍營位置仍有爭議。', '今天香港屯门一带靠近珠江口。唐朝在这里设屯门镇，驻兵守卫进出广州的航道。确切军营位置仍有争议。', 'Present-day Tuen Mun lies near the Pearl River estuary. Tang stationed troops at the Tuen Mun garrison to guard the approach to Guangzhou. The exact camp site is still debated.'), { territoryId: 'lingnan' }),
    capital(EURASIA, 'kedah', 'overseas', loc('吉打航路', '吉打航路', 'Kedah route'), 100.49, 5.65, { dx: 14, dy: -12 }, { dx: 16, dy: -12 }, loc('南海通往印度洋的海峽北口。義淨先在東南亞的室利佛逝學習梵文，再往印度。室利佛逝中心在今巨港，位於本圖南框之外，故以海峽北口標示海路。', '南海通往印度洋的海峡北口。义净先在东南亚的室利佛逝学习梵文，再往印度。室利佛逝中心在今巨港，位于本图南框之外，故以海峡北口标示海路。', 'The northern mouth of the strait between the South China Sea and the Indian Ocean. Yijing studied Sanskrit at Srivijaya before going to India. Srivijaya’s centre at Palembang lies south of this crop, so the northern strait marks the sea route.'), { territoryId: 'lingnan' }),
  ],
  overlays: [
    {
      id: 'pearl-river-inset',
      type: 'inset',
      title: loc('珠江口放大：廣州—屯門', '珠江口放大：广州—屯门', 'Estuary zoom: Guangzhou–Tuen Mun'),
      box: { x: 700, y: 406, w: 234, h: 196 },
      viewBox: '632 368 42 35',
      anchor: [tangPlaces.tuenmun.x, tangPlaces.tuenmun.y],
      phases: [4],
      items: [
        {
          kind: 'arrow',
          from: [tangPlaces.guangzhou.x, tangPlaces.guangzhou.y],
          to: [tangPlaces.tuenmun.x, tangPlaces.tuenmun.y],
          waypoints: [[tangPlaces.guangzhou.x, tangPlaces.guangzhou.y], [651.5, 388.0], [tangPlaces.tuenmun.x, tangPlaces.tuenmun.y]],
          arrowKind: 'sea',
        },
        {
          kind: 'arrow',
          from: [tangPlaces.tuenmun.x, tangPlaces.tuenmun.y],
          to: [656.0, 400.5],
          waypoints: [[tangPlaces.tuenmun.x, tangPlaces.tuenmun.y], [656.8, 396.5], [656.0, 400.5]],
          arrowKind: 'sea',
        },
        { kind: 'dot', x: tangPlaces.guangzhou.x, y: tangPlaces.guangzhou.y, text: loc('廣州', '广州', 'Guangzhou'), dx: -3.5, dy: -2.2, anchor: 'end', hot: true, fontSize: 2.3 },
        { kind: 'dot', x: tangPlaces.tuenmun.x, y: tangPlaces.tuenmun.y, text: loc('屯門', '屯门', 'Tuen Mun'), dx: 2.4, dy: 0.8, anchor: 'start', hot: true, fontSize: 2.3 },
        { kind: 'label', x: 643.5, y: 398.5, text: loc('珠江口外海', '珠江口外海', 'South China Sea'), anchor: 'middle', fontSize: 2.0 },
      ],
    },
  ],
  phases: [
    {
      id: 'founding-turks',
      year: 618,
      yearLabel: loc('618–630 年', '618–630 年', '618–630'),
      stepLabel: loc('平定東突厥', '平定东突厥', 'Eastern Turks'),
      balanceNote: loc('630 年前東突厥據有漠北；唐軍北伐平定邊患。', '630 年前东突厥据有漠北；唐军北伐平定边患。', 'Eastern Turks hold the northern steppe until Tang defeats them in 630.'),
      fallen: null,
      label: loc('李淵建唐與平定東突厥', '李渊建唐与平定东突厥', 'Tang founding and the Eastern Turks'),
      summary: loc('618 年李淵建唐。唐太宗時，唐軍於 630 年擊敗東突厥，朝廷又在西域設安西都護府。貞觀年間社會漸趨安定，國力增強。', '618 年李渊建唐。唐太宗时，唐军于 630 年击败东突厥，朝廷又在西域设安西都护府。贞观年间社会渐趋安定，国力增强。', 'Li Yuan founded Tang in 618. Under Taizong, Tang armies defeated the Eastern Turks in 630 and the court set the Anxi Protectorate. The Zhenguan years brought greater stability and growing power.'),
      keyTakeaway: loc('北方軍事形勢改變後，唐朝更能經營西域與對外交通。', '北方军事形势改变后，唐朝更能经营西域与对外交通。', 'Once the northern threat eased, Tang could invest more in the Western Regions and long-distance routes.'),
      ownership: { 'tang-core': 'tang', 'north-steppe': 'turk', tibet: 'tibet', western: 'tang', lingnan: 'tang', japan: 'overseas', india: 'overseas' },
      arrows: [makeArrow('defeat-turks', tangPlaces.changan, xy(EURASIA, 108.0, 44.4), loc('北伐東突厥', '北伐东突厥', 'Against Turks'), 24, { x: 48, y: 0 }, { x: 56, y: 2 }, 'campaign')],
      highlightCapitals: ['changan'],
      relatedFigures: ['li-yuan', 'tang-taizong', 'li-jing'],
      relatedComics: [],
    },
    {
      id: 'xuanzang',
      year: 629,
      yearLabel: loc('629–645 年', '629–645 年', '629–645'),
      stepLabel: loc('玄奘西行', '玄奘西行', 'Xuanzang'),
      balanceNote: loc('漠北歸唐後，玄奘經西域綠洲與中亞西行天竺。', '漠北归唐后，玄奘经西域绿洲与中亚西行天竺。', 'With the steppe calm, Xuanzang travels via Hexi and Central Asia to India.'),
      fallen: 'turk',
      label: loc('玄奘西行天竺取經', '玄奘西行天竺取经', 'Xuanzang’s journey to India'),
      summary: loc('玄奘在貞觀初年離開長安，經河西、西域與中亞前往天竺，在那爛陀寺等地學習。645 年他帶着佛經回到長安，與其他僧人合作翻譯，並留下《大唐西域記》。', '玄奘在贞观初年离开长安，经河西、西域与中亚前往天竺，在那烂陀寺等地学习。645 年他带着佛经回到长安，与其他僧人合作翻译，并留下《大唐西域记》。', 'Early in the Zhenguan era Xuanzang left Chang’an, travelled through Hexi, the Western Regions and Central Asia, and studied at Nalanda and elsewhere. In 645 he returned with texts, translated them with other monks, and left the Great Tang Records on the Western Regions.'),
      keyTakeaway: loc('陸路取經依靠綠洲補給與寺院網絡，不是一條無人支援的直線。', '陆路取经依靠绿洲补给与寺院网络，不是一条无人支援的直线。', 'The overland pilgrimage depended on oasis supplies and monastic networks, not an unsupported straight line.'),
      ownership: { 'tang-core': 'tang', 'north-steppe': 'tang', tibet: 'tibet', western: 'tang', lingnan: 'tang', japan: 'overseas', india: 'overseas' },
      arrows: [
        makeWaypointArrow(EURASIA, 'xuanzang-west', [[108.94, 34.26], [94.66, 40.14], [84.0, 41.4], [75.0, 40.0], [69.0, 36.8], [74.0, 31.0], [80.0, 27.4], [85.44, 25.14]], loc('玄奘西行', '玄奘西行', 'Xuanzang west'), 'trade', {
          labelOffset: { x: -34, y: -12 },
          labelOffsetEn: { x: -38, y: -14 },
        }),
      ],
      highlightCapitals: ['changan', 'dunhuang', 'nalanda'],
      relatedFigures: ['xuanzang', 'tang-taizong'],
      relatedComics: [],
    },
    {
      id: 'wencheng',
      year: 641,
      yearLabel: loc('641 年', '641 年', '641'),
      stepLabel: loc('文成入藏', '文成入藏', 'Wencheng'),
      balanceNote: loc('唐廷對吐蕃採取和親，開通唐蕃古道往來。', '唐廷对吐蕃采取和亲，开通唐蕃古道往来。', 'Tang chooses marriage diplomacy with Tibet along the Tang–Tibet route.'),
      fallen: null,
      label: loc('文成公主入藏', '文成公主入藏', 'Princess Wencheng enters Tibet'),
      summary: loc('641 年，唐太宗以文成公主和親吐蕃松贊干布。公主經唐蕃古道入邏些。這次婚姻為唐蕃使節、工匠和物品往來提供機會。', '641 年，唐太宗以文成公主和亲吐蕃松赞干布。公主经唐蕃古道入逻些。这次婚姻为唐蕃使节、工匠和物品往来提供机会。', 'In 641 Taizong sent Princess Wencheng to marry Songtsen Gampo of Tibet. She travelled the Tang–Tibet route to Lhasa. The marriage encouraged exchanges of envoys, craftspeople and goods.'),
      keyTakeaway: loc('唐廷對吐蕃用和親，對東突厥用兵，兩種做法回應不同的邊疆局勢。', '唐廷对吐蕃用和亲，对东突厥用兵，两种做法回应不同的边疆局势。', 'Tang used marriage with Tibet and war against the Eastern Turks. Each answered a different frontier situation.'),
      ownership: { 'tang-core': 'tang', 'north-steppe': 'tang', tibet: 'tibet', western: 'tang', lingnan: 'tang', japan: 'overseas', india: 'overseas' },
      arrows: [
        makeWaypointArrow(EURASIA, 'wencheng-tibet', [[108.94, 34.26], [102.0, 35.4], [96.5, 32.8], [91.17, 29.65]], loc('唐蕃古道', '唐蕃古道', 'Tang–Tibet route'), 'trade', {
          labelOffset: { x: 24, y: 18 },
          labelOffsetEn: { x: 30, y: 20 },
        }),
      ],
      highlightCapitals: ['changan', 'lhasa'],
      relatedFigures: ['princess-wencheng', 'songtsen-gampo', 'tang-taizong'],
      relatedComics: [],
    },
    {
      id: 'sea-pilgrims',
      year: 671,
      yearLabel: loc('671–753 年', '671–753 年', '671–753'),
      stepLabel: loc('海路求法', '海路求法', 'Sea routes'),
      balanceNote: loc('南海與東海航線並行：義淨南下，鑑真東渡。', '南海与东海航线并行：义净南下，鉴真东渡。', 'Maritime lanes carry Yijing south and Jianzhen east to Nara.'),
      fallen: null,
      label: loc('義淨海路求法與鑑真東渡', '义净海路求法与鉴真东渡', 'Yijing by sea and Jianzhen to Japan'),
      summary: loc('671 年，義淨從廣州乘商船出海，先在東南亞的室利佛逝學習梵文，再往印度。鑑真多次渡海失敗，753 年終於到達日本，後來在奈良傳授戒律。', '671 年，义净从广州乘商船出海，先在东南亚的室利佛逝学习梵文，再往印度。鉴真多次渡海失败，753 年终于到达日本，后来在奈良传授戒律。', 'In 671 Yijing sailed from Guangzhou, studied Sanskrit at Srivijaya, then continued to India. After repeated failed crossings, Jianzhen reached Japan in 753 and later taught monastic rules at Nara.'),
      keyTakeaway: loc('求法者與遣唐使都依靠商人使用的海港和航線。', '求法者与遣唐使都依靠商人使用的海港和航线。', 'Pilgrims and Japanese missions used the same ports and sea lanes as merchants.'),
      ownership: { 'tang-core': 'tang', 'north-steppe': 'tang', tibet: 'tibet', western: 'tang', lingnan: 'tang', japan: 'overseas', india: 'overseas' },
      arrows: [
        makeWaypointArrow(EURASIA, 'yijing-sea', [[113.26, 23.13], [114.2, 20.0], [112.4, 15.6], [109.2, 10.6], [104.2, 5.0], [101.2, 4.2], [100.49, 5.65]], loc('義淨海路', '义净海路', 'Yijing by sea'), 'sea', {
          labelOffset: { x: 26, y: 12 },
          labelOffsetEn: { x: 30, y: 14 },
        }),
        makeWaypointArrow(EURASIA, 'jianzhen-east', [[119.41, 32.39], [122.4, 31.6], [126.2, 30.2], [130.4, 31.0], [133.6, 33.0], [135.80, 34.69]], loc('鑑真東渡', '鉴真东渡', 'Jianzhen east'), 'sea', {
          labelOffset: { x: 0, y: -22 },
          labelOffsetEn: { x: 0, y: -24 },
        }),
      ],
      highlightCapitals: ['guangzhou', 'kedah', 'yangzhou', 'nara'],
      relatedFigures: ['yijing', 'jianzhen'],
      relatedComics: [],
    },
    {
      id: 'tuen-mun',
      year: 736,
      yearLabel: loc('開元至貞元', '开元至贞元', 'Kaiyuan–Zhenyuan'),
      stepLabel: loc('廣州與屯門', '广州与屯门', 'Tuen Mun'),
      balanceNote: loc('廣州商船經珠江口與屯門軍鎮出海（詳見右下放大圖）。', '广州商船经珠江口与屯门军镇出海（详见右下放大图）。', 'Shipping exits Guangzhou past Tuen Mun (see inset at bottom right).'),
      fallen: null,
      label: loc('廣州通海夷道與屯門軍鎮', '广州通海夷道与屯门军镇', 'Guangzhou sea route and Tuen Mun'),
      summary: loc('唐代廣州是海外商船雲集的港口。今天香港的屯門一帶靠近珠江口，唐朝在這裏設屯門鎮，駐兵守衞進出廣州的航道。後來《新唐書》保存的海路記述提到船從廣州經屯門山出海。賈耽整理中外交通資料，編製地圖和地理著作。', '唐代广州是海外商船云集的港口。今天香港的屯门一带靠近珠江口，唐朝在这里设屯门镇，驻兵守卫进出广州的航道。后来《新唐书》保存的海路记述提到船从广州经屯门山出海。贾耽整理中外交通资料，编制地图和地理著作。', 'Tang Guangzhou attracted overseas shipping. The Tuen Mun area of present-day Hong Kong lies near the Pearl River estuary, where Tang stationed the Tuen Mun garrison. The sea itinerary preserved in the New Book of Tang mentions vessels sailing from Guangzhou past Tuen Mun Shan. Jia Dan compiled maps and geographical works from such route accounts.'),
      keyTakeaway: loc('屯門離廣州還有一段距離，卻靠近商船進入珠江口的航道，適合在船隻抵港前監察海上動靜。', '屯门离广州还有一段距离，却靠近商船进入珠江口的航道，适合在船只抵港前监察海上动静。', 'Tuen Mun stood some distance from Guangzhou, yet close to the estuary route, where a garrison could watch shipping before it reached the port.'),
      ownership: { 'tang-core': 'tang', 'north-steppe': 'tang', tibet: 'tibet', western: 'tang', lingnan: 'tang', japan: 'overseas', india: 'overseas' },
      arrows: [
        makeWaypointArrow(EURASIA, 'gz-sea-out', [[113.97, 22.39], [114.2, 19.6], [112.4, 15.8]], loc('南海航道', '南海航道', 'Sea lane'), 'sea', {
          trimEnd: false,
          labelOffset: { x: -34, y: 8 },
          labelOffsetEn: { x: -36, y: 10 },
        }),
      ],
      highlightCapitals: ['guangzhou', 'tuenmun'],
      relatedFigures: ['jia-dan'],
      relatedComics: [],
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// 3. Red Cliffs & Feishui Tactical (river-snapped 6-region tessellation + 2 insets)
// ───────────────────────────────────────────────────────────────────────────
function riverPts(id) {
  const found = YANGTZE.rivers.find((r) => r.id === id);
  if (!found) throw new Error(`Missing river ${id} in middle-yangtze-huai`);
  return simplifyDP(parseSvgPolyline(found.d), 1.2);
}

const yzTerritory = (...args) => svgTerritory(YANGTZE, ...args);

const rawYangtze = riverPts('yangtze-river');
const rawHan = riverPts('han-river');
const rawHuai = riverPts('huai-river');

const R_YANGTZE = stitchSvg([[0, rawYangtze[0][1]]], rawYangtze, [[960, rawYangtze[rawYangtze.length - 1][1]]]);
const hanEndRaw = rawHan[rawHan.length - 1];
const idxXiakou = nearestIdx(R_YANGTZE, hanEndRaw);
const idxPoyang = nearestIdx(R_YANGTZE, [615.5, 477.6], idxXiakou + 1);
const P_XIAKOU = R_YANGTZE[idxXiakou];
const P_POYANG = R_YANGTZE[idxPoyang];

const YZ_WEST = R_YANGTZE.slice(0, idxXiakou + 1);
const YZ_MID = R_YANGTZE.slice(idxXiakou, idxPoyang + 1);
const YZ_EAST = R_YANGTZE.slice(idxPoyang);

const R_HAN = stitchSvg([[0, rawHan[0][1]]], rawHan.slice(0, -1), [P_XIAKOU]);
const R_HUAI = clipOrExtendEast(rawHuai, 960);
const P_HUAI_HEAD = R_HUAI[0];
const P_HUAI_EAST = R_HUAI[R_HUAI.length - 1];

const DIV_NORTH = [[P_HUAI_HEAD[0], 0], P_HUAI_HEAD];
const DIV_DABIE = [P_HUAI_HEAD, [396, 295], P_XIAKOU];
const DIV_POYANG = [P_POYANG, [620, 564], [620, 640]];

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
  balanceMode: 'conflict',
  balanceTitle: loc('戰場雙方控制區', '战场双方控制区', 'Theatre control'),
  title: loc('赤壁與淝水：以少勝多戰術對照', '赤壁与淝水：以少胜多战术对照', 'Red Cliffs and Feishui: two river battles'),
  subtitle: loc('208 / 383 年｜同一長江—淮河戰場上的兩次南下受挫', '208 / 383 年｜同一长江—淮河战场上的两次南下受挫', '208 / 383 · Two northern advances checked on the Yangtze–Huai theatre'),
  schematicDisclaimer: loc(
    '此圖為歷史示意圖：長江、漢水、淮河與湖泊按真實地理投影繪製，分區邊界貼合江河水線。赤壁確切戰場仍有不同說法，圖上標示長江中游相對位置；局部交戰詳見放大框。',
    '此图为历史示意图：长江、汉水、淮河与湖泊按真实地理投影绘制，分区边界贴合江河水线。赤壁确切战场仍有不同说法，图上标示长江中游相对位置；局部交战详见放大框。',
    'This schematic map projects the Yangtze, Han and Huai rivers and lakes, with theatre zones snapped to river lines. Exact Red Cliffs site remains debated. See inset frames for local crossings.',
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
    yzTerritory('jingzhou', 'cao', null, stitchSvg(
      R_HAN,
      rev(YZ_WEST),
      [[0, YZ_WEST[0][1]], [0, R_HAN[0][1]]],
    ), [111.5, 31.0], loc('江陵／荊州扼漢水與長江交匯的上游。208 年劉琮投降，曹操接收荊州部分水軍。', '江陵／荆州扼汉水与长江交汇的上游。208 年刘琮投降，曹操接收荆州部分水军。', 'Jiangling / Jingzhou controlled the upper middle Yangtze. Liu Cong’s surrender in 208 gave Cao Cao part of the Jingzhou fleet.'), {
      name: loc('荊州北岸（江陵—烏林）', '荆州北岸（江陵—乌林）', 'Jingzhou (north bank)'),
      capitalId: 'jiangling',
    }),
    yzTerritory('han-valley', 'cao', null, stitchSvg(
      [[0, 0], [P_HUAI_HEAD[0], 0]],
      DIV_NORTH,
      DIV_DABIE,
      rev(R_HAN),
      [[0, R_HAN[0][1]]],
    ), [113.2, 32.8], loc('漢水谷地可北通中原，是荊州對北方的門戶。', '汉水谷地可北通中原，是荆州对北方的门户。', 'The Han River valley led north towards the Central Plains and was Jingzhou’s northern gate.'), {
      name: loc('漢水谷地（襄陽—南陽）', '汉水谷地（襄阳—南阳）', 'Han River valley'),
      capitalId: null,
    }),
    yzTerritory('south-bank', 'sun-liu', null, stitchSvg(
      YZ_WEST,
      YZ_MID,
      DIV_POYANG,
      [[0, 640], [0, YZ_WEST[0][1]]],
    ), [114.8, 29.2], loc('赤壁一帶在長江南岸。孫劉聯軍隔江駐守，利用水戰與火攻。', '赤壁一带在长江南岸。孙刘联军隔江驻守，利用水战与火攻。', 'The Red Cliffs area lay on the south bank. The Sun–Liu allies held the river line and used fire against the northern fleet.'), {
      name: loc('長江南岸（赤壁—洞庭）', '长江南岸（赤壁—洞庭）', 'South bank (Red Cliffs)'),
      capitalId: 'chibi',
    }),
    yzTerritory('huaibei', 'qin', null, stitchSvg(
      [[P_HUAI_HEAD[0], 0], [960, 0], P_HUAI_EAST],
      rev(R_HUAI),
      rev(DIV_NORTH),
    ), [114.3, 33.3], loc('淮河以北連接中原，是北方大軍南下江淮的出發地。', '淮河以北连接中原，是北方大军南下江淮的出发地。', 'The plains north of the Huai were the staging ground for northern advances toward the Huai and Yangtze.'), {
      name: loc('淮北（中原南緣）', '淮北（中原南缘）', 'North of the Huai'),
      capitalId: null,
    }),
    yzTerritory('jiangdong', 'jin', null, stitchSvg(
      YZ_EAST,
      [[960, 640], [620, 640]],
      rev(DIV_POYANG),
    ), [118.2, 30.8], loc('建業／建康在江東。孫權保住江東；後來東晉也以建康為根本。', '建业／建康在江东。孙权保住江东；后来东晋也以建康为根本。', 'Jianye / Jiankang lay in Jiangdong. Sun Quan kept this base; Eastern Jin later ruled from Jiankang.'), {
      name: loc('江東（建業／建康）', '江东（建业／建康）', 'Jiangdong (Jianye / Jiankang)'),
      capitalId: 'jianye',
    }),
    yzTerritory('huainan', 'jin', null, stitchSvg(
      R_HUAI,
      [[960, YZ_EAST[YZ_EAST.length - 1][1]]],
      rev(YZ_EAST),
      rev(YZ_MID),
      rev(DIV_DABIE),
    ), [115.6, 31.6], loc('淮河流域的壽陽是南北爭奪的重鎮。383 年前秦大軍南下至此。', '淮河流域的寿阳是南北争夺的重镇。383 年前秦大军南下至此。', 'Shouyang on the Huai was a contested stronghold. Former Qin’s army reached it in 383.'), {
      name: loc('江淮・淮南（壽陽—大別山）', '江淮・淮南（寿阳—大别山）', 'Huainan (Shouyang–Dabie)'),
      capitalId: 'shouyang',
    }),
  ],
  capitals: [
    capital(YANGTZE, 'jiangling', 'cao', loc('江陵', '江陵', 'Jiangling'), 112.19, 30.35, { dx: -14, dy: -12 }, { dx: -16, dy: -14 }, loc('荊州治所一帶。曹操南下先取江陵。', '荆州治所一带。曹操南下先取江陵。', 'Jingzhou’s seat. Cao Cao took Jiangling as he moved south.'), { territoryId: 'jingzhou', phases: [0, 1, 4] }),
    capital(YANGTZE, 'wulin', 'cao', loc('烏林', '乌林', 'Wulin'), 113.57, 29.88, { dx: -14, dy: 16 }, { dx: -16, dy: 16 }, loc('長江南岸相對的北岸營地。曹軍屯兵烏林，與南岸赤壁隔江相對。', '长江南岸相对的北岸营地。曹军屯兵乌林，与南岸赤壁隔江相对。', 'A north-bank camp opposite the southern shore. Cao Cao’s army lay at Wulin, facing Red Cliffs across the river.'), { territoryId: 'jingzhou', phases: [0, 1, 4] }),
    capital(YANGTZE, 'chibi', 'sun-liu', loc('赤壁', '赤壁', 'Red Cliffs'), 113.62, 29.87, { dx: 14, dy: 16 }, { dx: 16, dy: 16 }, loc('208 年孫劉聯軍在長江中游以火攻破曹。確切戰場仍有不同說法。', '208 年孙刘联军在长江中游以火攻破曹。确切战场仍有不同说法。', 'In 208 the Sun–Liu allies used fire against Cao Cao on the middle Yangtze. The exact battlefield is still debated.'), { territoryId: 'south-bank', phases: [0, 1, 4] }),
    capital(YANGTZE, 'xiakou', 'sun-liu', loc('夏口', '夏口', 'Xiakou'), 114.30, 30.59, { dx: 14, dy: -12 }, { dx: 16, dy: -12 }, loc('漢水入江處，即今武漢一帶，是中游水陸交通樞紐。', '汉水入江处，即今武汉一带，是中游水陆交通枢纽。', 'Where the Han enters the Yangtze, today’s Wuhan area, a middle-river hub.'), { territoryId: 'south-bank', phases: [0, 1, 4] }),
    capital(YANGTZE, 'jianye', 'sun-liu', loc('建業／建康', '建业／建康', 'Jianye / Jiankang'), 118.79, 32.06, { dx: -12, dy: -14 }, { dx: -14, dy: -14 }, loc('孫吳都城；東晉仍都建康。淝水戰前，建康依靠淮西前線。', '孙吴都城；东晋仍都建康。淝水战前，建康依靠淮西前线。', 'Wu’s capital, later Eastern Jin’s Jiankang. Before Feishui, Jiankang depended on the Huai frontier.'), { territoryId: 'jiangdong', phases: [0, 1, 2, 3, 4] }),
    capital(YANGTZE, 'shouyang', 'qin', loc('壽陽', '寿阳', 'Shouyang'), 116.79, 32.57, { dx: -16, dy: -10 }, { dx: -18, dy: -10 }, loc('即壽春／壽縣一帶。383 年前秦軍抵壽陽。', '即寿春／寿县一带。383 年前秦军抵寿阳。', 'The Shouchun / Shou County area. Former Qin’s army reached Shouyang in 383.'), { territoryId: 'huainan', phases: [2, 3, 4] }),
    capital(YANGTZE, 'luojian', 'jin', loc('洛澗', '洛涧', 'Luojian'), 117.13, 32.65, { dx: 14, dy: -12 }, { dx: 16, dy: -12 }, loc('淝水前哨。晉將劉牢之在此擊敗前秦前鋒。', '淝水前哨。晋将刘牢之在此击败前秦前锋。', 'A Feishui outpost. Jin general Liu Laozhi defeated the Former Qin vanguard here.'), { territoryId: 'huainan', phases: [2, 3, 4] }),
    capital(YANGTZE, 'bagong', 'jin', loc('八公山', '八公山', 'Bagong Hills'), 116.99, 32.63, { dx: 14, dy: 16 }, { dx: 16, dy: 16 }, loc('壽陽附近山地。淝水敗後，苻堅北逃，望見八公山草木，以為皆是晉兵。', '寿阳附近山地。淝水败后，苻坚北逃，望见八公山草木，以为皆是晋兵。', 'Hills near Shouyang. After the Feishui collapse, Fu Jian fled north and took the grass and trees on Bagong Hills for Jin troops.'), { territoryId: 'huainan', phases: [2, 3, 4] }),
  ],
  overlays: [
    {
      id: 'chibi-zoom',
      type: 'inset',
      title: loc('赤壁放大：隔江火攻', '赤壁放大：隔江火攻', 'Red Cliffs zoom: fire ships'),
      box: { x: 696, y: 428, w: 238, h: 184 },
      viewBox: '330 462 42 32',
      anchor: [battlePlaces.chibi.x, battlePlaces.chibi.y],
      phases: [0, 1, 4],
      items: [
        {
          kind: 'arrow',
          from: [battlePlaces.chibi.x, battlePlaces.chibi.y],
          to: [battlePlaces.wulin.x, battlePlaces.wulin.y],
          controlPoint: [349.6, 483.8],
          arrowKind: 'campaign',
        },
        { kind: 'dot', x: battlePlaces.wulin.x, y: battlePlaces.wulin.y, text: loc('烏林（曹）', '乌林（曹）', 'Wulin (Cao)'), dx: -1.5, dy: -2.8, anchor: 'end', hot: true, fontSize: 2.3 },
        { kind: 'dot', x: battlePlaces.chibi.x, y: battlePlaces.chibi.y, text: loc('赤壁（孫劉）', '赤壁（孙刘）', 'Red Cliffs'), dx: 1.5, dy: 3.4, anchor: 'start', hot: true, fontSize: 2.3 },
        { kind: 'label', x: 351.0, y: 472.2, text: loc('順風火攻', '顺风火攻', 'Fire ships'), anchor: 'middle', fontSize: 2.1 },
      ],
    },
    {
      id: 'feishui-zoom',
      type: 'inset',
      title: loc('淝水放大：壽陽—八公山', '淝水放大：寿阳—八公山', 'Feishui zoom: Shouyang–Bagong'),
      box: { x: 24, y: 62, w: 242, h: 184 },
      viewBox: '626 164 58 44',
      anchor: [battlePlaces.shouyang.x, battlePlaces.shouyang.y],
      phases: [2, 3, 4],
      items: [
        {
          kind: 'arrow',
          from: [battlePlaces.luojian.x, battlePlaces.luojian.y],
          to: [battlePlaces.shouyang.x + 4, battlePlaces.shouyang.y - 2],
          controlPoint: [656.0, 174.0],
          arrowKind: 'campaign',
        },
        { kind: 'dot', x: battlePlaces.shouyang.x, y: battlePlaces.shouyang.y, text: loc('壽陽', '寿阳', 'Shouyang'), dx: -1.5, dy: 4.5, anchor: 'middle', hot: true, fontSize: 3.1 },
        { kind: 'dot', x: battlePlaces.bagong.x, y: battlePlaces.bagong.y, text: loc('八公山', '八公山', 'Bagong'), dx: 0, dy: 5.5, anchor: 'middle', fontSize: 2.9 },
        { kind: 'dot', x: battlePlaces.luojian.x, y: battlePlaces.luojian.y, text: loc('洛澗', '洛涧', 'Luojian'), dx: 2.2, dy: -2.2, anchor: 'start', hot: true, fontSize: 3.0 },
        { kind: 'label', x: 655.5, y: 170.8, text: loc('晉軍渡河反擊', '晋军渡河反击', 'Jin counter'), anchor: 'middle', fontSize: 2.7 },
      ],
    },
  ],
  phases: [
    {
      id: 'chibi-standoff',
      year: 208,
      yearLabel: loc('208 年冬', '208 年冬', 'Winter 208'),
      stepLabel: loc('赤壁對峙', '赤壁对峙', 'Standoff'),
      balanceNote: loc('208 年冬：曹軍據長江北岸，與孫劉隔江對峙。', '208 年冬：曹军据长江北岸，与孙刘隔江对峙。', 'Winter 208: Cao Cao holds the north bank facing Sun–Liu across the Yangtze.'),
      fallen: null,
      label: loc('赤壁對峙', '赤壁对峙', 'Standoff at Red Cliffs'),
      summary: loc('208 年曹操南下，先取江陵，屯兵長江北岸烏林。北兵不習水戰，船艦以鐵索相連。孫權和劉備若各自迎戰，便可能被逐一擊破，於是聯手隔江駐守。', '208 年曹操南下，先取江陵，屯兵长江北岸乌林。北兵不习水战，船舰以铁索相连。孙权和刘备若各自迎战，便可能被逐一击破，于是联手隔江驻守。', 'In 208 Cao Cao moved south, took Jiangling and camped at Wulin on the north bank. Northern troops were unused to river fighting and chained their ships. Sun Quan and Liu Bei might have been defeated one by one, so they joined forces across the river.'),
      keyTakeaway: loc('曹操已控制北方，仍要爭荊州，因為從荊州可沿江東下。', '曹操已控制北方，仍要争荆州，因为从荆州可沿江东下。', 'Cao Cao already held the north, yet still needed Jingzhou, from which fleets could move downriver.'),
      ownership: { jingzhou: 'cao', 'han-valley': 'cao', huaibei: 'cao', huainan: 'cao', 'south-bank': 'sun-liu', jiangdong: 'sun-liu' },
      arrows: [makeArrow('cao-jiangling', battlePlaces.jiangling, battlePlaces.wulin, loc('曹軍沿江東下', '曹军沿江东下', 'Cao downriver'), -24, { x: 20, y: -22 }, { x: 22, y: -24 }, 'campaign')],
      highlightCapitals: ['jiangling', 'wulin', 'chibi'],
      relatedFigures: ['cao-cao', 'liu-bei', 'zhou-yu'],
      relatedComics: ['chibi-red-cliffs'],
    },
    {
      id: 'chibi-fire',
      year: 208,
      yearLabel: loc('208 年冬', '208 年冬', 'Winter 208'),
      stepLabel: loc('赤壁火攻', '赤壁火攻', 'Fire attack'),
      balanceNote: loc('孫劉火攻破曹（局部交戰見右下放大框）。', '孙刘火攻破曹（局部交战见右下放大框）。', 'Fire attack checks Cao Cao (see Red Cliffs zoom inset).'),
      fallen: null,
      label: loc('赤壁火攻', '赤壁火攻', 'Fire attack at Red Cliffs'),
      summary: loc('黃蓋詐降，率蒙衝鬥艦順風衝入曹軍船陣縱火。曹軍大亂北退。赤壁一戰讓南方勢力有時間壯大，其後才形成魏、蜀、吳三國鼎立。', '黄盖诈降，率蒙冲斗舰顺风冲入曹军船阵纵火。曹军大乱北退。赤壁一战让南方势力有时间壮大，其后才形成魏、蜀、吴三国鼎立。', 'Huang Gai feigned surrender and drove fire ships into Cao Cao’s chained fleet. Cao Cao’s army broke and withdrew north. Defeat at Red Cliffs gave the southern powers time to grow, before Wei, Shu and Wu emerged.'),
      keyTakeaway: loc('長江天險加上風向與火攻，使不習水戰的北方大軍難以發揮人數優勢。', '长江天险加上风向与火攻，使不习水战的北方大军难以发挥人数优势。', 'The Yangtze barrier, wind and fire kept a larger northern army from using its numbers on the water.'),
      ownership: { jingzhou: 'cao', 'han-valley': 'cao', huaibei: 'cao', huainan: 'cao', 'south-bank': 'sun-liu', jiangdong: 'sun-liu' },
      arrows: [makeWaypointArrow(YANGTZE, 'sun-liu-advance', [[118.79, 32.06], [117.7, 30.9], [116.5, 29.95], [115.4, 29.85], [114.30, 30.59]], loc('孫劉水軍合勢', '孙刘水军合势', 'Allied fleet'), 'sea', {
        labelOffset: { x: -16, y: -22 },
        labelOffsetEn: { x: -18, y: -24 },
      })],
      highlightCapitals: ['chibi', 'wulin', 'xiakou'],
      relatedFigures: ['huang-gai', 'zhou-yu', 'cao-cao', 'zhuge-liang'],
      relatedComics: ['chibi-red-cliffs'],
    },
    {
      id: 'feishui-prelude',
      year: 383,
      yearLabel: loc('383 年秋', '383 年秋', 'Autumn 383'),
      stepLabel: loc('洛澗首捷', '洛涧首捷', 'Luojian'),
      balanceNote: loc('383 年秋：前秦據漢水與淮北，南侵淮南至壽陽（見左上放大框）。', '383 年秋：前秦据汉水与淮北，南侵淮南至寿阳（见左上放大框）。', 'Autumn 383: Former Qin holds the Han valley and Huaibei, advancing to Shouyang.'),
      fallen: null,
      label: loc('淝水前哨與洛澗首捷', '淝水前哨与洛涧首捷', 'Feishui outposts and Luojian'),
      summary: loc('383 年前秦苻堅率軍南下，前鋒抵壽陽。東晉謝安主持朝政，謝玄遣劉牢之奇襲洛澗，擊敗前秦前鋒，穩住建康方面的信心。', '383 年前秦苻坚率军南下，前锋抵寿阳。东晋谢安主持朝政，谢玄遣刘牢之奇袭洛涧，击败前秦前锋，稳住建康方面的信心。', 'In 383 Fu Jian of Former Qin marched south and the vanguard reached Shouyang. Xie An directed the Eastern Jin court. Xie Xuan sent Liu Laozhi to raid Luojian and beat the Qin vanguard, steadying Jiankang.'),
      keyTakeaway: loc('淝水決戰前，晉軍先在洛澗挫敗前秦前鋒。', '淝水决战前，晋军先在洛涧挫败前秦前锋。', 'Before the main Feishui clash, Jin first checked the Qin vanguard at Luojian.'),
      ownership: { 'han-valley': 'qin', huaibei: 'qin', huainan: 'qin', jingzhou: 'jin', 'south-bank': 'jin', jiangdong: 'jin' },
      arrows: [makeArrow('qin-shouyang', xy(YANGTZE, 115.0, 33.8), battlePlaces.shouyang, loc('前秦南下', '前秦南下', 'Former Qin south'), -22, { x: -16, y: -22 }, { x: -20, y: -24 }, 'campaign')],
      highlightCapitals: ['shouyang', 'luojian', 'jianye'],
      relatedFigures: ['fu-jian', 'xie-an'],
      relatedComics: [],
    },
    {
      id: 'feishui-battle',
      year: 383,
      yearLabel: loc('383 年冬', '383 年冬', 'Winter 383'),
      stepLabel: loc('淝水決戰', '淝水决战', 'Feishui'),
      balanceNote: loc('東晉於淝水取勝，守住淮河防線並阻止前秦統一南北。', '东晋于淝水取胜，守住淮河防线并阻止前秦统一南北。', 'Eastern Jin breaks Former Qin at Feishui, holding the Huai River line.'),
      fallen: 'qin',
      label: loc('淝水決戰', '淝水决战', 'Battle of the Fei River'),
      summary: loc('晉軍請秦軍稍退，讓晉兵渡淝水決戰。秦軍一退即亂。降晉的朱序在陣後呼喊秦軍已敗。苻堅北逃時，望見八公山草木，以為都是晉兵。東晉在淝水取勝，阻止前秦統一南北。', '晋军请秦军稍退，让晋兵渡淝水决战。秦军一退即乱。降晋的朱序在阵后呼喊秦军已败。苻坚北逃时，望见八公山草木，以为都是晋兵。东晋在淝水取胜，阻止前秦统一南北。', 'Jin asked Qin to draw back so Jin troops could cross the Fei River. Once Qin began to withdraw, the army broke. Zhu Xu, who had gone over to Jin, shouted from the rear that Qin had lost. As Fu Jian fled north he took the grass and trees on Bagong Hills for Jin soldiers. Eastern Jin stopped Former Qin from uniting north and south.'),
      keyTakeaway: loc('秦軍人數雖多，內部並不穩固；半渡而擊與陣後驚呼，使撤退變成潰敗。', '秦军人数虽多，内部并不稳固；半渡而击与阵后惊呼，使撤退变成溃败。', 'Qin’s army was large but not cohesive. A requested withdrawal and panic in the rear turned retreat into collapse.'),
      ownership: { 'han-valley': 'qin', huaibei: 'qin', huainan: 'jin', jingzhou: 'jin', 'south-bank': 'jin', jiangdong: 'jin' },
      arrows: [makeArrow('jin-feishui', battlePlaces.jianye, battlePlaces.shouyang, loc('晉軍北進迎戰', '晋军北进迎战', 'Jin advance'), -26, { x: -24, y: 24 }, { x: -28, y: 26 }, 'campaign')],
      highlightCapitals: ['shouyang', 'bagong', 'luojian'],
      relatedFigures: ['fu-jian', 'xie-an'],
      relatedComics: [],
    },
    {
      id: 'two-battles',
      year: 383,
      yearLabel: loc('戰術對照', '战术对照', 'Comparison'),
      stepLabel: loc('戰術對照', '战术对照', 'Compare'),
      balanceNote: loc('西側對照 208 年赤壁（長江防線），東側對照 383 年淝水（淮河防線）。', '西侧对照 208 年赤壁（长江防线），东侧对照 383 年淝水（淮河防线）。', 'West: 208 Red Cliffs (Yangtze line). East: 383 Feishui (Huai River line).'),
      fallen: null,
      label: loc('地理、天時與軍心', '地理、天时与军心', 'Rivers, timing and morale'),
      summary: loc('赤壁依長江天險與風向火攻；淝水借淮河支流的水線與前秦內部不穩。兩戰相隔一百七十多年，戰場都在長江—淮河水網。北方大軍南下，若不習水戰或軍心不齊，人數優勢便難以在水網地帶發揮。', '赤壁依长江天险与风向火攻；淝水借淮河支流的水线与前秦内部不稳。两战相隔一百七十多年，战场都在长江—淮河水网。北方大军南下，若不习水战或军心不齐，人数优势便难以在水网地带发挥。', 'Red Cliffs used the Yangtze barrier, wind and fire. Feishui used a Huai tributary and Former Qin’s unstable ranks. More than 170 years apart, both battles were fought in the Yangtze–Huai river country. A northern army that could not fight on water, or whose troops were not united, struggled to use superior numbers there.'),
      keyTakeaway: loc('讀這兩戰，要同時看河流、季節風向和軍隊是否齊心，不能只比較兵力多少。', '读这两战，要同时看河流、季节風向和军队是否齐心，不能只比较兵力多少。', 'To read both battles, look at rivers, seasonal winds and whether an army held together, not only at troop numbers.'),
      ownership: { jingzhou: 'cao', 'han-valley': 'cao', 'south-bank': 'sun-liu', huaibei: 'qin', huainan: 'jin', jiangdong: 'jin' },
      arrows: [
        makeArrow('compare-north-chibi', battlePlaces.jiangling, battlePlaces.wulin, loc('208 南下', '208 南下', '208 advance'), -22, { x: 18, y: -22 }, { x: 20, y: -24 }, 'campaign'),
        makeArrow('compare-north-feishui', xy(YANGTZE, 115.0, 33.8), battlePlaces.shouyang, loc('383 南下', '383 南下', '383 advance'), -22, { x: -16, y: -22 }, { x: -20, y: -24 }, 'campaign'),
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

assertPlaces(hanXiongnu, SILK);
assertPlaces(tangMaritime, EURASIA);
assertPlaces(chibiFeishui, YANGTZE);

assertSimTopology(hanXiongnu, { skipCapitalIds: ['parthia'] });
assertSimTopology(tangMaritime, { skipCapitalIds: ['kedah'] });
assertSimTopology(chibiFeishui, { skipCapitalIds: ['xiakou'] });

writeFileSync(join(OUT_DIR, 'han-xiongnu-silk-road.json'), `${JSON.stringify(hanXiongnu, null, 2)}\n`);
writeFileSync(join(OUT_DIR, 'tang-empire-maritime-routes.json'), `${JSON.stringify(tangMaritime, null, 2)}\n`);
writeFileSync(join(OUT_DIR, 'chibi-feishui-tactical.json'), `${JSON.stringify(chibiFeishui, null, 2)}\n`);
console.log('Wrote Batch 3 simulations');
for (const sim of [hanXiongnu, tangMaritime, chibiFeishui]) {
  console.log(sim.id, sim.capitals.map((c) => `${c.id}:${c.x},${c.y}`).join(' | '));
}
