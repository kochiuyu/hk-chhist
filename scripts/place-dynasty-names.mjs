/**
 * Derive 14 dynasty-specific place names from the 8 syllabus-unit periodNames
 * plus each place's timeline, then attach curated dynasty capitals and key cities.
 *
 * Usage: node scripts/place-dynasty-names.mjs
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DYNASTY_FILTERS = [
  'xia-shang-zhou',
  'qin',
  'han',
  'three-kingdoms',
  'jin-nb',
  'sui',
  'tang',
  'northern-song',
  'southern-song',
  'yuan',
  'ming',
  'qing',
  'roc',
  'prc',
];

export const DYNASTY_TO_PERIOD = {
  'xia-shang-zhou': 'prehistoric-xia-shang-zhou',
  qin: 'qin-han',
  han: 'qin-han',
  'three-kingdoms': 'three-kingdoms-jin-nb',
  'jin-nb': 'three-kingdoms-jin-nb',
  sui: 'sui-tang',
  tang: 'sui-tang',
  'northern-song': 'song-yuan',
  'southern-song': 'song-yuan',
  yuan: 'song-yuan',
  ming: 'ming',
  qing: 'qing',
  roc: 's3',
  prc: 's3',
};

const L = (zhHK, zhCN, en) => ({ 'zh-HK': zhHK, 'zh-CN': zhCN, en });

export const DYNASTY_KEY_PLACES = {
  'xia-shang-zhou': {
    capitals: ['yinxu', 'xian', 'luoyang'],
    keyCities: ['chaoge', 'qufu', 'linzi', 'handan', 'xinzheng', 'shangqiu', 'sanxingdui', 'liangzhu', 'hemudu', 'jingzhou', 'chengdu', 'wuwei', 'hanzhong', 'nanyang', 'suzhou'],
  },
  qin: {
    capitals: ['xianyang'],
    keyCities: ['xian', 'luoyang', 'lingqu', 'hangu', 'chengdu', 'guangzhou', 'shaoxing', 'handan', 'linzi', 'jingzhou', 'hanzhong', 'datong', 'liaoyang', 'langzhong', 'kuqa'],
  },
  han: {
    capitals: ['xian', 'luoyang'],
    keyCities: ['dunhuang', 'wuwei', 'zhangye', 'jiuquan', 'yangguan', 'yumen', 'guangzhou', 'chengdu', 'nanjing', 'beijing', 'kashgar', 'turpan', 'hanzhong', 'xuzhou', 'liaoyang'],
  },
  'three-kingdoms': {
    capitals: ['luoyang', 'chengdu', 'nanjing'],
    keyCities: ['xuchang', 'yecheng', 'chibi', 'guandu', 'hanzhong', 'jingzhou', 'xiangyang', 'hefei', 'baidicheng', 'xian', 'wuhan', 'yichang', 'jian-jx', 'changsha'],
  },
  'jin-nb': {
    capitals: ['nanjing', 'datong', 'luoyang'],
    keyCities: ['yecheng', 'xian', 'chengdu', 'feishui', 'jingzhou', 'yangzhou', 'guangzhou', 'taiyuan', 'xiangyang', 'hefei', 'hanzhong', 'wuhan', 'jiujiang', 'anqing'],
  },
  sui: {
    capitals: ['xian'],
    keyCities: ['luoyang', 'yangzhou', 'nanjing', 'beijing', 'kaifeng', 'hangzhou', 'guangzhou', 'chengdu', 'datong', 'xiangyang', 'taiyuan', 'zhangye', 'dunhuang', 'jiujiang'],
  },
  tang: {
    capitals: ['xian', 'luoyang'],
    keyCities: ['yangzhou', 'guangzhou', 'tuenmun', 'dunhuang', 'chengdu', 'nanjing', 'beijing', 'kashgar', 'turpan', 'lhasa', 'quanzhou', 'ningbo', 'hongkong', 'yangguan', 'wuwei'],
  },
  'northern-song': {
    capitals: ['kaifeng'],
    keyCities: ['luoyang', 'hangzhou', 'nanjing', 'beijing', 'guangzhou', 'chengdu', 'yangzhou', 'quanzhou', 'ningbo', 'taiyuan', 'yanan', 'xiangyang', 'suzhou', 'xian'],
  },
  'southern-song': {
    capitals: ['hangzhou'],
    keyCities: ['nanjing', 'xiangyang', 'quanzhou', 'yashan', 'ningbo', 'fuzhou', 'guangzhou', 'chengdu', 'chongqing', 'yangzhou', 'suzhou', 'hongkong', 'wenzhou', 'shaoxing'],
  },
  yuan: {
    capitals: ['beijing', 'xanadu'],
    keyCities: ['hangzhou', 'quanzhou', 'nanjing', 'guangzhou', 'chengdu', 'yangzhou', 'lhasa', 'kunming', 'ningbo', 'kaifeng', 'xian', 'shanghai', 'dali', 'karakorum'],
  },
  ming: {
    capitals: ['nanjing', 'beijing'],
    keyCities: ['xian', 'hangzhou', 'guangzhou', 'chengdu', 'kaifeng', 'macau', 'ningbo', 'quanzhou', 'shenyang', 'datong', 'jiayuguan', 'shanhaiguan', 'taipei', 'hongkong'],
  },
  qing: {
    capitals: ['beijing', 'shenyang'],
    keyCities: ['nanjing', 'guangzhou', 'hangzhou', 'chengdu', 'xian', 'shanghai', 'tianjin', 'humen', 'hongkong', 'taipei', 'lhasa', 'urumqi', 'chengde', 'macau', 'harbin'],
  },
  roc: {
    capitals: ['nanjing', 'chongqing'],
    keyCities: ['beijing', 'shanghai', 'yanan', 'hongkong', 'guangzhou', 'wuhan', 'xian', 'chengdu', 'taipei', 'shenyang', 'changsha', 'kunming', 'luding', 'zunyi', 'xibaipo'],
  },
  prc: {
    capitals: ['beijing'],
    keyCities: ['shanghai', 'nanjing', 'guangzhou', 'hongkong', 'chengdu', 'xian', 'wuhan', 'chongqing', 'taipei', 'lhasa', 'urumqi', 'harbin', 'shenzhen', 'macau', 'xibaipo'],
  },
};

/** Explicit dynasty names taken from timelines, gazetteers, and the task examples. */
export const DYNASTY_NAME_OVERRIDES = {
  xian: {
    'xia-shang-zhou': L('鎬京', '镐京', 'Haojing'),
    qin: L('咸陽渭南', '咸阳渭南', 'Weinan beside Xianyang'),
    han: L('長安', '长安', 'Chang’an'),
    'three-kingdoms': L('長安', '长安', 'Chang’an'),
    'jin-nb': L('長安', '长安', 'Chang’an'),
    sui: L('大興', '大兴', 'Daxing'),
    tang: L('長安', '长安', 'Chang’an'),
    'northern-song': L('京兆', '京兆', 'Jingzhao'),
    'southern-song': L('京兆', '京兆', 'Jingzhao'),
    yuan: L('京兆', '京兆', 'Jingzhao'),
    ming: L('西安', '西安', 'Xi’an'),
    qing: L('西安', '西安', 'Xi’an'),
    roc: L('西安', '西安', 'Xi’an'),
    prc: L('西安', '西安', 'Xi’an'),
  },
  xianyang: {
    qin: L('咸陽', '咸阳', 'Xianyang'),
  },
  beijing: {
    'xia-shang-zhou': L('薊', '蓟', 'Ji'),
    qin: L('薊', '蓟', 'Ji'),
    han: L('幽州', '幽州', 'Youzhou'),
    'three-kingdoms': L('薊', '蓟', 'Ji'),
    'jin-nb': L('幽州', '幽州', 'Youzhou'),
    sui: L('涿郡', '涿郡', 'Zhuojun'),
    tang: L('幽州', '幽州', 'Youzhou'),
    'northern-song': L('幽州（遼南京）', '幽州（辽南京）', 'Youzhou (Liao Nanjing)'),
    'southern-song': L('燕京（金中都）', '燕京（金中都）', 'Yanjing (Jin Zhongdu)'),
    yuan: L('大都', '大都', 'Dadu'),
    ming: L('北京', '北京', 'Beijing'),
    qing: L('北京', '北京', 'Beijing'),
    roc: L('北平', '北平', 'Beiping'),
    prc: L('北京', '北京', 'Beijing'),
  },
  nanjing: {
    'xia-shang-zhou': L('金陵', '金陵', 'Jinling'),
    qin: L('秣陵', '秣陵', 'Moling'),
    han: L('秣陵', '秣陵', 'Moling'),
    'three-kingdoms': L('建業', '建业', 'Jianye'),
    'jin-nb': L('建康', '建康', 'Jiankang'),
    sui: L('江寧', '江宁', 'Jiangning'),
    tang: L('江寧', '江宁', 'Jiangning'),
    'northern-song': L('江寧', '江宁', 'Jiangning'),
    'southern-song': L('建康', '建康', 'Jiankang'),
    yuan: L('建康', '建康', 'Jiankang'),
    ming: L('應天（南京）', '应天（南京）', 'Yingtian (Nanjing)'),
    qing: L('江寧', '江宁', 'Jiangning'),
    roc: L('南京', '南京', 'Nanjing'),
    prc: L('南京', '南京', 'Nanjing'),
  },
  kaifeng: {
    'xia-shang-zhou': L('大梁', '大梁', 'Daliang'),
    qin: L('浚儀', '浚仪', 'Junyi'),
    han: L('浚儀', '浚仪', 'Junyi'),
    'three-kingdoms': L('浚儀', '浚仪', 'Junyi'),
    'jin-nb': L('浚儀', '浚仪', 'Junyi'),
    sui: L('汴州', '汴州', 'Bianzhou'),
    tang: L('汴州', '汴州', 'Bianzhou'),
    'northern-song': L('東京（汴京）', '东京（汴京）', 'Dongjing (Bianjing)'),
    'southern-song': L('汴京', '汴京', 'Bianjing'),
    yuan: L('開封', '开封', 'Kaifeng'),
    ming: L('開封', '开封', 'Kaifeng'),
    qing: L('開封', '开封', 'Kaifeng'),
    roc: L('開封', '开封', 'Kaifeng'),
    prc: L('開封', '开封', 'Kaifeng'),
  },
  hangzhou: {
    qin: L('錢唐', '钱唐', 'Qiantang'),
    han: L('錢唐', '钱唐', 'Qiantang'),
    'three-kingdoms': L('錢唐', '钱唐', 'Qiantang'),
    'jin-nb': L('錢唐', '钱唐', 'Qiantang'),
    sui: L('杭州', '杭州', 'Hangzhou'),
    tang: L('杭州', '杭州', 'Hangzhou'),
    'northern-song': L('杭州', '杭州', 'Hangzhou'),
    'southern-song': L('臨安', '临安', 'Lin’an'),
    yuan: L('杭州', '杭州', 'Hangzhou'),
    ming: L('杭州', '杭州', 'Hangzhou'),
    qing: L('杭州', '杭州', 'Hangzhou'),
    roc: L('杭州', '杭州', 'Hangzhou'),
    prc: L('杭州', '杭州', 'Hangzhou'),
  },
  luoyang: {
    'xia-shang-zhou': L('洛邑', '洛邑', 'Luoyi'),
    qin: L('洛陽', '洛阳', 'Luoyang'),
    han: L('洛陽', '洛阳', 'Luoyang'),
    'three-kingdoms': L('洛陽', '洛阳', 'Luoyang'),
    'jin-nb': L('洛陽', '洛阳', 'Luoyang'),
    sui: L('洛陽（東都）', '洛阳（东都）', 'Luoyang (Eastern Capital)'),
    tang: L('洛陽（東都）', '洛阳（东都）', 'Luoyang (Eastern Capital)'),
    'northern-song': L('洛陽', '洛阳', 'Luoyang'),
    'southern-song': L('洛陽', '洛阳', 'Luoyang'),
    yuan: L('洛陽', '洛阳', 'Luoyang'),
    ming: L('洛陽', '洛阳', 'Luoyang'),
    qing: L('洛陽', '洛阳', 'Luoyang'),
    roc: L('洛陽', '洛阳', 'Luoyang'),
    prc: L('洛陽', '洛阳', 'Luoyang'),
  },
  guangzhou: {
    'xia-shang-zhou': L('嶺南', '岭南', 'Lingnan'),
    qin: L('番禺', '番禺', 'Panyu'),
    han: L('番禺', '番禺', 'Panyu'),
    'three-kingdoms': L('廣州', '广州', 'Guangzhou'),
    'jin-nb': L('廣州', '广州', 'Guangzhou'),
    sui: L('廣州（南海）', '广州（南海）', 'Guangzhou (Nanhai)'),
    tang: L('廣州（南海）', '广州（南海）', 'Guangzhou (Nanhai)'),
    'northern-song': L('廣州', '广州', 'Guangzhou'),
    'southern-song': L('廣州', '广州', 'Guangzhou'),
    yuan: L('廣州', '广州', 'Guangzhou'),
    ming: L('廣州', '广州', 'Guangzhou'),
    qing: L('廣州', '广州', 'Guangzhou'),
    roc: L('廣州', '广州', 'Guangzhou'),
    prc: L('廣州', '广州', 'Guangzhou'),
  },
  hongkong: {
    'xia-shang-zhou': L('香港一帶', '香港一带', 'Hong Kong area'),
    qin: L('番禺（南海郡）', '番禺（南海郡）', 'Panyu (Nanhai commandery)'),
    han: L('番禺（南海郡）', '番禺（南海郡）', 'Panyu (Nanhai commandery)'),
    'three-kingdoms': L('番禺（南海郡）', '番禺（南海郡）', 'Panyu (Nanhai commandery)'),
    'jin-nb': L('香港一帶', '香港一带', 'Hong Kong area'),
    sui: L('香港一帶', '香港一带', 'Hong Kong area'),
    tang: L('屯門軍鎮', '屯门军镇', 'Tuen Mun garrison'),
    'northern-song': L('屯門', '屯门', 'Tuen Mun'),
    'southern-song': L('官富場（宋皇臺）', '官富场（宋皇台）', 'Guanfu salt field (Sung Wong Toi)'),
    yuan: L('官富場', '官富场', 'Guanfu salt field'),
    ming: L('香港一帶', '香港一带', 'Hong Kong area'),
    qing: L('新安縣／香港', '新安县／香港', 'Xin’an County / Hong Kong'),
    roc: L('香港', '香港', 'Hong Kong'),
    prc: L('香港', '香港', 'Hong Kong'),
  },
  tuenmun: {
    qin: L('番禺（南海郡）', '番禺（南海郡）', 'Panyu (Nanhai commandery)'),
    han: L('番禺（南海郡）', '番禺（南海郡）', 'Panyu (Nanhai commandery)'),
    sui: L('屯門', '屯门', 'Tuen Mun'),
    tang: L('屯門軍鎮', '屯门军镇', 'Tuen Mun garrison'),
    'southern-song': L('屯門', '屯门', 'Tuen Mun'),
    qing: L('新安縣屯門', '新安县屯门', 'Tuen Mun, Xin’an County'),
    roc: L('香港屯門', '香港屯门', 'Tuen Mun, Hong Kong'),
    prc: L('香港屯門', '香港屯门', 'Tuen Mun, Hong Kong'),
  },
  'kowloon-walled-city': {
    qin: L('番禺（南海郡）', '番禺（南海郡）', 'Panyu (Nanhai commandery)'),
    han: L('番禺（南海郡）', '番禺（南海郡）', 'Panyu (Nanhai commandery)'),
    tang: L('屯門軍鎮近域', '屯门军镇近域', 'Near the Tuen Mun garrison'),
    'southern-song': L('官富場', '官富场', 'Guanfu salt field'),
    qing: L('九龍寨城', '九龙寨城', 'Kowloon Walled City'),
    roc: L('九龍城', '九龙城', 'Kowloon City'),
    prc: L('九龍城', '九龙城', 'Kowloon City'),
  },
  yangzhou: {
    han: L('廣陵', '广陵', 'Guangling'),
    sui: L('江都', '江都', 'Jiangdu'),
    tang: L('揚州', '扬州', 'Yangzhou'),
    'northern-song': L('揚州', '扬州', 'Yangzhou'),
    'southern-song': L('揚州', '扬州', 'Yangzhou'),
    yuan: L('揚州', '扬州', 'Yangzhou'),
  },
  chengdu: {
    'xia-shang-zhou': L('蜀', '蜀', 'Shu'),
    qin: L('成都', '成都', 'Chengdu'),
    han: L('成都（益州）', '成都（益州）', 'Chengdu (Yi Province)'),
    'three-kingdoms': L('成都', '成都', 'Chengdu'),
    'jin-nb': L('成都', '成都', 'Chengdu'),
    sui: L('成都（益州）', '成都（益州）', 'Chengdu (Yizhou)'),
    tang: L('成都（益州）', '成都（益州）', 'Chengdu (Yizhou)'),
  },
  datong: {
    qin: L('平城', '平城', 'Pingcheng'),
    han: L('平城', '平城', 'Pingcheng'),
    'three-kingdoms': L('平城', '平城', 'Pingcheng'),
    'jin-nb': L('平城', '平城', 'Pingcheng'),
    sui: L('雲州', '云州', 'Yunzhou'),
    tang: L('雲州', '云州', 'Yunzhou'),
    'northern-song': L('大同', '大同', 'Datong'),
    'southern-song': L('大同', '大同', 'Datong'),
    yuan: L('大同', '大同', 'Datong'),
  },
  shenyang: {
    ming: L('瀋陽', '沈阳', 'Shenyang'),
    qing: L('盛京', '盛京', 'Shengjing'),
    roc: L('瀋陽', '沈阳', 'Shenyang'),
    prc: L('瀋陽', '沈阳', 'Shenyang'),
  },
  chongqing: {
    'southern-song': L('重慶', '重庆', 'Chongqing'),
    roc: L('陪都重慶', '陪都重庆', ' wartime capital Chongqing'.trim()),
    prc: L('重慶', '重庆', 'Chongqing'),
  },
  taipei: {
    qing: L('臺北', '台北', 'Taipei'),
    roc: L('臺北', '台北', 'Taipei'),
    prc: L('臺北', '台北', 'Taipei'),
  },
  quanzhou: {
    tang: L('泉州', '泉州', 'Quanzhou'),
    'northern-song': L('泉州（刺桐）', '泉州（刺桐）', 'Quanzhou (Citong)'),
    'southern-song': L('泉州（刺桐）', '泉州（刺桐）', 'Quanzhou (Citong)'),
    yuan: L('泉州（刺桐）', '泉州（刺桐）', 'Quanzhou (Citong)'),
  },
  dunhuang: {
    han: L('敦煌', '敦煌', 'Dunhuang'),
    sui: L('敦煌', '敦煌', 'Dunhuang'),
    tang: L('沙州', '沙州', 'Shazhou'),
    'northern-song': L('沙州', '沙州', 'Shazhou'),
    yuan: L('沙州', '沙州', 'Shazhou'),
    qing: L('敦煌', '敦煌', 'Dunhuang'),
  },
  xanadu: {
    yuan: L('上都', '上都', 'Shangdu'),
    ming: L('開平衛', '开平卫', 'Kaiping Guard'),
  },
  shanghai: {
    'northern-song': L('上海鎮', '上海镇', 'Shanghai town'),
    'southern-song': L('上海鎮', '上海镇', 'Shanghai town'),
    yuan: L('上海鎮', '上海镇', 'Shanghai town'),
    roc: L('上海', '上海', 'Shanghai'),
    prc: L('上海', '上海', 'Shanghai'),
  },
  yanan: {
    'northern-song': L('延安', '延安', 'Yan’an'),
    roc: L('延安', '延安', 'Yan’an'),
  },
  xiangyang: {
    'three-kingdoms': L('襄陽', '襄阳', 'Xiangyang'),
    'southern-song': L('襄陽', '襄阳', 'Xiangyang'),
  },
};

