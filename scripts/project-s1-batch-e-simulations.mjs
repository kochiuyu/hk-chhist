#!/usr/bin/env node
/**
 * Project Batch E S1 atlas simulations with river/coast-snapped non-overlapping
 * territories, semantic arrow styles, waypoint routing, phase-scoped capitals,
 * and unique trilingual stepLabels / balanceNotes.
 *
 * Usage: node scripts/project-s1-batch-e-simulations.mjs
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
const OUT_DIR = join(ROOT, 'src/data/s1/simulations');
const CHINA = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/china-base-map.json'), 'utf8'));
const EURASIA = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/eurasia-silk-road-base-map.json'), 'utf8'));
const LAND = loadCachedGeojson('ne_10m_land.geojson');

const eurasiaLand = (f) => f.geometry.type === 'MultiPolygon'
  ? f.geometry.coordinates.some((p) => p[0].length > 50000)
  : f.geometry.coordinates[0].length > 50000;

const DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，分區邊界貼合黃河、淮河、長江與山嶺，只顯示相對範圍與遷移方向，並非精確古界。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，分区边界贴合黄河、淮河、长江与山岭，只显示相对范围与迁移方向，并非精确古界。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Theatre zones follow river and ridge lines to show approximate extent and migration directions, not precise ancient borders.',
);

const CULTURE_DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製。史前文化範圍只標示相對分布，並非族群或政權的精確界線。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制。史前文化范围只标示相对分布，并非族群或政权的精确界线。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Prehistoric culture areas show relative distributions, not precise ethnic or political borders.',
);

const ROUTE_DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製。交流路線只標示相對走向，並非精確古道。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制。交流路线只标示相对走向，并非精确古道。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Exchange routes show relative directions, not precise ancient roads.',
);

const Y_FULL = riverPolyline(CHINA, 'yellow-river', 1.1);
const HU_FULL = riverPolyline(CHINA, 'huai-river', 1.1);
const YZ_FULL = riverPolyline(CHINA, 'yangtze-river', 1.1);

function sliceRiver(pts, aLonLat, bLonLat) {
  const ia = nearestIdx(pts, projectOn(CHINA, aLonLat[0], aLonLat[1]));
  const ib = nearestIdx(pts, projectOn(CHINA, bLonLat[0], bLonLat[1]));
  return ia <= ib ? pts.slice(ia, ib + 1) : pts.slice(ib, ia + 1).reverse();
}

function nudgeYangtzeForJiankang(chain) {
  // Natural Earth 1:10m simplified Yangtze sits ~2.4px south of Jiankang's projected point (677.3, 438.3);
  // keep the shared North/South bank line slightly north there so Jiankang sits clearly inside Jiangnan.
  const jk = projectOn(CHINA, 118.79, 32.06);
  return chain.map(([x, y]) => {
    const d = Math.hypot(x - jk[0], y - jk[1]);
    if (d < 18) return [x, Math.min(y, jk[1] - 5.5)];
    return [x, y];
  });
}

// ───────────────────────────────────────────────────────────────────────────
// 1. Neolithic cultures and Xia, Shang and Zhou
// ───────────────────────────────────────────────────────────────────────────
const NEO_QL = ridgeSlice(CHINA, 'qinling', [106.2, 34.05], [110.55, 33.42]);
const NEO_TG = Y_FULL[nearestIdx(Y_FULL, projectOn(CHINA, 110.28, 34.62))];
const NEO_HL_E = Y_FULL[nearestIdx(Y_FULL, projectOn(CHINA, 113.15, 34.92))];
const NEO_SH_SW = projectOn(CHINA, 113.15, 33.15);
const NEO_SH_SE = projectOn(CHINA, 115.20, 33.35);
const NEO_SH_NE = projectOn(CHINA, 115.65, 36.85);
const NEO_SH_NW = projectOn(CHINA, 113.20, 36.85);
const NEO_EP_COAST = extractGeoChain(LAND, eurasiaLand, [118.80, 38.05], [119.35, 34.80], CHINA, 1.5);
const NEO_LZ_COAST = projectPts(CHINA, [[122.40, 31.30], [122.35, 30.15], [121.95, 29.25]]);

const NEO_HL_SH_EDGE = stitchSvg([NEO_HL_E], projectPts(CHINA, [[113.15, 34.20]]), [NEO_SH_SW]);
const NEO_SH_EP_EDGE = stitchSvg([NEO_SH_NE], projectPts(CHINA, [[115.45, 35.60], [115.25, 34.60]]), [NEO_SH_SE]);

const neoPlaces = {
  banpo: xy(CHINA, 109.05, 34.27),
  chengziya: xy(CHINA, 117.35, 36.73),
  liangzhu: xy(CHINA, 119.99, 30.39),
  hemudu: xy(CHINA, 121.35, 29.96),
  erlitou: xy(CHINA, 112.69, 34.69),
  zhengzhou: xy(CHINA, 113.68, 34.75),
  yinxu: xy(CHINA, 114.32, 36.12),
  haojing: xy(CHINA, 108.94, 34.26),
  muye: xy(CHINA, 113.90, 35.30),
  luoyi: xy(CHINA, 112.45, 34.62),
};

const neolithic = {
  id: 'neolithic-xia-shang-zhou',
  grade: 's1',
  topicId: 'origin-of-chinese-ethnicities',
  periodId: 'prehistoric-xia-shang-zhou',
  baseMapId: 'china-warring-states',
  showPasses: false,
  homeFactionId: 'yangshao',
  balanceMode: 'network',
  balanceTitle: loc('文化與王朝', '文化与王朝', 'Cultures & dynasties'),
  title: loc('新石器文化與夏商周', '新石器文化与夏商周', 'Neolithic cultures and Xia, Shang and Zhou'),
  subtitle: loc('約前 5000–前 770 年｜由仰韶、龍山、良渚到西周東遷', '约前 5000–前 770 年｜由仰韶、龙山、良渚到西周东迁', 'c. 5000–770 BCE · From Yangshao, Longshan and Liangzhu to the Zhou eastward move'),
  schematicDisclaimer: CULTURE_DISCLAIMER,
  openingLabel: loc('史前', '史前', 'Neolithic'),
  unifiedNote: loc('周平王東遷洛邑後，歷史進入東周。分封細節見下一課題。', '周平王东迁洛邑后，历史进入东周。分封细节见下一课题。', 'After King Ping moved to Luoyi, Eastern Zhou began. Enfeoffment is treated in the next lesson.'),
  factions: [
    { id: 'yangshao', name: loc('仰韶', '仰韶', 'Yangshao'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'longshan', name: loc('龍山', '龙山', 'Longshan'), color: '#3d6f78', ink: '#fff8ee' },
    { id: 'liangzhu', name: loc('良渚', '良渚', 'Liangzhu'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'hongshan', name: loc('紅山', '红山', 'Hongshan'), color: '#6b5a3e', ink: '#fff8ee' },
    { id: 'xia', name: loc('夏', '夏', 'Xia'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'shang', name: loc('商', '商', 'Shang'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'zhou', name: loc('周', '周', 'Zhou'), color: '#3d5a80', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      CHINA,
      'wei-yellow',
      'yangshao',
      -3000,
      stitchSvg(
        projectPts(CHINA, [[106.25, 35.65], [108.55, 36.15], [110.45, 35.95]]),
        sliceRiver(Y_FULL, [110.45, 35.95], [110.28, 34.62]),
        rev(NEO_QL),
      ),
      [107.65, 35.10],
      loc('半坡是仰韶文化聚落，靠近渭河。居民種粟，住半地穴式房屋。', '半坡是仰韶文化聚落，靠近渭河。居民种粟，住半地穴式房屋。', 'Banpo was a Yangshao settlement near the Wei. People grew millet and lived in partly sunken houses.'),
      { name: loc('關中', '关中', 'Wei'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'east-plain',
      'longshan',
      -1900,
      stitchSvg(
        NEO_SH_EP_EDGE,
        projectPts(CHINA, [[116.55, 33.55], [118.45, 34.25]]),
        rev(NEO_EP_COAST),
        projectPts(CHINA, [[117.25, 38.05], [115.65, 37.85]]),
      ),
      [117.85, 37.45],
      loc('龍山文化以黃河下游黑陶等遺存著稱。城子崖在今天濟南章丘一帶，是重要龍山遺址。文化範圍只顯示相對分布。', '龙山文化以黄河下游黑陶等遗存著称。城子崖在今天济南章丘一带，是重要龙山遗址。文化范围只显示相对分布。', 'Longshan culture is known from finds such as black pottery on the lower Yellow River. Chengziya, near modern Zhangqiu, is a major Longshan site. The shaded area shows relative distribution only.'),
      { name: loc('山東', '山东', 'Shandong'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'jiangnan-neo',
      'liangzhu',
      -2300,
      stitchSvg(
        projectPts(CHINA, [[118.55, 31.80]]),
        sliceRiver(YZ_FULL, [118.55, 31.80], [121.85, 31.30]),
        NEO_LZ_COAST,
        projectPts(CHINA, [[120.30, 29.25], [118.65, 29.65]]),
      ),
      [119.55, 31.15],
      loc('良渚在長江下游以南，以玉琮、祭壇和水壩著稱。河姆渡更早，居民種稻並建干欄式房屋。', '良渚在长江下游以南，以玉琮、祭坛和水坝著称。河姆渡更早，居民种稻并建干栏式房屋。', 'Liangzhu lay south of the lower Yangzi and is known for jade cong, altars and dams. Earlier Hemudu grew rice and built raised houses.'),
      { name: loc('良渚', '良渚', 'Liangzhu'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'heluo',
      'xia',
      -1600,
      stitchSvg(
        [NEO_TG],
        sliceRiver(Y_FULL, [110.28, 34.62], [113.15, 34.92]),
        NEO_HL_SH_EDGE,
        projectPts(CHINA, [[110.55, 33.20]]),
      ),
      [112.10, 33.62],
      loc('二里頭在伊洛河流域，有大型夯土建築和鑄銅作坊。遺址是否即夏都，學者仍有爭議。', '二里头在伊洛河流域，有大型夯土建筑和铸铜作坊。遗址是否即夏都，学者仍有争议。', 'Erlitou in the Yi–Luo valleys has large rammed-earth buildings and bronze workshops. Whether it was a Xia capital remains disputed.'),
      { name: loc('伊洛', '伊洛', 'Yi–Luo'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'shang-core',
      'shang',
      -1046,
      stitchSvg(
        [NEO_SH_NW, NEO_SH_NE],
        NEO_SH_EP_EDGE,
        [NEO_SH_SE],
        rev(NEO_HL_SH_EDGE),
      ),
      [114.65, 33.68],
      loc('鄭州商城有夯土城牆。殷墟在今天安陽，保存晚商宮殿、王陵和甲骨。', '郑州商城有夯土城墙。殷墟在今天安阳，保存晚商宫殿、王陵和甲骨。', 'The Shang city at Zhengzhou had rammed-earth walls. Yinxu at Anyang preserves late Shang palaces, royal tombs and oracle bones.'),
      { name: loc('豫北', '豫北', 'N. Henan'), showLabel: true, labelEnLonLat: [115.00, 33.68] },
    ),
    svgTerritory(
      CHINA,
      'northeast',
      'hongshan',
      null,
      stitchSvg(
        projectPts(CHINA, [[117.15, 38.75], [117.85, 40.35], [119.55, 41.35], [121.65, 41.25], [122.45, 40.35], [121.65, 39.25], [119.65, 38.75]]),
      ),
      [120.35, 39.85],
      loc('遼河流域的紅山文化也有精美玉器。牛河梁在圖幅北緣以外，故只標示東北相對位置，不另釘遺址點。', '辽河流域的红山文化也有精美玉器。牛河梁在图幅北缘以外，故只标示东北相对位置，不另钉遗址点。', 'Hongshan communities in the Liao basin also made fine jades. Niuheliang lies beyond the northern crop, so the map marks the northeast without a separate site pin.'),
      { name: loc('紅山', '红山', 'Hongshan'), showLabel: true },
    ),
  ],
  capitals: [
    capital(CHINA, 'banpo', 'yangshao', loc('半坡', '半坡', 'Banpo'), 109.05, 34.27, { dx: 18, dy: 20 }, { dx: 20, dy: 22 }, loc('半坡在今天西安東郊。仰韶彩陶上常見魚紋。', '半坡在今天西安东郊。仰韶彩陶上常见鱼纹。', 'Banpo lies in the eastern suburbs of modern Xi’an. Yangshao painted pottery often shows fish.'), { territoryId: 'wei-yellow', phases: [0, 1] }),
    capital(CHINA, 'chengziya', 'longshan', loc('城子崖', '城子崖', 'Chengziya'), 117.35, 36.73, { dx: 16, dy: 20 }, { dx: 18, dy: 22 }, loc('城子崖是龍山文化的重要遺址，在今天濟南章丘一帶。', '城子崖是龙山文化的重要遗址，在今天济南章丘一带。', 'Chengziya is a major Longshan site, near modern Zhangqiu in Jinan.'), { territoryId: 'east-plain', phases: [0, 1] }),
    capital(CHINA, 'liangzhu', 'liangzhu', loc('良渚', '良渚', 'Liangzhu'), 119.99, 30.39, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('良渚古城在今天杭州餘杭一帶。玉琮外方內圓。', '良渚古城在今天杭州余杭一带。玉琮外方内圆。', 'The Liangzhu city lay near modern Yuhang in Hangzhou. A jade cong has square sides and a round hole.'), { territoryId: 'jiangnan-neo', phases: [0, 1] }),
    capital(CHINA, 'hemudu', 'liangzhu', loc('河姆渡', '河姆渡', 'Hemudu'), 121.35, 29.96, { dx: -18, dy: 20 }, { dx: -22, dy: 22 }, loc('河姆渡在今天寧波餘姚一帶。居民種稻，把房屋架離濕地。', '河姆渡在今天宁波余姚一带。居民种稻，把房屋架离湿地。', 'Hemudu lay near modern Yuyao. People grew rice and raised houses above damp ground.'), { territoryId: 'jiangnan-neo', phases: [0, 1] }),
    capital(CHINA, 'erlitou', 'xia', loc('二里頭', '二里头', 'Erlitou'), 112.69, 34.69, { dx: -22, dy: -18 }, { dx: -26, dy: -20 }, loc('二里頭在今天偃師一帶。大型建築顯示有人能調動大批人力。', '二里头在今天偃师一带。大型建筑显示有人能调动大批人力。', 'Erlitou lay near modern Yanshi. Large buildings show that leaders could organise many workers.'), { territoryId: 'heluo', phases: [1, 2] }),
    capital(CHINA, 'zhengzhou', 'shang', loc('鄭州', '郑州', 'Zhengzhou'), 113.68, 34.75, { dx: 18, dy: 18 }, { dx: 20, dy: 20 }, loc('鄭州商城有夯土城牆，牆外有鑄銅和製骨作坊。', '郑州商城有夯土城墙，墙外有铸铜和制骨作坊。', 'The Zhengzhou Shang city had rammed-earth walls, with bronze and bone workshops outside.'), { territoryId: 'shang-core', phases: [2] }),
    capital(CHINA, 'yinxu', 'shang', loc('殷墟', '殷墟', 'Yinxu'), 114.32, 36.12, { dx: -18, dy: -16 }, { dx: -22, dy: -18 }, loc('殷墟在今天安陽。甲骨文記錄商王占卜。相傳盤庚遷殷。', '殷墟在今天安阳。甲骨文记录商王占卜。相传盘庚迁殷。', 'Yinxu lay at modern Anyang. Oracle bones record Shang royal divination. Tradition places Pan Geng’s move here.'), { territoryId: 'shang-core', phases: [2, 3] }),
    capital(CHINA, 'haojing', 'zhou', loc('鎬京', '镐京', 'Haojing'), 108.94, 34.26, { dx: -20, dy: -16 }, { dx: -24, dy: -18 }, loc('西周都鎬京，在今天西安一帶。', '西周都镐京，在今天西安一带。', 'Western Zhou ruled from Haojing, near modern Xi’an.'), { territoryId: 'wei-yellow', phases: [3, 4] }),
    capital(CHINA, 'muye', 'shang', loc('牧野', '牧野', 'Muye'), 113.90, 35.30, { dx: 18, dy: 18 }, { dx: 20, dy: 20 }, loc('約前 1046 年周武王在牧野擊敗商紂王。', '约前 1046 年周武王在牧野击败商纣王。', 'Around 1046 BCE King Wu of Zhou defeated the last Shang king at Muye.'), { territoryId: 'shang-core', phases: [3] }),
    capital(CHINA, 'luoyi', 'zhou', loc('洛邑', '洛邑', 'Luoyi'), 112.45, 34.62, { dx: -18, dy: 20 }, { dx: -22, dy: 22 }, loc('前 770 年周平王東遷洛邑，西周結束。', '前 770 年周平王东迁洛邑，西周结束。', 'In 770 BCE King Ping moved the capital to Luoyi, ending Western Zhou.'), { territoryId: 'heluo', phases: [4] }),
  ],
  phases: [
    {
      id: 'neolithic-cultures',
      year: -5000,
      yearLabel: loc('約前 5000–前 2300 年', '约前 5000–前 2300 年', 'c. 5000–2300 BCE'),
      stepLabel: loc('多元文化', '多元文化', 'Cultures'),
      balanceNote: loc('黃河、長江與遼河各見彩陶、黑陶與玉器文化。', '黄河、长江与辽河各见彩陶、黑陶与玉器文化。', 'Regional pottery and jade cultures across three basins.'),
      fallen: null,
      label: loc('仰韶、龍山與良渚等史前文化', '仰韶、龙山与良渚等史前文化', 'Yangshao, Longshan, Liangzhu and other Neolithic cultures'),
      summary: loc('黃河流域仰韶文化以彩陶聞名，半坡留下粟作聚落。其後黃河下游龍山文化以黑陶等遺存著稱。長江下游良渚人製作玉琮，也修築祭壇和水壩。各地技藝不同，這就是「多元」。', '黄河流域仰韶文化以彩陶闻名，半坡留下粟作聚落。其后黄河下游龙山文化以黑陶等遗存著称。长江下游良渚人制作玉琮，也修筑祭坛和水坝。各地技艺不同，这就是「多元」。', 'Yangshao culture in the Yellow River valley is known for painted pottery, and Banpo preserves a millet-farming village. Later Longshan finds on the lower Yellow River include black pottery. In the lower Yangzi, Liangzhu craftspeople carved jade cong and built altars and dams. These local skills illustrate regional diversity.'),
      keyTakeaway: loc('考古學家以文化名稱整理遺物。相似器物跨地區出現，只提示可能有往來，不能直接畫成同一族群的疆界。', '考古学家以文化名称整理遗物。相似器物跨地区出现，只提示可能有往来，不能直接画成同一族群的疆界。', 'Archaeologists use culture names to group finds. Similar objects in different regions suggest contact; they do not by themselves draw the borders of one people.'),
      ownership: { 'wei-yellow': 'yangshao', 'east-plain': 'longshan', 'jiangnan-neo': 'liangzhu', heluo: 'yangshao', 'shang-core': 'longshan', northeast: 'hongshan' },
      arrows: [
        makeArrow('yangshao-spread', neoPlaces.banpo, neoPlaces.chengziya, loc('黃河流域交流', '黄河流域交流', 'Yellow River contact'), 36, { x: -84, y: -56 }, { x: -86, y: -62 }, 'trade'),
      ],
      highlightCapitals: ['banpo', 'chengziya', 'liangzhu', 'hemudu'],
      relatedFigures: [],
      relatedComics: [],
    },
    {
      id: 'xia-erlitou',
      year: -2070,
      yearLabel: loc('約前 2070–前 1600 年', '约前 2070–前 1600 年', 'c. 2070–1600 BCE'),
      stepLabel: loc('二里頭', '二里头', 'Erlitou'),
      balanceNote: loc('中原伊洛盆地出現早期宮室與鑄銅作坊。', '中原伊洛盆地出现早期宫室与铸铜作坊。', 'Early palaces and bronze workshops in the Yi–Luo basin.'),
      fallen: null,
      label: loc('夏的傳統紀年與二里頭', '夏的传统纪年与二里头', 'Traditional Xia dates and Erlitou'),
      summary: loc('傳統史書把夏列為第一個王朝，並記載禹傳子啟，由禪讓轉為世襲。二里頭的大型建築顯示當時有人能調動人力。至於統治者是否就是史書中的夏王，學者仍有爭議。', '传统史书把夏列为第一个王朝，并记载禹传子启，由禅让转为世袭。二里头的大型建筑显示当时有人能调动人力。至于统治者是否就是史书中的夏王，学者仍有争议。', 'Traditional histories place Xia first and describe Yu passing power to his son Qi, shifting from shanrang to hereditary succession. Large buildings at Erlitou show organised labour. Scholars still debate whether these leaders were the Xia kings of later accounts.'),
      keyTakeaway: loc('夏的年代屬推算。讀二里頭時，要把考古遺跡和後世文獻分開。', '夏的年代属推算。读二里头时，要把考古遗迹和后世文献分开。', 'Xia dates are estimates. At Erlitou, keep the excavated remains separate from later written accounts.'),
      ownership: { 'wei-yellow': 'xia', 'east-plain': 'longshan', 'jiangnan-neo': 'liangzhu', heluo: 'xia', 'shang-core': 'longshan', northeast: 'hongshan' },
      arrows: [
        makeArrow('heluo-centre', neoPlaces.banpo, neoPlaces.erlitou, loc('伊洛聚落', '伊洛聚落', 'Yi–Luo centre'), 22, { x: -32, y: -38 }, { x: -36, y: -42 }, 'trade'),
      ],
      highlightCapitals: ['erlitou', 'banpo'],
      relatedFigures: ['yu-the-great'],
      relatedComics: [],
    },
    {
      id: 'shang-yinxu',
      year: -1300,
      yearLabel: loc('約前 1600–前 1046 年', '约前 1600–前 1046 年', 'c. 1600–1046 BCE'),
      stepLabel: loc('商與殷墟', '商与殷墟', 'Shang'),
      balanceNote: loc('鄭州商城與殷墟甲骨文留下晚商實證。', '郑州商城与殷墟甲骨文留下晚商实证。', 'Zhengzhou walls and Yinxu oracle bones attest late Shang.'),
      fallen: 'xia',
      label: loc('商湯立國與殷墟甲骨', '商汤立国与殷墟甲骨', 'Shang founding and oracle bones at Yinxu'),
      summary: loc('據記載，商湯推翻夏朝。鄭州商城留下夯土城牆和作坊。相傳盤庚遷殷後，政治中心較穩定。殷墟出土的甲骨文，讓我們直接讀到商王關心的占卜。', '据记载，商汤推翻夏朝。郑州商城留下夯土城墙和作坊。相传盘庚迁殷后，政治中心较稳定。殷墟出土的甲骨文，让我们直接读到商王关心的占卜。', 'Tradition says Tang overthrew Xia. The Shang city at Zhengzhou left rammed-earth walls and workshops. After Pan Geng’s traditional move to Yin, the political centre became more settled. Oracle-bone inscriptions from Yinxu let us read the questions Shang kings put to the oracle.'),
      keyTakeaway: loc('晚商有文字和都城遺跡，歷史比夏更容易重建。', '晚商有文字和都城遗迹，历史比夏更容易重建。', 'Late Shang left writing and capital remains, so its history is easier to reconstruct than Xia.'),
      ownership: { 'wei-yellow': 'shang', 'east-plain': 'shang', 'jiangnan-neo': 'liangzhu', heluo: 'shang', 'shang-core': 'shang', northeast: 'hongshan' },
      arrows: [
        makeArrow('pan-geng-yin', neoPlaces.zhengzhou, neoPlaces.yinxu, loc('遷殷示意', '迁殷示意', 'Move to Yin'), 24, { x: 46, y: 12 }, { x: 58, y: 14 }, 'migration'),
      ],
      highlightCapitals: ['zhengzhou', 'yinxu', 'erlitou'],
      relatedFigures: ['king-tang-shang', 'pan-geng', 'wu-ding', 'fu-hao'],
      relatedComics: ['wuding-fuhao'],
    },
    {
      id: 'zhou-muye',
      year: -1046,
      yearLabel: loc('約前 1046 年', '约前 1046 年', 'c. 1046 BCE'),
      stepLabel: loc('牧野克商', '牧野克商', 'Muye'),
      balanceNote: loc('周武王東出牧野克商，定都關中鎬京。', '周武王东出牧野克商，定都关中镐京。', 'Zhou defeats Shang at Muye and rules from Haojing.'),
      fallen: 'shang',
      label: loc('牧野克商與定都鎬京', '牧野克商与定都镐京', 'Muye and the Zhou capital at Haojing'),
      summary: loc('約公元前 1046 年，周武王在牧野擊敗商紂王。周人定都鎬京，分封諸侯鎮守各地。周人用天命轉移解釋克商，研究時還要把勝方說法與周人在渭河流域的發展分開考察。', '约公元前 1046 年，周武王在牧野击败商纣王。周人定都镐京，分封诸侯镇守各地。周人用天命转移解释克商，研究时还要把胜方说法与周人在渭河流域的发展分开考察。', 'Around 1046 BCE King Wu of Zhou defeated the last Shang king at Muye. Zhou ruled from Haojing and sent lords to govern distant lands. Zhou explained the conquest as a transfer of Heaven’s mandate; that claim should be read separately from Zhou’s growth in the Wei valley.'),
      keyTakeaway: loc('克商之後，周人要從關中管治東方新得的土地。', '克商之后，周人要从关中管治东方新得的土地。', 'After conquering Shang, Zhou had to govern newly won eastern lands from Guanzhong.'),
      ownership: { 'wei-yellow': 'zhou', 'east-plain': 'zhou', 'jiangnan-neo': 'liangzhu', heluo: 'zhou', 'shang-core': 'zhou', northeast: 'hongshan' },
      arrows: [
        makeArrow('east-muye', neoPlaces.haojing, neoPlaces.muye, loc('東出牧野', '东出牧野', 'East to Muye'), 28, undefined, undefined, 'campaign', {
          labelPos: { x: 356, y: 274 },
          labelPosEn: { x: 356, y: 270 },
        }),
      ],
      highlightCapitals: ['haojing', 'muye', 'yinxu'],
      relatedFigures: ['king-wu-zhou', 'king-zhou-shang'],
      relatedComics: [],
    },
    {
      id: 'ping-east',
      year: -770,
      yearLabel: loc('前 771–770 年', '前 771–770 年', '771–770 BCE'),
      stepLabel: loc('東遷洛邑', '东迁洛邑', 'Move east'),
      balanceNote: loc('周平王東遷洛邑，歷史進入東周時期。', '周平王东迁洛邑，历史进入东周时期。', 'King Ping moves to Luoyi, opening Eastern Zhou.'),
      fallen: null,
      label: loc('犬戎破鎬京與平王東遷', '犬戎破镐京与平王东迁', 'Quanrong take Haojing; King Ping moves east'),
      summary: loc('公元前 771 年，犬戎攻破鎬京。翌年周平王把都城東遷到洛邑。歷史學家以這次遷都為界，把周朝分為西周和東周。', '公元前 771 年，犬戎攻破镐京。翌年周平王把都城东迁到洛邑。历史学家以这次迁都为界，把周朝分为西周和东周。', 'In 771 BCE the Quanrong captured Haojing. The next year King Ping moved the capital east to Luoyi. Historians use this move to mark the transition from Western to Eastern Zhou.'),
      keyTakeaway: loc('本圖只交代三代興替到平王東遷。西周封建的內容見下一課題。', '本图只交代三代兴替到平王东迁。西周封建的内容见下一课题。', 'This map follows Xia, Shang and Zhou only as far as King Ping’s eastward move. Western Zhou enfeoffment belongs to the next lesson.'),
      ownership: { 'wei-yellow': 'zhou', 'east-plain': 'zhou', 'jiangnan-neo': 'liangzhu', heluo: 'zhou', 'shang-core': 'zhou', northeast: 'hongshan' },
      arrows: [
        makeArrow('move-luoyi', neoPlaces.haojing, neoPlaces.luoyi, loc('東遷洛邑', '东迁洛邑', 'East to Luoyi'), 26, { x: 12, y: 34 }, { x: 14, y: 38 }, 'migration'),
      ],
      highlightCapitals: ['haojing', 'luoyi'],
      relatedFigures: ['king-ping-zhou'],
      relatedComics: [],
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// 2. Northern migration, the southern crossing and Jiangnan development
// ───────────────────────────────────────────────────────────────────────────
const NS_QL = ridgeSlice(CHINA, 'qinling', [106.2, 34.05], [110.55, 33.42]);
const NS_HU_W = HU_FULL[0];
const NS_HU_MID = HU_FULL[nearestIdx(HU_FULL, projectOn(CHINA, 115.20, 32.30))];
const NS_YZ_W = YZ_FULL[nearestIdx(YZ_FULL, projectOn(CHINA, 115.20, 29.85))];
const NS_YZ_CHAIN = nudgeYangtzeForJiankang(sliceRiver(YZ_FULL, [115.20, 29.85], [121.85, 31.30]));
const NS_YZ_END = NS_YZ_CHAIN[NS_YZ_CHAIN.length - 1];
const NS_JH_COAST = stitchSvg(
  projectPts(CHINA, [[121.85, 34.15], [122.35, 32.85], [122.55, 31.45]]),
  [NS_YZ_END],
);
const NS_JN_COAST = stitchSvg(
  [NS_YZ_END],
  projectPts(CHINA, [[122.55, 31.15], [122.40, 29.85], [121.75, 29.25]]),
);
const NS_DIVIDER_YZ = nudgeYangtzeForJiankang(sliceRiver(YZ_FULL, [111.50, 30.30], [121.85, 31.30]));

const nsPlaces = {
  changan: xy(CHINA, 108.94, 34.26),
  luoyang: xy(CHINA, 112.45, 34.62),
  pingcheng: xy(CHINA, 113.30, 40.08),
  jiankang: xy(CHINA, 118.79, 32.06),
  jingkou: xy(CHINA, 119.45, 32.20),
  gusu: xy(CHINA, 120.62, 31.30),
  kuaiji: xy(CHINA, 120.58, 30.00),
};

const northSouth = {
  id: 'north-south-migration-jiangnan',
  grade: 's1',
  topicId: 'north-politics-jiangnan',
  periodId: 'three-kingdoms-jin-nb',
  baseMapId: 'china-warring-states',
  showPasses: false,
  homeFactionId: 'han',
  balanceMode: 'conflict',
  balanceTitle: loc('勢力分布', '势力分布', 'Active forces'),
  title: loc('胡人內徙、衣冠南渡與江南開發', '胡人内徙、衣冠南渡与江南开发', 'Northern migration, the southern crossing and Jiangnan development'),
  subtitle: loc('東漢至南朝｜由五胡內遷到建康與太湖流域', '东汉至南朝｜由五胡内迁到建康与太湖流域', 'Eastern Han to the Southern Dynasties · From inward migration to Jiankang and Taihu'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('內徙', '内徙', 'Inward'),
  unifiedNote: loc('人口南遷帶來人手和農耕經驗，江南稻作與養蠶業逐漸發展。', '人口南迁带来人手和农耕经验，江南稻作与养蚕业逐渐发展。', 'Southward migration brought labour and farming skills. Rice and silk production in Jiangnan expanded.'),
  overlays: [
    {
      id: 'ns-yangtze-front',
      type: 'wall',
      style: 'divider',
      d: '',
      phases: [1, 2, 3],
    },
  ],
  factions: [
    { id: 'han', name: loc('漢晉', '汉晋', 'Han–Jin'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'hu', name: loc('五胡', '五胡', 'Five Hu'), color: '#3d5a4c', ink: '#fff8ee' },
    { id: 'south', name: loc('南朝', '南朝', 'South'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'wei', name: loc('北魏', '北魏', 'N. Wei'), color: '#3d5a80', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      CHINA,
      'steppe-north',
      'hu',
      439,
      projectPts(CHINA, [
        [108.55, 39.05], [110.55, 40.55], [113.15, 41.25], [116.15, 41.15], [117.55, 40.15], [116.65, 38.75], [114.15, 38.45], [111.55, 38.65],
      ]),
      [115.60, 39.75],
      loc('東漢以來，匈奴、鮮卑、羯、氐、羌陸續遷入邊郡和中原。北緣箭頭只標示南移方向，並非精確路線。', '东汉以来，匈奴、鲜卑、羯、氐、羌陆续迁入边郡和中原。北缘箭头只标示南移方向，并非精确路线。', 'From Eastern Han onwards, Xiongnu, Xianbei, Jie, Di and Qiang moved into frontier districts and the Central Plains. Northern arrows show direction only, not a precise route.'),
      { name: loc('塞北', '塞北', 'North'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'guanzhong',
      'han',
      316,
      stitchSvg(
        projectPts(CHINA, [[106.25, 35.65], [108.55, 36.15], [110.45, 35.95]]),
        sliceRiver(Y_FULL, [110.45, 35.95], [110.28, 34.62]),
        rev(NS_QL),
      ),
      [108.25, 35.40],
      loc('長安是西晉末年都城之一。316 年長安陷落。氐、羌等族後來也在關中活動。', '长安是西晋末年都城之一。316 年长安陷落。氐、羌等族后来也在关中活动。', 'Chang’an was one of Western Jin’s later capitals and fell in 316. Di and Qiang groups later operated in Guanzhong.'),
      { name: loc('關中', '关中', 'Guanzhong'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'heluo',
      'han',
      311,
      stitchSvg(
        [NEO_TG],
        sliceRiver(Y_FULL, [110.28, 34.62], [115.65, 36.15]),
        projectPts(CHINA, [[115.65, 34.40]]),
        [NS_HU_MID],
        rev(sliceRiver(HU_FULL, [113.15, 32.35], [115.20, 32.30])),
        [NS_HU_W],
        projectPts(CHINA, [[110.55, 33.42]]),
      ),
      [113.45, 33.75],
      loc('洛陽是西晉都城。永嘉之亂後，北方士族和百姓渡江避難。494 年北魏孝文帝再遷都洛陽。', '洛阳是西晋都城。永嘉之乱后，北方士族和百姓渡江避难。494 年北魏孝文帝再迁都洛阳。', 'Luoyang was Western Jin’s capital. After the Yongjia crisis, northern families fled across the Yangzi. In 494 Emperor Xiaowen of Northern Wei moved the capital here.'),
      { name: loc('河洛', '河洛', 'Heluo'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'jianghuai',
      'south',
      null,
      stitchSvg(
        [NS_HU_MID],
        sliceRiver(HU_FULL, [115.20, 32.30], [120.78, 34.32]),
        NS_JH_COAST,
        rev(NS_YZ_CHAIN),
        [NS_YZ_W],
      ),
      [118.25, 33.15],
      loc('江淮是南渡的過渡地帶。許多人渡過長江，才到達江南。', '江淮是南渡的过渡地带。许多人渡过长江，才到达江南。', 'The Jiang–Huai belt was a passage zone. Many migrants crossed the Yangzi before reaching Jiangnan.'),
      { name: loc('江淮', '江淮', 'Jiang–Huai'), showLabel: true },
    ),
    svgTerritory(
      CHINA,
      'jiangnan',
      'south',
      null,
      stitchSvg(
        NS_YZ_CHAIN,
        NS_JN_COAST,
        projectPts(CHINA, [[119.50, 29.15], [115.20, 29.15]]),
        [NS_YZ_W],
      ),
      [118.75, 30.65],
      loc('建康是東晉和南朝都城。京口聚居北方移民。太湖流域稻米可運往市鎮，供應建康。', '建康是东晋和南朝都城。京口聚居北方移民。太湖流域稻米可运往市镇，供应建康。', 'Jiankang was the capital of Eastern Jin and the southern dynasties. Northern migrants gathered at Jingkou. Rice from the Taihu basin moved to towns and supplied Jiankang.'),
      { name: loc('江南', '江南', 'Jiangnan'), showLabel: true },
    ),
  ],
  capitals: [
    capital(CHINA, 'pingcheng', 'wei', loc('平城', '平城', 'Pingcheng'), 113.30, 40.08, { dx: -18, dy: 20 }, { dx: -22, dy: 22 }, loc('平城在今天大同。北魏以此為都，439 年統一北方。舊都離中原農業區較遠。', '平城在今天大同。北魏以此为都，439 年统一北方。旧都离中原农业区较远。', 'Pingcheng lay at modern Datong. Northern Wei ruled from here and united the north in 439. The old capital lay far from Central Plains farmland.'), { territoryId: 'steppe-north' }),
    capital(CHINA, 'luoyang', 'han', loc('洛陽', '洛阳', 'Luoyang'), 112.45, 34.62, { dx: -18, dy: 20 }, { dx: -22, dy: 22 }, loc('洛陽是西晉都城，後來成為北魏新都。', '洛阳是西晋都城，后来成为北魏新都。', 'Luoyang was Western Jin’s capital and later Northern Wei’s new capital.'), { territoryId: 'heluo' }),
    capital(CHINA, 'changan', 'han', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: 18, dy: 20 }, { dx: 20, dy: 22 }, loc('長安是西晉末年另一座都城。', '长安是西晋末年另一座都城。', 'Chang’an was Western Jin’s later capital.'), { territoryId: 'guanzhong' }),
    capital(CHINA, 'jiankang', 'south', loc('建康', '建康', 'Jiankang'), 118.79, 32.06, { dx: -22, dy: 20 }, { dx: -26, dy: 22 }, loc('建康在今天南京。永嘉南渡後，司馬睿在此建立東晉。', '建康在今天南京。永嘉南渡后，司馬睿在此建立东晋。', 'Jiankang lay at modern Nanjing. After the Yongjia crossing, Sima Rui founded Eastern Jin here.'), { territoryId: 'jiangnan' }),
    capital(CHINA, 'jingkou', 'south', loc('京口', '京口', 'Jingkou'), 119.45, 32.20, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('京口在今天鎮江一帶。北方移民聚居，後來出現南徐州。', '京口在今天镇江一带。北方移民聚居，后来出现南徐州。', 'Jingkou lay near modern Zhenjiang. Northern migrants gathered here, and Southern Xu later appeared.'), { territoryId: 'jiangnan' }),
    capital(CHINA, 'gusu', 'south', loc('吳／蘇州', '吴／苏州', 'Wu / Suzhou'), 120.62, 31.30, { dx: 16, dy: 20 }, { dx: 18, dy: 20 }, loc('太湖東岸。江南河道密布，農戶可用小船運稻米到附近市鎮。', '太湖东岸。江南河道密布，农户可用小船运稻米到附近市镇。', 'On the east side of Taihu. Dense Jiangnan waterways let farmers boat rice to nearby towns.'), { territoryId: 'jiangnan' }),
    capital(CHINA, 'kuaiji', 'south', loc('會稽', '会稽', 'Kuaiji'), 120.58, 30.00, { dx: -18, dy: 20 }, { dx: -22, dy: 20 }, loc('會稽在今天紹興一帶，是江南開發的重要節點。', '会稽在今天绍兴一带，是江南开发的重要节点。', 'Kuaiji lay near modern Shaoxing, a node in Jiangnan’s development.'), { territoryId: 'jiangnan' }),
  ],
  phases: [
    {
      id: 'hu-inward',
      year: 100,
      yearLabel: loc('東漢以來', '东汉以来', 'From Eastern Han'),
      stepLabel: loc('胡人內徙', '胡人内徙', 'Inward'),
      balanceNote: loc('五胡陸續內遷邊郡與中原，漢晉仍控黃河與江南。', '五胡陆续内迁边郡与中原，汉晋仍控黄河与江南。', 'Five Hu settle northern districts; Han–Jin holds plains and south.'),
      fallen: null,
      label: loc('五胡內遷與胡人內徙', '五胡内迁与胡人内徙', 'Inward migration of the Five Hu'),
      summary: loc('東漢以來，匈奴、鮮卑、羯、氐、羌等族群陸續遷入邊郡和中原，與漢人雜居。史書合稱為「五胡」，課題稱這個過程為「胡人內徙」。同一條南移路線，背後可能有歸附、爭戰、牧地不足或強制遷徙等不同原因。', '东汉以来，匈奴、鲜卑、羯、氐、羌等族群陆续迁入边郡和中原，与汉人杂居。史书合称为「五胡」，课题称这个过程为「胡人内徙」。同一条南移路线，背后可能有归附、争战、牧地不足或强制迁徙等不同原因。', 'From Eastern Han onwards, Xiongnu, Xianbei, Jie, Di and Qiang moved into frontier districts and the Central Plains. Texts group them as the Five Hu; the lesson calls this inward migration. Similar southward routes could hide submission, war, pasture shortage or forced resettlement.'),
      keyTakeaway: loc('內徙改變了北方的人口和政治，也為後來的政權更替埋下背景。', '内徙改变了北方的人口和政治，也为后来的政权更替埋下背景。', 'Inward migration changed northern population and politics, and set the background for later regime change.'),
      ownership: { 'steppe-north': 'hu', guanzhong: 'han', heluo: 'han', jianghuai: 'han', jiangnan: 'han' },
      arrows: [
        makeArrow('hu-south', nsPlaces.pingcheng, nsPlaces.luoyang, loc('五胡內遷', '五胡内迁', 'Five Hu move south'), 22, { x: 64, y: 12 }, { x: 76, y: 14 }, 'migration'),
      ],
      highlightCapitals: ['luoyang', 'changan', 'pingcheng'],
      relatedFigures: [],
      relatedComics: [],
    },
    {
      id: 'yiguan-south',
      year: 317,
      yearLabel: loc('311–317 年', '311–317 年', '311–317'),
      stepLabel: loc('衣冠南渡', '衣冠南渡', 'Crossing south'),
      balanceNote: loc('西晉傾覆，東晉偏安江左，南北分立。', '西晋倾覆，东晋偏安江左，南北分立。', 'Western Jin falls; Eastern Jin establishes Jiankang.'),
      fallen: 'han',
      label: loc('永嘉之亂與衣冠南渡', '永嘉之乱与衣冠南渡', 'Yongjia crisis and the elite crossing south'),
      summary: loc('永嘉之亂後，許多北方士族和百姓渡江避難，史稱衣冠南渡或人口南遷。司馬睿在王導輔佐下定都建康，建立東晉。南來的人與當地居民一起築堤、挖渠。', '永嘉之乱后，许多北方士族和百姓渡江避难，史称衣冠南渡或人口南迁。司马睿在王导辅佐下定都建康，建立东晋。南来的人与当地居民一起筑堤、挖渠。', 'After the Yongjia crisis, many northern great families and ordinary people fled across the Yangzi. This is called the elite crossing, or southward migration. Sima Rui, aided by Wang Dao, made Jiankang the capital of Eastern Jin. Newcomers and local people built banks and dug channels together.'),
      keyTakeaway: loc('政權與人口重心移到長江以南，江南得到開墾的人手。', '政权与人口重心移到长江以南，江南得到开垦的人手。', 'The political and demographic centre shifted south of the Yangzi, and Jiangnan gained labour for reclamation.'),
      ownership: { 'steppe-north': 'hu', guanzhong: 'hu', heluo: 'hu', jianghuai: 'south', jiangnan: 'south' },
      arrows: [
        makeArrow('south-crossing', nsPlaces.luoyang, nsPlaces.jiankang, loc('衣冠南渡', '衣冠南渡', 'Crossing south'), 28, undefined, undefined, 'migration', {
          labelPos: { x: 526, y: 404 },
          labelPosEn: { x: 522, y: 406 },
        }),
      ],
      highlightCapitals: ['luoyang', 'jiankang', 'jingkou'],
      relatedFigures: ['wang-dao', 'emperor-yuan-jin'],
      relatedComics: [],
    },
    {
      id: 'wei-unify-north',
      year: 439,
      yearLabel: loc('439 年', '439 年', '439'),
      stepLabel: loc('北魏統一北方', '北魏统一北方', 'N. Wei north'),
      balanceNote: loc('439 年北魏統一北方，與南朝隔江對峙。', '439 年北魏统一北方，与南朝隔江对峙。', 'Northern Wei unites the north against the Southern Dynasties.'),
      fallen: 'hu',
      label: loc('北魏定都平城與統一北方', '北魏定都平城与统一北方', 'Northern Wei at Pingcheng unites the north'),
      summary: loc('西晉內戰削弱朝廷後，北方出現多個政權。鮮卑拓跋部建立北魏，以平城為都，439 年統一北方。戰場獲勝之後，還要安置人口、徵收賦稅和任用熟悉地方事務的人才。', '西晋内战削弱朝廷后，北方出现多个政权。鲜卑拓跋部建立北魏，以平城为都，439 年统一北方。战场获胜之后，还要安置人口、征收赋税和任用熟悉地方事务的人才。', 'Civil war weakened Western Jin, and rival states shared the north. The Tuoba Xianbei founded Northern Wei, ruled from Pingcheng, and united the north in 439. After victory, the court still had to settle households, collect taxes and recruit people who understood local affairs.'),
      keyTakeaway: loc('平城離中原主要農業區較遠，這成為後來遷都的背景之一。', '平城离中原主要农业区较远，这成为后来迁都的背景之一。', 'Pingcheng lay far from the main Central Plains farming areas, one background to the later move of capital.'),
      ownership: { 'steppe-north': 'wei', guanzhong: 'wei', heluo: 'wei', jianghuai: 'south', jiangnan: 'south' },
      arrows: [
        makeArrow('wei-heluo', nsPlaces.pingcheng, nsPlaces.luoyang, loc('南向中原', '南向中原', 'South to plains'), 20, { x: 58, y: 10 }, { x: 70, y: 12 }, 'campaign'),
      ],
      highlightCapitals: ['pingcheng', 'luoyang', 'jiankang'],
      relatedFigures: ['taiwu'],
      relatedComics: [],
    },
    {
      id: 'xiaowen-luoyang',
      year: 494,
      yearLabel: loc('494 年', '494 年', '494'),
      stepLabel: loc('遷都洛陽', '迁都洛阳', 'Move Luoyang'),
      balanceNote: loc('孝文帝遷都洛陽並推行漢化改革。', '孝文帝迁都洛阳并推行汉化改革。', 'Xiaowen moves the capital to Luoyang and sinicises court.'),
      fallen: null,
      label: loc('孝文帝遷都洛陽', '孝文帝迁都洛阳', 'Emperor Xiaowen moves to Luoyang'),
      summary: loc('494 年，孝文帝遷都洛陽，讓朝廷更接近糧食產地，也更接近中原士族。他要求朝臣改穿漢服、在朝廷說漢語，又把皇室姓氏由拓跋改為元，並鼓勵鮮卑貴族與漢人士族通婚。這些改革稱為漢化措施。', '494 年，孝文帝迁都洛阳，让朝廷更接近粮食产地，也更接近中原士族。他要求朝臣改穿汉服、在朝廷说汉语，又把皇室姓氏由拓跋改为元，并鼓励鲜卑贵族与汉人士族通婚。这些改革称为汉化措施。', 'In 494 Emperor Xiaowen moved the capital to Luoyang, closer to grain supplies and Central Plains great families. He required Han dress and speech at court, changed the imperial surname from Tuoba to Yuan, and encouraged marriages between Xianbei nobles and Han families. These policies are called sinicisation measures.'),
      keyTakeaway: loc('遷都和漢化促進民族融和，也使北方邊鎮軍人離政治中心更遠。', '迁都和汉化促进民族融和，也使北方边镇军人离政治中心更远。', 'The move and the reforms promoted ethnic mixing, and left northern garrison soldiers farther from the political centre.'),
      ownership: { 'steppe-north': 'wei', guanzhong: 'wei', heluo: 'wei', jianghuai: 'south', jiangnan: 'south' },
      arrows: [
        makeArrow('move-luoyang', nsPlaces.pingcheng, nsPlaces.luoyang, loc('遷都洛陽', '迁都洛阳', 'Move to Luoyang'), -22, { x: -58, y: 10 }, { x: -72, y: 12 }, 'migration'),
      ],
      highlightCapitals: ['pingcheng', 'luoyang'],
      relatedFigures: ['emperor-xiaowen'],
      relatedComics: [],
    },
    {
      id: 'jiangnan-growth',
      year: 317,
      yearLabel: loc('東晉至南朝', '东晋至南朝', 'Eastern Jin–Southern'),
      stepLabel: loc('江南開發', '江南开发', 'Jiangnan'),
      balanceNote: loc('太湖稻作、僑置與土斷帶動江南發展。', '太湖稻作、侨置与土断带动江南发展。', 'Taihu rice, migrant districts and tuduan build Jiangnan.'),
      fallen: null,
      label: loc('江南水利、稻作與僑置', '江南水利、稻作与侨置', 'Jiangnan waterworks, rice and migrant commanderies'),
      summary: loc('江南低窪，種稻既要引水，也要排水。南來的人與當地居民一起築堤挖渠。太湖流域可用小船運米。東晉為南遷人口設置沿用原籍名稱的州郡，稱為僑置；京口一帶後來出現南徐州。朝廷又多次推行土斷，按現居地編戶。', '江南低洼，种稻既要引水，也要排水。南来的人与当地居民一起筑堤挖渠。太湖流域可用小船运米。东晋为南迁人口设置沿用原籍名称的州郡，称为侨置；京口一带后来出现南徐州。朝廷又多次推行土断，按现居地编户。', 'Jiangnan is low-lying, so rice farmers had to bring water in and drain it after rain. Newcomers and locals built banks and channels. Taihu rice moved by small boat. Eastern Jin organised migrants into units named after their old homes; Southern Xu later appeared around Jingkou. Registration drives known as tuduan enrolled people where they lived.'),
      keyTakeaway: loc('人口南遷推動江南經濟發展，也迫使政府改變登記和徵稅的方法。', '人口南迁推动江南经济发展，也迫使政府改变登记和征税的方法。', 'Southward migration drove Jiangnan’s economy and forced the government to change how it registered and taxed households.'),
      ownership: { 'steppe-north': 'wei', guanzhong: 'wei', heluo: 'wei', jianghuai: 'south', jiangnan: 'south' },
      arrows: [
        makeArrow('taihu-jiankang', nsPlaces.gusu, nsPlaces.jiankang, loc('運米建康', '运米建康', 'Rice to Jiankang'), -28, undefined, undefined, 'canal', {
          labelPos: { x: 762, y: 430 },
          labelPosEn: { x: 778, y: 430 },
        }),
      ],
      highlightCapitals: ['jiankang', 'jingkou', 'gusu', 'kuaiji'],
      relatedFigures: ['wang-dao'],
      relatedComics: [],
    },
  ],
};

// Fix Yangtze divider path using the exact shared SVG polyline.
northSouth.overlays[0].d = `M${NS_DIVIDER_YZ.map(([x, y]) => `${x} ${y}`).join('L')}`;

// ───────────────────────────────────────────────────────────────────────────
// 3. Tang cultural exchange routes (Eurasia map)
// ───────────────────────────────────────────────────────────────────────────
const tangPlaces = {
  changan: xy(EURASIA, 108.94, 34.26),
  dunhuang: xy(EURASIA, 94.66, 40.14),
  gaochang: xy(EURASIA, 89.53, 42.85),
  nalanda: xy(EURASIA, 85.44, 25.14),
  lhasa: xy(EURASIA, 91.17, 29.65),
  yangzhou: xy(EURASIA, 119.41, 32.39),
  nara: xy(EURASIA, 135.80, 34.69),
};

const xuanzangWaypoints = [
  [108.94, 34.26], // Chang'an
  [100.50, 38.90], // Hexi corridor
  [94.66, 40.14],  // Dunhuang
  [89.53, 42.85],  // Gaochang (Turfan)
  [82.50, 41.20],  // Northern Tarim oases
  [74.00, 39.20],  // Pamir passes
  [71.50, 36.20],  // Hindu Kush / Gandhara
  [77.00, 29.00],  // Northern India
  [85.44, 25.14],  // Nalanda
];

const tangDiplomacy = {
  id: 'tang-cultural-diplomacy-map',
  grade: 's1',
  topicId: 'tang-open-society',
  periodId: 'sui-tang',
  baseMapId: 'eurasia-silk-road',
  showPasses: false,
  homeFactionId: 'tang',
  balanceMode: 'network',
  balanceTitle: loc('交流節點', '交流节点', 'Exchange hubs'),
  title: loc('唐代文化交流路線', '唐代文化交流路线', 'Tang cultural exchange routes'),
  subtitle: loc('貞觀至天寶｜玄奘、文成公主、鑑真與遣唐使', '贞观至天宝｜玄奘、文成公主、鉴真与遣唐使', 'Zhenguan to Tianbao · Xuanzang, Wencheng, Jianzhen and Japanese missions'),
  schematicDisclaimer: ROUTE_DISCLAIMER,
  openingLabel: loc('唐', '唐', 'Tang'),
  unifiedNote: loc('求法、和親、遣唐使和東渡，都依靠當時的陸路與海路交通。', '求法、和亲、遣唐使和东渡，都依靠当时的陆路与海路交通。', 'Pilgrimage, marriage alliance, Japanese missions and eastward voyages all used the land and sea routes of the time.'),
  factions: [
    { id: 'tang', name: loc('唐', '唐', 'Tang'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'tibet', name: loc('吐蕃', '吐蕃', 'Tibet'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'india', name: loc('天竺', '天竺', 'India'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'japan', name: loc('日本', '日本', 'Japan'), color: '#3d6f78', ink: '#fff8ee' },
  ],
  territories: [
    svgTerritory(
      EURASIA,
      'tang-core',
      'tang',
      null,
      projectPts(EURASIA, [
        [104.55, 32.55], [107.15, 35.15], [110.55, 35.55], [114.15, 34.55], [116.55, 33.15], [114.55, 31.15], [110.15, 30.85], [106.55, 31.55],
      ]),
      [114.60, 37.90],
      loc('唐都長安。玄奘由此西行，文成公主也由此出發入吐蕃。', '唐都长安。玄奘由此西行，文成公主也由此出发入吐蕃。', 'Tang ruled from Chang’an. Xuanzang set out west from here, and Princess Wencheng left for Tibet.'),
      { name: loc('唐', '唐', 'Tang'), showLabel: true, labelEnLonLat: [114.60, 37.90] },
    ),
    svgTerritory(
      EURASIA,
      'hexi-xiyu',
      'tang',
      null,
      projectPts(EURASIA, [
        [86.55, 39.25], [89.85, 43.35], [94.85, 42.15], [97.05, 39.65], [94.35, 37.95], [89.55, 38.25],
      ]),
      [91.85, 40.95],
      loc('玄奘出玉門關後，經高昌、中亞，越過山嶺到達印度。路線在圖上只標相對走向。', '玄奘出玉门关后，经高昌、中亚，越过山岭到达印度。路线在图上只标相对走向。', 'After the Jade Gate, Xuanzang travelled through Gaochang and Central Asia and crossed mountains into India. The map shows relative direction only.'),
      { name: loc('河西西域', '河西西域', 'Hexi & West'), showLabel: false },
    ),
    svgTerritory(
      EURASIA,
      'tibet',
      'tibet',
      null,
      projectPts(EURASIA, [
        [86.55, 32.15], [90.15, 31.55], [94.15, 30.15], [93.55, 28.25], [89.55, 28.05], [86.15, 29.15],
      ]),
      [89.15, 30.55],
      loc('吐蕃都城一帶在邏些。641 年文成公主入吐蕃，唐蕃使節、工匠和物品往來增加。', '吐蕃都城一带在逻些。641 年文成公主入吐蕃，唐蕃使节、工匠和物品往来增加。', 'The Tibetan royal centre was at Lhasa. In 641 Princess Wencheng entered Tibet, and exchanges of envoys, craftspeople and goods increased.'),
      { name: loc('吐蕃', '吐蕃', 'Tibet'), showLabel: true },
    ),
    svgTerritory(
      EURASIA,
      'india',
      'india',
      null,
      projectPts(EURASIA, [
        [78.55, 28.15], [82.55, 27.55], [86.55, 26.15], [86.15, 23.55], [82.15, 23.15], [78.55, 25.15],
      ]),
      [81.60, 22.30],
      loc('那爛陀是天竺寺院。玄奘在此跟隨戒賢學習，645 年帶佛經回到長安。', '那烂陀是天竺寺院。玄奘在此跟随戒贤学习，645 年带佛经回到长安。', 'Nalanda was an Indian monastery. Xuanzang studied there under Shilabhadra and returned to Chang’an with texts in 645.'),
      { name: loc('天竺', '天竺', 'India'), showLabel: true },
    ),
    svgTerritory(
      EURASIA,
      'jiangnan-port',
      'tang',
      null,
      projectPts(EURASIA, [
        [117.65, 33.15], [119.85, 32.85], [121.15, 31.55], [120.45, 30.25], [118.45, 30.55], [117.55, 32.15],
      ]),
      [118.95, 31.35],
      loc('揚州是長江下游港口。鑑真多次從這一帶出發東渡。', '扬州是长江下游港口。鉴真多次从这一带出发东渡。', 'Yangzhou was a lower Yangzi port. Jianzhen set out from this region on repeated attempts to reach Japan.'),
      { name: loc('江淮口岸', '江淮口岸', 'Yangzi port'), showLabel: false },
    ),
    svgTerritory(
      EURASIA,
      'japan',
      'japan',
      null,
      projectPts(EURASIA, [
        [132.55, 34.15], [134.55, 35.15], [136.55, 35.55], [137.15, 34.15], [135.55, 33.15], [133.15, 33.35],
      ]),
      [135.05, 36.25],
      loc('日本多次派遣唐使，船上有官員、留學生和僧人。鑑真後來在奈良傳授戒律。', '日本多次派遣唐使，船上有官员、留学生和僧人。鉴真后来在奈良传授戒律。', 'Japan sent missions to Tang with officials, students and monks. Jianzhen later taught monastic rules at Nara.'),
      { name: loc('日本', '日本', 'Japan'), showLabel: true },
    ),
  ],
  capitals: [
    capital(EURASIA, 'changan', 'tang', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: 18, dy: -18 }, { dx: 20, dy: -20 }, loc('唐都長安。玄奘貞觀初年由此西行，645 年回到長安譯經。', '唐都长安。玄奘贞观初年由此西行，645 年回到长安译经。', 'Tang capital. Xuanzang left early in Zhenguan and returned in 645 to translate texts.'), { territoryId: 'tang-core' }),
    capital(EURASIA, 'dunhuang', 'tang', loc('敦煌', '敦煌', 'Dunhuang'), 94.66, 40.14, { dx: 18, dy: -16 }, { dx: 20, dy: -18 }, loc('河西重鎮。西行者出玉門關後，經綠洲繼續西進。', '河西重镇。西行者出玉门关后，经绿洲继续西进。', 'A Hexi hub. Westbound travellers passed Yumen and continued by oasis stages.'), { territoryId: 'hexi-xiyu' }),
    capital(EURASIA, 'gaochang', 'tang', loc('高昌', '高昌', 'Gaochang'), 89.53, 42.85, { dx: -16, dy: -16 }, { dx: -20, dy: -18 }, loc('高昌在今天吐魯番一帶。課題記載玄奘出玉門關後經高昌西行。', '高昌在今天吐鲁番一带。课题记载玄奘出玉门关后经高昌西行。', 'Gaochang lay near modern Turfan. The lesson records that Xuanzang passed Gaochang after Yumen.'), { territoryId: 'hexi-xiyu' }),
    capital(EURASIA, 'nalanda', 'india', loc('那爛陀', '那烂陀', 'Nalanda'), 85.44, 25.14, { dx: -18, dy: -16 }, { dx: -22, dy: -18 }, loc('天竺寺院。玄奘在此跟隨戒賢學習。', '天竺寺院。玄奘在此跟随戒贤学习。', 'An Indian monastery. Xuanzang studied here under Shilabhadra.'), { territoryId: 'india' }),
    capital(EURASIA, 'lhasa', 'tibet', loc('邏些／拉薩', '逻些／拉萨', 'Lhasa'), 91.17, 29.65, { dx: 18, dy: 20 }, { dx: 20, dy: 22 }, loc('吐蕃都城一帶。文成公主入藏後，唐蕃往來增加。', '吐蕃都城一带。文成公主入藏后，唐蕃往来增加。', 'The Tibetan royal centre. After Wencheng’s journey, Tang–Tibet contact increased.'), { territoryId: 'tibet' }),
    capital(EURASIA, 'yangzhou', 'tang', loc('揚州', '扬州', 'Yangzhou'), 119.41, 32.39, { dx: 16, dy: -18 }, { dx: 18, dy: -20 }, loc('長江下游港口。鑑真多次從這一帶出發東渡。', '长江下游港口。鉴真多次从这一带出发东渡。', 'A lower Yangzi port. Jianzhen set out from this region on repeated crossings.'), { territoryId: 'jiangnan-port' }),
    capital(EURASIA, 'nara', 'japan', loc('奈良', '奈良', 'Nara'), 135.80, 34.69, { dx: -18, dy: 20 }, { dx: -22, dy: 22 }, loc('日本都城。鑑真到達日本後，在奈良傳授戒律。', '日本都城。鉴真到达日本后，在奈良传授戒律。', 'Japanese capital. After reaching Japan, Jianzhen taught monastic rules at Nara.'), { territoryId: 'japan' }),
  ],
  phases: [
    {
      id: 'xuanzang-west',
      year: 645,
      yearLabel: loc('貞觀初年–645 年', '贞观初年–645 年', 'Early Zhenguan–645'),
      stepLabel: loc('玄奘西行', '玄奘西行', 'Xuanzang'),
      balanceNote: loc('經河西、高昌與蔥嶺赴天竺那爛陀求法。', '经河西、高昌与葱岭赴天竺那烂陀求法。', 'Overland via Dunhuang, Gaochang and Pamirs to Nalanda.'),
      fallen: null,
      label: loc('玄奘西行天竺', '玄奘西行天竺', 'Xuanzang’s journey to India'),
      summary: loc('玄奘發現漢譯佛經譯法不一，於貞觀初年離開長安，經西域前往天竺，在那爛陀寺等地學習。645 年他帶着佛經回到長安，與其他僧人合作翻譯。《大唐西域記》區分親踐和傳聞。', '玄奘发现汉译佛经译法不一，于贞观初年离开长安，经西域前往天竺，在那烂陀寺等地学习。645 年他带着佛经回到长安，与其他僧人合作翻译。《大唐西域记》区分亲践和传闻。', 'Xuanzang found Chinese translations of Buddhist texts inconsistent. Early in Zhenguan he left Chang’an, travelled through the Western Regions to India, and studied at Nalanda and elsewhere. In 645 he returned with texts and translated them with other monks. The Great Tang Records on the Western Regions distinguishes places he visited from hearsay.'),
      keyTakeaway: loc('玄奘繞經敦煌、高昌與中亞，並非直越青藏高原。', '玄奘绕经敦煌、高昌与中亚，并非直越青藏高原。', 'Xuanzang travelled via Dunhuang, Gaochang and Central Asia rather than straight across Tibet.'),
      ownership: { 'tang-core': 'tang', 'hexi-xiyu': 'tang', tibet: 'tibet', india: 'india', 'jiangnan-port': 'tang', japan: 'japan' },
      arrows: [
        makeWaypointArrow(EURASIA, 'xuanzang-nalanda', xuanzangWaypoints, loc('玄奘西行', '玄奘西行', 'Xuanzang west'), 'trade', {
          labelPos: { x: 268, y: 170 },
          labelPosEn: { x: 262, y: 168 },
        }),
      ],
      highlightCapitals: ['changan', 'dunhuang', 'gaochang', 'nalanda'],
      relatedFigures: ['xuanzang', 'tang-taizong'],
      relatedComics: [],
    },
    {
      id: 'wencheng-tibet',
      year: 641,
      yearLabel: loc('641 年', '641 年', '641'),
      stepLabel: loc('文成入藏', '文成入藏', 'Wencheng'),
      balanceNote: loc('641 年和親吐蕃，帶動使節與工匠往來。', '641 年和亲吐蕃，带动使节与工匠往来。', '641 marriage alliance spurs Tang–Tibet envoy exchanges.'),
      fallen: null,
      label: loc('文成公主入吐蕃', '文成公主入吐蕃', 'Princess Wencheng travels to Tibet'),
      summary: loc('641 年，文成公主入吐蕃，嫁給松贊干布。這次婚姻為唐蕃使節、工匠和物品往來提供機會。公主行程在圖上以長安至邏些的示意路線表示。', '641 年，文成公主入吐蕃，嫁给松赞干布。这次婚姻为唐蕃使节、工匠和物品往来提供机会。公主行程在图上以长安至逻些的示意路线表示。', 'In 641 Princess Wencheng entered Tibet and married Songtsen Gampo. The marriage encouraged exchanges of envoys, craftspeople and goods. The map shows a schematic line from Chang’an to Lhasa.'),
      keyTakeaway: loc('和親是唐蕃之間的一種往來方式，重點在其後的使節與工匠交流。', '和亲是唐蕃之间的一种往来方式，重点在其后的使节与工匠交流。', 'The marriage alliance was one form of Tang–Tibet contact. The later exchange of envoys and craftspeople matters most.'),
      ownership: { 'tang-core': 'tang', 'hexi-xiyu': 'tang', tibet: 'tibet', india: 'india', 'jiangnan-port': 'tang', japan: 'japan' },
      arrows: [
        makeArrow('wencheng-lhasa', tangPlaces.changan, tangPlaces.lhasa, loc('文成入藏', '文成入藏', 'Wencheng'), 26, { x: 18, y: 26 }, { x: 24, y: 30 }, 'trade'),
      ],
      highlightCapitals: ['changan', 'lhasa'],
      relatedFigures: ['princess-wencheng', 'songtsen-gampo', 'tang-taizong'],
      relatedComics: [],
    },
    {
      id: 'kentoshi',
      year: 753,
      yearLabel: loc('唐代多次', '唐代多次', 'Repeated missions'),
      stepLabel: loc('遣唐使', '遣唐使', 'Kentoshi'),
      balanceNote: loc('日本遣唐使經東海赴長安與揚州求學。', '日本遣唐使经东海赴长安与扬州求学。', 'Japanese missions cross the East China Sea to Tang.'),
      fallen: null,
      label: loc('日本遣唐使往來', '日本遣唐使往来', 'Japanese missions to Tang'),
      summary: loc('日本多次派遣唐使，船上除了官員，還有留學生和僧人。他們帶回典籍、佛像和制度知識。課題沒有指定某一次遣唐使的年份，圖上只標日本與唐朝之間的示意海路。', '日本多次派遣唐使，船上除了官员，还有留学生和僧人。他们带回典籍、佛像和制度知识。课题没有指定某一次遣唐使的年份，图上只标日本与唐朝之间的示意海路。', 'Japan sent repeated missions to Tang, carrying officials, students and monks. They brought back books, Buddhist images and knowledge of government. The lesson does not date a single mission, so the map shows a schematic sea route between Japan and Tang.'),
      keyTakeaway: loc('遣唐使依靠海港和航線，把制度、佛教和技藝帶回日本。', '遣唐使依靠海港和航线，把制度、佛教和技艺带回日本。', 'The missions used ports and sea lanes to carry institutions, Buddhism and skills back to Japan.'),
      ownership: { 'tang-core': 'tang', 'hexi-xiyu': 'tang', tibet: 'tibet', india: 'india', 'jiangnan-port': 'tang', japan: 'japan' },
      arrows: [
        makeArrow('kentoshi-sea', tangPlaces.nara, tangPlaces.yangzhou, loc('遣唐使', '遣唐使', 'Japanese mission'), -36, undefined, undefined, 'sea', {
          labelPos: { x: 752, y: 204 },
          labelPosEn: { x: 742, y: 198 },
        }),
      ],
      highlightCapitals: ['nara', 'yangzhou', 'changan'],
      relatedFigures: [],
      relatedComics: [],
    },
    {
      id: 'jianzhen-east',
      year: 753,
      yearLabel: loc('753 年', '753 年', '753'),
      stepLabel: loc('鑑真東渡', '鉴真东渡', 'Jianzhen'),
      balanceNote: loc('753 年鑑真東渡奈良，傳授佛教戒律。', '753 年鉴真东渡奈良，传授佛教戒律。', 'In 753 Jianzhen sails from Yangzhou to Nara.'),
      fallen: null,
      label: loc('鑑真東渡日本', '鉴真东渡日本', 'Jianzhen’s crossing to Japan'),
      summary: loc('唐代僧人鑑真多次渡海失敗，753 年終於到達日本，後來在奈良傳授戒律。逆風、風暴和船隻損壞都可能令行程延誤多年。揚州是他長期居住和講學的地方。', '唐代僧人鉴真多次渡海失败，753 年终于到达日本，后来在奈良传授戒律。逆风、风暴和船只损坏都可能令行程延误多年。扬州是他长期居住和讲学的地方。', 'The Tang monk Jianzhen failed several crossings, reached Japan in 753, and later taught monastic rules at Nara. Adverse winds, storms and damaged ships could delay the voyage for years. Yangzhou was where he lived and taught for a long period.'),
      keyTakeaway: loc('東渡把戒律和佛教藝術帶到日本，海路因此也是文化交流的通道。', '东渡把戒律和佛教艺术带到日本，海路因此也是文化交流的通道。', 'The crossing carried monastic rules and Buddhist art to Japan, so the sea route was also a channel of cultural exchange.'),
      ownership: { 'tang-core': 'tang', 'hexi-xiyu': 'tang', tibet: 'tibet', india: 'india', 'jiangnan-port': 'tang', japan: 'japan' },
      arrows: [
        makeArrow('jianzhen-nara', tangPlaces.yangzhou, tangPlaces.nara, loc('鑑真東渡', '鉴真东渡', 'Jianzhen'), 38, { x: 46, y: 12 }, { x: 54, y: 14 }, 'sea'),
      ],
      highlightCapitals: ['yangzhou', 'nara'],
      relatedFigures: ['jianzhen'],
      relatedComics: [],
    },
    {
      id: 'open-network',
      year: 753,
      yearLabel: loc('貞觀至天寶', '贞观至天宝', 'Zhenguan–Tianbao'),
      stepLabel: loc('陸海交流網', '陆海交流网', 'Network'),
      balanceNote: loc('西域陸路、唐蕃古道與東海航線交織成交流網。', '西域陆路、唐蕃古道与东海航线交织成交流网。', 'Overland oasis, highland and sea routes form one network.'),
      fallen: null,
      label: loc('陸海並用的文化交流網', '陆海并用的文化交流网', 'A cultural network by land and sea'),
      summary: loc('玄奘西行、文成公主入藏、遣唐使和鑑真東渡，分別走西域陸路、唐蕃方向和東海航線。把它們放在同一張圖上，可以看到唐代對外往來並不只一條路。', '玄奘西行、文成公主入藏、遣唐使和鉴真东渡，分别走西域陆路、唐蕃方向和东海航线。把它们放在同一张图上，可以看到唐代对外往来并不只一条路。', 'Xuanzang’s westward journey, Wencheng’s entry into Tibet, the Japanese missions and Jianzhen’s crossing used the Western Regions, the Tang–Tibet direction and the eastern sea. Placed together, they show that Tang exchange did not follow a single route.'),
      keyTakeaway: loc('讀路線時要分辨課題寫明的地點，以及圖上為了閱讀而簡化的示意連線。', '读路线时要分辨课题写明的地点，以及图上为了阅读而简化的示意连线。', 'When reading the routes, separate the places named in the lesson from the simplified lines drawn for the map.'),
      ownership: { 'tang-core': 'tang', 'hexi-xiyu': 'tang', tibet: 'tibet', india: 'india', 'jiangnan-port': 'tang', japan: 'japan' },
      arrows: [
        makeWaypointArrow(EURASIA, 'xuanzang-again', xuanzangWaypoints, loc('玄奘', '玄奘', 'Xuanzang'), 'trade', {
          labelPos: { x: 268, y: 170 },
          labelPosEn: { x: 262, y: 168 },
        }),
        makeArrow('wencheng-again', tangPlaces.changan, tangPlaces.lhasa, loc('文成', '文成', 'Wencheng'), 26, { x: 18, y: 26 }, { x: 24, y: 30 }, 'trade'),
        makeArrow('japan-again', tangPlaces.yangzhou, tangPlaces.nara, loc('日本往來', '日本往来', 'Japan link'), 38, { x: 46, y: 12 }, { x: 54, y: 14 }, 'sea'),
      ],
      highlightCapitals: ['changan', 'nalanda', 'lhasa', 'yangzhou', 'nara'],
      relatedFigures: ['xuanzang', 'princess-wencheng', 'jianzhen'],
      relatedComics: [],
    },
  ],
};

function writeSim(sim, skipCapitalCheck = new Set()) {
  assertSimTopology(sim, { skipCapitalCheck });
  const path = join(OUT_DIR, `${sim.id}.json`);
  writeFileSync(path, `${JSON.stringify(sim, null, 2)}\n`);
  console.log(`Wrote ${path}`);
  for (const place of sim.capitals) {
    const inside = place.x >= 16 && place.x <= 944 && place.y >= 16 && place.y <= 624;
    console.log(`  ${place.id}: ${place.x}, ${place.y}${inside ? '' : ' OUT OF CROP'}`);
  }
}

writeSim(neolithic);
writeSim(northSouth);
writeSim(tangDiplomacy);
