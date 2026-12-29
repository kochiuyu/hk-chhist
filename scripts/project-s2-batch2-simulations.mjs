#!/usr/bin/env node
/**
 * Project S2 Batch 2 (Units 2 & 3: Ming & Qing) atlas simulations:
 *   1. ming-founding-beijing (ming-autocracy, china)
 *   2. zheng-he-ming-frontiers (ming-rise-fall, eurasia-silk-road)
 *   3. qing-multiethnic-consolidation (qing-multiethnic, eurasia-silk-road)
 *   4. opium-wars-hong-kong-treaties (qing-external-internal, pearl-river-estuary)
 *   5. late-qing-reforms-network (late-qing-reforms, china)
 *
 * Uses exact Natural Earth 1:10m Albers projections via shared base maps and
 * river/ridge snapping. Usage: node scripts/project-s2-batch2-simulations.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  assertSimTopology,
  capital,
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
const OUT_DIR = join(ROOT, 'src/data/s2/simulations');
mkdirSync(OUT_DIR, { recursive: true });

const CHINA = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/china-base-map.json'), 'utf8'));
const EUR = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/eurasia-silk-road-base-map.json'), 'utf8'));
const ESTUARY = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/pearl-river-estuary-base-map.json'), 'utf8'));

const CHINA_DISC = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，分區邊界貼合黃河、淮河與秦嶺山脊，只顯示相對範圍與進軍方向，並非精確古界。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，分区边界贴合黄河、淮河与秦岭山脊，只显示相对范围与进军方向，并非精确古界。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Theatre zones follow river and ridge lines to show approximate extent and campaign directions, not precise ancient borders.',
);

const EUR_DISC = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，政區方塊與路線只標示相對位置與走向，並非精確古界或航線。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，政区方块与路线只标示相对位置与走向，并非精确古界或航线。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Region zones and routes show relative locations and directions, not precise ancient borders or sea lanes.',
);

const ESTUARY_DISC = loc(
  '此圖為歷史示意圖：海岸與西江按真實地理投影繪製。香港島、九龍南部及新界分區只標示條約所涉相對範圍，並非精確測繪界線。',
  '此图为历史示意图：海岸与西江按真实地理投影绘制。香港岛、九龙南部及新界分区只标示条约所涉相对范围，并非精确测绘界线。',
  'This schematic historical map uses a real geographic projection for coasts and the West River. Zones mark the approximate areas covered by Hong Kong’s three treaties, not surveyed boundaries.',
);

const Y_FULL = riverPolyline(CHINA, 'yellow-river', 1.1);
const HU_FULL = riverPolyline(CHINA, 'huai-river', 1.1);

const QL = ridgeSlice(CHINA, 'qinling', [106.20, 34.05], [110.55, 33.42]);
const QL_W = QL[0];
const QL_E = QL[QL.length - 1];
const HU_W = HU_FULL[0];
const HU_E = HU_FULL[HU_FULL.length - 1];

// ───────────────────────────────────────────────────────────────────────────
// 1. Red Turbans, Ming founding and the move to Beijing (CHINA, 1351–1421)
// ───────────────────────────────────────────────────────────────────────────
const M_Y_N = Y_FULL[nearestIdx(Y_FULL, projectOn(CHINA, 110.80, 38.80))];
const M_NW_TOP = projectOn(CHINA, 105.00, 41.60);
const M_NE_TOP = projectOn(CHINA, 120.50, 41.60);
const M_NE_S = projectOn(CHINA, 120.50, 38.80);
const M_W_MID = projectOn(CHINA, 104.20, 38.80);
const M_W_SW = projectOn(CHINA, 104.20, 34.05);
const M_SHU_QL_IDX = nearestIdx(QL, projectOn(CHINA, 109.50, 33.60));
const M_SHU_QL = QL[M_SHU_QL_IDX];
const M_COAST_N = projectPts(CHINA, [
  [118.85, 38.10], [122.40, 37.35], [120.55, 35.65], [119.35, 34.05],
]);
const M_COAST_S = projectPts(CHINA, [
  [119.65, 33.65], [121.65, 32.05], [122.10, 30.85], [121.20, 28.45], [119.80, 27.60],
]);
const M_WEST_S = projectOn(CHINA, 103.20, 27.60);
const M_MID_W_S = projectOn(CHINA, 109.50, 27.60);
const M_MID_E_S = projectOn(CHINA, 115.60, 27.60);

const mPlaces = {
  dadu: xy(CHINA, 116.40, 39.90),
  shanhaiguan: xy(CHINA, 119.75, 40.01),
  bianjing: xy(CHINA, 114.31, 34.79),
  wuchang: xy(CHINA, 114.30, 30.59),
  yingtian: xy(CHINA, 118.79, 32.06),
  pingjiang: xy(CHINA, 120.62, 31.30),
};

const mingFounding = {
  id: 'ming-founding-beijing',
  grade: 's2',
  topicId: 'ming-autocracy',
  periodId: 'ming',
  baseMapId: 'china-warring-states',
  showPasses: false,
  homeFactionId: 'ming',
  balanceMode: 'conflict',
  balanceTitle: loc('政權勢力', '政权势力', 'Competing powers'),
  title: loc('元末紅巾軍、明初統一與遷都北京', '元末红巾军、明初统一与迁都北京', 'Red Turbans, Ming founding and the move to Beijing'),
  subtitle: loc('公元 1351–1421 年｜從黃河決口起義、朱元璋建明到明成祖遷都北京', '公元 1351–1421 年｜从黄河决口起义、朱元璋建明到明成祖迁都北京', '1351–1421 · From Yellow River floods and Red Turbans to Ming’s founding and Beijing'),
  schematicDisclaimer: CHINA_DISC,
  openingLabel: loc('1351 年', '1351 年', '1351'),
  unifiedNote: loc('1368 年明軍入大都，1421 年明成祖遷都北京，靠近北方防線並由大運河北運南糧。', '1368 年明军入大都，1421 年明成祖迁都北京，靠近北方防线并由大运河北运南粮。', 'Ming took Dadu in 1368 and Yongle moved the capital to Beijing in 1421, supplied by the Grand Canal.'),
  factions: [
    { id: 'yuan', name: loc('元／北元', '元／北元', 'Yuan'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'ming', name: loc('明', '明', 'Ming'), color: '#7a2e24', ink: '#fff8ee' },
    { id: 'chen', name: loc('陳友諒', '陈友谅', 'Chen Youliang'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'zhang', name: loc('張士誠', '张士诚', 'Zhang Shicheng'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'rebels', name: loc('紅巾軍', '红巾军', 'Red Turbans'), color: '#b56e35', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      CHINA,
      'north-beijing',
      'yuan',
      1368,
      stitchSvg([M_NW_TOP, M_NE_TOP, M_NE_S, M_Y_N]),
      [113.10, 40.30],
      loc('元朝中央原在大都（今北京）。1368 年明軍北伐攻入大都，元廷北撤。', '元朝中央原在大都（今北京）。1368 年明军北伐攻入大都，元廷北撤。', 'Yuan governed from Dadu (Beijing) until Ming forces entered in 1368 and the court withdrew north.'),
      { name: loc('元大都北疆', '元大都北疆', 'North & Dadu'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'central-yellow',
      'rebels',
      1368,
      stitchSvg([M_W_MID, M_Y_N, M_NE_S], M_COAST_N, [HU_E], rev(HU_FULL), [QL_E], rev(QL), [QL_W, M_W_SW]),
      [119.10, 36.45],
      loc('黃河決口淹田，官府又徵民夫修河加重負擔，1351 年紅巾軍在多地起義。', '黄河决口淹田，官府又征民夫修河加重负担，1351 年红巾军在多地起义。', 'Yellow River floods and corvée repair levies deepened rural hardship, sparking the 1351 Red Turban uprisings.'),
      { name: loc('黃淮中原', '黄淮中原', 'Yellow–Huai'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'west-basin',
      'yuan',
      1371,
      stitchSvg([M_W_SW, QL_W], QL.slice(0, M_SHU_QL_IDX + 1), [M_MID_W_S, M_WEST_S]),
      [106.40, 31.30],
      loc('西部巴蜀與關西山川阻隔，明軍在平定東南與大都後逐步收復。', '西部巴蜀与关西山川阻隔，明军在平定东南与大都后逐步收复。', 'Western basins and passes were consolidated after Ming secured the southeast and Dadu.'),
      { name: loc('巴蜀關西', '巴蜀关西', 'West Basin'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'middle-yangzi',
      'chen',
      1364,
      stitchSvg([M_SHU_QL], QL.slice(M_SHU_QL_IDX), [QL_E, HU_W, M_MID_E_S, M_MID_W_S]),
      [110.20, 29.50],
      loc('長江中游武昌一帶原由陳友諒據守，朱元璋先擊敗陳友諒，解除西面威脅。', '长江中游武昌一带原由陈友谅据守，朱元璋先击败陈友谅，解除西面威胁。', 'Chen Youliang held the middle Yangzi around Wuchang; Zhu Yuanzhang defeated him first to secure the west.'),
      { name: loc('荊湖江西', '荆湖江西', 'Mid-Yangzi'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'jiangnan-yingtian',
      'ming',
      null,
      stitchSvg([HU_W], HU_FULL, [HU_E], M_COAST_S, [M_MID_E_S]),
      [119.80, 28.80],
      loc('長江下游糧食與人力豐足。朱元璋據應天（今南京）並擊敗張士誠後建明。', '长江下游粮食与人力丰足。朱元璋据应天（今南京）并击败张士诚后建明。', 'With lower Yangzi grain and manpower, Zhu Yuanzhang held Yingtian (Nanjing), defeated Zhang Shicheng, and founded Ming.'),
      { name: loc('江南應天', '江南应天', 'Lower Yangzi'), showLabel: true },
    ),
  ],
  capitals: [
    capital(CHINA, 'dadu', 'yuan', loc('大都／北京', '大都／北京', 'Dadu / Beijing'), 116.40, 39.90, { dx: -16, dy: 16 }, { dx: -18, dy: 18 }, loc('1368 年明軍入大都；1421 年明成祖遷都北京。', '1368 年明军入大都；1421 年明成祖迁都北京。', 'Yuan capital taken in 1368; Ming capital moved here in 1421.'), { territoryId: 'north-beijing', phases: [0, 2, 3, 4] }),
    capital(CHINA, 'shanhaiguan', 'yuan', loc('山海關', '山海关', 'Shanhaiguan'), 119.75, 40.01, { dx: 14, dy: 18 }, { dx: 14, dy: 20 }, loc('明代北部防線與東北出入要衝。', '明代北部防线与东北出入要冲。', 'Key pass linking the Beijing plain with Liaodong.'), { territoryId: 'north-beijing', phases: [2, 4] }),
    capital(CHINA, 'bianjing', 'rebels', loc('汴梁', '汴梁', 'Bianliang'), 114.31, 34.79, { dx: 18, dy: -12 }, { dx: 18, dy: -14 }, loc('黃河水災與紅巾軍活動要地。', '黄河水灾与红巾军活动要地。', 'Central Plain hub struck by Yellow River floods and uprisings.'), { territoryId: 'central-yellow', phases: [0, 2] }),
    capital(CHINA, 'wuchang', 'chen', loc('武昌', '武昌', 'Wuchang'), 114.30, 30.59, { dx: -18, dy: 16 }, { dx: -18, dy: 18 }, loc('陳友諒勢力在長江中游的重鎮。', '陈友谅势力在长江中游的重镇。', 'Chen Youliang’s middle Yangzi stronghold.'), { territoryId: 'middle-yangzi', phases: [1] }),
    capital(CHINA, 'yingtian', 'ming', loc('應天', '应天', 'Yingtian'), 118.79, 32.06, { dx: -18, dy: -14 }, { dx: -18, dy: -16 }, loc('1368 年朱元璋在應天（今南京）稱帝建明。', '1368 年朱元璋在应天（今南京）称帝建明。', 'Yingtian (modern Nanjing), first Ming capital founded in 1368.'), { territoryId: 'jiangnan-yingtian', phases: [0, 1, 2, 3, 4] }),
    capital(CHINA, 'pingjiang', 'zhang', loc('平江', '平江', 'Pingjiang'), 120.62, 31.30, { dx: -18, dy: 18 }, { dx: -18, dy: 20 }, loc('張士誠在江南的據點平江（今蘇州）。', '张士诚在江南的据点平江（今苏州）。', 'Zhang Shicheng’s stronghold at Pingjiang (modern Suzhou).'), { territoryId: 'jiangnan-yingtian', phases: [1] }),
  ],
  phases: [
    {
      id: 'red-turbans-1351',
      year: 1351,
      yearLabel: loc('1351 年', '1351 年', '1351'),
      stepLabel: loc('紅巾起義', '红巾起义', '1351 Revolts'),
      balanceNote: loc('黃河水災與徵夫修河加重賦役，1351 年紅巾軍在多地起兵。', '黄河水灾与征夫修河加重赋役，1351 年红巾军在多地起兵。', 'Yellow River floods and repair levies ignite the 1351 Red Turban uprisings.'),
      fallen: null,
      label: loc('1351 年黃河水災與紅巾軍起義', '1351 年黄河水灾与红巾军起义', 'Yellow River floods and Red Turbans (1351)'),
      summary: loc('元末黃河決口淹沒農田，農戶失收；官府又徵調民夫修河，賦役更重。1351 年頭裹紅巾的起義軍在多地起兵，元朝對中原與南方的控制迅速動搖。', '元末黄河决口淹没农田，农户失收；官府又征调民夫修河，赋役更重。1351 年头裹红巾的起义军在多地起兵，元朝对中原与南方的控制迅速动摇。', 'Repeated Yellow River floods ruined crops while corvée repair work added burdens. In 1351 Red Turban uprisings broke out across multiple regions, shaking Yuan control.'),
      keyTakeaway: loc('天災加上沉重賦役，往往迅速轉化為大規模動亂。', '天灾加上沉重赋役，往往迅速转化为大规模动乱。', 'Disaster compounded by heavy labour levies rapidly destabilised late Yuan rule.'),
      ownership: { 'north-beijing': 'yuan', 'central-yellow': 'rebels', 'west-basin': 'yuan', 'middle-yangzi': 'rebels', 'jiangnan-yingtian': 'rebels' },
      arrows: [
        makeArrow('bian-yingtian', mPlaces.bianjing, mPlaces.yingtian, loc('戰火南延', '战火南延', 'Spread south'), -22, null, null, 'campaign', { labelPos: { x: 604, y: 344 }, labelPosEn: { x: 608, y: 344 } }),
      ],
      highlightCapitals: ['dadu', 'bianjing', 'yingtian'],
      relatedFigures: ['zhu-yuanzhang'],
      relatedComics: [],
    },
    {
      id: 'defeat-rivals-1363',
      year: 1363,
      yearLabel: loc('1363–1367 年', '1363–1367 年', '1363–1367'),
      stepLabel: loc('逐個擊破', '逐个击破', '1363–1367'),
      balanceNote: loc('朱元璋據應天，先擊敗陳友諒再平張士誠，穩固長江下游。', '朱元璋据应天，先击败陈友谅再平张士诚，稳固长江下游。', 'From Yingtian, Zhu defeats Chen Youliang and then Zhang Shicheng.'),
      fallen: 'chen',
      label: loc('擊敗陳友諒與張士誠，穩固江南', '击败陈友谅与张士诚，稳固江南', 'Defeating Chen Youliang and Zhang Shicheng'),
      summary: loc('朱元璋佔領應天（今南京），以長江下游糧食和人力為後盾，先後擊敗據守武昌一帶的陳友諒與盤據平江（今蘇州）的張士誠，取得統一全國的財政與糧源基礎。', '朱元璋占领应天（今南京），以长江下游粮食和人力为后盾，先后击败据守武昌一带的陈友谅与盘据平江（今苏州）的张士诚，取得统一全国的财政与粮源基础。', 'Holding Yingtian, Zhu Yuanzhang drew on lower Yangzi grain and manpower to defeat Chen Youliang and then Zhang Shicheng at Pingjiang.'),
      keyTakeaway: loc('掌握江南糧倉與航運，令朱元璋在群雄競爭中佔據優勢。', '掌握江南粮仓与航运，令朱元璋在群雄竞争中占据优势。', 'Controlling Jiangnan’s food and river network powered Zhu’s rise over rival leaders.'),
      ownership: { 'north-beijing': 'yuan', 'central-yellow': 'rebels', 'west-basin': 'yuan', 'middle-yangzi': 'ming', 'jiangnan-yingtian': 'ming' },
      arrows: [
        makeArrow('yt-wuchang', mPlaces.yingtian, mPlaces.wuchang, loc('西破陳友諒', '西破陈友谅', 'Defeat Chen'), -20, null, null, 'campaign', { labelPos: { x: 564, y: 454 }, labelPosEn: { x: 560, y: 452 } }),
        makeArrow('yt-pingjiang', mPlaces.yingtian, mPlaces.pingjiang, loc('東滅張士誠', '东灭张士诚', 'Take Pingjiang'), 20, null, null, 'campaign', { labelPos: { x: 742, y: 416 }, labelPosEn: { x: 746, y: 414 } }),
      ],
      highlightCapitals: ['yingtian', 'wuchang', 'pingjiang'],
      relatedFigures: ['zhu-yuanzhang', 'zhang-shicheng'],
      relatedComics: [],
    },
    {
      id: 'found-ming-1368',
      year: 1368,
      yearLabel: loc('1368 年', '1368 年', '1368'),
      stepLabel: loc('建明入大都', '建明入大都', '1368 Ming'),
      balanceNote: loc('1368 年朱元璋在應天稱帝建明，同年明軍攻入大都，元廷北撤。', '1368 年朱元璋在应天称帝建明，同年明军攻入大都，元廷北撤。', 'Ming founded at Yingtian (1368); Xu Da enters Dadu as Yuan retreats north.'),
      fallen: 'yuan',
      label: loc('1368 年應天建明與北伐入大都', '1368 年应天建明与北伐入大都', 'Ming founded (1368) and northern campaign takes Dadu'),
      summary: loc('1368 年朱元璋在應天稱帝，建立明朝，年號洪武，是為明太祖。同年徐達率明軍北伐攻入大都，元廷退往塞北，結束元朝在中國內地的統治。', '1368 年朱元璋在应天称帝，建立明朝，年号洪武，是为明太祖。同年徐达率明军北伐攻入大都，元廷退往塞北，结束元朝在中国内地的统治。', 'In 1368 Zhu Yuanzhang founded the Ming dynasty at Yingtian (Hongwu era). That same year General Xu Da captured Dadu, pushing the Yuan court north.'),
      keyTakeaway: loc('明初先由南方建政，再派徐達北伐收復中原與大都。', '明初先由南方建政，再派徐达北伐收复中原与大都。', 'Ming first secured the south before launching Xu Da’s northern drive to Dadu.'),
      ownership: { 'north-beijing': 'ming', 'central-yellow': 'ming', 'west-basin': 'ming', 'middle-yangzi': 'ming', 'jiangnan-yingtian': 'ming' },
      arrows: [
        makeWaypointArrow(CHINA, 'yt-dadu-1368', [[118.79, 32.06], [114.31, 34.79], [116.40, 39.90]], loc('徐達北伐', '徐达北伐', 'Xu Da north'), 'campaign', { labelPos: { x: 562, y: 204 }, labelPosEn: { x: 566, y: 204 } }),
      ],
      highlightCapitals: ['yingtian', 'bianjing', 'dadu'],
      relatedFigures: ['zhu-yuanzhang', 'xu-da'],
      relatedComics: [],
    },
    {
      id: 'centralise-1380',
      year: 1380,
      yearLabel: loc('1380–1402 年', '1380–1402 年', '1380–1402'),
      stepLabel: loc('廢相集權', '废相集权', '1380–1402'),
      balanceNote: loc('1380 年廢丞相後六部直屬皇帝，其後經歷建文至永樂皇位更替。', '1380 年废丞相后六部直属皇帝，其后经历建文至永乐皇位更替。', 'Chancellor abolished (1380), followed by Jianwen-to-Yongle succession.'),
      fallen: null,
      label: loc('1380 年廢丞相與明初權力集中', '1380 年废丞相与明初权力集中', 'Abolishing the chancellery (1380) and early succession'),
      summary: loc('1380 年胡惟庸案後，明太祖廢除丞相，六部直接向皇帝負責，地方分設三司；另設錦衣衛偵查官民。太祖逝世後，鎮守北方的燕王朱棣與建文帝發生爭位，終成明成祖。', '1380 年胡惟庸案后，明太祖废除丞相，六部直接向皇帝负责，地方分设三司；另设锦衣卫侦查官民。太祖逝世后，镇守北方的燕王朱棣与建文帝发生争位，终成明成祖。', 'After the 1380 Hu Weiyong case, Hongwu abolished the chancellery so the Six Ministries reported directly to him. Following his death, Prince of Yan (later Yongle) succeeded Jianwen.'),
      keyTakeaway: loc('廢丞相強化皇權，也令皇帝須仰賴內閣票擬與日後宦官傳旨。', '废丞相强化皇权，也令皇帝须仰赖内阁票拟与日后宦官传旨。', 'Abolishing the chancellor centralised power while creating heavy paperwork for the throne.'),
      ownership: { 'north-beijing': 'ming', 'central-yellow': 'ming', 'west-basin': 'ming', 'middle-yangzi': 'ming', 'jiangnan-yingtian': 'ming' },
      arrows: [
        makeArrow('beijing-nanjing', mPlaces.dadu, mPlaces.yingtian, loc('燕王南下', '燕王南下', 'Yongle south'), -22, null, null, 'campaign', { labelPos: { x: 520, y: 184 }, labelPosEn: { x: 522, y: 184 } }),
      ],
      highlightCapitals: ['yingtian', 'dadu'],
      relatedFigures: ['zhu-yuanzhang', 'jianwen', 'yongle'],
      relatedComics: [],
    },
    {
      id: 'move-beijing-1421',
      year: 1421,
      yearLabel: loc('1421 年', '1421 年', '1421'),
      stepLabel: loc('遷都北京', '迁都北京', '1421 Beijing'),
      balanceNote: loc('1421 年遷都北京靠近北疆，南方糧米依靠大運河北運。', '1421 年迁都北京靠近北疆，南方粮米依靠大运河北运。', 'Capital moves to Beijing (1421), supplied by southern grain via the Grand Canal.'),
      fallen: null,
      label: loc('1421 年遷都北京與南北補給線', '1421 年迁都北京与南北补给线', 'Moving the capital to Beijing (1421)'),
      summary: loc('明成祖在永樂年間營建北京紫禁城，1421 年正式遷都。北京靠近北方長城防線，便於統籌邊防；但龐大京師人口所需糧食，須仰賴大運河從江南源源北運。', '明成祖在永乐年间营建北京紫禁城，1421 年正式迁都。北京靠近北方长城防线，便于统筹边防；但庞大京师人口所需粮食，须仰赖大运河从江南源源北运。', 'Emperor Yongle built Beijing’s Forbidden City and moved the capital north in 1421 to stay near the frontier—relying on the Grand Canal to bring grain from the south.'),
      keyTakeaway: loc('遷都北京使政治中心北移，而經濟重心仍在江南。', '迁都北京使政治中心北移，而经济重心仍在江南。', 'Moving north placed politics near the frontier while the economy remained southern.'),
      ownership: { 'north-beijing': 'ming', 'central-yellow': 'ming', 'west-basin': 'ming', 'middle-yangzi': 'ming', 'jiangnan-yingtian': 'ming' },
      arrows: [
        makeWaypointArrow(CHINA, 'canal-grain-north', [[118.79, 32.06], [119.14, 33.50], [116.50, 36.85], [116.40, 39.90]], loc('運河北運南糧', '运河北运南粮', 'Canal grain'), 'trade', { labelPos: { x: 644, y: 186 }, labelPosEn: { x: 648, y: 186 } }),
      ],
      highlightCapitals: ['dadu', 'shanhaiguan', 'yingtian'],
      relatedFigures: ['yongle'],
      relatedComics: [],
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// 2. Zheng He's voyages, Ming frontiers and late-Ming crises (EURASIA)
// ───────────────────────────────────────────────────────────────────────────
const zhPlaces = {
  nanjing: xy(EUR, 118.79, 32.06),
  beijing: xy(EUR, 116.40, 39.90),
  jiayuguan: xy(EUR, 98.22, 39.80),
  champa: xy(EUR, 108.33, 15.88),
  malacca: xy(EUR, 100.49, 5.65),
  calicut: xy(EUR, 75.78, 11.26),
  arabia: xy(EUR, 58.54, 23.61),
  yanan: xy(EUR, 109.49, 36.60),
  shenyang: xy(EUR, 123.43, 41.80),
};

const zhengHeFrontiers = {
  id: 'zheng-he-ming-frontiers',
  grade: 's2',
  topicId: 'ming-rise-fall',
  periodId: 'ming',
  baseMapId: 'eurasia-silk-road',
  showPasses: false,
  homeFactionId: 'ming',
  balanceMode: 'network',
  balanceTitle: loc('海防與邊局', '海防与边局', 'Sea & frontier'),
  title: loc('鄭和下西洋、明代邊防與晚明變局', '郑和下西洋、明代边防与晚明变局', 'Zheng He’s voyages, Ming frontiers and late-Ming crises'),
  subtitle: loc('公元 1405–1644 年｜從七下西洋與北修長城到遼餉民變與清兵入關', '公元 1405–1644 年｜从七下西洋与北修长城到辽饷民变与清兵入关', '1405–1644 · From Indian Ocean voyages and the Great Wall to Liaodong taxes and 1644'),
  schematicDisclaimer: EUR_DISC,
  openingLabel: loc('1405–1433 年', '1405–1433 年', '1405–1433'),
  unifiedNote: loc('1644 年李自成攻入北京、崇禎帝自縊，清軍隨後入關，明朝覆亡於內地。', '1644 年李自成攻入北京、崇祯帝自缢，清军随后入关，明朝覆亡于内地。', 'In 1644 Li Zicheng entered Beijing, Chongzhen died, and Qing troops passed Shanhaiguan.'),
  factions: [
    { id: 'ming', name: loc('明', '明', 'Ming'), color: '#7a2e24', ink: '#fff8ee' },
    { id: 'tributary', name: loc('西洋往來', '西洋往来', 'Indian Ocean'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'rebels', name: loc('民變軍', '民变军', 'Rebels'), color: '#b56e35', ink: '#fff8ee' },
    { id: 'qing', name: loc('後金／清', '后金／清', 'Qing'), color: '#5d5347', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      EUR,
      'ming-north',
      'ming',
      1644,
      projectPts(EUR, [[98.00, 41.50], [120.50, 41.50], [120.50, 34.50], [98.00, 34.50]]),
      [102.60, 35.20],
      loc('明朝在北部修築長城防禦蒙古騎兵，沿線九個重要防區合稱「九邊」。', '明朝在北部修筑长城防御蒙古骑兵，沿线九个重要防区合称“九边”。', 'Ming rebuilt northern walls from Liaodong to Jiayuguan, organised into Nine Garrisons.'),
      { name: loc('北京九邊', '北京九边', 'N. Ming'), showLabel: true },
    ),
    svgTerritory(
      EUR,
      'ming-south',
      'ming',
      null,
      projectPts(EUR, [[106.00, 33.00], [122.00, 33.00], [121.00, 21.50], [106.00, 21.50]]),
      [108.50, 25.00],
      loc('江南與東南沿海既支援遠航補給，亦面對倭患與晚明財政壓力。', '江南与东南沿海既支援远航补给，亦面对倭患与晚明财政压力。', 'Jiangnan and the southeast coast backed shipping, faced coastal raids, and anchored Ming revenues.'),
      { name: loc('江南沿海', '江南沿海', 'SE Coast'), showLabel: true },
    ),
    svgTerritory(
      EUR,
      'liaodong-frontier',
      'qing',
      null,
      projectPts(EUR, [[121.50, 46.50], [131.00, 46.50], [131.00, 40.50], [121.50, 40.50]]),
      [126.80, 45.40],
      loc('晚明女真在遼東崛起，明廷籌軍費加徵「遼餉」，加劇內地賦稅壓力。', '晚明女真在辽东崛起，明廷筹军费加征“辽饷”，加剧内地赋税压力。', 'Rising Jurchen power in Liaodong forced Ming to levy heavy “Liaodong surcharges” across China.'),
      { name: loc('遼東女真', '辽东女真', 'Liaodong'), showLabel: true },
    ),
    svgTerritory(
      EUR,
      'southeast-asia-hub',
      'tributary',
      null,
      projectPts(EUR, [[99.50, 16.00], [110.00, 16.00], [110.00, 4.80], [99.50, 4.80]]),
      [104.00, 9.80],
      loc('鄭和船隊經南海與東南亞往來，帶着詔書與禮物，各國使節回訪朝貢。', '郑和船队经南海与东南亚往来，带着诏书与礼物，各国使节回访朝贡。', 'Zheng He’s fleets crossed the South China Sea and Southeast Asia on tributary-diplomatic voyages.'),
      { name: loc('南洋航站', '南洋航站', 'SE Asia'), showLabel: true },
    ),
    svgTerritory(
      EUR,
      'indian-ocean-west',
      'tributary',
      null,
      projectPts(EUR, [[73.00, 17.50], [81.00, 17.50], [81.00, 7.50], [73.00, 7.50]]),
      [77.00, 14.50],
      loc('船隊穿越印度洋抵達南亞古里，部分分船遠達阿拉伯半島與東非沿岸。', '船队穿越印度洋抵达南亚古里，部分分船远达阿拉伯半岛与东非沿岸。', 'Ships crossed the Indian Ocean to Calicut, with detachments reaching Arabia and East Africa.'),
      { name: loc('印度洋西岸', '印度洋西岸', 'Indian Ocean'), showLabel: true },
    ),
  ],
  capitals: [
    capital(EUR, 'nanjing', 'ming', loc('南京', '南京', 'Nanjing'), 118.79, 32.06, { dx: -16, dy: 16 }, { dx: -18, dy: 16 }, loc('鄭和下西洋船隊重要出發與補給港。', '郑和下西洋船队重要出发与补给港。', 'Key staging area along the lower Yangzi for Zheng He’s fleets.'), { territoryId: 'ming-south', phases: [0, 2, 4] }),
    capital(EUR, 'beijing', 'ming', loc('北京', '北京', 'Beijing'), 116.40, 39.90, { dx: 20, dy: 18 }, { dx: 20, dy: 18 }, loc('1421 年起明朝都城，近靠北方長城防線。', '1421 年起明朝都城，近靠北方长城防线。', 'Ming capital from 1421, close to the northern wall.'), { territoryId: 'ming-north', phases: [1, 2, 4] }),
    capital(EUR, 'jiayuguan', 'ming', loc('嘉峪關', '嘉峪关', 'Jiayuguan'), 98.22, 39.80, { dx: -16, dy: -14 }, { dx: -18, dy: -16 }, loc('明長城西端重要關隘。', '明长城西端重要关隘。', 'Western terminus of the Ming Great Wall.'), { territoryId: 'ming-north', phases: [1] }),
    capital(EUR, 'champa', 'tributary', loc('占城', '占城', 'Champa'), 108.33, 15.88, { dx: -18, dy: -14 }, { dx: -18, dy: -16 }, loc('船隊途經東南亞的重要補給站。', '船队途经东南亚的重要补给站。', 'Major Southeast Asian stopover for Ming fleets.'), { territoryId: 'southeast-asia-hub', phases: [0] }),
    capital(EUR, 'malacca', 'tributary', loc('馬六甲方向', '马六甲方向', 'Malacca'), 100.49, 5.65, { dx: 16, dy: -14 }, { dx: 18, dy: -14 }, loc('連接南海與印度洋的海峽要衝。', '连接南海与印度洋的海峡要冲。', 'Strait linking the South China Sea and Indian Ocean.'), { territoryId: 'southeast-asia-hub', phases: [0] }),
    capital(EUR, 'calicut', 'tributary', loc('古里', '古里', 'Calicut'), 75.78, 11.26, { dx: -18, dy: 16 }, { dx: -18, dy: 18 }, loc('鄭和多次抵達的印度洋貿易港。', '郑和多次抵达的印度洋贸易港。', 'Indian Ocean hub visited repeatedly by Zheng He.'), { territoryId: 'indian-ocean-west', phases: [0] }),
    capital(EUR, 'arabia', 'tributary', loc('阿拉伯半島', '阿拉伯半岛', 'Arabia'), 58.54, 23.61, { dx: 16, dy: 14 }, { dx: 18, dy: 16 }, loc('部分船隻遠達阿拉伯半島，更遠可至東非。', '部分船只远达阿拉伯半岛，更远可至东非。', 'Detached squadrons reached Arabia and East Africa.'), { phases: [0] }),
    capital(EUR, 'yanan', 'rebels', loc('陝北', '陕北', 'Shaanbei'), 109.49, 36.60, { dx: 18, dy: 16 }, { dx: 18, dy: 16 }, loc('晚明連年災荒，農民起義在此一帶醞釀。', '晚明连年灾荒，农民起义在此一带酝酿。', 'Famine-struck northwest where late-Ming revolts grew.'), { territoryId: 'ming-north', phases: [3, 4] }),
    capital(EUR, 'shenyang', 'qing', loc('遼東方向', '辽东方向', 'Liaodong'), 123.43, 41.80, { dx: 16, dy: 14 }, { dx: 16, dy: 16 }, loc('後金／清在遼東崛起，迫使明朝大增軍費。', '后金／清在辽东崛起，迫使明朝大增军费。', 'Rise of Later Jin / Qing in Liaodong strained Ming finances.'), { territoryId: 'liaodong-frontier', phases: [3, 4] }),
  ],
  phases: [
    {
      id: 'zheng-he-1405',
      year: 1405,
      yearLabel: loc('1405–1433 年', '1405–1433 年', '1405–1433'),
      stepLabel: loc('七下西洋', '七下西洋', '1405–1433'),
      balanceNote: loc('鄭和率船隊七下西洋，經南海至印度洋、阿拉伯半島與東非。', '郑和率船队七下西洋，经南海至印度洋、阿拉伯半岛与东非。', 'Seven state voyages link Ming to Southeast Asia, Calicut, Arabia and East Africa.'),
      fallen: null,
      label: loc('鄭和七下西洋與朝貢貿易', '郑和七下西洋与朝贡贸易', 'Zheng He’s seven voyages and tributary trade'),
      summary: loc('1405–1433 年，明成祖與宣宗派鄭和七次遠航「西洋」（東南亞以西印度洋海域）。船隊攜詔書與禮物出發，各國使節回訪朝貢，隨行商人亦有交易；官辦停航後，民間海貿仍續。', '1405–1433 年，明成祖与宣宗派郑和七次远航“西洋”（东南亚以西印度洋海域）。船队携诏书与礼物出发，各国使节回访朝贡，随行商人亦有交易；官办停航后，民间海贸仍续。', 'From 1405 to 1433, Zheng He led seven voyages into the “Western Ocean” (Indian Ocean), combining diplomatic gifts, tributary missions and accompanying trade. Private maritime commerce continued after official voyages ended.'),
      keyTakeaway: loc('同一支船隊既承擔外交朝貢，也帶動沿線物產交流。', '同一支船队既承担外交朝贡，也带动沿线物产交流。', 'State fleets carried diplomacy and trade together across the Indian Ocean.'),
      ownership: { 'ming-north': 'ming', 'ming-south': 'ming', 'liaodong-frontier': 'ming', 'southeast-asia-hub': 'tributary', 'indian-ocean-west': 'tributary' },
      arrows: [
        makeWaypointArrow(EUR, 'zhenghe-route', [[118.79, 32.06], [108.33, 15.88], [100.49, 5.65], [75.78, 11.26], [58.54, 23.61]], loc('七下西洋示意', '七下西洋示意', 'Zheng He voyages'), 'sea', { labelPos: { x: 356, y: 444 }, labelPosEn: { x: 356, y: 446 } }),
      ],
      highlightCapitals: ['nanjing', 'champa', 'malacca', 'calicut', 'arabia'],
      relatedFigures: ['zheng-he', 'yongle'],
      relatedComics: [],
    },
    {
      id: 'great-wall-1421',
      year: 1421,
      yearLabel: loc('1421 年—15 世紀', '1421 年—15 世纪', '1421–15th c.'),
      stepLabel: loc('北疆九邊', '北疆九边', 'Great Wall'),
      balanceNote: loc('1421 年遷都北京，修築東至鴨綠江、西達嘉峪關的長城防線。', '1421 年迁都北京，修筑东至鸭绿江、西达嘉峪关的长城防线。', 'Capital at Beijing (1421) backed by the Great Wall and Nine Garrisons.'),
      fallen: null,
      label: loc('遷都北京與明長城「九邊」防線', '迁都北京与明长城“九边”防线', 'Beijing capital and the Nine Garrisons wall'),
      summary: loc('明成祖 1421 年遷都北京，近逼北方防線；明廷分段修築長城，東至鴨綠江、西達嘉峪關，藉烽火台與「九邊」駐軍防禦蒙古騎兵。土木堡之變後，于謙等人主持北京防務。', '明成祖 1421 年迁都北京，近逼北方防线；明廷分段修筑长城，东至鸭绿江、西达嘉峪关，藉烽火台与“九边”驻军防御蒙古骑兵。土木堡之变后，于谦等人主持北京防务。', 'Beijing (1421) anchored the northern wall stretching from the Yalu to Jiayuguan with beacon towers and Nine Garrisons. After Tumu, Yu Qian organised the capital’s defence.'),
      keyTakeaway: loc('修長城與設九邊，反映明代由遠洋進取逐步轉向北方防禦。', '修长城与设九边，反映明代由远洋进取逐步转向北方防御。', 'Ming’s security priorities shifted toward defending the northern frontier.'),
      ownership: { 'ming-north': 'ming', 'ming-south': 'ming', 'liaodong-frontier': 'ming', 'southeast-asia-hub': 'tributary', 'indian-ocean-west': 'tributary' },
      arrows: [
        makeWaypointArrow(EUR, 'ming-wall-line', [[98.22, 39.80], [108.50, 40.60], [116.40, 40.40], [122.00, 40.80]], loc('長城九邊', '长城九边', 'Great Wall'), 'campaign', { labelPos: { x: 544, y: 152 }, labelPosEn: { x: 546, y: 150 } }),
      ],
      highlightCapitals: ['beijing', 'jiayuguan'],
      relatedFigures: ['yongle', 'yu-qian'],
      relatedComics: [],
    },
    {
      id: 'coastal-ricci-1607',
      year: 1607,
      yearLabel: loc('16 世紀—1607 年', '16 世纪—1607 年', '16th c.–1607'),
      stepLabel: loc('海防西學', '海防西学', '16th c.–1607'),
      balanceNote: loc('戚繼光先守東南沿海再守北邊；利瑪竇與徐光啟 1607 年合譯《幾何原本》。', '戚继光先守东南沿海再守北边；利玛窦与徐光启 1607 年合译《几何原本》。', 'Qi Jiguang defends coast & wall; Ricci and Xu translate Elements (1607).'),
      fallen: null,
      label: loc('戚繼光海北聯防與利瑪竇西學東漸', '戚继光海北联防与利玛窦西学东渐', 'Qi Jiguang’s defence and Matteo Ricci’s translations'),
      summary: loc('明中後期一方面面對沿海倭患與北邊壓力，戚繼光先後駐守東南沿海與長城；另一方面耶穌會士利瑪竇來華，與士大夫徐光啟於 1607 年合譯《幾何原本》前六卷，開啟科技曆算合作。', '明中后期一方面面对沿海倭患与北边压力，戚继光先后驻守东南沿海与长城；另一方面耶稣会士利玛窦来华，与士大夫徐光启于 1607 年合译《几何原本》前六卷，开启科技历算合作。', 'As Qi Jiguang fought coastal raids and later guarded the Great Wall, Jesuit Matteo Ricci collaborated with Xu Guangqi to publish the Chinese Elements in 1607.'),
      keyTakeaway: loc('邊患與改革並行之際，明末仍出現中西數學與曆法交流。', '边患与改革并行之际，明末仍出现中西数学与历法交流。', 'Even amid military pressures, late Ming saw active scholarly exchange with Europe.'),
      ownership: { 'ming-north': 'ming', 'ming-south': 'ming', 'liaodong-frontier': 'qing', 'southeast-asia-hub': 'tributary', 'indian-ocean-west': 'tributary' },
      arrows: [
        makeArrow('coast-to-wall', zhPlaces.nanjing, zhPlaces.beijing, loc('海防轉北邊', '海防转北边', 'To north wall'), 22, null, null, 'migration', { labelPos: { x: 758, y: 228 }, labelPosEn: { x: 760, y: 228 } }),
      ],
      highlightCapitals: ['nanjing', 'beijing'],
      relatedFigures: ['qi-jiguang', 'matteo-ricci', 'zhang-juzheng'],
      relatedComics: [],
    },
    {
      id: 'liaoxiang-revolt-1630',
      year: 1630,
      yearLabel: loc('1618–1643 年', '1618–1643 年', '1618–1643'),
      stepLabel: loc('遼餉民變', '辽饷民变', '1618–1643'),
      balanceNote: loc('遼東戰事迫使朝廷加徵遼餉；陝北災荒加稅激發李自成等起義。', '辽东战事迫使朝廷加征辽饷；陕北灾荒加税激发李自成等起义。', 'Liaodong war taxes collide with Shaanbei famine to fuel peasant revolts.'),
      fallen: null,
      label: loc('遼東軍費加稅「遼餉」與陝北民變', '辽东军费加税“辽饷”与陕北民变', 'Liaodong surcharges and Shaanbei uprisings'),
      summary: loc('晚明黨爭內耗與供養皇族負擔沉重，又要籌錢在遼東作戰，遂加徵「遼餉」。陝北連年災荒，農民失收卻反遭加稅，李自成、張獻忠等起義迅速壯大；平亂再加稅令民怨更深。', '晚明党争内耗与供养皇族负担沉重，又要筹钱在辽东作战，遂加征“辽饷”。陕北连年灾荒，农民失收却反遭加税，李自成、张献忠等起义迅速壮大；平乱再加税令民怨更深。', 'Fighting in Liaodong pushed the court to add “Liaodong surcharges” on top of land tax. During severe Shaanbei famines, rising taxes drove peasants to Li Zicheng and Zhang Xianzhong.'),
      keyTakeaway: loc('邊境戰事加稅碰上災荒失收，形成愈加稅愈動亂的惡性循環。', '边境战事加税碰上灾荒失收，形成愈加税愈动乱的恶性循环。', 'War taxes amid famine fed a spiral of revolt and further taxation.'),
      ownership: { 'ming-north': 'rebels', 'ming-south': 'ming', 'liaodong-frontier': 'qing', 'southeast-asia-hub': 'tributary', 'indian-ocean-west': 'tributary' },
      arrows: [
        makeArrow('liaodong-press', zhPlaces.shenyang, zhPlaces.beijing, loc('遼東壓力', '辽东压力', 'Liaodong war'), -22, null, null, 'campaign', { labelPos: { x: 632, y: 120 }, labelPosEn: { x: 632, y: 118 } }),
        makeArrow('yanan-beijing', zhPlaces.yanan, zhPlaces.beijing, loc('民變東進', '民变东进', 'Rebels east'), -18, null, null, 'campaign', { labelPos: { x: 562, y: 188 }, labelPosEn: { x: 558, y: 188 } }),
      ],
      highlightCapitals: ['yanan', 'beijing', 'shenyang'],
      relatedFigures: ['zhang-juzheng'],
      relatedComics: [],
    },
    {
      id: 'beijing-1644',
      year: 1644,
      yearLabel: loc('1644 年', '1644 年', '1644'),
      stepLabel: loc('甲申變局', '甲申变局', '1644'),
      balanceNote: loc('1644 年李自成入北京，崇禎帝自縊；清軍隨即入關。', '1644 年李自成入北京，崇祯帝自缢；清军随即入关。', 'Li Zicheng enters Beijing (1644); Qing troops enter Shanhaiguan.'),
      fallen: 'rebels',
      label: loc('1644 年北京陷落與清軍入關', '1644 年北京陷落与清军入关', 'Fall of Beijing and Qing entry (1644)'),
      summary: loc('1644 年李自成攻入北京，崇禎帝自縊。明朝邊將吳三桂引清軍入山海關，擊敗李自成並佔領北京；南方仍有明朝宗室組成南明繼續抵抗。', '1644 年李自成攻入北京，崇祯帝自缢。明朝边将吴三桂引清军入山海关，击败李自成并占领北京；南方仍有明朝宗室组成南明继续抵抗。', 'In 1644 Li Zicheng entered Beijing and Chongzhen ended his life. Border general Wu Sangui opened Shanhaiguan to Qing forces, who took Beijing while Southern Ming resisted southward.'),
      keyTakeaway: loc('內亂先推翻明都北京，清軍再乘勢入關接掌北方。', '内乱先推翻明都北京，清军再乘势入关接掌北方。', 'Internal revolt felled Beijing before Qing troops entered to seize north China.'),
      ownership: { 'ming-north': 'qing', 'ming-south': 'ming', 'liaodong-frontier': 'qing', 'southeast-asia-hub': 'tributary', 'indian-ocean-west': 'tributary' },
      arrows: [
        makeArrow('qing-enter-1644', zhPlaces.shenyang, zhPlaces.beijing, loc('清軍入關', '清军入关', 'Qing entry'), -22, null, null, 'campaign', { labelPos: { x: 632, y: 120 }, labelPosEn: { x: 632, y: 118 } }),
        makeArrow('bj-south-1644', zhPlaces.beijing, zhPlaces.nanjing, loc('南明續抗', '南明续抗', 'To south'), 22, null, null, 'campaign', { labelPos: { x: 758, y: 228 }, labelPosEn: { x: 758, y: 228 } }),
      ],
      highlightCapitals: ['beijing', 'shenyang', 'nanjing'],
      relatedFigures: ['wu-sangui'],
      relatedComics: [],
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// 3. Early Qing unification, coastal evacuation and multi-ethnic frontiers (EUR)
// ───────────────────────────────────────────────────────────────────────────
const qmPlaces = {
  shenyang: xy(EUR, 123.43, 41.80),
  beijing: xy(EUR, 116.40, 39.90),
  xinan: xy(EUR, 114.17, 22.30),
  taiwan: xy(EUR, 120.20, 23.00),
  kunming: xy(EUR, 102.71, 25.04),
  lhasa: xy(EUR, 91.17, 29.65),
  ili: xy(EUR, 81.33, 43.92),
  heilongjiang: xy(EUR, 125.00, 47.00),
};

const qingMultiethnic = {
  id: 'qing-multiethnic-consolidation',
  grade: 's2',
  topicId: 'qing-multiethnic',
  periodId: 'qing',
  baseMapId: 'eurasia-silk-road',
  showPasses: false,
  homeFactionId: 'qing',
  balanceMode: 'conflict',
  balanceTitle: loc('疆域管治', '疆域管治', 'Frontier control'),
  title: loc('清初統一、遷界復界與多民族疆域鞏固', '清初统一、迁界复界与多民族疆域巩固', 'Early Qing unification, coastal evacuation and multi-ethnic frontiers'),
  subtitle: loc('公元 1644–1796 年｜由入關平藩、遷界復界與收台灣，到西藏新疆治理與白蓮教起義', '公元 1644–1796 年｜由入关平藩、迁界复界与收台湾，到西藏新疆治理与白莲教起义', '1644–1796 · From coastal evacuation and Taiwan to Tibet, Xinjiang and the White Lotus'),
  schematicDisclaimer: EUR_DISC,
  openingLabel: loc('1644 年', '1644 年', '1644'),
  unifiedNote: loc('康雍乾三朝鞏固多民族疆域，但乾隆後期人口劇增與貪污腐敗埋下中衰危機。', '康雍乾三朝巩固多民族疆域，但乾隆后期人口剧增与贪污腐败埋下中衰危机。', 'Kangxi, Yongzheng and Qianlong consolidated vast frontiers before late-Qianlong demographic and fiscal strains grew.'),
  factions: [
    { id: 'qing', name: loc('清', '清', 'Qing'), color: '#7a2e24', ink: '#fff8ee' },
    { id: 'mingzheng', name: loc('南明／鄭氏', '南明／郑氏', 'Zheng / S. Ming'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'feudatories', name: loc('三藩', '三藩', 'Feudatories'), color: '#b56e35', ink: '#fff8ee' },
    { id: 'frontier', name: loc('邊疆勢力', '边疆势力', 'Frontier'), color: '#6a4d7a', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      EUR,
      'northeast-qing',
      'qing',
      null,
      projectPts(EUR, [[113.00, 48.00], [128.00, 48.00], [128.00, 36.50], [113.00, 36.50]]),
      [115.20, 44.80],
      loc('滿洲興起於東北，1636 年皇太極改國號清，1644 年入關定都北京。1689 年中俄《尼布楚條約》劃定部分東北邊界。', '满洲兴起于东北，1636 年皇太极改国号清，1644 年入关定都北京。1689 年中俄《尼布楚条约》划定部分东北边界。', 'Qing arose in the northeast (1636), entered Beijing (1644), and set part of the northeast border in the 1689 Treaty of Nerchinsk.'),
      { name: loc('京畿東北', '京畿东北', 'NE & Beijing'), showLabel: true },
    ),
    svgTerritory(
      EUR,
      'south-coast',
      'mingzheng',
      1683,
      projectPts(EUR, [[110.00, 32.50], [122.50, 32.50], [122.50, 21.50], [110.00, 21.50]]),
      [114.40, 23.90],
      loc('1661 年遷界斷絕鄭氏補給，令今香港新安縣村民被迫離鄉；1669 年部分復界。1683 年施琅攻取澎湖後鄭氏投降。', '1661 年迁界断绝郑氏补给，令今香港新安县村民被迫离乡；1669 年部分复界。1683 年施琅攻取澎湖后郑氏投降。', 'The 1661 Coastal Evacuation displaced Xin’an (Hong Kong) villagers until partial return in 1669. Zheng forces in Taiwan submitted in 1683.'),
      { name: loc('東南台澎', '东南台澎', 'SE Coast'), showLabel: true },
    ),
    svgTerritory(
      EUR,
      'southwest-tusi',
      'feudatories',
      1681,
      projectPts(EUR, [[98.00, 29.50], [108.00, 29.50], [108.00, 22.00], [98.00, 22.00]]),
      [100.00, 22.60],
      loc('康熙平定三藩之亂後，清廷在西南逐步推行「改土歸流」，改派可調任官員。', '康熙平定三藩之乱后，清廷在西南逐步推行“改土归流”，改派可调任官员。', 'After crushing the Three Feudatories, Qing gradually replaced hereditary southwest chiefs with appointed officials (gaitu guiliu).'),
      { name: loc('雲貴西南', '云贵西南', 'Southwest'), showLabel: true },
    ),
    svgTerritory(
      EUR,
      'tibet-plateau',
      'frontier',
      1727,
      projectPts(EUR, [[79.00, 35.50], [96.00, 35.50], [96.00, 27.50], [79.00, 27.50]]),
      [85.20, 33.00],
      loc('清廷支持藏傳佛教並派駐藏大臣，後規定部分活佛轉世須經「金瓶掣籤」。', '清廷支持藏传佛教并派驻藏大臣，后规定部分活佛转世须经“金瓶掣签”。', 'Qing stationed ambans in Tibet and later instituted Golden Urn selection for major reincarnations.'),
      { name: loc('西藏', '西藏', 'Tibet'), showLabel: true },
    ),
    svgTerritory(
      EUR,
      'xinjiang-ili',
      'frontier',
      1759,
      projectPts(EUR, [[74.00, 45.50], [95.00, 45.50], [95.00, 37.00], [74.00, 37.00]]),
      [78.50, 39.80],
      loc('乾隆擊敗準噶爾與大小和卓勢力後，設伊犁將軍管理新疆軍政。', '乾隆击败准噶尔与大小和卓势力后，设伊犁将军管理新疆军政。', 'After defeating the Dzungars and Khojas, Qianlong appointed the General of Ili to oversee Xinjiang.'),
      { name: loc('新疆伊犁', '新疆伊犁', 'Xinjiang'), showLabel: true },
    ),
  ],
  capitals: [
    capital(EUR, 'shenyang', 'qing', loc('盛京', '盛京', 'Shengjing'), 123.43, 41.80, { dx: 16, dy: 12 }, { dx: 18, dy: 12 }, loc('清朝入關前都城盛京（今瀋陽）。', '清朝入关前都城盛京（今沈阳）。', 'Pre-1644 Qing capital Shengjing (modern Shenyang).'), { territoryId: 'northeast-qing', phases: [0, 2] }),
    capital(EUR, 'beijing', 'qing', loc('北京', '北京', 'Beijing'), 116.40, 39.90, { dx: -18, dy: 14 }, { dx: -18, dy: 16 }, loc('清朝入關後都城北京，雍正設軍機處。', '清朝入关后都城北京，雍正设军机处。', 'Qing capital from 1644; Yongzheng created the Grand Council here.'), { territoryId: 'northeast-qing', phases: [0, 2, 3, 4] }),
    capital(EUR, 'heilongjiang', 'qing', loc('東北邊界', '东北边界', 'NE Border'), 125.00, 47.00, { dx: -18, dy: -12 }, { dx: -18, dy: -12 }, loc('1689 年《尼布楚條約》劃定部分東北邊界。', '1689 年《尼布楚条约》划定部分东北边界。', 'Direction of the 1689 Treaty of Nerchinsk boundary.'), { territoryId: 'northeast-qing', phases: [2] }),
    capital(EUR, 'xinan', 'mingzheng', loc('新安／香港', '新安／香港', 'Xin’an / HK'), 114.17, 22.30, { dx: -18, dy: 18 }, { dx: -18, dy: 20 }, loc('1661 年遷界波及今香港一帶的新安縣，1669 年部分復界。', '1661 年迁界波及今香港一带的新安县，1669 年部分复界。', 'Xin’an (modern Hong Kong), evacuated in 1661 and reopened in 1669.'), { territoryId: 'south-coast', phases: [1] }),
    capital(EUR, 'taiwan', 'mingzheng', loc('台灣／澎湖', '台湾／澎湖', 'Taiwan'), 120.20, 23.00, { dx: 16, dy: 14 }, { dx: 18, dy: 16 }, loc('1683 年施琅攻取澎湖，鄭氏在台灣投降。', '1683 年施琅攻取澎湖，郑氏在台湾投降。', 'After Shi Lang took Penghu, Zheng forces surrendered Taiwan in 1683.'), { territoryId: 'south-coast', phases: [1, 2] }),
    capital(EUR, 'kunming', 'feudatories', loc('雲南', '云南', 'Yunnan'), 102.71, 25.04, { dx: -16, dy: -14 }, { dx: -16, dy: -14 }, loc('吳三桂等三藩據點及日後改土歸流重點區域。', '吴三桂等三藩据点及日后改土归流重点区域。', 'Base of Wu Sangui and later gaitu guiliu reforms.'), { territoryId: 'southwest-tusi', phases: [2, 3] }),
    capital(EUR, 'lhasa', 'frontier', loc('拉薩', '拉萨', 'Lhasa'), 91.17, 29.65, { dx: 16, dy: -12 }, { dx: 18, dy: -14 }, loc('駐藏大臣與金瓶掣籤制度所在。', '驻藏大臣与金瓶掣签制度所在。', 'Seat of the Qing amban in Tibet.'), { territoryId: 'tibet-plateau', phases: [3] }),
    capital(EUR, 'ili', 'frontier', loc('伊犁', '伊犁', 'Ili'), 81.33, 43.92, { dx: -16, dy: -12 }, { dx: -16, dy: -14 }, loc('乾隆設伊犁將軍管理新疆軍政。', '乾隆设伊犁将军管理新疆军政。', 'Seat of the General of Ili managing Xinjiang.'), { territoryId: 'xinjiang-ili', phases: [3] }),
  ],
  phases: [
    {
      id: 'qing-1644',
      year: 1644,
      yearLabel: loc('1644 年', '1644 年', '1644'),
      stepLabel: loc('入關建政', '入关建政', '1644 Entry'),
      balanceNote: loc('清軍入山海關佔北京，南方仍有南明與鄭氏等勢力抗清。', '清军入山海关占北京，南方仍有南明与郑氏等势力抗清。', 'Qing takes Beijing in 1644 while Southern Ming and Zheng hold the south.'),
      fallen: null,
      label: loc('1644 年清軍入關與南方抗清', '1644 年清军入关与南方抗清', 'Qing enters Beijing (1644) and southern resistance'),
      summary: loc('努爾哈赤統一女真各部，皇太極 1636 年改國號清。1644 年清軍入山海關入北京，但南方尚有南明與鄭氏政權抵抗，並倚重吳三桂等降將平定南方。', '努尔哈赤统一女真各部，皇太极 1636 年改国号清。1644 年清军入山海关入北京，但南方尚有南明与郑氏政权抵抗，并倚重吴三桂等降将平定南方。', 'After Hong Taiji named the dynasty Qing (1636), Qing entered Beijing in 1644 and relied partly on former Ming generals like Wu Sangui against southern resistance.'),
      keyTakeaway: loc('1644 年入關不等於全國已穩，統一南方歷經數十年。', '1644 年入关不等于全国已稳，统一南方历经数十年。', 'Taking Beijing in 1644 marked the start, not end, of Qing consolidation.'),
      ownership: { 'northeast-qing': 'qing', 'south-coast': 'mingzheng', 'southwest-tusi': 'feudatories', 'tibet-plateau': 'frontier', 'xinjiang-ili': 'frontier' },
      arrows: [
        makeArrow('sy-bj-1644', qmPlaces.shenyang, qmPlaces.beijing, loc('入關定都', '入关定都', 'To Beijing'), -22, null, null, 'campaign', { labelPos: { x: 752, y: 184 }, labelPosEn: { x: 754, y: 184 } }),
      ],
      highlightCapitals: ['shenyang', 'beijing'],
      relatedFigures: ['kangxi', 'wu-sangui'],
      relatedComics: [],
    },
    {
      id: 'coastal-evac-1661',
      year: 1661,
      yearLabel: loc('1661–1669 年', '1661–1669 年', '1661–1669'),
      stepLabel: loc('遷界復界', '迁界复界', '1661–1669'),
      balanceNote: loc('1661 年遷界斷絕鄭氏沿岸補給，新安縣（今香港）被迫遷離；1669 年部分復界。', '1661 年迁界断绝郑氏沿岸补给，新安县（今香港）被迫迁离；1669 年部分复界。', 'Coastal Evacuation (1661) impacts Xin’an (Hong Kong); partial return in 1669.'),
      fallen: null,
      label: loc('1661 年遷界與 1669 年復界（新安／香港）', '1661 年迁界与 1669 年复界（新安／香港）', 'Coastal Evacuation (1661) and Return (1669)'),
      summary: loc('為截斷鄭氏海上補給，清廷 1661 年命令沿海居民內遷，嚴禁越界。今香港屬新安縣，大批村民失地離鄉、漁業受阻。1669 年廣東部分准許復界（展界），但村落多年才逐步恢復。', '为截断郑氏海上补给，清廷 1661 年命令沿海居民内迁，严禁越界。今香港属新安县，大批村民失地离乡、渔业受阻。1669 年广东部分准许复界（展界），但村落多年才逐步恢复。', 'To cut Zheng supply lines, Qing ordered the 1661 Coastal Evacuation, emptying Xin’an (modern Hong Kong). Partial return began in 1669, though recovery took years.'),
      keyTakeaway: loc('遷界直接把全國戰略拉進香港本地鄉村生活。', '迁界直接把全国战略拉进香港本地乡村生活。', 'Imperial maritime strategy directly reshaped Hong Kong’s local villages.'),
      ownership: { 'northeast-qing': 'qing', 'south-coast': 'mingzheng', 'southwest-tusi': 'feudatories', 'tibet-plateau': 'frontier', 'xinjiang-ili': 'frontier' },
      arrows: [
        makeArrow('hk-taiwan-block', qmPlaces.xinan, qmPlaces.taiwan, loc('切斷補給', '切断补给', 'Cut supply'), 20, null, null, 'sea', { labelPos: { x: 694, y: 422 }, labelPosEn: { x: 698, y: 422 } }),
      ],
      highlightCapitals: ['xinan', 'taiwan'],
      relatedFigures: ['kangxi'],
      relatedComics: [],
    },
    {
      id: 'taiwan-nerchinsk-1689',
      year: 1689,
      yearLabel: loc('1673–1689 年', '1673–1689 年', '1673–1689'),
      stepLabel: loc('平藩收台', '平藩收台', '1673–1689'),
      balanceNote: loc('康熙平三藩（1681）、施琅取澎湖後鄭氏投降（1683），並簽《尼布楚條約》（1689）。', '康熙平三藩（1681）、施琅取澎湖后郑氏投降（1683），并签《尼布楚条约》（1689）。', 'Three Feudatories crushed, Taiwan annexed (1683), Nerchinsk signed (1689).'),
      fallen: 'mingzheng',
      label: loc('平定三藩、收服台灣與《尼布楚條約》', '平定三藩、收服台湾与《尼布楚条约》', 'Three Feudatories, Taiwan (1683) and Nerchinsk (1689)'),
      summary: loc('康熙平定吳三桂等三藩之亂；1683 年福建水師提督施琅攻取澎湖，台灣鄭氏投降。1689 年清朝與俄國訂立《尼布楚條約》，劃定部分東北邊界。', '康熙平定吴三桂等三藩之乱；1683 年福建水师提督施琅攻取澎湖，台湾郑氏投降。1689 年清朝与俄国订立《尼布楚条约》，划定部分东北边界。', 'Kangxi suppressed the Three Feudatories, Shi Lang secured Penghu and Taiwan submitted in 1683, and the 1689 Treaty of Nerchinsk set part of the northeast border with Russia.'),
      keyTakeaway: loc('1680 年代內亂與海防危機消除，奠定清初盛世基礎。', '1680 年代内乱与海防危机消除，奠定清初盛世基础。', 'Resolving southern revolts, Taiwan and the northeast border ushered in early Qing stability.'),
      ownership: { 'northeast-qing': 'qing', 'south-coast': 'qing', 'southwest-tusi': 'qing', 'tibet-plateau': 'frontier', 'xinjiang-ili': 'frontier' },
      arrows: [
        makeArrow('bj-kunming', qmPlaces.beijing, qmPlaces.kunming, loc('平定三藩', '平定三藩', 'End feudatories'), -22, null, null, 'campaign', { labelPos: { x: 526, y: 238 }, labelPosEn: { x: 526, y: 238 } }),
        makeArrow('bj-ne', qmPlaces.beijing, qmPlaces.heilongjiang, loc('尼布楚條約', '尼布楚条约', 'Nerchinsk 1689'), -20, null, null, 'trade', { labelPos: { x: 748, y: 122 }, labelPosEn: { x: 752, y: 124 } }),
      ],
      highlightCapitals: ['beijing', 'kunming', 'taiwan', 'heilongjiang'],
      relatedFigures: ['kangxi', 'wu-sangui', 'shi-lang'],
      relatedComics: [],
    },
    {
      id: 'tibet-xinjiang-1759',
      year: 1759,
      yearLabel: loc('1720s–1759 年', '1720s–1759 年', '1720s–1759'),
      stepLabel: loc('鞏固邊疆', '巩固边疆', 'Frontiers'),
      balanceNote: loc('雍乾時期設軍機處，並治理西藏、新疆（伊犁將軍）與西南改土歸流。', '雍乾时期设军机处，并治理西藏、新疆（伊犁将军）与西南改土归流。', 'Grand Council, Tibet amban, General of Ili and southwest gaitu guiliu.'),
      fallen: 'frontier',
      label: loc('西南改土歸流、西藏駐藏大臣與新疆伊犁將軍', '西南改土归流、西藏驻藏大臣与新疆伊犁将军', 'Tibet, Xinjiang and southwest consolidation'),
      summary: loc('雍正設軍機處迅速處理機密軍務，並在西南推行改土歸流。西藏設駐藏大臣及後來的金瓶掣籤；乾隆擊敗準噶爾與大小和卓，設伊犁將軍管轄新疆，奠定多民族統一國家格局。', '雍正设军机处迅速处理机密军务，并在西南推行改土归流。西藏设驻藏大臣及后来的金瓶掣签；乾隆击败准噶尔与大小和卓，设伊犁将军管辖新疆，奠定多民族统一国家格局。', 'Yongzheng set up the Grand Council and expanded gaitu guiliu; Qing posted ambans in Tibet, while Qianlong defeated the Dzungars and Khojas and established the General of Ili.'),
      keyTakeaway: loc('清廷針對內地、蒙古、西藏、新疆與西南採用差異化制度。', '清廷针对内地、蒙古、西藏、新疆与西南采用差异化制度。', 'Qing paired central control with regionally tailored governance systems.'),
      ownership: { 'northeast-qing': 'qing', 'south-coast': 'qing', 'southwest-tusi': 'qing', 'tibet-plateau': 'qing', 'xinjiang-ili': 'qing' },
      arrows: [
        makeArrow('bj-ili', qmPlaces.beijing, qmPlaces.ili, loc('伊犁將軍', '伊犁将军', 'Ili General'), -24, null, null, 'campaign', { labelPos: { x: 500, y: 122 }, labelPosEn: { x: 500, y: 120 } }),
        makeArrow('bj-lhasa', qmPlaces.beijing, qmPlaces.lhasa, loc('駐藏大臣', '驻藏大臣', 'Tibet amban'), -18, null, null, 'trade', { labelPos: { x: 508, y: 274 }, labelPosEn: { x: 510, y: 272 } }),
      ],
      highlightCapitals: ['beijing', 'ili', 'lhasa', 'kunming'],
      relatedFigures: ['yongzheng', 'qianlong'],
      relatedComics: [],
    },
    {
      id: 'white-lotus-1796',
      year: 1796,
      yearLabel: loc('1796 年', '1796 年', '1796'),
      stepLabel: loc('盛極轉衰', '盛极转衰', '1796 Decline'),
      balanceNote: loc('人口激增、耕地有限與貪污加重民怨，1796 年川楚爆發白蓮教起義。', '人口激增、耕地有限与贪污加重民怨，1796 年川楚爆发白莲教起义。', 'Population pressure and corruption trigger the 1796 White Lotus Rebellion.'),
      fallen: null,
      label: loc('1796 年白蓮教起義與清代中衰', '1796 年白莲教起义与清代中衰', 'White Lotus Rebellion (1796) and mid-Qing strain'),
      summary: loc('乾隆後期人口劇增而耕地擴展緩慢，加上和珅等官員貪污及額外苛稅，民怨日深。1796 年川楚等地爆發白蓮教起義，清廷耗費多年與巨額軍費才平定，國庫日益吃緊。', '乾隆后期人口剧增而耕地扩展缓慢，加上和珅等官员贪污及额外苛税，民怨日深。1796 年川楚等地爆发白莲教起义，清廷耗费多年与巨额军费才平定，国库日益吃紧。', 'Rapid population growth outpaced farmland while corruption (Heshen) and extra fees stoked anger. Suppressing the 1796 White Lotus Rebellion drained the Qing treasury.'),
      keyTakeaway: loc('人口壓力、吏治敗壞與軍費消耗互相疊加，標誌清朝盛極轉衰。', '人口压力、吏治败坏与军费消耗互相叠加，标志清朝盛极转衰。', 'Demographic strain, corruption and costly warfare turned prosperity into mid-Qing decline.'),
      ownership: { 'northeast-qing': 'qing', 'south-coast': 'qing', 'southwest-tusi': 'qing', 'tibet-plateau': 'qing', 'xinjiang-ili': 'qing' },
      arrows: [
        makeArrow('sw-to-bj', qmPlaces.kunming, qmPlaces.beijing, loc('川楚耗財', '川楚耗财', 'Revolt drain'), 22, null, null, 'migration', { labelPos: { x: 526, y: 238 }, labelPosEn: { x: 526, y: 238 } }),
      ],
      highlightCapitals: ['beijing', 'kunming'],
      relatedFigures: ['qianlong'],
      relatedComics: [],
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// 4. Humen opium destruction and Hong Kong's three treaties (ESTUARY)
// ───────────────────────────────────────────────────────────────────────────
const opPlaces = {
  guangzhou: xy(ESTUARY, 113.26, 23.13),
  humen: xy(ESTUARY, 113.66, 22.74),
  shenzhen: xy(ESTUARY, 114.12, 22.52),
  kowloon: xy(ESTUARY, 114.17, 22.33),
  hkIsland: xy(ESTUARY, 114.17, 22.28),
};

const opiumTreaties = {
  id: 'opium-wars-hong-kong-treaties',
  grade: 's2',
  topicId: 'qing-external-internal',
  periodId: 'qing',
  baseMapId: 'pearl-river-estuary',
  showPasses: false,
  homeFactionId: 'qing',
  balanceMode: 'conflict',
  balanceTitle: loc('條約地域', '条约地域', 'Treaty status'),
  title: loc('虎門銷煙與香港三份條約的地域變遷', '虎门销烟与香港三份条约的地域变迁', 'Humen opium destruction and Hong Kong’s three treaties'),
  subtitle: loc('公元 1839–1898 年｜從虎門銷煙、1842 割讓香港島、1860 割讓九龍南部到 1898 租借新界', '公元 1839–1898 年｜从虎门销烟、1842 割让香港岛、1860 割让九龙南部到 1898 租借新界', '1839–1898 · From Humen to Hong Kong Island (1842), Kowloon (1860) and the New Territories (1898)'),
  schematicDisclaimer: ESTUARY_DISC,
  openingLabel: loc('1839 年', '1839 年', '1839'),
  unifiedNote: loc('分清「割讓」（無歸還期限）與「租借」（1898 年新界訂明九十九年）。', '分清“割让”（无归还期限）与“租借”（1898 年新界订明九十九年）。', 'Distinguish cession (no return date: 1842 & 1860) from lease (99-year term: 1898 New Territories).'),
  factions: [
    { id: 'qing', name: loc('清朝管治', '清朝管治', 'Qing rule'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'britain-ceded', name: loc('英國割讓', '英国割让', 'Ceded (no term)'), color: '#7a2e24', ink: '#fff8ee' },
    { id: 'britain-leased', name: loc('英國租借', '英国租借', 'Leased (99 yrs)'), color: '#b56e35', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      ESTUARY,
      'guangzhou-west',
      'qing',
      null,
      projectPts(ESTUARY, [
        [112.05, 23.86], [113.52, 23.86], [113.50, 22.72], [112.05, 22.72],
      ]),
      [112.78, 23.24],
      loc('清廷原規定西方海商主要在廣州貿易；1839 年林則徐在虎門銷煙。', '清廷原规定西方海商主要在广州贸易；1839 年林则徐在虎门销烟。', 'Western merchants were largely restricted to Canton before Lin Zexu destroyed opium at Humen in 1839.'),
      { name: loc('廣州與虎門', '广州与虎门', 'Canton & Humen'), showLabel: true },
    ),
    svgTerritory(
      ESTUARY,
      'guangdong-north',
      'qing',
      null,
      projectPts(ESTUARY, [
        [113.52, 23.86], [115.05, 23.86], [115.05, 22.56], [113.52, 22.56],
      ]),
      [114.35, 23.30],
      loc('深圳河以北一帶在三份條約後仍由清廷管治。', '深圳河以北一带在三份条约后仍由清廷管治。', 'Territory north of the Shenzhen River remained under Qing administration.'),
      { name: loc('廣東腹地', '广东腹地', 'Guangdong inland'), showLabel: true },
    ),
    svgTerritory(
      ESTUARY,
      'new-territories',
      'qing',
      1898,
      projectPts(ESTUARY, [
        [113.86, 22.56], [114.65, 22.56], [114.65, 22.345], [113.86, 22.345],
      ]),
      [114.42, 22.46],
      loc('1898 年《展拓香港界址專條》租借界限街以北至深圳河及附近島嶼，期限九十九年。', '1898 年《展拓香港界址专条》租借界限街以北至深圳河及附近岛屿，期限九十九年。', 'The 1898 Convention leased the New Territories (Boundary Street to Shenzhen River and islands) for 99 years.'),
      { name: loc('新界', '新界', 'New Territories'), showLabel: true },
    ),
    svgTerritory(
      ESTUARY,
      'kowloon-south',
      'qing',
      1860,
      projectPts(ESTUARY, [
        [114.11, 22.345], [114.29, 22.345], [114.29, 22.30], [114.11, 22.30],
      ]),
      [114.68, 22.14],
      loc('1860 年中英《北京條約》割讓九龍半島界限街以南及昂船洲，無歸還期限。', '1860 年中英《北京条约》割让九龙半岛界限街以南及昂船洲，无归还期限。', 'The 1860 Convention of Beijing ceded Kowloon south of Boundary Street and Stonecutters Island with no return date.'),
      { name: loc('九龍南部', '九龙南部', 'Kowloon S.'), showLabel: false },
    ),
    svgTerritory(
      ESTUARY,
      'hk-island',
      'qing',
      1842,
      projectPts(ESTUARY, [
        [114.10, 22.30], [114.30, 22.30], [114.30, 22.18], [114.10, 22.18],
      ]),
      [114.68, 22.14],
      loc('1842 年中英《南京條約》割讓香港島給英國，無歸還期限。', '1842 年中英《南京条约》割让香港岛给英国，无归还期限。', 'The 1842 Treaty of Nanjing ceded Hong Kong Island to Britain with no return date.'),
      { name: loc('香港島', '香港岛', 'HK Island'), showLabel: false },
    ),
  ],
  capitals: [
    capital(ESTUARY, 'guangzhou', 'qing', loc('廣州', '广州', 'Guangzhou'), 113.26, 23.13, { dx: 18, dy: -16 }, { dx: 18, dy: -18 }, loc('清代一口通商時期西方海商主要貿易港口。', '清代一口通商时期西方海商主要贸易港口。', 'Principal port open to Western sea traders before 1842.'), { territoryId: 'guangzhou-west', phases: [0, 1] }),
    capital(ESTUARY, 'humen', 'qing', loc('虎門', '虎门', 'Humen'), 113.66, 22.74, { dx: 22, dy: 10 }, { dx: 24, dy: 10 }, loc('1839 年林則徐銷毀收繳鴉片之地。', '1839 年林则徐销毁收缴鸦片之地。', 'Site of Lin Zexu’s 1839 opium destruction.'), { territoryId: 'guangdong-north', phases: [0, 1] }),
    capital(ESTUARY, 'shenzhen', 'qing', loc('深圳河／新界', '深圳河／新界', 'Shenzhen R. / NT'), 114.12, 22.52, { dx: -20, dy: -14 }, { dx: -22, dy: -16 }, loc('1898 年租借新界北界（租期九十九年）。', '1898 年租借新界北界（租期九十九年）。', 'Northern boundary of the 1898 99-year New Territories lease.'), { territoryId: 'new-territories', phases: [2, 4] }),
    capital(ESTUARY, 'kowloon', 'qing', loc('九龍南部', '九龙南部', 'Kowloon S.'), 114.17, 22.33, { dx: 22, dy: -16 }, { dx: 24, dy: -18 }, loc('1860 年《北京條約》割讓界限街以南及昂船洲。', '1860 年《北京条约》割让界限街以南及昂船洲。', 'Ceded under the 1860 Convention of Beijing.'), { territoryId: 'kowloon-south', phases: [2, 4] }),
    capital(ESTUARY, 'hkIsland', 'qing', loc('香港島', '香港岛', 'HK Island'), 114.17, 22.28, { dx: 20, dy: 26 }, { dx: 22, dy: 26 }, loc('1842 年《南京條約》割讓香港島。', '1842 年《南京条约》割让香港岛。', 'Ceded under the 1842 Treaty of Nanjing.'), { territoryId: 'hk-island', phases: [1, 2, 3, 4] }),
  ],
  phases: [
    {
      id: 'humen-1839',
      year: 1839,
      yearLabel: loc('1839 年', '1839 年', '1839'),
      stepLabel: loc('虎門銷煙', '虎门销烟', '1839 Humen'),
      balanceNote: loc('廣州貿易受限且鴉片走私導致白銀外流，1839 年林則徐在虎門銷煙。', '广州贸易受限且鸦片走私导致白银外流，1839 年林则徐在虎门销烟。', 'Opium smuggling drained silver; Lin Zexu destroyed seized opium at Humen (1839).'),
      fallen: null,
      label: loc('1839 年虎門銷煙與鴉片衝突', '1839 年虎门销烟与鸦片冲突', 'Humen opium destruction (1839)'),
      summary: loc('清廷曾限定西方海商主要在廣州貿易。英商等走私鴉片害人並令白銀外流，1839 年林則徐在虎門銷毀收繳的鴉片，英國隨即於 1840 年派兵發動第一次鴉片戰爭。', '清廷曾限定西方海商主要在广州贸易。英商等走私鸦片害人并令白银外流，1839 年林则徐在虎门销毁收缴的鸦片，英国随即于 1840 年派兵发动第一次鸦片战争。', 'Opium smuggled from India harmed health and drained silver. After Lin Zexu destroyed confiscated opium at Humen in 1839, Britain launched the First Opium War in 1840.'),
      keyTakeaway: loc('鴉片戰爭源於貿易擴張要求與禁煙衝突，改變了清廷對外與香港格局。', '鸦片战争源于贸易扩张要求与禁烟冲突，改变了清廷对外与香港格局。', 'Trade demands and the opium crackdown triggered war and transformed Hong Kong.'),
      ownership: { 'guangzhou-west': 'qing', 'guangdong-north': 'qing', 'new-territories': 'qing', 'kowloon-south': 'qing', 'hk-island': 'qing' },
      arrows: [
        makeArrow('gz-humen', opPlaces.guangzhou, opPlaces.humen, loc('禁煙銷煙', '禁烟销烟', 'Seized opium'), -22, null, null, 'campaign', { labelPos: { x: 488, y: 194 }, labelPosEn: { x: 492, y: 192 } }),
      ],
      highlightCapitals: ['guangzhou', 'humen'],
      relatedFigures: ['lin-zexu'],
      relatedComics: [],
    },
    {
      id: 'nanjing-1842',
      year: 1842,
      yearLabel: loc('1840–1842 年', '1840–1842 年', '1840–1842'),
      stepLabel: loc('南京條約', '南京条约', '1842 Nanjing'),
      balanceNote: loc('1842 年《南京條約》割讓香港島（無期），並開放五口通商。', '1842 年《南京条约》割让香港岛（无期），并开放五口通商。', 'Treaty of Nanjing (1842) cedes Hong Kong Island with no return date.'),
      fallen: null,
      label: loc('1842 年《南京條約》：割讓香港島', '1842 年《南京条约》：割让香港岛', 'Treaty of Nanjing (1842): Hong Kong Island ceded'),
      summary: loc('清軍在第一次鴉片戰爭戰敗，陳化成等人在吳淞陣亡。1842 年《南京條約》要求清廷賠款、開放廣州廈門福州寧波上海五口通商，並把香港島「割讓」給英國（沒有訂明歸還期限）。', '清军在第一次鸦片战争战败，陈化成等人在吴淞阵亡。1842 年《南京条约》要求清廷赔款、开放广州厦门福州宁波上海五口通商，并把香港岛“割让”给英国（没有订明归还期限）。', 'After defeat in the First Opium War, the 1842 Treaty of Nanjing imposed indemnities, opened five treaty ports, and ceded Hong Kong Island to Britain with no return term.'),
      keyTakeaway: loc('「割讓」指主權轉讓且未訂期限，與 1898 年「租借」不同。', '“割让”指主权转让且未订期限，与 1898 年“租借”不同。', 'Cession carried no return term, unlike the 1898 lease.'),
      ownership: { 'guangzhou-west': 'qing', 'guangdong-north': 'qing', 'new-territories': 'qing', 'kowloon-south': 'qing', 'hk-island': 'britain-ceded' },
      arrows: [
        makeArrow('sea-to-hk', [428, 560], opPlaces.hkIsland, loc('英艦北逼', '英舰北逼', 'British fleet'), -22, null, null, 'sea', { labelPos: { x: 526, y: 500 }, labelPosEn: { x: 526, y: 498 } }),
      ],
      highlightCapitals: ['hkIsland', 'humen'],
      relatedFigures: ['lin-zexu', 'chen-huacheng'],
      relatedComics: [],
    },
    {
      id: 'beijing-1860',
      year: 1860,
      yearLabel: loc('1856–1860 年', '1856–1860 年', '1856–1860'),
      stepLabel: loc('北京條約', '北京条约', '1860 Beijing'),
      balanceNote: loc('1860 年《北京條約》割讓界限街以南九龍與昂船洲；新界仍屬清廷。', '1860 年《北京条约》割让界限街以南九龙与昂船洲；新界仍属清廷。', 'Convention of Beijing (1860) cedes Kowloon South; New Territories stay Qing.'),
      fallen: null,
      label: loc('1860 年《北京條約》：割讓九龍南部', '1860 年《北京条约》：割让九龙南部', 'Convention of Beijing (1860): Kowloon South ceded'),
      summary: loc('第二次鴉片戰爭中英法聯軍攻至北京並焚毀圓明園。1860 年中英《北京條約》把九龍半島界限街以南及昂船洲「割讓」給英國，此時界限街以北的新界仍由清廷管治。', '第二次鸦片战争中英法联军攻至北京并焚毁圆明园。1860 年中英《北京条约》把九龙半岛界限街以南及昂船洲“割让”给英国，此时界限街以北的新界仍由清廷管治。', 'During the Second Opium War, Anglo-French troops burned the Yuanmingyuan. The 1860 Convention of Beijing ceded Kowloon south of Boundary Street and Stonecutters Island; the New Territories remained Qing.'),
      keyTakeaway: loc('1860 年只涵蓋界限街以南，切勿把新界混入《北京條約》。', '1860 年只涵盖界限街以南，切勿把新界混入《北京条约》。', '1860 covered only south of Boundary Street—not the New Territories.'),
      ownership: { 'guangzhou-west': 'qing', 'guangdong-north': 'qing', 'new-territories': 'qing', 'kowloon-south': 'britain-ceded', 'hk-island': 'britain-ceded' },
      arrows: [
        makeArrow('hk-to-kowloon', opPlaces.hkIsland, opPlaces.kowloon, loc('擴至界限街', '扩至界限街', 'To Kowloon S.'), -26, null, null, 'campaign', { labelPos: { x: 562, y: 444 }, labelPosEn: { x: 556, y: 446 } }),
      ],
      highlightCapitals: ['hkIsland', 'kowloon', 'shenzhen'],
      relatedFigures: ['lin-zexu', 'zeng-guofan'],
      relatedComics: [],
    },
    {
      id: 'taiping-jiawu-1895',
      year: 1895,
      yearLabel: loc('1851–1895 年', '1851–1895 年', '1851–1895'),
      stepLabel: loc('內憂與甲午', '内忧与甲午', '1851–1895'),
      balanceNote: loc('太平天國（1851–64）令地方督撫權重；甲午（1894–95）後列強爭租港灣與勢力範圍。', '太平天国（1851–64）令地方督抚权重；甲午（1894–95）后列强争租港湾与势力范围。', 'Taiping raised regional governors; Jiawu (1894–95) triggered the Scramble for Concessions.'),
      fallen: null,
      label: loc('太平天國、甲午戰敗與列強劃勢力範圍', '太平天国、甲午战败与列强划势力范围', 'Taiping, Jiawu War (1895) and spheres of influence'),
      summary: loc('太平天國（1851–1864）重創南方，清廷倚靠曾國藩湘軍與李鴻章淮軍平亂，督撫權力上升。1894–1895 年甲午戰爭敗後簽《馬關條約》，列強爭相租借港灣、劃分勢力範圍，亦引發英國擴展香港防衞的要求。', '太平天国（1851–1864）重创南方，清廷倚靠曾国藩湘军与李鸿章淮军平乱，督抚权力上升。1894–1895 年甲午战争败后签《马关条约》，列强争相租借港湾、划分势力范围，亦引发英国扩展香港防卫的要求。', 'Suppressing Taiping elevated Xiang/Huai army leaders like Zeng Guofan and Li Hongzhang. Defeat in the 1894–95 Jiawu War spurred foreign powers to lease ports and carve spheres of influence.'),
      keyTakeaway: loc('甲午戰敗後列強競相租借港灣，正是 1898 年新界租約的直接背景。', '甲午战败后列强竞相租借港湾，正是 1898 年新界租约的直接背景。', 'Post-1895 port leases set the direct stage for Britain’s 1898 New Territories lease.'),
      ownership: { 'guangzhou-west': 'qing', 'guangdong-north': 'qing', 'new-territories': 'qing', 'kowloon-south': 'britain-ceded', 'hk-island': 'britain-ceded' },
      arrows: [
        makeArrow('coast-pressure', [750, 512], opPlaces.hkIsland, loc('列強爭港', '列强争港', 'Port pressure'), 20, null, null, 'sea', { labelPos: { x: 744, y: 536 }, labelPosEn: { x: 744, y: 536 } }),
      ],
      highlightCapitals: ['hkIsland'],
      relatedFigures: ['hong-xiuquan', 'zeng-guofan', 'li-hongzhang', 'deng-shichang'],
      relatedComics: [],
    },
    {
      id: 'nt-lease-1898',
      year: 1898,
      yearLabel: loc('1898–1901 年', '1898–1901 年', '1898–1901'),
      stepLabel: loc('展拓新界', '展拓新界', '1898 Lease'),
      balanceNote: loc('1898 年租借新界九十九年；其後 1901 年《辛丑條約》令清廷財政與京畿防務受制。', '1898 年租借新界九十九年；其后 1901 年《辛丑条约》令清廷财政与京畿防务受制。', '1898 New Territories 99-year lease, followed by the 1901 Boxer Protocol.'),
      fallen: null,
      label: loc('1898 年《展拓香港界址專條》：租借新界', '1898 年《展拓香港界址专条》：租借新界', '1898 Convention: 99-year lease of the New Territories'),
      summary: loc('為加強香港防衞，英國 1898 年逼簽《展拓香港界址專條》，租借界限街以北至深圳河及附近島嶼，期限九十九年。不久 1900 年義和團與八國聯軍後，1901 年《辛丑條約》更要巨額賠款並准外國駐軍京師沿線。', '为加强香港防卫，英国 1898 年逼签《展拓香港界址专条》，租借界限街以北至深圳河及附近岛屿，期限九十九年。不久 1900 年义和团与八国联军后，1901 年《辛丑条约》更要巨额赔款并准外国驻军京师沿线。', 'To enlarge Hong Kong’s defence buffer, Britain leased the New Territories to the Shenzhen River for 99 years in 1898. Three years later, the 1901 Boxer Protocol levied massive indemnities and allowed foreign troops near Beijing.'),
      keyTakeaway: loc('香港三份文件性質不同：1842、1860 為割讓，1898 為九十九年租借。', '香港三份文件性质不同：1842、1860 为割让，1898 为九十九年租借。', '1842 and 1860 were cessions; 1898 was a 99-year lease.'),
      ownership: { 'guangzhou-west': 'qing', 'guangdong-north': 'qing', 'new-territories': 'britain-leased', 'kowloon-south': 'britain-ceded', 'hk-island': 'britain-ceded' },
      arrows: [
        makeArrow('kl-to-nt', opPlaces.kowloon, opPlaces.shenzhen, loc('租借九十九年', '租借九十九年', '99-year lease'), -24, null, null, 'trade', { labelPos: { x: 562, y: 374 }, labelPosEn: { x: 556, y: 374 } }),
      ],
      highlightCapitals: ['shenzhen', 'kowloon', 'hkIsland'],
      relatedFigures: ['li-hongzhang'],
      relatedComics: [],
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// 5. Late Qing Self-Strengthening, reforms and 1911 turning point (CHINA)
// ───────────────────────────────────────────────────────────────────────────
const LQ_Y_N = Y_FULL[nearestIdx(Y_FULL, projectOn(CHINA, 110.80, 38.80))];
const LQ_NW_TOP = projectOn(CHINA, 105.00, 41.60);
const LQ_NE_TOP = projectOn(CHINA, 120.50, 41.60);
const LQ_NE_S = projectOn(CHINA, 120.50, 38.80);
const LQ_W_MID = projectOn(CHINA, 104.20, 38.80);
const LQ_W_SW = projectOn(CHINA, 104.20, 34.05);
const LQ_SHU_QL_IDX = nearestIdx(QL, projectOn(CHINA, 109.50, 33.60));
const LQ_SHU_QL = QL[LQ_SHU_QL_IDX];
const LQ_COAST_N = projectPts(CHINA, [
  [118.85, 38.10], [122.75, 37.75], [120.55, 35.65], [119.35, 34.05],
]);
const LQ_COAST_S = projectPts(CHINA, [
  [119.65, 33.65], [121.65, 32.05], [122.10, 30.85], [121.20, 28.45], [119.80, 27.60],
]);
const LQ_WEST_S = projectOn(CHINA, 103.20, 27.60);
const LQ_MID_W_S = projectOn(CHINA, 109.50, 27.60);
const LQ_MID_E_S = projectOn(CHINA, 115.60, 27.60);

const lqPlaces = {
  beijing: xy(CHINA, 116.40, 39.90),
  tianjin: xy(CHINA, 117.71, 38.98),
  weihaiwei: xy(CHINA, 122.12, 37.51),
  nanjing: xy(CHINA, 118.79, 32.06),
  shanghai: xy(CHINA, 121.47, 31.23),
  wuchang: xy(CHINA, 114.30, 30.59),
};

const lateQingReforms = {
  id: 'late-qing-reforms-network',
  grade: 's2',
  topicId: 'late-qing-reforms',
  periodId: 'qing',
  baseMapId: 'china-warring-states',
  showPasses: false,
  homeFactionId: 'qing-court',
  balanceMode: 'network',
  balanceTitle: loc('改革據點', '改革据点', 'Reform hubs'),
  title: loc('晚清自強、變法、新政與辛亥變局', '晚清自强、变法、新政与辛亥变局', 'Late Qing Self-Strengthening, reforms and the 1911 turning point'),
  subtitle: loc('公元 1861–1912 年｜由洋務船廠煤礦、戊戌維新到清末新政與武昌起義', '公元 1861–1912 年｜由洋务船厂煤矿、戊戌维新到清末新政与武昌起义', '1861–1912 · From Self-Strengthening arsenals to 1898, New Policies and Wuchang (1911)'),
  schematicDisclaimer: CHINA_DISC,
  openingLabel: loc('1861 年', '1861 年', '1861'),
  unifiedNote: loc('福州船政局位於本圖南界以外；晚清改革從器物到制度層層推進，最終未能避免 1911 年辛亥革命。', '福州船政局位于本图南界以外；晚清改革从器物到制度层层推进，最终未能避免 1911 年辛亥革命。', 'Foochow Arsenal lies south of this map crop. Reforms widened from hardware to institutions yet gave way to 1911.'),
  factions: [
    { id: 'qing-court', name: loc('清廷中央', '清廷中央', 'Qing court'), color: '#5d5347', ink: '#fff8ee' },
    { id: 'yangwu-hub', name: loc('洋務據點', '洋务据点', 'Self-Strengthening'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'reform-base', name: loc('新政憲政', '新政宪政', 'New Policies'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'uprising', name: loc('辛亥響應', '辛亥响应', '1911 Uprising'), color: '#7a2e24', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      CHINA,
      'zhili-beiyang',
      'qing-court',
      null,
      stitchSvg([LQ_NW_TOP, LQ_NE_TOP, LQ_NE_S, LQ_Y_N]),
      [111.00, 40.30],
      loc('北京為清廷中樞，設有同文館、京師大學堂；天津與開平煤礦為北洋重鎮。', '北京为清廷中枢，设有同文馆、京师大学堂；天津与开平煤矿为北洋重镇。', 'Beijing housed the court, Tongwenguan and Imperial University; Tianjin and Kaiping backed Beiyang.'),
      { name: loc('京津北洋', '京津北洋', 'Beijing–Beiyang'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'central-north',
      'qing-court',
      null,
      stitchSvg([LQ_W_MID, LQ_Y_N, LQ_NE_S], LQ_COAST_N, [HU_E], rev(HU_FULL), [QL_E], rev(QL), [QL_W, LQ_W_SW]),
      [118.20, 35.80],
      loc('華北腹地連接京津與長江流域；甲午戰後北洋艦隊在威海衛覆沒。', '华北腹地连接京津与长江流域；甲午战后北洋舰队在威海卫覆没。', 'North China linked Beijing to the Yangzi; the Beiyang Fleet fell at Weihaiwei in 1895.'),
      { name: loc('華北腹地', '华北腹地', 'North Plain'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'west-interior',
      'qing-court',
      null,
      stitchSvg([LQ_W_SW, QL_W], QL.slice(0, LQ_SHU_QL_IDX + 1), [LQ_MID_W_S, LQ_WEST_S]),
      [106.40, 31.30],
      loc('內陸省分在清末新政時期亦受鐵路、新學與廢科舉轉變影響。', '内陆省份在清末新政时期亦受铁路、新学与废科举转变影响。', 'Interior provinces also felt the impact of New Policies, schools and exam abolition.'),
      { name: loc('西北西南', '西北西南', 'Interior'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'hubei-yangzi',
      'yangwu-hub',
      null,
      stitchSvg([LQ_SHU_QL], QL.slice(LQ_SHU_QL_IDX), [QL_E, HU_W, LQ_MID_E_S, LQ_MID_W_S]),
      [110.20, 29.50],
      loc('張之洞在湖北推動近代工業與新學；1911 年 10 月武昌起義在此爆發。', '张之洞在湖北推动近代工业与新学；1911 年 10 月武昌起义在此爆发。', 'Zhang Zhidong built modern industry in Hubei, where the October 1911 Wuchang Uprising erupted.'),
      { name: loc('湖北長江', '湖北长江', 'Hubei'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'jiangnan-coast',
      'yangwu-hub',
      null,
      stitchSvg([HU_W], HU_FULL, [HU_E], LQ_COAST_S, [LQ_MID_E_S]),
      [119.80, 28.80],
      loc('上海設江南製造局與輪船招商局；福建福州船政局另位於本圖南界以南。', '上海设江南制造局与轮船招商局；福建福州船政局另位于本图南界以南。', 'Shanghai hosted Jiangnan Arsenal and China Merchants Steam; Foochow Arsenal lay farther south.'),
      { name: loc('江南口岸', '江南口岸', 'Jiangnan Ports'), showLabel: true },
    ),
  ],
  capitals: [
    capital(CHINA, 'beijing', 'qing-court', loc('北京', '北京', 'Beijing'), 116.40, 39.90, { dx: -18, dy: -12 }, { dx: -18, dy: -14 }, loc('同文館、戊戌維新、京師大學堂與京張鐵路起點。', '同文馆、戊戌维新、京师大学堂与京张铁路起点。', 'Site of Tongwenguan, 1898 reforms, Imperial University and the Jingzhang line.'), { territoryId: 'zhili-beiyang', phases: [0, 2, 3, 4] }),
    capital(CHINA, 'tianjin', 'qing-court', loc('天津／開平', '天津／开平', 'Tianjin / Kaiping'), 117.71, 38.98, { dx: -16, dy: 18 }, { dx: -18, dy: 18 }, loc('開平煤礦供應輪船燃料，天津為北洋樞紐。', '开平煤矿供应轮船燃料，天津为北洋枢纽。', 'Kaiping mines supplied coal for steamships and the Beiyang network.'), { territoryId: 'zhili-beiyang', phases: [1, 3] }),
    capital(CHINA, 'weihaiwei', 'yangwu-hub', loc('威海衛', '威海卫', 'Weihaiwei'), 122.12, 37.51, { dx: -18, dy: 18 }, { dx: -18, dy: 20 }, loc('北洋艦隊重要基地，1895 年甲午戰爭中覆沒。', '北洋舰队重要基地，1895 年甲午战争中覆没。', 'Major Beiyang Navy base, lost during the 1894–95 Jiawu War.'), { territoryId: 'central-north', phases: [1, 2] }),
    capital(CHINA, 'nanjing', 'yangwu-hub', loc('南京', '南京', 'Nanjing'), 118.79, 32.06, { dx: -18, dy: -14 }, { dx: -18, dy: -16 }, loc('長江下游重鎮與兩江地區行政中心。', '长江下游重镇与两江地区行政中心。', 'Lower Yangzi administrative centre.'), { territoryId: 'jiangnan-coast', phases: [4] }),
    capital(CHINA, 'shanghai', 'yangwu-hub', loc('上海', '上海', 'Shanghai'), 121.47, 31.23, { dx: -18, dy: 18 }, { dx: -18, dy: 20 }, loc('江南製造局與輪船招商局所在地。', '江南制造局与轮船招商局所在地。', 'Home to Jiangnan Arsenal and China Merchants Steam Navigation.'), { territoryId: 'jiangnan-coast', phases: [0, 1, 4] }),
    capital(CHINA, 'wuchang', 'yangwu-hub', loc('武昌', '武昌', 'Wuchang'), 114.30, 30.59, { dx: -18, dy: 16 }, { dx: -18, dy: 18 }, loc('張之洞推行新政與工業；1911 年武昌起義爆發。', '张之洞推行新政与工业；1911 年武昌起义爆发。', 'Zhang Zhidong’s industrial hub; site of the October 1911 uprising.'), { territoryId: 'hubei-yangzi', phases: [1, 3, 4] }),
  ],
  phases: [
    {
      id: 'yangwu-1861',
      year: 1861,
      yearLabel: loc('1861–1870s 年', '1861–1870s 年', '1861–1870s'),
      stepLabel: loc('洋務自強', '洋务自强', 'Self-Strengthening'),
      balanceNote: loc('奕訢、曾國藩、李鴻章等以「自強」辦軍械與翻譯學堂，另設福州船政局。', '奕訢、曾国藩、李鸿章等以“自强”办军械与翻译学堂，另设福州船政局。', 'Jiangnan Arsenal, Foochow Arsenal and Tongwenguan pursue “self-strengthening”.'),
      fallen: null,
      label: loc('洋務運動「自強」：軍械廠、船政與學堂', '洋务运动“自强”：军械厂、船政与学堂', 'Self-Strengthening: arsenals, shipyards and schools'),
      summary: loc('1860 年代起，奕訢、曾國藩、李鴻章、左宗棠等推行洋務運動，先以「自強」為目標：上海設江南製造局製軍械、福州設船政局造船（本圖南界以外），北京設同文館並派幼童留美。', '1860 年代起，奕訢、曾国藩、李鸿章、左宗棠等推行洋务运动，先以“自强”为目标：上海设江南制造局制军械、福州设船政局造船（本图南界以外），北京设同文馆并派幼童留美。', 'From the 1860s, Self-Strengthening officials founded Jiangnan Arsenal (Shanghai), Foochow Arsenal (south of map), Beijing’s Tongwenguan, and overseas youth study missions.'),
      keyTakeaway: loc('造一艘新式軍艦，必須同時配合機器、燃料與技術人才。', '造一艘新式军舰，必须同时配合机器、燃料与技术人才。', 'Modern warships required arsenals, training and skilled crews together.'),
      ownership: { 'zhili-beiyang': 'qing-court', 'central-north': 'qing-court', 'west-interior': 'qing-court', 'hubei-yangzi': 'yangwu-hub', 'jiangnan-coast': 'yangwu-hub' },
      arrows: [
        makeArrow('sh-to-bj', lqPlaces.shanghai, lqPlaces.beijing, loc('人才技術交流', '人才技术交流', 'Tech & cadets'), -22, null, null, 'trade', { labelPos: { x: 734, y: 204 }, labelPosEn: { x: 742, y: 204 } }),
      ],
      highlightCapitals: ['shanghai', 'beijing'],
      relatedFigures: ['li-hongzhang', 'zeng-guofan'],
      relatedComics: [],
    },
    {
      id: 'qiufu-beiyang-1894',
      year: 1894,
      yearLabel: loc('1872–1894 年', '1872–1894 年', '1872–1894'),
      stepLabel: loc('求富與北洋', '求富与北洋', '1872–1894'),
      balanceNote: loc('求富創辦開平煤礦與輪船招商局，張之洞興辦湖北工業，北洋艦隊駐威海衛。', '求富创办开平煤矿与轮船招商局，张之洞兴办湖北工业，北洋舰队驻威海卫。', 'Kaiping mines, China Merchants Steam, Hubei industry and Beiyang Fleet.'),
      fallen: null,
      label: loc('「求富」實業與北洋海軍基地', '“求富”实业与北洋海军基地', '“Seeking wealth” enterprises and the Beiyang Navy'),
      summary: loc('洋務後期兼顧「求富」：開平煤礦為蒸汽船供應煤炭，上海輪船招商局經營航運帶來收入；張之洞在湖北興建工業。但 1894–95 年甲午戰爭中北洋艦隊在威海衛覆沒，暴露只買器物的不足。', '洋务后期兼顾“求富”：开平煤矿为蒸汽船供应煤炭，上海轮船招商局经营航运带来收入；张之洞在湖北兴建工业。但 1894–95 年甲午战争中北洋舰队在威海卫覆没，暴露只买器物的不足。', 'Kaiping coal powered steamships while China Merchants Steam raised funds and Zhang Zhidong built Hubei works. Yet the Beiyang Fleet’s 1895 loss showed hardware alone was not enough.'),
      keyTakeaway: loc('新式裝備仍須配合穩定經費、訓練、指揮與制度改革。', '新式装备仍须配合稳定经费、训练、指挥与制度改革。', 'Equipment alone could not succeed without sustained funding, training and reform.'),
      ownership: { 'zhili-beiyang': 'yangwu-hub', 'central-north': 'qing-court', 'west-interior': 'qing-court', 'hubei-yangzi': 'yangwu-hub', 'jiangnan-coast': 'yangwu-hub' },
      arrows: [
        makeArrow('tj-weihai', lqPlaces.tianjin, lqPlaces.weihaiwei, loc('煤糧補給', '煤粮补给', 'Coal & fleet'), -20, null, null, 'sea', { labelPos: { x: 742, y: 120 }, labelPosEn: { x: 744, y: 120 } }),
        makeArrow('wuchang-sh', lqPlaces.wuchang, lqPlaces.shanghai, loc('長江航運', '长江航运', 'River trade'), -20, null, null, 'trade', { labelPos: { x: 642, y: 492 }, labelPosEn: { x: 644, y: 492 } }),
      ],
      highlightCapitals: ['tianjin', 'weihaiwei', 'shanghai', 'wuchang'],
      relatedFigures: ['li-hongzhang', 'zhang-zhidong'],
      relatedComics: [],
    },
    {
      id: 'wuxu-1898',
      year: 1898,
      yearLabel: loc('1895–1898 年', '1895–1898 年', '1895–1898'),
      stepLabel: loc('戊戌維新', '戊戌维新', '1898 Reform'),
      balanceNote: loc('甲午敗後康梁提倡改制；1898 年百日維新遭政變中止，僅保留京師大學堂等。', '甲午败后康梁提倡改制；1898 年百日维新遭政变中止，仅保留京师大学堂等。', 'Hundred Days’ Reform (1898) halted by coup; Imperial University survives.'),
      fallen: null,
      label: loc('1898 年戊戌維新（百日維新）與政變', '1898 年戊戌维新（百日维新）与政变', 'Hundred Days’ Reform (1898) and backlash'),
      summary: loc('甲午戰敗後，康有為、梁啟超認為須進一步改革制度。1898 年光緒帝頒令改考試、裁多餘官署與興新學，但因缺乏足夠軍政支持及觸動既得利益，遭慈禧太后政變中止，僅京師大學堂得以保留。', '甲午战败后，康有为、梁启超认为须进一步改革制度。1898 年光绪帝颁令改考试、裁多余官署与兴新学，但因缺乏足够军政支持及触动既得利益，遭慈禧太后政变中止，仅京师大学堂得以保留。', 'Kang Youwei and Liang Qichao urged institutional reform. Guangxu’s 1898 decrees met resistance from entrenched officials and ended in Cixi’s coup, leaving only the Imperial University.'),
      keyTakeaway: loc('一紙詔令若無軍政支持與配套，難以推向全國。', '一纸诏令若无军政支持与配套，难以推向全国。', 'Reform decrees falter without political backing and execution capacity.'),
      ownership: { 'zhili-beiyang': 'reform-base', 'central-north': 'qing-court', 'west-interior': 'qing-court', 'hubei-yangzi': 'yangwu-hub', 'jiangnan-coast': 'yangwu-hub' },
      arrows: [
        makeArrow('sh-bj-ideas', lqPlaces.shanghai, lqPlaces.beijing, loc('報刊倡變法', '报刊倡变法', 'Reform press'), -22, null, null, 'migration', { labelPos: { x: 734, y: 204 }, labelPosEn: { x: 742, y: 204 } }),
      ],
      highlightCapitals: ['beijing', 'weihaiwei'],
      relatedFigures: ['kang-youwei', 'liang-qichao'],
      relatedComics: [],
    },
    {
      id: 'xinzheng-1905',
      year: 1905,
      yearLabel: loc('1901–1909 年', '1901–1909 年', '1901–1909'),
      stepLabel: loc('清末新政', '清末新政', 'New Policies'),
      balanceNote: loc('1905 年廢科舉、練新軍、修京張鐵路並宣布預備立憲，但新軍與學生也接觸革命。', '1905 年废科举、练新军、修京张铁路并宣布预备立宪，但新军与学生也接触革命。', 'Exams abolished (1905), New Army trained, Jingzhang Railway built.'),
      fallen: null,
      label: loc('清末新政、1905 廢科舉與預備立憲', '清末新政、1905 废科举与预备立宪', 'New Policies, 1905 exam abolition and railway'),
      summary: loc('1901 年起清廷推行清末新政，練新軍、辦新學，並於 1905 年廢除科舉，詹天佑亦主持修築京張鐵路。惟讀書人轉向新式學堂或留學後，部分新軍士兵與學生開始接觸革命思想。', '1901 年起清廷推行清末新政，练新军、办新学，并于 1905 年废除科举，詹天佑亦主持修筑京张铁路。惟读书人转向新式学堂或留学后，部分新军士兵与学生开始接触革命思想。', 'New Policies created modern schools, New Armies and the Jingzhang Railway (Zhan Tianyou), and abolished civil exams in 1905—yet also exposed students and soldiers to revolutionary ideas.'),
      keyTakeaway: loc('改革培育出新式軍隊與青年知識群體，反過來改變了政治風向。', '改革培育出新式军队与青年知识群体，反过来改变了政治风向。', 'Modernising institutions produced new constituencies that reshaped late-Qing politics.'),
      ownership: { 'zhili-beiyang': 'reform-base', 'central-north': 'reform-base', 'west-interior': 'qing-court', 'hubei-yangzi': 'reform-base', 'jiangnan-coast': 'reform-base' },
      arrows: [
        makeArrow('bj-wuchang-army', lqPlaces.beijing, lqPlaces.wuchang, loc('新政新軍', '新政新军', 'New Army & rail'), -22, null, null, 'trade', { labelPos: { x: 562, y: 204 }, labelPosEn: { x: 566, y: 204 } }),
      ],
      highlightCapitals: ['beijing', 'tianjin', 'wuchang'],
      relatedFigures: ['zhan-tianyou', 'zhang-zhidong'],
      relatedComics: [],
    },
    {
      id: 'wuchang-1911',
      year: 1911,
      yearLabel: loc('1911–1912 年', '1911–1912 年', '1911–1912'),
      stepLabel: loc('武昌起義', '武昌起义', '1911–1912'),
      balanceNote: loc('1911 年皇族內閣令立憲派失望；10 月武昌起義爆發，次年宣統帝退位。', '1911 年皇族内阁令立宪派失望；10 月武昌起义爆发，次年宣统帝退位。', 'Royal Cabinet alienates elites; Wuchang Uprising (1911) ends in 1912 abdication.'),
      fallen: 'qing-court',
      label: loc('皇族內閣、1911 年武昌起義與清朝結束', '皇族内阁、1911 年武昌起义与清朝结束', '1911 Wuchang Uprising and end of Qing'),
      summary: loc('清廷曾宣布預備立憲，但 1911 年新內閣卻有多名皇族成員，令士紳和商人懷疑朝廷是否願分權。同年 10 月武昌起義爆發並迅速波及多省，1912 年宣統帝退位，清朝結束。', '清廷曾宣布预备立宪，但 1911 年新内阁却有多名皇族成员，令士绅和商人怀疑朝廷是否愿分权。同年 10 月武昌起义爆发并迅速波及多省，1912 年宣统帝退位，清朝结束。', 'After the 1911 Royal Cabinet dashed hopes of power-sharing, the October 1911 Wuchang Uprising spread across provinces, leading to the Xuantong emperor’s abdication in 1912.'),
      keyTakeaway: loc('改革期間遲遲不願真正分權，最終令清廷失去關鍵支持。', '改革期间迟迟不愿真正分权，最终令清廷失去关键支持。', 'Refusing real power-sharing during reform alienated elites ahead of 1911.'),
      ownership: { 'zhili-beiyang': 'qing-court', 'central-north': 'reform-base', 'west-interior': 'uprising', 'hubei-yangzi': 'uprising', 'jiangnan-coast': 'uprising' },
      arrows: [
        makeArrow('wc-nj', lqPlaces.wuchang, lqPlaces.nanjing, loc('各省響應', '各省响应', 'Spread east'), -20, null, null, 'campaign', { labelPos: { x: 564, y: 454 }, labelPosEn: { x: 562, y: 452 } }),
        makeArrow('wc-bj', lqPlaces.wuchang, lqPlaces.beijing, loc('動搖清廷', '动摇清廷', 'Pressure north'), -22, null, null, 'campaign', { labelPos: { x: 562, y: 204 }, labelPosEn: { x: 566, y: 204 } }),
      ],
      highlightCapitals: ['wuchang', 'nanjing', 'shanghai', 'beijing'],
      relatedFigures: ['liang-qichao', 'zhan-tianyou'],
      relatedComics: [],
    },
  ],
};

for (const sim of [mingFounding, zhengHeFrontiers, qingMultiethnic, opiumTreaties, lateQingReforms]) {
  assertSimTopology(sim);
  const out = join(OUT_DIR, `${sim.id}.json`);
  writeFileSync(out, `${JSON.stringify(sim, null, 2)}\n`);
  console.log(`Wrote ${out}`);
  for (const c of sim.capitals) console.log(`  ${c.id}: ${c.x}, ${c.y}`);
}
