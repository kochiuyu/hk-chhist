#!/usr/bin/env node
/**
 * Project S2 Batch 1 (Unit 1: Song–Yuan) atlas simulations:
 *   1. five-dynasties-song-unification (five-dynasties-song-unification, china)
 *   2. song-liao-jin-mongol (song-politics-economy, china)
 *   3. mongol-yuan-eurasia (yuan-governance, eurasia-silk-road)
 *
 * Uses exact Natural Earth 1:10m Albers projections via shared base maps and
 * river/ridge snapping. Usage: node scripts/project-s2-batch1-simulations.mjs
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

const DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，分區邊界貼合黃河、淮河與秦嶺山脊，只顯示相對範圍與進軍方向，並非精確古界。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，分区边界贴合黄河、淮河与秦岭山脊，只显示相对范围与进军方向，并非精确古界。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Theatre zones follow river and ridge lines to show approximate extent and campaign directions, not precise ancient borders.',
);

const EUR_DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，政區方塊與路線只標示相對位置與走向，並非精確古界或古道。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，政区方块与路线只标示相对位置与走向，并非精确古界或古道。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Region zones and routes show relative locations and directions, not precise ancient borders or roads.',
);

const Y_FULL = riverPolyline(CHINA, 'yellow-river', 1.1);
const HU_FULL = riverPolyline(CHINA, 'huai-river', 1.1);

function sliceRiver(pts, aLonLat, bLonLat) {
  const ia = nearestIdx(pts, projectOn(CHINA, aLonLat[0], aLonLat[1]));
  const ib = nearestIdx(pts, projectOn(CHINA, bLonLat[0], bLonLat[1]));
  return ia <= ib ? pts.slice(ia, ib + 1) : pts.slice(ib, ia + 1).reverse();
}

const QL = ridgeSlice(CHINA, 'qinling', [106.20, 34.05], [110.55, 33.42]);
const HU_W = HU_FULL[0];
const HU_E = HU_FULL[HU_FULL.length - 1];

// ───────────────────────────────────────────────────────────────────────────
// 1. Five Dynasties, Ten Kingdoms and Song unification (907–979)
// ───────────────────────────────────────────────────────────────────────────
const FD_Y_388 = Y_FULL[nearestIdx(Y_FULL, projectOn(CHINA, 110.80, 38.80))];
const FD_Y_362 = Y_FULL[nearestIdx(Y_FULL, projectOn(CHINA, 110.50, 36.25))];
const FD_NW = projectOn(CHINA, 105.00, 38.80);
const FD_QL_W = QL[0];
const FD_QL_E = QL[QL.length - 1];
const FD_SHU_QL_IDX = nearestIdx(QL, projectOn(CHINA, 109.50, 33.60));
const FD_SHU_QL = QL[FD_SHU_QL_IDX];
const FD_W_SW = projectOn(CHINA, 104.20, 34.05);
const FD_HD_NE = projectOn(CHINA, 113.85, 38.80);
const FD_HD_SE = projectOn(CHINA, 113.85, 36.25);
const FD_YY_NW = projectOn(CHINA, 113.85, 41.60);
const FD_YY_NE = projectOn(CHINA, 118.20, 41.60);
const FD_YY_SE = projectOn(CHINA, 118.20, 38.80);
const FD_COAST_N = projectPts(CHINA, [
  [118.85, 38.10], [122.40, 37.35], [120.55, 35.65], [119.35, 34.05],
]);
const FD_COAST_S = projectPts(CHINA, [
  [119.65, 33.65], [121.65, 32.05], [122.10, 30.85], [121.20, 28.45], [119.80, 27.60],
]);
const FD_SHU_E_S = projectOn(CHINA, 109.50, 27.60);
const FD_JH_E_S = projectOn(CHINA, 115.60, 27.60);

const FD_HEDONG_W = sliceRiver(Y_FULL, [110.50, 36.25], [110.80, 38.80]);

const fdPlaces = {
  bianjing: xy(CHINA, 114.31, 34.79),
  luoyang: xy(CHINA, 112.45, 34.62),
  taiyuan: xy(CHINA, 112.55, 37.87),
  youzhou: xy(CHINA, 116.40, 39.90),
  chengdu: xy(CHINA, 104.07, 30.67),
  jiangling: xy(CHINA, 112.19, 30.35),
  jinling: xy(CHINA, 118.79, 32.06),
  hangzhou: xy(CHINA, 120.15, 30.27),
  chenqiao: xy(CHINA, 114.44, 34.96),
};

const fiveDynastiesSong = {
  id: 'five-dynasties-song-unification',
  grade: 's2',
  topicId: 'five-dynasties-song-unification',
  periodId: 'song-yuan',
  baseMapId: 'china-warring-states',
  showPasses: false,
  homeFactionId: 'song',
  balanceMode: 'conflict',
  balanceTitle: loc('割據勢力', '割据势力', 'Rival regimes'),
  title: loc('五代十國與北宋統一進程', '五代十国与北宋统一进程', 'Five Dynasties, Ten Kingdoms and Song unification'),
  subtitle: loc('公元 907–979 年｜從五代更替、陳橋兵變到先南後北與滅北漢', '公元 907–979 年｜从五代更替、陈桥兵变到先南后北与灭北汉', '907–979 · From Five Dynasties coups and Chenqiao to unifying the south and Northern Han'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('907–959 年', '907–959 年', '907–959'),
  unifiedNote: loc('979 年北宋滅北漢，大致結束五代十國分裂，但燕雲一帶仍在遼的控制下。', '979 年北宋灭北汉，大致结束五代十国分裂，但燕云一带仍在辽的控制下。', 'By 979 Northern Song ended the Five Dynasties split by taking Northern Han, while Yanyun remained under Liao.'),
  factions: [
    { id: 'song', name: loc('北宋', '北宋', 'N. Song'), color: '#7a2e24', ink: '#fff8ee' },
    { id: 'five', name: loc('五代', '五代', 'Five Dynasties'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'shu', name: loc('前蜀／後蜀', '前蜀／后蜀', 'Shu'), color: '#3d6f78', ink: '#fff8ee' },
    { id: 'south', name: loc('荊湖南漢', '荆湖南汉', 'Jinghu & South'), color: '#5c6b54', ink: '#fff8ee' },
    { id: 'nantang', name: loc('南唐與吳越', '南唐与吴越', 'S. Tang & Wuyue'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'beihan', name: loc('北漢', '北汉', 'N. Han'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'liao', name: loc('遼（燕雲）', '辽（燕云）', 'Liao (Yanyun)'), color: '#5d5347', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      CHINA,
      'yanyun-liao',
      'liao',
      null,
      stitchSvg([FD_YY_NW, FD_YY_NE, FD_YY_SE, FD_HD_NE]),
      [115.60, 40.50],
      loc('燕雲一帶由遼控制。北宋雖滅北漢完成中原與南方統一，卻未能收回燕雲。', '燕云一带由辽控制。北宋虽灭北汉完成中原与南方统一，却未能收回燕云。', 'Liao held the Yanyun region. Even after taking Northern Han, Northern Song did not recover Yanyun.'),
      { name: loc('燕雲', '燕云', 'Yanyun'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'hedong-north',
      'beihan',
      979,
      stitchSvg(FD_HEDONG_W, [FD_Y_388, FD_HD_NE, FD_HD_SE, FD_Y_362]),
      [111.75, 38.45],
      loc('河東太原是十國中唯一在北方的北漢根據地，979 年為宋太宗所滅。', '河东太原是十国中唯一在北方的北汉根据地，979 年为宋太宗所灭。', 'Northern Han around Taiyuan was the lone northern kingdom among the Ten; Song took it in 979.'),
      { name: loc('河東', '河东', 'Hedong'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'central-plains',
      'five',
      null,
      stitchSvg(
        [FD_NW, FD_Y_388],
        rev(FD_HEDONG_W),
        [FD_HD_SE, FD_HD_NE, FD_YY_SE],
        FD_COAST_N,
        [HU_E],
        rev(HU_FULL),
        [FD_QL_E],
        rev(QL),
        [FD_QL_W, FD_W_SW],
      ),
      [117.75, 36.20],
      loc('907–960 年間後梁、後唐、後晉、後漢、後周相繼控制中原；960 年趙匡胤在陳橋兵變後建宋。', '907–960 年间后梁、后唐、后晋、后汉、后周相继控制中原；960 年赵匡胤在陈桥兵变后建宋。', 'Five short dynasties held the Central Plain (907–960) until Zhao Kuangyin founded Song after Chenqiao.'),
      { name: loc('中原', '中原', 'Central Plain'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'shu-west',
      'shu',
      965,
      stitchSvg(
        [FD_W_SW, FD_QL_W],
        QL.slice(0, FD_SHU_QL_IDX + 1),
        [FD_SHU_E_S],
        projectPts(CHINA, [[103.20, 27.60]]),
      ),
      [106.20, 31.20],
      loc('前蜀與後蜀先後據守巴蜀盆地，戰亂相對較少，965 年歸北宋。', '前蜀与后蜀先后据守巴蜀盆地，战乱相对较少，965 年归北宋。', 'Former and Later Shu held the Sichuan basin until Song conquered Later Shu in 965.'),
      { name: loc('蜀地', '蜀地', 'Shu'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'jinghu-south',
      'south',
      963,
      stitchSvg(
        [FD_SHU_QL],
        QL.slice(FD_SHU_QL_IDX),
        [FD_QL_E, HU_W, FD_JH_E_S, FD_SHU_E_S],
      ),
      [110.40, 29.65],
      loc('荊湖地區位居長江中游，南漢另控嶺南（包括今香港）。963 年宋軍先取荊湖打開南下通道。', '荆湖地区位居长江中游，南汉另控岭南（包括今香港）。963 年宋军先取荆湖打开南下通道。', 'Jinghu guarded the middle Yangzi, while Southern Han lay farther south (including modern Hong Kong). Song took Jinghu in 963.'),
      { name: loc('荊湖', '荆湖', 'Jinghu'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'jiangnan-tang',
      'nantang',
      975,
      stitchSvg(
        [HU_W],
        HU_FULL,
        [HU_E],
        FD_COAST_S,
        [FD_JH_E_S],
      ),
      [118.45, 29.20],
      loc('南唐與吳越農商發達。975 年宋滅南唐，978 年吳越王錢俶納土歸宋。', '南唐与吴越农商发达。975 年宋灭南唐，978 年吴越王钱俶纳土归宋。', 'Southern Tang and Wuyue prospered along the lower Yangzi. Song took Southern Tang in 975; Wuyue submitted in 978.'),
      { name: loc('江南吳越', '江南吴越', 'Jiangnan'), showLabel: true },
    ),
  ],
  capitals: [
    capital(CHINA, 'bianjing', 'song', loc('汴京', '汴京', 'Bianjing'), 114.31, 34.79, { dx: 18, dy: -14 }, { dx: 18, dy: -16 }, loc('後周與北宋都城汴京（今開封）。', '后周与北宋都城汴京（今开封）。', 'Capital of Later Zhou and Northern Song (modern Kaifeng).'), { territoryId: 'central-plains', phases: [0, 1, 2, 3, 4] }),
    capital(CHINA, 'luoyang', 'five', loc('洛陽', '洛阳', 'Luoyang'), 112.45, 34.62, { dx: -18, dy: 18 }, { dx: -20, dy: 20 }, loc('五代時期後梁、後唐等屢以此為重鎮或都城。', '五代时期后梁、后唐等屡以此为重镇或都城。', 'Key western capital of the Five Dynasties era.'), { territoryId: 'central-plains', phases: [0] }),
    capital(CHINA, 'taiyuan', 'beihan', loc('太原', '太原', 'Taiyuan'), 112.55, 37.87, { dx: -18, dy: 18 }, { dx: -18, dy: 20 }, loc('北漢都城太原，979 年歸宋。', '北汉都城太原，979 年归宋。', 'Capital of Northern Han, taken by Song in 979.'), { territoryId: 'hedong-north', phases: [0, 4] }),
    capital(CHINA, 'youzhou', 'liao', loc('幽州', '幽州', 'Youzhou'), 116.40, 39.90, { dx: 16, dy: 16 }, { dx: 18, dy: 18 }, loc('燕雲重鎮幽州（遼南京，今北京一帶）。', '燕云重镇幽州（辽南京，今北京一带）。', 'Youzhou, Liao’s southern capital in Yanyun (modern Beijing area).'), { territoryId: 'yanyun-liao', phases: [0, 4] }),
    capital(CHINA, 'chengdu', 'shu', loc('成都', '成都', 'Chengdu'), 104.07, 30.67, { dx: 18, dy: -16 }, { dx: 18, dy: -18 }, loc('前蜀、後蜀都城成都。', '前蜀、后蜀都城成都。', 'Capital of Former and Later Shu.'), { territoryId: 'shu-west', phases: [0, 2] }),
    capital(CHINA, 'jiangling', 'south', loc('江陵', '江陵', 'Jiangling'), 112.19, 30.35, { dx: 18, dy: 16 }, { dx: 18, dy: 18 }, loc('長江中游要衝江陵，963 年歸宋。', '长江中游要冲江陵，963 年归宋。', 'Middle Yangzi gateway taken by Song in 963.'), { territoryId: 'jinghu-south', phases: [2] }),
    capital(CHINA, 'jinling', 'nantang', loc('金陵', '金陵', 'Jinling'), 118.79, 32.06, { dx: -18, dy: -16 }, { dx: -18, dy: -18 }, loc('南唐都城金陵（今南京），975 年歸宋。', '南唐都城金陵（今南京），975 年归宋。', 'Southern Tang capital (modern Nanjing), conquered in 975.'), { territoryId: 'jiangnan-tang', phases: [0, 3] }),
    capital(CHINA, 'hangzhou', 'nantang', loc('杭州', '杭州', 'Hangzhou'), 120.15, 30.27, { dx: -18, dy: 18 }, { dx: -18, dy: 20 }, loc('吳越都城杭州，978 年錢俶納土歸宋。', '吴越都城杭州，978 年钱俶纳土归宋。', 'Wuyue capital; Qian Chu submitted peacefully in 978.'), { territoryId: 'jiangnan-tang', phases: [3] }),
  ],
  phases: [
    {
      id: 'five-dynasties-split',
      year: 907,
      yearLabel: loc('907–959 年', '907–959 年', '907–959'),
      stepLabel: loc('五代十國', '五代十国', '907–959'),
      balanceNote: loc('中原五代更替，南方諸國與北方北漢並存，遼另控燕雲。', '中原五代更替，南方诸国与北方北汉并存，辽另控燕云。', 'Five dynasties succeeded in the North while Ten Kingdoms overlapped alongside Liao.'),
      fallen: null,
      label: loc('五代更替與十國並存', '五代更替与十国并存', 'Five Dynasties and Ten Kingdoms'),
      summary: loc('907 年朱溫取代唐朝建後梁，此後中原依次出現後梁、後唐、後晉、後漢、後周。同期南方先後有南唐、吳越、前後蜀、南漢（含今香港）等政權，北方河東則有北漢，年代互相重疊。', '907 年朱温取代唐朝建后梁，此后中原依次出现后梁、后唐、后晋、后汉、后周。同期南方先后有南唐、吴越、前后蜀、南汉（含今香港）等政权，北方河东则有北汉，年代互相重叠。', 'After Zhu Wen replaced Tang in 907, five dynasties succeeded each other on the Central Plain. Meanwhile overlapping kingdoms ruled the South (including Southern Han over modern Hong Kong) and Northern Han in Hedong.'),
      keyTakeaway: loc('五代是中原先後更替，十國則多與五代同時並存。', '五代是中原先后更替，十国则多与五代同时并存。', 'The Five Dynasties were sequential; the Ten Kingdoms largely overlapped alongside them.'),
      ownership: { 'yanyun-liao': 'liao', 'hedong-north': 'beihan', 'central-plains': 'five', 'shu-west': 'shu', 'jinghu-south': 'south', 'jiangnan-tang': 'nantang' },
      arrows: [],
      highlightCapitals: ['luoyang', 'bianjing', 'chengdu', 'jinling', 'youzhou'],
      relatedFigures: ['zhou-shizong'],
      relatedComics: [],
    },
    {
      id: 'chenqiao-960',
      year: 960,
      yearLabel: loc('960 年', '960 年', '960'),
      stepLabel: loc('陳橋建宋', '陈桥建宋', '960 Song'),
      balanceNote: loc('趙匡胤陳橋兵變建北宋，定都汴京並着手防止武將奪權。', '赵匡胤陈桥兵变建北宋，定都汴京并着手防止武将夺权。', 'Zhao Kuangyin founds Song at Bianjing after Chenqiao.'),
      fallen: 'five',
      label: loc('陳橋兵變與北宋建立', '陈桥兵变与北宋建立', 'Chenqiao Mutiny and founding of Song'),
      summary: loc('960 年，後周將領趙匡胤領兵抵陳橋時獲部下擁立為帝，史稱陳橋兵變。他建立宋朝（北宋），是為宋太祖。吸取五代兵變頻仍的教訓，宋初推行「強幹弱枝」與「重文輕武」。', '960 年，后周将领赵匡胤领兵抵陈桥时获部下拥立为帝，史称陈桥兵变。他建立宋朝（北宋），是为宋太祖。吸取五代兵变频仍的教训，宋初推行「强干弱枝」与「重文轻武」。', 'In 960 Later Zhou general Zhao Kuangyin was acclaimed emperor at Chenqiao and founded Song as Emperor Taizu, quickly adopting policies to restrain military coups.'),
      keyTakeaway: loc('宋初集權政策直接回應五代將領擁兵奪位的教訓。', '宋初集权政策直接回应五代将领拥兵夺位的教训。', 'Early Song centralisation directly answered the lesson of Five Dynasties military coups.'),
      ownership: { 'yanyun-liao': 'liao', 'hedong-north': 'beihan', 'central-plains': 'song', 'shu-west': 'shu', 'jinghu-south': 'south', 'jiangnan-tang': 'nantang' },
      arrows: [
        makeArrow('chenqiao-bianjing', fdPlaces.chenqiao, fdPlaces.bianjing, loc('陳橋入汴', '陈桥入汴', 'Chenqiao'), -24, null, null, 'migration', { labelPos: { x: 544, y: 268 }, labelPosEn: { x: 548, y: 268 } }),
      ],
      highlightCapitals: ['bianjing'],
      relatedFigures: ['zhao-kuangyin', 'zhou-shizong'],
      relatedComics: [],
    },
    {
      id: 'south-first-963',
      year: 965,
      yearLabel: loc('963–965 年', '963–965 年', '963–965'),
      stepLabel: loc('先南後北', '先南后北', 'South first'),
      balanceNote: loc('北宋先取荊湖與後蜀，避免過早與北方遼朝正面衝突。', '北宋先取荆湖与后蜀，避免过早与北方辽朝正面冲突。', 'Song takes Jinghu and Shu first before turning north.'),
      fallen: 'shu',
      label: loc('先南後北：平定荊湖與後蜀', '先南后北：平定荆湖与后蜀', 'South first: Jinghu and Later Shu'),
      summary: loc('北宋採納先南後北的方針，963 年先取長江中游的荊湖，965 年攻滅後蜀。穩定西南與長江水道後，朝廷才進一步向東南與北方推進。', '北宋采纳先南后北的方针，963 年先取长江中游的荆湖，965 年攻灭后蜀。稳定西南与长江水道后，朝廷才进一步向东南与北方推进。', 'Following a south-first strategy, Song secured Jinghu in 963 and conquered Later Shu in 965 before moving on the southeast and north.'),
      keyTakeaway: loc('先易後難的策略讓北宋先掌握南方糧賦與長江航道。', '先易后难的策略让北宋先掌握南方粮赋与长江航道。', 'Taking weaker southern states first secured grain revenues and the Yangzi route.'),
      ownership: { 'yanyun-liao': 'liao', 'hedong-north': 'beihan', 'central-plains': 'song', 'shu-west': 'song', 'jinghu-south': 'song', 'jiangnan-tang': 'nantang' },
      arrows: [
        makeArrow('bianjing-jiangling', fdPlaces.bianjing, fdPlaces.jiangling, loc('先取荊湖', '先取荆湖', 'Take Jinghu'), -18, null, null, 'campaign', { labelPos: { x: 484, y: 404 }, labelPosEn: { x: 488, y: 402 } }),
        makeArrow('jiangling-chengdu', fdPlaces.jiangling, fdPlaces.chengdu, loc('西入滅蜀', '西入灭蜀', 'To Shu'), 18, null, null, 'campaign', { labelPos: { x: 248, y: 540 }, labelPosEn: { x: 252, y: 542 } }),
      ],
      highlightCapitals: ['bianjing', 'jiangling', 'chengdu'],
      relatedFigures: ['zhao-kuangyin'],
      relatedComics: [],
    },
    {
      id: 'nantang-wuyue',
      year: 975,
      yearLabel: loc('975–978 年', '975–978 年', '975–978'),
      stepLabel: loc('南唐吳越', '南唐吴越', '975–978'),
      balanceNote: loc('975 年滅南唐，978 年吳越納土歸宋，東南繁庶之地盡歸宋廷。', '975 年灭南唐，978 年吴越纳土归宋，东南繁庶之地尽归宋廷。', 'Southern Tang falls in 975 and Wuyue submits peacefully in 978.'),
      fallen: 'nantang',
      label: loc('滅南唐與吳越納土歸宋', '灭南唐与吴越纳土归宋', 'Conquest of Southern Tang and Wuyue’s submission'),
      summary: loc('971 年滅南漢後，975 年宋軍攻滅南唐，李煜歸降。978 年吳越王錢俶主動納土歸宋，免於戰火。江南與東南富庶的農業、商貿與港口陸續併入北宋。', '971 年灭南汉后，975 年宋军攻灭南唐，李煜归降。978 年吴越王钱俶主动纳土归宋，免于战火。江南与东南富庶的农业、商贸与港口陆续并入北宋。', 'After taking Southern Han (971), Song defeated Southern Tang in 975. In 978 Wuyue ruler Qian Chu submitted peacefully, bringing Jiangnan’s wealth under Song without siege.'),
      keyTakeaway: loc('軍事進逼與和平歸附並行，加速結束南方割據。', '军事进逼与和平归附并行，加速结束南方割据。', 'Force paired with peaceful submission quickly ended southern fragmentation.'),
      ownership: { 'yanyun-liao': 'liao', 'hedong-north': 'beihan', 'central-plains': 'song', 'shu-west': 'song', 'jinghu-south': 'song', 'jiangnan-tang': 'song' },
      arrows: [
        makeArrow('bianjing-jinling', fdPlaces.bianjing, fdPlaces.jinling, loc('南征南唐', '南征南唐', 'To Jinling'), -20, null, null, 'campaign', { labelPos: { x: 616, y: 368 }, labelPosEn: { x: 620, y: 366 } }),
        makeArrow('hangzhou-bianjing', fdPlaces.hangzhou, fdPlaces.bianjing, loc('吳越納土', '吴越纳土', 'Wuyue submits'), -46, null, null, 'migration', { labelPos: { x: 628, y: 472 }, labelPosEn: { x: 636, y: 476 } }),
      ],
      highlightCapitals: ['bianjing', 'jinling', 'hangzhou'],
      relatedFigures: ['zhao-kuangyin', 'li-yu', 'qian-chu'],
      relatedComics: [],
    },
    {
      id: 'northern-han-979',
      year: 979,
      yearLabel: loc('979 年', '979 年', '979'),
      stepLabel: loc('滅北漢定局', '灭北汉定局', '979 N. Han'),
      balanceNote: loc('979 年宋滅北漢結束五代十國分裂，惟燕雲仍在遼手中。', '979 年宋灭北汉结束五代十国分裂，惟燕云仍在辽手中。', 'Northern Han falls in 979, leaving Yanyun in Liao hands.'),
      fallen: 'beihan',
      label: loc('979 年滅北漢與遼對峙', '979 年灭北汉与辽对峙', 'Fall of Northern Han (979) and the Liao frontier'),
      summary: loc('979 年宋太宗滅北漢，大致結束五代十國的分裂局面。不過，北方強敵遼朝仍控制燕雲一帶，西北後來又有西夏興起，使北宋長期面對多邊並立的局勢。', '979 年宋太宗灭北汉，大致结束五代十国的分裂局面。不过，北方强敌辽朝仍控制燕云一带，西北后来又有西夏兴起，使北宋长期面对多边并立的局势。', 'In 979 Emperor Taizong conquered Northern Han, largely closing the Five Dynasties era. Yet Liao still held Yanyun, setting up a multi-state balance in the north.'),
      keyTakeaway: loc('北宋結束十國分裂，但並未重現漢唐對北方邊境的全面掌控。', '北宋结束十国分裂，但并未重现汉唐对北方边境的全面掌控。', 'Song ended the Ten Kingdoms split without recovering the northern Yanyun frontier.'),
      ownership: { 'yanyun-liao': 'liao', 'hedong-north': 'song', 'central-plains': 'song', 'shu-west': 'song', 'jinghu-south': 'song', 'jiangnan-tang': 'song' },
      arrows: [
        makeArrow('bianjing-taiyuan', fdPlaces.bianjing, fdPlaces.taiyuan, loc('北伐太原', '北伐太原', 'To Taiyuan'), -26, null, null, 'campaign', { labelPos: { x: 472, y: 214 }, labelPosEn: { x: 476, y: 212 } }),
      ],
      highlightCapitals: ['bianjing', 'taiyuan', 'youzhou'],
      relatedFigures: ['zhao-kuangyin'],
      relatedComics: [],
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// 2. Song vs. Liao, Western Xia, Jin and the Mongols (1005–1276)
// ───────────────────────────────────────────────────────────────────────────
const SL_NW_TOP = projectOn(CHINA, 103.50, 41.60);
const SL_XX_NE = projectOn(CHINA, 110.80, 41.60);
const SL_NW_SW = projectOn(CHINA, 103.50, 36.25);
const SL_Y_388 = Y_FULL[nearestIdx(Y_FULL, projectOn(CHINA, 110.80, 38.80))];
const SL_YY_NW = projectOn(CHINA, 113.60, 41.60);
const SL_YY_NE = projectOn(CHINA, 118.80, 41.60);
const SL_YY_SE = projectOn(CHINA, 118.80, 38.80);
const SL_YY_SW = projectOn(CHINA, 113.60, 38.80);
const SL_QL_W = projectOn(CHINA, 103.50, 34.05);
const SL_QL_E = projectOn(CHINA, 110.55, 33.42);
const SL_HH_W_S = projectOn(CHINA, 103.50, 27.60);
const SL_HH_E_S = projectOn(CHINA, 115.60, 27.60);
const SL_COAST_N = projectPts(CHINA, [
  [118.85, 38.10], [122.40, 37.35], [120.55, 35.65], [119.35, 34.05],
]);
const SL_COAST_S = projectPts(CHINA, [
  [119.65, 33.65], [121.65, 32.05], [122.10, 30.85], [121.20, 28.45], [119.80, 27.60],
]);
const SL_XX_RIVER = sliceRiver(Y_FULL, [110.50, 36.25], [110.80, 38.80]);

const slPlaces = {
  youzhou: xy(CHINA, 116.40, 39.90),
  xingqing: xy(CHINA, 106.27, 38.47),
  chanyuan: xy(CHINA, 115.03, 35.76),
  bianjing: xy(CHINA, 114.31, 34.79),
  xiangyang: xy(CHINA, 112.14, 32.01),
  linan: xy(CHINA, 120.15, 30.27),
};

const songLiaoJin = {
  id: 'song-liao-jin-mongol',
  grade: 's2',
  topicId: 'song-politics-economy',
  periodId: 'song-yuan',
  baseMapId: 'china-warring-states',
  showPasses: false,
  homeFactionId: 'song',
  balanceMode: 'conflict',
  balanceTitle: loc('並立政權', '并立政权', 'Competing powers'),
  title: loc('兩宋與遼、西夏、金、蒙古的戰和演變', '两宋与辽、西夏、金、蒙古的战和演变', 'Song vs. Liao, Western Xia, Jin and the Mongols'),
  subtitle: loc('公元 1005–1276 年｜從澶淵之盟、靖康南渡、紹興和議到元軍入臨安', '公元 1005–1276 年｜从澶渊之盟、靖康南渡、绍兴和议到元军入临安', '1005–1276 · From Chanyuan and the southern crossing to Shaoxing and the fall of Lin’an'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('1005 年', '1005 年', '1005'),
  unifiedNote: loc('1276 年元軍入臨安，宋室成員沿海撤退；至 1279 年崖山戰敗，南宋滅亡。', '1276 年元军入临安，宋室成员沿海撤退；至 1279 年崖山战败，南宋灭亡。', 'Yuan entered Lin’an in 1276; Song remnants retreated south by sea until the 1279 Battle of Yamen.'),
  factions: [
    { id: 'song', name: loc('宋', '宋', 'Song'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'liao', name: loc('遼', '辽', 'Liao'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'xixia', name: loc('西夏', '西夏', 'W. Xia'), color: '#b56e35', ink: '#fff8ee' },
    { id: 'jin', name: loc('金', '金', 'Jin'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'mongol', name: loc('蒙古／元', '蒙古／元', 'Mongol / Yuan'), color: '#7a2e24', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      CHINA,
      'yanyun-north',
      'liao',
      null,
      stitchSvg([SL_YY_NW, SL_YY_NE, SL_YY_SE, SL_YY_SW]),
      [115.60, 40.50],
      loc('燕雲一帶由遼、金先後控制，成為北方南下中原的門戶。', '燕云一带由辽、金先后控制，成为北方南下中原的门户。', 'Liao and later Jin held Yanyun, the northern gateway onto the Central Plain.'),
      { name: loc('燕雲', '燕云', 'Yanyun'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'northwest-xia',
      'xixia',
      1227,
      stitchSvg([SL_NW_TOP, SL_XX_NE, SL_Y_388], rev(SL_XX_RIVER), [SL_NW_SW]),
      [108.50, 39.30],
      loc('西夏據守西北河套與興慶一帶，與北宋時戰時和，1227 年為蒙古所滅。', '西夏据守西北河套与兴庆一带，与北宋时战时和，1227 年为蒙古所灭。', 'Western Xia held the northwest bend around Xingqing until conquered by the Mongols in 1227.'),
      { name: loc('西夏', '西夏', 'W. Xia'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'north-china',
      'song',
      1127,
      stitchSvg(
        [SL_NW_SW],
        SL_XX_RIVER,
        [SL_Y_388, SL_YY_SW, SL_YY_SE],
        SL_COAST_N,
        [HU_E],
        rev(HU_FULL),
        [SL_QL_E],
        rev(QL),
        [SL_QL_W],
      ),
      [119.20, 36.50],
      loc('北宋初期據有中原與黃河中下游；1127 年金軍攻陷汴京後，淮水以北歸金，1234 年蒙古滅金。', '北宋初期据有中原与黄河中下游；1127 年金军攻陷汴京后，淮水以北归金，1234 年蒙古灭金。', 'Northern Song held North China until Jin captured Bianjing (1127), making the Huai River the later frontier.'),
      { name: loc('中原河北', '中原河北', 'North China'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'huai-han-front',
      'song',
      1276,
      stitchSvg(
        [SL_QL_W],
        QL,
        [SL_QL_E, HU_W, SL_HH_E_S, SL_HH_W_S],
      ),
      [107.00, 30.80],
      loc('漢水與襄陽防線屏蔽長江中游，南宋與金、蒙古在此長期拉鋸。', '汉水与襄阳防线屏蔽长江中游，南宋与金、蒙古在此长期拉锯。', 'The Han River and Xiangyang screened the middle Yangzi against Jin and Mongol drives.'),
      { name: loc('漢水荊襄', '汉水荆襄', 'Xiangyang'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'jiangnan-song',
      'song',
      1276,
      stitchSvg(
        [HU_W],
        HU_FULL,
        [HU_E],
        SL_COAST_S,
        [SL_HH_E_S],
      ),
      [118.45, 29.20],
      loc('1127 年後南宋定都臨安（今杭州），泉州與廣州等港口海上貿易繁盛，1276 年元軍入臨安。', '1127 年后南宋定都临安（今杭州），泉州与广州等港口海上贸易繁盛，1276 年元军入临安。', 'Southern Song ruled from Lin’an with thriving ports until Yuan troops entered in 1276.'),
      { name: loc('江南臨安', '江南临安', 'Jiangnan'), showLabel: true },
    ),
  ],
  capitals: [
    capital(CHINA, 'youzhou', 'liao', loc('幽州', '幽州', 'Youzhou'), 116.40, 39.90, { dx: 16, dy: 16 }, { dx: 18, dy: 18 }, loc('遼南京／金中都／元大都方向（今北京一帶）。', '辽南京／金中都／元大都方向（今北京一带）。', 'Liao, Jin and Yuan northern capital area (modern Beijing).'), { territoryId: 'yanyun-north', phases: [0, 1, 3] }),
    capital(CHINA, 'xingqing', 'xixia', loc('興慶', '兴庆', 'Xingqing'), 106.27, 38.47, { dx: -16, dy: 16 }, { dx: -18, dy: 16 }, loc('西夏都城興慶府（今銀川）。', '西夏都城兴庆府（今银川）。', 'Western Xia capital (modern Yinchuan).'), { territoryId: 'northwest-xia', phases: [0, 3] }),
    capital(CHINA, 'chanyuan', 'song', loc('澶淵', '澶渊', 'Chanyuan'), 115.03, 35.76, { dx: 16, dy: -10 }, { dx: 18, dy: -10 }, loc('1005 年宋遼訂立澶淵之盟之地。', '1005 年宋辽订立澶渊之盟之地。', 'Site of the 1005 Treaty of Chanyuan between Song and Liao.'), { territoryId: 'north-china', phases: [0] }),
    capital(CHINA, 'bianjing', 'song', loc('汴京', '汴京', 'Bianjing'), 114.31, 34.79, { dx: -18, dy: 18 }, { dx: -18, dy: 20 }, loc('北宋都城汴京，1127 年遭金軍攻陷。', '北宋都城汴京，1127 年遭金军攻陷。', 'Northern Song capital; fell to Jin in 1127.'), { territoryId: 'north-china', phases: [0, 1, 2, 3] }),
    capital(CHINA, 'xiangyang', 'song', loc('襄陽', '襄阳', 'Xiangyang'), 112.14, 32.01, { dx: -16, dy: 18 }, { dx: -18, dy: 20 }, loc('漢水要衝襄陽，南宋北防重鎮。', '汉水要冲襄阳，南宋北防重镇。', 'Strategic Han River fortress defending Southern Song.'), { territoryId: 'huai-han-front', phases: [2, 4] }),
    capital(CHINA, 'linan', 'song', loc('臨安', '临安', 'Lin’an'), 120.15, 30.27, { dx: -18, dy: -16 }, { dx: -18, dy: -18 }, loc('南宋都城臨安（今杭州），1276 年元軍進入。', '南宋都城临安（今杭州），1276 年元军进入。', 'Southern Song capital (modern Hangzhou); entered by Yuan in 1276.'), { territoryId: 'jiangnan-song', phases: [1, 2, 4] }),
  ],
  phases: [
    {
      id: 'chanyuan-1005',
      year: 1005,
      yearLabel: loc('1005 年', '1005 年', '1005'),
      stepLabel: loc('澶淵之盟', '澶渊之盟', '1005 Treaty'),
      balanceNote: loc('宋遼訂立澶淵之盟，宋交歲幣換取邊境長期安定與往來。', '宋辽订立澶渊之盟，宋交岁币换取边境长期安定与往来。', 'Song paid annual silk and silver for lasting peace and trade with Liao.'),
      fallen: null,
      label: loc('1005 年澶淵之盟與歲幣', '1005 年澶渊之盟与岁币', 'Treaty of Chanyuan (1005)'),
      summary: loc('1005 年，北宋與遼訂立澶淵之盟，約定宋每年交給遼銀和絹，稱為「歲幣」。此後宋遼邊境長期較為安定，商旅往來亦增加；北宋與西北的西夏則時戰時和。', '1005 年，北宋与辽订立澶渊之盟，约定宋每年交给辽银和绢，称为「岁币」。此后宋辽边境长期较为安定，商旅往来亦增加；北宋与西北的西夏则时战时和。', 'In 1005 Northern Song and Liao signed the Treaty of Chanyuan: Song paid annual silver and silk, bringing long border stability and trade while alternating war and peace with Western Xia.'),
      keyTakeaway: loc('澶淵之盟反映北宋以財政換取和平，同時須面對西夏與內部財政壓力。', '澶渊之盟反映北宋以财政换取和平，同时须面对西夏与内部财政压力。', 'Chanyuan traded annual payments for peace while fiscal strains persisted.'),
      ownership: { 'yanyun-north': 'liao', 'northwest-xia': 'xixia', 'north-china': 'song', 'huai-han-front': 'song', 'jiangnan-song': 'song' },
      arrows: [
        makeArrow('liao-chanyuan', slPlaces.youzhou, slPlaces.chanyuan, loc('遼軍南壓', '辽军南压', 'Liao push'), -24, null, null, 'campaign', { labelPos: { x: 598, y: 158 }, labelPosEn: { x: 602, y: 156 } }),
        makeArrow('bianjing-chanyuan', slPlaces.bianjing, slPlaces.chanyuan, loc('歲幣邊貿', '岁币边贸', 'Treaty trade'), 24, null, null, 'trade', { labelPos: { x: 580, y: 296 }, labelPosEn: { x: 586, y: 296 } }),
      ],
      highlightCapitals: ['youzhou', 'chanyuan', 'bianjing', 'xingqing'],
      relatedFigures: ['zhao-kuangyin', 'fan-zhongyan'],
      relatedComics: [],
    },
    {
      id: 'jingkang-1127',
      year: 1127,
      yearLabel: loc('1125–1127 年', '1125–1127 年', '1125–1127'),
      stepLabel: loc('靖康南渡', '靖康南渡', '1127 South'),
      balanceNote: loc('1125 年金滅遼，1127 年攻陷汴京，宋室南渡建立南宋。', '1125 年金灭辽，1127 年攻陷汴京，宋室南渡建立南宋。', 'Jin destroys Liao (1125) and takes Bianjing (1127); Song moves south.'),
      fallen: 'liao',
      label: loc('金滅遼與 1127 年宋室南渡', '金灭辽与 1127 年宋室南渡', 'Fall of Bianjing and southern crossing (1127)'),
      summary: loc('1125 年金滅遼，兩年後（1127 年）攻陷汴京，北宋滅亡。宋高宗在南方重建朝廷，後來定都臨安（今杭州），史稱「南渡」。北方移民也帶來農耕與手工業技術。', '1125 年金灭辽，两年后（1127 年）攻陷汴京，北宋灭亡。宋高宗在南方重建朝廷，后来定都临安（今杭州），史称「南渡」。北方移民也带来农耕与手工业技术。', 'Jin toppled Liao in 1125 and took Bianjing in 1127, ending Northern Song. Emperor Gaozong rebuilt the court in the south at Lin’an as migrants carried farming and craft skills.'),
      keyTakeaway: loc('南渡既改變政治疆界，也推動南方經濟與海上貿易起飛。', '南渡既改变政治疆界，也推动南方经济与海上贸易起飞。', 'The 1127 crossing redrew borders and accelerated southern economic growth.'),
      ownership: { 'yanyun-north': 'jin', 'northwest-xia': 'xixia', 'north-china': 'jin', 'huai-han-front': 'song', 'jiangnan-song': 'song' },
      arrows: [
        makeArrow('jin-bianjing', slPlaces.youzhou, slPlaces.bianjing, loc('金軍南下', '金军南下', 'Jin south'), -26, null, null, 'campaign', { labelPos: { x: 598, y: 174 }, labelPosEn: { x: 602, y: 172 } }),
        makeArrow('song-south-crossing', slPlaces.bianjing, slPlaces.linan, loc('宋室南渡', '宋室南渡', 'Court south'), -24, null, null, 'migration', { labelPos: { x: 678, y: 386 }, labelPosEn: { x: 682, y: 384 } }),
      ],
      highlightCapitals: ['youzhou', 'bianjing', 'linan'],
      relatedFigures: ['wang-anshi', 'sima-guang'],
      relatedComics: [],
    },
    {
      id: 'shaoxing-1141',
      year: 1141,
      yearLabel: loc('1141 年', '1141 年', '1141'),
      stepLabel: loc('紹興和議', '绍兴和议', '1141 Peace'),
      balanceNote: loc('1141 年宋金達成紹興和議，東段大致以淮水為界形成南北對峙。', '1141 年宋金达成绍兴和议，东段大致以淮水为界形成南北对峙。', 'The 1141 Shaoxing accord roughly sets the eastern border along the Huai River.'),
      fallen: null,
      label: loc('1141 年紹興和議與淮水為界', '1141 年绍兴和议与淮水为界', 'Shaoxing Accord (1141) and the Huai frontier'),
      summary: loc('南宋抗金名將岳飛等曾北伐牽制金軍，但朝廷最終於 1141 年與金達成紹興和議，東段大致以淮水為界，形成宋金南北對峙，南方得以相對安定發展海外貿易。', '南宋抗金名将岳飞等曾北伐牵制金军，但朝廷最终于 1141 年与金达成绍兴和议，东段大致以淮水为界，形成宋金南北对峙，南方得以相对安定发展海外贸易。', 'After campaigns including Yue Fei’s defence, Southern Song and Jin signed the 1141 Shaoxing Accord, roughly setting the eastern line along the Huai River.'),
      keyTakeaway: loc('淮水防線分隔南北政權，也讓東南港口在和平間隙興盛。', '淮水防线分隔南北政权，也让东南港口在和平间隙兴盛。', 'The Huai River divided Jin and Song, giving southern ports room to expand trade.'),
      ownership: { 'yanyun-north': 'jin', 'northwest-xia': 'xixia', 'north-china': 'jin', 'huai-han-front': 'song', 'jiangnan-song': 'song' },
      arrows: [
        makeArrow('xiangyang-bianjing', slPlaces.xiangyang, slPlaces.bianjing, loc('北伐牽制', '北伐牵制', 'Northern push'), -24, null, null, 'campaign', { labelPos: { x: 400, y: 368 }, labelPosEn: { x: 396, y: 366 } }),
        makeWaypointArrow(CHINA, 'huai-border-line', [[114.80, 32.35], [116.80, 32.75], [118.90, 33.45]], loc('淮水為界', '淮水为界', 'Huai border'), 'trade', { labelPos: { x: 644, y: 404 }, labelPosEn: { x: 648, y: 402 } }),
      ],
      highlightCapitals: ['bianjing', 'xiangyang', 'linan'],
      relatedFigures: ['yue-fei'],
      relatedComics: [],
    },
    {
      id: 'mongol-xia-jin',
      year: 1234,
      yearLabel: loc('1227–1234 年', '1227–1234 年', '1227–1234'),
      stepLabel: loc('蒙古滅夏金', '蒙古灭夏金', '1227–1234'),
      balanceNote: loc('蒙古先後滅西夏（1227）與金（1234），直接威脅南宋。', '蒙古先后灭西夏（1227）与金（1234），直接威胁南宋。', 'Mongols conquer Western Xia (1227) and Jin (1234), confronting Song directly.'),
      fallen: 'jin',
      label: loc('蒙古先後滅西夏與金', '蒙古先后灭西夏与金', 'Mongols conquer Western Xia and Jin'),
      summary: loc('13 世紀初蒙古崛起後，於 1227 年滅西夏、1234 年滅金，南宋失去北方緩衝，必須直接面對蒙古軍隊沿漢水與長江中下游的壓力。', '13 世纪初蒙古崛起后，于 1227 年灭西夏、1234 年灭金，南宋失去北方缓冲，必须直接面对蒙古军队沿汉水与长江中下游的压力。', 'After conquering Western Xia (1227) and Jin (1234), the Mongols erased Song’s northern buffer and pressed toward the Han and Yangzi lines.'),
      keyTakeaway: loc('金亡之後，南宋直面更強大的蒙古政權。', '金亡之后，南宋直面更强大的蒙古政权。', 'Once Jin fell, Southern Song faced the Mongol Empire with no northern buffer.'),
      ownership: { 'yanyun-north': 'mongol', 'northwest-xia': 'mongol', 'north-china': 'mongol', 'huai-han-front': 'song', 'jiangnan-song': 'song' },
      arrows: [
        makeArrow('xia-bianjing', slPlaces.xingqing, slPlaces.bianjing, loc('西路滅夏', '西路灭夏', 'West drive'), -22, null, null, 'campaign', { labelPos: { x: 356, y: 184 }, labelPosEn: { x: 360, y: 182 } }),
        makeArrow('youzhou-bianjing', slPlaces.youzhou, slPlaces.bianjing, loc('南下滅金', '南下灭金', 'End Jin'), -24, null, null, 'campaign', { labelPos: { x: 598, y: 174 }, labelPosEn: { x: 602, y: 172 } }),
      ],
      highlightCapitals: ['xingqing', 'youzhou', 'bianjing'],
      relatedFigures: ['kublai'],
      relatedComics: [],
    },
    {
      id: 'linan-1276',
      year: 1276,
      yearLabel: loc('1276–1279 年', '1276–1279 年', '1276–1279'),
      stepLabel: loc('臨安陷落', '临安陷落', '1276–1279'),
      balanceNote: loc('1276 年元軍進入臨安；宋室沿海撤退經今香港一帶，1279 年崖山戰敗。', '1276 年元军进入临安；宋室沿海撤退经今香港一带，1279 年崖山战败。', 'Yuan takes Lin’an (1276); coastal retreat leads past Hong Kong to Yamen (1279).'),
      fallen: 'song',
      label: loc('1276 年元軍入臨安至 1279 年崖山', '1276 年元军入临安至 1279 年崖山', 'Fall of Lin’an (1276) and retreat toward Yamen (1279)'),
      summary: loc('1271 年忽必烈建「大元」時，南宋仍在臨安。1276 年元軍攻入臨安，部分宋臣帶着幼主沿海撤退，九龍宋王臺便與這段傳說有關；至 1279 年崖山海戰失利，南宋滅亡。', '1271 年忽必烈建「大元」时，南宋仍在临安。1276 年元军攻入临安，部分宋臣带着幼主沿海撤退，九龙宋王台便与这段传说有关；至 1279 年崖山海战失利，南宋灭亡。', 'Even after Kublai proclaimed Yuan in 1271, Southern Song held Lin’an until 1276. Loyalist remnants retreated south past Kowloon (Sung Wong Toi tradition) before falling at Yamen in 1279.'),
      keyTakeaway: loc('建元（1271）與滅宋（1279）相隔八年，不可混為同一年。', '建元（1271）与灭宋（1279）相隔八年，不可混为同一年。', 'Founding Yuan (1271) and ending Southern Song (1279) were eight years apart.'),
      ownership: { 'yanyun-north': 'mongol', 'northwest-xia': 'mongol', 'north-china': 'mongol', 'huai-han-front': 'mongol', 'jiangnan-song': 'mongol' },
      arrows: [
        makeArrow('xiangyang-linan', slPlaces.xiangyang, slPlaces.linan, loc('元軍入臨安', '元军入临安', 'To Lin’an'), -24, null, null, 'campaign', { labelPos: { x: 582, y: 454 }, labelPosEn: { x: 586, y: 452 } }),
      ],
      highlightCapitals: ['xiangyang', 'linan'],
      relatedFigures: ['wen-tianxiang', 'kublai'],
      relatedComics: [],
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// 3. Mongol rise, Yuan unification and Eurasian exchange (EURASIA)
// ───────────────────────────────────────────────────────────────────────────
const myPlaces = {
  karakoram: xy(EUR, 102.85, 47.21),
  samarkand: xy(EUR, 66.96, 39.65),
  xingqing: xy(EUR, 106.27, 38.47),
  dadu: xy(EUR, 116.40, 39.90),
  lhasa: xy(EUR, 91.17, 29.65),
  linan: xy(EUR, 120.15, 30.27),
  quanzhou: xy(EUR, 118.67, 24.87),
  yamen: xy(EUR, 113.07, 22.18),
};

const mongolYuan = {
  id: 'mongol-yuan-eurasia',
  grade: 's2',
  topicId: 'yuan-governance',
  periodId: 'song-yuan',
  baseMapId: 'eurasia-silk-road',
  showPasses: false,
  homeFactionId: 'yuan',
  balanceMode: 'network',
  balanceTitle: loc('元朝疆域與路線', '元朝疆域与路线', 'Empire & links'),
  title: loc('蒙古崛起、元朝統一與歐亞技術交流', '蒙古崛起、元朝统一与欧亚技术交流', 'Mongol rise, Yuan unification and Eurasian exchange'),
  subtitle: loc('公元 1206–14 世紀｜由成吉思汗統一草原、忽必烈建元到行省驛站與四大發明西傳', '公元 1206–14 世纪｜由成吉思汗统一草原、忽必烈建元到行省驿站与四大发明西传', '1206–14th c. · From Genghis Khan and Dadu to postal relays and technologies moving west'),
  schematicDisclaimer: EUR_DISCLAIMER,
  openingLabel: loc('1206 年', '1206 年', '1206'),
  unifiedNote: loc('元朝以大都為都，設行省、驛站與宣政院，歐亞商旅與工匠往來促成技術交流。', '元朝以大都为都，设行省、驿站与宣政院，欧亚商旅与工匠往来促成技术交流。', 'Ruling from Dadu with provinces, relay stations and the Xuanzhengyuan, Yuan linked overland and maritime exchange.'),
  factions: [
    { id: 'yuan', name: loc('蒙古／元', '蒙古／元', 'Mongol / Yuan'), color: '#7a2e24', ink: '#fff8ee' },
    { id: 'xiajin', name: loc('西夏與金', '西夏与金', 'W. Xia & Jin'), color: '#b56e35', ink: '#fff8ee' },
    { id: 'west', name: loc('中亞西亞', '中亚西亚', 'Central/W. Asia'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'tibet', name: loc('吐蕃', '吐蕃', 'Tibet'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'song', name: loc('南宋', '南宋', 'Southern Song'), color: '#2a7a78', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      EUR,
      'mongol-steppe',
      'yuan',
      null,
      projectPts(EUR, [[84.00, 51.00], [116.00, 51.00], [116.00, 44.00], [84.00, 44.00]]),
      [94.00, 49.00],
      loc('1206 年鐵木真統一蒙古各部，獲尊為成吉思汗。', '1206 年铁木真统一蒙古各部，获尊为成吉思汗。', 'In 1206 Temujin united the Mongol tribes and became Genghis Khan.'),
      { name: loc('蒙古草原', '蒙古草原', 'Steppe'), showLabel: true },
    ),
    svgTerritory(
      EUR,
      'central-west-asia',
      'west',
      1221,
      projectPts(EUR, [[62.00, 46.00], [76.00, 46.00], [76.00, 36.00], [60.00, 36.00]]),
      [71.20, 42.60],
      loc('蒙古西征打通中亞通道，造紙術等技術經中亞傳入西亞再達歐洲。', '蒙古西征打通中亚通道，造纸术等技术经中亚传入西亚再达欧洲。', 'Mongol campaigns linked Central Asia, along which papermaking and other crafts spread west.'),
      { name: loc('中亞通道', '中亚通道', 'Central Asia'), showLabel: true },
    ),
    svgTerritory(
      EUR,
      'north-yuan',
      'xiajin',
      1234,
      projectPts(EUR, [[98.00, 43.50], [125.00, 43.50], [124.00, 33.20], [98.00, 33.20]]),
      [116.00, 35.60],
      loc('蒙古先滅西夏（1227）與金（1234）；1271 年忽必烈建元，翌年定都大都（今北京）。', '蒙古先灭西夏（1227）与金（1234）；1271 年忽必烈建元，翌年定都大都（今北京）。', 'Mongols took Western Xia (1227) and Jin (1234); Kublai named the dynasty Yuan (1271) and Dadu (1272).'),
      { name: loc('大都北方', '大都北方', 'Dadu & North'), showLabel: true },
    ),
    svgTerritory(
      EUR,
      'tibet-xuanzheng',
      'tibet',
      1271,
      projectPts(EUR, [[79.00, 36.00], [97.00, 36.00], [97.00, 27.50], [79.00, 27.50]]),
      [85.20, 33.20],
      loc('元朝設宣政院，專責處理佛教與西藏地區事務。', '元朝设宣政院，专责处理佛教与西藏地区事务。', 'Yuan created the Xuanzhengyuan to handle Buddhist and Tibetan affairs.'),
      { name: loc('西藏', '西藏', 'Tibet'), showLabel: true },
    ),
    svgTerritory(
      EUR,
      'south-song-coast',
      'song',
      1279,
      projectPts(EUR, [[100.00, 32.50], [123.50, 32.50], [122.00, 20.50], [100.00, 20.50]]),
      [103.50, 23.00],
      loc('1271 年建元時南宋仍存於臨安；1276 年元軍入臨安，1279 年崖山之戰後南宋滅亡。', '1271 年建元时南宋仍存于临安；1276 年元军入临安，1279 年崖山之战后南宋灭亡。', 'Southern Song still ruled in 1271; Yuan entered Lin’an (1276) and defeated Song at Yamen (1279).'),
      { name: loc('南宋東南', '南宋东南', 'South Coast'), showLabel: true },
    ),
  ],
  capitals: [
    capital(EUR, 'karakoram', 'yuan', loc('和林', '和林', 'Karakorum'), 102.85, 47.21, { dx: 16, dy: -12 }, { dx: 18, dy: -14 }, loc('蒙古帝國早期政治中心哈拉和林。', '蒙古帝国早期政治中心哈拉和林。', 'Early Mongol capital of Karakorum.'), { territoryId: 'mongol-steppe', phases: [0, 1, 2] }),
    capital(EUR, 'samarkand', 'west', loc('撒馬爾罕', '撒马尔罕', 'Samarkand'), 66.96, 39.65, { dx: -18, dy: 18 }, { dx: -18, dy: 20 }, loc('中亞陸上商貿與造紙技術轉傳重鎮。', '中亚陆上商贸与造纸技术转传重镇。', 'Major Central Asian relay hub for overland trade and papermaking.'), { territoryId: 'central-west-asia', phases: [1, 4] }),
    capital(EUR, 'xingqing', 'xiajin', loc('興慶', '兴庆', 'Xingqing'), 106.27, 38.47, { dx: -16, dy: -12 }, { dx: -16, dy: -12 }, loc('西夏都城興慶府，1227 年滅亡。', '西夏都城兴庆府，1227 年灭亡。', 'Western Xia capital, conquered in 1227.'), { territoryId: 'north-yuan', phases: [0, 1] }),
    capital(EUR, 'dadu', 'yuan', loc('大都', '大都', 'Dadu'), 116.40, 39.90, { dx: 16, dy: 16 }, { dx: 16, dy: 18 }, loc('1272 年命名的元朝都城大都（今北京），設中書省。', '1272 年命名的元朝都城大都（今北京），设中书省。', 'Yuan capital Dadu (modern Beijing), seat of the Zhongshusheng.'), { territoryId: 'north-yuan', phases: [2, 3, 4] }),
    capital(EUR, 'lhasa', 'tibet', loc('西藏方向', '西藏方向', 'Tibet'), 91.17, 29.65, { dx: 16, dy: -12 }, { dx: 18, dy: -14 }, loc('元朝宣政院兼管西藏與佛教事務。', '元朝宣政院兼管西藏与佛教事务。', 'Region overseen by the Yuan Xuanzhengyuan.'), { territoryId: 'tibet-xuanzheng', phases: [2] }),
    capital(EUR, 'linan', 'song', loc('臨安', '临安', 'Lin’an'), 120.15, 30.27, { dx: 18, dy: -12 }, { dx: 18, dy: -14 }, loc('南宋都城臨安，1276 年元軍進入。', '南宋都城临安，1276 年元军进入。', 'Southern Song capital, entered by Yuan in 1276.'), { territoryId: 'south-song-coast', phases: [0, 2, 3] }),
    capital(EUR, 'quanzhou', 'song', loc('泉州', '泉州', 'Quanzhou'), 118.67, 24.87, { dx: 18, dy: 12 }, { dx: 18, dy: 14 }, loc('宋元重要海上貿易港泉州。', '宋元重要海上贸易港泉州。', 'Key Song–Yuan maritime trading port.'), { territoryId: 'south-song-coast', phases: [3, 4] }),
    capital(EUR, 'yamen', 'song', loc('崖山', '崖山', 'Yamen'), 113.07, 22.18, { dx: -18, dy: 18 }, { dx: -18, dy: 20 }, loc('1279 年崖山之戰，南宋滅亡。', '1279 年崖山之战，南宋灭亡。', 'Site of the 1279 Battle of Yamen, ending Southern Song.'), { territoryId: 'south-song-coast', phases: [3] }),
  ],
  phases: [
    {
      id: 'temujin-1206',
      year: 1206,
      yearLabel: loc('1206 年', '1206 年', '1206'),
      stepLabel: loc('統一蒙古', '统一蒙古', '1206 Steppe'),
      balanceNote: loc('鐵木真統一蒙古各部稱成吉思汗，中原與南方仍分由西夏、金與南宋統治。', '铁木真统一蒙古各部称成吉思汗，中原与南方仍分由西夏、金与南宋统治。', 'Genghis Khan unites the steppe while Western Xia, Jin and Southern Song still rule.'),
      fallen: null,
      label: loc('1206 年鐵木真統一蒙古', '1206 年铁木真统一蒙古', 'Temujin unites the Mongols (1206)'),
      summary: loc('1206 年，鐵木真統一蒙古各部，獲尊為成吉思汗。此時北方仍有西夏與金，南方仍是南宋，歐亞陸上與海上商路各自運作。', '1206 年，铁木真统一蒙古各部，获尊为成吉思汗。此时北方仍有西夏与金，南方仍是南宋，欧亚陆上与海上商路各自运作。', 'In 1206 Temujin united the Mongol tribes as Genghis Khan, while Western Xia, Jin and Southern Song still held China.'),
      keyTakeaway: loc('蒙古崛起於草原，統一中國與西征均在往後數十年間分階段進行。', '蒙古崛起于草原，统一中国与西征均在往后数十年间分阶段进行。', 'Mongol unification of the steppe preceded decades of separate campaigns.'),
      ownership: { 'mongol-steppe': 'yuan', 'central-west-asia': 'west', 'north-yuan': 'xiajin', 'tibet-xuanzheng': 'tibet', 'south-song-coast': 'song' },
      arrows: [],
      highlightCapitals: ['karakoram', 'xingqing', 'linan'],
      relatedFigures: ['temujin'],
      relatedComics: [],
    },
    {
      id: 'west-and-jin-1234',
      year: 1234,
      yearLabel: loc('1219–1234 年', '1219–1234 年', '1219–1234'),
      stepLabel: loc('西征滅夏金', '西征灭夏金', '1219–1234'),
      balanceNote: loc('蒙古西征打通中亞，並先後滅西夏（1227）與金（1234）。', '蒙古西征打通中亚，并先后灭西夏（1227）与金（1234）。', 'Mongols reach Central Asia and conquer Western Xia (1227) and Jin (1234).'),
      fallen: 'xiajin',
      label: loc('西征中亞與滅西夏、金', '西征中亚与灭西夏、金', 'Western campaigns and fall of Xia and Jin'),
      summary: loc('成吉思汗與繼承者向西到達中亞和東歐，又於 1227 年滅西夏、1234 年滅金，並重用耶律楚材等人協助整頓稅制與管治北方。', '成吉思汗与继承者向西到达中亚和东欧，又于 1227 年灭西夏、1234 年灭金，并重用耶律楚材等人协助整顿税制与管治北方。', 'Genghis Khan and his heirs drove across Central Asia, conquered Western Xia (1227) and Jin (1234), and turned to advisers like Yelü Chucai to govern northern tax systems.'),
      keyTakeaway: loc('跨區域版圖既靠軍事擴張，也需倚靠官員整頓賦稅與驛站。', '跨区域版图既靠军事扩张，也需倚靠官员整顿赋税与驿站。', 'Holding a vast realm demanded tax advisers and administration, not conquest alone.'),
      ownership: { 'mongol-steppe': 'yuan', 'central-west-asia': 'yuan', 'north-yuan': 'yuan', 'tibet-xuanzheng': 'tibet', 'south-song-coast': 'song' },
      arrows: [
        makeArrow('kara-samarkand', myPlaces.karakoram, myPlaces.samarkand, loc('西征中亞', '西征中亚', 'To Central Asia'), -28, null, null, 'campaign', { labelPos: { x: 356, y: 108 }, labelPosEn: { x: 356, y: 106 } }),
        makeArrow('kara-xingqing', myPlaces.karakoram, myPlaces.xingqing, loc('滅西夏金', '灭西夏金', 'Xia & Jin'), 22, null, null, 'campaign', { labelPos: { x: 472, y: 172 }, labelPosEn: { x: 474, y: 172 } }),
      ],
      highlightCapitals: ['karakoram', 'samarkand', 'xingqing'],
      relatedFigures: ['temujin', 'yelu-chucai'],
      relatedComics: [],
    },
    {
      id: 'dadu-1271',
      year: 1271,
      yearLabel: loc('1271–1272 年', '1271–1272 年', '1271–1272'),
      stepLabel: loc('建元定都', '建元定都', '1271 Yuan'),
      balanceNote: loc('1271 年忽必烈定國號大元、1272 年定都大都；此時南宋仍在臨安。', '1271 年忽必烈定国号大元、1272 年定都大都；此时南宋仍在临安。', 'Kublai founds Yuan (1271) and Dadu (1272) while Southern Song still exists.'),
      fallen: null,
      label: loc('1271 年建元定都大都與宣政院', '1271 年建元定都大都与宣政院', 'Founding of Yuan (1271), Dadu and Tibet'),
      summary: loc('1271 年忽必烈定國號「大元」，1272 年把今北京一帶的都城定名為大都，並以宣政院管理佛教與西藏事務。必須留意：建元之時，南宋仍在臨安發號施令。', '1271 年忽必烈定国号「大元」，1272 年把今北京一带的都城定名为大都，并以宣政院管理佛教与西藏事务。必须留意：建元之时，南宋仍在临安发号施令。', 'In 1271 Kublai named the dynasty Da Yuan and in 1272 named Dadu, while overseeing Tibet via the Xuanzhengyuan. Crucially, Southern Song still ruled in Lin’an.'),
      keyTakeaway: loc('元朝建立（1271）不等於南宋已經滅亡（1279）。', '元朝建立（1271）不等于南宋已经灭亡（1279）。', 'Yuan’s founding in 1271 happened eight years before Southern Song fell in 1279.'),
      ownership: { 'mongol-steppe': 'yuan', 'central-west-asia': 'yuan', 'north-yuan': 'yuan', 'tibet-xuanzheng': 'yuan', 'south-song-coast': 'song' },
      arrows: [
        makeArrow('kara-dadu', myPlaces.karakoram, myPlaces.dadu, loc('遷都大都', '迁都大都', 'Move to Dadu'), -26, null, null, 'migration', { labelPos: { x: 604, y: 112 }, labelPosEn: { x: 608, y: 110 } }),
        makeArrow('dadu-lhasa', myPlaces.dadu, myPlaces.lhasa, loc('宣政院管轄', '宣政院管辖', 'Xuanzhengyuan'), -24, null, null, 'trade', { labelPos: { x: 525, y: 312 }, labelPosEn: { x: 525, y: 312 } }),
      ],
      highlightCapitals: ['karakoram', 'dadu', 'lhasa', 'linan'],
      relatedFigures: ['kublai', 'guo-shoujing'],
      relatedComics: [],
    },
    {
      id: 'yamen-1279',
      year: 1279,
      yearLabel: loc('1276–1279 年', '1276–1279 年', '1276–1279'),
      stepLabel: loc('臨安至崖山', '临安至崖山', '1276–1279'),
      balanceNote: loc('1276 年元軍進入臨安，宋室沿海撤退經今香港一帶，1279 年崖山滅宋。', '1276 年元军进入临安，宋室沿海撤退经今香港一带，1279 年崖山灭宋。', 'Yuan takes Lin’an (1276) and ends Southern Song at Yamen (1279).'),
      fallen: 'song',
      label: loc('從臨安到 1279 年崖山之戰', '从临安到 1279 年崖山之战', 'From Lin’an (1276) to Yamen (1279)'),
      summary: loc('1276 年元軍進入臨安，部分宋臣帶着幼主經泉州沿海向南撤退抵抗（九龍宋王臺即與此有關）。至 1279 年崖山海戰宋軍戰敗，元朝才完成全國統一。', '1276 年元军进入临安，部分宋臣带着幼主经泉州沿海向南撤退抵抗（九龙宋王台即与此有关）。至 1279 年崖山海战宋军战败，元朝才完成全国统一。', 'Yuan took Lin’an in 1276; loyalists retreated down the coast past Quanzhou and Kowloon until the 1279 Battle of Yamen completed Yuan unification.'),
      keyTakeaway: loc('全國統一完成於 1279 年崖山，而非 1271 年改號大元。', '全国统一完成于 1279 年崖山，而非 1271 年改号大元。', 'Yuan completed unification at Yamen in 1279, not when declaring the dynasty in 1271.'),
      ownership: { 'mongol-steppe': 'yuan', 'central-west-asia': 'yuan', 'north-yuan': 'yuan', 'tibet-xuanzheng': 'yuan', 'south-song-coast': 'yuan' },
      arrows: [
        makeWaypointArrow(EUR, 'dadu-linan-yamen', [[116.40, 39.90], [120.15, 30.27], [118.67, 24.87], [113.07, 22.18]], loc('南下至崖山', '南下至崖山', 'To Yamen'), 'campaign', { labelPos: { x: 752, y: 248 }, labelPosEn: { x: 756, y: 246 } }),
      ],
      highlightCapitals: ['dadu', 'linan', 'quanzhou', 'yamen'],
      relatedFigures: ['kublai', 'wen-tianxiang'],
      relatedComics: [],
    },
    {
      id: 'relays-exchange',
      year: 1300,
      yearLabel: loc('13–14 世紀', '13–14 世纪', '13th–14th c.'),
      stepLabel: loc('驛站與西傳', '驿站与西传', 'Relays & exchange'),
      balanceNote: loc('行省與驛站連通陸上商路，泉州等港口接通海路，推動技術西傳。', '行省与驿站连通陆上商路，泉州等港口接通海路，推动技术西传。', 'Relay stations and ports carried crafts, paper and maritime navigation across Eurasia.'),
      fallen: null,
      label: loc('驛站網絡與四大發明西傳', '驿站网络与四大发明西传', 'Postal relays and technology moving west'),
      summary: loc('元朝以行省管理地方，沿路設驛站快傳公文與招待使者。商旅與工匠頻繁往來：造紙術經中亞傳至西亞與歐洲，指南針、火藥與印刷術亦各經不同途徑與時期向外傳播並獲改良。', '元朝以行省管理地方，沿路设驿站快传公文与招待使者。商旅与工匠频繁往来：造纸术经中亚传至西亚与欧洲，指南针、火药与印刷术亦各经不同途径与时期向外传播并获改良。', 'Provincial rule and relay stations supported bustling overland and sea travel: papermaking reached West Asia and Europe via Central Asia, while printing, gunpowder and the compass spread by distinct routes and dates.'),
      keyTakeaway: loc('討論四大發明西傳，應分開看不同技術的時間、路線與在地改良。', '讨论四大发明西传，应分开看不同技术的时间、路线与在地改良。', 'Treat each invention’s westward spread separately by date, route and local adaptation.'),
      ownership: { 'mongol-steppe': 'yuan', 'central-west-asia': 'yuan', 'north-yuan': 'yuan', 'tibet-xuanzheng': 'yuan', 'south-song-coast': 'yuan' },
      arrows: [
        makeWaypointArrow(EUR, 'overland-tech-west', [[116.40, 39.90], [95.00, 40.20], [82.00, 41.20], [66.96, 39.65]], loc('驛站與技術西傳', '驿站与技术西传', 'Overland relay & crafts'), 'trade', { labelPos: { x: 430, y: 170 }, labelPosEn: { x: 428, y: 168 } }),
        makeWaypointArrow(EUR, 'sea-compass-west', [[118.67, 24.87], [114.50, 17.50], [104.00, 5.50], [92.00, 6.00]], loc('泉州海路西行', '泉州海路西行', 'Quanzhou sea route'), 'sea', { labelPos: { x: 642, y: 454 }, labelPosEn: { x: 646, y: 458 } }),
      ],
      highlightCapitals: ['dadu', 'samarkand', 'quanzhou'],
      relatedFigures: ['kublai', 'guo-shoujing'],
      relatedComics: [],
    },
  ],
};

for (const sim of [fiveDynastiesSong, songLiaoJin, mongolYuan]) {
  assertSimTopology(sim);
  const out = join(OUT_DIR, `${sim.id}.json`);
  writeFileSync(out, `${JSON.stringify(sim, null, 2)}\n`);
  console.log(`Wrote ${out}`);
  for (const c of sim.capitals) console.log(`  ${c.id}: ${c.x}, ${c.y}`);
}