// Fix accidental leading space in Chongqing ROC English label.
DYNASTY_NAME_OVERRIDES.chongqing.roc.en = 'Wartime capital Chongqing';

const SKIP_LABEL = /^(今|現代|近代考古)$/;

function locCopy(value) {
  return { 'zh-HK': value['zh-HK'], 'zh-CN': value['zh-CN'], en: value.en };
}

function splitSlash(text) {
  return String(text || '').split(/[／/]/).map((part) => part.trim()).filter(Boolean);
}

function hasSlash(value) {
  return /[／/]/.test(value?.['zh-HK'] || '') || / \/ /.test(value?.en || '');
}

function pickSlashPart(value, index) {
  if (!value) return value;
  const zhHK = splitSlash(value['zh-HK']);
  const zhCN = splitSlash(value['zh-CN']);
  const en = String(value.en || '').split(/\s+\/\s+/).map((part) => part.trim()).filter(Boolean);
  const i = Math.min(index, Math.max(0, zhHK.length - 1));
  return {
    'zh-HK': zhHK[i] || value['zh-HK'],
    'zh-CN': zhCN[Math.min(index, Math.max(0, zhCN.length - 1))] || zhCN[i] || value['zh-CN'],
    en: en[Math.min(index, Math.max(0, en.length - 1))] || en[i] || value.en,
  };
}

