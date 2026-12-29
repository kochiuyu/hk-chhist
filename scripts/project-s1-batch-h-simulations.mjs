#!/usr/bin/env node
/**
 * Project Batch H S1 atlas simulations.
 * Sui founding and the conquest of Chen use the China Albers map.
 * Tang Guangzhou and the Tuen Mun garrison use the Pearl River estuary map.
 *
 * Usage: node scripts/project-s1-batch-h-simulations.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'src/data/s1/simulations');
const CHINA = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/china-base-map.json'), 'utf8'));
const ESTUARY = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/pearl-river-estuary-base-map.json'), 'utf8'));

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

function territory(map, id, faction, annexedYear, ring, labelLonLat, note, labelXY) {
  const [x, y] = labelXY ?? projectOn(map, labelLonLat[0], labelLonLat[1]);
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

const ESTUARY_DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸與西江按真實地理投影繪製。珠江水道與海路只標示相對走向，屯門軍鎮確切位置仍有爭議。',
  '此图为历史示意图：海岸与西江按真实地理投影绘制。珠江水道与海路只标示相对走向，屯门军镇确切位置仍有争议。',
  'This schematic historical map uses a real geographic projection for coasts and the West River. The Pearl River channel and sea routes show relative directions. The exact site of the Tuen Mun garrison remains uncertain.',
);

const suiPlaces = {
  daxing: xy(CHINA, 108.94, 34.26),
  jiankang: xy(CHINA, 118.79, 32.06),
  upstream: xy(CHINA, 111.80, 30.90),
  midstream: xy(CHINA, 114.80, 30.55),
  downstream: xy(CHINA, 119.35, 32.35),
  northfront: xy(CHINA, 108.94, 36.40),
};

const suiFounding = {
  id: 'sui-founding-conquest-chen',
  grade: 's1',
  topicId: 'sui-kaihuang',
  periodId: 'sui-tang',
  baseMapId: 'china-warring-states',
  showPasses: false,
  homeFactionId: 'sui',
  title: loc('建隋與滅陳：八年之間的南北形勢', '建隋与灭陈：八年之间的南北形势', 'Founding Sui and conquering Chen'),
  subtitle: loc('577–589 年｜北周統一北方，隋文帝渡江滅陳', '577–589 年｜北周统一北方，隋文帝渡江灭陈', '577–589 · Northern Zhou unites the north; Emperor Wen crosses the Yangzi'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('北周', '北周', 'N. Zhou'),
  unifiedNote: loc('589 年建康陷落，南北再由同一個朝廷管治。', '589 年建康陷落，南北再由同一个朝廷管治。', 'Jiankang fell in 589, and one court again governed north and south.'),
  factions: [
    { id: 'zhou', name: loc('北周', '北周', 'N. Zhou'), color: '#3d5a80', ink: '#fff8ee' },
    { id: 'sui', name: loc('隋', '隋', 'Sui'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'chen', name: loc('陳', '陈', 'Chen'), color: '#2a7a78', ink: '#fff8ee' },
  ],
  territories: [
    territory(CHINA, 'guanzhong', 'zhou', null, [
      [106.55, 35.55], [107.85, 35.85], [109.15, 35.55], [110.35, 34.85], [110.55, 34.15], [109.55, 33.75], [108.55, 33.55], [107.55, 33.95], [106.45, 34.35], [106.55, 35.55],
    ], [107.55, 34.85], loc('大興在今天西安一帶。隋文帝在北方建隋，以此為都。', '大兴在今天西安一带。隋文帝在北方建隋，以此为都。', 'Daxing lay near present-day Xi’an. Emperor Wen founded Sui in the north and ruled from here.'), [198, 292]),
    territory(CHINA, 'north', 'zhou', null, [
      [110.65, 34.25], [111.55, 37.55], [113.85, 40.65], [116.85, 42.15], [120.55, 41.35], [123.35, 39.15], [122.55, 36.35], [120.15, 34.15], [117.55, 32.85], [114.55, 32.95], [111.85, 33.45], [110.65, 34.25],
    ], [116.15, 37.15], loc('577 年北周滅北齊，北方再度統一。隋朝後來繼承這片北方土地。', '577 年北周灭北齐，北方再度统一。隋朝后来继承这片北方土地。', 'Northern Zhou defeated Northern Qi in 577 and reunited the north. Sui later inherited these northern lands.'), [512, 148]),
    territory(CHINA, 'jiangnan', 'chen', 589, [
      [108.55, 30.55], [111.55, 30.85], [114.55, 30.35], [117.55, 30.55], [120.15, 30.15], [121.35, 29.15], [120.55, 27.15], [117.55, 26.15], [113.55, 25.85], [110.15, 26.35], [108.35, 28.15], [108.55, 30.55],
    ], [114.55, 28.15], loc('陳朝以建康為都，控制長江以南。陳軍要分兵守衞漫長的江岸。', '陈朝以建康为都，控制长江以南。陈军要分兵守卫漫长的江岸。', 'Chen ruled from Jiankang and held the lands south of the Yangzi. Its armies had to defend a long riverbank.'), [492, 556]),
  ],
  capitals: [
    capital(CHINA, 'daxing', 'sui', loc('大興', '大兴', 'Daxing'), 108.94, 34.26, { dx: -20, dy: -22 }, { dx: -24, dy: -24 }, loc('隋都大興城，在今天西安一帶。隋文帝在此鞏固北方。', '隋都大兴城，在今天西安一带。隋文帝在此巩固北方。', 'Daxing, the Sui capital, lay near present-day Xi’an. Emperor Wen secured the north from here.')),
    capital(CHINA, 'jiankang', 'chen', loc('建康', '建康', 'Jiankang'), 118.79, 32.06, { dx: 18, dy: 20 }, { dx: 20, dy: 22 }, loc('陳都建康在長江南岸，今天南京一帶。589 年隋軍攻入此城。', '陈都建康在长江南岸，今天南京一带。589 年隋军攻入此城。', 'Chen’s capital Jiankang lay on the south bank of the Yangzi, near present-day Nanjing. Sui forces entered the city in 589.')),
  ],
  phases: [
    {
      id: 'zhou-unites-north',
      year: 577,
      yearLabel: loc('577 年', '577 年', '577'),
      fallen: null,
      label: loc('北周滅北齊，北方再統一', '北周灭北齐，北方再统一', 'Northern Zhou reunites the north'),
      summary: loc('577 年北周攻滅北齊，北方再度統一。這時長江以南仍由陳朝管治，南北尚未合一。', '577 年北周攻灭北齐，北方再度统一。这时长江以南仍由陈朝管治，南北尚未合一。', 'Northern Zhou defeated Northern Qi in 577 and reunited the north. Chen still ruled south of the Yangzi, so north and south remained divided.'),
      keyTakeaway: loc('北方統一，並不等於全國統一。南方的陳朝仍在。', '北方统一，并不等于全国统一。南方的陈朝仍在。', 'Uniting the north did not yet unite the whole country. Chen still held the south.'),
      ownership: { guanzhong: 'zhou', north: 'zhou', jiangnan: 'chen' },
      arrows: [],
      highlightCapitals: ['daxing', 'jiankang'],
      relatedFigures: [],
      relatedComics: [],
    },
    {
      id: 'sui-founded',
      year: 581,
      yearLabel: loc('581 年', '581 年', '581'),
      fallen: 'zhou',
      label: loc('楊堅建隋，陳仍在江南', '杨坚建隋，陈仍在江南', 'Yang Jian founds Sui; Chen still holds the south'),
      summary: loc('楊堅的女兒是北周宣帝的皇后。581 年他取代北周，建立隋朝，是為隋文帝，年號開皇。隋朝繼承北周在北方的勢力，長江以南仍有陳朝。', '杨坚的女儿是北周宣帝的皇后。581 年他取代北周，建立隋朝，是为隋文帝，年号开皇。隋朝继承北周在北方的势力，长江以南仍有陈朝。', 'Yang Jian’s daughter was married to Emperor Xuan of Northern Zhou. In 581 he took the throne, founded Sui and became Emperor Wen, with the reign name Kaihuang. Sui inherited Northern Zhou’s north, while Chen still ruled south of the Yangzi.'),
      keyTakeaway: loc('581 年建隋時，南北仍分治。統一還要再等八年。', '581 年建隋时，南北仍分治。统一还要再等八年。', 'When Sui was founded in 581, north and south were still divided. Unification took another eight years.'),
      ownership: { guanzhong: 'sui', north: 'sui', jiangnan: 'chen' },
      arrows: [],
      highlightCapitals: ['daxing', 'jiankang'],
      relatedFigures: ['emperor-wen-sui', 'chen-houzhu'],
      relatedComics: [],
    },
    {
      id: 'secure-north',
      year: 581,
      yearLabel: loc('開皇年間', '开皇年间', 'Kaihuang years'),
      fallen: null,
      label: loc('先鞏固北方，再準備南伐', '先巩固北方，再准备南伐', 'Secure the north before the southern campaign'),
      summary: loc('楊堅接收北周的軍隊、人口和財政資源後，先穩定北方，減輕突厥從北面進攻的威脅，才可把更多兵力用於南方。陳朝雖有長江之險，卻要分兵守衞漫長江岸。', '杨坚接收北周的军队、人口和财政资源后，先稳定北方，减轻突厥从北面进攻的威胁，才可把更多兵力用于南方。陈朝虽有长江之险，却要分兵守卫漫长江岸。', 'Yang Jian inherited Northern Zhou’s armies, population and revenue. He first stabilised the north and reduced the threat of Turk attacks from the north, so that more forces could be used in the south. Chen had the Yangzi as a barrier but needed to defend a long riverbank.'),
      keyTakeaway: loc('八年間隔，是因為隋文帝先要穩住北方，才能渡江南下。', '八年间隔，是因为隋文帝先要稳住北方，才能渡江南下。', 'The eight-year gap came because Emperor Wen first had to secure the north before crossing the Yangzi.'),
      ownership: { guanzhong: 'sui', north: 'sui', jiangnan: 'chen' },
      arrows: [
        makeArrow('turk-watch', suiPlaces.northfront, suiPlaces.daxing, loc('北方邊患示意', '北方边患示意', 'Northern threat, schematic'), 22, { x: 86, y: -18 }, { x: 104, y: -20 }),
      ],
      highlightCapitals: ['daxing', 'jiankang'],
      relatedFigures: ['emperor-wen-sui'],
      relatedComics: [],
    },
    {
      id: 'cross-yangzi',
      year: 588,
      yearLabel: loc('588 年', '588 年', '588'),
      fallen: null,
      label: loc('隋軍分路渡過長江', '隋军分路渡过长江', 'Sui armies cross the Yangzi on several routes'),
      summary: loc('588 年隋軍分路伐陳。上游有船隊順江而下，下游又有部隊渡江進逼建康。陳軍難以集中防守。圖中箭頭只標示上游、中游和下游的相對方向，並非精確行軍路線。', '588 年隋军分路伐陈。上游有船队顺江而下，下游又有部队渡江进逼建康。陈军难以集中防守。图中箭头只标示上游、中游和下游的相对方向，并非精确行军路线。', 'In 588 Sui attacked Chen along several routes. Ships moved downstream from the upper river, while other forces crossed near the lower reaches and advanced on Jiankang. Chen struggled to concentrate its defence. The arrows show relative upstream, middle and downstream directions, not precise march routes.'),
      keyTakeaway: loc('分路渡江，令陳軍無法只守一個渡口。', '分路渡江，令陈军无法只守一个渡口。', 'Crossings at several points kept Chen from concentrating at a single ford.'),
      ownership: { guanzhong: 'sui', north: 'sui', jiangnan: 'chen' },
      arrows: [
        makeArrow('upstream-fleet', suiPlaces.upstream, suiPlaces.jiankang, loc('上游順江示意', '上游顺江示意', 'Upstream fleet, schematic'), 42, { x: -58, y: -28 }, { x: -78, y: -34 }),
        makeArrow('midstream-cross', suiPlaces.midstream, suiPlaces.jiankang, loc('中游渡江示意', '中游渡江示意', 'Middle crossing, schematic'), -32, { x: 52, y: 40 }, { x: 64, y: 48 }),
        makeArrow('downstream-cross', suiPlaces.downstream, suiPlaces.jiankang, loc('下游渡江示意', '下游渡江示意', 'Lower crossing, schematic'), 18, { x: 58, y: -22 }, { x: 72, y: -26 }),
      ],
      highlightCapitals: ['daxing', 'jiankang'],
      relatedFigures: ['emperor-wen-sui', 'yang-su', 'chen-houzhu'],
      relatedComics: [],
    },
    {
      id: 'jiankang-falls',
      year: 589,
      yearLabel: loc('589 年', '589 年', '589'),
      fallen: 'chen',
      label: loc('建康陷落，南北再統一', '建康陷落，南北再统一', 'Jiankang falls and the empire is reunited'),
      summary: loc('589 年隋軍攻入陳都建康，陳亡。自西晉末年以來長期分治的南北，終於又由同一個朝廷管治。統一之後，隋廷還要把南方的戶籍、稅收和官員任命納入同一套制度。', '589 年隋军攻入陈都建康，陈亡。自西晋末年以来长期分治的南北，终于又由同一个朝廷管治。统一之后，隋廷还要把南方的户籍、税收和官员任命纳入同一套制度。', 'In 589 Sui forces entered Jiankang, the Chen capital, and Chen fell. For the first time since the collapse of Western Jin, one court governed both north and south. After unification, Sui still had to bring southern household registers, taxation and appointments into one system.'),
      keyTakeaway: loc('建隋和統一相隔八年：先穩北方，再分路渡江，589 年才滅陳。', '建隋和统一相隔八年：先稳北方，再分路渡江，589 年才灭陈。', 'Eight years separated the founding of Sui from unification: first secure the north, then cross the Yangzi on several routes, and only in 589 conquer Chen.'),
      ownership: { guanzhong: 'sui', north: 'sui', jiangnan: 'sui' },
      arrows: [
        makeArrow('take-jiankang', suiPlaces.downstream, suiPlaces.jiankang, loc('攻入建康', '攻入建康', 'Enter Jiankang'), 16, { x: 56, y: -24 }, { x: 68, y: -28 }),
      ],
      highlightCapitals: ['daxing', 'jiankang'],
      relatedFigures: ['emperor-wen-sui', 'chen-houzhu', 'yang-su'],
      relatedComics: [],
    },
  ],
};

const tangPlaces = {
  guangzhou: xy(ESTUARY, 113.26, 23.13),
  tuenmun: xy(ESTUARY, 113.97, 22.39),
  hongkong: xy(ESTUARY, 114.17, 22.28),
  estuary: xy(ESTUARY, 113.62, 22.42),
  southsea: xy(ESTUARY, 113.55, 21.78),
  channel: xy(ESTUARY, 113.48, 22.78),
};

const tangTuenMun = {
  id: 'tang-guangzhou-tuen-mun',
  grade: 's1',
  topicId: 'tang-open-society',
  periodId: 'sui-tang',
  baseMapId: 'pearl-river-estuary',
  showPasses: false,
  homeFactionId: 'tang',
  title: loc('廣州港口與屯門軍鎮', '广州港口与屯门军镇', 'Guangzhou port and the Tuen Mun garrison'),
  subtitle: loc('唐代｜商船入珠江口，軍隊駐守屯門', '唐代｜商船入珠江口，军队驻守屯门', 'Tang dynasty · Ships enter the Pearl estuary; troops guard Tuen Mun'),
  schematicDisclaimer: ESTUARY_DISCLAIMER,
  openingLabel: loc('唐代', '唐代', 'Tang'),
  unifiedNote: loc('屯門靠近珠江口，駐軍可在商船抵達廣州以前守衞航道。', '屯门靠近珠江口，驻军可在商船抵达广州以前守卫航道。', 'Tuen Mun lay near the Pearl estuary, where a garrison could guard the route before ships reached Guangzhou.'),
  factions: [
    { id: 'tang', name: loc('唐', '唐', 'Tang'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'overseas', name: loc('海外商船', '海外商船', 'Overseas ships'), color: '#3d6f78', ink: '#fff8ee' },
  ],
  territories: [
    territory(ESTUARY, 'guangzhou-shore', 'tang', null, [
      [112.18, 23.72], [113.42, 23.72], [113.52, 23.28], [113.38, 22.88], [113.12, 22.62], [112.62, 22.58], [112.22, 22.88], [112.12, 23.32], [112.18, 23.72],
    ], [112.72, 23.28], loc('廣州在珠江水道內側。海外商船抵達珠江口後，還要沿水道向內航行，才能到達港口。', '广州在珠江水道内侧。海外商船抵达珠江口后，还要沿水道向内航行，才能到达港口。', 'Guangzhou lay inland on the Pearl River channel. After reaching the estuary, overseas ships still had to sail upriver to the port.'), [228, 248]),
    territory(ESTUARY, 'tuen-mun-shore', 'tang', null, [
      [113.82, 22.58], [114.28, 22.62], [114.42, 22.38], [114.28, 22.18], [113.98, 22.16], [113.82, 22.32], [113.82, 22.58],
    ], [114.12, 22.36], loc('今天香港的屯門一帶靠近珠江口。唐朝在這裏設屯門鎮，駐兵守衞進出廣州的航道。', '今天香港的屯门一带靠近珠江口。唐朝在这里设屯门镇，驻兵守卫进出广州的航道。', 'The Tuen Mun area of present-day Hong Kong lies near the Pearl estuary. Tang stationed troops at the Tuen Mun garrison to guard the approaches to Guangzhou.'), [768, 498]),
  ],
  capitals: [
    capital(ESTUARY, 'guangzhou', 'tang', loc('廣州', '广州', 'Guangzhou'), 113.26, 23.13, { dx: 16, dy: -18 }, { dx: 18, dy: -20 }, loc('唐代廣州是海外商船雲集的港口。阿拉伯和波斯商人循海路來華。', '唐代广州是海外商船云集的港口。阿拉伯和波斯商人循海路来华。', 'Tang Guangzhou attracted overseas shipping. Arab and Persian merchants sailed to China.')),
    capital(ESTUARY, 'tuenmun', 'tang', loc('屯門', '屯门', 'Tuen Mun'), 113.97, 22.39, { dx: -16, dy: -18 }, { dx: -18, dy: -20 }, loc('今天香港屯門一帶靠近珠江口。當時的「鎮」指軍事據點。確切軍營位置仍有爭議。', '今天香港屯门一带靠近珠江口。当时的「镇」指军事据点。确切军营位置仍有争议。', 'Present-day Tuen Mun lies near the Pearl estuary. The word zhen meant a military post. The exact camp site is still debated.')),
    capital(ESTUARY, 'hongkong', 'tang', loc('今香港', '今香港', 'Hong Kong'), 114.17, 22.28, { dx: 16, dy: 20 }, { dx: 18, dy: 22 }, loc('現代地名只幫助定位。香港地區在唐代海上貿易中，擔當了守衞航道的角色。', '现代地名只帮助定位。香港地区在唐代海上贸易中，担当了守卫航道的角色。', 'The modern name is only a locator. In Tang maritime trade, the Hong Kong area helped guard the sea route.')),
  ],
  phases: [
    {
      id: 'guangzhou-port',
      year: 700,
      yearLabel: loc('唐代', '唐代', 'Tang dynasty'),
      fallen: null,
      label: loc('廣州是海外商船雲集的港口', '广州是海外商船云集的港口', 'Guangzhou, a port for overseas ships'),
      summary: loc('唐代廣州是海外商船雲集的港口，阿拉伯和波斯商人循海路來華。唐朝與日本、新羅之間也有使節和商旅往來。本圖把視線收窄到珠江口，方便看清廣州和屯門的相對位置。', '唐代广州是海外商船云集的港口，阿拉伯和波斯商人循海路来华。唐朝与日本、新罗之间也有使节和商旅往来。本图把视线收窄到珠江口，方便看清广州和屯门的相对位置。', 'Tang Guangzhou attracted Arab and Persian merchants who sailed to China. Envoys and traders also travelled between Tang China, Japan and Silla. This map narrows the view to the Pearl estuary so that Guangzhou and Tuen Mun can be seen in relation to each other.'),
      keyTakeaway: loc('要理解屯門，先要找到廣州這座內河港口。', '要理解屯门，先要找到广州这座内河港口。', 'To understand Tuen Mun, first locate Guangzhou as an inland river port.'),
      ownership: { 'guangzhou-shore': 'tang', 'tuen-mun-shore': 'tang' },
      arrows: [],
      highlightCapitals: ['guangzhou'],
      relatedFigures: ['yijing'],
      relatedComics: [],
    },
    {
      id: 'south-sea-approach',
      year: 700,
      yearLabel: loc('唐代', '唐代', 'Tang dynasty'),
      fallen: null,
      label: loc('商船從南海駛向珠江口', '商船从南海驶向珠江口', 'Ships sail from the South China Sea to the estuary'),
      summary: loc('對一艘從南海駛往廣州的商船來說，先要進入珠江口。南海航行受季候風影響：來自東南亞方向的商船可借夏季西南風北上。圖中海路只標示相對走向。', '对一艘从南海驶往广州的商船来说，先要进入珠江口。南海航行受季候风影响：来自东南亚方向的商船可借夏季西南风北上。图中海路只标示相对走向。', 'A ship bound for Guangzhou from the South China Sea first had to enter the Pearl estuary. Voyages depended on the monsoon: ships from Southeast Asia could use southwesterly summer winds to sail north. The sea route shows relative direction only.'),
      keyTakeaway: loc('抵達珠江口，只是前往廣州航程的一部分。', '抵达珠江口，只是前往广州航程的一部分。', 'Reaching the estuary was only part of the voyage to Guangzhou.'),
      ownership: { 'guangzhou-shore': 'tang', 'tuen-mun-shore': 'tang' },
      arrows: [
        makeArrow('sea-to-estuary', tangPlaces.southsea, tangPlaces.estuary, loc('南海來船示意', '南海来船示意', 'South China Sea approach, schematic'), 28, { x: -92, y: 18 }, { x: -118, y: 20 }, 'canal'),
      ],
      highlightCapitals: ['guangzhou', 'tuenmun'],
      relatedFigures: [],
      relatedComics: [],
    },
    {
      id: 'sail-upriver',
      year: 700,
      yearLabel: loc('唐代', '唐代', 'Tang dynasty'),
      fallen: null,
      label: loc('入珠江口後，還要沿水道北上', '入珠江口后，还要沿水道北上', 'After the estuary, ships still sail upriver'),
      summary: loc('商船抵達珠江口後，還要沿水道向內航行才能到達廣州港口。唐人記述由廣州通海的航程，會用島嶼、海峽和沿岸地點標示路線。', '商船抵达珠江口后，还要沿水道向内航行才能到达广州港口。唐人记述由广州通海的航程，会用岛屿、海峡和沿岸地点标示路线。', 'After reaching the Pearl estuary, ships still had to sail upriver to the port of Guangzhou. Tang sailing accounts identified islands, straits and coastal landmarks along routes from Guangzhou.'),
      keyTakeaway: loc('廣州不在入海口，而在水道內側。', '广州不在入海口，而在水道内侧。', 'Guangzhou stood inland on the channel, not at the river mouth.'),
      ownership: { 'guangzhou-shore': 'tang', 'tuen-mun-shore': 'tang' },
      arrows: [
        makeArrow('estuary-to-port', tangPlaces.estuary, tangPlaces.guangzhou, loc('沿水道北上示意', '沿水道北上示意', 'Upriver to Guangzhou, schematic'), -36, { x: 78, y: 8 }, { x: 102, y: 10 }, 'canal'),
      ],
      highlightCapitals: ['guangzhou'],
      relatedFigures: [],
      relatedComics: [],
    },
    {
      id: 'tuen-mun-garrison',
      year: 700,
      yearLabel: loc('唐代', '唐代', 'Tang dynasty'),
      fallen: null,
      label: loc('屯門鎮守衞進出廣州的航道', '屯门镇守卫进出广州的航道', 'The Tuen Mun garrison guards the Guangzhou route'),
      summary: loc('今天香港的屯門一帶靠近珠江口。唐朝在這裏設屯門鎮，駐兵守衞進出廣州的航道。當時的「鎮」指軍事據點。屯門一帶也是進出珠江口的航標之一。圖中標示今天的屯門一帶，唐代軍鎮的確切位置仍有爭議。', '今天香港的屯门一带靠近珠江口。唐朝在这里设屯门镇，驻兵守卫进出广州的航道。当时的「镇」指军事据点。屯门一带也是进出珠江口的航标之一。图中标示今天的屯门一带，唐代军镇的确切位置仍有争议。', 'The Tuen Mun area of present-day Hong Kong lies near the mouth of the Pearl River. The Tang court stationed troops at the Tuen Mun garrison to guard the approaches to Guangzhou. The word zhen meant a military post. The Tuen Mun area also helped mark the approach to the estuary. The marker shows the modern Tuen Mun area; the precise Tang site remains uncertain.'),
      keyTakeaway: loc('屯門靠近珠江口，適合在船隻抵港前監察海上動靜。', '屯门靠近珠江口，适合在船只抵港前监察海上动静。', 'Tuen Mun lay near the estuary, where troops could watch shipping before it reached the port.'),
      ownership: { 'guangzhou-shore': 'tang', 'tuen-mun-shore': 'tang' },
      arrows: [
        makeArrow('garrison-watch', tangPlaces.tuenmun, tangPlaces.estuary, loc('守衞航道示意', '守卫航道示意', 'Guard the route, schematic'), 22, { x: -8, y: 42 }, { x: -12, y: 48 }),
      ],
      highlightCapitals: ['tuenmun', 'guangzhou', 'hongkong'],
      relatedFigures: ['jia-dan'],
      relatedComics: [],
    },
    {
      id: 'why-tuen-mun',
      year: 700,
      yearLabel: loc('唐代', '唐代', 'Tang dynasty'),
      fallen: null,
      label: loc('為何駐軍離廣州一段距離？', '为何驻军离广州一段距离？', 'Why station troops some distance from Guangzhou?'),
      summary: loc('若把海上航線和廣州城的位置放在一起看，就知道朝廷為何在離城一段距離的地方設防。屯門離廣州還有一段水路，卻靠近商船進入珠江口的航道。從它的位置可以看出，香港地區在唐代海上貿易中擔當了守衞航道的角色。', '若把海上航线和广州城的位置放在一起看，就知道朝廷为何在离城一段距离的地方设防。屯门离广州还有一段水路，却靠近商船进入珠江口的航道。从它的位置可以看出，香港地区在唐代海上贸易中担当了守卫航道的角色。', 'Locating the sea route together with the city explains why guards were stationed some distance from the port. Tuen Mun still lay a water journey from Guangzhou, yet close to the estuary approach. Its position helps explain Hong Kong’s role in protecting maritime trade.'),
      keyTakeaway: loc('駐軍不在廣州城內，而在商船進入珠江口的門戶。', '驻军不在广州城内，而在商船进入珠江口的门户。', 'The garrison stood at the estuary gateway, not inside Guangzhou itself.'),
      ownership: { 'guangzhou-shore': 'tang', 'tuen-mun-shore': 'tang' },
      arrows: [
        makeArrow('sea-keep', tangPlaces.southsea, tangPlaces.estuary, loc('南海來船示意', '南海来船示意', 'South China Sea approach, schematic'), 28, { x: -92, y: 18 }, { x: -118, y: 20 }, 'canal'),
        makeArrow('channel-keep', tangPlaces.estuary, tangPlaces.guangzhou, loc('沿水道北上示意', '沿水道北上示意', 'Upriver to Guangzhou, schematic'), -36, { x: 78, y: 8 }, { x: 102, y: 10 }, 'canal'),
      ],
      highlightCapitals: ['guangzhou', 'tuenmun', 'hongkong'],
      relatedFigures: ['jia-dan', 'yijing'],
      relatedComics: [],
    },
  ],
};

function writeSim(sim) {
  const path = join(OUT_DIR, `${sim.id}.json`);
  writeFileSync(path, `${JSON.stringify(sim, null, 2)}\n`);
  console.log(`Wrote ${path}`);
  for (const place of sim.capitals) {
    const inside = place.x >= 16 && place.x <= 944 && place.y >= 16 && place.y <= 624;
    console.log(`  ${place.id}: ${place.x}, ${place.y}${inside ? '' : ' OUT OF CROP'}`);
  }
}

writeSim(suiFounding);
writeSim(tangTuenMun);
