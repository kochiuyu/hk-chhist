#!/usr/bin/env node
/**
 * Project Batch L S1 atlas simulations covering the final 3 S1 lessons:
 *   1. warring-states-annexation-shift (spring-autumn-warring-states)
 *   2. wei-jin-grotto-transmission (wei-jin-culture, silk-road-overland)
 *   3. tang-founding-unification-frontier (tang-founding-prosperity)
 *
 * Uses exact Natural Earth 1:10m Albers projections via shared base maps and
 * river/ridge snapping. Usage: node scripts/project-s1-batch-l-simulations.mjs
 */
import { writeFileSync, readFileSync } from 'node:fs';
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
const OUT_DIR = join(ROOT, 'src/data/s1/simulations');
const CHINA = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/china-base-map.json'), 'utf8'));
const SILK = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/silk-road-overland-base-map.json'), 'utf8'));

const DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，分區邊界貼合黃河、淮河、秦嶺與山脊，只顯示相對範圍與進軍方向，並非精確古界。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，分区边界贴合黄河、淮河、秦岭与山脊，只显示相对范围与进军方向，并非精确古界。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Theatre zones follow river and ridge lines to show approximate extent and campaign directions, not precise ancient borders.',
);

const ROUTE_DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製。石窟分布與傳播路線只標示相對位置與走向，並非精確古道或政區界線。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制。石窟分布与传播路线只标示相对位置与走向，并非精确古道或政区界线。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Cave clusters and transmission arrows show relative locations and directions, not precise ancient roads or borders.',
);

const Y_FULL = riverPolyline(CHINA, 'yellow-river', 1.1);
const HU_FULL = riverPolyline(CHINA, 'huai-river', 1.1);

function sliceRiver(pts, aLonLat, bLonLat) {
  const ia = nearestIdx(pts, projectOn(CHINA, aLonLat[0], aLonLat[1]));
  const ib = nearestIdx(pts, projectOn(CHINA, bLonLat[0], bLonLat[1]));
  return ia <= ib ? pts.slice(ia, ib + 1) : pts.slice(ib, ia + 1).reverse();
}

// ───────────────────────────────────────────────────────────────────────────
// 1. From hegemony to annexation: Partition of Jin and Changping (632–260 BCE)
// ───────────────────────────────────────────────────────────────────────────
const WS_Y_TG = Y_FULL[nearestIdx(Y_FULL, projectOn(CHINA, 110.28, 34.62))];
const WS_Y_372 = Y_FULL[nearestIdx(Y_FULL, projectOn(CHINA, 110.50, 37.20))];
const WS_Y_395 = Y_FULL[nearestIdx(Y_FULL, projectOn(CHINA, 111.00, 39.50))];
const WS_QL = ridgeSlice(CHINA, 'qinling', [106.20, 34.05], [110.55, 33.42]);

// Shared boundary vertices so neighbouring states interlock cleanly.
const WS_PT_QIN_NW = projectOn(CHINA, 106.20, 37.20);
const WS_PT_QL_E = projectOn(CHINA, 110.55, 33.42);
const WS_PT_SH_S1 = projectOn(CHINA, 112.10, 33.65);
const WS_PT_SH_SE = projectOn(CHINA, 114.05, 33.75);
const WS_PT_SH_M = projectOn(CHINA, 113.70, 35.15);
const WS_PT_SH_NE = projectOn(CHINA, 113.75, 36.25);
const WS_PT_SH_NW = projectOn(CHINA, 112.05, 36.65);
const WS_PT_ZN_NE = projectOn(CHINA, 115.60, 38.75);
const WS_PT_ZN_E1 = projectOn(CHINA, 115.60, 36.45);
const WS_PT_WEI_NE = projectOn(CHINA, 116.15, 36.15);
const WS_PT_WEI_SE = projectOn(CHINA, 116.15, 33.50);
const WS_PT_CHU_E1 = projectOn(CHINA, 118.90, 33.45);
const WS_PT_CHU_E2 = projectOn(CHINA, 120.20, 31.65);

const WS_QIN_ZHAO_EDGE = sliceRiver(Y_FULL, [110.50, 37.20], [111.00, 39.50]);
const WS_QIN_SH_EDGE = sliceRiver(Y_FULL, [110.28, 34.62], [110.50, 37.20]);
const WS_SH_ZN_EDGE = [WS_PT_SH_NE, WS_PT_SH_NW, WS_Y_372];
const WS_SH_WEI_EDGE = [WS_PT_SH_SE, WS_PT_SH_M, WS_PT_SH_NE];
const WS_ZN_WEI_EDGE = [WS_PT_SH_NE, WS_PT_ZN_E1];
const WS_QI_COAST = projectPts(CHINA, [
  [118.85, 38.05], [120.95, 37.85], [122.40, 37.35], [121.35, 36.35], [119.85, 35.15], [119.25, 34.05],
]);
const WS_YAN_COAST = projectPts(CHINA, [
  [117.75, 39.05], [119.55, 39.85], [121.25, 40.75], [119.65, 41.65], [116.05, 41.45], [114.20, 40.45], [114.05, 39.25],
]);

const wsPlaces = {
  xianyang: xy(CHINA, 108.71, 34.34),
  xintian: xy(CHINA, 111.35, 35.62),
  chengpu: xy(CHINA, 115.46, 35.72),
  handan: xy(CHINA, 114.49, 36.61),
  daliang: xy(CHINA, 114.31, 34.79),
  xinzheng: xy(CHINA, 113.74, 34.39),
  changping: xy(CHINA, 112.92, 35.80),
  linzi: xy(CHINA, 118.31, 36.82),
  ying: xy(CHINA, 112.19, 30.35),
  ji: xy(CHINA, 116.40, 39.90),
};