function firstCleanName(value) {
  if (!value) return value;
  if (!hasSlash(value)) return locCopy(value);
  return pickSlashPart(value, 0);
}

function dynastiesForLabel(label) {
  const text = String(label || '');
  if (!text || SKIP_LABEL.test(text)) return [];
  const hit = new Set();
  const add = (...ids) => ids.forEach((id) => hit.add(id));
  const from = (start) => {
    const index = DYNASTY_FILTERS.indexOf(start);
    if (index >= 0) DYNASTY_FILTERS.slice(index).forEach((id) => hit.add(id));
  };

  if (/以後|以后|之後|之后/.test(text)) {
    if (/三國/.test(text)) from('three-kingdoms');
    else if (/秦漢/.test(text)) from('qin');
    else if (/漢/.test(text)) from('han');
    else if (/魏晉|南北朝|北魏|南朝/.test(text)) from('jin-nb');
    else if (/隋唐/.test(text)) from('sui');
    else if (/隋/.test(text)) from('sui');
    else if (/唐/.test(text)) from('tang');
    else if (/南宋/.test(text)) from('southern-song');
    else if (/北宋/.test(text)) from('northern-song');
    else if (/宋/.test(text)) from('yuan');
    else if (/元/.test(text)) from('yuan');
    else if (/明/.test(text)) from('ming');
    else if (/清/.test(text)) from('qing');
    else if (/民國|民初/.test(text)) from('roc');
    return [...hit];
  }

  if (/新石器|舊石器|傳說|先秦|夏|商|周|春秋|戰國|先周|兩周|商周|古蜀|龍山|紅山|青銅|禹貢|古代巴|新石器/.test(text)
    && !/秦|漢|三國|晉|隋|唐|宋|元|明|清|民國/.test(text.replace(/戰國秦/, ''))) {
    add('xia-shang-zhou');
  }
  if (/戰國秦|秦帝國|秦末|秦漢之際|^秦$|秦漢/.test(text) || text === '221') add('qin');
  if (/秦漢|西漢|東漢|漢代|漢武帝|漢西域|漢晉|^漢$|漢唐/.test(text)) add('han');
  if (/三國|蜀漢|曹魏|三國吳|三國兩晉/.test(text) || text === '222' || text === '229') add('three-kingdoms');
  if (/東晉|南朝|北魏|十六國|魏晉|南北朝|曹魏東魏北齊|漢晉/.test(text)) add('jin-nb');
  if (/^隋|隋唐|隋大業|617/.test(text)) add('sui');
  if (/^唐|唐代|唐開元|晚唐|唐吐蕃|隋唐|唐宋|漢唐|魏晉至唐|北魏至唐|西秦至唐/.test(text)) add('tang');
  if (/北宋|五代北宋|兩宋|^宋$|宋代|宋元|唐宋|遼|金|西夏|北宋慶曆|北宋皇祐/.test(text)) add('northern-song');
  if (/南宋|兩宋|^宋$|宋代|宋元|宋末|南宋淳熙|南宋末/.test(text)) add('southern-song');
  if (/^元|元代|蒙古|宋元|元明|元明清|西夏至元|1206|金元/.test(text)) add('yuan');
  if (/^明|明代|明初|明洪武|明永樂|明嘉靖|明隆慶|明萬曆|明天啟|明鄭|明末|明清|元明|元明清|金元明清/.test(text)) add('ming');
  if (/^清|清代|清末|清初|晚清|清光緒|清康熙|清雍正|清乾隆|清咸豐|清同治|清順治|清中葉|明清|太平天國|元明清|清末民初|晚清至民國/.test(text)) add('qing');
  if (/民國|抗戰|近代|二十世紀|清末民初|晚清至民國|土地革命|1930|1931|1932|1934|1935|1936|1938|1939|1940|1941|1943|1944|1945|1946|1947|1948|1910|1920|1921|1922|1925|1926|1927|1928|1929|開埠|1898|1899|1894|1897|1890|1884|1885|1870|1872|1875|1876|1860|1861|1866|1858|1840|1841|1842|1835|1904|1893/.test(text)
    && !/1949|1950|1955|1958|1970|1975|1976|1980|1999/.test(text)) {
    add('roc');
  }
  if (/1949|1950|1955|1958|1970|1975|1976|1980|1999|二十世紀中葉/.test(text)) add('prc');
  if (/^宋以後/.test(text)) from('yuan');
  return [...hit];
}

