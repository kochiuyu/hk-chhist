#!/usr/bin/env node
/**
 * Project Batch 2 S1 atlas simulations into the same Albers space as
 * china-base-map.json. City and battlefield points use verified lat/lon.
 *
 * Lingqu (25.61°N, 110.67°E) and Panyu (23.13°N, 113.26°E) fall south of the
 * 960×640 crop. The Qin map therefore marks the in-frame Xiang / Dongting
 * corridor at Yueyang and draws a southbound arrow toward Lingnan.
 *
 * Usage: node scripts/project-s1-batch2-simulations.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MAP = JSON.parse(readFileSync(join(ROOT, 'src/data/simulations/china-base-map.json'), 'utf8'));
const OUT_DIR = join(ROOT, 'src/data/s1/simulations');

function rad(deg) { return (deg * Math.PI) / 180; }
function round1(n) { return Math.round(n * 10) / 10; }

function project(lon, lat) {
  const { lon0, lat0, standardParallels, fit } = MAP.projection;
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

function pathFrom(points) {
  const projected = densify(points.map(([lon, lat]) => project(lon, lat)), 7.5);
  return `M${projected[0][0]} ${projected[0][1]}${projected.slice(1).map(([x, y]) => `L${round1(x)} ${round1(y)}`).join('')}Z`;
}

function loc(zhHK, zhCN, en) {
  return { 'zh-HK': zhHK, 'zh-CN': zhCN, en };
}

function xy(lon, lat) {
  const [x, y] = project(lon, lat);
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

function territory(id, faction, annexedYear, ring, labelLonLat, note) {
  const [x, y] = project(labelLonLat[0], labelLonLat[1]);
  return { id, faction, annexedYear, d: pathFrom(ring), label: { x, y }, note };
}

function capital(id, faction, name, lon, lat, label, labelEn, note) {
  return { id, faction, name, ...xy(lon, lat), label, labelEn, note };
}

const DISCLAIMER = loc(
  '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製，疆域只顯示相對範圍與進軍方向，並非精確古界。',
  '此图为历史示意图：海岸、河流与山川按真实地理投影绘制，疆域只显示相对范围与进军方向，并非精确古界。',
  'This schematic historical map uses a real geographic projection for coasts, rivers and mountains. Territories show approximate relative extent and campaign directions, not precise ancient borders.',
);

const zhouPlaces = {
  haojing: xy(108.94, 34.26),
  muye: xy(113.90, 35.30),
  zhaoge: xy(114.20, 35.61),
  luoyi: xy(112.45, 34.62),
  qufu: xy(116.99, 35.60),
  linzi: xy(118.31, 36.82),
  ji: xy(116.40, 39.90),
  ying: xy(112.19, 30.35),
  gusu: xy(120.62, 31.30),
  kuaiji: xy(120.58, 30.00),
};

const westernZhou = {
  id: 'western-zhou-spring-autumn',
  grade: 's1',
  topicId: 'western-zhou-feudal',
  periodId: 'prehistoric-xia-shang-zhou',
  baseMapId: 'china-warring-states',
  homeFactionId: 'zhou',
  title: loc('西周分封與春秋五霸', '西周分封与春秋五霸', 'Western Zhou enfeoffment and the Spring and Autumn hegemons'),
  subtitle: loc('公元前 1046–476 年｜由牧野克商到吳越爭霸', '公元前 1046–476 年｜由牧野克商到吴越争霸', '1046–476 BCE · From Muye to the Wu–Yue struggle'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('商周', '商周', 'Shang–Zhou'),
  unifiedNote: loc('周室東遷後，諸侯爭霸，王命漸不能行於天下。', '周室东迁后，诸侯争霸，王命渐不能行于天下。', 'After the Zhou court moved east, rival lords contended for hegemony and royal commands lost force.'),
  factions: [
    { id: 'zhou', name: loc('周', '周', 'Zhou'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'shang', name: loc('商', '商', 'Shang'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'lords', name: loc('諸侯', '诸侯', 'Lords'), color: '#3d6f78', ink: '#fff8ee' },
    { id: 'wu', name: loc('吳', '吴', 'Wu'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'yue', name: loc('越', '越', 'Yue'), color: '#6a4d7a', ink: '#fff8ee' },
  ],
  territories: [
    territory('guanzhong', 'zhou', null, [
      [106.55, 35.55], [107.85, 35.85], [109.15, 35.55], [110.35, 34.85], [110.55, 34.15], [109.55, 33.75], [108.55, 33.55], [107.55, 33.95], [106.45, 34.35],
    ], [107.35, 35.15], loc('鎬京在渭水北岸。西周以此為都，控制關中。', '镐京在渭水北岸。西周以此为都，控制关中。', 'Haojing stood on the north bank of the Wei. Western Zhou ruled Guanzhong from this capital.')),
    territory('heluo', 'shang', -1046, [
      [110.55, 34.15], [111.55, 35.15], [113.15, 35.45], [114.55, 35.15], [115.15, 34.35], [114.55, 33.55], [113.15, 33.25], [111.55, 33.45], [110.55, 34.15],
    ], [112.15, 35.55], loc('朝歌與牧野在黃河以北。牧野之戰後，周人東向控制河洛。', '朝歌与牧野在黄河以北。牧野之战后，周人东向控制河洛。', 'Zhaoge and Muye lay north of the Yellow River. After Muye, Zhou power reached the Luo valley.')),
    territory('east', 'lords', -1046, [
      [116.15, 36.55], [116.85, 38.55], [118.55, 38.55], [120.15, 38.42], [121.65, 38.12], [123.15, 37.42], [123.85, 36.35], [123.55, 35.15], [122.35, 34.85], [120.55, 34.95], [118.15, 34.55], [116.55, 34.85], [116.15, 36.55],
    ], [119.55, 36.35], loc('曲阜為魯，臨淄為齊。周初分封東方，以屏藩王室。', '曲阜为鲁，临淄为齐。周初分封东方，以屏藩王室。', 'Lu centred on Qufu and Qi on Linzi. Early Zhou grants in the east were meant to shield the royal house.')),
    territory('north', 'lords', -1046, [
      [110.35, 34.85], [110.55, 36.55], [111.15, 38.55], [112.55, 40.15], [114.55, 40.55], [116.55, 40.15], [116.85, 38.55], [116.15, 36.55], [114.55, 35.15], [113.15, 35.45], [111.55, 35.15], [110.35, 34.85],
    ], [113.55, 38.55], loc('薊是燕的封地，在今天北京一帶。晉後來據河東，成為北方強國。', '蓟是燕的封地，在今天北京一带。晋后来据河东，成为北方强国。', 'Ji was the Yan grant, near modern Beijing. Jin later held Hedong and became a northern power.')),
    territory('south', 'lords', -770, [
      [108.35, 32.55], [109.55, 31.55], [111.55, 30.55], [113.55, 29.85], [115.55, 30.15], [116.85, 31.15], [118.55, 30.55], [116.85, 29.55], [114.55, 29.15], [112.55, 29.15], [110.55, 29.55], [108.85, 30.55], [108.35, 32.55],
    ], [111.55, 31.15], loc('郢在長江中游，是楚的都城。春秋時楚北向與中原諸侯爭衡。', '郢在长江中游，是楚的都城。春秋时楚北向与中原诸侯争衡。', 'Ying on the middle Yangzi was Chu’s capital. In the Spring and Autumn period Chu pressed north against the Central Plains lords.')),
    territory('southeast', 'wu', -473, [
      [118.55, 32.55], [120.55, 32.15], [121.55, 31.15], [122.25, 30.15], [121.55, 29.35], [120.15, 29.55], [118.85, 30.15], [118.55, 31.15], [118.55, 32.55],
    ], [119.05, 31.85], loc('姑蘇是吳都，會稽是越都。兩國隔太湖與錢塘江相望，春秋末年互相攻伐。', '姑苏是吴都，会稽是越都。两国隔太湖与钱塘江相望，春秋末年互相攻伐。', 'Gusu was Wu’s capital and Kuaiji was Yue’s. The two states faced each other across Taihu and the Qiantang, and fought repeatedly at the end of the Spring and Autumn period.')),
  ],
  capitals: [
    capital('haojing', 'zhou', loc('鎬京', '镐京', 'Haojing'), 108.94, 34.26, { dx: -16, dy: -18 }, { dx: -18, dy: -20 }, loc('西周都鎬京，在今天西安一帶。', '西周都镐京，在今天西安一带。', 'Western Zhou’s capital was Haojing, near modern Xi’an.')),
    capital('muye', 'shang', loc('牧野', '牧野', 'Muye'), 113.90, 35.30, { dx: -18, dy: 20 }, { dx: -22, dy: 22 }, loc('前 1046 年周武王在牧野大破商軍。牧野在今天新鄉一帶。', '前 1046 年周武王在牧野大破商军。牧野在今天新乡一带。', 'In 1046 BCE King Wu of Zhou defeated the Shang army at Muye, near modern Xinxiang.')),
    capital('zhaoge', 'shang', loc('朝歌', '朝歌', 'Zhaoge'), 114.20, 35.61, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('朝歌是商末都城，在今天淇縣一帶。', '朝歌是商末都城，在今天淇县一带。', 'Zhaoge was the late Shang capital, near modern Qi County.')),
    capital('luoyi', 'zhou', loc('洛邑', '洛邑', 'Luoyi'), 112.45, 34.62, { dx: 16, dy: 20 }, { dx: 18, dy: 22 }, loc('周公營建洛邑。前 770 年周平王東遷至此，東周開始。', '周公营建洛邑。前 770 年周平王东迁至此，东周开始。', 'The Duke of Zhou built Luoyi. In 770 BCE King Ping moved the court here, beginning Eastern Zhou.')),
    capital('qufu', 'lords', loc('曲阜', '曲阜', 'Qufu'), 116.99, 35.60, { dx: -16, dy: 20 }, { dx: -18, dy: 22 }, loc('曲阜是魯國都城。周公受封於魯，由伯禽就國。', '曲阜是鲁国都城。周公受封于鲁，由伯禽就国。', 'Qufu was Lu’s capital. The Duke of Zhou received Lu, and Boqin went there to govern.')),
    capital('linzi', 'lords', loc('臨淄', '临淄', 'Linzi'), 118.31, 36.82, { dx: 16, dy: -14 }, { dx: 18, dy: -16 }, loc('臨淄是齊國都城。齊桓公任用管仲，成為春秋首霸。', '临淄是齐国都城。齐桓公任用管仲，成为春秋首霸。', 'Linzi was Qi’s capital. Duke Huan of Qi relied on Guan Zhong and became the first Spring and Autumn hegemon.')),
    capital('ji', 'lords', loc('薊', '蓟', 'Ji'), 116.40, 39.90, { dx: -16, dy: 20 }, { dx: -18, dy: 22 }, loc('薊是燕國都城，在今天北京一帶。', '蓟是燕国都城，在今天北京一带。', 'Ji was Yan’s capital, near modern Beijing.')),
    capital('ying', 'lords', loc('郢', '郢', 'Ying'), 112.19, 30.35, { dx: -16, dy: 20 }, { dx: -18, dy: 22 }, loc('郢是楚國都城，在今天荊州一帶。', '郢是楚国都城，在今天荆州一带。', 'Ying was Chu’s capital, near modern Jingzhou.')),
    capital('gusu', 'wu', loc('姑蘇', '姑苏', 'Gusu'), 120.62, 31.30, { dx: 18, dy: 18 }, { dx: 20, dy: 20 }, loc('姑蘇是吳國都城，在今天蘇州一帶。', '姑苏是吴国都城，在今天苏州一带。', 'Gusu was Wu’s capital, near modern Suzhou.')),
    capital('kuaiji', 'yue', loc('會稽', '会稽', 'Kuaiji'), 120.58, 30.00, { dx: 16, dy: 20 }, { dx: 18, dy: 22 }, loc('會稽是越國都城，在今天紹興一帶。', '会稽是越国都城，在今天绍兴一带。', 'Kuaiji was Yue’s capital, near modern Shaoxing.')),
  ],
  phases: [
    {
      id: 'muye-founding',
      year: -1046,
      yearLabel: loc('前 1046 年', '前 1046 年', '1046 BCE'),
      fallen: 'shang',
      label: loc('牧野之戰與克商建周', '牧野之战与克商建周', 'Muye and the founding of Zhou'),
      summary: loc('周武王率諸侯聯軍東出，於牧野大破商軍。周人定都鎬京，建立西周。', '周武王率诸侯联军东出，于牧野大破商军。周人定都镐京，建立西周。', 'King Wu of Zhou led a coalition of lords east and crushed the Shang army at Muye. Zhou made Haojing its capital and founded Western Zhou.'),
      keyTakeaway: loc('克商之後，周人要從關中管治東方新得的土地。', '克商之后，周人要从关中管治东方新得的土地。', 'After conquering Shang, Zhou had to govern newly won eastern lands from Guanzhong.'),
      ownership: { guanzhong: 'zhou', heluo: 'zhou', east: 'lords', north: 'lords', south: 'lords', southeast: 'wu' },
      arrows: [makeArrow('zhou-muye', zhouPlaces.haojing, zhouPlaces.muye, loc('東出牧野', '东出牧野', 'East to Muye'), 28, { x: -8, y: -36 }, { x: -36, y: -48 })],
      highlightCapitals: ['haojing', 'muye', 'zhaoge'],
      relatedFigures: ['king-wu-zhou'],
      relatedComics: [],
    },
    {
      id: 'enfeoffment',
      year: -1042,
      yearLabel: loc('西周初年', '西周初年', 'Early Western Zhou'),
      fallen: null,
      label: loc('分封諸侯與宗法屏藩', '分封诸侯与宗法屏藩', 'Enfeoffment and the lineage shield'),
      summary: loc('周公東征後大行分封，封魯、齊、燕、晉、衛、宋等國拱衛王室。諸侯受土地與人民，須朝覲、納貢並出兵助王。', '周公东征后大行分封，封鲁、齐、燕、晋、卫、宋等国拱卫王室。诸侯受土地与人民，须朝觐、纳贡并出兵助王。', 'After the Duke of Zhou’s eastern campaign, the court granted Lu, Qi, Yan, Jin, Wey, Song and other states to shield the royal house. Lords received land and people, and owed court visits, tribute and military aid.'),
      keyTakeaway: loc('分封把親族與功臣派往遠方，起初是為了屏藩王室。', '分封把亲族与功臣派往远方，起初是为了屏藩王室。', 'Enfeoffment sent royal kin and allies to distant lands, at first to protect the king.'),
      ownership: { guanzhong: 'zhou', heluo: 'zhou', east: 'lords', north: 'lords', south: 'lords', southeast: 'wu' },
      arrows: [makeArrow('grant-east', zhouPlaces.luoyi, zhouPlaces.qufu, loc('封魯齊燕', '封鲁齐燕', 'Grants to Lu, Qi and Yan'), 24, { x: -28, y: -44 }, { x: -78, y: -52 })],
      highlightCapitals: ['luoyi', 'qufu', 'linzi', 'ji'],
      relatedFigures: ['duke-of-zhou', 'king-wu-zhou'],
      relatedComics: ['zhou-feudal-rites'],
    },
    {
      id: 'eastward-move',
      year: -770,
      yearLabel: loc('前 771–770 年', '前 771–770 年', '771–770 BCE'),
      fallen: null,
      label: loc('犬戎破鎬京與平王東遷', '犬戎破镐京与平王东迁', 'Quanrong take Haojing; King Ping moves east'),
      summary: loc('周幽王失信諸侯，犬戎攻破鎬京。周平王東遷洛邑，周室衰微，東周與春秋時代開始。', '周幽王失信诸侯，犬戎攻破镐京。周平王东迁洛邑，周室衰微，东周与春秋时代开始。', 'King You of Zhou lost the lords’ trust, and the Quanrong sacked Haojing. King Ping moved the court to Luoyi. The royal house weakened, and Eastern Zhou and the Spring and Autumn period began.'),
      keyTakeaway: loc('王室失去關中根本後，更須倚賴昔日受封的諸侯。', '王室失去关中根本后，更须倚赖昔日受封的诸侯。', 'Once the court lost its Guanzhong base, it depended more heavily on the lords it had enfeoffed.'),
      ownership: { guanzhong: 'lords', heluo: 'zhou', east: 'lords', north: 'lords', south: 'lords', southeast: 'wu' },
      arrows: [makeArrow('ping-luoyi', zhouPlaces.haojing, zhouPlaces.luoyi, loc('東遷洛邑', '东迁洛邑', 'Move east to Luoyi'), 22, { x: 6, y: 32 }, { x: 10, y: 36 })],
      highlightCapitals: ['haojing', 'luoyi'],
      relatedFigures: ['king-you-zhou', 'king-ping-zhou'],
      relatedComics: [],
    },
    {
      id: 'qi-jin-hegemony',
      year: -651,
      yearLabel: loc('前 651–632 年', '前 651–632 年', '651–632 BCE'),
      fallen: null,
      label: loc('齊桓尊王攘夷與晉楚爭霸', '齐桓尊王攘夷与晋楚争霸', 'Qi’s hegemony and the Jin–Chu contest'),
      summary: loc('齊桓公任用管仲，於葵丘會盟，以尊王攘夷號召諸侯。其後晉文公在城濮之戰退避三舍，破楚稱霸。', '齐桓公任用管仲，于葵丘会盟，以尊王攘夷号召诸侯。其后晋文公在城濮之战退避三舍，破楚称霸。', 'Duke Huan of Qi relied on Guan Zhong and convened the lords at Kuiqiu under the call to honour the king and resist outsiders. Later Duke Wen of Jin withdrew three stages, defeated Chu at Chengpu and took the hegemony.'),
      keyTakeaway: loc('王室東遷後，誰能召集諸侯、主持盟會，誰就掌握實際號令。', '王室东迁后，谁能召集诸侯、主持盟会，谁就掌握实际号令。', 'After the eastward move, real authority belonged to whichever lord could convene the others.'),
      ownership: { guanzhong: 'lords', heluo: 'zhou', east: 'lords', north: 'lords', south: 'lords', southeast: 'wu' },
      arrows: [makeArrow('jin-chengpu', zhouPlaces.linzi, zhouPlaces.ying, loc('城濮破楚', '城濮破楚', 'Chu checked at Chengpu'), 34, { x: -96, y: -28 }, { x: -108, y: 42 })],
      highlightCapitals: ['linzi', 'ying', 'luoyi'],
      relatedFigures: ['duke-huan-qi', 'guan-zhong', 'duke-wen-jin'],
      relatedComics: ['guanzhong-kuaiqiu'],
    },
    {
      id: 'wu-yue',
      year: -473,
      yearLabel: loc('前 494–473 年', '前 494–473 年', '494–473 BCE'),
      fallen: 'wu',
      label: loc('吳越爭霸與春秋尾聲', '吴越争霸与春秋尾声', 'Wu, Yue and the close of Spring and Autumn'),
      summary: loc('吳王夫差北上爭霸。越王勾踐臥薪嘗膽，前 473 年滅吳。諸侯由爭霸逐步走向戰國兼併。', '吴王夫差北上争霸。越王勾践卧薪尝胆，前 473 年灭吴。诸侯由争霸逐步走向战国兼并。', 'King Fuchai of Wu marched north to contend for hegemony. King Goujian of Yue endured hardship, and in 473 BCE Yue destroyed Wu. The lords moved from contests for hegemony toward the annexations of the Warring States.'),
      keyTakeaway: loc('東南吳越相滅之後，中原兼併戰爭更加劇烈。', '东南吴越相灭之后，中原兼并战争更加剧烈。', 'After Wu and Yue destroyed each other in the southeast, annexation wars in the Central Plains intensified.'),
      ownership: { guanzhong: 'lords', heluo: 'zhou', east: 'lords', north: 'lords', south: 'lords', southeast: 'yue' },
      arrows: [makeArrow('yue-wu', zhouPlaces.kuaiji, zhouPlaces.gusu, loc('越滅吳', '越灭吴', 'Yue conquers Wu'), 18, { x: 42, y: 6 }, { x: 58, y: 8 })],
      highlightCapitals: ['gusu', 'kuaiji'],
      relatedFigures: ['goujian', 'fuchai'],
      relatedComics: [],
    },
  ],
  unifiedLabel: (() => { const [x, y] = project(114.85, 31.55); return { x, y }; })(),
};

const qinPlaces = {
  xianyang: xy(108.71, 34.34),
  jiuyuan: xy(109.84, 40.66),
  yueyang: xy(113.13, 29.37),
  daze: xy(117.07, 33.54),
  julu: xy(115.03, 37.22),
  wuguan: xy(110.62, 33.28),
};

const qinExpansion = {
  id: 'qin-expansion-collapse',
  grade: 's1',
  topicId: 'qin-unification',
  periodId: 'qin-han',
  baseMapId: 'china-warring-states',
  homeFactionId: 'qin',
  title: loc('秦朝拓疆與秦末農民起義', '秦朝拓疆与秦末农民起义', 'Qin expansion and the late-Qin uprisings'),
  subtitle: loc('公元前 221–206 年｜由郡縣全國到劉邦入關', '公元前 221–206 年｜由郡县全国到刘邦入关', '221–206 BCE · From commanderies to Liu Bang’s entry into the passes'),
  schematicDisclaimer: loc(
    '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製。靈渠（25.61°N）與番禺（23.13°N）位於本圖南框之外，故以南框內的湘江／洞庭走廊標示南下嶺南的方向。',
    '此图为历史示意图：海岸、河流与山川按真实地理投影绘制。灵渠（25.61°N）与番禺（23.13°N）位于本图南框之外，故以南框内的湘江／洞庭走廊标示南下岭南的方向。',
    'This schematic map uses a real geographic projection. Lingqu (25.61°N) and Panyu (23.13°N) lie south of this crop, so the Xiang / Dongting corridor inside the frame marks the southward route into Lingnan.',
  ),
  openingLabel: loc('秦', '秦', 'Qin'),
  unifiedNote: loc('秦亡：前 206 年子嬰出降，秦朝僅十五年。', '秦亡：前 206 年子婴出降，秦朝仅十五年。', 'Qin ends: Ziying surrendered in 206 BCE, fifteen years after unification.'),
  factions: [
    { id: 'qin', name: loc('秦', '秦', 'Qin'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'xiongnu', name: loc('匈奴', '匈奴', 'Xiongnu'), color: '#3d5a80', ink: '#fff8ee' },
    { id: 'rebels', name: loc('義軍', '义军', 'Rebels'), color: '#8a6a32', ink: '#fff8ee' },
    { id: 'chu', name: loc('楚', '楚', 'Chu'), color: '#6a4d7a', ink: '#fff8ee' },
    { id: 'han', name: loc('漢', '汉', 'Han'), color: '#2a7a78', ink: '#fff8ee' },
  ],
  territories: [
    territory('guanzhong', 'qin', null, [
      [106.55, 35.55], [107.85, 35.85], [109.15, 35.55], [110.55, 34.85], [110.85, 33.75], [109.55, 33.15], [108.15, 33.35], [106.85, 34.15], [106.55, 35.55],
    ], [107.25, 35.15], loc('咸陽是秦都。武關在東南，是進入關中的另一條要道。', '咸阳是秦都。武关在东南，是进入关中的另一条要道。', 'Xianyang was Qin’s capital. Wu Pass in the southeast was another gate into Guanzhong.')),
    territory('north', 'xiongnu', -215, [
      [106.55, 40.15], [108.05, 40.55], [109.35, 40.45], [110.55, 40.65], [112.55, 40.15], [112.55, 38.55], [110.55, 38.85], [108.55, 39.15], [106.55, 39.35], [106.55, 40.15],
    ], [109.15, 39.85], loc('九原在河套一帶。蒙恬北擊匈奴後，秦連接長城並設防。', '九原在河套一带。蒙恬北击匈奴后，秦连接长城并设防。', 'Jiuyuan lay in the Hetao. After Meng Tian drove back the Xiongnu, Qin joined the walls and garrisoned the north.')),
    territory('zhongyuan', 'qin', null, [
      [110.55, 34.85], [111.55, 36.15], [113.55, 36.35], [115.15, 35.55], [115.55, 34.15], [114.55, 33.35], [112.55, 33.25], [110.85, 33.75], [110.55, 34.85],
    ], [112.55, 35.35], loc('中原是秦統一後推行郡縣、馳道與法令的核心地區。鉅鹿在其北。', '中原是秦统一后推行郡县、驰道与法令的核心地区。巨鹿在其北。', 'The Central Plains were the core of Qin’s commanderies, roads and laws after unification. Julu lay to the north.')),
    territory('east', 'qin', null, [
      [115.55, 34.15], [116.55, 34.85], [118.15, 34.55], [120.55, 33.55], [121.15, 32.55], [119.55, 32.15], [117.55, 32.55], [115.55, 33.15], [115.55, 34.15],
    ], [118.55, 33.55], loc('大澤鄉在淮北。前 209 年陳勝、吳廣在此起義。', '大泽乡在淮北。前 209 年陈胜、吴广在此起义。', 'Daze lay north of the Huai. In 209 BCE Chen Sheng and Wu Guang rose there.')),
    territory('south', 'qin', null, [
      [108.55, 32.55], [110.55, 32.85], [112.55, 32.55], [114.55, 32.15], [115.55, 31.15], [114.55, 29.55], [112.55, 29.15], [110.55, 29.55], [108.85, 30.55], [108.55, 32.55],
    ], [111.85, 31.15], loc('湘江與洞庭是南下嶺南的走廊。靈渠與番禺在本圖南框之外。', '湘江与洞庭是南下岭南的走廊。灵渠与番禺在本图南框之外。', 'The Xiang and Dongting formed the corridor toward Lingnan. Lingqu and Panyu lie south of this crop.')),
  ],
  capitals: [
    capital('xianyang', 'qin', loc('咸陽', '咸阳', 'Xianyang'), 108.71, 34.34, { dx: -16, dy: -20 }, { dx: -18, dy: -22 }, loc('秦都咸陽。統一後朝廷由此號令郡縣。', '秦都咸阳。统一后朝廷由此号令郡县。', 'Qin’s capital was Xianyang. After unification the court directed the commanderies from here.')),
    capital('jiuyuan', 'qin', loc('九原', '九原', 'Jiuyuan'), 109.84, 40.66, { dx: 16, dy: 18 }, { dx: 18, dy: 20 }, loc('九原在今天包頭一帶。蒙恬北擊匈奴後駐守此地。', '九原在今天包头一带。蒙恬北击匈奴后驻守此地。', 'Jiuyuan lay near modern Baotou. Meng Tian held this northern base after driving back the Xiongnu.')),
    capital('yueyang', 'qin', loc('洞庭南口', '洞庭南口', 'Dongting south'), 113.13, 29.37, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('岳陽一帶是洞庭與湘江走廊的北口。靈渠在興安，番禺在今天廣州，兩地都在本圖南框之外，箭頭指向南下嶺南。', '岳阳一带是洞庭与湘江走廊的北口。灵渠在兴安，番禺在今天广州，两地都在本图南框之外，箭头指向南下岭南。', 'The Yueyang area is the northern mouth of the Dongting and Xiang corridor. Lingqu at Xing’an and Panyu at modern Guangzhou both lie south of this crop; the arrow marks the southward route into Lingnan.')),
    capital('daze', 'rebels', loc('大澤鄉', '大泽乡', 'Daze'), 117.07, 33.54, { dx: 16, dy: 20 }, { dx: 18, dy: 22 }, loc('前 209 年陳勝、吳廣在大澤鄉起義。大澤鄉在今天宿州一帶。', '前 209 年陈胜、吴广在大泽乡起义。大泽乡在今天宿州一带。', 'In 209 BCE Chen Sheng and Wu Guang rose at Daze, near modern Suzhou in Anhui.')),
    capital('julu', 'chu', loc('鉅鹿', '巨鹿', 'Julu'), 115.03, 37.22, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('前 207 年項羽在鉅鹿破釜沉舟，大敗秦軍主力。', '前 207 年项羽在巨鹿破釜沉舟，大败秦军主力。', 'In 207 BCE Xiang Yu smashed his cooking pots and sank his boats, then broke the main Qin army at Julu.')),
    capital('wuguan', 'han', loc('武關', '武关', 'Wu Pass'), 110.62, 33.28, { dx: 16, dy: 20 }, { dx: 18, dy: 22 }, loc('前 206 年劉邦繞道武關先入關中。', '前 206 年刘邦绕道武关先入关中。', 'In 206 BCE Liu Bang took the Wu Pass route and entered Guanzhong first.')),
  ],
  phases: [
    {
      id: 'commanderies',
      year: -221,
      yearLabel: loc('前 221 年', '前 221 年', '221 BCE'),
      fallen: null,
      label: loc('郡縣全國與鞏固統一', '郡县全国与巩固统一', 'Commanderies and the consolidation of unity'),
      summary: loc('秦始皇廢分封行郡縣、修馳道，統一文字與度量衡。地方官員由朝廷任免，不能世襲。', '秦始皇废分封行郡县、修驰道，统一文字与度量衡。地方官员由朝廷任免，不能世袭。', 'The First Emperor replaced enfeoffment with commanderies, built imperial roads, and unified writing and measures. Local officials were appointed by the court and could not inherit their posts.'),
      keyTakeaway: loc('統一之後，秦廷要用同一套制度把相隔千里的地方連起來。', '统一之后，秦廷要用同一套制度把相隔千里的地方连起来。', 'After unification, Qin needed one system to bind distant regions together.'),
      ownership: { guanzhong: 'qin', north: 'xiongnu', zhongyuan: 'qin', east: 'qin', south: 'qin' },
      arrows: [makeArrow('roads-east', qinPlaces.xianyang, qinPlaces.daze, loc('馳道東出', '驰道东出', 'Imperial roads east'), 26, { x: 12, y: -28 }, { x: 18, y: -32 })],
      highlightCapitals: ['xianyang'],
      relatedFigures: ['qin-shi-huang'],
      relatedComics: ['qin-unification-standards'],
    },
    {
      id: 'north-south',
      year: -214,
      yearLabel: loc('前 215–214 年', '前 215–214 年', '215–214 BCE'),
      fallen: 'xiongnu',
      label: loc('蒙恬北築長城與開靈渠平嶺南', '蒙恬北筑长城与开灵渠平岭南', 'Meng Tian’s wall and the Lingnan campaign'),
      summary: loc('蒙恬北擊匈奴，收河南地，連接長城。史祿開鑿靈渠運糧，任囂、趙佗平定嶺南，設南海、桂林、象三郡。', '蒙恬北击匈奴，收河南地，连接长城。史禄开凿灵渠运粮，任嚣、赵佗平定岭南，设南海、桂林、象三郡。', 'Meng Tian drove back the Xiongnu, recovered the lands south of the Yellow River bend and joined the walls. Shi Lu cut the Lingqu to move grain. Ren Xiao and Zhao Tuo pacified Lingnan and established Nanhai, Guilin and Xiang commanderies.'),
      keyTakeaway: loc('北防匈奴、南開嶺南，都要先解決遠距離運兵與運糧。', '北防匈奴、南开岭南，都要先解决远距离运兵与运粮。', 'Both the northern defence and the Lingnan campaign depended on moving troops and grain over long distances.'),
      ownership: { guanzhong: 'qin', north: 'qin', zhongyuan: 'qin', east: 'qin', south: 'qin' },
      arrows: [
        makeArrow('meng-tian-north', qinPlaces.xianyang, qinPlaces.jiuyuan, loc('北擊匈奴', '北击匈奴', 'North against the Xiongnu'), 22, { x: 48, y: 8 }, { x: 78, y: 10 }),
        makeArrow('lingnan-south', qinPlaces.xianyang, qinPlaces.yueyang, loc('南下嶺南', '南下岭南', 'South toward Lingnan'), 30, { x: 56, y: 18 }, { x: 92, y: 22 }),
      ],
      highlightCapitals: ['jiuyuan', 'yueyang', 'xianyang'],
      relatedFigures: ['qin-shi-huang', 'meng-tian', 'shi-lu', 'zhao-tuo'],
      relatedComics: ['lingqu-lingnan'],
    },
    {
      id: 'daze-rising',
      year: -209,
      yearLabel: loc('前 209 年', '前 209 年', '209 BCE'),
      fallen: null,
      label: loc('陳勝吳廣大澤鄉起義', '陈胜吴广大泽乡起义', 'Chen Sheng and Wu Guang rise at Daze'),
      summary: loc('秦法嚴苛、徭役繁重。陳勝、吳廣於大澤鄉揭竿而起，六國舊貴族與各地群雄隨後響應。', '秦法严苛、徭役繁重。陈胜、吴广于大泽乡揭竿而起，六国旧贵族与各地群雄随后响应。', 'Qin laws were harsh and labour levies heavy. Chen Sheng and Wu Guang rose at Daze, and former nobles of the six states and other leaders soon followed.'),
      keyTakeaway: loc('戍卒誤期即可處死的法令，把遠行的役夫逼上反抗之路。', '戍卒误期即可处死的法令，把远行的役夫逼上反抗之路。', 'A rule that delayed conscripts could be executed pushed travelling labourers into revolt.'),
      ownership: { guanzhong: 'qin', north: 'qin', zhongyuan: 'qin', east: 'rebels', south: 'qin' },
      arrows: [makeArrow('daze-rise', qinPlaces.daze, qinPlaces.julu, loc('各地響應', '各地响应', 'Risings spread'), 24, { x: -36, y: 8 }, { x: -58, y: 10 })],
      highlightCapitals: ['daze'],
      relatedFigures: ['chen-sheng', 'wu-guang'],
      relatedComics: [],
    },
    {
      id: 'julu',
      year: -207,
      yearLabel: loc('前 207 年', '前 207 年', '207 BCE'),
      fallen: 'qin',
      label: loc('鉅鹿之戰破秦主力', '巨鹿之战破秦主力', 'Julu breaks the main Qin army'),
      summary: loc('項羽破釜沉舟，大敗章邯、王離所率秦軍主力。秦朝軍事支柱瓦解。', '项羽破釜沉舟，大败章邯、王离所率秦军主力。秦朝军事支柱瓦解。', 'Xiang Yu destroyed his army’s cooking pots and boats, then defeated the main Qin forces under Zhang Han and Wang Li. Qin’s military pillar collapsed.'),
      keyTakeaway: loc('鉅鹿一敗，秦廷再難派出足以鎮壓各地的主力。', '巨鹿一败，秦廷再难派出足以镇压各地的主力。', 'After Julu, the Qin court could no longer field a main army strong enough to suppress the risings.'),
      ownership: { guanzhong: 'qin', north: 'qin', zhongyuan: 'chu', east: 'chu', south: 'rebels' },
      arrows: [makeArrow('xiang-julu', qinPlaces.daze, qinPlaces.julu, loc('鉅鹿破秦', '巨鹿破秦', 'Qin broken at Julu'), 22, { x: 42, y: -18 }, { x: 64, y: -22 })],
      highlightCapitals: ['julu'],
      relatedFigures: ['xiang-yu'],
      relatedComics: [],
    },
    {
      id: 'liu-bang-passes',
      year: -206,
      yearLabel: loc('前 206 年', '前 206 年', '206 BCE'),
      fallen: 'qin',
      label: loc('劉邦西入關中、秦朝滅亡', '刘邦西入关中、秦朝灭亡', 'Liu Bang enters Guanzhong and Qin falls'),
      summary: loc('劉邦繞道武關先入關中，約法三章。秦王子嬰出降，秦朝僅存十五年而亡。', '刘邦绕道武关先入关中，约法三章。秦王子婴出降，秦朝仅存十五年而亡。', 'Liu Bang took the Wu Pass route, entered Guanzhong first and announced a three-article code. Ziying, king of Qin, surrendered. The dynasty had lasted only fifteen years.'),
      keyTakeaway: loc('先入關中者掌握秦都，但天下尚未因此立即安定。', '先入关中者掌握秦都，但天下尚未因此立即安定。', 'Whoever entered Guanzhong first held the Qin capital, but the realm was not yet settled.'),
      ownership: { guanzhong: 'han', north: 'qin', zhongyuan: 'chu', east: 'chu', south: 'rebels' },
      arrows: [makeArrow('liu-wuguan', qinPlaces.wuguan, qinPlaces.xianyang, loc('西入關中', '西入关中', 'West into Guanzhong'), 18, { x: 18, y: -34 }, { x: 36, y: -42 })],
      highlightCapitals: ['wuguan', 'xianyang'],
      relatedFigures: ['liu-bang', 'xiang-yu'],
      relatedComics: [],
    },
  ],
  unifiedLabel: (() => { const [x, y] = project(114.85, 31.55); return { x, y }; })(),
};

const jinPlaces = {
  luoyang: xy(112.45, 34.62),
  changan: xy(108.94, 34.26),
  jiankang: xy(118.79, 32.06),
  shouyang: xy(116.79, 32.57),
  pingcheng: xy(113.30, 40.08),
  yecheng: xy(114.51, 36.26),
};

const yongjia = {
  id: 'yongjia-feishui-southern-northern',
  grade: 's1',
  topicId: 'north-politics-jiangnan',
  periodId: 'three-kingdoms-jin-nb',
  baseMapId: 'china-warring-states',
  homeFactionId: 'jin',
  title: loc('永嘉南渡、淝水之戰與南北朝分合', '永嘉南渡、淝水之战与南北朝分合', 'Yongjia flight, Feishui, and the Northern and Southern Dynasties'),
  subtitle: loc('311–589 年｜由衣冠南渡到隋滅陳', '311–589 年｜由衣冠南渡到隋灭陈', '311–589 · From the Yongjia crossing to Sui’s conquest of Chen'),
  schematicDisclaimer: DISCLAIMER,
  openingLabel: loc('晉', '晋', 'Jin'),
  unifiedNote: loc('隋再統一：589 年滅陳，結束近三百年南北分裂。', '隋再统一：589 年灭陈，结束近三百年南北分裂。', 'Sui reunifies: Chen falls in 589, ending nearly three centuries of north–south division.'),
  factions: [
    { id: 'jin', name: loc('晉', '晋', 'Jin'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'north', name: loc('北方', '北方', 'North'), color: '#3d5a80', ink: '#fff8ee' },
    { id: 'south', name: loc('南朝', '南朝', 'South'), color: '#2a7a78', ink: '#fff8ee' },
    { id: 'sui', name: loc('隋', '隋', 'Sui'), color: '#8a6a32', ink: '#fff8ee' },
  ],
  territories: [
    territory('heluo', 'jin', 311, [
      [110.55, 34.85], [111.55, 36.15], [113.55, 36.35], [115.15, 35.55], [115.55, 34.15], [114.55, 33.35], [112.55, 33.25], [110.85, 33.75], [110.55, 34.85],
    ], [112.15, 35.85], loc('洛陽是西晉都城。311 年洛陽陷落，史稱永嘉之禍。', '洛阳是西晋都城。311 年洛阳陷落，史称永嘉之祸。', 'Luoyang was Western Jin’s capital. Its fall in 311 is known as the Yongjia disaster.')),
    territory('guanzhong', 'jin', 316, [
      [106.55, 35.55], [107.85, 35.85], [109.15, 35.55], [110.55, 34.85], [110.85, 33.75], [109.55, 33.15], [108.15, 33.35], [106.85, 34.15], [106.55, 35.55],
    ], [107.25, 35.15], loc('長安是西晉末年另一座都城。316 年長安陷落，西晉亡。', '长安是西晋末年另一座都城。316 年长安陷落，西晋亡。', 'Chang’an was Western Jin’s later capital. It fell in 316, and Western Jin ended.')),
    territory('north', 'north', null, [
      [110.55, 36.55], [111.15, 38.55], [112.55, 40.15], [114.55, 40.55], [116.55, 40.15], [116.85, 38.55], [116.15, 36.55], [114.55, 35.55], [112.55, 35.85], [110.55, 36.55],
    ], [111.55, 38.85], loc('平城是北魏舊都。鄴城是東魏、北齊的重鎮。', '平城是北魏旧都。邺城是东魏、北齐的重镇。', 'Pingcheng was Northern Wei’s earlier capital. Ye was a key centre of Eastern Wei and Northern Qi.')),
    territory('jianghuai', 'jin', 317, [
      [115.55, 34.15], [116.55, 34.85], [118.15, 34.55], [119.55, 33.55], [118.55, 32.15], [116.85, 31.55], [115.55, 32.35], [114.55, 33.55], [115.55, 34.15],
    ], [117.35, 33.15], loc('壽陽在淮水南岸，是南北爭奪的重鎮。383 年前秦南伐，東晉在淝水拒敵。', '寿阳在淮水南岸，是南北争夺的重镇。383 年前秦南伐，东晋在淝水拒敌。', 'Shouyang on the south bank of the Huai was contested by north and south. In 383 Former Qin marched south and Eastern Jin met it at the Fei River.')),
    territory('jiangnan', 'jin', 317, [
      [115.55, 31.15], [116.85, 32.15], [118.55, 32.55], [120.55, 32.15], [121.55, 31.15], [122.25, 30.15], [122.25, 27.35], [120.85, 26.75], [118.85, 26.55], [116.55, 26.65], [114.55, 27.55], [114.55, 29.55], [115.55, 31.15],
    ], [119.35, 29.15], loc('建康在今天南京一帶。永嘉南渡後，東晉與南朝在此立國。', '建康在今天南京一带。永嘉南渡后，东晋与南朝在此立国。', 'Jiankang lay near modern Nanjing. After the Yongjia crossing, Eastern Jin and the southern dynasties ruled from here.')),
  ],
  capitals: [
    capital('luoyang', 'jin', loc('洛陽', '洛阳', 'Luoyang'), 112.45, 34.62, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('西晉都洛陽。494 年北魏孝文帝再遷都於此。', '西晋都洛阳。494 年北魏孝文帝再迁都于此。', 'Western Jin’s capital was Luoyang. In 494 Emperor Xiaowen of Northern Wei moved the capital here again.')),
    capital('changan', 'jin', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: -16, dy: -20 }, { dx: -18, dy: -22 }, loc('316 年長安陷落。西魏、北周後來也以關中為根本。', '316 年长安陷落。西魏、北周后来也以关中为根本。', 'Chang’an fell in 316. Western Wei and Northern Zhou later based themselves in Guanzhong.')),
    capital('jiankang', 'jin', loc('建康', '建康', 'Jiankang'), 118.79, 32.06, { dx: 16, dy: -14 }, { dx: 18, dy: -16 }, loc('317 年司馬睿在建康即位，建立東晉。589 年隋軍攻克建康滅陳。', '317 年司马睿在建康即位，建立东晋。589 年隋军攻克建康灭陈。', 'In 317 Sima Rui took the throne at Jiankang and founded Eastern Jin. In 589 Sui forces took Jiankang and destroyed Chen.')),
    capital('shouyang', 'jin', loc('壽陽', '寿阳', 'Shouyang'), 116.79, 32.57, { dx: -16, dy: 20 }, { dx: -18, dy: 22 }, loc('壽陽即壽春，在今天壽縣一帶。淝水之戰在這一地區展開。', '寿阳即寿春，在今天寿县一带。淝水之战在这一地区展开。', 'Shouyang, also called Shouchun, lay near modern Shou County. The Feishui battle unfolded in this region.')),
    capital('pingcheng', 'north', loc('平城', '平城', 'Pingcheng'), 113.30, 40.08, { dx: -16, dy: 20 }, { dx: -18, dy: 22 }, loc('平城在今天大同一帶，是北魏早期都城。', '平城在今天大同一带，是北魏早期都城。', 'Pingcheng, near modern Datong, was Northern Wei’s early capital.')),
    capital('yecheng', 'north', loc('鄴城', '邺城', 'Ye'), 114.51, 36.26, { dx: 16, dy: -14 }, { dx: 18, dy: -16 }, loc('鄴城是東魏、北齊的政治中心。577 年北周滅北齊。', '邺城是东魏、北齐的政治中心。577 年北周灭北齐。', 'Ye was the political centre of Eastern Wei and Northern Qi. Northern Zhou conquered Northern Qi in 577.')),
  ],
  phases: [
    {
      id: 'yongjia',
      year: 317,
      yearLabel: loc('311–317 年', '311–317 年', '311–317'),
      fallen: null,
      label: loc('永嘉之禍與東晉立國建康', '永嘉之祸与东晋立国建康', 'Yongjia disaster and Eastern Jin at Jiankang'),
      summary: loc('八王之亂後，匈奴等族攻陷洛陽、長安。北方士民大規模南渡，史稱衣冠南渡。司馬睿在王導輔佐下定都建康，建立東晉。', '八王之乱后，匈奴等族攻陷洛阳、长安。北方士民大规模南渡，史称衣冠南渡。司马睿在王导辅佐下定都建康，建立东晋。', 'After the War of the Eight Princes, Xiongnu and other forces took Luoyang and Chang’an. Northern elites crossed south in large numbers. Sima Rui, aided by Wang Dao, made Jiankang the capital and founded Eastern Jin.'),
      keyTakeaway: loc('北方失守後，政權與人口重心移到長江以南。', '北方失守后，政权与人口重心移到长江以南。', 'After the north fell, the political and demographic centre shifted south of the Yangzi.'),
      ownership: { heluo: 'north', guanzhong: 'north', north: 'north', jianghuai: 'jin', jiangnan: 'jin' },
      arrows: [makeArrow('south-crossing', jinPlaces.luoyang, jinPlaces.jiankang, loc('衣冠南渡', '衣冠南渡', 'Elite crossing south'), 32, { x: 8, y: -48 }, { x: -8, y: -72 })],
      highlightCapitals: ['luoyang', 'changan', 'jiankang'],
      relatedFigures: ['wang-dao', 'emperor-yuan-jin'],
      relatedComics: [],
    },
    {
      id: 'feishui',
      year: 383,
      yearLabel: loc('383 年', '383 年', '383'),
      fallen: null,
      label: loc('前秦南下與淝水之戰', '前秦南下与淝水之战', 'Former Qin’s southern campaign and Feishui'),
      summary: loc('前秦苻堅統一北方後大舉南伐。東晉謝安等在淝水以少勝多，前秦瓦解，北方再度分裂，江南得以持續開發。', '前秦苻坚统一北方后大举南伐。东晋谢安等在淝水以少胜多，前秦瓦解，北方再度分裂，江南得以持续开发。', 'After Fu Jian of Former Qin united the north, he launched a great southern campaign. Xie An and Eastern Jin won at the Fei River against larger numbers. Former Qin collapsed, the north split again, and Jiangnan continued to develop.'),
      keyTakeaway: loc('淝水之敗讓南方政權得以延續，南北對峙又維持了兩個世紀。', '淝水之败让南方政权得以延续，南北对峙又维持了两个世纪。', 'Defeat at Feishui allowed the southern regime to survive, and the north–south stand-off lasted another two centuries.'),
      ownership: { heluo: 'north', guanzhong: 'north', north: 'north', jianghuai: 'jin', jiangnan: 'jin' },
      arrows: [makeArrow('fu-jian-south', jinPlaces.luoyang, jinPlaces.shouyang, loc('南伐淝水', '南伐淝水', 'South to Feishui'), 26, { x: 42, y: -8 }, { x: 108, y: -56 })],
      highlightCapitals: ['shouyang', 'jiankang', 'luoyang'],
      relatedFigures: ['fu-jian', 'xie-an'],
      relatedComics: [],
    },
    {
      id: 'northern-wei',
      year: 439,
      yearLabel: loc('439–494 年', '439–494 年', '439–494'),
      fallen: null,
      label: loc('北魏統一北方與孝文帝遷都洛陽', '北魏统一北方与孝文帝迁都洛阳', 'Northern Wei unites the north and moves to Luoyang'),
      summary: loc('北魏太武帝統一北方。其後孝文帝自平城遷都洛陽，推行漢化改革，促進胡漢融合。', '北魏太武帝统一北方。其后孝文帝自平城迁都洛阳，推行汉化改革，促进胡汉融合。', 'Emperor Taiwu of Northern Wei united the north. Later Emperor Xiaowen moved the capital from Pingcheng to Luoyang and pursued reforms that brought northern and Han elites closer together.'),
      keyTakeaway: loc('遷都洛陽，是為了接近中原農業區與士族，並改變鮮卑舊俗。', '迁都洛阳，是为了接近中原农业区与士族，并改变鲜卑旧俗。', 'The move to Luoyang brought the court closer to Central Plains farms and great families, and shifted Xianbei court custom.'),
      ownership: { heluo: 'north', guanzhong: 'north', north: 'north', jianghuai: 'south', jiangnan: 'south' },
      arrows: [makeArrow('xiaowen-luoyang', jinPlaces.pingcheng, jinPlaces.luoyang, loc('遷都洛陽', '迁都洛阳', 'Capital moved to Luoyang'), 24, { x: -56, y: 8 }, { x: 86, y: 18 })],
      highlightCapitals: ['pingcheng', 'luoyang'],
      relatedFigures: ['taiwu', 'emperor-xiaowen'],
      relatedComics: [],
    },
    {
      id: 'northern-split',
      year: 577,
      yearLabel: loc('534–577 年', '534–577 年', '534–577'),
      fallen: null,
      label: loc('北朝東西分裂與北周滅北齊', '北朝东西分裂与北周灭北齐', 'Northern split and Northern Zhou’s conquest of Qi'),
      summary: loc('北魏分裂為東魏與西魏，其後分別演為北齊與北周。南朝則歷經宋、齊、梁、陳更迭。577 年北周滅北齊，北方再度統一。', '北魏分裂为东魏与西魏，其后分别演为北齐与北周。南朝则历经宋、齐、梁、陈更迭。577 年北周灭北齐，北方再度统一。', 'Northern Wei split into Eastern Wei and Western Wei, which became Northern Qi and Northern Zhou. In the south, Song, Qi, Liang and Chen succeeded one another. In 577 Northern Zhou conquered Northern Qi and reunited the north.'),
      keyTakeaway: loc('北方再統一後，下一步便是渡江南下。', '北方再统一后，下一步便是渡江南下。', 'Once the north was reunited, the next step was a crossing of the Yangzi.'),
      ownership: { heluo: 'north', guanzhong: 'north', north: 'north', jianghuai: 'south', jiangnan: 'south' },
      arrows: [makeArrow('zhou-qi', jinPlaces.changan, jinPlaces.yecheng, loc('北周滅北齊', '北周灭北齐', 'Northern Zhou takes Qi'), 28, { x: 8, y: -28 }, { x: 12, y: -32 })],
      highlightCapitals: ['changan', 'yecheng', 'jiankang'],
      relatedFigures: ['emperor-wen-sui'],
      relatedComics: [],
    },
    {
      id: 'sui-chen',
      year: 589,
      yearLabel: loc('581–589 年', '581–589 年', '581–589'),
      fallen: 'south',
      label: loc('楊堅建隋與滅陳再統一', '杨坚建隋与灭陈再统一', 'Yang Jian founds Sui and conquers Chen'),
      summary: loc('楊堅代周建隋，時在 581 年。589 年隋軍渡江南下，攻克建康滅陳，結束自西晉末年近三百年的南北分裂。', '杨坚代周建隋，时在 581 年。589 年隋军渡江南下，攻克建康灭陈，结束自西晋末年近三百年的南北分裂。', 'Yang Jian replaced Northern Zhou with Sui in 581. In 589 Sui armies crossed the Yangzi, took Jiankang and destroyed Chen, ending nearly three centuries of division since the late Western Jin.'),
      keyTakeaway: loc('隋滅陳之後，南北戶籍、賦役與交通才重新納入同一朝廷。', '隋灭陈之后，南北户籍、赋役与交通才重新纳入同一朝廷。', 'Only after Chen fell could northern and southern registers, levies and routes return to one court.'),
      ownership: { heluo: 'sui', guanzhong: 'sui', north: 'sui', jianghuai: 'sui', jiangnan: 'sui' },
      arrows: [makeArrow('sui-jiankang', jinPlaces.luoyang, jinPlaces.jiankang, loc('渡江滅陳', '渡江灭陈', 'Cross the Yangzi; Chen falls'), 30, { x: 78, y: -42 }, { x: 108, y: -52 })],
      highlightCapitals: ['jiankang', 'luoyang', 'changan'],
      relatedFigures: ['emperor-wen-sui', 'chen-houzhu'],
      relatedComics: [],
    },
  ],
  unifiedLabel: (() => { const [x, y] = project(114.85, 31.55); return { x, y }; })(),
};

const canalPlaces = {
  luoyang: xy(112.45, 34.62),
  changan: xy(108.94, 34.26),
  banzhu: xy(113.38, 34.86),
  chuzhou: xy(119.14, 33.50),
  jiangdu: xy(119.41, 32.39),
  jingkou: xy(119.45, 32.20),
  yuhang: xy(120.15, 30.27),
  zhuojun: xy(116.40, 39.90),
};

const suiCanal = {
  id: 'sui-grand-canal',
  grade: 's1',
  topicId: 'sui-grand-canal',
  periodId: 'sui-tang',
  baseMapId: 'china-warring-states',
  homeFactionId: 'sui',
  title: loc('隋朝大運河水運網絡', '隋朝大运河水运网络', 'The Sui Grand Canal network'),
  subtitle: loc('605–611 年｜以洛陽為中心貫通五大水系', '605–611 年｜以洛阳为中心贯通五大水系', '605–611 · Five river systems linked through Luoyang'),
  schematicDisclaimer: loc(
    '此圖為歷史示意圖：海岸、河流與山川按真實地理投影繪製。藍色水道箭頭標示通濟渠、邗溝、永濟渠與江南河的相對走向，並非精確古河道。',
    '此图为历史示意图：海岸、河流与山川按真实地理投影绘制。蓝色水道箭头标示通济渠、邗沟、永济渠与江南河的相对走向，并非精确古河道。',
    'This schematic map uses a real geographic projection. Blue waterway arrows show the relative courses of the Tongji, Hangou, Yongji and Jiangnan canals, not precise ancient channels.',
  ),
  openingLabel: loc('隋', '隋', 'Sui'),
  unifiedNote: loc('運河貫通：海河、黃河、淮河、長江、錢塘江五大水系相連。', '运河贯通：海河、黄河、淮河、长江、钱塘江五大水系相连。', 'The canal is complete: the Hai, Yellow, Huai, Yangzi and Qiantang systems are linked.'),
  factions: [
    { id: 'sui', name: loc('隋', '隋', 'Sui'), color: '#8c2f2a', ink: '#fff8ee' },
    { id: 'unlinked', name: loc('未通', '未通', 'Unlinked'), color: '#8a8478', ink: '#fff8ee' },
  ],
  territories: [
    territory('heluo', 'sui', null, [
      [110.55, 34.85], [111.55, 36.15], [113.55, 36.35], [115.15, 35.55], [115.55, 34.15], [114.55, 33.35], [112.55, 33.25], [110.85, 33.75], [110.55, 34.85],
    ], [112.15, 35.75], loc('洛陽是東都，也是大運河網絡的樞紐。板渚在滎陽一帶，是通濟渠接入黃河的節點。', '洛阳是东都，也是大运河网络的枢纽。板渚在荥阳一带，是通济渠接入黄河的节点。', 'Luoyang was the eastern capital and the hub of the canal. Banzhu near Xingyang was where the Tongji met the Yellow River.')),
    territory('guanzhong', 'sui', null, [
      [106.55, 35.55], [107.85, 35.85], [109.15, 35.55], [110.55, 34.85], [110.85, 33.75], [109.55, 33.15], [108.15, 33.35], [106.85, 34.15], [106.55, 35.55],
    ], [107.25, 35.15], loc('長安是西京。江南漕糧到洛陽後，仍可西運關中。', '长安是西京。江南漕粮到洛阳后，仍可西运关中。', 'Chang’an was the western capital. Grain that reached Luoyang could still be forwarded west to Guanzhong.')),
    territory('huai', 'unlinked', 605, [
      [115.55, 34.15], [116.55, 34.85], [118.15, 34.55], [120.15, 33.85], [120.55, 32.85], [118.55, 32.55], [116.85, 32.15], [115.55, 33.15], [115.55, 34.15],
    ], [117.85, 33.55], loc('楚州在今天淮安一帶。通濟渠把黃河與淮河接通後，江淮糧食可以北運。', '楚州在今天淮安一带。通济渠把黄河与淮河接通后，江淮粮食可以北运。', 'Chuzhou lay near modern Huai’an. Once the Tongji joined the Yellow River to the Huai, Jiang-Huai grain could move north.')),
    territory('jiangnan', 'unlinked', 610, [
      [118.55, 32.55], [120.55, 32.15], [121.55, 31.15], [122.25, 30.15], [121.55, 29.35], [120.15, 29.55], [118.85, 30.15], [118.55, 31.15], [118.55, 32.55],
    ], [120.55, 30.85], loc('江都在長江北岸，京口在南岸。江南河由京口南抵餘杭。', '江都在长江北岸，京口在南岸。江南河由京口南抵余杭。', 'Jiangdu stood on the north bank of the Yangzi and Jingkou on the south. The Jiangnan Canal ran from Jingkou to Yuhang.')),
    territory('north', 'unlinked', 608, [
      [112.55, 38.55], [114.55, 40.55], [116.55, 40.15], [118.15, 40.55], [118.55, 38.55], [116.15, 37.55], [114.15, 37.15], [112.55, 38.55],
    ], [115.55, 39.15], loc('涿郡在今天北京一帶。永濟渠北達涿郡，方便北運軍糧。', '涿郡在今天北京一带。永济渠北达涿郡，方便北运军粮。', 'Zhuojun lay near modern Beijing. The Yongji Canal reached Zhuojun and carried army grain north.')),
  ],
  capitals: [
    capital('luoyang', 'sui', loc('洛陽', '洛阳', 'Luoyang'), 112.45, 34.62, { dx: -16, dy: -16 }, { dx: -18, dy: -18 }, loc('605 年宇文愷營建東都洛陽。大運河以洛陽為中心。', '605 年宇文恺营建东都洛阳。大运河以洛阳为中心。', 'In 605 Yuwen Kai directed the building of the eastern capital Luoyang. The Grand Canal centred on Luoyang.')),
    capital('changan', 'sui', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: -16, dy: -20 }, { dx: -18, dy: -22 }, loc('長安是隋的西京。漕糧可經洛陽轉運至此。', '长安是隋的西京。漕粮可经洛阳转运至此。', 'Chang’an was Sui’s western capital. Canal grain could be forwarded here through Luoyang.')),
    capital('banzhu', 'sui', loc('板渚', '板渚', 'Banzhu'), 113.38, 34.86, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('板渚在今天滎陽一帶，通濟渠由此溝通黃河。', '板渚在今天荥阳一带，通济渠由此沟通黄河。', 'Banzhu lay near modern Xingyang, where the Tongji Canal met the Yellow River.')),
    capital('chuzhou', 'sui', loc('楚州', '楚州', 'Chuzhou'), 119.14, 33.50, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('楚州在今天淮安一帶，是邗溝北口與淮河的交會處。', '楚州在今天淮安一带，是邗沟北口与淮河的交会处。', 'Chuzhou, near modern Huai’an, stood where the Hangou met the Huai.')),
    capital('jiangdu', 'sui', loc('江都', '江都', 'Jiangdu'), 119.41, 32.39, { dx: -18, dy: -16 }, { dx: -22, dy: -18 }, loc('江都在今天揚州一帶。邗溝南通江都入長江。', '江都在今天扬州一带。邗沟南通江都入长江。', 'Jiangdu lay near modern Yangzhou. The Hangou ran south to Jiangdu and the Yangzi.')),
    capital('jingkou', 'sui', loc('京口', '京口', 'Jingkou'), 119.45, 32.20, { dx: 16, dy: 18 }, { dx: 18, dy: 20 }, loc('京口在今天鎮江一帶。江南河由此南抵餘杭。', '京口在今天镇江一带。江南河由此南抵余杭。', 'Jingkou lay near modern Zhenjiang. The Jiangnan Canal ran south from here to Yuhang.')),
    capital('yuhang', 'sui', loc('餘杭', '余杭', 'Yuhang'), 120.15, 30.27, { dx: 16, dy: 20 }, { dx: 18, dy: 22 }, loc('餘杭在今天杭州一帶，是江南河的南端。', '余杭在今天杭州一带，是江南河的南端。', 'Yuhang, near modern Hangzhou, was the southern end of the Jiangnan Canal.')),
    capital('zhuojun', 'sui', loc('涿郡', '涿郡', 'Zhuojun'), 116.40, 39.90, { dx: -16, dy: 20 }, { dx: -18, dy: 22 }, loc('涿郡在今天北京一帶。永濟渠北達此地，以備北運軍糧。', '涿郡在今天北京一带。永济渠北达此地，以备北运军粮。', 'Zhuojun lay near modern Beijing. The Yongji Canal reached here so army grain could move north.')),
  ],
  phases: [
    {
      id: 'tongji',
      year: 605,
      yearLabel: loc('605 年', '605 年', '605'),
      fallen: null,
      label: loc('營建東都洛陽與開通濟渠', '营建东都洛阳与开通济渠', 'Luoyang rebuilt and the Tongji Canal opened'),
      summary: loc('隋煬帝命宇文愷營建東都洛陽，並徵發民夫開鑿通濟渠，自洛陽引穀水、洛水入黃河，再引黃河通淮河。', '隋炀帝命宇文恺营建东都洛阳，并征发民夫开凿通济渠，自洛阳引谷水、洛水入黄河，再引黄河通淮河。', 'Emperor Yang ordered Yuwen Kai to build the eastern capital Luoyang and levied workers to cut the Tongji Canal, drawing the Gu and Luo into the Yellow River and then linking the Yellow River to the Huai.'),
      keyTakeaway: loc('通濟渠先把洛陽與淮河接通，江淮方向的運道才有中段。', '通济渠先把洛阳与淮河接通，江淮方向的运道才有中段。', 'The Tongji first joined Luoyang to the Huai, giving the Jiang-Huai route a middle section.'),
      ownership: { heluo: 'sui', guanzhong: 'sui', huai: 'sui', jiangnan: 'unlinked', north: 'unlinked' },
      arrows: [
        makeArrow('tongji-luoyang-banzhu', canalPlaces.luoyang, canalPlaces.banzhu, loc('通濟渠', '通济渠', 'Tongji Canal'), 16, { x: 6, y: -54 }, { x: 46, y: -66 }, 'canal'),
        makeArrow('tongji-banzhu-chuzhou', canalPlaces.banzhu, canalPlaces.chuzhou, loc('通淮', '通淮', 'To the Huai'), 22, { x: 8, y: 28 }, { x: 48, y: -28 }, 'canal'),
      ],
      highlightCapitals: ['luoyang', 'banzhu', 'chuzhou'],
      relatedFigures: ['emperor-yang-sui', 'yuwen-kai'],
      relatedComics: [],
    },
    {
      id: 'hangou',
      year: 605,
      yearLabel: loc('605 年', '605 年', '605'),
      fallen: null,
      label: loc('疏通邗溝、貫通淮水與長江', '疏通邗沟、贯通淮水与长江', 'Hangou reopened; Huai joined to the Yangzi'),
      summary: loc('同年開鑿邗溝，自淮水南通江都入長江。江南糧食可直運中原與洛陽。', '同年开凿邗沟，自淮水南通江都入长江。江南粮食可直运中原与洛阳。', 'In the same year the Hangou was cut from the Huai south through Jiangdu to the Yangzi. Jiangnan grain could then move toward the Central Plains and Luoyang.'),
      keyTakeaway: loc('邗溝接通後，淮河與長江之間不再只靠陸路轉運。', '邗沟接通后，淮河与长江之间不再只靠陆路转运。', 'Once the Hangou was open, cargo between the Huai and the Yangzi no longer depended on overland transfer alone.'),
      ownership: { heluo: 'sui', guanzhong: 'sui', huai: 'sui', jiangnan: 'unlinked', north: 'unlinked' },
      arrows: [
        makeArrow('tongji-keep', canalPlaces.luoyang, canalPlaces.chuzhou, loc('通濟渠', '通济渠', 'Tongji Canal'), 20, { x: -8, y: -26 }, { x: -12, y: -30 }, 'canal'),
        makeArrow('hangou-jiangdu', canalPlaces.chuzhou, canalPlaces.jiangdu, loc('邗溝', '邗沟', 'Hangou Canal'), 14, { x: 36, y: 4 }, { x: 52, y: 6 }, 'canal'),
      ],
      highlightCapitals: ['chuzhou', 'jiangdu', 'luoyang'],
      relatedFigures: ['emperor-yang-sui'],
      relatedComics: [],
    },
    {
      id: 'yongji',
      year: 608,
      yearLabel: loc('608 年', '608 年', '608'),
      fallen: null,
      label: loc('開鑿永濟渠、北達涿郡', '开凿永济渠、北达涿郡', 'Yongji Canal opened north to Zhuojun'),
      summary: loc('自洛口北引沁水，向東北貫通至涿郡，方便北運軍糧以備征討高句麗。', '自洛口北引沁水，向东北贯通至涿郡，方便北运军粮以备征讨高句丽。', 'From Luokou the canal drew the Qin River north-east to Zhuojun, so army grain could move north for campaigns against Goguryeo.'),
      keyTakeaway: loc('永濟渠把運河網伸向東北邊地，軍事運輸成為開河的直接目的之一。', '永济渠把运河网伸向东北边地，军事运输成为开河的直接目的之一。', 'The Yongji extended the network toward the north-east frontier. Military supply was one direct purpose of the works.'),
      ownership: { heluo: 'sui', guanzhong: 'sui', huai: 'sui', jiangnan: 'unlinked', north: 'sui' },
      arrows: [
        makeArrow('yongji-zhuojun', canalPlaces.luoyang, canalPlaces.zhuojun, loc('永濟渠', '永济渠', 'Yongji Canal'), 26, { x: 48, y: 8 }, { x: 78, y: 10 }, 'canal'),
        makeArrow('south-keep', canalPlaces.chuzhou, canalPlaces.jiangdu, loc('邗溝', '邗沟', 'Hangou Canal'), 12, { x: 34, y: 4 }, { x: 50, y: 6 }, 'canal'),
      ],
      highlightCapitals: ['luoyang', 'zhuojun'],
      relatedFigures: ['emperor-yang-sui'],
      relatedComics: [],
    },
    {
      id: 'jiangnan-canal',
      year: 610,
      yearLabel: loc('610 年', '610 年', '610'),
      fallen: 'unlinked',
      label: loc('疏通江南河、南抵餘杭', '疏通江南河、南抵余杭', 'Jiangnan Canal opened south to Yuhang'),
      summary: loc('自京口南修江南河直達餘杭。大運河全線貫通海河、黃河、淮河、長江、錢塘江五大水系。', '自京口南修江南河直达余杭。大运河全线贯通海河、黄河、淮河、长江、钱塘江五大水系。', 'The Jiangnan Canal was repaired south from Jingkou to Yuhang. The Grand Canal then linked the Hai, Yellow, Huai, Yangzi and Qiantang river systems.'),
      keyTakeaway: loc('江南河最後接通，餘杭的糧船才可以全程北上洛陽與涿郡。', '江南河最后接通，余杭的粮船才可以全程北上洛阳与涿郡。', 'Only after the Jiangnan Canal opened could grain boats from Yuhang travel the whole way north to Luoyang and Zhuojun.'),
      ownership: { heluo: 'sui', guanzhong: 'sui', huai: 'sui', jiangnan: 'sui', north: 'sui' },
      arrows: [
        makeArrow('full-north', canalPlaces.luoyang, canalPlaces.zhuojun, loc('永濟渠', '永济渠', 'Yongji Canal'), 24, { x: 46, y: 6 }, { x: 74, y: 8 }, 'canal'),
        makeArrow('full-huai', canalPlaces.luoyang, canalPlaces.jiangdu, loc('通濟／邗溝', '通济／邗沟', 'Tongji / Hangou'), 28, { x: 8, y: -32 }, { x: -8, y: -58 }, 'canal'),
        makeArrow('jiangnan-yuhang', canalPlaces.jingkou, canalPlaces.yuhang, loc('江南河', '江南河', 'Jiangnan Canal'), 16, { x: 42, y: 8 }, { x: 64, y: 10 }, 'canal'),
      ],
      highlightCapitals: ['jingkou', 'yuhang', 'luoyang', 'zhuojun'],
      relatedFigures: ['emperor-yang-sui', 'emperor-wen-sui'],
      relatedComics: [],
    },
    {
      id: 'canal-costs',
      year: 611,
      yearLabel: loc('611–618 年', '611–618 年', '611–618'),
      fallen: null,
      label: loc('利民與勞民：經濟動脈與隋末民變', '利民与劳民：经济动脉与隋末民变', 'Benefits, burdens and the late-Sui risings'),
      summary: loc('大運河促進南北經濟文化交流、澤被後世。短期內急功近利徵役過重，疊加征討高句麗，引發楊玄感反隋與瓦崗軍等民變，加速隋亡。', '大运河促进南北经济文化交流、泽被后世。短期内急功近利征役过重，叠加征讨高句丽，引发杨玄感反隋与瓦岗军等民变，加速隋亡。', 'The canal promoted north–south exchange and benefited later dynasties. In the short term, hurried levies and the campaigns against Goguryeo helped spark Yang Xuangan’s revolt, the Wagang rising and other rebellions, hastening Sui’s fall.'),
      keyTakeaway: loc('同一條運河，後世看到的是漕運，開河當年的農戶先付出徭役。', '同一条运河，后世看到的是漕运，开河当年的农户先付出徭役。', 'Later ages saw the canal as a grain route. The households levied to dig it paid first.'),
      ownership: { heluo: 'sui', guanzhong: 'sui', huai: 'sui', jiangnan: 'sui', north: 'sui' },
      arrows: [
        makeArrow('grain-north', canalPlaces.yuhang, canalPlaces.luoyang, loc('漕糧北運', '漕粮北运', 'Grain north by canal'), 36, { x: -18, y: 28 }, { x: -28, y: 34 }, 'canal'),
      ],
      highlightCapitals: ['luoyang', 'jiangdu', 'yuhang', 'zhuojun'],
      relatedFigures: ['emperor-yang-sui', 'yang-xuangan', 'li-mi-wagang'],
      relatedComics: [],
    },
  ],
  unifiedLabel: (() => { const [x, y] = project(114.85, 31.55); return { x, y }; })(),
};

function writeSim(sim) {
  const path = join(OUT_DIR, `${sim.id}.json`);
  writeFileSync(path, `${JSON.stringify(sim, null, 2)}\n`);
  console.log('Wrote', path);
  for (const item of sim.capitals) {
    const inside = item.x >= 16 && item.x <= 944 && item.y >= 16 && item.y <= 624;
    console.log(`  ${item.id} ${item.lon},${item.lat} -> ${item.x},${item.y} inFrame=${inside}`);
    if (!inside) throw new Error(`${sim.id} ${item.id} projects outside the atlas crop`);
  }
}

writeSim(westernZhou);
writeSim(qinExpansion);
writeSim(yongjia);
writeSim(suiCanal);