const warringStates = {
  id: 'warring-states-annexation-shift',
  grade: 's1',
  topicId: 'spring-autumn-warring-states',
  periodId: 'prehistoric-xia-shang-zhou',
  baseMapId: 'china-warring-states',
  showPasses: true,
  terrainLabelOffsets: { taihang: { dx: 14, dy: -66 } },
  homeFactionId: 'qin',
  balanceMode: 'conflict',
  balanceTitle: loc('列國勢力', '列国势力', 'Rival states'),
  title: loc('從爭霸到兼併：三家分晉與長平之戰', '从争霸到兼并：三家分晋与长平之战', 'From hegemony to annexation: Partition of Jin and Changping'),
  subtitle: loc('公元前 632–前 260 年｜由城濮會盟到三家分晉、商鞅變法與長平決戰', '公元前 632–前 260 年｜由城濮会盟到三家分晋、商鞅变法与长平决战', '632–260 BCE · From Chengpu’s alliance to the partition of Jin, Shang Yang’s reforms and Changping'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('春秋', '春秋', 'Spring & Autumn'),
  unifiedNote: loc('長平之戰後，趙軍元氣大傷，秦奪得上黨並取得兼併優勢，距公元前 221 年統一尚餘數十年。', '长平之战后，赵军元气大伤，秦夺得上党并取得兼并优势，距公元前 221 年统一尚余数十年。', 'After Changping, Zhao was crippled and Qin absorbed Shangdang, gaining a decisive edge decades before unification in 221 BCE.'),
  factions: [
    { id: 'qin', name: loc('秦', '秦', 'Qin'), color: '#7a2e24', ink: '#fff8ee' },
    { id: 'jin', name: loc('晉', '晋', 'Jin'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'zhao', name: loc('趙', '赵', 'Zhao'), color: '#456978', ink: '#fff8ee' },
    { id: 'wei', name: loc('魏', '魏', 'Wei'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'han', name: loc('韓', '韩', 'Han'), color: '#b56e35', ink: '#fff8ee' },
    { id: 'qi', name: loc('齊', '齐', 'Qi'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'chu', name: loc('楚', '楚', 'Chu'), color: '#5c4b7d', ink: '#fff8ee' },
    { id: 'yan', name: loc('燕', '燕', 'Yan'), color: '#5c6b54', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      CHINA,
      'guanzhong',
      'qin',
      null,
      stitchSvg(
        [WS_PT_QIN_NW],
        [WS_Y_372],
        rev(WS_QIN_SH_EDGE),
        [WS_PT_QL_E],
        rev(WS_QL),
      ),
      [107.15, 36.25],
      loc('秦以關中為根據地，依託函谷關與秦嶺天險。商鞅變法後，耕戰與縣制使秦能長期動員。', '秦以关中为根据地，依托函谷关与秦岭天险。商鞅变法后，耕战与县制使秦能长期动员。', 'Qin held Guanzhong behind Hangu Pass and the Qinling peaks. After Shang Yang’s reforms, farming, military merit and counties sustained long wars.'),
      { name: loc('關中', '关中', 'Guanzhong'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'shanxi-north',
      'zhao',
      null,
      stitchSvg(
        WS_QIN_ZHAO_EDGE,
        [WS_Y_395],
        projectPts(CHINA, [[114.05, 39.25]]),
        [WS_PT_ZN_NE, WS_PT_ZN_E1],
        rev(WS_ZN_WEI_EDGE),
        [WS_PT_SH_NW, WS_Y_372],
      ),
      [112.60, 38.25],
      loc('三家分晉後，趙據太行東西與邯鄲，北方鄰近草原，後來推行胡服騎射加強戰力。', '三家分晋后，赵据太行东西与邯郸，北方邻近草原，后来推行胡服骑射加强战力。', 'After the partition of Jin, Zhao held lands across the Taihang range around Handan, flanking the northern frontier.'),
      { name: loc('晉北', '晋北', 'N. Jin'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'shangdang',
      'han',
      -260,
      stitchSvg(
        WS_QIN_SH_EDGE,
        rev(WS_SH_ZN_EDGE),
        rev(WS_SH_WEI_EDGE),
        [WS_PT_SH_S1, WS_PT_QL_E, WS_Y_TG],
      ),
      [112.50, 33.80],
      loc('上黨高地扼守太行與中原之間，並連接韓都新鄭。公元前 260 年秦趙在此決戰長平。', '上党高地扼守太行与中原之间，并连接韩都新郑。公元前 260 年秦赵在此决战长平。', 'The Shangdang highland commanded the Taihang approaches and connected south to Han’s capital Xinzheng. In 260 BCE Qin and Zhao fought decisively at Changping.'),
      { name: loc('上黨', '上党', 'Shangdang'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'wei-core',
      'wei',
      null,
      stitchSvg(
        WS_SH_WEI_EDGE,
        [WS_PT_ZN_E1, WS_PT_WEI_NE],
        [WS_PT_WEI_SE, WS_PT_SH_SE],
      ),
      [115.85, 34.00],
      loc('城濮之戰在黃河中下游一帶。戰國時魏據中原腹地，魏文侯任用李悝變法，是最早強盛的諸侯。', '城濮之战在黄河中下游一带。战国时魏据中原腹地，魏文侯任用李悝变法，是最早强盛的诸侯。', 'Chengpu lay near the middle–lower Yellow River. In the Warring States era, Wei held the Central Plain and reformed early under Marquis Wen and Li Kui.'),
      { name: loc('中原', '中原', 'Wei'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'qi-east',
      'qi',
      null,
      stitchSvg(
        [WS_PT_WEI_NE],
        sliceRiver(Y_FULL, [116.25, 36.35], [118.85, 38.05]),
        WS_QI_COAST,
        [WS_PT_WEI_SE],
      ),
      [118.55, 35.65],
      loc('齊國位於山東半島，憑魚鹽之利富強。春秋齊桓公任用管仲會盟稱霸，戰國仍是東方大國。', '齐国位于山东半岛，凭鱼盐之利富强。春秋齐桓公任用管仲会盟称霸，战国仍是东方大国。', 'Qi held Shandong with rich fish and salt resources. Duke Huan and Guan Zhong led Spring and Autumn alliances; Qi stayed a major eastern rival.'),
      { name: loc('齊', '齐', 'Qi'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'yan-north',
      'yan',
      null,
      stitchSvg(
        [WS_PT_ZN_NE],
        projectPts(CHINA, [[117.75, 39.05]]),
        WS_YAN_COAST,
        [WS_PT_ZN_NE],
      ),
      [115.60, 40.40],
      loc('燕國遠處東北，都城在薊。面對強秦威脅，燕國既參與合縱，亦曾在前 227 年派荊軻行刺。', '燕国远处东北，都城在蓟。面对强秦威胁，燕国既参与合纵，亦曾在前 227 年派荆轲行刺。', 'Yan lay in the far northeast with its capital at Ji. Threatened by Qin, it joined vertical alliances and later backed Jing Ke’s attempt in 227 BCE.'),
      { name: loc('燕', '燕', 'Yan'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'chu-south',
      'chu',
      null,
      stitchSvg(
        [WS_PT_QL_E, WS_PT_SH_S1, WS_PT_SH_SE, WS_PT_WEI_SE, WS_PT_CHU_E1, WS_PT_CHU_E2],
        projectPts(CHINA, [[118.65, 28.40], [112.15, 27.60], [107.15, 28.60], [106.55, 31.80]]),
        [WS_PT_QL_E],
      ),
      [116.50, 31.60],
      loc('楚國疆域廣闊，涵蓋長江與漢水中下游。春秋與晉爭霸，戰國悼王時任用吳起變法。', '楚国疆域广阔，涵盖长江与汉水中下游。春秋与晋争霸，战国悼王时任用吴起变法。', 'Chu spanned the middle Yangzi and Han valleys. It rivalled Jin in the Spring and Autumn period and later backed Wu Qi’s reforms under King Dao.'),
      { name: loc('楚', '楚', 'Chu'), showLabel: true },
    ),
  ],
  capitals: [
    capital(CHINA, 'xianyang', 'qin', loc('咸陽', '咸阳', 'Xianyang'), 108.71, 34.34, { dx: -18, dy: -16 }, { dx: -22, dy: -18 }, loc('戰國秦都咸陽（商鞅變法後遷入）。', '战国秦都咸阳（商鞅变法后迁入）。', 'Qin capital Xianyang (occupied after Shang Yang’s reforms).'), { territoryId: 'guanzhong', phases: [0, 1, 2, 3, 4] }),
    capital(CHINA, 'xintian', 'jin', loc('新田', '新田', 'Xintian'), 111.35, 35.62, { dx: -16, dy: -16 }, { dx: -20, dy: -18 }, loc('晉國後期都城新田（今山西侯馬一帶）。', '晋国后期都城新田（今山西侯马一带）。', 'Late Jin capital at Xintian (near modern Houma, Shanxi).'), { territoryId: 'shangdang', phases: [0] }),
    capital(CHINA, 'chengpu', 'jin', loc('城濮', '城濮', 'Chengpu'), 115.46, 35.72, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('公元前 632 年晉楚決戰城濮，晉勝後會盟諸侯。', '公元前 632 年晋楚决战城濮，晋胜后会盟诸侯。', 'Site of the 632 BCE Battle of Chengpu, where Jin defeated Chu and claimed hegemony.'), { territoryId: 'wei-core', phases: [0] }),
    capital(CHINA, 'handan', 'zhao', loc('邯鄲', '邯郸', 'Handan'), 114.49, 36.61, { dx: 18, dy: -14 }, { dx: 20, dy: -16 }, loc('趙國都城邯鄲，扼守太行東麓。', '赵国都城邯郸，扼守太行东麓。', 'Zhao’s capital Handan at the eastern foot of the Taihang range.'), { territoryId: 'shanxi-north', phases: [1, 3, 4] }),
    capital(CHINA, 'daliang', 'wei', loc('大梁', '大梁', 'Daliang'), 114.31, 34.79, { dx: 18, dy: -16 }, { dx: 20, dy: -18 }, loc('魏國遷都大梁（今河南開封）。', '魏国迁都大梁（今河南开封）。', 'Wei’s later capital Daliang (modern Kaifeng).'), { territoryId: 'wei-core', phases: [1, 2, 3] }),
    capital(CHINA, 'xinzheng', 'han', loc('新鄭', '新郑', 'Xinzheng'), 113.74, 34.39, { dx: 14, dy: 24 }, { dx: 14, dy: 26 }, loc('韓國都城新鄭，地處中原要道。', '韩国都城新郑，地处中原要道。', 'Han’s capital Xinzheng, straddling Central Plain routes.'), { territoryId: 'shangdang', phases: [1, 3] }),
    capital(CHINA, 'changping', 'zhao', loc('長平', '长平', 'Changping'), 112.92, 35.80, { dx: 14, dy: 24 }, { dx: 14, dy: 26 }, loc('公元前 260 年秦趙長平決戰地。', '公元前 260 年秦赵长平决战地。', 'Site of the 260 BCE Battle of Changping between Qin and Zhao.'), { territoryId: 'shangdang', phases: [4] }),
    capital(CHINA, 'linzi', 'qi', loc('臨淄', '临淄', 'Linzi'), 118.31, 36.82, { dx: 18, dy: -16 }, { dx: 20, dy: -18 }, loc('齊國都城臨淄，商貿與學術繁盛。', '齐国都城临淄，商贸与学术繁盛。', 'Qi’s capital Linzi, a centre of trade and scholarship.'), { territoryId: 'qi-east', phases: [0, 1, 3] }),
    capital(CHINA, 'ying', 'chu', loc('郢', '郢', 'Ying'), 112.19, 30.35, { dx: -18, dy: 18 }, { dx: -22, dy: 20 }, loc('楚國都城郢，位於長江中游。', '楚国都城郢，位于长江中游。', 'Chu’s capital Ying on the middle Yangzi.'), { territoryId: 'chu-south', phases: [0, 1, 2, 3] }),
    capital(CHINA, 'ji', 'yan', loc('薊', '蓟', 'Ji'), 116.40, 39.90, { dx: -18, dy: 18 }, { dx: -22, dy: 20 }, loc('燕國都城薊（今北京一帶）。', '燕国都城蓟（今北京一带）。', 'Yan’s capital Ji (modern Beijing area).'), { territoryId: 'yan-north', phases: [1, 3] }),
  ],
  phases: [
    {
      id: 'chengpu-hegemony',
      year: -632,
      yearLabel: loc('公元前 632 年', '公元前 632 年', '632 BCE'),
      stepLabel: loc('城濮爭霸', '城濮争霸', 'Chengpu'),
      balanceNote: loc('春秋爭霸以會盟領導為主，戰敗國仍保國君與疆土。', '春秋争霸以会盟领导为主，战败国仍保国君与疆土。', 'Spring and Autumn hegemons led alliances; defeated states usually kept their rulers.'),
      fallen: null,
      label: loc('城濮之戰與會盟稱霸', '城濮之战与会盟称霸', 'Battle of Chengpu and alliance hegemony'),
      summary: loc('春秋時，齊桓公任用管仲，前 651 年會盟葵丘。前 632 年，晉文公在城濮擊敗楚軍，隨後召集諸侯會盟稱霸。此時霸主爭奪的是盟會領導權，楚國戰敗後仍保有國君和軍隊。', '春秋时，齐桓公任用管仲，前 651 年会盟葵丘。前 632 年，晋文公在城濮击败楚军，随后召集诸侯会盟称霸。此时霸主争夺的是盟会领导权，楚国战败后仍保有国君和军队。', 'In the Spring and Autumn era, Duke Huan of Qi and Guan Zhong held the 651 BCE Kuiqiu covenant. In 632 BCE Duke Wen of Jin defeated Chu at Chengpu and led an alliance. Hegemons sought leadership of treaties; Chu kept its ruler and army.'),
      keyTakeaway: loc('春秋霸主靠盟約維持領導，不同於戰國直接吞併土地。', '春秋霸主靠盟约维持领导，不同于战国直接吞并土地。', 'Spring and Autumn hegemony relied on covenants, unlike Warring States annexation.'),
      ownership: { guanzhong: 'qin', 'shanxi-north': 'jin', shangdang: 'jin', 'wei-core': 'jin', 'qi-east': 'qi', 'yan-north': 'yan', 'chu-south': 'chu' },
      arrows: [
        makeArrow('chu-north-chengpu', wsPlaces.ying, wsPlaces.chengpu, loc('楚軍北上', '楚军北上', 'Chu advances north'), -32, { x: 24, y: 12 }, { x: 28, y: 16 }, 'campaign'),
        makeArrow('jin-chengpu', wsPlaces.xintian, wsPlaces.chengpu, loc('晉迎戰城濮', '晋迎战城濮', 'Jin to Chengpu'), -26, { x: 0, y: -14 }, { x: 0, y: -18 }, 'campaign'),
      ],
      highlightCapitals: ['xintian', 'chengpu', 'ying', 'linzi'],
      relatedFigures: ['duke-wen-jin', 'king-cheng-chu', 'duke-huan-qi', 'guan-zhong'],
      relatedComics: ['guanzhong-kuaiqiu'],
    },
    {
      id: 'partition-of-jin',
      year: -403,
      yearLabel: loc('公元前 403 年', '公元前 403 年', '403 BCE'),
      stepLabel: loc('三家分晉', '三家分晋', 'Jin split'),
      balanceNote: loc('韓、趙、魏獲周室承認為諸侯，七雄並立兼併時代開啟。', '韩、赵、魏获周室承认为诸侯，七雄并立兼并时代开启。', 'Han, Zhao and Wei are recognised as states, opening the Warring States rivalry.'),
      fallen: 'jin',
      label: loc('三家分晉與七雄並立', '三家分晋与七雄并立', 'Partition of Jin and the Seven States'),
      summary: loc('晉國內部大夫勢力坐大，韓、趙、魏三家瓜分晉國土地，於公元前 403 年獲周天子承認為諸侯。此後秦、楚、齊、燕、韓、趙、魏七雄並立，戰爭目標轉為消滅對手、直接管轄其土地與人口。', '晋国内部大夫势力坐大，韩、赵、魏三家瓜分晋国土地，于公元前 403 年获周天子承认为诸侯。此后秦、楚、齐、燕、韩、赵、魏七雄并立，战争目标转为消灭对手、直接管辖其土地与人口。', 'Powerful Jin lineages divided the state into Han, Zhao and Wei, formally recognised in 403 BCE. Seven rivals — Qin, Chu, Qi, Yan, Han, Zhao and Wei — now fought to annex land and populations directly.'),
      keyTakeaway: loc('三家分晉標誌舊秩序瓦解，兼併戰爭全面展開。', '三家分晋标志旧秩序瓦解，兼并战争全面展开。', 'The partition of Jin ended the older covenant order and opened wars of annexation.'),
      ownership: { guanzhong: 'qin', 'shanxi-north': 'zhao', shangdang: 'han', 'wei-core': 'wei', 'qi-east': 'qi', 'yan-north': 'yan', 'chu-south': 'chu' },
      arrows: [
        makeArrow('jin-split-zhao', wsPlaces.xintian, wsPlaces.handan, loc('趙據太行東', '赵据太行东', 'Zhao east'), -18, null, null, 'migration', { labelPos: { x: 404, y: 226 }, labelPosEn: { x: 400, y: 224 } }),
        makeArrow('jin-split-wei', wsPlaces.xintian, wsPlaces.daliang, loc('魏據中原', '魏据中原', 'Wei plain'), -24, null, null, 'migration', { labelPos: { x: 454, y: 274 }, labelPosEn: { x: 456, y: 272 } }),
        makeArrow('jin-split-han', wsPlaces.xintian, wsPlaces.xinzheng, loc('韓據新鄭', '韩据新郑', 'Han south'), 26, null, null, 'migration', { labelPos: { x: 418, y: 312 }, labelPosEn: { x: 416, y: 312 } }),
      ],
      highlightCapitals: ['handan', 'daliang', 'xinzheng'],
      relatedFigures: ['duke-wen-jin', 'confucius'],
      relatedComics: ['hundred-schools'],
    },
    {
      id: 'shang-yang-reform',
      year: -356,
      yearLabel: loc('公元前 356 年', '公元前 356 年', '356 BCE'),
      stepLabel: loc('商鞅變法', '商鞅变法', 'Shang Yang'),
      balanceNote: loc('魏、楚、秦相繼變法，秦以耕戰、縣制與統一度量衡蓄積實力。', '魏、楚、秦相继变法，秦以耕战、县制与统一度量衡蓄积实力。', 'Wei, Chu and Qin all reformed; Qin’s farming-and-war system sustained mass armies.'),
      fallen: null,
      label: loc('各國變法與商鞅強秦', '各国变法与商鞅强秦', 'State reforms and Shang Yang in Qin'),
      summary: loc('長戰消耗大量糧草。魏文侯任用李悝推行平糴，楚悼王支持吳起裁減冗官。前 356 年起，秦孝公任用商鞅開阡陌、獎耕戰、推縣制、統一度量衡並實行戶籍連坐，令秦能持續徵糧與動員。', '长战消耗大量粮草。魏文侯任用李悝推行平籴，楚悼王支持吴起裁减冗官。前 356 年起，秦孝公任用商鞅开阡陌、奖耕战、推县制、统一度量衡并实行户籍连坐，令秦能持续征粮与动员。', 'Long wars demanded steady grain and manpower. Wei reformed under Li Kui and Chu under Wu Qi. From 356 BCE Duke Xiao backed Shang Yang in Qin: opening fields, rewarding military merit, setting up counties, standardising measures and registering households.'),
      keyTakeaway: loc('兼併戰不只是陣前勝敗，更考驗國家徵糧與動員的制度能力。', '兼并战不只是阵前胜败，更考验国家征粮与动员的制度能力。', 'Wars of annexation tested administrative capacity to tax, feed and mobilise armies.'),
      ownership: { guanzhong: 'qin', 'shanxi-north': 'zhao', shangdang: 'han', 'wei-core': 'wei', 'qi-east': 'qi', 'yan-north': 'yan', 'chu-south': 'chu' },
      arrows: [
        makeArrow('reform-east', wsPlaces.xianyang, wsPlaces.daliang, loc('法家變法競爭', '法家变法竞争', 'Reform rivalry'), -28, { x: 0, y: -14 }, { x: 0, y: -16 }, 'trade'),
      ],
      highlightCapitals: ['xianyang', 'daliang', 'ying'],
      relatedFigures: ['duke-xiao-qin', 'shang-yang'],
      relatedComics: ['shangyang-reform'],
    },
    {
      id: 'hezong-lianheng',
      year: -333,
      yearLabel: loc('公元前 333 年前後', '公元前 333 年前后', 'c. 333 BCE'),
      stepLabel: loc('合縱連橫', '合纵连横', 'Alliances'),
      balanceNote: loc('六國合縱難長期負擔共同軍費，秦得以連橫逐一離間。', '六国合纵难长期负担共同军费，秦得以连横逐一离间。', 'Six-state alliances struggled to share costs, letting Qin peel rivals off.'),
      fallen: null,
      label: loc('合縱抗秦與連橫破盟', '合纵抗秦与连横破盟', 'Vertical alliances and horizontal diplomacy'),
      summary: loc('強秦東出威脅六國。蘇秦等遊說各國南北聯合抗秦，稱為「合縱」。但出兵救鄰成本高昂、他國卻同受其益，秦得以利誘威嚇推「連橫」，令各國單獨與秦結盟，削弱集體抗秦力量。', '强秦东出威胁六国。苏秦等游说各国南北联合抗秦，称为「合纵」。但出兵救邻成本高昂、他国却同受其益，秦得以利诱威吓推「连横」，令各国单独与秦结盟，削弱集体抗秦力量。', 'As Qin pressed east, Su Qin urged the six states to unite north-to-south (“vertical alliance”). Because rescuing a neighbour cost one state while benefiting all, Qin used “horizontal” bilateral deals and threats to split the coalition.'),
      keyTakeaway: loc('共同利益不等於穩定聯盟，軍費分擔與互信欠缺讓合縱易碎。', '共同利益不等于稳定联盟，军费分担与互信欠缺让合纵易碎。', 'Shared danger did not guarantee stable coalitions when states bore unequal costs.'),
      ownership: { guanzhong: 'qin', 'shanxi-north': 'zhao', shangdang: 'han', 'wei-core': 'wei', 'qi-east': 'qi', 'yan-north': 'yan', 'chu-south': 'chu' },
      arrows: [
        makeWaypointArrow(CHINA, 'hezong-axis', [[116.40, 39.90], [114.49, 36.61], [114.31, 34.79], [112.19, 30.35]], loc('合縱示意', '合纵示意', 'Vertical alliance'), 'trade', { labelPos: { x: 572, y: 392 }, labelPosEn: { x: 586, y: 392 } }),
        makeArrow('lianheng-push', wsPlaces.xianyang, wsPlaces.xinzheng, loc('連橫東壓', '连横东压', 'Horizontal push'), 28, null, null, 'campaign', { labelPos: { x: 322, y: 364 }, labelPosEn: { x: 322, y: 364 } }),
      ],
      highlightCapitals: ['xianyang', 'handan', 'ji', 'linzi', 'ying'],
      relatedFigures: ['su-qin', 'zhang-yi', 'lin-xiangru'],
      relatedComics: ['hezong-lianheng'],
    },
    {
      id: 'changping-decisive',
      year: -260,
      yearLabel: loc('公元前 260 年', '公元前 260 年', '260 BCE'),
      stepLabel: loc('長平決戰', '长平决战', 'Changping'),
      balanceNote: loc('秦切斷趙軍糧道並奪取上黨，兼併格局趨於明朗。', '秦切断赵军粮道并夺取上党，兼并格局趋于明朗。', 'Qin cuts Zhao’s supply line and takes Shangdang, tipping the balance toward unification.'),
      fallen: 'han',
      label: loc('長平之戰與奪取上黨', '长平之战与夺取上党', 'Battle of Changping and fall of Shangdang'),
      summary: loc('公元前 260 年，秦趙在上黨長平展開決戰。趙以趙括代廉頗主動出擊，秦將白起誘敵深入並切斷趙軍糧道，趙軍慘敗。秦奪得上黨高地，將土地與人口直接編入本國，東方諸國已難單獨抗衡。', '公元前 260 年，秦赵在上党长平展开决战。赵以赵括代廉颇主动出击，秦将白起诱敌深入并切断赵军粮道，赵军惨败。秦夺得上党高地，将土地与人口直接编入本国，东方诸国已难单独抗衡。', 'In 260 BCE Qin and Zhao clashed at Changping over Shangdang. After Zhao replaced Lian Po with Zhao Kuo, Qin’s Bai Qi lured Zhao forward and cut its supply line. Zhao suffered a devastating defeat, leaving Qin poised to dominate the east.'),
      keyTakeaway: loc('長平之後，秦同時奪得戰略高地與兵員優勢，為統一六國奠基。', '长平之后，秦同时夺得战略高地与兵员优势，为统一六国奠基。', 'Changping gave Qin both the Shangdang high ground and a crushing manpower edge.'),
      ownership: { guanzhong: 'qin', 'shanxi-north': 'zhao', shangdang: 'qin', 'wei-core': 'wei', 'qi-east': 'qi', 'yan-north': 'yan', 'chu-south': 'chu' },
      arrows: [
        makeArrow('qin-changping', wsPlaces.xianyang, wsPlaces.changping, loc('秦軍東進斷糧', '秦军东进断粮', 'Qin cuts supply'), -26, null, null, 'campaign', { labelPos: { x: 338, y: 258 }, labelPosEn: { x: 334, y: 256 } }),
        makeArrow('zhao-changping', wsPlaces.handan, wsPlaces.changping, loc('趙軍南援', '赵军南援', 'Zhao south'), -18, null, null, 'campaign', { labelPos: { x: 512, y: 256 }, labelPosEn: { x: 516, y: 254 } }),
      ],
      highlightCapitals: ['xianyang', 'changping', 'handan'],
      relatedFigures: ['bai-qi', 'lian-po', 'zhao-kuo'],
      relatedComics: ['jingke-assassination'],
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// 2. Cave-temple art moving east: Dunhuang, Yungang and Longmen (SILK)
// ───────────────────────────────────────────────────────────────────────────
const grottoPlaces = {
  gandhara: xy(SILK, 72.83, 33.75),
  kucha: xy(SILK, 82.96, 41.72),
  dunhuang: xy(SILK, 94.80, 40.04),
  binglingsi: xy(SILK, 103.05, 35.81),
  maijishan: xy(SILK, 106.00, 34.35),
  changan: xy(SILK, 108.94, 34.26),
  yungang: xy(SILK, 113.13, 40.11),
  longmen: xy(SILK, 112.47, 34.55),
};

const grottoes = {
  id: 'wei-jin-grotto-transmission',
  grade: 's1',
  topicId: 'wei-jin-culture',
  periodId: 'three-kingdoms-jin-nb',
  baseMapId: 'silk-road-overland',
  showPasses: false,
  homeFactionId: 'gandhara',
  balanceMode: 'network',
  balanceTitle: loc('石窟與風格節點', '石窟与风格节点', 'Cave & style hubs'),
  title: loc('石窟藝術東傳：從敦煌到雲岡與龍門', '石窟艺术东传：从敦煌到云冈与龙门', 'Cave-temple art moving east: Dunhuang, Yungang and Longmen'),
  subtitle: loc('4 至 6 世紀｜沿絲路河西走向平城雲岡與洛陽龍門的造像演變', '4 至 6 世纪｜沿丝路河西走向平城云冈与洛阳龙门的造像演变', '4th–6th centuries · Buddhist cave art moving from the Silk Road to Yungang and Longmen'),
  schematicDisclaimer: ROUTE_DISCLAIMER,
  openingLabel: loc('4 世紀初', '4 世纪初', 'Early 4th c.'),
  unifiedNote: loc('從犍陀羅厚重衣褶到龍門寬袍垂褶，石窟題記與服飾見證外來題材與中原風格的融合。', '从犍陀罗厚重衣褶到龙门宽袍垂褶，石窟题记与服饰见证外来题材与中原风格的融合。', 'From heavy Gandharan drapery to Longmen’s broad Central Plains robes, cave inscriptions and garments trace cultural blending.'),
  factions: [
    { id: 'gandhara', name: loc('犍陀羅與西域', '犍陀罗与西域', 'Gandhara & W.'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'hexi', name: loc('河西', '河西', 'Hexi'), color: '#b56e35', ink: '#fff8ee' },
    { id: 'guanzhong', name: loc('關隴', '关陇', 'Guanlong'), color: '#3d6f78', ink: '#fff8ee' },
    { id: 'pingcheng', name: loc('平城', '平城', 'Pingcheng'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'luoyang', name: loc('洛陽', '洛阳', 'Luoyang'), color: '#7a2e24', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      SILK,
      'gandhara-west',
      'gandhara',
      null,
      projectPts(SILK, [[69.50, 31.80], [74.80, 31.60], [76.20, 35.10], [70.60, 35.40]]),
      [72.60, 30.20],
      loc('犍陀羅地區受希臘式雕塑影響，早期佛像常有厚重貼體的衣褶，隨僧侶與商旅東傳。', '犍陀罗地区受希腊式雕塑影响，早期佛像常有厚重贴体的衣褶，随僧侣与商旅东传。', 'Gandharan sculpture featured heavy, deeply carved drapery that moved east with monks and merchants.'),
      { name: loc('犍陀羅', '犍陀罗', 'Gandhara'), showLabel: true },
    ),
    svgTerritory(
      SILK,
      'hexi-mogao',
      'hexi',
      null,
      projectPts(SILK, [[91.60, 38.40], [97.40, 38.40], [97.60, 41.80], [91.60, 41.80]]),
      [94.70, 43.60],
      loc('河西走廊西端敦煌莫高窟保存壁畫與題記，例如北魏第 257 窟的九色鹿本生故事畫。', '河西走廊西端敦煌莫高窟保存壁画与题记，例如北魏第 257 窟的九色鹿本生故事画。', 'Mogao at Dunhuang guarded the Hexi gateway, preserving Jataka murals such as the Cave 257 Nine-Coloured Deer.'),
      { name: loc('河西', '河西', 'Hexi'), showLabel: true },
    ),
    svgTerritory(
      SILK,
      'longyou-guanzhong',
      'guanzhong',
      null,
      projectPts(SILK, [[101.60, 33.20], [109.90, 32.80], [109.90, 36.80], [101.60, 37.00]]),
      [105.20, 37.80],
      loc('走出河西走廊後，炳靈寺、麥積山等石窟沿通往長安的交通線開鑿，反映工藝與信仰的擴散。', '走出河西走廊后，炳灵寺、麦积山等石窟沿通往长安的交通线开凿，反映工艺与信仰的扩散。', 'Beyond Hexi, Binglingsi and Maijishan rose along the corridor to Chang’an, spreading cliff-carving crafts.'),
      { name: loc('關隴', '关陇', 'Guanlong'), showLabel: true },
    ),
    svgTerritory(
      SILK,
      'pingcheng-yungang',
      'pingcheng',
      null,
      projectPts(SILK, [[110.50, 38.20], [115.60, 38.20], [115.60, 42.00], [110.50, 42.00]]),
      [114.20, 43.05],
      loc('北魏都平城期間，僧人曇曜主持開鑿雲岡曇曜五窟，巨型造像顯示皇室調動資源的能力。', '北魏都平城期间，僧人昙曜主持开凿云冈昙曜五窟，巨型造像显示皇室调动资源的能力。', 'While Northern Wei ruled from Pingcheng, Tanyao led the carving of five colossal caves at Yungang.'),
      { name: loc('平城', '平城', 'Pingcheng'), showLabel: true },
    ),
    svgTerritory(
      SILK,
      'luoyang-longmen',
      'luoyang',
      null,
      projectPts(SILK, [[110.60, 32.60], [115.60, 32.60], [115.60, 36.50], [110.60, 36.50]]),
      [115.60, 35.10],
      loc('494 年北魏遷都洛陽後，龍門石窟興盛，部分佛像寬袍垂褶，與中原服飾接近。', '494 年北魏迁都洛阳后，龙门石窟兴盛，部分佛像宽袍垂褶，与中原服饰接近。', 'After the 494 move to Luoyang, artisans at Longmen carved Buddhas in flowing Central Plains robes.'),
      { name: loc('洛陽', '洛阳', 'Luoyang'), showLabel: true },
    ),
  ],
  capitals: [
    capital(SILK, 'gandhara', 'gandhara', loc('犍陀羅', '犍陀罗', 'Gandhara'), 72.83, 33.75, { dx: -16, dy: -16 }, { dx: -18, dy: -18 }, loc('佛像藝術重要源流地。', '佛像艺术重要源流地。', 'An early centre of Buddhist sculpture.'), { territoryId: 'gandhara-west', phases: [0, 4] }),
    capital(SILK, 'kucha', 'gandhara', loc('龜茲', '龟兹', 'Kucha'), 82.96, 41.72, { dx: -16, dy: -16 }, { dx: -18, dy: -18 }, loc('塔里木北道重要石窟綠洲。', '塔里木北道重要石窟绿洲。', 'Key oasis cave centre on the northern Tarim route.'), { phases: [0, 1] }),
    capital(SILK, 'dunhuang', 'hexi', loc('敦煌', '敦煌', 'Dunhuang'), 94.80, 40.04, { dx: -16, dy: -16 }, { dx: -18, dy: -18 }, loc('莫高窟位於河西走廊西端。', '莫高窟位于河西走廊西端。', 'Mogao Caves stood at the west end of the Hexi Corridor.'), { territoryId: 'hexi-mogao', phases: [0, 1, 2, 3, 4] }),
    capital(SILK, 'binglingsi', 'guanzhong', loc('炳靈寺', '炳灵寺', 'Binglingsi'), 103.05, 35.81, { dx: -20, dy: -14 }, { dx: -24, dy: -16 }, loc('黃河峽谷沿岸早期石窟之一。', '黄河峡谷沿岸早期石窟之一。', 'Early grotto site along the upper Yellow River gorge.'), { territoryId: 'longyou-guanzhong', phases: [2] }),
    capital(SILK, 'maijishan', 'guanzhong', loc('麥積山', '麦积山', 'Maijishan'), 106.00, 34.35, { dx: -16, dy: 20 }, { dx: -18, dy: 22 }, loc('隴東南石窟重鎮，泥塑著稱。', '陇东南石窟重镇，泥塑著称。', 'Southeastern Gansu cliff caves known for clay sculpture.'), { territoryId: 'longyou-guanzhong', phases: [2] }),
    capital(SILK, 'changan', 'guanzhong', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: 18, dy: -6 }, { dx: 18, dy: -6 }, loc('關中樞紐，連接河西與中原。', '关中枢纽，连接河西与中原。', 'Guanzhong hub linking Hexi with the Central Plain.'), { territoryId: 'longyou-guanzhong', phases: [2, 3] }),
    capital(SILK, 'yungang', 'pingcheng', loc('雲岡', '云冈', 'Yungang'), 113.13, 40.11, { dx: -14, dy: 22 }, { dx: -14, dy: 24 }, loc('平城西郊雲岡石窟，曇曜五窟所在地。', '平城西郊云冈石窟，昙曜五窟所在地。', 'Yungang Grottoes west of Pingcheng, site of Tanyao’s five caves.'), { territoryId: 'pingcheng-yungang', phases: [3, 4] }),
    capital(SILK, 'longmen', 'luoyang', loc('龍門', '龙门', 'Longmen'), 112.47, 34.55, { dx: 16, dy: 14 }, { dx: 18, dy: 14 }, loc('洛陽南郊龍門石窟。', '洛阳南郊龙门石窟。', 'Longmen Grottoes south of Luoyang.'), { territoryId: 'luoyang-longmen', phases: [4] }),
  ],
  phases: [
    {
      id: 'silk-road-east',
      year: 300,
      yearLabel: loc('4 世紀初', '4 世纪初', 'Early 4th c.'),
      stepLabel: loc('西域東傳', '西域东传', 'Silk Road'),
      balanceNote: loc('佛經與犍陀羅風格經帕米爾及塔里木綠洲傳向河西。', '佛经与犍陀罗风格经帕米尔及塔里木绿洲传向河西。', 'Texts and Gandharan styles travel east via the Pamirs and Tarim oases.'),
      fallen: null,
      label: loc('佛教與造像傳統沿絲路東傳', '佛教与造像传统沿丝路东传', 'Buddhist imagery travels along the Silk Road'),
      summary: loc('佛教沿絲綢之路東傳，僧侶與工匠帶來佛經、故事與開窟造像技術。早期造像的厚重衣褶帶有犍陀羅藝術的影響，經龜茲等西域綠洲傳至河西走廊。', '佛教沿丝绸之路东传，僧侣与工匠带来佛经、故事与开窟造像技术。早期造像的厚重衣褶带有犍陀罗艺术的影响，经龟兹等西域绿洲传至河西走廊。', 'Buddhism travelled east along the Silk Road with monks, texts and cliff-carving crafts. Early heavy-drapery styles carried Gandharan influence across Tarim oases like Kucha toward the Hexi Corridor.'),
      keyTakeaway: loc('石窟不是孤立產物，而是跨區域信仰、技術與貿易交流的見證。', '石窟不是孤立产物，而是跨区域信仰、技术与贸易交流的见证。', 'Cave temples grew out of long-distance exchange in faith, craft and trade.'),
      ownership: { 'gandhara-west': 'gandhara', 'hexi-mogao': 'hexi', 'longyou-guanzhong': 'guanzhong', 'pingcheng-yungang': 'pingcheng', 'luoyang-longmen': 'luoyang' },
      arrows: [
        makeWaypointArrow(SILK, 'gandhara-dunhuang', [[72.83, 33.75], [75.80, 39.20], [82.96, 41.72], [89.50, 42.10], [94.80, 40.04]], loc('絲路東傳示意', '丝路东传示意', 'East along oases'), 'trade', { labelPos: { x: 520, y: 158 }, labelPosEn: { x: 520, y: 154 } }),
      ],
      highlightCapitals: ['gandhara', 'kucha', 'dunhuang'],
      relatedFigures: ['tanyao'],
      relatedComics: ['weijin-culture-yungang'],
    },
    {
      id: 'dunhuang-mogao',
      year: 366,
      yearLabel: loc('366 年起', '366 年起', 'From 366'),
      stepLabel: loc('敦煌莫高', '敦煌莫高', 'Mogao'),
      balanceNote: loc('莫高窟壁畫保存本生故事與供養人像，呈現宗教與社會生活。', '莫高窟壁画保存本生故事与供养人像，呈现宗教与社会生活。', 'Mogao preserves Jataka narratives and donor portraits.'),
      fallen: null,
      label: loc('敦煌莫高窟：故事壁畫與供養人', '敦煌莫高窟：故事壁画与供养人', 'Mogao Caves: narrative murals and donors'),
      summary: loc('在河西走廊西端的敦煌莫高窟，工匠在崖壁開窟、塑像和作畫。北魏第 257 窟的九色鹿本生故事畫，以重複出現的鹿表達時間先後，方便講經者向聽眾解說；供養人像則記下出資建窟的身分。', '在河西走廊西端的敦煌莫高窟，工匠在崖壁开窟、塑像和作画。北魏第 257 窟的九色鹿本生故事画，以重复出现的鹿表达时间先后，方便讲经者向听众解说；供养人像则记下出资建窟的身分。', 'At Dunhuang’s Mogao Caves, artisans painted Jataka stories and donor portraits. In Northern Wei Cave 257, the Nine-Coloured Deer repeats the deer to tell events in sequence for listeners.'),
      keyTakeaway: loc('圖像不僅作裝飾，更是跨識字門檻講解佛經故事的媒介。', '图像不仅作装饰，更是跨识字门槛讲解佛经故事的媒介。', 'Narrative murals communicated teachings visually to audiences who could not read.'),
      ownership: { 'gandhara-west': 'gandhara', 'hexi-mogao': 'hexi', 'longyou-guanzhong': 'guanzhong', 'pingcheng-yungang': 'pingcheng', 'luoyang-longmen': 'luoyang' },
      arrows: [
        makeArrow('kucha-dunhuang', grottoPlaces.kucha, grottoPlaces.dunhuang, loc('龜茲至敦煌', '龟兹至敦煌', 'To Dunhuang'), 24, null, null, 'trade', { labelPos: { x: 564, y: 298 }, labelPosEn: { x: 566, y: 300 } }),
      ],
      highlightCapitals: ['kucha', 'dunhuang'],
      relatedFigures: ['tanyao'],
      relatedComics: ['weijin-culture-yungang'],
    },
    {
      id: 'hexi-to-changan',
      year: 420,
      yearLabel: loc('5 世紀初', '5 世纪初', 'Early 5th c.'),
      stepLabel: loc('關隴展開', '关陇展开', 'Guanlong'),
      balanceNote: loc('石窟沿河西走廊向東延伸至炳靈寺、麥積山與長安。', '石窟沿河西走廊向东延伸至炳灵寺、麦积山与长安。', 'Cave carving extends east through Binglingsi and Maijishan to Chang’an.'),
      fallen: null,
      label: loc('走出河西：炳靈寺、麥積山與長安', '走出河西：炳灵寺、麦积山与长安', 'East of Hexi: Binglingsi, Maijishan and Chang’an'),
      summary: loc('佛經翻譯與石窟開鑿走出河西走廊，經黃河上游的炳靈寺和隴東南的麥積山傳入關中長安。各地依崖石性質發展出石雕與泥塑，將外來題材與地方材料結合。', '佛经翻译与石窟开凿走出河西走廊，经黄河上游的炳灵寺和陇东南的麦积山传入关中长安。各地依崖石性质发展出石雕与泥塑，将外来题材与地方材料结合。', 'Beyond Hexi, cave carving spread via Binglingsi and Maijishan into Guanzhong and Chang’an. Local cliff rock shaped whether artisans relied more on carved stone or painted clay.'),
      keyTakeaway: loc('沿線石窟分布顯示文化傳播依託既有交通與補給網絡。', '沿线石窟分布显示文化传播依托既有交通与补给网络。', 'The line of cave sites shows cultural transmission followed trade and supply corridors.'),
      ownership: { 'gandhara-west': 'gandhara', 'hexi-mogao': 'hexi', 'longyou-guanzhong': 'guanzhong', 'pingcheng-yungang': 'pingcheng', 'luoyang-longmen': 'luoyang' },
      arrows: [
        makeWaypointArrow(SILK, 'hexi-guanzhong', [[94.80, 40.04], [100.20, 38.10], [103.05, 35.81], [106.00, 34.35], [108.94, 34.26]], loc('東入關隴', '东入关陇', 'East to Chang’an'), 'trade', { labelPos: { x: 696, y: 230 }, labelPosEn: { x: 694, y: 226 } }),
      ],
      highlightCapitals: ['dunhuang', 'binglingsi', 'maijishan', 'changan'],
      relatedFigures: ['tanyao'],
      relatedComics: ['weijin-culture-yungang'],
    },
    {
      id: 'pingcheng-yungang',
      year: 460,
      yearLabel: loc('約 460 年', '约 460 年', 'c. 460'),
      stepLabel: loc('平城雲岡', '平城云冈', 'Yungang'),
      balanceNote: loc('北魏皇室在平城支持曇曜開鑿大佛，顯示強大組織與糧餉動員。', '北魏皇室在平城支持昙曜开凿大佛，显示强大组织与粮饷动员。', 'Royal patronage at Pingcheng funds Tanyao’s five colossal caves at Yungang.'),
      fallen: null,
      label: loc('平城雲岡石窟與曇曜五窟', '平城云冈石窟与昙曜五窟', 'Yungang Grottoes and Tanyao’s five caves'),
      summary: loc('北魏統一北方後定都平城，460 年左右由曇曜主持開鑿城西雲岡石窟曇曜五窟。巨型佛像須先選定崖壁、由上而下開鑿，還要供應工匠糧食，反映皇室支持的規模與早期較厚重的衣褶特徵。', '北魏统一北方后定都平城，460 年左右由昙曜主持开凿城西云冈石窟昙曜五窟。巨型佛像须先选定崖壁、由上而下开凿，还要供应工匠粮食，反映皇室支持的规模与早期较厚重的衣褶特征。', 'From Pingcheng, Northern Wei supported Tanyao in carving the five colossal Yungang caves around 460. Organizing quarrymen, scaffolding and food reflects royal capacity, while early drapery still kept heavier silhouettes.'),
      keyTakeaway: loc('大型石窟工程的規模，可直接反映政權調動人力與資源的能力。', '大型石窟工程的规模，可直接反映政权调动人力与资源的能力。', 'Monumental cave works reflect a court’s power to mobilise labour and grain.'),
      ownership: { 'gandhara-west': 'gandhara', 'hexi-mogao': 'hexi', 'longyou-guanzhong': 'guanzhong', 'pingcheng-yungang': 'pingcheng', 'luoyang-longmen': 'luoyang' },
      arrows: [
        makeArrow('hexi-yungang', grottoPlaces.dunhuang, grottoPlaces.yungang, loc('涼州工匠東遷', '凉州工匠东迁', 'To Pingcheng'), -32, null, null, 'migration', { labelPos: { x: 702, y: 162 }, labelPosEn: { x: 696, y: 158 } }),
      ],
      highlightCapitals: ['dunhuang', 'changan', 'yungang'],
      relatedFigures: ['tanyao'],
      relatedComics: ['weijin-culture-yungang'],
    },
    {
      id: 'luoyang-longmen',
      year: 494,
      yearLabel: loc('494 年後', '494 年后', 'After 494'),
      stepLabel: loc('洛陽龍門', '洛阳龙门', 'Longmen'),
      balanceNote: loc('遷都洛陽後，造像轉向寬袖垂褶的中原服飾，完成在地融合。', '迁都洛阳后，造像转向宽袖垂褶的中原服饰，完成在地融合。', 'After moving to Luoyang, robes shift toward Central Plains broad sleeves.'),
      fallen: null,
      label: loc('遷都洛陽與龍門石窟風格轉變', '迁都洛阳与龙门石窟风格转变', 'Move to Luoyang and style shift at Longmen'),
      summary: loc('494 年孝文帝遷都洛陽，皇室與工匠隨之南移，洛陽南郊龍門石窟成為造像中心。比較題記年代與衣飾可見，部分佛像改穿寬袍大袖、衣褶垂下，與中原當時服裝相近，見證中外風格交融。', '494 年孝文帝迁都洛阳，皇室与工匠随之南移，洛阳南郊龙门石窟成为造像中心。比较题记年代与衣饰可见，部分佛像改穿宽袍大袖、衣褶垂下，与中原当时服装相近，见证中外风格交融。', 'When Emperor Xiaowen moved the capital to Luoyang in 494, royal carving shifted to Longmen. Dated inscriptions and drapery show robes shifting toward the loose, wide-sleeved dress of the Central Plains.'),
      keyTakeaway: loc('把衣飾、題記年代與出資者並讀，便可追查藝術風格如何隨政治重心演變。', '把衣饰、题记年代与出资者并读，便可追查艺术风格如何随政治重心演变。', 'Pairing drapery, dates and donors tracks how artistic styles shifted with the court.'),
      ownership: { 'gandhara-west': 'gandhara', 'hexi-mogao': 'hexi', 'longyou-guanzhong': 'guanzhong', 'pingcheng-yungang': 'pingcheng', 'luoyang-longmen': 'luoyang' },
      arrows: [
        makeArrow('yungang-longmen', grottoPlaces.yungang, grottoPlaces.longmen, loc('工匠隨遷洛陽', '工匠随迁洛阳', 'Move to Longmen'), -20, null, null, 'migration', { labelPos: { x: 892, y: 238 }, labelPosEn: { x: 894, y: 238 } }),
      ],
      highlightCapitals: ['gandhara', 'dunhuang', 'yungang', 'longmen'],
      relatedFigures: ['emperor-xiaowen', 'tanyao'],
      relatedComics: ['weijin-culture-yungang'],
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// 3. Founding Tang, unification and Zhenguan frontiers (617–741)
// ───────────────────────────────────────────────────────────────────────────
const TG_QL = ridgeSlice(CHINA, 'qinling', [106.20, 34.05], [110.55, 33.42]);
const TG_Y_388 = Y_FULL[nearestIdx(Y_FULL, projectOn(CHINA, 110.80, 38.80))];
const TG_HU_W = HU_FULL[0];
const TG_HU_E = HU_FULL[HU_FULL.length - 1];

// Shared vertices keeping Taiyuan+Chang'an inside taiyuan-guanzhong and Luoyang+Hulao inside central-hebei.
const TG_NW = projectOn(CHINA, 105.80, 38.80);
const TG_QL_E = projectOn(CHINA, 110.55, 33.42);
const TG_S_MID = projectOn(CHINA, 111.35, 33.40);
const TG_E_352 = projectOn(CHINA, 111.45, 35.25);
const TG_E_368 = projectOn(CHINA, 113.15, 36.85);
const TG_NE_IN = projectOn(CHINA, 113.25, 38.80);
const TG_STEPPE_E = projectOn(CHINA, 117.75, 38.80);
const TG_COAST_N = projectPts(CHINA, [
  [117.95, 39.20], [118.85, 38.10], [122.40, 37.35], [120.55, 35.65], [119.35, 34.05],
]);
const TG_COAST_S = projectPts(CHINA, [
  [119.65, 33.65], [121.65, 32.05], [122.10, 30.85], [121.20, 28.45],
]);

const tgPlaces = {
  taiyuan: xy(CHINA, 112.55, 37.87),
  changan: xy(CHINA, 108.94, 34.26),
  luoyang: xy(CHINA, 112.45, 34.62),
  hulao: xy(CHINA, 113.21, 34.84),
  jiangdu: xy(CHINA, 119.41, 32.39),
  jiangling: xy(CHINA, 112.19, 30.35),
  danyang: xy(CHINA, 119.57, 32.00),
  mayi: xy(CHINA, 112.43, 39.33),
};

const tangFounding = {
  id: 'tang-founding-unification-frontier',
  grade: 's1',
  topicId: 'tang-founding-prosperity',
  periodId: 'sui-tang',
  baseMapId: 'china-warring-states',
  showPasses: false,
  homeFactionId: 'tang',
  balanceMode: 'conflict',
  balanceTitle: loc('唐初局勢', '唐初局势', 'Tang & rivals'),
  title: loc('李淵建唐、統一全國與貞觀邊疆', '李渊建唐、统一全国与贞观边疆', 'Founding Tang, unification and Zhenguan frontiers'),
  subtitle: loc('公元 617–741 年｜從太原起兵、虎牢平洛到擊敗東突厥與開元盛世', '公元 617–741 年｜从太原起兵、虎牢平洛到击败东突厥与开元盛世', '617–741 · From Taiyuan and Hulao to the Eastern Turks and the Kaiyuan era'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('617 年', '617 年', '617'),
  unifiedNote: loc('唐高祖定都長安，唐太宗貞觀之治穩定內政邊疆；經武則天至開元年間，兩京繁榮達到頂峰。', '唐高祖定都长安，唐太宗贞观之治稳定内政边疆；经武则天至开元年间，两京繁荣达到顶峰。', 'Tang ruled from Chang’an; Zhenguan secured administration and borders, leading through Wu Zetian to Kaiyuan prosperity.'),
  factions: [
    { id: 'tang', name: loc('唐', '唐', 'Tang'), color: '#7a2e24', ink: '#fff8ee' },
    { id: 'central', name: loc('中原河北割據', '中原河北割据', 'Central & Hebei'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'south', name: loc('江淮割據', '江淮割据', 'Yangzi rivals'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'turks', name: loc('東突厥', '东突厥', 'Eastern Turks'), color: '#5d5347', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      CHINA,
      'taiyuan-guanzhong',
      'tang',
      null,
      stitchSvg(
        [TG_NW, TG_Y_388, TG_NE_IN, TG_E_368, TG_E_352, TG_S_MID, TG_QL_E],
        rev(TG_QL),
        projectPts(CHINA, [[105.75, 34.45]]),
      ),
      [107.20, 36.85],
      loc('李淵在太原起兵，先入關中攻佔大興城（唐長安），建立唐朝根本。', '李渊在太原起兵，先入关中攻占大兴城（唐长安），建立唐朝根本。', 'Li Yuan rose at Taiyuan and took Daxing (Tang Chang’an) in Guanzhong as his base.'),
      { name: loc('太原關中', '太原关中', 'Taiyuan–Wei'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'central-hebei',
      'central',
      621,
      stitchSvg(
        [TG_NE_IN, TG_STEPPE_E],
        TG_COAST_N,
        [TG_HU_E],
        rev(HU_FULL),
        [TG_S_MID, TG_E_352, TG_E_368, TG_NE_IN],
      ),
      [116.50, 36.50],
      loc('王世充據洛陽，竇建德據河北。621 年虎牢一戰後，中原與河北相繼歸唐。', '王世充据洛阳，窦建德据河北。621 年虎牢一战后，中原与河北相继归唐。', 'Wang Shichong held Luoyang and Dou Jiande held Hebei; Hulao (621) brought both under Tang.'),
      { name: loc('中原河北', '中原河北', 'Central & Hebei'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'jianghuai-south',
      'south',
      624,
      stitchSvg(
        [TG_QL_E, TG_S_MID, TG_HU_W],
        HU_FULL,
        [TG_HU_E],
        TG_COAST_S,
        projectPts(CHINA, [[117.50, 27.60], [108.50, 27.60], [106.50, 30.80]]),
      ),
      [118.45, 29.30],
      loc('618 年隋煬帝遇害江都後，長江流域仍有多方勢力；唐軍 621 年取江陵，624 年抵丹陽。', '618 年隋炀帝遇害江都后，长江流域仍有多方势力；唐军 621 年取江陵，624 年抵丹阳。', 'After Emperor Yang’s death at Jiangdu (618), Tang secured Jiangling (621) and Danyang (624).'),
      { name: loc('長江流域', '长江流域', 'Yangzi Basin'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'northern-steppe',
      'turks',
      630,
      stitchSvg(
        [TG_NW, TG_Y_388, TG_NE_IN, TG_STEPPE_E],
        projectPts(CHINA, [[117.40, 41.95], [105.90, 41.95]]),
      ),
      [109.20, 40.35],
      loc('唐初東突厥常威脅北方。630 年唐軍擊敗東突厥，緩解北方邊患。', '唐初东突厥常威胁北方。630 年唐军击败东突厥，缓解北方边患。', 'The Eastern Turks threatened early Tang until defeated by Tang campaigns in 630.'),
      { name: loc('北方草原', '北方草原', 'N. Steppe'), showLabel: true },
    ),
  ],
  capitals: [
    capital(CHINA, 'taiyuan', 'tang', loc('太原', '太原', 'Taiyuan'), 112.55, 37.87, { dx: -18, dy: -16 }, { dx: -22, dy: -18 }, loc('617 年李淵在此起兵，南下入關中。', '617 年李渊在此起兵，南下入关中。', 'Li Yuan raised troops here in 617 before marching into Guanzhong.'), { territoryId: 'taiyuan-guanzhong', phases: [0, 3] }),
    capital(CHINA, 'changan', 'tang', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: -18, dy: -16 }, { dx: -22, dy: -18 }, loc('唐都長安，設三省六部與東西坊市。', '唐都长安，设三省六部与东西坊市。', 'Tang capital Chang’an, seat of the Three Departments and regulated markets.'), { territoryId: 'taiyuan-guanzhong', phases: [0, 1, 2, 3, 4] }),
    capital(CHINA, 'luoyang', 'central', loc('洛陽', '洛阳', 'Luoyang'), 112.45, 34.62, { dx: -18, dy: 20 }, { dx: -22, dy: 22 }, loc('中原要地洛陽，亦為武則天時期重要都城。', '中原要地洛阳，亦为武则天时期重要都城。', 'Strategic Central Plain city and Wu Zetian’s key imperial seat.'), { territoryId: 'central-hebei', phases: [0, 1, 4] }),
    capital(CHINA, 'hulao', 'central', loc('虎牢', '虎牢', 'Hulao'), 113.21, 34.84, { dx: 18, dy: -16 }, { dx: 20, dy: -18 }, loc('621 年李世民在此擊敗竇建德援軍，洛陽隨之投降。', '621 年李世民在此击败窦建德援军，洛阳随之投降。', 'In 621 Li Shimin defeated Dou Jiande here, forcing Luoyang’s surrender.'), { territoryId: 'central-hebei', phases: [1] }),
    capital(CHINA, 'jiangdu', 'south', loc('江都', '江都', 'Jiangdu'), 119.41, 32.39, { dx: -18, dy: -16 }, { dx: -22, dy: -18 }, loc('618 年隋煬帝在江都遇害。', '618 年隋炀帝在江都遇害。', 'Emperor Yang of Sui was killed at Jiangdu in 618.'), { territoryId: 'jianghuai-south', phases: [0] }),
    capital(CHINA, 'jiangling', 'south', loc('江陵', '江陵', 'Jiangling'), 112.19, 30.35, { dx: -18, dy: 20 }, { dx: -22, dy: 22 }, loc('621 年唐軍攻克江陵，打通長江上游要衝。', '621 年唐军攻克江陵，打通长江上游要冲。', 'Tang took Jiangling in 621, opening the upper–middle Yangzi corridor.'), { territoryId: 'jianghuai-south', phases: [2] }),
    capital(CHINA, 'danyang', 'south', loc('丹陽', '丹阳', 'Danyang'), 119.57, 32.00, { dx: -18, dy: 20 }, { dx: -22, dy: 22 }, loc('624 年唐軍推進至丹陽一帶，江南漸平。', '624 年唐军推进至丹阳一带，江南渐平。', 'Tang reached the Danyang area in 624 as the south was pacified.'), { territoryId: 'jianghuai-south', phases: [2] }),
    capital(CHINA, 'mayi', 'turks', loc('馬邑方向', '马邑方向', 'Mayi frontier'), 112.43, 39.33, { dx: 18, dy: 14 }, { dx: 20, dy: 16 }, loc('630 年唐軍越過塞北防線擊敗東突厥（示意）。', '630 年唐军越过塞北防线击败东突厥（示意）。', 'Schematic northern frontier marker for the 630 campaign against the Eastern Turks.'), { territoryId: 'northern-steppe', phases: [3] }),
  ],
  phases: [
    {
      id: 'taiyuan-changan',
      year: 617,
      yearLabel: loc('617–618 年', '617–618 年', '617–618'),
      stepLabel: loc('建唐長安', '建唐长安', 'Chang’an'),
      balanceNote: loc('李淵起兵太原、入據長安建唐，但中原與南方仍待平定。', '李渊起兵太原、入据长安建唐，但中原与南方仍待平定。', 'Li Yuan takes Chang’an and founds Tang while rival regimes still hold the east and south.'),
      fallen: null,
      label: loc('李淵太原起兵與長安建唐', '李渊太原起兵与长安建唐', 'Li Yuan rises at Taiyuan and founds Tang'),
      summary: loc('617 年，太原留守李淵起兵南下進入關中，攻取隋都大興城（唐長安）。618 年隋煬帝在江都遇害，李淵取代楊侑稱帝建唐，是為唐高祖。當時全國各地仍有多支勢力並立。', '617 年，太原留守李渊起兵南下进入关中，攻取隋都大兴城（唐长安）。618 年隋炀帝在江都遇害，李渊取代杨侑称帝建唐，是为唐高祖。当时全国各地仍有多支势力并立。', 'In 617 Li Yuan marched from Taiyuan into Guanzhong and seized Daxing (later Tang Chang’an). After Emperor Yang died at Jiangdu in 618, Li Yuan founded Tang as Emperor Gaozu, though rival armies still controlled much of China.'),
      keyTakeaway: loc('取得長安只是立國起點，統一仍需平定中原與江南諸勢力。', '取得长安只是立国起点，统一仍需平定中原与江南诸势力。', 'Holding Chang’an founded the court; reunifying China required winning the east and south.'),
      ownership: { 'taiyuan-guanzhong': 'tang', 'central-hebei': 'central', 'jianghuai-south': 'south', 'northern-steppe': 'turks' },
      arrows: [
        makeArrow('taiyuan-changan-march', tgPlaces.taiyuan, tgPlaces.changan, loc('太原入關中', '太原入关中', 'Into Guanzhong'), -24, null, null, 'campaign', { labelPos: { x: 356, y: 274 }, labelPosEn: { x: 356, y: 274 } }),
      ],
      highlightCapitals: ['taiyuan', 'changan', 'jiangdu'],
      relatedFigures: ['li-yuan', 'tang-taizong'],
      relatedComics: ['xuanwumen-lijing'],
    },
    {
      id: 'hulao-luoyang',
      year: 621,
      yearLabel: loc('621 年', '621 年', '621'),
      stepLabel: loc('虎牢平洛', '虎牢平洛', 'Hulao'),
      balanceNote: loc('虎牢擊敗竇建德、洛陽王世充投降，唐控中原要地。', '虎牢击败窦建德、洛阳王世充投降，唐控中原要地。', 'Victory at Hulao and Luoyang secures the Central Plain and Hebei.'),
      fallen: 'central',
      label: loc('虎牢之戰與收復洛陽', '虎牢之战与收复洛阳', 'Battle of Hulao and capture of Luoyang'),
      summary: loc('621 年，李世民率唐軍圍攻據守洛陽的王世充。竇建德從河北率軍西援，李世民在虎牢擊敗援軍，王世充隨即投降。唐廷奪得中原與河北要地，李世民威望亦隨之大增。', '621 年，李世民率唐军围攻据守洛阳的王世充。窦建德从河北率军西援，李世民在虎牢击败援军，王世充随即投降。唐廷夺得中原与河北要地，李世民威望亦随之大增。', 'In 621 Li Shimin besieged Wang Shichong in Luoyang. When Dou Jiande marched west from Hebei to relieve the city, Li Shimin defeated him at Hulao, forcing Luoyang to surrender and greatly raising his own prestige.'),
      keyTakeaway: loc('洛陽與虎牢之戰決定中原歸屬，也種下日後太子與秦王之爭。', '洛阳与虎牢之战决定中原归属，也种下日后太子与秦王之争。', 'Winning Hulao settled the Central Plain and deepened succession rivalry at court.'),
      ownership: { 'taiyuan-guanzhong': 'tang', 'central-hebei': 'tang', 'jianghuai-south': 'south', 'northern-steppe': 'turks' },
      arrows: [
        makeArrow('changan-luoyang', tgPlaces.changan, tgPlaces.luoyang, loc('東出洛陽', '东出洛阳', 'To Luoyang'), 18, { x: 0, y: 18 }, { x: 0, y: 20 }, 'campaign'),
        makeArrow('changan-hulao', tgPlaces.changan, tgPlaces.hulao, loc('虎牢阻援', '虎牢阻援', 'Block at Hulao'), -28, { x: 6, y: -16 }, { x: 8, y: -18 }, 'campaign'),
      ],
      highlightCapitals: ['changan', 'luoyang', 'hulao'],
      relatedFigures: ['tang-taizong', 'li-yuan'],
      relatedComics: ['xuanwumen-lijing'],
    },
    {
      id: 'yangzi-pacification',
      year: 624,
      yearLabel: loc('621–626 年', '621–626 年', '621–626'),
      stepLabel: loc('平定江淮', '平定江淮', 'Yangzi'),
      balanceNote: loc('唐軍沿江東進平定南方，626 年玄武門之變後太宗即位。', '唐军沿江东进平定南方，626 年玄武门之变后太宗即位。', 'Tang pacifies the Yangzi by 624; Taizong takes the throne in 626.'),
      fallen: 'south',
      label: loc('平定長江流域與玄武門之變', '平定长江流域与玄武门之变', 'Yangzi pacification and Xuanwu Gate'),
      summary: loc('唐軍於 621 年攻取江陵，再沿長江下游推進，624 年抵丹陽一帶，大致平定南方。626 年發生玄武門之變，李世民殺李建成與李元吉，其後高祖退位，李世民即位為唐太宗。', '唐军于 621 年攻取江陵，再沿长江下游推进，624 年抵丹阳一带，大致平定南方。626 年发生玄武门之变，李世民杀李建成与李元吉，其后高祖退位，李世民即位为唐太宗。', 'Tang took Jiangling in 621 and pushed down the Yangzi to Danyang by 624. In 626, after the Xuanwu Gate Incident, Li Shimin succeeded Emperor Gaozu as Emperor Taizong.'),
      keyTakeaway: loc('沿長江下游推進完成統一，穩定的繼承制度卻仍受考驗。', '沿长江下游推进完成统一，稳定的继承制度却仍受考验。', 'River campaigns reunited China, while court succession remained fragile.'),
      ownership: { 'taiyuan-guanzhong': 'tang', 'central-hebei': 'tang', 'jianghuai-south': 'tang', 'northern-steppe': 'turks' },
      arrows: [
        makeWaypointArrow(CHINA, 'jiangling-danyang', [[112.19, 30.35], [114.30, 30.55], [117.10, 30.80], [118.79, 32.06], [119.57, 32.00]], loc('沿江東進', '沿江东进', 'Down the Yangzi'), 'campaign', { labelPos: { x: 560, y: 472 }, labelPosEn: { x: 556, y: 468 } }),
      ],
      highlightCapitals: ['changan', 'jiangling', 'danyang'],
      relatedFigures: ['tang-taizong', 'li-jing'],
      relatedComics: ['xuanwumen-lijing'],
    },
    {
      id: 'zhenguan-frontier',
      year: 630,
      yearLabel: loc('627–649 年', '627–649 年', '627–649'),
      stepLabel: loc('貞觀邊疆', '贞观边疆', 'Zhenguan'),
      balanceNote: loc('內行三省科舉納諫，外破東突厥並以文成公主入藏維繫吐蕃。', '内行三省科举纳谏，外破东突厥并以文成公主入藏维系吐蕃。', 'Domestic reforms pair with defeating the Eastern Turks (630) and marriage ties with Tibet (641).'),
      fallen: 'turks',
      label: loc('貞觀之治：內政穩固與擊敗東突厥', '贞观之治：内政稳固与击败东突厥', 'Zhenguan rule and defeating the Eastern Turks'),
      summary: loc('貞觀年間，唐太宗完善三省制與科舉，任用房玄齡、杜如晦並納諫魏徵。對外 630 年唐軍擊敗東突厥，後設安西都護府管理西域；641 年又以文成公主嫁松贊干布，兼採軍事與和親應對邊疆。', '贞观年间，唐太宗完善三省制与科举，任用房玄龄、杜如晦并纳谏魏征。对外 630 年唐军击败东突厥，后设安西都护府管理西域；641 年又以文成公主嫁松赞干布，兼采军事与和亲应对边疆。', 'During Zhenguan, Taizong refined the Three Departments and examinations, employed Fang Xuanling and Du Ruhui, and listened to Wei Zheng. In 630 Tang defeated the Eastern Turks, later established the Anxi Protectorate, and in 641 sent Princess Wencheng to Tibet.'),
      keyTakeaway: loc('貞觀盛世建基於審慎政令、任用賢才與因地制宜的邊疆政策。', '贞观盛世建基于审慎政令、任用贤才与因地制宜的边疆政策。', 'Zhenguan stability rested on reviewed edicts, capable advisers and flexible frontier policy.'),
      ownership: { 'taiyuan-guanzhong': 'tang', 'central-hebei': 'tang', 'jianghuai-south': 'tang', 'northern-steppe': 'tang' },
      arrows: [
        makeArrow('taiyuan-mayi', tgPlaces.taiyuan, tgPlaces.mayi, loc('北破東突厥', '北破东突厥', 'Eastern Turks'), -22, { x: 46, y: 8 }, { x: 54, y: 10 }, 'campaign'),
      ],
      highlightCapitals: ['changan', 'taiyuan', 'mayi'],
      relatedFigures: ['tang-taizong', 'li-jing', 'wei-zheng', 'fang-xuanling', 'du-ruhui', 'princess-wencheng'],
      relatedComics: ['zhenguan-remonstrance', 'princess-wencheng-tibet'],
    },
    {
      id: 'wu-to-kaiyuan',
      year: 713,
      yearLabel: loc('690–741 年', '690–741 年', '690–741'),
      stepLabel: loc('開元盛世', '开元盛世', 'Kaiyuan'),
      balanceNote: loc('武則天於洛陽擴大科舉取士，玄宗開元年間兩京經濟文化蓬勃。', '武则天于洛阳扩大科举取士，玄宗开元年间两京经济文化蓬勃。', 'Wu Zetian widens exams at Luoyang; Xuanzong’s Kaiyuan era peaks across both capitals.'),
      fallen: null,
      label: loc('從武則天到開元盛世', '从武则天到开元盛世', 'From Wu Zetian to the Kaiyuan era'),
      summary: loc('690 年武則天稱帝改號周，於洛陽親試舉子並設武舉，提拔舊貴族以外人才。705 年復唐後，玄宗開元年間（713–741 年）由姚崇、宋璟整頓吏治、清查戶口與田地，出現開元盛世。', '690 年武则天称帝改号周，于洛阳亲试举子并设武举，提拔旧贵族以外人才。705 年复唐后，玄宗开元年间（713–741 年）由姚崇、宋璟整顿吏治、清查户口与田地，出现开元盛世。', 'In 690 Wu Zetian founded Zhou, examining candidates in Luoyang and adding military exams. After Tang’s restoration (705), Emperor Xuanzong’s Kaiyuan era (713–741) saw Yao Chong and Song Jing tighten administration and land registers.'),
      keyTakeaway: loc('科舉擴大與戶籍整頓串連了貞觀、武周與開元三段繁榮。', '科举扩大与户籍整顿串连了贞观、武周与开元三段繁荣。', 'Expanded examinations and updated registers linked Zhenguan, Wu Zhou and Kaiyuan prosperity.'),
      ownership: { 'taiyuan-guanzhong': 'tang', 'central-hebei': 'tang', 'jianghuai-south': 'tang', 'northern-steppe': 'tang' },
      arrows: [
        makeArrow('changan-luoyang-axis', tgPlaces.changan, tgPlaces.luoyang, loc('兩京樞紐', '两京枢纽', 'Two capitals'), -20, { x: -2, y: -14 }, { x: -2, y: -16 }, 'trade'),
      ],
      highlightCapitals: ['changan', 'luoyang'],
      relatedFigures: ['wu-zetian', 'di-renjie', 'tang-xuanzong', 'yao-chong'],
      relatedComics: ['wuzetian-direnjie', 'kaiyuan-prosperity'],
    },
  ],
};

for (const sim of [warringStates, grottoes, tangFounding]) {
  assertSimTopology(sim);
  const out = join(OUT_DIR, `${sim.id}.json`);
  writeFileSync(out, `${JSON.stringify(sim, null, 2)}\n`);
  console.log(`Wrote ${out}`);
  for (const c of sim.capitals) console.log(`  ${c.id}: ${c.x}, ${c.y}`);
}
