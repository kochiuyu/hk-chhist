#!/usr/bin/env node
/**
 * Project Batch 1 S1 atlas simulations into the same Albers space as
 * china-base-map.json. City and battlefield points use verified lat/lon.
 *
 * Usage: node scripts/project-s1-batch1-simulations.mjs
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

function makeArrow(id, fromPlace, toPlace, label, bend, labelOffset, labelOffsetEn) {
  const from = [fromPlace.x, fromPlace.y];
  const to = [toPlace.x, toPlace.y];
  return { id, ...arrowGeom(from, to, bend), label, labelOffset, labelOffsetEn };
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

// Shared schematic frontiers. Coastal rings run into the sea so the land clip cuts the shore.
const chuHanPlaces = {
  xianyang: xy(108.71, 34.34),
  changan: xy(108.94, 34.26),
  hanzhong: xy(107.02, 33.07),
  pengcheng: xy(117.18, 34.26),
  xingyang: xy(113.38, 34.79),
  jingxing: xy(114.14, 38.03),
  gaixia: xy(117.56, 33.32),
};

const chuHan = {
  id: 'chu-han-contention',
  grade: 's1',
  topicId: 'han-politics-exchange',
  periodId: 'qin-han',
  baseMapId: 'china-warring-states',
  homeFactionId: 'han',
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
    territory('hanzhong', 'han', null, [
      [106.15, 33.85], [107.55, 33.95], [108.55, 33.55], [108.35, 32.55], [107.15, 32.15], [106.05, 32.45], [105.55, 33.15],
    ], [106.35, 32.55], loc('漢中在秦嶺以南，劉邦受封漢王後以此為根據地。', '汉中在秦岭以南，刘邦受封汉王后以此为根据地。', 'Hanzhong lay south of the Qinling range and became Liu Bang’s base after he was made king of Han.')),
    territory('guanzhong', 'lords', -206, [
      [106.55, 35.55], [107.85, 35.85], [109.15, 35.55], [110.35, 34.85], [110.55, 34.15], [109.55, 33.75], [108.55, 33.55], [107.55, 33.95], [106.45, 34.35],
    ], [107.15, 35.35], loc('關中有渭水盆地，項羽把此地分給秦降將。劉邦還定三秦後，蕭何在此徵糧。', '关中有渭水盆地，项羽把此地分给秦降将。刘邦还定三秦后，萧何在此征粮。', 'Guanzhong held the Wei valley. Xiang Yu gave it to surrendered Qin generals. After Liu Bang recovered the Three Qin, Xiao He raised supplies here.')),
    territory('zhongyuan', 'chu', -202, [
      [110.55, 34.15], [111.55, 35.15], [113.15, 35.45], [114.55, 35.15], [115.15, 34.35], [114.55, 33.55], [113.15, 33.25], [111.55, 33.45], [110.55, 34.15],
    ], [111.35, 34.95], loc('滎陽、成皋一帶是楚漢相持的正面戰場。', '荥阳、成皋一带是楚汉相持的正面战场。', 'Xingyang and Chenggao formed the central front where Han and Chu held each other.')),
    territory('chu', 'chu', -202, [
      [115.15, 34.35], [116.55, 34.85], [118.15, 34.55], [119.55, 33.85], [120.55, 32.55], [120.15, 31.15], [118.55, 30.55], [116.85, 31.15], [115.55, 32.35], [114.55, 33.55], [115.15, 34.35],
    ], [119.55, 31.85], loc('項羽自稱西楚霸王，都彭城。垓下在彭城西南。', '项羽自称西楚霸王，都彭城。垓下在彭城西南。', 'Xiang Yu called himself hegemon of Western Chu and ruled from Pengcheng. Gaixia lay southwest of that capital.')),
    territory('north', 'lords', -203, [
      [110.35, 34.85], [110.55, 36.55], [111.15, 38.55], [112.55, 40.15], [114.55, 40.55], [116.55, 40.15], [116.85, 38.55], [116.15, 36.55], [114.55, 35.15], [113.15, 35.45], [111.55, 35.15], [110.35, 34.85],
    ], [111.55, 39.15], loc('韓信破魏、井陘滅趙、降燕，從北方包抄西楚。', '韩信破魏、井陉灭赵、降燕，从北方包抄西楚。', 'Han Xin broke Wei, destroyed Zhao at Jingxing and received Yan’s submission, turning the northern flank against Western Chu.')),
    territory('qi', 'lords', -203, [
      [116.15, 36.55], [116.85, 38.55], [118.55, 38.55], [120.15, 38.42], [121.65, 38.12], [123.15, 37.42], [123.85, 36.35], [123.55, 35.15], [122.35, 34.85], [120.55, 34.95], [118.15, 34.55], [116.55, 34.85], [116.15, 36.55],
    ], [120.15, 36.55], loc('齊地在東方。韓信平齊後，楚漢一度劃鴻溝為界。', '齐地在东方。韩信平齐后，楚汉一度划鸿沟为界。', 'Qi lay in the east. After Han Xin took Qi, Han and Chu briefly treated the Hong Canal as a boundary.')),
    territory('south', 'lords', -202, [
      [108.35, 32.55], [109.55, 31.55], [111.55, 30.55], [113.55, 29.85], [115.55, 30.15], [116.85, 31.15], [118.55, 30.55], [120.15, 31.15], [120.85, 29.55], [120.85, 26.75], [118.85, 26.55], [116.55, 26.65], [114.15, 26.85], [111.75, 27.05], [109.55, 27.45], [108.15, 27.95], [107.95, 28.45], [106.85, 28.15], [105.45, 28.25], [104.25, 28.75], [103.55, 29.95], [104.55, 31.15], [106.05, 32.45], [107.15, 32.15], [108.35, 32.55],
    ], [112.55, 28.85], loc('南方諸地在楚漢相爭後期陸續歸漢。', '南方诸地在楚汉相争后期陆续归汉。', 'Southern lands came under Han control in the later stages of the struggle.')),
  ],
  capitals: [
    capital('xianyang', 'lords', loc('咸陽／長安', '咸阳／长安', 'Xianyang / Chang’an'), 108.71, 34.34, { dx: 16, dy: -22 }, { dx: -18, dy: -22 }, loc('秦都咸陽；西漢定都長安，兩地同在關中渭水北岸一帶。', '秦都咸阳；西汉定都长安，两地同在关中渭水北岸一带。', 'Qin’s capital was Xianyang. Western Han later made Chang’an its capital in the same Wei valley.')),
    capital('hanzhong', 'han', loc('漢中', '汉中', 'Hanzhong'), 107.02, 33.07, { dx: 16, dy: 22 }, { dx: 18, dy: 24 }, loc('劉邦受封漢王後入漢中，以此為根據地。', '刘邦受封汉王后入汉中，以此为根据地。', 'Liu Bang entered Hanzhong as king of Han and used it as his base.')),
    capital('pengcheng', 'chu', loc('彭城', '彭城', 'Pengcheng'), 117.18, 34.26, { dx: 16, dy: -18 }, { dx: 18, dy: -20 }, loc('項羽都彭城。前 205 年劉邦一度攻入，旋即被楚軍擊退。', '项羽都彭城。前 205 年刘邦一度攻入，旋即被楚军击退。', 'Xiang Yu’s capital was Pengcheng. In 205 BCE Liu Bang briefly seized it, then Chu drove him out.')),
    capital('xingyang', 'chu', loc('滎陽', '荥阳', 'Xingyang'), 113.38, 34.79, { dx: 16, dy: -18 }, { dx: 18, dy: -20 }, loc('彭城之敗後，劉邦退守滎陽、成皋，與楚軍相持。', '彭城之败后，刘邦退守荥阳、成皋，与楚军相持。', 'After the Pengcheng defeat, Liu Bang held Xingyang and Chenggao against Chu.')),
    capital('jingxing', 'lords', loc('井陘', '井陉', 'Jingxing'), 114.14, 38.03, { dx: 18, dy: -16 }, { dx: 20, dy: -18 }, loc('韓信在井陘背水一戰滅趙。', '韩信在井陉背水一战灭赵。', 'Han Xin destroyed Zhao at Jingxing in the battle fought with the river at his army’s back.')),
    capital('gaixia', 'chu', loc('垓下', '垓下', 'Gaixia'), 117.56, 33.32, { dx: -18, dy: 24 }, { dx: -22, dy: 26 }, loc('前 202 年劉邦合圍項羽於垓下。項羽突圍後自刎烏江。', '前 202 年刘邦合围项羽于垓下。项羽突围后自刎乌江。', 'In 202 BCE Liu Bang surrounded Xiang Yu at Gaixia. Xiang Yu broke out and later died at the Wu River.')),
  ],
  phases: [
    {
      id: 'hongmen-enfeoffment',
      year: -206,
      yearLabel: loc('前 206 年', '前 206 年', '206 BCE'),
      fallen: null,
      label: loc('鴻門宴與分封十八諸侯', '鸿门宴与分封十八诸侯', 'Hongmen banquet and the eighteen kingdoms'),
      summary: loc('秦亡後，項羽在鴻門與劉邦會面，其後自稱西楚霸王，都彭城，並分封十八諸侯。劉邦受封漢王，入漢中。', '秦亡后，项羽在鸿门与刘邦会面，其后自称西楚霸王，都彭城，并分封十八诸侯。刘邦受封汉王，入汉中。', 'After Qin fell, Xiang Yu met Liu Bang at Hongmen. He then called himself hegemon of Western Chu, ruled from Pengcheng and enfeoffed eighteen kingdoms. Liu Bang became king of Han and entered Hanzhong.'),
      keyTakeaway: loc('項羽掌握分封大權，劉邦先退居漢中，楚漢相爭由此展開。', '项羽掌握分封大权，刘邦先退居汉中，楚汉相争由此展开。', 'Xiang Yu controlled the enfeoffments. Liu Bang withdrew to Hanzhong, and the Chu–Han struggle began.'),
      ownership: { hanzhong: 'han', guanzhong: 'lords', zhongyuan: 'chu', chu: 'chu', north: 'lords', qi: 'lords', south: 'lords' },
      arrows: [makeArrow('liu-to-hanzhong', chuHanPlaces.xianyang, chuHanPlaces.hanzhong, loc('漢王入漢中', '汉王入汉中', 'King of Han enters Hanzhong'), 28, { x: -58, y: 8 }, { x: -118, y: 36 })],
      highlightCapitals: ['xianyang', 'hanzhong', 'pengcheng'],
      relatedFigures: ['liu-bang', 'xiang-yu', 'zhang-liang', 'fan-zeng', 'fan-kuai'],
      relatedComics: ['hongmen-banquet'],
    },
    {
      id: 'return-three-qin',
      year: -206,
      yearLabel: loc('前 206 年秋', '前 206 年秋', 'Autumn 206 BCE'),
      fallen: null,
      label: loc('暗渡陳倉、還定三秦', '暗渡陈仓、还定三秦', 'Secret march and recovery of the Three Qin'),
      summary: loc('劉邦重用韓信，出漢中，暗渡陳倉，還定三秦，重新控制關中，建立穩固後方。', '刘邦重用韩信，出汉中，暗渡陈仓，还定三秦，重新控制关中，建立稳固后方。', 'Liu Bang relied on Han Xin, left Hanzhong by a secret route through Chencang, recovered the Three Qin and secured Guanzhong as a rear base.'),
      keyTakeaway: loc('關中的糧食和人口，成為漢軍此後東向作戰的補給來源。', '关中的粮食和人口，成为汉军此后东向作战的补给来源。', 'Guanzhong’s grain and people supplied Han armies for the later campaigns eastward.'),
      ownership: { hanzhong: 'han', guanzhong: 'han', zhongyuan: 'chu', chu: 'chu', north: 'lords', qi: 'lords', south: 'lords' },
      arrows: [makeArrow('hanzhong-to-guanzhong', chuHanPlaces.hanzhong, chuHanPlaces.xianyang, loc('還定三秦', '还定三秦', 'Recover the Three Qin'), 22, { x: 48, y: 28 }, { x: 96, y: 8 })],
      highlightCapitals: ['hanzhong', 'xianyang'],
      relatedFigures: ['liu-bang', 'han-xin'],
      relatedComics: [],
    },
    {
      id: 'pengcheng-xingyang',
      year: -205,
      yearLabel: loc('前 205–204 年', '前 205–204 年', '205–204 BCE'),
      fallen: null,
      label: loc('彭城之敗與滎陽對峙', '彭城之败与荥阳对峙', 'Pengcheng defeat and the Xingyang stalemate'),
      summary: loc('前 205 年，劉邦趁項羽伐齊攻入彭城，旋即遭楚軍反擊大敗。漢軍退守滎陽、成皋，蕭何守關中輸糧。', '前 205 年，刘邦趁项羽伐齐攻入彭城，旋即遭楚军反击大败。汉军退守荥阳、成皋，萧何守关中输粮。', 'In 205 BCE Liu Bang seized Pengcheng while Xiang Yu was campaigning in Qi, then suffered a heavy counterattack. Han forces held Xingyang and Chenggao while Xiao He supplied them from Guanzhong.'),
      keyTakeaway: loc('正面戰場膠着時，關中補給使劉邦能夠繼續與項羽相持。', '正面战场胶着时，关中补给使刘邦能够继续与项羽相持。', 'While the central front stalled, Guanzhong supplies allowed Liu Bang to keep holding Xiang Yu.'),
      ownership: { hanzhong: 'han', guanzhong: 'han', zhongyuan: 'han', chu: 'chu', north: 'lords', qi: 'lords', south: 'lords' },
      arrows: [makeArrow('han-to-pengcheng', chuHanPlaces.xingyang, chuHanPlaces.pengcheng, loc('襲彭城', '袭彭城', 'Strike Pengcheng'), 24, { x: 8, y: -28 }, { x: 12, y: -32 })],
      highlightCapitals: ['pengcheng', 'xingyang', 'xianyang'],
      relatedFigures: ['liu-bang', 'xiang-yu'],
      relatedComics: [],
    },
    {
      id: 'hanxin-north',
      year: -204,
      yearLabel: loc('前 204–203 年', '前 204–203 年', '204–203 BCE'),
      fallen: 'lords',
      label: loc('韓信北伐、背水一戰', '韩信北伐、背水一战', 'Han Xin’s northern campaign'),
      summary: loc('韓信破魏、在井陘背水一戰滅趙、降燕、平齊，從北方包抄西楚。其後楚漢劃鴻溝為界。', '韩信破魏、在井陉背水一战灭赵、降燕、平齐，从北方包抄西楚。其后楚汉划鸿沟为界。', 'Han Xin broke Wei, destroyed Zhao at Jingxing, received Yan’s submission and took Qi, turning the north against Western Chu. Han and Chu then treated the Hong Canal as a boundary.'),
      keyTakeaway: loc('項羽既要應付滎陽正面，又要防北方包抄，兵力被分散。', '项羽既要应付荥阳正面，又要防北方包抄，兵力被分散。', 'Xiang Yu had to hold the Xingyang front and watch the northern flank, so his forces were split.'),
      ownership: { hanzhong: 'han', guanzhong: 'han', zhongyuan: 'han', chu: 'chu', north: 'han', qi: 'han', south: 'lords' },
      arrows: [makeArrow('hanxin-jingxing', chuHanPlaces.xingyang, chuHanPlaces.jingxing, loc('井陘滅趙', '井陉灭赵', 'Zhao falls at Jingxing'), 30, { x: -56, y: -18 }, { x: -78, y: -22 })],
      highlightCapitals: ['jingxing', 'xingyang'],
      relatedFigures: ['han-xin', 'liu-bang', 'xiang-yu'],
      relatedComics: [],
    },
    {
      id: 'gaixia-western-han',
      year: -202,
      yearLabel: loc('前 202 年', '前 202 年', '202 BCE'),
      fallen: 'chu',
      label: loc('垓下之戰與西漢建立', '垓下之战与西汉建立', 'Gaixia and the founding of Western Han'),
      summary: loc('劉邦會合韓信等軍，圍項羽於垓下。項羽突圍後自刎烏江。劉邦稱帝，定都長安，建立西漢。', '刘邦会合韩信等军，围项羽于垓下。项羽突围后自刎乌江。刘邦称帝，定都长安，建立西汉。', 'Liu Bang joined Han Xin and other armies and surrounded Xiang Yu at Gaixia. Xiang Yu broke out and died at the Wu River. Liu Bang took the imperial title, made Chang’an the capital and founded Western Han.'),
      keyTakeaway: loc('垓下決戰結束楚漢相爭。西漢定都長安，其後才有漢初休養生息。', '垓下决战结束楚汉相争。西汉定都长安，其后才有汉初休养生息。', 'Gaixia ended the Chu–Han struggle. Western Han’s capital at Chang’an set the stage for early Han recovery.'),
      ownership: { hanzhong: 'han', guanzhong: 'han', zhongyuan: 'han', chu: 'han', north: 'han', qi: 'han', south: 'han' },
      arrows: [makeArrow('close-gaixia', chuHanPlaces.xingyang, chuHanPlaces.gaixia, loc('合圍垓下', '合围垓下', 'Close on Gaixia'), 36, { x: 6, y: -34 }, { x: 10, y: -40 })],
      highlightCapitals: ['gaixia', 'xianyang'],
      relatedFigures: ['liu-bang', 'xiang-yu', 'han-xin'],
      relatedComics: [],
    },
  ],
  unifiedLabel: (() => { const [x, y] = project(114.85, 31.55); return { x, y }; })(),
};

const threePlaces = {
  luoyang: xy(112.45, 34.62),
  xuchang: xy(113.85, 34.04),
  guandu: xy(114.01, 34.72),
  yecheng: xy(114.51, 36.26),
  chibi: xy(113.62, 29.87),
  chengdu: xy(104.07, 30.67),
  jianye: xy(118.79, 32.06),
};

const threeKingdoms = {
  id: 'three-kingdoms-jin',
  grade: 's1',
  topicId: 'wei-jin-division',
  periodId: 'three-kingdoms-jin-nb',
  baseMapId: 'china-warring-states',
  homeFactionId: 'cao',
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
    territory('hebei', 'yuan', 200, [
      [110.55, 36.55], [111.15, 38.55], [112.55, 40.15], [114.55, 40.55], [116.55, 40.15], [118.15, 41.85], [119.85, 41.75], [121.55, 41.35], [123.15, 40.55], [123.85, 39.55], [123.55, 38.55], [122.45, 38.05], [121.15, 38.02], [120.15, 38.42], [118.55, 38.55], [116.85, 38.55], [116.15, 36.55], [114.55, 35.55], [112.55, 35.85], [110.55, 36.55],
    ], [116.85, 38.05], loc('袁紹據河北，以鄴城為根本。', '袁绍据河北，以邺城为根本。', 'Yuan Shao held Hebei, with Ye as his main base.')),
    territory('zhongyuan', 'cao', 265, [
      [110.35, 34.15], [110.55, 36.55], [112.55, 35.85], [114.55, 35.55], [116.15, 36.55], [116.55, 34.85], [115.15, 33.85], [113.55, 33.45], [111.55, 33.55], [110.35, 34.15],
    ], [111.75, 34.15], loc('曹操迎漢獻帝到許縣，逐步控制中原。', '曹操迎汉献帝到许县，逐步控制中原。', 'Cao Cao brought Emperor Xian to Xu and gradually controlled the Central Plains.')),
    territory('jing', 'liu-biao', 208, [
      [108.55, 32.55], [110.55, 32.85], [112.55, 32.55], [114.55, 32.15], [115.55, 31.15], [114.55, 29.55], [112.55, 29.15], [110.55, 29.55], [108.85, 30.55], [108.55, 32.55],
    ], [111.85, 31.15], loc('劉表據荊州。赤壁在長江南岸，戰後荊州成為多方爭奪之地。', '刘表据荆州。赤壁在长江南岸，战后荆州成为多方争夺之地。', 'Liu Biao held Jingzhou. Red Cliffs lay on the Yangzi; afterwards Jingzhou was contested by several powers.')),
    territory('yi', 'yi', 263, [
      [103.42, 31.55], [104.55, 32.85], [106.15, 33.15], [107.55, 32.55], [108.55, 32.55], [108.85, 30.55], [107.95, 28.45], [106.85, 28.15], [105.45, 28.25], [104.25, 28.75], [103.55, 29.95], [103.42, 31.55],
    ], [105.85, 29.35], loc('益州以成都為中心。劉備 214 年取益州，其後建立蜀漢。', '益州以成都为中心。刘备 214 年取益州，其后建立蜀汉。', 'Yizhou centred on Chengdu. Liu Bei took it in 214 and later founded Shu Han.')),
    territory('jiangdong', 'sun', 280, [
      [115.55, 31.15], [116.85, 32.15], [118.55, 32.55], [120.55, 32.15], [121.55, 31.15], [122.25, 30.15], [123.05, 28.45], [122.25, 27.35], [120.85, 26.75], [118.85, 26.55], [116.55, 26.65], [114.55, 27.55], [114.55, 29.55], [115.55, 31.15],
    ], [119.35, 28.35], loc('孫策、孫權據江東。孫權後來都建業。', '孙策、孙权据江东。孙权后来都建业。', 'Sun Ce and Sun Quan held Jiangdong. Sun Quan later ruled from Jianye.')),
    territory('northwest', 'cao', 265, [
      [104.05, 37.55], [105.15, 39.15], [106.55, 40.15], [108.05, 40.55], [109.35, 40.45], [110.55, 40.65], [111.15, 38.55], [110.55, 36.55], [110.35, 34.85], [109.15, 35.55], [107.85, 35.85], [106.55, 35.55], [105.15, 35.15], [103.72, 35.55], [104.05, 37.55],
    ], [107.15, 37.55], loc('關中與西北在曹操控制北方後逐步歸屬曹魏。', '关中与西北在曹操控制北方后逐步归属曹魏。', 'Guanzhong and the northwest came under Cao Wei as Cao Cao consolidated the north.')),
    territory('qi-east', 'yuan', 200, [
      [116.15, 36.55], [116.85, 38.55], [118.55, 38.55], [120.15, 38.42], [121.65, 38.12], [123.15, 37.42], [123.85, 36.35], [123.55, 35.15], [122.35, 34.85], [120.55, 34.95], [118.15, 34.55], [116.55, 34.85], [116.15, 36.55],
    ], [120.15, 36.55], loc('青徐沿海在官渡前後由袁氏勢力轉向曹操。', '青徐沿海在官渡前后由袁氏势力转向曹操。', 'The eastern coast passed from Yuan influence to Cao Cao around the Guandu campaign.')),
  ],
  capitals: [
    capital('luoyang', 'cao', loc('洛陽', '洛阳', 'Luoyang'), 112.45, 34.62, { dx: -18, dy: -16 }, { dx: -22, dy: -18 }, loc('東漢都洛陽。董卓亂政後，洛陽一帶陷入戰亂。', '东汉都洛阳。董卓乱政后，洛阳一带陷入战乱。', 'Eastern Han’s capital was Luoyang. After Dong Zhuo’s coup the region fell into war.')),
    capital('xuchang', 'cao', loc('許昌', '许昌', 'Xu'), 113.85, 34.04, { dx: 18, dy: 24 }, { dx: 20, dy: 26 }, loc('曹操迎漢獻帝到許縣，借皇帝名義號令各地。', '曹操迎汉献帝到许县，借皇帝名义号令各地。', 'Cao Cao brought Emperor Xian to Xu and issued orders in the emperor’s name.')),
    capital('guandu', 'cao', loc('官渡', '官渡', 'Guandu'), 114.01, 34.72, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('200 年曹操與袁紹在官渡相持，曹軍夜襲烏巢糧倉。', '200 年曹操与袁绍在官渡相持，曹军夜袭乌巢粮仓。', 'In 200 Cao Cao and Yuan Shao faced each other at Guandu. Cao’s troops raided the Wuchao grain stores by night.')),
    capital('yecheng', 'yuan', loc('鄴城', '邺城', 'Ye'), 114.51, 36.26, { dx: 16, dy: -14 }, { dx: 18, dy: -16 }, loc('鄴城是袁紹河北根據地的核心，後來也成為曹魏重鎮。', '邺城是袁绍河北根据地的核心，后来也成为曹魏重镇。', 'Ye was the core of Yuan Shao’s Hebei base and later a major Cao Wei centre.')),
    capital('chibi', 'sun', loc('赤壁', '赤壁', 'Red Cliffs'), 113.62, 29.87, { dx: 16, dy: 20 }, { dx: 18, dy: 22 }, loc('208 年孫權與劉備聯軍在赤壁火攻曹軍。', '208 年孙权与刘备联军在赤壁火攻曹军。', 'In 208 Sun Quan and Liu Bei used fire against Cao Cao’s fleet at Red Cliffs.')),
    capital('chengdu', 'yi', loc('成都', '成都', 'Chengdu'), 104.07, 30.67, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('成都是益州中心。劉備 214 年取益州後以此為根據地。', '成都是益州中心。刘备 214 年取益州后以此为根据地。', 'Chengdu was the centre of Yizhou and became Liu Bei’s base after he took the province in 214.')),
    capital('jianye', 'sun', loc('建業', '建业', 'Jianye'), 118.79, 32.06, { dx: 16, dy: -14 }, { dx: 18, dy: -16 }, loc('孫權稱帝後都建業，即今天南京一帶。', '孙权称帝后都建业，即今天南京一带。', 'After taking the imperial title, Sun Quan ruled from Jianye, near modern Nanjing.')),
  ],
  phases: [
    {
      id: 'warlords',
      year: 190,
      yearLabel: loc('190–199 年', '190–199 年', '190–199'),
      fallen: null,
      label: loc('東漢末年群雄割據', '东汉末年群雄割据', 'Warlords after the late Eastern Han collapse'),
      summary: loc('董卓亂政後群雄並起。袁紹據河北，曹操迎漢獻帝都許，劉表據荊州，孫策、孫權據江東。', '董卓乱政后群雄并起。袁绍据河北，曹操迎汉献帝都许，刘表据荆州，孙策、孙权据江东。', 'After Dong Zhuo’s seizure of power, regional commanders rose. Yuan Shao held Hebei, Cao Cao brought Emperor Xian to Xu, Liu Biao held Jingzhou, and Sun Ce and Sun Quan held Jiangdong.'),
      keyTakeaway: loc('朝廷失去對地方軍隊的控制，統一要先看誰能整合北方。', '朝廷失去对地方军队的控制，统一要先看谁能整合北方。', 'The court lost control of regional armies. Reunification first depended on who could consolidate the north.'),
      ownership: { hebei: 'yuan', zhongyuan: 'cao', jing: 'liu-biao', yi: 'yi', jiangdong: 'sun', northwest: 'cao', 'qi-east': 'yuan' },
      arrows: [makeArrow('cao-to-xu', threePlaces.luoyang, threePlaces.xuchang, loc('迎帝都許', '迎帝都许', 'Emperor moved to Xu'), 22, { x: -36, y: 28 }, { x: -58, y: 34 })],
      highlightCapitals: ['luoyang', 'xuchang', 'yecheng', 'jianye'],
      relatedFigures: ['cao-cao', 'yuan-shao', 'sun-quan'],
      relatedComics: [],
    },
    {
      id: 'guandu',
      year: 200,
      yearLabel: loc('200 年', '200 年', '200'),
      fallen: 'yuan',
      label: loc('官渡之戰', '官渡之战', 'Battle of Guandu'),
      summary: loc('200 年曹操在官渡以少勝多，夜襲烏巢糧倉，擊敗袁紹，逐步統一黃河流域。', '200 年曹操在官渡以少胜多，夜袭乌巢粮仓，击败袁绍，逐步统一黄河流域。', 'In 200 Cao Cao defeated Yuan Shao at Guandu despite smaller numbers, after a night raid on the Wuchao grain stores, and then consolidated the Yellow River basin.'),
      keyTakeaway: loc('官渡之後，曹操成為北方最強勢力，才有條件南下荊州。', '官渡之后，曹操成为北方最强势力，才有条件南下荆州。', 'After Guandu, Cao Cao was the strongest northern power and could later march into Jingzhou.'),
      ownership: { hebei: 'cao', zhongyuan: 'cao', jing: 'liu-biao', yi: 'yi', jiangdong: 'sun', northwest: 'cao', 'qi-east': 'cao' },
      arrows: [makeArrow('cao-guandu', threePlaces.xuchang, threePlaces.guandu, loc('官渡破袁', '官渡破袁', 'Defeat Yuan at Guandu'), 18, { x: 42, y: 8 }, { x: 58, y: 10 })],
      highlightCapitals: ['guandu', 'xuchang', 'yecheng'],
      relatedFigures: ['cao-cao', 'yuan-shao'],
      relatedComics: ['wuchao-night-raid'],
    },
    {
      id: 'red-cliffs',
      year: 208,
      yearLabel: loc('208 年', '208 年', '208'),
      fallen: 'liu-biao',
      label: loc('赤壁之戰', '赤壁之战', 'Battle of Red Cliffs'),
      summary: loc('曹操南下荊州。孫權與劉備聯軍在赤壁火攻曹軍，奠定南北分立格局。', '曹操南下荆州。孙权与刘备联军在赤壁火攻曹军，奠定南北分立格局。', 'Cao Cao marched into Jingzhou. Sun Quan and Liu Bei joined forces and used fire at Red Cliffs, setting the north–south division.'),
      keyTakeaway: loc('赤壁之敗讓南方勢力有時間壯大，短期內難以再由北方一舉統一。', '赤壁之败让南方势力有时间壮大，短期内难以再由北方一举统一。', 'Defeat at Red Cliffs gave the southern powers time to grow, so the north could not quickly reunify the realm.'),
      ownership: { hebei: 'cao', zhongyuan: 'cao', jing: 'cao', yi: 'yi', jiangdong: 'sun', northwest: 'cao', 'qi-east': 'cao' },
      arrows: [makeArrow('cao-south', threePlaces.xuchang, threePlaces.chibi, loc('南下赤壁', '南下赤壁', 'March south to Red Cliffs'), 42, { x: 108, y: -42 }, { x: 168, y: 36 })],
      highlightCapitals: ['chibi', 'jianye', 'xuchang'],
      relatedFigures: ['cao-cao', 'sun-quan', 'liu-bei', 'zhou-yu'],
      relatedComics: ['chibi-red-cliffs'],
    },
    {
      id: 'three-kingdoms',
      year: 220,
      yearLabel: loc('220–229 年', '220–229 年', '220–229'),
      fallen: null,
      label: loc('魏、蜀、吳三國鼎立', '魏、蜀、吴三国鼎立', 'Wei, Shu and Wu stand as three kingdoms'),
      summary: loc('220 年曹丕代漢建魏，221 年劉備建蜀漢，229 年孫權稱吳帝都建業，三國正式鼎立。', '220 年曹丕代汉建魏，221 年刘备建蜀汉，229 年孙权称吴帝都建业，三国正式鼎立。', 'Cao Pi replaced Han with Wei in 220. Liu Bei founded Shu Han in 221. Sun Quan took the imperial title of Wu at Jianye in 229. The three kingdoms then stood formally.'),
      keyTakeaway: loc('勢力範圍在赤壁後已經形成；稱帝則是其後十多年的事。', '势力范围在赤壁后已经形成；称帝则是其后十多年的事。', 'The territorial balance formed after Red Cliffs. The imperial titles came more than a decade later.'),
      ownership: { hebei: 'cao', zhongyuan: 'cao', jing: 'sun', yi: 'liu-bei', jiangdong: 'sun', northwest: 'cao', 'qi-east': 'cao' },
      arrows: [makeArrow('liu-chengdu', threePlaces.chibi, threePlaces.chengdu, loc('劉備據益州', '刘备据益州', 'Liu Bei holds Yizhou'), 26, { x: -8, y: 36 }, { x: -12, y: 42 })],
      highlightCapitals: ['luoyang', 'chengdu', 'jianye'],
      relatedFigures: ['cao-pi', 'liu-bei', 'zhuge-liang', 'sun-quan'],
      relatedComics: [],
    },
    {
      id: 'western-jin',
      year: 280,
      yearLabel: loc('263–280 年', '263–280 年', '263–280'),
      fallen: 'sun',
      label: loc('滅蜀代魏與西晉統一', '灭蜀代魏与西晋统一', 'Shu falls, Wei yields, Western Jin reunifies'),
      summary: loc('263 年魏滅蜀漢。司馬炎代魏建晉，傳統紀年多記 265 年。280 年西晉滅吳，結束東漢末年以來的長期分裂。', '263 年魏灭蜀汉。司马炎代魏建晋，传统纪年多记 265 年。280 年西晋灭吴，结束东汉末年以来的长期分裂。', 'Wei conquered Shu Han in 263. Sima Yan replaced Wei with Jin, usually dated 265 in traditional chronology. In 280 Western Jin conquered Wu and ended the long division that began at the end of Eastern Han.'),
      keyTakeaway: loc('西晉統一是短暫的。此後仍有八王之亂與南北分裂。', '西晋统一是短暂的。此后仍有八王之乱与南北分裂。', 'Western Jin’s unity was brief. The War of the Eight Princes and a new north–south division followed.'),
      ownership: { hebei: 'jin', zhongyuan: 'jin', jing: 'jin', yi: 'jin', jiangdong: 'jin', northwest: 'jin', 'qi-east': 'jin' },
      arrows: [makeArrow('jin-wu', threePlaces.luoyang, threePlaces.jianye, loc('滅吳統一', '灭吴统一', 'Wu falls; Jin reunifies'), 38, { x: 42, y: -86 }, { x: 58, y: -96 })],
      highlightCapitals: ['luoyang', 'chengdu', 'jianye'],
      relatedFigures: ['emperor-wu-jin', 'zhuge-liang', 'sun-quan'],
      relatedComics: [],
    },
  ],
  unifiedLabel: (() => { const [x, y] = project(113.55, 29.85); return { x, y }; })(),
};

const tangPlaces = {
  fanyang: xy(116.40, 39.90),
  luoyang: xy(112.45, 34.62),
  tongguan: xy(110.24, 34.55),
  changan: xy(108.94, 34.26),
  chengdu: xy(104.07, 30.67),
  suiyang: xy(115.65, 34.39),
  lingwu: xy(106.33, 38.10),
  caizhou: xy(114.36, 33.00),
};

const anLushan = {
  id: 'an-lushan-rebellion',
  grade: 's1',
  topicId: 'an-lushan-tang-decline',
  periodId: 'sui-tang',
  baseMapId: 'china-warring-states',
  homeFactionId: 'tang',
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
    territory('hebei', 'tang', null, [
      [112.55, 38.55], [114.55, 40.55], [116.55, 40.15], [118.15, 41.85], [119.85, 41.75], [121.55, 41.35], [123.15, 40.55], [123.85, 39.55], [123.55, 38.55], [122.45, 38.05], [121.15, 38.02], [118.55, 38.55], [116.15, 37.55], [114.15, 37.15], [112.55, 38.55],
    ], [117.55, 39.35], loc('范陽在今天北京一帶。安祿山兼任范陽等三鎮節度使。亂後河北三鎮割據。', '范阳在今天北京一带。安禄山兼任范阳等三镇节度使。乱后河北三镇割据。', 'Fanyang lay near modern Beijing. An Lushan held Fanyang and two other commands. After the rebellion, three Hebei fanzhen remained autonomous.')),
    territory('heluo', 'tang', null, [
      [110.55, 34.85], [111.55, 36.15], [113.55, 36.35], [115.15, 35.55], [115.55, 34.15], [114.55, 33.35], [112.55, 33.25], [110.85, 33.75], [110.55, 34.85],
    ], [112.15, 35.95], loc('洛陽是東都。叛軍先取洛陽，再西向潼關。', '洛阳是东都。叛军先取洛阳，再西向潼关。', 'Luoyang was the eastern capital. The rebels took it first, then moved west toward Tong Pass.')),
    territory('guanzhong', 'tang', null, [
      [106.55, 35.55], [107.85, 35.85], [109.15, 35.55], [110.55, 34.85], [110.85, 33.75], [109.55, 33.15], [108.15, 33.35], [106.85, 34.15], [106.55, 35.55],
    ], [107.25, 35.15], loc('長安是西京。潼關失守後，長安失去東面屏障。', '长安是西京。潼关失守后，长安失去东面屏障。', 'Chang’an was the western capital. After Tong Pass fell, Chang’an lost its eastern shield.')),
    territory('northwest', 'tang', null, [
      [104.05, 37.55], [105.15, 39.15], [106.55, 40.15], [108.05, 40.55], [109.35, 40.45], [110.55, 40.65], [112.55, 38.55], [110.55, 36.55], [109.15, 35.55], [107.85, 35.85], [106.55, 35.55], [105.15, 35.15], [103.72, 35.55], [104.05, 37.55],
    ], [108.85, 39.55], loc('靈武在西北。756 年太子李亨在此即位為唐肅宗。', '灵武在西北。756 年太子李亨在此即位为唐肃宗。', 'Lingwu lay in the northwest. In 756 the crown prince Li Heng became Emperor Suzong there.')),
    territory('bashu', 'tang', null, [
      [103.42, 31.55], [104.55, 32.85], [106.15, 33.15], [107.55, 32.55], [108.15, 33.35], [108.85, 30.55], [107.95, 28.45], [106.85, 28.15], [105.45, 28.25], [104.25, 28.75], [103.55, 29.95], [103.42, 31.55],
    ], [104.85, 30.85], loc('玄宗逃離長安後西奔成都。', '玄宗逃离长安后西奔成都。', 'Xuanzong fled Chang’an and went west to Chengdu.')),
    territory('jianghuai', 'tang', null, [
      [115.55, 34.15], [116.55, 34.85], [118.15, 34.55], [120.55, 33.55], [122.35, 32.15], [123.05, 30.35], [122.25, 27.35], [120.85, 26.75], [118.85, 26.55], [116.55, 26.65], [114.55, 27.55], [114.15, 29.55], [114.55, 31.55], [115.15, 33.15], [115.55, 34.15],
    ], [118.55, 31.15], loc('江淮財賦與漕運是唐廷重要補給。張巡守睢陽，牽制叛軍南下。', '江淮财赋与漕运是唐廷重要补给。张巡守睢阳，牵制叛军南下。', 'Jiang-Huai taxes and canal transport supplied the Tang court. Zhang Xun’s defence of Suiyang blocked a rebel push south.')),
    territory('huaixi', 'tang', null, [
      [112.55, 33.25], [114.55, 33.35], [115.15, 33.15], [114.55, 31.55], [112.55, 31.15], [110.85, 31.55], [110.85, 33.75], [112.55, 33.25],
    ], [113.35, 32.35], loc('蔡州是淮西節度使治所。817 年李愬雪夜入蔡州。', '蔡州是淮西节度使治所。817 年李愬雪夜入蔡州。', 'Caizhou was the Huaixi governor’s seat. In 817 Li Su entered the city on a snowy night.')),
  ],
  capitals: [
    capital('fanyang', 'yan', loc('范陽', '范阳', 'Fanyang'), 116.40, 39.90, { dx: -16, dy: 20 }, { dx: -18, dy: 22 }, loc('安祿山於范陽起兵。范陽在今天北京一帶。', '安禄山于范阳起兵。范阳在今天北京一带。', 'An Lushan rose at Fanyang, near modern Beijing.')),
    capital('luoyang', 'tang', loc('洛陽', '洛阳', 'Luoyang'), 112.45, 34.62, { dx: 16, dy: -16 }, { dx: 18, dy: -18 }, loc('叛軍迅速渡河攻陷東都洛陽。', '叛军迅速渡河攻陷东都洛阳。', 'The rebels crossed the river and quickly took the eastern capital Luoyang.')),
    capital('tongguan', 'tang', loc('潼關', '潼关', 'Tong Pass'), 110.24, 34.55, { dx: -14, dy: -20 }, { dx: -16, dy: -22 }, loc('潼關夾在黃河與山地之間，扼守進入關中的要道。', '潼关夹在黄河与山地之间，扼守进入关中的要道。', 'Tong Pass stood between the Yellow River and the mountains, guarding the road into Guanzhong.')),
    capital('changan', 'tang', loc('長安', '长安', 'Chang’an'), 108.94, 34.26, { dx: -16, dy: -20 }, { dx: -18, dy: -22 }, loc('756 年叛軍入長安，玄宗西奔。', '756 年叛军入长安，玄宗西奔。', 'In 756 the rebels entered Chang’an and Xuanzong fled west.')),
    capital('chengdu', 'tang', loc('成都', '成都', 'Chengdu'), 104.07, 30.67, { dx: 16, dy: -14 }, { dx: 18, dy: -16 }, loc('玄宗幸蜀，抵達成都。', '玄宗幸蜀，抵达成都。', 'Xuanzong reached Chengdu in Shu.')),
    capital('suiyang', 'tang', loc('睢陽', '睢阳', 'Suiyang'), 115.65, 34.39, { dx: 16, dy: 20 }, { dx: 18, dy: -18 }, loc('張巡死守睢陽，保全江淮財賦與漕運。', '张巡死守睢阳，保全江淮财赋与漕运。', 'Zhang Xun held Suiyang and protected Jiang-Huai revenue and canal transport.')),
    capital('lingwu', 'tang', loc('靈武', '灵武', 'Lingwu'), 106.33, 38.10, { dx: -16, dy: 20 }, { dx: -18, dy: 22 }, loc('太子李亨於靈武即位，是為唐肅宗。', '太子李亨于灵武即位，是为唐肃宗。', 'Crown prince Li Heng took the throne at Lingwu as Emperor Suzong.')),
    capital('caizhou', 'fanzhen', loc('蔡州', '蔡州', 'Caizhou'), 114.36, 33.00, { dx: -16, dy: 22 }, { dx: -18, dy: 24 }, loc('817 年李愬雪夜入蔡州，擒吳元濟。', '817 年李愬雪夜入蔡州，擒吴元济。', 'In 817 Li Su entered Caizhou on a snowy night and captured Wu Yuanji.')),
  ],
  phases: [
    {
      id: 'fanyang-luoyang',
      year: 755,
      yearLabel: loc('755 年冬', '755 年冬', 'Winter 755'),
      fallen: null,
      label: loc('范陽起兵、南下破洛陽', '范阳起兵、南下破洛阳', 'Rising at Fanyang and the fall of Luoyang'),
      summary: loc('身兼范陽、平盧、河東三鎮節度使的安祿山於范陽起兵，迅速渡黃河攻陷東都洛陽。', '身兼范阳、平卢、河东三镇节度使的安禄山于范阳起兵，迅速渡黄河攻陷东都洛阳。', 'An Lushan, who held the Fanyang, Pinglu and Hedong commands, rose at Fanyang, crossed the Yellow River and quickly took the eastern capital Luoyang.'),
      keyTakeaway: loc('邊鎮精兵一旦內向，洛陽首當其衝。', '边镇精兵一旦内向，洛阳首当其冲。', 'Once frontier veterans turned inward, Luoyang was the first capital in their path.'),
      ownership: { hebei: 'yan', heluo: 'yan', guanzhong: 'tang', northwest: 'tang', bashu: 'tang', jianghuai: 'tang', huaixi: 'tang' },
      arrows: [makeArrow('fanyang-luoyang', tangPlaces.fanyang, tangPlaces.luoyang, loc('南下洛陽', '南下洛阳', 'South to Luoyang'), 36, { x: 52, y: 18 }, { x: 108, y: 8 })],
      highlightCapitals: ['fanyang', 'luoyang'],
      relatedFigures: ['an-lushan', 'tang-xuanzong'],
      relatedComics: [],
    },
    {
      id: 'tongguan-changan',
      year: 756,
      yearLabel: loc('756 年夏', '756 年夏', 'Summer 756'),
      fallen: null,
      label: loc('潼關失守與玄宗幸蜀', '潼关失守与玄宗幸蜀', 'Tong Pass falls and Xuanzong flees to Shu'),
      summary: loc('756 年守潼關的哥舒翰奉命出關迎戰，兵敗後叛軍入長安。玄宗西奔成都，途經馬嵬驛。太子李亨於靈武即位為唐肅宗。', '756 年守潼关的哥舒翰奉命出关迎战，兵败后叛军入长安。玄宗西奔成都，途经马嵬驿。太子李亨于灵武即位为唐肃宗。', 'In 756 Geshu Han was ordered out of Tong Pass and defeated. The rebels entered Chang’an. Xuanzong fled west to Chengdu by way of Mawei. Crown prince Li Heng became Emperor Suzong at Lingwu.'),
      keyTakeaway: loc('潼關一失，長安便失去東面屏障；朝廷同時出現西奔與靈武即位兩條路線。', '潼关一失，长安便失去东面屏障；朝廷同时出现西奔与灵武即位两条路线。', 'Once Tong Pass fell, Chang’an lost its eastern shield. The court split between the flight to Shu and Suzong’s accession at Lingwu.'),
      ownership: { hebei: 'yan', heluo: 'yan', guanzhong: 'yan', northwest: 'tang', bashu: 'tang', jianghuai: 'tang', huaixi: 'tang' },
      arrows: [makeArrow('luoyang-changan', tangPlaces.luoyang, tangPlaces.changan, loc('破潼關入長安', '破潼关入长安', 'Through Tong Pass to Chang’an'), 22, { x: -8, y: 36 }, { x: -12, y: 42 })],
      highlightCapitals: ['tongguan', 'changan', 'chengdu', 'lingwu'],
      relatedFigures: ['tang-xuanzong', 'an-lushan'],
      relatedComics: [],
    },
    {
      id: 'suiyang',
      year: 757,
      yearLabel: loc('757 年', '757 年', '757'),
      fallen: null,
      label: loc('睢陽保衛戰守住江淮', '睢阳保卫战守住江淮', 'Suiyang holds the Jiang-Huai line'),
      summary: loc('張巡死守睢陽，牽制叛軍十個月，保全東南江淮財賦與漕運命脈。', '张巡死守睢阳，牵制叛军十个月，保全东南江淮财赋与漕运命脉。', 'Zhang Xun held Suiyang, tying the rebels down for ten months and protecting Jiang-Huai taxes and canal transport in the southeast.'),
      keyTakeaway: loc('守住江淮，唐廷才保有平亂所需的東南補給。', '守住江淮，唐廷才保有平乱所需的东南补给。', 'Holding Jiang-Huai kept the southeastern supplies the court needed to continue the war.'),
      ownership: { hebei: 'yan', heluo: 'yan', guanzhong: 'yan', northwest: 'tang', bashu: 'tang', jianghuai: 'tang', huaixi: 'tang' },
      arrows: [makeArrow('rebels-suiyang', tangPlaces.luoyang, tangPlaces.suiyang, loc('進逼睢陽', '进逼睢阳', 'Advance on Suiyang'), 20, { x: 8, y: -28 }, { x: -48, y: 42 })],
      highlightCapitals: ['suiyang'],
      relatedFigures: ['zhang-xun'],
      relatedComics: [],
    },
    {
      id: 'recover-capitals',
      year: 757,
      yearLabel: loc('757–763 年', '757–763 年', '757–763'),
      fallen: 'yan',
      label: loc('收復兩京與河朔三鎮割據', '收复两京与河朔三镇割据', 'Capitals recovered; Hebei fanzhen remain'),
      summary: loc('郭子儀等借回紇兵收復長安、洛陽。763 年平亂，但朝廷姑息降將，形成河朔三鎮等藩鎮割據。', '郭子仪等借回纥兵收复长安、洛阳。763 年平乱，但朝廷姑息降将，形成河朔三镇等藩镇割据。', 'Guo Ziyi and other generals recovered Chang’an and Luoyang with Uyghur help. The war ended in 763, but the court left surrendered commanders in place, and fanzhen such as the three Hebei commands remained autonomous.'),
      keyTakeaway: loc('收復兩京不等於恢復中央對地方軍隊與賦稅的控制。', '收复两京不等于恢复中央对地方军队与赋税的控制。', 'Recovering the capitals did not restore central control of regional armies and taxes.'),
      ownership: { hebei: 'fanzhen', heluo: 'tang', guanzhong: 'tang', northwest: 'tang', bashu: 'tang', jianghuai: 'tang', huaixi: 'fanzhen' },
      arrows: [makeArrow('recover-changan', tangPlaces.lingwu, tangPlaces.changan, loc('收復長安', '收复长安', 'Recover Chang’an'), 24, { x: 42, y: 18 }, { x: 56, y: 22 })],
      highlightCapitals: ['changan', 'luoyang', 'fanyang'],
      relatedFigures: ['guo-ziyi'],
      relatedComics: [],
    },
    {
      id: 'late-tang',
      year: 907,
      yearLabel: loc('817–907 年', '817–907 年', '817–907'),
      fallen: 'tang',
      label: loc('元和中興、黃巢民變與唐亡', '元和中兴、黄巢民变与唐亡', 'Yuanhe revival, Huang Chao, and the fall of Tang'),
      summary: loc('唐憲宗時李愬雪夜入蔡州，朝廷短暫振作。其後藩鎮與宦官交困。875–884 年黃巢起義重創唐室。907 年朱溫篡唐。', '唐宪宗时李愬雪夜入蔡州，朝廷短暂振作。其后藩镇与宦官交困。875–884 年黄巢起义重创唐室。907 年朱温篡唐。', 'Under Emperor Xianzong, Li Su entered Caizhou on a snowy night and the court briefly recovered. Fanzhen and eunuchs then continued to weaken it. Huang Chao’s rising of 875–884 struck Tang hard. In 907 Zhu Wen replaced the dynasty.'),
      keyTakeaway: loc('一場勝仗可以收回蔡州，卻難以長期接管各地兵權與財政。', '一场胜仗可以收回蔡州，却难以长期接管各地兵权与财政。', 'A single victory could recover Caizhou, but lasting control of regional armies and revenue remained out of reach.'),
      ownership: { hebei: 'fanzhen', heluo: 'tang', guanzhong: 'tang', northwest: 'tang', bashu: 'tang', jianghuai: 'tang', huaixi: 'tang' },
      arrows: [makeArrow('li-su-caizhou', tangPlaces.luoyang, tangPlaces.caizhou, loc('雪夜入蔡州', '雪夜入蔡州', 'Snowy night into Caizhou'), 28, { x: 48, y: 8 }, { x: -8, y: -28 })],
      highlightCapitals: ['caizhou', 'changan'],
      relatedFigures: ['li-su', 'huang-chao'],
      relatedComics: [],
    },
  ],
  unifiedLabel: (() => { const [x, y] = project(114.85, 31.55); return { x, y }; })(),
};

function writeSim(sim) {
  const path = join(OUT_DIR, `${sim.id}.json`);
  writeFileSync(path, `${JSON.stringify(sim, null, 2)}\n`);
  console.log('Wrote', path);
  for (const capital of sim.capitals) {
    console.log(`  ${capital.id} ${capital.lon},${capital.lat} -> ${capital.x},${capital.y}`);
  }
}

writeSim(chuHan);
writeSim(threeKingdoms);
writeSim(anLushan);