function timelineNameFor(place, dynastyId) {
  let chosen = null;
  let chosenScore = -1;
  for (const step of place.timeline || []) {
    const label = step.dynasty?.['zh-HK'] || '';
    const ids = dynastiesForLabel(label);
    if (!ids.includes(dynastyId)) continue;
    const specific = ids.length === 1 ? 3 : ids.length <= 3 ? 2 : 1;
    const score = specific * 10 + (place.timeline.indexOf(step) + 1);
    if (score >= chosenScore) {
      chosen = step.name;
      chosenScore = score;
    }
  }
  return chosen ? locCopy(chosen) : null;
}

function fallbackPeriodName(place, dynastyId) {
  const periodId = DYNASTY_TO_PERIOD[dynastyId];
  const raw = place.periodNames?.[periodId];
  if (!raw) return locCopy(place.short);
  if (!hasSlash(raw)) return locCopy(raw);

  if (periodId === 'qin-han') return pickSlashPart(raw, dynastyId === 'han' ? 1 : 0);
  if (periodId === 'three-kingdoms-jin-nb') return pickSlashPart(raw, dynastyId === 'jin-nb' ? 1 : 0);
  if (periodId === 'sui-tang') return pickSlashPart(raw, dynastyId === 'tang' ? 1 : 0);
  if (periodId === 's3') return pickSlashPart(raw, dynastyId === 'prc' ? 1 : 0);
  if (periodId === 'song-yuan') {
    if (dynastyId === 'yuan') return pickSlashPart(raw, splitSlash(raw['zh-HK']).length > 1 ? 1 : 0);
    if (dynastyId === 'southern-song') return firstCleanName(raw);
    return firstCleanName(raw);
  }
  if (periodId === 'qing' && dynastyId === 'qing') return pickSlashPart(raw, 0);
  if (periodId === 'ming') return pickSlashPart(raw, 0);
  return firstCleanName(raw);
}

function looksLikeEventName(value) {
  const text = `${value?.['zh-HK'] || ''} ${value?.en || ''}`;
  return /之戰|之战|爭奪|争夺|駐地|驻地|特殊地位|範圍|范围|會師|会师|battle|garrison after/i.test(text);
}

function tidyName(value) {
  if (!value) return value;
  const next = locCopy(value);
  if (hasSlash(next) && next['zh-HK'] !== '新安縣／香港') return firstCleanName(next);
  return next;
}

