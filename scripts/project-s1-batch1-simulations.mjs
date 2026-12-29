#!/usr/bin/env node
/**
 * Project Batch 1 S1 atlas simulations (Chu–Han, Three Kingdoms–Jin, An Lushan)
 * with contiguous shared-vertex regional polygons, semantic arrows, and metadata.
 *
 * Usage: node scripts/project-s1-batch1-simulations.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  assertSimTopology,
  capital,
  extractGeoChain,
  loadCachedGeojson,
  loc,
  makeArrow,
  makeWaypointArrow,
  nearestIdx,
  projectOn,
  projectPts,
  rev,
  ridgeSlice,
  riverPolyline,
  stitchSvg,
  svgTerritory,
  xy,
} from './lib/projection.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MAP = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/china-base-map.json'), 'utf8'));
const OUT_DIR = join(ROOT, 'src/data/s1/simulations');
const ADM1 = loadCachedGeojson('ne_10m_admin_1_states_provinces.geojson');
const cnAdm = (name) => (f) => f.properties.admin === 'China' && f.properties.name === name;

const DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，分區邊界貼合黃河、淮河、長江與山嶺水系，只顯示相對範圍與進軍方向，並非精確古界。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，分区边界贴合黄河、淮河、长江与山岭水系，只显示相对范围与进军方向，并非精确古界。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Theatre zones snap to river and ridge lines to show approximate extent and campaign directions, not precise ancient borders.',
);

const Y_FULL = riverPolyline(MAP, 'yellow-river', 1.1);
const HU_FULL = riverPolyline(MAP, 'huai-river', 1.1);
const YZ_FULL = riverPolyline(MAP, 'yangtze-river', 1.1);
const HN_FULL = riverPolyline(MAP, 'han-river', 1.1);
const snapOn = (pts, lon, lat) => pts[nearestIdx(pts, projectOn(MAP, lon, lat))];
const sliceOn = (pts, a, b) => {
  const ia = nearestIdx(pts, projectOn(MAP, a[0], a[1]));
  const ib = nearestIdx(pts, projectOn(MAP, b[0], b[1]));
  return ia <= ib ? pts.slice(ia, ib + 1) : pts.slice(ib, ia + 1).reverse();
};

// ───────────────────────────────────────────────────────────────────────────
// 1. Chu–Han Contention (river/ridge-snapped shared-vertex tessellation)
// ───────────────────────────────────────────────────────────────────────────
const CH_QL = ridgeSlice(MAP, 'qinling', [105.2, 34.38], [110.2, 33.5]); // Qinling west -> east
const CH_P_HZ_W = projectOn(MAP, 104.2, 33.9);
const CH_P_GZ_QL = CH_QL[CH_QL.length - 1];
const CH_P_Y_N = snapOn(Y_FULL, 111.15, 39.4);
const CH_P_Y_TG = snapOn(Y_FULL, 110.28, 34.62);
const CH_P_Y_QI = snapOn(Y_FULL, 115.65, 36.15);
const CH_P_Y_BO = Y_FULL[Y_FULL.length - 1];
const CH_P_HU_ZY = snapOn(HU_FULL, 115.1, 32.3);
const CH_P_HU_CH = snapOn(HU_FULL, 117.1, 32.76);
const CH_P_YZ_CH = snapOn(YZ_FULL, 118.4, 31.6);
const CH_P_YZ_E = YZ_FULL[YZ_FULL.length - 1];
const CH_P_QI_CH_E = projectOn(MAP, 122.4, 35.0);
const CH_P_HZ_SW = projectOn(MAP, 104.2, 31.6);

const CH_HZ_GZ = stitchSvg([CH_P_HZ_W], CH_QL);
const CH_HZ_SO = stitchSvg(
  [CH_P_GZ_QL],
  extractGeoChain(ADM1, cnAdm('Chongqing'), [109.6, 32.1], [106.5, 31.5], MAP, 1.3),
  [CH_P_HZ_SW],
);
const CH_GZ_NO = sliceOn(Y_FULL, [111.15, 39.4], [110.28, 34.62]);
const CH_GZ_ZY = stitchSvg([CH_P_Y_TG], [CH_P_GZ_QL]);
const CH_NO_ZY = sliceOn(Y_FULL, [110.28, 34.62], [115.65, 36.15]);
const CH_NO_QI = sliceOn(Y_FULL, [115.65, 36.15], [118.52, 38.90]);
const CH_ZY_CH = stitchSvg([CH_P_Y_QI], projectPts(MAP, [[115.55, 34.1]]), [CH_P_HU_ZY]);
const CH_ZY_SO = stitchSvg([CH_P_HU_ZY], [HU_FULL[0]], projectPts(MAP, [[112.4, 32.7]]), [CH_P_GZ_QL]);
const CH_QI_CH = stitchSvg(
  [CH_P_Y_QI],
  projectPts(MAP, [[116.85, 34.95]]),
  extractGeoChain(ADM1, cnAdm('Shandong'), [117.1, 34.8], [119.3, 35.05], MAP, 1.3),
  [CH_P_QI_CH_E],
);
const CH_CH_SO = stitchSvg(
  [CH_P_HU_ZY],
  sliceOn(HU_FULL, [115.1, 32.3], [117.1, 32.76]),
  projectPts(MAP, [[117.7, 32.2]]),
  [CH_P_YZ_CH],
  sliceOn(YZ_FULL, [118.4, 31.6], [121.86, 31.36]),
  projectPts(MAP, [[123.8, 31.3]]),
);

const chuHanPlaces = {
  xianyang: xy(MAP, 108.71, 34.34),
  hanzhong: xy(MAP, 107.02, 33.07),
  pengcheng: xy(MAP, 117.18, 34.26),
  xingyang: xy(MAP, 113.38, 34.79),
  jingxing: xy(MAP, 114.14, 38.03),
  gaixia: xy(MAP, 117.56, 33.32),
};

const chuHan = {
  id: 'chu-han-contention',
  grade: 's1',
  topicId: 'han-politics-exchange',
  periodId: 'qin-han',
  baseMapId: 'china-warring-states',
  homeFactionId: 'han',
  balanceMode: 'conquest',
  title: loc('楚漢相爭', '楚汉相争', 'The Chu–Han contention'),
  subtitle: loc('公元前 206–202 年｜由分封十八諸侯到西漢定都長安', '公元前 206–202 年｜由分封十八诸侯到西汉定都长安', '206–202 BCE · From the eighteen kingdoms to Western Han at Chang’an'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('分封', '分封', 'Enfeoffment'),
  unifiedNote: loc('西漢統一：劉邦稱帝，定都長安。', '西汉统一：刘邦称帝，定都长安。', 'Western Han unifies the realm: Liu Bang takes the imperial title at Chang’an.'),
  factions: [
    { id: 'han', name: loc('漢', '汉', 'Han'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'chu', name: loc('楚', '楚', 'Chu'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'lords', name: loc('諸侯', '诸侯', 'Lords'), color: '#3d6f78', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(MAP, 'hanzhong', 'han', null, stitchSvg(
      CH_HZ_GZ,
      CH_HZ_SO,
      projectPts(MAP, [[104.2, 32.8]]),
    ), [105.5, 32.8], loc('漢中在秦嶺以南，劉邦受封漢王後以此為根據地。', '汉中在秦岭以南，刘邦受封汉王后以此为根据地。', 'Hanzhong lay south of the Qinling range and became Liu Bang’s base after he was made king of Han.'), {
      name: loc('漢中', '汉中', 'Hanzhong'),
      capitalId: 'hanzhong',
    }),
    svgTerritory(MAP, 'guanzhong', 'lords', -206, stitchSvg(
      projectPts(MAP, [[104.2, 33.9], [103.9, 36.2], [104.8, 38.4], [106.6, 39.8], [108.8, 40.5], [110.4, 40.2]]),
      CH_GZ_NO,
      CH_GZ_ZY,
      rev(CH_HZ_GZ),
    ), [107.6, 36.8], loc('關中有渭水盆地，項羽把此地分給秦降將。劉邦還定三秦後，蕭何在此徵糧。', '关中有渭水盆地，项羽把此地分给秦降将。刘邦还定三秦后，萧何在此征粮。', 'Guanzhong held the Wei valley. Xiang Yu gave it to surrendered Qin generals. After Liu Bang recovered the Three Qin, Xiao He raised supplies here.'), {
      name: loc('關中與西北', '关中与西北', 'Guanzhong'),
      capitalId: 'xianyang',
    }),
    svgTerritory(MAP, 'zhongyuan', 'chu', -202, stitchSvg(
      CH_NO_ZY,
      CH_ZY_CH,
      CH_ZY_SO,
      rev(CH_GZ_ZY),
    ), [112.9, 33.7], loc('滎陽、成皋一帶是楚漢相持的正面戰場。', '荥阳、成皋一带是楚汉相持的正面战场。', 'Xingyang and Chenggao formed the central front where Han and Chu held each other.'), {
      name: loc('中原（滎陽）', '中原（荥阳）', 'Central Plains'),
      capitalId: 'xingyang',
    }),
    svgTerritory(MAP, 'chu', 'chu', -202, stitchSvg(
      CH_QI_CH,
      projectPts(MAP, [[124.2, 34.4], [124.2, 32.0]]),
      rev(CH_CH_SO),
      rev(CH_ZY_CH),
    ), [120.2, 33.2], loc('項羽自稱西楚霸王，都彭城。垓下在彭城西南。', '项羽自称西楚霸王，都彭城。垓下在彭城西南。', 'Xiang Yu called himself hegemon of Western Chu and ruled from Pengcheng. Gaixia lay southwest of that capital.'), {
      name: loc('西楚（彭城）', '西楚（彭城）', 'Western Chu'),
      capitalId: 'pengcheng',
    }),
    svgTerritory(MAP, 'north', 'lords', -203, stitchSvg(
      [CH_P_Y_N],
      projectPts(MAP, [[110.6, 40.7], [112.4, 41.4], [115.6, 41.4], [118.8, 41.3], [121.6, 40.6], [122.8, 39.2], [120.0, 38.6]]),
      rev(CH_NO_QI),
      rev(CH_NO_ZY),
      rev(CH_GZ_NO),
    ), [112.4, 39.2], loc('韓信破魏、井陘滅趙、降燕，從北方包抄西楚。', '韩信破魏、井陉灭赵、降燕，从北方包抄西楚。', 'Han Xin broke Wei, destroyed Zhao at Jingxing and received Yan’s submission, turning the northern flank against Western Chu.'), {
      name: loc('趙魏燕（北方）', '赵魏燕（北方）', 'Northern kingdoms'),
      capitalId: 'jingxing',
    }),
    svgTerritory(MAP, 'qi', 'lords', -203, stitchSvg(
      CH_NO_QI,
      projectPts(MAP, [[120.2, 38.5], [122.4, 38.0], [124.2, 36.6], [123.6, 35.1]]),
      rev(CH_QI_CH),
    ), [119.4, 36.6], loc('齊地在東方。韓信平齊後，楚漢一度劃鴻溝為界。', '齐地在东方。韩信平齐后，楚汉一度划鸿沟为界。', 'Qi lay in the east. After Han Xin took Qi, Han and Chu briefly treated the Hong Canal as a boundary.'), {
      name: loc('齊地', '齐地', 'Qi'),
      capitalId: null,
    }),
    svgTerritory(MAP, 'south', 'lords', -202, stitchSvg(
      rev(CH_HZ_SO),
      rev(CH_ZY_SO),
      CH_CH_SO,
      projectPts(MAP, [[123.8, 29.2], [122.6, 25.4], [116.0, 25.4], [108.0, 25.4], [103.5, 27.6], [103.2, 30.8]]),
    ), [112.8, 29.1], loc('南方諸地在楚漢相爭後期陸續歸漢。', '南方诸地在楚汉相争后期陆续归汉。', 'Southern lands came under Han control in the later stages of the struggle.'), {
      name: loc('南方諸地', '南方诸地', 'Southern lands'),
      capitalId: null,
    }),
  ],
  capitals: [
    capital(MAP, 'xianyang', 'lords', loc('咸陽／長安', '咸阳／长安', 'Xianyang / Chang’an'), 108.71, 34.34, { dx: -14, dy: -18 }, { dx: -14, dy: -18 }, loc('秦都咸陽；西漢定都長安，兩地同在關中渭水北岸一帶。', '秦都咸阳；西汉定都长安，两地同在关中渭水北岸一带。', 'Qin’s capital was Xianyang. Western Han later made Chang’an its capital in the same Wei valley.'), { territoryId: 'guanzhong' }),
    capital(MAP, 'hanzhong', 'han', loc('漢中', '汉中', 'Hanzhong'), 107.02, 33.07, { dx: 14, dy: 20 }, { dx: 14, dy: 20 }, loc('劉邦受封漢王後入漢中，以此為根據地。', '刘邦受封汉王后入汉中，以此为根据地。', 'Liu Bang entered Hanzhong as king of Han and used it as his base.'), { territoryId: 'hanzhong' }),
    capital(MAP, 'pengcheng', 'chu', loc('彭城', '彭城', 'Pengcheng'), 117.18, 34.26, { dx: 14, dy: -14 }, { dx: 14, dy: -14 }, loc('項羽都彭城。前 205 年劉邦一度攻入，旋即被楚軍擊退。', '项羽都彭城。前 205 年刘邦一度攻入，旋即被楚军击退。', 'Xiang Yu’s capital was Pengcheng. In 205 BCE Liu Bang briefly seized it, then Chu drove him out.'), { territoryId: 'chu' }),
    capital(MAP, 'xingyang', 'chu', loc('滎陽', '荥阳', 'Xingyang'), 113.38, 34.79, { dx: -14, dy: -14 }, { dx: -14, dy: -16 }, loc('彭城之敗後，劉邦退守滎陽、成皋，與楚軍相持。', '彭城之败后，刘邦退守荥阳、成皋，与楚军相持。', 'After the Pengcheng defeat, Liu Bang held Xingyang and Chenggao against Chu.'), { territoryId: 'zhongyuan' }),
    capital(MAP, 'jingxing', 'lords', loc('井陘', '井陉', 'Jingxing'), 114.14, 38.03, { dx: 14, dy: -12 }, { dx: 16, dy: -12 }, loc('韓信在井陘背水一戰滅趙。', '韩信在井陉背水一战灭赵。', 'Han Xin destroyed Zhao at Jingxing in the battle fought with the river at his army’s back.'), { territoryId: 'north' }),
    capital(MAP, 'gaixia', 'chu', loc('垓下', '垓下', 'Gaixia'), 117.56, 33.32, { dx: 14, dy: 16 }, { dx: 14, dy: 18 }, loc('前 202 年劉邦合圍項羽於垓下。項羽突圍後自刎烏江。', '前 202 年刘邦合围项羽于垓下。项羽突围后自刎乌江。', 'In 202 BCE Liu Bang surrounded Xiang Yu at Gaixia. Xiang Yu broke out and later died at the Wu River.'), { territoryId: 'chu' }),
  ],
  phases: [
    {
      id: 'hongmen-enfeoffment',
      year: -206,
      yearLabel: loc('前 206 年', '前 206 年', '206 BCE'),
      stepLabel: loc('分封諸侯', '分封诸侯', 'Enfeoffment'),
      fallen: null,
      label: loc('鴻門宴與分封十八諸侯', '鸿门宴与分封十八诸侯', 'Hongmen banquet and the eighteen kingdoms'),
      summary: loc('秦亡後，項羽在鴻門與劉邦會面，其後自稱西楚霸王，都彭城，並分封十八諸侯。劉邦受封漢王，入漢中。', '秦亡后，项羽在鸿门与刘邦会面，其后自称西楚霸王，都彭城，并分封十八诸侯。刘邦受封汉王，入汉中。', 'After Qin fell, Xiang Yu met Liu Bang at Hongmen. He then called himself hegemon of Western Chu, ruled from Pengcheng and enfeoffed eighteen kingdoms. Liu Bang became king of Han and entered Hanzhong.'),
      keyTakeaway: loc('項羽掌握分封大權，劉邦先退居漢中，楚漢相爭由此展開。', '项羽掌握分封大权，刘邦先退居汉中，楚汉相争由此展开。', 'Xiang Yu controlled the enfeoffments. Liu Bang withdrew to Hanzhong, and the Chu–Han struggle began.'),
      ownership: { hanzhong: 'han', guanzhong: 'lords', zhongyuan: 'chu', chu: 'chu', north: 'lords', qi: 'lords', south: 'lords' },
      arrows: [makeArrow('liu-to-hanzhong', chuHanPlaces.xianyang, chuHanPlaces.hanzhong, loc('漢王入漢中', '汉王入汉中', 'To Hanzhong'), 24, { x: -58, y: -6 }, { x: -58, y: -8 }, 'migration')],
      highlightCapitals: ['xianyang', 'hanzhong', 'pengcheng'],
      relatedFigures: ['liu-bang', 'xiang-yu', 'zhang-liang', 'fan-zeng', 'fan-kuai'],
      relatedComics: ['hongmen-banquet'],
    },
    {
      id: 'return-three-qin',
      year: -206,
      yearLabel: loc('前 206 年秋', '前 206 年秋', 'Autumn 206 BCE'),
      stepLabel: loc('還定三秦', '还定三秦', 'Three Qin'),
      fallen: null,
      label: loc('暗渡陳倉、還定三秦', '暗渡陈仓、还定三秦', 'Secret march and recovery of the Three Qin'),
      summary: loc('劉邦重用韓信，出漢中，暗渡陳倉，還定三秦，重新控制關中，建立穩固後方。', '刘邦重用韩信，出汉中，暗渡陈仓，还定三秦，重新控制关中，建立稳固后方。', 'Liu Bang relied on Han Xin, left Hanzhong by a secret route through Chencang, recovered the Three Qin and secured Guanzhong as a rear base.'),
      keyTakeaway: loc('關中的糧食和人口，成為漢軍此後東向作戰的補給來源。', '关中的粮食和人口，成为汉军此后东向作战的补给来源。', 'Guanzhong’s grain and people supplied Han armies for the later campaigns eastward.'),
      ownership: { hanzhong: 'han', guanzhong: 'han', zhongyuan: 'chu', chu: 'chu', north: 'lords', qi: 'lords', south: 'lords' },
      arrows: [makeArrow('hanzhong-to-guanzhong', chuHanPlaces.hanzhong, chuHanPlaces.xianyang, loc('還定三秦', '还定三秦', 'Recover Three Qin'), -24, { x: -64, y: -8 }, { x: -72, y: -10 }, 'campaign')],
      highlightCapitals: ['hanzhong', 'xianyang'],
      relatedFigures: ['liu-bang', 'han-xin'],
      relatedComics: [],
    },
    {
      id: 'pengcheng-xingyang',
      year: -205,
      yearLabel: loc('前 205–204 年', '前 205–204 年', '205–204 BCE'),
      stepLabel: loc('彭城滎陽', '彭城荥阳', 'Pengcheng'),
      fallen: null,
      label: loc('彭城之敗與滎陽對峙', '彭城之败与荥阳对峙', 'Pengcheng defeat and the Xingyang stalemate'),
      summary: loc('前 205 年，劉邦趁項羽伐齊攻入彭城，旋即遭楚軍反擊大敗。漢軍退守滎陽、成皋，蕭何守關中輸糧。', '前 205 年，刘邦趁项羽伐齐攻入彭城，旋即遭楚军反击大败。汉军退守荥阳、成皋，萧何守关中输粮。', 'In 205 BCE Liu Bang seized Pengcheng while Xiang Yu was campaigning in Qi, then suffered a heavy counterattack. Han forces held Xingyang and Chenggao while Xiao He supplied them from Guanzhong.'),
      keyTakeaway: loc('正面戰場膠着時，關中補給使劉邦能夠繼續與項羽相持。', '正面战场胶着时，关中补给使刘邦能够继续与项羽相持。', 'While the central front stalled, Guanzhong supplies allowed Liu Bang to keep holding Xiang Yu.'),
      ownership: { hanzhong: 'han', guanzhong: 'han', zhongyuan: 'han', chu: 'chu', north: 'lords', qi: 'lords', south: 'lords' },
      arrows: [
        makeArrow('han-to-pengcheng', chuHanPlaces.xingyang, chuHanPlaces.pengcheng, loc('漢襲彭城', '汉袭彭城', 'Han raid'), -26, { x: 0, y: -22 }, { x: 0, y: -24 }, 'campaign'),
        makeArrow('chu-counter', chuHanPlaces.pengcheng, chuHanPlaces.xingyang, loc('楚反擊滎陽', '楚反击荥阳', 'Chu counter'), -26, { x: 0, y: 26 }, { x: 0, y: 28 }, 'campaign'),
      ],
      highlightCapitals: ['pengcheng', 'xingyang', 'xianyang'],
      relatedFigures: ['liu-bang', 'xiang-yu'],
      relatedComics: [],
    },
    {
      id: 'hanxin-north',
      year: -204,
      yearLabel: loc('前 204–203 年', '前 204–203 年', '204–203 BCE'),
      stepLabel: loc('韓信北伐', '韩信北伐', 'Northern front'),
      fallen: 'lords',
      label: loc('韓信北伐、背水一戰', '韩信北伐、背水一战', 'Han Xin’s northern campaign'),
      summary: loc('韓信破魏、在井陘背水一戰滅趙、降燕、平齊，從北方包抄西楚。其後楚漢劃鴻溝為界。', '韩信破魏、在井陉背水一战灭赵、降燕、平齐，从北方包抄西楚。其后楚汉划鸿沟为界。', 'Han Xin broke Wei, destroyed Zhao at Jingxing, received Yan’s submission and took Qi, turning the north against Western Chu. Han and Chu then treated the Hong Canal as a boundary.'),
      keyTakeaway: loc('項羽既要應付滎陽正面，又要防北方包抄，兵力被分散。', '项羽既要应付荥阳正面，又要防北方包抄，兵力被分散。', 'Xiang Yu had to hold the Xingyang front and watch the northern flank, so his forces were split.'),
      ownership: { hanzhong: 'han', guanzhong: 'han', zhongyuan: 'han', chu: 'chu', north: 'han', qi: 'han', south: 'lords' },
      arrows: [makeArrow('hanxin-jingxing', chuHanPlaces.xingyang, chuHanPlaces.jingxing, loc('井陘滅趙', '井陉灭赵', 'Zhao falls'), -26, { x: -46, y: -6 }, { x: -48, y: -8 }, 'campaign')],
      highlightCapitals: ['jingxing', 'xingyang'],
      relatedFigures: ['han-xin', 'liu-bang', 'xiang-yu'],
      relatedComics: [],
    },
    {
      id: 'gaixia-western-han',
      year: -202,
      yearLabel: loc('前 202 年', '前 202 年', '202 BCE'),
      stepLabel: loc('垓下建漢', '垓下建汉', 'Gaixia'),
      fallen: 'chu',
      label: loc('垓下之戰與西漢建立', '垓下之战与西漢建立', 'Gaixia and the founding of Western Han'),
      summary: loc('劉邦會合韓信等軍，圍項羽於垓下。項羽突圍後自刎烏江。劉邦稱帝，定都長安，建立西漢。', '刘邦会合韩信等军，围项羽于垓下。项羽突围后自刎乌江。刘邦称帝，定都长安，建立西汉。', 'Liu Bang joined Han Xin and other armies and surrounded Xiang Yu at Gaixia. Xiang Yu broke out and died at the Wu River. Liu Bang took the imperial title, made Chang’an the capital and founded Western Han.'),
      keyTakeaway: loc('垓下決戰結束楚漢相爭。西漢定都長安，其後才有漢初休養生息。', '垓下决战结束楚汉相争。西汉定都长安，其后才有汉初休养生息。', 'Gaixia ended the Chu–Han struggle. Western Han’s capital at Chang’an set the stage for early Han recovery.'),
      ownership: { hanzhong: 'han', guanzhong: 'han', zhongyuan: 'han', chu: 'han', north: 'han', qi: 'han', south: 'han' },
      arrows: [
        makeArrow('liu-gaixia', chuHanPlaces.xingyang, chuHanPlaces.gaixia, loc('劉邦東進', '刘邦东进', 'Liu Bang east'), 24, { x: -24, y: 24 }, { x: -28, y: 26 }, 'campaign'),
        makeArrow('hanxin-gaixia', xy(MAP, 118.2, 36.2), chuHanPlaces.gaixia, loc('韓信南下合圍', '韩信南下合围', 'Han Xin south'), -16, { x: 46, y: -18 }, { x: 48, y: -18 }, 'campaign'),
      ],
      highlightCapitals: ['gaixia', 'xianyang'],
      relatedFigures: ['liu-bang', 'xiang-yu', 'han-xin'],
      relatedComics: [],
    },
  ],
  unifiedLabel: (() => { const [x, y] = projectOn(MAP, 113.8, 30.8); return { x, y }; })(),
};
// Fix zh-CN typo in phase 4 label
chuHan.phases[4].label['zh-CN'] = '垓下之战与西汉建立';

// ───────────────────────────────────────────────────────────────────────────
// 2. Three Kingdoms to Western Jin (river/ridge-snapped shared-vertex)
// ───────────────────────────────────────────────────────────────────────────
const TK_QL = ridgeSlice(MAP, 'qinling', [105.2, 34.38], [110.55, 33.42]);
const TK_P_NW_YI_W = projectOn(MAP, 103.5, 33.9);
const TK_P_QL_E = TK_QL[TK_QL.length - 1];
const TK_P_Y_N = snapOn(Y_FULL, 111.15, 39.4);
const TK_P_Y_TG = snapOn(Y_FULL, 110.28, 34.62);
const TK_P_Y_QI = snapOn(Y_FULL, 115.65, 36.15);
const TK_P_Y_BO = Y_FULL[Y_FULL.length - 1];
const TK_P_HU_ZY = snapOn(HU_FULL, 115.4, 32.2);
const TK_P_HU_E = HU_FULL[HU_FULL.length - 1];
const TK_P_YZ_JY = snapOn(YZ_FULL, 115.9, 29.7);
const TK_P_DB = projectOn(MAP, 115.4, 31.35);
const TK_P_YI_JG_S = projectOn(MAP, 108.6, 25.4);
const TK_P_JG_JD_S = projectOn(MAP, 114.6, 25.4);

const TK_NW_HE = sliceOn(Y_FULL, [111.15, 39.4], [110.28, 34.62]);
const TK_NW_ZY = stitchSvg([TK_P_Y_TG], [TK_P_QL_E]);
const TK_NW_YI = stitchSvg([TK_P_NW_YI_W], TK_QL);
const TK_HE_ZY = sliceOn(Y_FULL, [110.28, 34.62], [115.65, 36.15]);
const TK_HE_QI = sliceOn(Y_FULL, [115.65, 36.15], [118.52, 38.90]);
const TK_ZY_QI = stitchSvg([TK_P_Y_QI], projectPts(MAP, [[116.4, 34.3]]), [TK_P_HU_ZY]);
const TK_ZY_JD = stitchSvg([TK_P_HU_ZY], [TK_P_DB]);
const TK_ZY_JG = stitchSvg([TK_P_DB], [snapOn(HN_FULL, 112.15, 32.0)], [TK_P_QL_E]);
const TK_YI_JG_RAW = extractGeoChain(ADM1, cnAdm('Chongqing'), [110.0, 31.8], [108.8, 28.4], MAP, 2.2)
  .filter(([, y]) => y <= 618);
const TK_YI_JG = stitchSvg(
  [TK_P_QL_E],
  TK_YI_JG_RAW,
  [[TK_YI_JG_RAW[TK_YI_JG_RAW.length - 1][0], 660]],
);
const TK_JG_JD_RAW = extractGeoChain(ADM1, cnAdm('Jiangxi'), [114.3, 29.0], [114.0, 26.2], MAP, 2.0)
  .filter(([, y]) => y <= 638);
const TK_JG_JD = stitchSvg(
  [TK_P_DB],
  [TK_P_YZ_JY],
  TK_JG_JD_RAW,
  [[TK_JG_JD_RAW[TK_JG_JD_RAW.length - 1][0], 660]],
);
const TK_QI_JD = stitchSvg(
  [TK_P_HU_ZY],
  sliceOn(HU_FULL, [115.4, 32.2], [120.78, 34.32]),
  projectPts(MAP, [[123.8, 34.4]]),
);

const threePlaces = {
  luoyang: xy(MAP, 112.45, 34.62),
  xuchang: xy(MAP, 113.85, 34.04),
  guandu: xy(MAP, 114.01, 34.72),
  yecheng: xy(MAP, 114.51, 36.26),
  chibi: xy(MAP, 113.62, 29.87),
  chengdu: xy(MAP, 104.07, 30.67),
  jianye: xy(MAP, 118.79, 32.06),
};

const threeKingdoms = {
  id: 'three-kingdoms-jin',
  grade: 's1',
  topicId: 'wei-jin-division',
  periodId: 'three-kingdoms-jin-nb',
  baseMapId: 'china-warring-states',
  homeFactionId: 'cao',
  balanceMode: 'conquest',
  title: loc('群雄割據至三國鼎立與西晉統一', '群雄割据至三国鼎立与西晋统一', 'From warlords to the Three Kingdoms and Western Jin'),
  subtitle: loc('190–280 年｜由官渡、赤壁到西晉滅吳', '190–280 年｜由官渡、赤壁到西晋灭吴', '190–280 · From Guandu and Red Cliffs to Jin’s conquest of Wu'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('群雄', '群雄', 'Warlords'),
  unifiedNote: loc('西晉統一：280 年滅吳，結束長期分裂。', '西晋统一：280 年灭吴，结束长期分裂。', 'Western Jin unifies the realm: Wu falls in 280 and the long division ends.'),
  factions: [
    { id: 'cao', name: loc('曹魏', '曹魏', 'Cao-Wei'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'yuan', name: loc('袁', '袁', 'Yuan'), color: '#3d5a80', ink: '#fff8ee' },
    { id: 'liu-biao', name: loc('劉表', '刘表', 'Liu Biao'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'sun', name: loc('孫吳', '孙吴', 'Sun-Wu'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'yi', name: loc('益州', '益州', 'Yi'), color: '#c4923a', ink: '#1a1814' },
    { id: 'liu-bei', name: loc('蜀漢', '蜀汉', 'Shu Han'), color: '#b56a2b', ink: '#fff8ee' },
    { id: 'jin', name: loc('晉', '晋', 'Jin'), color: '#6a4d7a', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(MAP, 'hebei', 'yuan', 200, stitchSvg(
      [TK_P_Y_N],
      projectPts(MAP, [[110.6, 40.7], [112.8, 41.4], [116.8, 41.6], [120.8, 41.2], [122.4, 39.2], [120.0, 38.6]]),
      rev(TK_HE_QI),
      rev(TK_HE_ZY),
      rev(TK_NW_HE),
    ), [114.6, 38.4], loc('袁紹據河北，以鄴城為根本。', '袁绍据河北，以邺城为根本。', 'Yuan Shao held Hebei, with Ye as his main base.'), {
      name: loc('河北', '河北', 'Hebei'),
      capitalId: 'yecheng',
    }),
    svgTerritory(MAP, 'zhongyuan', 'cao', 265, stitchSvg(
      TK_HE_ZY,
      TK_ZY_QI,
      TK_ZY_JD,
      TK_ZY_JG,
      rev(TK_NW_ZY),
    ), [113.0, 33.4], loc('曹操迎漢獻帝到許縣，逐步控制中原。', '曹操迎汉献帝到许县，逐步控制中原。', 'Cao Cao brought Emperor Xian to Xu and gradually controlled the Central Plains.'), {
      name: loc('中原', '中原', 'Central Plains'),
      capitalId: 'xuchang',
    }),
    svgTerritory(MAP, 'jing', 'liu-biao', 208, stitchSvg(
      rev(TK_ZY_JG),
      TK_JG_JD,
      projectPts(MAP, [[111.4, 25.4]]),
      rev(TK_YI_JG),
    ), [112.0, 30.8], loc('劉表據荊州。赤壁在長江南岸，戰後荊州成為多方爭奪之地。', '刘表据荆州。赤壁在长江南岸，战后荆州成为多方争夺之地。', 'Liu Biao held Jingzhou. Red Cliffs lay on the Yangzi; afterwards Jingzhou was contested by several powers.'), {
      name: loc('荊州', '荆州', 'Jingzhou'),
      capitalId: 'chibi',
    }),
    svgTerritory(MAP, 'yi', 'yi', 263, stitchSvg(
      TK_NW_YI,
      TK_YI_JG,
      projectPts(MAP, [[105.6, 25.4], [103.5, 27.6], [103.3, 30.8]]),
    ), [106.2, 30.6], loc('益州以成都為中心。劉備 214 年取益州，其後建立蜀漢。', '益州以成都为中心。刘备 214 年取益州，其后建立蜀汉。', 'Yizhou centred on Chengdu. Liu Bei took it in 214 and later founded Shu Han.'), {
      name: loc('益州', '益州', 'Yizhou'),
      capitalId: 'chengdu',
    }),
    svgTerritory(MAP, 'jiangdong', 'sun', 280, stitchSvg(
      TK_QI_JD,
      projectPts(MAP, [[124.2, 32.8], [123.8, 29.2], [122.4, 25.4]]),
      rev(TK_JG_JD),
      rev(TK_ZY_JD),
    ), [119.2, 29.2], loc('孫策、孫權據江東。孫權後來都建業。', '孙策、孙权据江东。孙权后来都建业。', 'Sun Ce and Sun Quan held Jiangdong. Sun Quan later ruled from Jianye.'), {
      name: loc('江東', '江东', 'Jiangdong'),
      capitalId: 'jianye',
    }),
    svgTerritory(MAP, 'northwest', 'cao', 265, stitchSvg(
      [TK_P_NW_YI_W],
      projectPts(MAP, [[103.9, 36.6], [105.2, 39.2], [107.6, 40.5], [110.2, 40.4]]),
      TK_NW_HE,
      TK_NW_ZY,
      rev(TK_NW_YI),
    ), [107.2, 37.3], loc('關中與西北在曹操控制北方後逐步歸屬曹魏。', '关中与西北在曹操控制北方后逐步归属曹魏。', 'Guanzhong and the northwest came under Cao Wei as Cao Cao consolidated the north.'), {
      name: loc('關中與西北', '关中与西北', 'Northwest'),
      capitalId: null,
    }),
    svgTerritory(MAP, 'qi-east', 'yuan', 200, stitchSvg(
      TK_HE_QI,
      projectPts(MAP, [[120.2, 38.5], [122.4, 38.0], [124.2, 36.4]]),
      rev(TK_QI_JD),
      rev(TK_ZY_QI),
    ), [119.6, 36.5], loc('青徐沿海在官渡前後由袁氏勢力轉向曹操。', '青徐沿海在官渡前后由袁氏势力转向曹操。', 'The eastern coast passed from Yuan influence to Cao Cao around the Guandu campaign.'), {
      name: loc('青徐', '青徐', 'Qing-Xu coast'),
      capitalId: null,
    }),
  ],
  capitals: [
    capital(MAP, 'luoyang', 'cao', loc('洛陽', '洛阳', 'Luoyang'), 112.45, 34.62, { dx: -14, dy: -14 }, { dx: -16, dy: -16 }, loc('東漢都洛陽。董卓亂政後，洛陽一帶陷入戰亂。', '东汉都洛阳。董卓乱政后，洛阳一带陷入战乱。', 'Eastern Han’s capital was Luoyang. After Dong Zhuo’s coup the region fell into war.'), { territoryId: 'zhongyuan' }),
    capital(MAP, 'xuchang', 'cao', loc('許昌', '许昌', 'Xu'), 113.85, 34.04, { dx: 14, dy: 18 }, { dx: 16, dy: 18 }, loc('曹操迎漢獻帝到許縣，借皇帝名義號令各地。', '曹操迎汉献帝到许县，借皇帝名义号令各地。', 'Cao Cao brought Emperor Xian to Xu and issued orders in the emperor’s name.'), { territoryId: 'zhongyuan' }),
    capital(MAP, 'guandu', 'cao', loc('官渡', '官渡', 'Guandu'), 114.01, 34.72, { dx: 14, dy: -12 }, { dx: 16, dy: -12 }, loc('200 年曹操與袁紹在官渡相持，曹軍夜襲烏巢糧倉。', '200 年曹操与袁绍在官渡相持，曹军夜袭乌巢粮仓。', 'In 200 Cao Cao and Yuan Shao faced each other at Guandu. Cao’s troops raided the Wuchao grain stores by night.'), { territoryId: 'zhongyuan' }),
    capital(MAP, 'yecheng', 'yuan', loc('鄴城', '邺城', 'Ye'), 114.51, 36.26, { dx: 14, dy: -10 }, { dx: 16, dy: -10 }, loc('鄴城是袁紹河北根據地的核心，後來也成為曹魏重鎮。', '邺城是袁绍河北根据地的核心，后来也成为曹魏重镇。', 'Ye was the core of Yuan Shao’s Hebei base and later a major Cao Wei centre.'), { territoryId: 'hebei' }),
    capital(MAP, 'chibi', 'sun', loc('赤壁', '赤壁', 'Red Cliffs'), 113.62, 29.87, { dx: -14, dy: 18 }, { dx: -16, dy: 18 }, loc('208 年孫權與劉備聯軍在赤壁火攻曹軍。', '208 年孙权与刘备联军在赤壁火攻曹军。', 'In 208 Sun Quan and Liu Bei used fire against Cao Cao’s fleet at Red Cliffs.'), { territoryId: 'jing' }),
    capital(MAP, 'chengdu', 'yi', loc('成都', '成都', 'Chengdu'), 104.07, 30.67, { dx: 12, dy: -14 }, { dx: 14, dy: -14 }, loc('成都是益州中心。劉備 214 年取益州後以此為根據地。', '成都是益州中心。刘备 214 年取益州后以此为根据地。', 'Chengdu was the centre of Yizhou and became Liu Bei’s base after he took the province in 214.'), { territoryId: 'yi' }),
    capital(MAP, 'jianye', 'sun', loc('建業', '建业', 'Jianye'), 118.79, 32.06, { dx: 14, dy: -12 }, { dx: 16, dy: -12 }, loc('孫權稱帝後都建業，即今天南京一帶。', '孙权称帝后都建业，即今天南京一带。', 'After taking the imperial title, Sun Quan ruled from Jianye, near modern Nanjing.'), { territoryId: 'jiangdong' }),
  ],
  phases: [
    {
      id: 'warlords',
      year: 190,
      yearLabel: loc('190–199 年', '190–199 年', '190–199'),
      stepLabel: loc('群雄割據', '群雄割据', 'Warlords'),
      fallen: null,
      label: loc('東漢末年群雄割據', '东汉末年群雄割据', 'Warlords after the late Eastern Han collapse'),
      summary: loc('董卓亂政後群雄並起。袁紹據河北，曹操迎漢獻帝都許，劉表據荊州，孫策、孫權據江東。', '董卓乱政后群雄并起。袁绍据河北，曹操迎汉献帝都许，刘表据荆州，孙策、孙权据江东。', 'After Dong Zhuo’s seizure of power, regional commanders rose. Yuan Shao held Hebei, Cao Cao brought Emperor Xian to Xu, Liu Biao held Jingzhou, and Sun Ce and Sun Quan held Jiangdong.'),
      keyTakeaway: loc('朝廷失去對地方軍隊的控制，統一要先看誰能整合北方。', '朝廷失去对地方军队的控制，统一要先看谁能整合北方。', 'The court lost control of regional armies. Reunification first depended on who could consolidate the north.'),
      ownership: { hebei: 'yuan', zhongyuan: 'cao', jing: 'liu-biao', yi: 'yi', jiangdong: 'sun', northwest: 'cao', 'qi-east': 'yuan' },
      arrows: [makeArrow('cao-to-xu', threePlaces.luoyang, threePlaces.xuchang, loc('迎帝都許', '迎帝都许', 'Emperor to Xu'), 26, { x: 44, y: -22 }, { x: 52, y: -24 }, 'migration')],
      highlightCapitals: ['luoyang', 'xuchang', 'yecheng', 'jianye'],
      relatedFigures: ['cao-cao', 'yuan-shao', 'sun-quan'],
      relatedComics: [],
    },
    {
      id: 'guandu',
      year: 200,
      yearLabel: loc('200 年', '200 年', '200'),
      stepLabel: loc('官渡之戰', '官渡之战', 'Guandu'),
      fallen: 'yuan',
      label: loc('官渡之戰', '官渡之战', 'Battle of Guandu'),
      summary: loc('200 年曹操在官渡以少勝多，夜襲烏巢糧倉，擊敗袁紹，逐步統一黃河流域。', '200 年曹操在官渡以少胜多，夜袭乌巢粮仓，击败袁绍，逐步统一黄河流域。', 'In 200 Cao Cao defeated Yuan Shao at Guandu despite smaller numbers, after a night raid on the Wuchao grain stores, and then consolidated the Yellow River basin.'),
      keyTakeaway: loc('官渡之後，曹操成為北方最強勢力，才有條件南下荊州。', '官渡之后，曹操成为北方最强势力，才有条件南下荆州。', 'After Guandu, Cao Cao was the strongest northern power and could later march into Jingzhou.'),
      ownership: { hebei: 'cao', zhongyuan: 'cao', jing: 'liu-biao', yi: 'yi', jiangdong: 'sun', northwest: 'cao', 'qi-east': 'cao' },
      arrows: [makeArrow('cao-guandu', threePlaces.xuchang, threePlaces.guandu, loc('官渡破袁', '官渡破袁', 'Victory at Guandu'), -20, { x: 64, y: 2 }, { x: 78, y: 2 }, 'campaign')],
      highlightCapitals: ['guandu', 'xuchang', 'yecheng'],
      relatedFigures: ['cao-cao', 'yuan-shao'],
      relatedComics: ['wuchao-night-raid'],
    },
    {
      id: 'red-cliffs',
      year: 208,
      yearLabel: loc('208 年', '208 年', '208'),
      stepLabel: loc('赤壁之戰', '赤壁之战', 'Red Cliffs'),
      fallen: 'liu-biao',
      label: loc('赤壁之戰', '赤壁之战', 'Battle of Red Cliffs'),
      summary: loc('曹操南下荊州。孫權與劉備聯軍在赤壁火攻曹軍，奠定南北分立格局。', '曹操南下荆州。孙权与刘备联军在赤壁火攻曹军，奠定南北分立格局。', 'Cao Cao marched into Jingzhou. Sun Quan and Liu Bei joined forces and used fire at Red Cliffs, setting the north–south division.'),
      keyTakeaway: loc('赤壁之敗讓南方勢力有時間壯大，短期內難以再由北方一舉統一。', '赤壁之败让南方势力有时间壯大，短期内难以再由北方一举统一。', 'Defeat at Red Cliffs gave the southern powers time to grow, so the north could not quickly reunify the realm.'),
      ownership: { hebei: 'cao', zhongyuan: 'cao', jing: 'cao', yi: 'yi', jiangdong: 'sun', northwest: 'cao', 'qi-east': 'cao' },
      arrows: [makeArrow('cao-south', threePlaces.xuchang, threePlaces.chibi, loc('南下赤壁', '南下赤壁', 'South to Red Cliffs'), -30, { x: 52, y: 6 }, { x: 74, y: 8 }, 'campaign')],
      highlightCapitals: ['chibi', 'jianye', 'xuchang'],
      relatedFigures: ['cao-cao', 'sun-quan', 'liu-bei', 'zhou-yu'],
      relatedComics: ['chibi-red-cliffs'],
    },
    {
      id: 'three-kingdoms',
      year: 220,
      yearLabel: loc('220–229 年', '220–229 年', '220–229'),
      stepLabel: loc('三國鼎立', '三国鼎立', 'Three Kingdoms'),
      fallen: null,
      label: loc('魏、蜀、吳三國鼎立', '魏、蜀、吴三国鼎立', 'Wei, Shu and Wu stand as three kingdoms'),
      summary: loc('220 年曹丕代漢建魏，221 年劉備建蜀漢，229 年孫權稱吳帝都建業，三國正式鼎立。', '220 年曹丕代汉建魏，221 年刘备建蜀汉，229 年孙权称吴帝都建业，三国正式鼎立。', 'Cao Pi replaced Han with Wei in 220. Liu Bei founded Shu Han in 221. Sun Quan took the imperial title of Wu at Jianye in 229. The three kingdoms then stood formally.'),
      keyTakeaway: loc('勢力範圍在赤壁後已經形成；稱帝則是其後十多年的事。', '势力范围在赤壁后已经形成；称帝则是其后十多年的事。', 'The territorial balance formed after Red Cliffs. The imperial titles came more than a decade later.'),
      ownership: { hebei: 'cao', zhongyuan: 'cao', jing: 'sun', yi: 'liu-bei', jiangdong: 'sun', northwest: 'cao', 'qi-east': 'cao' },
      arrows: [makeArrow('liu-chengdu', threePlaces.chibi, threePlaces.chengdu, loc('劉備據益州', '刘备据益州', 'Liu Bei to Yizhou'), 24, { x: -4, y: 24 }, { x: -6, y: 26 }, 'migration')],
      highlightCapitals: ['luoyang', 'chengdu', 'jianye'],
      relatedFigures: ['cao-pi', 'liu-bei', 'zhuge-liang', 'sun-quan'],
      relatedComics: [],
    },
    {
      id: 'western-jin',
      year: 280,
      yearLabel: loc('263–280 年', '263–280 年', '263–280'),
      stepLabel: loc('西晉統一', '西晋统一', 'Western Jin'),
      fallen: 'sun',
      label: loc('滅蜀代魏與西晉統一', '灭蜀代魏与西晋统一', 'Shu falls, Wei yields, Western Jin reunifies'),
      summary: loc('263 年魏滅蜀漢。司馬炎代魏建晉，傳統紀年多記 265 年。280 年西晉滅吳，結束東漢末年以來的長期分裂。', '263 年魏灭蜀汉。司马炎代魏建晋，传统纪年多记 265 年。280 年西晋灭吴，结束东汉末年以来的长期分裂。', 'Wei conquered Shu Han in 263. Sima Yan replaced Wei with Jin, usually dated 265 in traditional chronology. In 280 Western Jin conquered Wu and ended the long division that began at the end of Eastern Han.'),
      keyTakeaway: loc('西晉統一是短暫的。此後仍有八王之亂與南北分裂。', '西晋统一是短暂的。此后仍有八王之乱与南北分裂。', 'Western Jin’s unity was brief. The War of the Eight Princes and a new north–south division followed.'),
      ownership: { hebei: 'jin', zhongyuan: 'jin', jing: 'jin', yi: 'jin', jiangdong: 'jin', northwest: 'jin', 'qi-east': 'jin' },
      arrows: [makeArrow('jin-wu', threePlaces.luoyang, threePlaces.jianye, loc('滅吳統一', '灭吴统一', 'Wu falls; Jin unites'), -30, { x: 24, y: -22 }, { x: 34, y: -24 }, 'campaign')],
      highlightCapitals: ['luoyang', 'chengdu', 'jianye'],
      relatedFigures: ['emperor-wu-jin', 'zhuge-liang', 'sun-quan'],
      relatedComics: [],
    },
  ],
  unifiedLabel: (() => { const [x, y] = projectOn(MAP, 114.2, 31.2); return { x, y }; })(),
};
threeKingdoms.phases[2].keyTakeaway['zh-CN'] = '赤壁之败让南方势力有时间壮大，短期内难以再由北方一举统一。';

// ───────────────────────────────────────────────────────────────────────────
// 3. An Lushan Rebellion & late-Tang fanzhen (river/ridge-snapped, zero gap)
// ───────────────────────────────────────────────────────────────────────────
const AL_QL = ridgeSlice(MAP, 'qinling', [105.2, 34.38], [110.55, 33.42]);
const AL_P_NW_BS_W = projectOn(MAP, 103.5, 33.9);
const AL_P_QL_E = AL_QL[AL_QL.length - 1];
const AL_P_Y_N = snapOn(Y_FULL, 111.15, 39.4);
const AL_P_Y_NW = snapOn(Y_FULL, 110.52, 35.15);
const AL_P_Y_TG = snapOn(Y_FULL, 110.92, 34.63); // Hangu/eastern Tongguan gate
const AL_P_Y_HE_JH = snapOn(Y_FULL, 115.65, 36.15);
const AL_P_Y_BO = Y_FULL[Y_FULL.length - 1];
const AL_P_HU_HX = snapOn(HU_FULL, 114.95, 32.35);
const AL_P_HL_HX_JH = projectOn(MAP, 114.95, 33.55);
const AL_P_HN_XK = snapOn(HN_FULL, 114.3, 30.59);

const AL_NW_GZ = stitchSvg(projectPts(MAP, [[104.2, 35.4], [107.2, 35.8], [109.4, 35.5]]), [AL_P_Y_NW]);
const AL_NW_HE = sliceOn(Y_FULL, [111.15, 39.4], [110.52, 35.15]); // P_Y_N -> P_Y_NW
const AL_NW_BS = stitchSvg(projectPts(MAP, [[104.2, 35.4]]), [AL_P_NW_BS_W]);
const AL_GZ_BS = stitchSvg([AL_P_NW_BS_W], AL_QL);
const AL_GZ_HL = stitchSvg(sliceOn(Y_FULL, [110.52, 35.15], [110.92, 34.63]), [AL_P_QL_E]);
const AL_HE_HL = sliceOn(Y_FULL, [110.92, 34.63], [115.65, 36.15]);
const AL_HE_JH = sliceOn(Y_FULL, [115.65, 36.15], [118.52, 38.90]);
const AL_HL_HX = stitchSvg([AL_P_QL_E], projectPts(MAP, [[112.6, 33.6]]), [AL_P_HL_HX_JH]);
const AL_HL_JH = stitchSvg([AL_P_Y_HE_JH], projectPts(MAP, [[115.2, 34.9]]), [AL_P_HL_HX_JH]);
const AL_JX_RAW = extractGeoChain(ADM1, cnAdm('Jiangxi'), [114.3, 29.0], [114.0, 26.2], MAP, 2.0)
  .filter(([, y]) => y <= 638);
const AL_HX_JH = stitchSvg(
  [AL_P_HL_HX_JH],
  [AL_P_HU_HX],
  projectPts(MAP, [[115.2, 31.4]]),
  [AL_P_HN_XK],
  AL_JX_RAW,
  [[AL_JX_RAW[AL_JX_RAW.length - 1][0], 660]],
);
const AL_BS_RAW = extractGeoChain(ADM1, cnAdm('Chongqing'), [110.0, 31.8], [109.2, 28.4], MAP, 2.2)
  .filter(([, y]) => y <= 638);
const AL_BS_HX = stitchSvg(
  [AL_P_QL_E],
  AL_BS_RAW,
  [[AL_BS_RAW[AL_BS_RAW.length - 1][0], 660]],
);

const tangPlaces = {
  fanyang: xy(MAP, 116.40, 39.90),
  luoyang: xy(MAP, 112.45, 34.62),
  tongguan: xy(MAP, 110.24, 34.55),
  changan: xy(MAP, 108.94, 34.26),
  chengdu: xy(MAP, 104.07, 30.67),
  suiyang: xy(MAP, 115.65, 34.39),
  lingwu: xy(MAP, 106.33, 38.10),
  caizhou: xy(MAP, 114.36, 33.00),
};

const anLushan = {
  id: 'an-lushan-rebellion',
  grade: 's1',
  topicId: 'an-lushan-tang-decline',
  periodId: 'sui-tang',
  baseMapId: 'china-warring-states',
  homeFactionId: 'tang',
  balanceMode: 'conflict',
  balanceTitle: loc('勢力分布', '势力分布', 'Active forces'),
  title: loc('安史之亂與唐末藩鎮割據', '安史之乱与唐末藩镇割据', 'The An Lushan Rebellion and late-Tang fanzhen'),
  subtitle: loc('755–907 年｜由范陽起兵到朱溫篡唐', '755–907 年｜由范阳起兵到朱温篡唐', '755–907 · From the Fanyang rising to Zhu Wen’s replacement of Tang'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('唐', '唐', 'Tang'),
  unifiedNote: loc('唐亡：907 年朱溫取代唐朝。', '唐亡：907 年朱温取代唐朝。', 'Tang ends: Zhu Wen replaces the dynasty in 907.'),
  factions: [
    { id: 'tang', name: loc('唐', '唐', 'Tang'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'yan', name: loc('燕', '燕', 'Yan'), color: '#3d5a80', ink: '#fff8ee' },
    { id: 'fanzhen', name: loc('藩鎮', '藩镇', 'Fanzhen'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'huang', name: loc('黃巢', '黄巢', 'Huang Chao'), color: '#6a4d7a', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(MAP, 'hebei', 'tang', null, stitchSvg(
      [AL_P_Y_N],
      projectPts(MAP, [[110.6, 40.7], [112.8, 41.4], [116.8, 41.6], [120.8, 41.2], [122.4, 39.2], [120.0, 38.6]]),
      rev(AL_HE_JH),
      rev(AL_HE_HL),
      rev(sliceOn(Y_FULL, [110.52, 35.15], [110.92, 34.63])),
      rev(AL_NW_HE),
    ), [114.6, 38.0], loc('范陽在今天北京一帶。安祿山兼任范陽等三鎮節度使。亂後河北三鎮割據。', '范阳在今天北京一带。安禄山兼任范阳等三镇节度使。乱后河北三镇割据。', 'Fanyang lay near modern Beijing. An Lushan held Fanyang and two other commands. After the rebellion, three Hebei fanzhen remained autonomous.'), {
      name: loc('河北（范陽）', '河北（范阳）', 'Hebei (Fanyang)'),
      capitalId: 'fanyang',
    }),
    svgTerritory(MAP, 'heluo', 'tang', null, stitchSvg(
      AL_HE_HL,
      AL_HL_JH,
      rev(AL_HL_HX),
      rev(AL_GZ_HL),
      sliceOn(Y_FULL, [110.52, 35.15], [110.92, 34.63]),
    ), [114.6, 35.2], loc('洛陽是東都。叛軍先取洛陽，再西向潼關。', '洛阳是东都。叛军先取洛阳，再西向潼关。', 'Luoyang was the eastern capital. The rebels took it first, then moved west toward Tong Pass.'), {
      name: loc('河洛（洛陽）', '河洛（洛阳）', 'Heluo (Luoyang)'),
      capitalId: 'luoyang',
    }),
    svgTerritory(MAP, 'guanzhong', 'tang', null, stitchSvg(
      AL_NW_GZ,
      AL_GZ_HL,
      rev(AL_GZ_BS),
      rev(AL_NW_BS),
    ), [106.8, 34.1], loc('長安是西京。潼關失守後，長安失去東面屏障。', '长安是西京。潼关失守后，长安失去东面屏障。', 'Chang’an was the western capital. After Tong Pass fell, Chang’an lost its eastern shield.'), {
      name: loc('關中（長安）', '关中（长安）', 'Guanzhong (Chang’an)'),
      capitalId: 'changan',
    }),
    svgTerritory(MAP, 'northwest', 'tang', null, stitchSvg(
      projectPts(MAP, [[104.2, 35.4], [104.2, 38.2], [106.2, 40.3], [110.2, 40.4]]),
      AL_NW_HE,
      rev(AL_NW_GZ),
    ), [108.4, 38.8], loc('靈武在西北。756 年太子李亨在此即位為唐肅宗。', '灵武在西北。756 年太子李亨在此即位为唐肃宗。', 'Lingwu lay in the northwest. In 756 the crown prince Li Heng became Emperor Suzong there.'), {
      name: loc('西北（靈武）', '西北（灵武）', 'Northwest (Lingwu)'),
      capitalId: 'lingwu',
      labelEnLonLat: [109.1, 38.9],
    }),
    svgTerritory(MAP, 'bashu', 'tang', null, stitchSvg(
      AL_GZ_BS,
      AL_BS_HX,
      projectPts(MAP, [[105.6, 25.4], [103.5, 27.6], [103.2, 31.2]]),
    ), [106.5, 30.8], loc('玄宗逃離長安後西奔成都。', '玄宗逃离长安后西奔成都。', 'Xuanzong fled Chang’an and went west to Chengdu.'), {
      name: loc('巴蜀（成都）', '巴蜀（成都）', 'Ba-Shu (Chengdu)'),
      capitalId: 'chengdu',
    }),
    svgTerritory(MAP, 'jianghuai', 'tang', null, stitchSvg(
      rev(AL_HL_JH),
      AL_HE_JH,
      projectPts(MAP, [[120.2, 38.5], [122.4, 38.0], [124.2, 36.2], [124.2, 32.0], [123.6, 28.0], [122.2, 25.4]]),
      rev(AL_HX_JH),
    ), [118.4, 31.6], loc('江淮財賦與漕運是唐廷重要補給。張巡守睢陽，牽制叛軍南下。', '江淮财赋与漕运是唐廷重要补给。张巡守睢阳，牵制叛军南下。', 'Jiang-Huai taxes and canal transport supplied the Tang court. Zhang Xun’s defence of Suiyang blocked a rebel push south.'), {
      name: loc('江淮與山東', '江淮与山东', 'Jiang-Huai'),
      capitalId: 'suiyang',
    }),
    svgTerritory(MAP, 'huaixi', 'tang', null, stitchSvg(
      AL_HL_HX,
      AL_HX_JH,
      rev(AL_BS_HX),
    ), [112.6, 31.8], loc('蔡州是淮西節度使治所。817 年李愬雪夜入蔡州。', '蔡州是淮西节度使治所。817 年李愬雪夜入蔡州。', 'Caizhou was the Huaixi governor’s seat. In 817 Li Su entered the city on a snowy night.'), {
      name: loc('淮西（蔡州）', '淮西（蔡州）', 'Huaixi (Caizhou)'),
      capitalId: 'caizhou',
    }),
  ],
  capitals: [
    capital(MAP, 'fanyang', 'yan', loc('范陽', '范阳', 'Fanyang'), 116.40, 39.90, { dx: -14, dy: 18 }, { dx: -16, dy: 18 }, loc('安祿山於范陽起兵。范陽在今天北京一帶。', '安禄山于范阳起兵。范阳在今天北京一带。', 'An Lushan rose at Fanyang, near modern Beijing.'), { territoryId: 'hebei' }),
    capital(MAP, 'luoyang', 'tang', loc('洛陽', '洛阳', 'Luoyang'), 112.45, 34.62, { dx: 14, dy: -12 }, { dx: 16, dy: -12 }, loc('叛軍迅速渡河攻陷東都洛陽。', '叛军迅速渡河攻陷东都洛阳。', 'The rebels crossed the river and quickly took the eastern capital Luoyang.'), { territoryId: 'heluo' }),
    capital(MAP, 'tongguan', 'tang', loc('潼關', '潼关', 'Tong Pass'), 110.24, 34.55, { dx: 10, dy: -18 }, { dx: 12, dy: -18 }, loc('潼關夾在黃河與山地之間，扼守進入關中的要道。', '潼关夹在黄河与山地之间，扼守进入关中的要道。', 'Tong Pass stood between the Yellow River and the mountains, guarding the road into Guanzhong.'), { territoryId: 'guanzhong' }),
    capital(MAP, 'changan', 'tang', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: -14, dy: 18 }, { dx: -16, dy: 18 }, loc('756 年叛軍入長安，玄宗西奔。', '756 年叛军入长安，玄宗西奔。', 'In 756 the rebels entered Chang’an and Xuanzong fled west.'), { territoryId: 'guanzhong' }),
    capital(MAP, 'chengdu', 'tang', loc('成都', '成都', 'Chengdu'), 104.07, 30.67, { dx: 12, dy: -14 }, { dx: 14, dy: -14 }, loc('玄宗幸蜀，抵達成都。', '玄宗幸蜀，抵达成都。', 'Xuanzong reached Chengdu in Shu.'), { territoryId: 'bashu' }),
    capital(MAP, 'suiyang', 'tang', loc('睢陽', '睢阳', 'Suiyang'), 115.65, 34.39, { dx: 14, dy: 16 }, { dx: 16, dy: -14 }, loc('張巡死守睢陽，保全江淮財賦與漕運。', '张巡死守睢阳，保全江淮财赋与漕运。', 'Zhang Xun held Suiyang and protected Jiang-Huai revenue and canal transport.'), { territoryId: 'jianghuai' }),
    capital(MAP, 'lingwu', 'tang', loc('靈武', '灵武', 'Lingwu'), 106.33, 38.10, { dx: -12, dy: 18 }, { dx: -14, dy: 18 }, loc('太子李亨於靈武即位，是為唐肅宗。', '太子李亨于灵武即位，是为唐肃宗。', 'Crown prince Li Heng took the throne at Lingwu as Emperor Suzong.'), { territoryId: 'northwest' }),
    capital(MAP, 'caizhou', 'fanzhen', loc('蔡州', '蔡州', 'Caizhou'), 114.36, 33.00, { dx: -12, dy: 18 }, { dx: -14, dy: 18 }, loc('817 年李愬雪夜入蔡州，擒吳元濟。', '817 年李愬雪夜入蔡州，擒吴元济。', 'In 817 Li Su entered Caizhou on a snowy night and captured Wu Yuanji.'), { territoryId: 'huaixi' }),
  ],
  phases: [
    {
      id: 'fanyang-luoyang',
      year: 755,
      yearLabel: loc('755 年冬', '755 年冬', 'Winter 755'),
      stepLabel: loc('范陽起兵', '范阳起兵', 'Fanyang rising'),
      balanceNote: loc('安祿山於范陽起兵，叛軍「燕」勢力南下河洛。', '安禄山于范阳起兵，叛军“燕”势力南下河洛。', 'An Lushan rises at Fanyang; rebel Yan forces take Luoyang.'),
      fallen: null,
      label: loc('范陽起兵、南下破洛陽', '范阳起兵、南下破洛阳', 'Rising at Fanyang and the fall of Luoyang'),
      summary: loc('身兼范陽、平盧、河東三鎮節度使的安祿山於范陽起兵，迅速渡黃河攻陷東都洛陽。', '身兼范阳、平卢、河东三镇节度使的安禄山于范阳起兵，迅速渡黄河攻陷东都洛阳。', 'An Lushan, who held the Fanyang, Pinglu and Hedong commands, rose at Fanyang, crossed the Yellow River and quickly took the eastern capital Luoyang.'),
      keyTakeaway: loc('邊鎮精兵一旦內向，洛陽首當其衝。', '边镇精兵一旦内向，洛阳首当其冲。', 'Once frontier veterans turned inward, Luoyang was the first capital in their path.'),
      ownership: { hebei: 'yan', heluo: 'yan', guanzhong: 'tang', northwest: 'tang', bashu: 'tang', jianghuai: 'tang', huaixi: 'tang' },
      arrows: [makeArrow('fanyang-luoyang', tangPlaces.fanyang, tangPlaces.luoyang, loc('南下洛陽', '南下洛阳', 'South to Luoyang'), -24, { x: 48, y: 12 }, { x: 64, y: 14 }, 'campaign')],
      highlightCapitals: ['fanyang', 'luoyang'],
      relatedFigures: ['an-lushan', 'tang-xuanzong'],
      relatedComics: [],
    },
    {
      id: 'tongguan-changan',
      year: 756,
      yearLabel: loc('756 年夏', '756 年夏', 'Summer 756'),
      stepLabel: loc('潼關與幸蜀', '潼关与幸蜀', 'Flight to Shu'),
      balanceNote: loc('兩京相繼失守，唐室分兵靈武與成都。', '两京相继失守，唐室分兵灵武与成都。', 'Both capitals fall; the court splits between Lingwu and Chengdu.'),
      fallen: null,
      label: loc('潼關失守與玄宗幸蜀', '潼关失守与玄宗幸蜀', 'Tong Pass falls and Xuanzong flees to Shu'),
      summary: loc('756 年守潼關的哥舒翰奉命出關迎戰，兵敗後叛軍入長安。玄宗西奔成都，途經馬嵬驛。太子李亨於靈武即位為唐肅宗。', '756 年守潼关的哥舒翰奉命出关迎战，兵败后叛军入长安。玄宗西奔成都，途经马嵬驿。太子李亨于灵武即位为唐肃宗。', 'In 756 Geshu Han was ordered out of Tong Pass and defeated. The rebels entered Chang’an. Xuanzong fled west to Chengdu by way of Mawei. Crown prince Li Heng became Emperor Suzong at Lingwu.'),
      keyTakeaway: loc('潼關一失，長安便失去東面屏障；朝廷同時出現西奔與靈武即位兩條路線。', '潼关一失，长安便失去东面屏障；朝廷同时出现西奔与灵武即位两条路线。', 'Once Tong Pass fell, Chang’an lost its eastern shield. The court split between the flight to Shu and Suzong’s accession at Lingwu.'),
      ownership: { hebei: 'yan', heluo: 'yan', guanzhong: 'yan', northwest: 'tang', bashu: 'tang', jianghuai: 'tang', huaixi: 'tang' },
      arrows: [
        makeArrow('luoyang-changan', tangPlaces.luoyang, tangPlaces.changan, loc('破潼關入長安', '破潼关入长安', 'To Chang’an'), -24, { x: 8, y: 26 }, { x: 10, y: 28 }, 'campaign'),
        makeArrow('xuanzong-shu', tangPlaces.changan, tangPlaces.chengdu, loc('玄宗幸蜀', '玄宗幸蜀', 'Xuanzong to Shu'), 22, { x: -46, y: -12 }, { x: -54, y: -14 }, 'migration'),
        makeArrow('suzong-lingwu', tangPlaces.changan, tangPlaces.lingwu, loc('肅宗靈武即位', '肃宗灵武即位', 'Suzong at Lingwu'), -18, { x: -48, y: -6 }, { x: -58, y: -8 }, 'migration'),
      ],
      highlightCapitals: ['tongguan', 'changan', 'chengdu', 'lingwu'],
      relatedFigures: ['tang-xuanzong', 'an-lushan'],
      relatedComics: [],
    },
    {
      id: 'suiyang',
      year: 757,
      yearLabel: loc('757 年', '757 年', '757'),
      stepLabel: loc('睢陽保衛戰', '睢阳保卫战', 'Suiyang'),
      balanceNote: loc('張巡堅守睢陽，唐廷保有東南江淮補給線。', '张巡坚守睢阳，唐廷保有东南江淮补给线。', 'Suiyang holds, keeping Jiang-Huai taxes and grain flowing.'),
      fallen: null,
      label: loc('睢陽保衛戰守住江淮', '睢阳保卫战守住江淮', 'Suiyang holds the Jiang-Huai line'),
      summary: loc('張巡死守睢陽，牽制叛軍十個月，保全東南江淮財賦與漕運命脈。', '张巡死守睢阳，牵制叛军十个月，保全东南江淮财赋与漕运命脉。', 'Zhang Xun held Suiyang, tying the rebels down for ten months and protecting Jiang-Huai taxes and canal transport in the southeast.'),
      keyTakeaway: loc('守住江淮，唐廷才保有平亂所需的東南補給。', '守住江淮，唐廷才保有平乱所需的东南补给。', 'Holding Jiang-Huai kept the southeastern supplies the court needed to continue the war.'),
      ownership: { hebei: 'yan', heluo: 'yan', guanzhong: 'yan', northwest: 'tang', bashu: 'tang', jianghuai: 'tang', huaixi: 'tang' },
      arrows: [makeArrow('rebels-suiyang', tangPlaces.luoyang, tangPlaces.suiyang, loc('進逼睢陽', '进逼睢阳', 'Advance on Suiyang'), -18, { x: 24, y: -22 }, { x: 30, y: -24 }, 'campaign')],
      highlightCapitals: ['suiyang'],
      relatedFigures: ['zhang-xun'],
      relatedComics: [],
    },
    {
      id: 'recover-capitals',
      year: 757,
      yearLabel: loc('757–763 年', '757–763 年', '757–763'),
      stepLabel: loc('收復與藩鎮', '收复与藩镇', 'Fanzhen era'),
      balanceNote: loc('安史之亂平定，但河北與淮西形成藩鎮割據。', '安史之乱平定，但河北与淮西形成藩镇割据。', 'Yan falls, yet autonomous fanzhen stay in Hebei and Huaixi.'),
      fallen: 'yan',
      label: loc('收復兩京與河朔三鎮割據', '收复两京与河朔三镇割据', 'Capitals recovered; Hebei fanzhen remain'),
      summary: loc('郭子儀等借回紇兵收復長安、洛陽。763 年平亂，但朝廷姑息降將，形成河朔三鎮等藩鎮割據。', '郭子仪等借回纥兵收复长安、洛阳。763 年平乱，但朝廷姑息降将，形成河朔三镇等藩镇割据。', 'Guo Ziyi and other generals recovered Chang’an and Luoyang with Uyghur help. The war ended in 763, but the court left surrendered commanders in place, and fanzhen such as the three Hebei commands remained autonomous.'),
      keyTakeaway: loc('收復兩京不等於恢復中央對地方軍隊與賦稅的控制。', '收复两京不等于恢复中央对地方军队与赋税的控制。', 'Recovering the capitals did not restore central control of regional armies and taxes.'),
      ownership: { hebei: 'fanzhen', heluo: 'tang', guanzhong: 'tang', northwest: 'tang', bashu: 'tang', jianghuai: 'tang', huaixi: 'fanzhen' },
      arrows: [makeArrow('recover-changan', tangPlaces.lingwu, tangPlaces.changan, loc('收復長安', '收复长安', 'Recover Chang’an'), -20, { x: 42, y: -14 }, { x: 54, y: -16 }, 'campaign')],
      highlightCapitals: ['changan', 'luoyang', 'fanyang'],
      relatedFigures: ['guo-ziyi'],
      relatedComics: [],
    },
    {
      id: 'late-tang',
      year: 907,
      yearLabel: loc('817–907 年', '817–907 年', '817–907'),
      stepLabel: loc('黃巢與唐亡', '黄巢与唐亡', 'Huang Chao'),
      balanceNote: loc('元和克蔡州後再陷內憂，黃巢入關中重創唐室，907 年唐亡。', '元和克蔡州后再陷内忧，黄巢入关中重创唐室，907 年唐亡。', 'After Caizhou (817), Huang Chao strikes Chang’an; Tang ends in 907.'),
      fallen: 'tang',
      label: loc('元和中興、黃巢民變與唐亡', '元和中兴、黄巢民变与唐亡', 'Yuanhe revival, Huang Chao, and the fall of Tang'),
      summary: loc('唐憲宗時李愬雪夜入蔡州，朝廷短暫振作。其後藩鎮與宦官交困。875–884 年黃巢起義重創唐室。907 年朱溫篡唐。', '唐宪宗时李愬雪夜入蔡州，朝廷短暂振作。其后藩镇与宦官交困。875–884 年黄巢起义重创唐室。907 年朱温篡唐。', 'Under Emperor Xianzong, Li Su entered Caizhou on a snowy night and the court briefly recovered. Fanzhen and eunuchs then continued to weaken it. Huang Chao’s rising of 875–884 struck Tang hard. In 907 Zhu Wen replaced the dynasty.'),
      keyTakeaway: loc('一場勝仗可以收回蔡州，卻難以長期接管各地兵權與財政。', '一场胜仗可以收回蔡州，却难以长期接管各地兵权与财政。', 'A single victory could recover Caizhou, but lasting control of regional armies and revenue remained out of reach.'),
      ownership: { hebei: 'fanzhen', heluo: 'tang', guanzhong: 'huang', northwest: 'tang', bashu: 'tang', jianghuai: 'tang', huaixi: 'fanzhen' },
      arrows: [
        makeArrow('li-su-caizhou', tangPlaces.luoyang, tangPlaces.caizhou, loc('雪夜入蔡州', '雪夜入蔡州', 'Li Su to Caizhou'), 20, { x: 46, y: -6 }, { x: 58, y: -8 }, 'campaign'),
        makeWaypointArrow(MAP, 'huang-chao-west', [[117.6, 34.4], [116.2, 31.8], [112.8, 32.0], [110.2, 33.4], [108.94, 34.26]], loc('黃巢轉戰入長安', '黄巢转战入长安', 'Huang Chao to Chang’an'), 'campaign', {
          labelOffset: { x: 0, y: 20 },
          labelOffsetEn: { x: 0, y: 42 },
        }),
      ],
      highlightCapitals: ['caizhou', 'changan'],
      relatedFigures: ['li-su', 'huang-chao'],
      relatedComics: [],
    },
  ],
};

function writeSim(sim) {
  assertSimTopology(sim);
  const path = join(OUT_DIR, `${sim.id}.json`);
  writeFileSync(path, `${JSON.stringify(sim, null, 2)}\n`);
  console.log('Wrote', path);
}

writeSim(chuHan);
writeSim(threeKingdoms);
writeSim(anLushan);
