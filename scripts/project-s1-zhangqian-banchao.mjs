#!/usr/bin/env node
/**
 * Project the S1 Zhang Qian and Ban Chao Western Regions mission atlas.
 * Reuses the Natural Earth Albers silk-road-overland base map and verified lon/lat.
 *
 * Usage: node scripts/project-s1-zhangqian-banchao.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  assertSimTopology,
  capital,
  loc,
  makeWaypointArrow,
  projectOn,
  projectPts,
  rev,
  stitchSvg,
  svgTerritory,
} from './lib/projection.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/data/s1/simulations/zhangqian-banchao-missions.json');
const SILK = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/silk-road-overland-base-map.json'), 'utf8'));

const DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，分區邊界貼合地形、高原與水系，只顯示相對範圍與進軍方向，並非精確古界。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，分区边界贴合地形、高原与水系，只显示相对范围与进军方向，并非精确古界。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Zones snap to terrain basins, plateaus and rivers to show approximate extent and directions, not precise ancient borders.',
);

const SR_P_GZ_HX_S = projectOn(SILK, 102.6, 36.2);
const SR_P_GZ_HX_N = projectOn(SILK, 103.6, 40.9);
const SR_P_HX_TR_N = projectOn(SILK, 93.4, 41.9);
const SR_P_HX_TR_S = projectOn(SILK, 92.6, 37.0);
const SR_P_TR_CA_N = projectOn(SILK, 75.0, 42.1);
const SR_P_TR_CA_S = projectOn(SILK, 74.8, 36.6);
const SR_P_GZ_ST_E = projectOn(SILK, 117.2, 41.2);
const SR_P_CA_WA_N = projectOn(SILK, 61.2, 37.8);
const SR_P_CA_WA_S = projectOn(SILK, 62.2, 35.2);

const SR_GZ_HX = stitchSvg([SR_P_GZ_HX_S], projectPts(SILK, [[103.2, 38.8]]), [SR_P_GZ_HX_N]);
const SR_GZ_ST = stitchSvg([SR_P_GZ_HX_N], projectPts(SILK, [[107.2, 41.4], [111.5, 41.3], [114.8, 41.5]]), [SR_P_GZ_ST_E]);
const SR_HX_ST = stitchSvg([SR_P_HX_TR_N], projectPts(SILK, [[96.8, 42.3], [100.4, 42.0]]), [SR_P_GZ_HX_N]);
const SR_HX_TR = stitchSvg([SR_P_HX_TR_N], projectPts(SILK, [[92.8, 39.6]]), [SR_P_HX_TR_S]);
const SR_TR_CA = stitchSvg([SR_P_TR_CA_N], projectPts(SILK, [[74.2, 40.2], [74.4, 38.2]]), [SR_P_TR_CA_S]);
const SR_CA_WA = stitchSvg([SR_P_CA_WA_N], projectPts(SILK, [[61.6, 36.4]]), [SR_P_CA_WA_S]);

const pt = (lon, lat) => {
  const [x, y] = projectOn(SILK, lon, lat);
  return { x, y };
};

const sim = {
  id: 'zhangqian-banchao-missions',
  grade: 's1',
  topicId: 'han-politics-exchange',
  periodId: 'qin-han',
  baseMapId: 'silk-road-overland',
  showPasses: false,
  terrainLabelOffsets: {
    'tian-shan': { dx: 8, dy: -18 },
    pamirs: { dx: -4, dy: -42 },
    kunlun: { dx: 0, dy: 18 },
    qilian: { dx: -8, dy: 16 },
  },
  riverLabelOffsets: {
    'tarim-river': { dx: -28, dy: 0 },
    'amu-darja': { dx: -18, dy: -8 },
  },
  homeFactionId: 'han',
  balanceMode: 'network',
  balanceTitle: loc('西域經營範圍', '西域经营范围', 'Western Regions reach'),
  title: loc('張騫與班超經營西域', '张骞与班超经营西域', 'Zhang Qian and Ban Chao in the Western Regions'),
  subtitle: loc('前 138–公元 97 年｜由張騫兩使到甘英西行', '前 138–公元 97 年｜由张骞两使到甘英西行', '138 BCE–97 CE · From Zhang Qian’s two missions to Gan Ying'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('漢與西域', '汉与西域', 'Han and the west'),
  unifiedNote: loc('張騫開路、都護護路、班超再通，漢使最遠到達安息與波斯灣一帶。', '张骞开路、都护护路、班超再通，汉使最远到达安息与波斯湾一带。', 'Zhang Qian opened the routes, the Protectorate guarded them, and Ban Chao restored contact. Han envoys reached Parthia and the Persian Gulf area.'),
  factions: [
    { id: 'han', name: loc('漢', '汉', 'Han'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'xiongnu', name: loc('匈奴', '匈奴', 'Xiongnu'), color: '#3d5a4c', ink: '#fff8ee' },
    { id: 'western', name: loc('西域', '西域', 'Western Regions'), color: '#3d6f78', ink: '#fff8ee' },
    { id: 'central-asia', name: loc('中亞', '中亚', 'Central Asia'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'west-asia', name: loc('西亞', '西亚', 'West Asia'), color: '#8a5a2b', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(SILK, 'guanzhong', 'han', null, stitchSvg(
      SR_GZ_HX,
      SR_GZ_ST,
      projectPts(SILK, [[120.5, 40.6], [122.4, 38.0], [122.8, 34.0], [121.8, 29.8], [116.5, 29.2], [110.2, 29.6], [104.0, 30.8], [102.2, 33.4]]),
    ), [110.2, 36.8], loc('關中與中原。西漢以長安為都，東漢以洛陽為都，遣使西域都由此出發。', '关中与中原。西汉以长安为都，东汉以洛阳为都，遣使西域都由此出发。', 'Guanzhong and the Central Plains. Western Han missions left Chang’an; Eastern Han missions left Luoyang.'), {
      name: loc('漢朝本部', '汉朝本部', 'Han heartland'),
      capitalId: 'changan',
    }),
    svgTerritory(SILK, 'steppe', 'xiongnu', null, stitchSvg(
      [SR_P_HX_TR_N],
      projectPts(SILK, [[91.2, 44.2], [93.4, 46.8], [97.8, 48.2], [103.5, 48.8], [110.0, 48.2], [114.6, 46.4], [117.4, 43.8]]),
      rev(SR_GZ_ST),
      rev(SR_HX_ST),
    ), [104.2, 45.2], loc('匈奴控制漠南漠北。張騫首次西使時，河西一帶仍受匈奴控制。', '匈奴控制漠南漠北。张骞首次西使时，河西一带仍受匈奴控制。', 'The Xiongnu held the steppe. When Zhang Qian first went west, Hexi was still under Xiongnu control.'), {
      name: loc('匈奴草原', '匈奴草原', 'Xiongnu steppe'),
      capitalId: null,
    }),
    svgTerritory(SILK, 'hexi', 'xiongnu', -121, stitchSvg(
      SR_GZ_HX,
      rev(SR_HX_ST),
      SR_HX_TR,
      projectPts(SILK, [[95.2, 38.4], [98.0, 37.6], [100.6, 36.8]]),
    ), [98.2, 39.2], loc('河西走廊介於祁連山與北面沙漠之間，是中原通往西域的門戶。', '河西走廊介于祁连山与北面沙漠之间，是中原通往西域的门户。', 'The Hexi Corridor, between the Qilian mountains and the northern desert, was the gateway from the Central Plains to the Western Regions.'), {
      name: loc('河西走廊', '河西走廊', 'Hexi Corridor'),
      capitalId: 'dunhuang',
    }),
    svgTerritory(SILK, 'tarim', 'western', -60, stitchSvg(
      [SR_P_HX_TR_N],
      projectPts(SILK, [[90.4, 44.8], [86.0, 45.1], [81.3, 45.0], [77.8, 44.2]]),
      SR_TR_CA,
      projectPts(SILK, [[78.6, 35.9], [83.4, 35.7], [88.2, 36.0]]),
      rev(SR_HX_TR),
    ), [83.6, 36.5], loc('塔里木盆地南北緣有綠洲城邦。西域都護駐烏壘，監察南北道。', '塔里木盆地南北缘有绿洲城邦。西域都护驻乌垒，监察南北道。', 'Oasis states lined the Tarim Basin. The Protector-General based at Wulei oversaw the northern and southern routes.'), {
      labelEnLonLat: [84.2, 36.6],
      name: loc('西域（塔里木）', '西域（塔里木）', 'Tarim oases'),
      capitalId: 'wulei',
    }),
    svgTerritory(SILK, 'central-asia', 'central-asia', null, stitchSvg(
      rev(SR_TR_CA),
      projectPts(SILK, [[71.8, 42.9], [67.8, 42.2], [63.8, 40.4]]),
      SR_CA_WA,
      projectPts(SILK, [[66.2, 34.8], [70.6, 35.6]]),
    ), [65.2, 38.6], loc('大宛、康居、大月氏、大夏在蔥嶺以西。張騫西使原為聯絡大月氏。', '大宛、康居、大月氏、大夏在葱岭以西。张骞西使原为联络大月氏。', 'Dayuan, Kangju, the Yuezhi and Bactria lay west of the Pamirs. Zhang Qian’s first mission sought the Yuezhi.'), {
      name: loc('中亞（蔥嶺以西）', '中亚（葱岭以西）', 'Central Asia'),
      capitalId: 'dayuan',
    }),
    svgTerritory(SILK, 'west-asia', 'west-asia', null, stitchSvg(
      rev(SR_CA_WA),
      projectPts(SILK, [[56.4, 38.6], [51.2, 37.6], [47.2, 34.8], [46.4, 31.2], [48.2, 28.6], [53.6, 29.4], [58.4, 32.2]]),
    ), [52.4, 33.4], loc('安息與條支在中亞以西。甘英經安息到達波斯灣一帶，未再渡海前往大秦。', '安息与条支在中亚以西。甘英经安息到达波斯湾一带，未再渡海前往大秦。', 'Parthia and Tiaozhi lay west of Central Asia. Gan Ying passed through Parthia to the Persian Gulf area and did not sail on to Daqin.'), {
      name: loc('西亞（安息、條支）', '西亚（安息、条支）', 'West Asia'),
      capitalId: 'parthia',
    }),
  ],
  capitals: [
    capital(SILK, 'changan', 'han', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: 14, dy: -10 }, { dx: 14, dy: -10 }, loc('西漢都城。張騫兩次西使由此出發。', '西汉都城。张骞两次西使由此出发。', 'Western Han capital. Zhang Qian set out from here on both missions.'), { territoryId: 'guanzhong', phases: [0, 1] }),
    capital(SILK, 'luoyang', 'han', loc('洛陽', '洛阳', 'Luoyang'), 112.45, 34.62, { dx: 12, dy: -12 }, { dx: 14, dy: -12 }, loc('東漢都城。班超由此西行，後來也回到洛陽。', '东汉都城。班超由此西行，后来也回到洛阳。', 'Eastern Han capital. Ban Chao went west from here and later returned.'), { territoryId: 'guanzhong', phases: [3] }),
    capital(SILK, 'dunhuang', 'han', loc('敦煌', '敦煌', 'Dunhuang'), 94.66, 40.14, { dx: 12, dy: -14 }, { dx: 14, dy: -14 }, loc('河西西端。出敦煌後，路線沿塔里木綠洲分道。', '河西西端。出敦煌后，路线沿塔里木绿洲分道。', 'Western end of Hexi. Beyond Dunhuang the routes followed Tarim oases.'), { territoryId: 'hexi', phases: [0, 1, 3] }),
    capital(SILK, 'wusun', 'western', loc('烏孫', '乌孙', 'Wusun'), 81.33, 43.92, { dx: 0, dy: -16 }, { dx: 0, dy: -16 }, loc('張騫第二次出使的主要對象。烏孫在天山北麓一帶。', '张骞第二次出使的主要对象。乌孙在天山北麓一带。', 'Chief destination of Zhang Qian’s second mission, north of the Tian Shan.'), { territoryId: 'tarim', phases: [1] }),
    capital(SILK, 'shanshan', 'western', loc('鄯善', '鄯善', 'Shanshan'), 88.17, 39.03, { dx: 14, dy: -14 }, { dx: 16, dy: -14 }, loc('塔里木東南綠洲。班超在此夜襲匈奴使者，鄯善轉而親漢。', '塔里木东南绿洲。班超在此夜袭匈奴使者，鄯善转而亲汉。', 'A south-eastern Tarim oasis. Ban Chao attacked the Xiongnu envoys here, and Shanshan turned towards Han.'), { territoryId: 'tarim', phases: [3] }),
    capital(SILK, 'yutian', 'western', loc('于闐', '于阗', 'Yutian'), 79.93, 37.11, { dx: 16, dy: 14 }, { dx: 18, dy: 14 }, loc('塔里木南道綠洲。班超其後聯絡于闐。', '塔里木南道绿洲。班超其后联络于阗。', 'A southern Tarim oasis. Ban Chao later secured ties at Yutian.'), { territoryId: 'tarim', phases: [3] }),
    capital(SILK, 'wulei', 'han', loc('烏壘', '乌垒', 'Wulei'), 84.25, 41.76, { dx: 0, dy: -16 }, { dx: 0, dy: -16 }, loc('西漢西域都護駐地。都護由此協調綠洲各國和南北道交通。', '西汉西域都护驻地。都护由此协调绿洲各国和南北道交通。', 'Seat of the Western Han Protector-General, who coordinated oasis states and the two Tarim routes.'), { territoryId: 'tarim', phases: [2] }),
    capital(SILK, 'qiuci', 'western', loc('龜茲', '龟兹', 'Qiuci'), 82.96, 41.72, { dx: -14, dy: 16 }, { dx: -16, dy: 16 }, loc('天山南麓綠洲，位於塔里木北道。班超後來移駐龜茲。', '天山南麓绿洲，位于塔里木北道。班超后来移驻龟兹。', 'An oasis south of the Tian Shan on the northern Tarim route. Ban Chao later moved his seat to Qiuci.'), { territoryId: 'tarim', phases: [3] }),
    capital(SILK, 'shule', 'western', loc('疏勒', '疏勒', 'Shule'), 75.99, 39.47, { dx: 12, dy: 16 }, { dx: 14, dy: 16 }, loc('塔里木西緣綠洲。班超在疏勒立足，經營西域。', '塔里木西缘绿洲。班超在疏勒立足，经营西域。', 'A western Tarim oasis. Ban Chao used Shule as a base for work in the Western Regions.'), { territoryId: 'tarim', phases: [3, 4] }),
    capital(SILK, 'dayuan', 'central-asia', loc('大宛', '大宛', 'Dayuan'), 71.78, 40.38, { dx: -12, dy: -14 }, { dx: -14, dy: -14 }, loc('費爾干納一帶。張騫首次西使經大宛，第二次又派副使到大宛。', '费尔干纳一带。张骞首次西使经大宛，第二次又派副使到大宛。', 'The Fergana region. Zhang Qian passed Dayuan on the first mission and sent deputies there on the second.'), { territoryId: 'central-asia', phases: [0, 1] }),
    capital(SILK, 'kangju', 'central-asia', loc('康居', '康居', 'Kangju'), 69.59, 42.32, { dx: 12, dy: -14 }, { dx: 14, dy: -14 }, loc('張騫首次西使經康居前往大月氏。第二次出使又派副使到康居。', '张骞首次西使经康居前往大月氏。第二次出使又派副使到康居。', 'Zhang Qian passed Kangju on the way to the Yuezhi, and later sent deputies there.'), { territoryId: 'central-asia', phases: [0] }),
    capital(SILK, 'daxia', 'central-asia', loc('大夏', '大夏', 'Bactria'), 66.90, 36.76, { dx: 0, dy: 20 }, { dx: 0, dy: 22 }, loc('張騫在大夏見到蜀布和邛竹杖。當時大月氏已遷到這一帶。', '张骞在大夏见到蜀布和邛竹杖。当时大月氏已迁到这一带。', 'In Bactria Zhang Qian saw Shu cloth and Qiong bamboo staffs. The Yuezhi had settled in this region.'), { territoryId: 'central-asia', phases: [0] }),
    capital(SILK, 'shendu', 'central-asia', loc('身毒', '身毒', 'Shendu'), 72.83, 33.75, { dx: 14, dy: 18 }, { dx: 16, dy: 18 }, loc('古印度。張騫聽說蜀布由商人從身毒買來。第二次出使又派副使前往。', '古印度。张骞听说蜀布由商人从身毒买来。第二次出使又派副使前往。', 'Ancient India. Zhang Qian heard that merchants bought Shu cloth in Shendu. Deputies were later sent there.'), { phases: [1] }),
    capital(SILK, 'parthia', 'west-asia', loc('安息', '安息', 'Parthia'), 51.39, 35.69, { dx: 12, dy: -14 }, { dx: 14, dy: -14 }, loc('張騫副使曾到安息。公元 97 年甘英西行也經安息。', '张骞副使曾到安息。公元 97 年甘英西行也经安息。', 'Zhang Qian’s deputies reached Parthia. Gan Ying also passed through Parthia in 97 CE.'), { territoryId: 'west-asia', phases: [1, 4] }),
    capital(SILK, 'tiaozhi', 'west-asia', loc('條支', '条支', 'Tiaozhi'), 47.80, 30.50, { dx: 12, dy: 16 }, { dx: 14, dy: 16 }, loc('波斯灣一帶。甘英到此聽說航程漫長，未再前往大秦。', '波斯湾一带。甘英到此听说航程漫长，未再前往大秦。', 'The Persian Gulf area. Gan Ying heard how long the voyage could be and did not continue to Daqin.'), { territoryId: 'west-asia', phases: [4] }),
  ],
  phases: [
    {
      id: 'zhang-qian-first',
      year: -138,
      yearLabel: loc('前 138–126 年', '前 138–126 年', '138–126 BCE'),
      stepLabel: loc('首次西使', '首次西使', 'First mission'),
      balanceNote: loc('張騫穿過匈奴控制的河西，經大宛、康居到達大夏。', '张骞穿过匈奴控制的河西，经大宛、康居到达大夏。', 'Zhang Qian crosses Xiongnu-held Hexi and reaches Bactria by way of Dayuan and Kangju.'),
      fallen: null,
      label: loc('張騫首次出使西域', '张骞首次出使西域', 'Zhang Qian’s first western mission'),
      summary: loc('漢武帝派張騫聯絡大月氏夾擊匈奴。張騫被匈奴扣留十多年，仍持漢節，後來經大宛、康居到達大月氏和大夏。大月氏無意東返作戰。張騫在大夏見到蜀布和邛竹杖，公元前 126 年帶回西域地理與交通消息。', '汉武帝派张骞联络大月氏夹击匈奴。张骞被匈奴扣留十多年，仍持汉节，后来经大宛、康居到达大月氏和大夏。大月氏无意东返作战。张骞在大夏见到蜀布和邛竹杖，公元前 126 年带回西域地理与交通消息。', 'Emperor Wu sent Zhang Qian to ally with the Yuezhi against the Xiongnu. Detained for more than ten years, he kept the Han tally, then reached the Yuezhi and Bactria through Dayuan and Kangju. The Yuezhi would not fight east. In Bactria he saw Shu cloth and Qiong bamboo staffs, and in 126 BCE he brought back news of western routes.'),
      keyTakeaway: loc('軍事結盟沒有成功，沿途見聞卻成為後來再使西域的依據。', '军事结盟没有成功，沿途见闻却成为后来再使西域的依据。', 'The military alliance failed, yet the journey supplied the knowledge later missions used.'),
      ownership: { guanzhong: 'han', hexi: 'xiongnu', tarim: 'western', steppe: 'xiongnu', 'central-asia': 'central-asia', 'west-asia': 'west-asia' },
      arrows: [
        makeWaypointArrow(SILK, 'zhang-first', [[108.94, 34.26], [102.0, 38.2], [94.66, 40.14], [71.78, 40.38], [69.59, 42.32], [66.90, 36.76]], loc('首次西使', '首次西使', 'First mission'), 'trade', {
          labelPos: pt(97.2, 42.4),
          labelPosEn: pt(97.2, 42.6),
        }),
        makeWaypointArrow(SILK, 'zhang-return', [[66.90, 36.76], [75.99, 39.47], [88.17, 39.03], [94.66, 40.14], [108.94, 34.26]], loc('返回長安', '返回长安', 'Return'), 'trade', {
          labelPos: pt(93.6, 35.2),
          labelPosEn: pt(93.2, 35.0),
        }),
      ],
      highlightCapitals: ['changan', 'dunhuang', 'dayuan', 'kangju', 'daxia'],
      relatedFigures: ['emperor-wu', 'zhang-qian'],
      relatedComics: ['zhangqian-western-regions'],
    },
    {
      id: 'zhang-qian-second',
      year: -119,
      yearLabel: loc('前 119–115 年', '前 119–115 年', '119–115 BCE'),
      stepLabel: loc('再使烏孫', '再使乌孙', 'Wusun mission'),
      balanceNote: loc('河西已歸漢。張騫出使烏孫，副使分赴大宛、安息、身毒。', '河西已归汉。张骞出使乌孙，副使分赴大宛、安息、身毒。', 'Hexi is now Han. Zhang Qian goes to the Wusun; deputies travel to Dayuan, Parthia and Shendu.'),
      fallen: null,
      label: loc('張騫再使烏孫與副使四出', '张骞再使乌孙与副使四出', 'Zhang Qian’s Wusun mission and deputy envoys'),
      summary: loc('公元前 119 年，張騫率約三百人，攜金帛和牛羊再使西域，以烏孫為主要對象。他又派副使分赴大宛、康居、大月氏、大夏、安息、身毒。各國後來回派使者，漢與西域的外交和商貿往來逐漸成為常規。', '公元前 119 年，张骞率约三百人，携金帛和牛羊再使西域，以乌孙为主要对象。他又派副使分赴大宛、康居、大月氏、大夏、安息、身毒。各国后来回派使者，汉与西域的外交和商贸往来逐渐成为常规。', 'In 119 BCE Zhang Qian led about three hundred men with gold, silk and cattle, aiming chiefly at the Wusun. Deputies went to Dayuan, Kangju, the Yuezhi, Bactria, Parthia and Shendu. Return missions followed, and diplomacy and trade became more regular.'),
      keyTakeaway: loc('第二次出使不再只找一個盟國，而是同時聯絡多個西方政權。', '第二次出使不再只找一个盟国，而是同时联络多个西方政权。', 'The second mission sought contact with several western states, not a single ally.'),
      ownership: { guanzhong: 'han', hexi: 'han', tarim: 'western', steppe: 'xiongnu', 'central-asia': 'central-asia', 'west-asia': 'west-asia' },
      arrows: [
        makeWaypointArrow(SILK, 'zhang-wusun', [[108.94, 34.26], [94.66, 40.14], [81.33, 43.92]], loc('再使烏孫', '再使乌孙', 'To Wusun'), 'trade', {
          labelPos: pt(96.8, 43.6),
          labelPosEn: pt(97.0, 43.8),
        }),
        makeWaypointArrow(SILK, 'deputy-dayuan', [[81.33, 43.92], [75.99, 39.47], [71.78, 40.38]], loc('副使大宛', '副使大宛', 'Deputy to Dayuan'), 'trade', {
          labelPos: pt(74.2, 42.4),
          labelPosEn: pt(74.0, 42.6),
        }),
        makeWaypointArrow(SILK, 'deputy-anxi', [[71.78, 40.38], [66.90, 36.76], [51.39, 35.69]], loc('副使安息', '副使安息', 'Deputy to Parthia'), 'trade', {
          labelPos: pt(58.6, 38.8),
          labelPosEn: pt(58.4, 39.0),
        }),
        makeWaypointArrow(SILK, 'deputy-shendu', [[66.90, 36.76], [72.83, 33.75]], loc('副使身毒', '副使身毒', 'Deputy to Shendu'), 'trade', {
          labelPos: pt(68.0, 32.2),
          labelPosEn: pt(67.8, 32.0),
        }),
      ],
      highlightCapitals: ['changan', 'dunhuang', 'wusun', 'dayuan', 'parthia', 'shendu'],
      relatedFigures: ['emperor-wu', 'zhang-qian'],
      relatedComics: ['zhangqian-western-regions'],
    },
    {
      id: 'protectorate-60',
      year: -60,
      yearLabel: loc('前 60 年', '前 60 年', '60 BCE'),
      stepLabel: loc('西域都護', '西域都护', 'Protectorate'),
      balanceNote: loc('漢宣帝設西域都護，鄭吉駐烏壘，監察塔里木南北道。', '汉宣帝设西域都护，郑吉驻乌垒，监察塔里木南北道。', 'Emperor Xuan sets up the Protectorate. Zheng Ji at Wulei oversees both Tarim routes.'),
      fallen: null,
      label: loc('西漢設西域都護府', '西汉设西域都护府', 'Western Han establishes the Protectorate'),
      summary: loc('公元前 60 年，漢宣帝設西域都護，鄭吉出任首任都護，駐烏壘。都護協調綠洲各國和沿途防務，保護絲路交通。塔里木南北道由此得到較持續的監察。', '公元前 60 年，汉宣帝设西域都护，郑吉出任首任都护，驻乌垒。都护协调绿洲各国和沿途防务，保护丝路交通。塔里木南北道由此得到较持续的监察。', 'In 60 BCE Emperor Xuan established the Protectorate of the Western Regions. Zheng Ji, the first Protector-General, was based at Wulei. The office coordinated oasis states and route defence, giving the northern and southern Tarim roads more continuous oversight.'),
      keyTakeaway: loc('都護把一次次出使，轉為較常設的官職。', '都护把一次次出使，转为较常设的官职。', 'The Protectorate turned repeated missions into a more standing office.'),
      ownership: { guanzhong: 'han', hexi: 'han', tarim: 'han', steppe: 'xiongnu', 'central-asia': 'central-asia', 'west-asia': 'west-asia' },
      arrows: [
        makeWaypointArrow(SILK, 'north-route', [[94.66, 40.14], [89.91, 40.52], [84.25, 41.76], [82.96, 41.72], [75.99, 39.47]], loc('北道', '北道', 'North route'), 'trade', {
          labelPos: pt(89.6, 38.3),
          labelPosEn: pt(90.0, 38.1),
        }),
        makeWaypointArrow(SILK, 'south-route', [[94.66, 40.14], [88.17, 39.03], [79.93, 37.11], [75.99, 39.47]], loc('南道', '南道', 'South route'), 'trade', {
          labelPos: pt(80.2, 33.6),
          labelPosEn: pt(80.0, 33.4),
        }),
      ],
      highlightCapitals: ['wulei'],
      relatedFigures: ['zheng-ji', 'emperor-xuan-han'],
      relatedComics: ['western-regions-protectorate'],
    },
    {
      id: 'ban-chao-91',
      year: 73,
      yearLabel: loc('公元 73–91 年', '公元 73–91 年', '73–91 CE'),
      stepLabel: loc('班超再通', '班超再通', 'Ban Chao'),
      balanceNote: loc('班超由洛陽經敦煌、鄯善、于闐、疏勒到龜茲，91 年出任都護。', '班超由洛阳经敦煌、鄯善、于阗、疏勒到龟兹，91 年出任都护。', 'Ban Chao travels from Luoyang through Dunhuang, Shanshan, Yutian and Shule to Qiuci, and becomes Protector-General in 91 CE.'),
      fallen: null,
      label: loc('班超經營西域與復置都護', '班超经营西域与复置都护', 'Ban Chao restores contact and the Protectorate'),
      summary: loc('公元 73 年，班超投筆從戎，由洛陽西行。他在鄯善夜襲匈奴使者，其後聯絡于闐、疏勒等地，聯合綠洲政權，削弱北匈奴的影響。公元 91 年，班超出任西域都護，移駐龜茲。', '公元 73 年，班超投笔从戎，由洛阳西行。他在鄯善夜袭匈奴使者，其后联络于阗、疏勒等地，联合绿洲政权，削弱北匈奴的影响。公元 91 年，班超出任西域都护，移驻龟兹。', 'In 73 CE Ban Chao set aside clerical work and went west from Luoyang. At Shanshan he attacked the Xiongnu envoys, then secured Yutian and Shule and reduced Northern Xiongnu influence. In 91 CE he became Protector-General and moved his seat to Qiuci.'),
      keyTakeaway: loc('班超兵力不多，靠聯合綠洲政權恢復東漢在西域的聯繫。', '班超兵力不多，靠联合绿洲政权恢复东汉在西域的联系。', 'With few troops, Ban Chao restored Eastern Han contact by winning oasis allies.'),
      ownership: { guanzhong: 'han', hexi: 'han', tarim: 'han', steppe: 'xiongnu', 'central-asia': 'central-asia', 'west-asia': 'west-asia' },
      arrows: [
        makeWaypointArrow(SILK, 'ban-west', [[112.45, 34.62], [94.66, 40.14], [88.17, 39.03], [79.93, 37.11], [75.99, 39.47], [82.96, 41.72]], loc('班超西行', '班超西行', 'Ban Chao west'), 'campaign', {
          labelPos: pt(104.8, 34.0),
          labelPosEn: pt(105.2, 33.8),
        }),
      ],
      highlightCapitals: ['luoyang', 'dunhuang', 'shanshan', 'yutian', 'shule', 'qiuci'],
      relatedFigures: ['ban-chao'],
      relatedComics: ['banchao-western-regions'],
    },
    {
      id: 'gan-ying-97',
      year: 97,
      yearLabel: loc('公元 97 年', '公元 97 年', '97 CE'),
      stepLabel: loc('甘英西行', '甘英西行', 'Gan Ying'),
      balanceNote: loc('班超派甘英經安息到條支，止於波斯灣一帶。', '班超派甘英经安息到条支，止于波斯湾一带。', 'Ban Chao sends Gan Ying through Parthia to Tiaozhi on the Persian Gulf.'),
      fallen: null,
      label: loc('班超遣甘英出使大秦', '班超遣甘英出使大秦', 'Ban Chao sends Gan Ying towards Daqin'),
      summary: loc('公元 97 年，班超派甘英出使大秦。甘英經塔里木和安息到達條支，來到波斯灣一帶。他聽說航程漫長而折返，沒有到達大秦本土，卻帶回西亞更遠地方的見聞。', '公元 97 年，班超派甘英出使大秦。甘英经塔里木和安息到达条支，来到波斯湾一带。他听说航程漫长而折返，没有到达大秦本土，却带回西亚更远地方的见闻。', 'In 97 CE Ban Chao sent Gan Ying towards Daqin. Gan Ying crossed the Tarim and Parthia to Tiaozhi on the Persian Gulf. He turned back after hearing how long the voyage could be, and did not enter the Roman heartland, yet his reports widened Han knowledge of western Asia.'),
      keyTakeaway: loc('甘英走到當時漢使西行最遠的沿海一帶，大秦本土仍在更遠的西方。', '甘英走到当时汉使西行最远的沿海一带，大秦本土仍在更远的西方。', 'Gan Ying reached the farthest coast then visited by a Han envoy. The Roman heartland still lay farther west.'),
      ownership: { guanzhong: 'han', hexi: 'han', tarim: 'han', steppe: 'xiongnu', 'central-asia': 'central-asia', 'west-asia': 'west-asia' },
      arrows: [
        makeWaypointArrow(SILK, 'gan-west', [[75.99, 39.47], [66.90, 36.76], [51.39, 35.69], [47.80, 30.50]], loc('甘英西行', '甘英西行', 'Gan Ying west'), 'trade', {
          labelPos: pt(58.8, 33.6),
          labelPosEn: pt(58.6, 33.4),
        }),
      ],
      highlightCapitals: ['shule', 'parthia', 'tiaozhi'],
      relatedFigures: ['ban-chao', 'gan-ying'],
      relatedComics: ['banchao-western-regions'],
    },
  ],
};

assertSimTopology(sim);
writeFileSync(OUT, `${JSON.stringify(sim, null, 2)}\n`);
console.log(`wrote ${OUT}`);