export function deriveDynastyNames(place) {
  const names = {};
  const overrides = DYNASTY_NAME_OVERRIDES[place.id] || {};
  for (const dynastyId of DYNASTY_FILTERS) {
    if (overrides[dynastyId]) {
      names[dynastyId] = locCopy(overrides[dynastyId]);
      continue;
    }
    const fromTimeline = timelineNameFor(place, dynastyId);
    const fallback = fallbackPeriodName(place, dynastyId);
    let chosen = fromTimeline || fallback;
    if (fromTimeline && looksLikeEventName(fromTimeline) && fallback) chosen = fallback;
    if (fromTimeline && hasSlash(fromTimeline) && fallback && !hasSlash(fallback)) chosen = fallback;
    if (fromTimeline && /旁|故地|範圍|范围|近域/.test(fromTimeline['zh-HK']) && fallback) chosen = fallback;
    names[dynastyId] = tidyName(chosen || fallback || place.short);
  }
  return names;
}

const PERIOD_TO_DYNASTIES = {
  'prehistoric-xia-shang-zhou': ['xia-shang-zhou'],
  'qin-han': ['qin', 'han'],
  'three-kingdoms-jin-nb': ['three-kingdoms', 'jin-nb'],
  'sui-tang': ['sui', 'tang'],
  'song-yuan': ['northern-song', 'southern-song', 'yuan'],
  ming: ['ming'],
  qing: ['qing'],
  'republic-of-china': ['roc'],
  prc: ['prc'],
  's4-1': ['xia-shang-zhou', 'qin'],
  's5-1': ['qing', 'roc'],
  's6-1': ['roc', 'prc'],
  's6-3': ['roc', 'prc'],
  's6-4': ['xia-shang-zhou', 'qin', 'han', 'ming', 'qing'],
  's6-5': ['han', 'tang', 'ming', 'qing'],
};

const SIM_DYNASTY_OVERRIDES = {
  'qin-unification-war': ['qin'],
  'qin-expansion-collapse': ['qin'],
  'chu-han-contention': ['qin', 'han'],
  'han-xiongnu-silk-road': ['han'],
  'zhangqian-banchao-missions': ['han'],
  'warring-states-annexation-shift': ['xia-shang-zhou'],
  'western-zhou-spring-autumn': ['xia-shang-zhou'],
  'neolithic-xia-shang-zhou': ['xia-shang-zhou'],
  's4-enfeoffment-to-commanderies': ['xia-shang-zhou', 'qin'],
  'three-kingdoms-jin': ['three-kingdoms', 'jin-nb'],
  'chibi-feishui-tactical': ['three-kingdoms', 'jin-nb'],
  'north-south-migration-jiangnan': ['jin-nb'],
  'yongjia-feishui-southern-northern': ['jin-nb'],
  'wei-jin-grotto-transmission': ['jin-nb', 'sui', 'tang'],
  'sui-founding-conquest-chen': ['sui'],
  'sui-grand-canal': ['sui', 'tang'],
  'an-lushan-rebellion': ['tang'],
  'tang-cultural-diplomacy-map': ['tang'],
  'tang-empire-maritime-routes': ['tang'],
  'tang-founding-unification-frontier': ['tang'],
  'tang-guangzhou-tuen-mun': ['tang'],
  's4-sui-tang-prosperity-rebellion': ['sui', 'tang'],
  'five-dynasties-song-unification': ['northern-song'],
  'song-liao-jin-mongol': ['northern-song', 'southern-song', 'yuan'],
  'mongol-yuan-eurasia': ['yuan'],
  's4-song-yuan-ming-qing-centralization': ['northern-song', 'southern-song', 'yuan', 'ming', 'qing'],
  'ming-founding-beijing': ['ming'],
  'zheng-he-ming-frontiers': ['ming'],
  'qing-multiethnic-consolidation': ['qing'],
  'late-qing-reforms-network': ['qing'],
  'opium-wars-hong-kong-treaties': ['qing'],
  'xinhai-may-fourth': ['qing', 'roc'],
  'anti-japanese-war-front': ['roc'],
  'kmt-cpc-long-march': ['roc'],
  'civil-war-cross-strait': ['roc', 'prc'],
  'prc-founding-diplomacy-hk': ['prc'],
  'reform-opening-prd-hk': ['prc'],
  's6-three-river-basins-capitals': ['xia-shang-zhou', 'qin', 'han', 'sui', 'tang', 'northern-song', 'southern-song', 'yuan', 'ming', 'qing'],
};

const FORCE_RELEVANT = {
  'xia-shang-zhou': ['yinxu', 'xian', 'luoyang', 'qufu', 'linzi', 'guangzhou', 'chengdu', 'nanjing', 'suzhou', 'chaoge', 'handan', 'xinzheng', 'shangqiu', 'sanxingdui', 'liangzhu', 'hemudu'],
  qin: ['yinxu', 'xian', 'luoyang', 'xianyang', 'qufu', 'linzi', 'guangzhou', 'chengdu', 'nanjing', 'hangzhou', 'suzhou'],
};

const FORCE_IRRELEVANT = {
  'xia-shang-zhou': ['shenzhen', 'qingdao', 'harbin', 'dalian', 'wanchai', 'tsimshatsui', 'saiyingpun', 'pokfulam', 'taipei', 'keelung', 'baise'],
  qin: ['shenzhen', 'qingdao', 'harbin', 'dalian', 'wanchai', 'tsimshatsui', 'saiyingpun', 'pokfulam', 'taipei', 'keelung', 'baise', 'tuenmun'],
};

const SKIP_RELEVANCE_LABEL = /^(今|現代|近代考古|後世)$/;
const ANCIENT_LABEL = /新石器|舊石器|傳說|先秦|夏|商|周|春秋|戰國|先周|兩周|商周|古蜀|龍山|紅山|青銅|禹貢|古代|西周|東周|夏末|商末|商時期|商周/;

function addIds(hit, ids) {
  for (const id of ids || []) {
    if (DYNASTY_FILTERS.includes(id)) hit.add(id);
  }
}

function dynastiesFromStart(start) {
  const index = DYNASTY_FILTERS.indexOf(start);
  return index >= 0 ? DYNASTY_FILTERS.slice(index) : [];
}

export function dynastiesForYear(year) {
  if (!Number.isFinite(year)) return [];
  if (year < -221) return ['xia-shang-zhou'];
  if (year <= -207) return ['qin'];
  if (year <= 220) return ['han'];
  if (year < 265) return ['three-kingdoms'];
  if (year <= 280) return ['three-kingdoms', 'jin-nb'];
  if (year <= 580) return ['jin-nb'];
  if (year <= 617) return ['sui'];
  if (year <= 907) return ['tang'];
  if (year <= 959) return ['northern-song'];
  if (year <= 1126) return ['northern-song'];
  if (year <= 1271) return ['southern-song'];
  if (year <= 1279) return ['southern-song', 'yuan'];
  if (year <= 1368) return ['yuan'];
  if (year <= 1644) return ['ming'];
  if (year <= 1911) return ['qing'];
  if (year === 1912) return ['qing', 'roc'];
  if (year < 1949) return ['roc'];
  if (year === 1949) return ['roc', 'prc'];
  return ['prc'];
}

function yearsInLabel(text) {
  const years = [];
  const source = String(text || '');
  if (source === '221') return [221];
  if (source === '222 年' || source === '222') return [222];
  if (source === '229') return [229];
  if (source === '617 年') return [617];
  if (source === '1206') return [1206];
  const matches = source.matchAll(/(\d{3,4})/g);
  for (const match of matches) {
    const value = Number(match[1]);
    if (value >= 1200 && value <= 2100) years.push(value);
  }
  return years;
}

function startDynastyForAfter(text) {
  if (/三國/.test(text)) return 'three-kingdoms';
  if (/秦漢/.test(text)) return 'qin';
  if (/漢/.test(text)) return 'han';
  if (/魏晉|南北朝|北魏|南朝/.test(text)) return 'jin-nb';
  if (/隋唐/.test(text)) return 'sui';
  if (/隋/.test(text)) return 'sui';
  if (/唐/.test(text)) return 'tang';
  if (/南宋/.test(text)) return 'southern-song';
  if (/北宋/.test(text)) return 'northern-song';
  if (/五代/.test(text)) return 'northern-song';
  if (/宋/.test(text)) return 'northern-song';
  if (/元/.test(text)) return 'yuan';
  if (/明/.test(text)) return 'ming';
  if (/清/.test(text)) return 'qing';
  if (/民國|民初/.test(text)) return 'roc';
  if (/開埠|1898/.test(text)) return 'qing';
  return '';
}

export function dynastiesForTimelineLabel(label) {
  const text = String(label || '').trim();
  if (!text || SKIP_RELEVANCE_LABEL.test(text)) return [];
  const years = yearsInLabel(text);
  if (years.length) {
    const hit = new Set();
    for (const year of years) addIds(hit, dynastiesForYear(year));
    if (/以後|以后|之後|之后/.test(text) && years.length === 1) addIds(hit, dynastiesFromStart(dynastiesForYear(years[0])[0]));
    return [...hit];
  }

  const hit = new Set();
  if (/清以前/.test(text)) addIds(hit, ['ming']);
  if (/以後|以后|之後|之后/.test(text)) {
    const start = startDynastyForAfter(text);
    if (start) addIds(hit, [start, ...(start === 'qin' && /秦漢/.test(text) ? ['han'] : [])]);
    return [...hit];
  }

  if (ANCIENT_LABEL.test(text) && !/戰國秦|秦帝國|秦末|^秦$|秦漢|漢|三國|晉|隋|唐|宋|元|明|清|民國/.test(text)) {
    addIds(hit, ['xia-shang-zhou']);
  }
  if (/戰國秦|秦帝國|秦末|秦漢之際|^秦$|秦漢|秦漢南越/.test(text) || text === '221') addIds(hit, ['qin']);
  if (/秦漢|西漢|東漢|漢代|漢武帝|漢西域|漢晉|漢魏|漢唐|^漢$|漢至隋唐|秦漢南越/.test(text)) addIds(hit, ['han']);
  if (/三國|蜀漢|曹魏|三國吳|三國兩晉|漢魏/.test(text)) addIds(hit, ['three-kingdoms']);
  if (/東晉|南朝|北魏|十六國|魏晉|南北朝|曹魏東魏北齊|漢晉|高句麗|蜀漢/.test(text)) addIds(hit, ['jin-nb']);
  if (/^隋|隋唐|隋大業|漢至隋唐/.test(text)) addIds(hit, ['sui']);
  if (/^唐|唐代|唐開元|晚唐|唐吐蕃|隋唐|唐宋|漢唐|魏晉至唐|北魏至唐|西秦至唐|吐蕃|漢至隋唐/.test(text)) addIds(hit, ['tang']);
  if (/北宋|五代北宋|五代後周|兩宋|^宋$|宋代|宋元|唐宋|遼|金|西夏|北宋慶曆|北宋皇祐|遼金|遼清寧/.test(text)) addIds(hit, ['northern-song']);
  if (/南宋|兩宋|^宋$|宋代|宋元|宋末|南宋淳熙|南宋末|南宋至元/.test(text)) addIds(hit, ['southern-song']);
  if (/^元|元代|元末|蒙古|宋元|元明|元明清|西夏至元|金元|南宋至元|金元明清/.test(text)) addIds(hit, ['yuan']);
  if (/^明|明代|明初|明洪武|明永樂|明嘉靖|明隆慶|明萬曆|明天啟|明鄭|明末|明清|元明|元明清|金元明清|明清之際/.test(text)) addIds(hit, ['ming']);
  if (/^清|清代|清末|清初|晚清|清光緒|清康熙|清雍正|清乾隆|清咸豐|清同治|清順治|清中葉|清後期|明清|太平天國|元明清|清末民初|晚清至民國|十九世紀|開埠/.test(text)) addIds(hit, ['qing']);
  if (/民國|抗戰|二十世紀|清末民初|晚清至民國|土地革命|近現代|近代(?!考古)/.test(text)) addIds(hit, ['roc']);
  if (/二十世紀中葉|近現代|現代/.test(text)) addIds(hit, ['prc']);
  if (/近代(?!考古)/.test(text)) addIds(hit, ['qing']);
  return [...hit];
}

function walkJsonFiles(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walkJsonFiles(path, acc);
    else if (path.endsWith('.json')) acc.push(path);
  }
  return acc;
}

function loadAtlasContext() {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..');
  const eventYears = new Map();
  const eventsById = new Map();
  for (const grade of ['s1', 's2', 's3']) {
    const events = JSON.parse(readFileSync(join(root, `src/data/${grade}/timeline.json`), 'utf8'));
    for (const event of events) {
      eventYears.set(event.id, event.year);
      eventsById.set(event.id, event);
    }
  }
  const simulationDynasties = new Map();
  for (const file of walkJsonFiles(join(root, 'src/data'))) {
    if (!file.includes('/simulations/') || file.endsWith('base-map.json')) continue;
    const sim = JSON.parse(readFileSync(file, 'utf8'));
    if (!sim?.id) continue;
    if (SIM_DYNASTY_OVERRIDES[sim.id]) {
      simulationDynasties.set(sim.id, SIM_DYNASTY_OVERRIDES[sim.id]);
      continue;
    }
    simulationDynasties.set(sim.id, PERIOD_TO_DYNASTIES[sim.periodId] || []);
  }
  return { eventYears, eventsById, simulationDynasties };
}

function timelineHits(place) {
  const hit = new Set();
  for (const step of place.timeline || []) {
    addIds(hit, dynastiesForTimelineLabel(step.dynasty?.['zh-HK'] || ''));
  }
  return hit;
}

function isArchaeologicalRuin(place) {
  const labels = (place.timeline || []).map((step) => step.dynasty?.['zh-HK'] || '');
  const historical = labels.filter((label) => label && label !== '今' && label !== '現代');
  const onlyAncient = historical.every((label) => {
    if (label === '近代考古' || /秦漢以後|漢以後/.test(label)) return true;
    const ids = dynastiesForTimelineLabel(label);
    return ids.length > 0 && ids.every((id) => id === 'xia-shang-zhou' || id === 'qin' || id === 'han');
  }) && historical.some((label) => /新石器|舊石器|紅山|龍山|晚商|近代考古|古蜀|良渚|河姆渡/.test(label) || label === '近代考古');
  const significance = `${place.significance?.['zh-HK'] || ''} ${place.short?.['zh-HK'] || ''}`;
  const ruinWords = /遺址|遺存|出土|考古|古城|遺址博物館|殷墟|三星堆|良渚|河姆渡|紅山/.test(significance);
  const laterLessons = (place.lessons || []).some((lesson) => !['prehistoric-xia-shang-zhou'].includes(lesson.periodId));
  if (['yinxu', 'sanxingdui', 'liangzhu', 'hemudu', 'chifeng'].includes(place.id)) return true;
  return onlyAncient && ruinWords && !laterLessons;
}

function placeNeedles(place) {
  return [
    place.id,
    place.short?.['zh-HK'],
    place.short?.['zh-CN'],
    place.short?.en,
    place.modern?.['zh-HK'],
    ...(place.aliases || []),
  ].filter((value) => value && String(value).length >= 2);
}

function eventMentionsPlace(place, event) {
  if (!event) return false;
  const blob = `${event.title?.['zh-HK'] || ''} ${event.detail?.['zh-HK'] || ''} ${event.title?.en || ''} ${event.detail?.en || ''}`;
  return placeNeedles(place).some((needle) => blob.includes(needle));
}

function addPeriodCandidates(hit, periodId, timeline) {
  const candidates = PERIOD_TO_DYNASTIES[periodId] || [];
  if (!candidates.length) return;
  if (candidates.length === 1) {
    addIds(hit, candidates);
    return;
  }
  const overlap = candidates.filter((id) => timeline.has(id) || hit.has(id));
  addIds(hit, overlap.length ? overlap : candidates);
}

function significanceHits(place) {
  const text = `${place.significance?.['zh-HK'] || ''} ${place.significance?.en || ''}`;
  const hit = new Set();
  const checks = [
    ['xia-shang-zhou', /夏|商|西周|東周|春秋|戰國|新石器|良渚|殷墟|甲骨|鎬京|洛邑|古蜀/],
    ['qin', /秦代|秦朝|秦帝國|秦始皇|秦統一|秦漢|咸陽|靈渠|南越/],
    ['han', /漢代|西漢|東漢|漢朝|漢武帝|張騫|絲路|西域都護|秦漢|南越/],
    ['three-kingdoms', /三國|蜀漢|曹魏|孫吳|赤壁|建業/],
    ['jin-nb', /兩晉|東晉|南北朝|北魏|淝水|建康|平城/],
    ['sui', /隋代|隋朝|隋唐|大運河|大興/],
    ['tang', /唐代|唐朝|隋唐|長安|安史|玄奘|遣唐/],
    ['northern-song', /北宋|汴京|東京|遼|西夏|澶淵/],
    ['southern-song', /南宋|臨安|崖山|宋室/],
    ['yuan', /元代|元朝|大都|蒙古|忽必烈/],
    ['ming', /明代|明朝|永樂|鄭和|北京|應天|澳門/],
    ['qing', /清代|清朝|晚清|鴉片|條約|開埠|租借|洋務|辛亥/],
    ['roc', /民國|辛亥|五四|北伐|抗戰|內戰|南京國民|陪都/],
    ['prc', /中華人民共和國|共和國|改革開放|回歸|特區|1949|新中國/],
  ];
  for (const [id, pattern] of checks) {
    if (pattern.test(text)) hit.add(id);
  }
  return hit;
}

export function deriveRelevantDynasties(place, context, dynastyKeyPlaces) {
  const timeline = timelineHits(place);
  const hit = new Set(timeline);
  const significance = significanceHits(place);

  for (const lesson of place.lessons || []) {
    const candidates = PERIOD_TO_DYNASTIES[lesson.periodId] || [];
    if (candidates.length === 1) addIds(hit, candidates);
    else addIds(hit, candidates.filter((id) => timeline.has(id) || significance.has(id)));
  }
  for (const simulationId of place.simulations || []) {
    const mapped = context.simulationDynasties.get(simulationId) || [];
    if (mapped.length === 1) {
      if (timeline.has(mapped[0]) || significance.has(mapped[0]) || hit.has(mapped[0])) addIds(hit, mapped);
    } else {
      addIds(hit, mapped.filter((id) => timeline.has(id) || significance.has(id) || hit.has(id)));
    }
  }
  for (const eventId of place.events || []) {
    const year = context.eventYears.get(eventId);
    const mapped = dynastiesForYear(year);
    const event = context.eventsById.get(eventId);
    if (eventMentionsPlace(place, event) || mapped.some((id) => timeline.has(id) || significance.has(id))) {
      addIds(hit, mapped);
    }
  }

  for (const id of significance) {
    if (timeline.has(id) || hit.has(id)) hit.add(id);
    else if (['roc', 'prc'].includes(id) && !isArchaeologicalRuin(place)) hit.add(id);
  }

  for (const dynastyId of DYNASTY_FILTERS) {
    const spec = dynastyKeyPlaces?.[dynastyId];
    if (!spec) continue;
    if ((spec.capitals || []).includes(place.id) || (spec.keyCities || []).includes(place.id)) hit.add(dynastyId);
  }

  if (!isArchaeologicalRuin(place)) {
    for (const [index, step] of (place.timeline || []).entries()) {
      const label = step.dynasty?.['zh-HK'] || '';
      if (!/以後|以后|之後|之后|開埠/.test(label)) continue;
      const laterSteps = (place.timeline || []).slice(index + 1).filter((item) => {
        const next = item.dynasty?.['zh-HK'] || '';
        return next && next !== '今' && next !== '現代';
      });
      const continuingName = !/餘杭|餘姚|一帶|一带/.test(step.name?.['zh-HK'] || '');
      if (!laterSteps.length && !continuingName) continue;
      const start = startDynastyForAfter(label) || (yearsInLabel(label)[0] ? dynastiesForYear(yearsInLabel(label)[0])[0] : '');
      if (start) addIds(hit, dynastiesFromStart(start));
    }
  }

  if (!isArchaeologicalRuin(place) && ['capital', 'city', 'port', 'hongkong', 'frontier'].includes(place.kind)) {
    hit.add('roc');
    hit.add('prc');
  }
  if ((place.kind === 'battle' || place.kind === 'pass') && (timeline.has('roc') || timeline.has('prc') || significance.has('roc') || significance.has('prc'))) {
    if (timeline.has('roc') || significance.has('roc')) hit.add('roc');
    if (timeline.has('prc') || significance.has('prc')) hit.add('prc');
  }

  for (const [dynastyId, ids] of Object.entries(FORCE_RELEVANT)) {
    if (ids.includes(place.id)) hit.add(dynastyId);
  }
  for (const [dynastyId, ids] of Object.entries(FORCE_IRRELEVANT)) {
    if (ids.includes(place.id)) hit.delete(dynastyId);
  }

  if (place.id === 'tuenmun') {
    const citedQinHan = (place.timeline || []).some((step) => /秦|漢/.test(step.dynasty?.['zh-HK'] || ''));
    if (!citedQinHan) {
      hit.delete('qin');
      hit.delete('han');
    }
  }

  if (!hit.size) {
    if (timeline.size) addIds(hit, [...timeline]);
    else if ((place.lessons || [])[0]) addPeriodCandidates(hit, place.lessons[0].periodId, timeline);
    else addIds(hit, ['roc', 'prc']);
  }

  return DYNASTY_FILTERS.filter((id) => hit.has(id));
}

export function relevantDynastyMask(ids) {
  return (ids || []).reduce((mask, id) => {
    const index = DYNASTY_FILTERS.indexOf(id);
    return index >= 0 ? mask | (1 << index) : mask;
  }, 0);
}

function existingIds(atlas) {
  return new Set((atlas.places || []).map((place) => place.id));
}

function resolveKeyPlaces(atlas) {
  const ids = existingIds(atlas);
  const resolved = {};
  for (const dynastyId of DYNASTY_FILTERS) {
    const spec = DYNASTY_KEY_PLACES[dynastyId];
    const capitals = spec.capitals.filter((id) => ids.has(id));
    const keyCities = [];
    for (const id of spec.keyCities) {
      if (!ids.has(id) || capitals.includes(id) || keyCities.includes(id)) continue;
      keyCities.push(id);
    }
    if (keyCities.length < 12) {
      for (const place of atlas.places) {
        if (keyCities.length >= 12) break;
        if (capitals.includes(place.id) || keyCities.includes(place.id)) continue;
        if (place.labelPriority || place.kind === 'capital' || place.kind === 'port' || place.kind === 'pass') {
          keyCities.push(place.id);
        }
      }
    }
    resolved[dynastyId] = { capitals, keyCities: keyCities.slice(0, 20) };
  }
  return resolved;
}

export function enrichPlaceAtlas(atlas) {
  const dynastyKeyPlaces = resolveKeyPlaces(atlas);
  const context = loadAtlasContext();
  return {
    ...atlas,
    dynastyFilters: [...DYNASTY_FILTERS],
    dynastyKeyPlaces,
    places: atlas.places.map((place) => ({
      ...place,
      dynastyNames: place.dynastyNames || deriveDynastyNames(place),
      relevantDynasties: deriveRelevantDynasties(place, context, dynastyKeyPlaces),
    })),
  };
}

export const CANONICAL_DYNASTY_NAMES = [
  ['xian', 'xia-shang-zhou', '鎬京', '镐京', 'Haojing'],
  ['xian', 'qin', '咸陽渭南', '咸阳渭南', 'Weinan beside Xianyang'],
  ['xianyang', 'qin', '咸陽', '咸阳', 'Xianyang'],
  ['xian', 'han', '長安', '长安', 'Chang’an'],
  ['xian', 'sui', '大興', '大兴', 'Daxing'],
  ['xian', 'tang', '長安', '长安', 'Chang’an'],
  ['xian', 'ming', '西安', '西安', 'Xi’an'],
  ['beijing', 'xia-shang-zhou', '薊', '蓟', 'Ji'],
  ['beijing', 'han', '幽州', '幽州', 'Youzhou'],
  ['beijing', 'sui', '涿郡', '涿郡', 'Zhuojun'],
  ['beijing', 'tang', '幽州', '幽州', 'Youzhou'],
  ['beijing', 'northern-song', '幽州（遼南京）', '幽州（辽南京）', 'Youzhou (Liao Nanjing)'],
  ['beijing', 'southern-song', '燕京（金中都）', '燕京（金中都）', 'Yanjing (Jin Zhongdu)'],
  ['beijing', 'yuan', '大都', '大都', 'Dadu'],
  ['beijing', 'ming', '北京', '北京', 'Beijing'],
  ['beijing', 'roc', '北平', '北平', 'Beiping'],
  ['beijing', 'prc', '北京', '北京', 'Beijing'],
  ['nanjing', 'three-kingdoms', '建業', '建业', 'Jianye'],
  ['nanjing', 'jin-nb', '建康', '建康', 'Jiankang'],
  ['nanjing', 'sui', '江寧', '江宁', 'Jiangning'],
  ['nanjing', 'southern-song', '建康', '建康', 'Jiankang'],
  ['nanjing', 'ming', '應天（南京）', '应天（南京）', 'Yingtian (Nanjing)'],
  ['nanjing', 'qing', '江寧', '江宁', 'Jiangning'],
  ['kaifeng', 'xia-shang-zhou', '大梁', '大梁', 'Daliang'],
  ['kaifeng', 'tang', '汴州', '汴州', 'Bianzhou'],
  ['kaifeng', 'northern-song', '東京（汴京）', '东京（汴京）', 'Dongjing (Bianjing)'],
  ['hangzhou', 'han', '錢唐', '钱唐', 'Qiantang'],
  ['hangzhou', 'northern-song', '杭州', '杭州', 'Hangzhou'],
  ['hangzhou', 'southern-song', '臨安', '临安', 'Lin’an'],
  ['luoyang', 'xia-shang-zhou', '洛邑', '洛邑', 'Luoyi'],
  ['luoyang', 'tang', '洛陽（東都）', '洛阳（东都）', 'Luoyang (Eastern Capital)'],
  ['guangzhou', 'han', '番禺', '番禺', 'Panyu'],
  ['guangzhou', 'tang', '廣州（南海）', '广州（南海）', 'Guangzhou (Nanhai)'],
  ['hongkong', 'han', '番禺（南海郡）', '番禺（南海郡）', 'Panyu (Nanhai commandery)'],
  ['hongkong', 'tang', '屯門軍鎮', '屯门军镇', 'Tuen Mun garrison'],
  ['hongkong', 'southern-song', '官富場（宋皇臺）', '官富场（宋皇台）', 'Guanfu salt field (Sung Wong Toi)'],
  ['hongkong', 'qing', '新安縣／香港', '新安县／香港', 'Xin’an County / Hong Kong'],
  ['hongkong', 'prc', '香港', '香港', 'Hong Kong'],
];

const isDirectRun = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isDirectRun) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..');
  const path = join(root, 'src/data/place-names.json');
  const atlas = JSON.parse(readFileSync(path, 'utf8'));
  const next = enrichPlaceAtlas(atlas);
  writeFileSync(path, `${JSON.stringify(next, null, 2)}\n`);
  const missing = [];
  for (const [id, dynasty, zhHK] of CANONICAL_DYNASTY_NAMES) {
    const place = next.places.find((entry) => entry.id === id);
    if (place?.dynastyNames?.[dynasty]?.['zh-HK'] !== zhHK) missing.push(`${id} ${dynasty} => ${place?.dynastyNames?.[dynasty]?.['zh-HK']}`);
  }
  console.log(`Wrote dynasty names for ${next.places.length} places`);
  for (const dynastyId of DYNASTY_FILTERS) {
    const spec = next.dynastyKeyPlaces[dynastyId];
    const relevant = next.places.filter((place) => place.relevantDynasties.includes(dynastyId)).length;
    console.log(`${dynastyId}: capitals ${spec.capitals.join(',')} key ${spec.keyCities.length} relevant ${relevant}`);
  }
  const empty = next.places.filter((place) => !place.relevantDynasties?.length);
  if (empty.length) {
    console.error('Places missing relevant dynasties:', empty.map((place) => place.id).join(','));
    process.exit(1);
  }
  if (missing.length) {
    console.error('Canonical mismatches:\n' + missing.join('\n'));
    process.exit(1);
  }
}
