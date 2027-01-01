(function () {
  const root = document.querySelector('[data-places]');
  if (!root) return;
  const dataUrl = root.getAttribute('data-places-src');
  const mapUrl = root.getAttribute('data-places-map');
  if (!dataUrl) return;

  const searchInput = root.querySelector('[data-places-search]');
  const periodButtons = [...root.querySelectorAll('[data-places-period]')];
  const regionButtons = [...root.querySelectorAll('[data-places-region]')];
  const inspector = root.querySelector('[data-places-inspector]');
  const empty = root.querySelector('[data-places-empty]');
  const detail = root.querySelector('[data-places-detail]');
  const countNode = root.querySelector('[data-places-count]');
  const grid = root.querySelector('[data-places-grid]');
  const moreButton = root.querySelector('[data-places-more]');
  const tableMoreButton = root.querySelector('[data-places-table-more]');
  const tableBody = root.querySelector('[data-places-table-body]');
  const pinLayer = root.querySelector('[data-places-pins]');
  const clusterLayer = root.querySelector('[data-places-clusters]');
  const tooltip = root.querySelector('[data-places-tooltip]');
  const clusterToggle = root.querySelector('[data-places-cluster-toggle]');
  const pinCountNode = root.querySelector('[data-places-pin-count]');
  const canvas = root.querySelector('[data-places-canvas]');
  const mapWrap = root.querySelector('.places-svg-wrap');
  const ctx = canvas?.getContext('2d', { alpha: false });

  let payload = { locale: root.dataset.locale || 'zh-HK', places: [], kinds: {}, labels: {}, pageSize: 25 };
  let places = [];
  let byId = new Map();
  let pins = [];
  let rows = [];
  let cards = [];
  const selectedDynasties = new Set();
  let region = 'all';
  let query = '';
  let sortKey = 'modern';
  let sortDir = 1;
  let selectedId = '';
  let selectedSiteIndex = 0;
  let hoverId = '';
  let hoverLandmarkId = '';
  let shownLimit = 25;
  let tableLimit = 25;
  let clusterMode = true;
  const home = parseView(canvas?.dataset.homeViewbox || '0 0 960 640');
  let view = { ...home };
  let targetView = { ...home };
  let dragging = false;
  let dragMoved = false;
  let dragStart = null;
  let searchTimer = 0;
  let animRaf = 0;
  let animMode = '';
  let easeFrom = null;
  let easeTo = null;
  let easeStart = 0;
  let cssW = 960;
  let cssH = 640;
  let dpr = 1;
  let mapPaths = null;
  let hoverHit = null;
  const pointers = new Map();
  let pinchStart = null;
  const labelWidthCache = new Map();
  let a11yKey = '';
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const EASE_MS = 300;
  const LERP = 0.34;
  const CONVERGE = 0.0005;

  const hongKongIds = new Set();
  const gbaCoreIds = new Set();
  const jiangnanCoreIds = new Set();
  const nationalHubIds = new Set();
  const dynastyCapitals = new Map();
  const dynastyKeyCities = new Map();
  const clusterRegions = ['north', 'jiangnan', 'gba', 'west'];
  const TIER2_ZOOM = 1.8;
  const TIER3_ZOOM = 3.8;
  const TIER4_ZOOM = 8;
  const TIER5_ZOOM = 14;
  const MAX_ZOOM = 64;
  let lastLandmarkLayouts = new Map();
  let lastLandmarkScreens = new Map();
  let landmarkPins = [];
  let previousView = null;
  const DEFAULT_NATIONAL_HUBS = [
    'xian', 'luoyang', 'beijing', 'nanjing', 'kaifeng', 'hangzhou',
    'guangzhou', 'hongkong', 'dunhuang', 'lhasa', 'taipei', 'chengdu',
    'wuhan', 'shanghai', 'shenyang', 'kashgar', 'harbin', 'kunming',
  ];
  const DEFAULT_DYNASTY_KEY_PLACES = {
    'xia-shang-zhou': { capitals: ['yinxu', 'xian', 'luoyang'], keyCities: ['chaoge', 'qufu', 'linzi', 'handan', 'xinzheng', 'shangqiu', 'sanxingdui', 'liangzhu', 'hemudu', 'jingzhou', 'chengdu', 'wuwei', 'hanzhong', 'nanyang', 'suzhou'] },
    qin: { capitals: ['xianyang'], keyCities: ['xian', 'luoyang', 'lingqu', 'hangu', 'chengdu', 'guangzhou', 'shaoxing', 'handan', 'linzi', 'jingzhou', 'hanzhong', 'datong', 'liaoyang', 'langzhong', 'kuqa'] },
    han: { capitals: ['xian', 'luoyang'], keyCities: ['dunhuang', 'wuwei', 'zhangye', 'jiuquan', 'yangguan', 'yumen', 'guangzhou', 'chengdu', 'nanjing', 'beijing', 'kashgar', 'turpan', 'hanzhong', 'xuzhou', 'liaoyang'] },
    'three-kingdoms': { capitals: ['luoyang', 'chengdu', 'nanjing'], keyCities: ['xuchang', 'yecheng', 'chibi', 'guandu', 'hanzhong', 'jingzhou', 'xiangyang', 'hefei', 'baidicheng', 'xian', 'wuhan', 'yichang', 'jian-jx', 'changsha'] },
    'jin-nb': { capitals: ['nanjing', 'datong', 'luoyang'], keyCities: ['yecheng', 'xian', 'chengdu', 'feishui', 'jingzhou', 'yangzhou', 'guangzhou', 'taiyuan', 'xiangyang', 'hefei', 'hanzhong', 'wuhan', 'jiujiang', 'anqing'] },
    sui: { capitals: ['xian'], keyCities: ['luoyang', 'yangzhou', 'nanjing', 'beijing', 'kaifeng', 'hangzhou', 'guangzhou', 'chengdu', 'datong', 'xiangyang', 'taiyuan', 'zhangye', 'dunhuang', 'jiujiang'] },
    tang: { capitals: ['xian', 'luoyang'], keyCities: ['yangzhou', 'guangzhou', 'tuenmun', 'dunhuang', 'chengdu', 'nanjing', 'beijing', 'kashgar', 'turpan', 'lhasa', 'quanzhou', 'ningbo', 'hongkong', 'yangguan', 'wuwei'] },
    'northern-song': { capitals: ['kaifeng'], keyCities: ['luoyang', 'hangzhou', 'nanjing', 'beijing', 'guangzhou', 'chengdu', 'yangzhou', 'quanzhou', 'ningbo', 'taiyuan', 'yanan', 'xiangyang', 'suzhou', 'xian'] },
    'southern-song': { capitals: ['hangzhou'], keyCities: ['nanjing', 'xiangyang', 'quanzhou', 'yashan', 'ningbo', 'fuzhou', 'guangzhou', 'chengdu', 'chongqing', 'yangzhou', 'suzhou', 'hongkong', 'wenzhou', 'shaoxing'] },
    yuan: { capitals: ['beijing', 'xanadu'], keyCities: ['hangzhou', 'quanzhou', 'nanjing', 'guangzhou', 'chengdu', 'yangzhou', 'lhasa', 'kunming', 'ningbo', 'kaifeng', 'xian', 'shanghai', 'dali'] },
    ming: { capitals: ['nanjing', 'beijing'], keyCities: ['xian', 'hangzhou', 'guangzhou', 'chengdu', 'kaifeng', 'macau', 'ningbo', 'quanzhou', 'shenyang', 'datong', 'jiayuguan', 'shanhaiguan', 'taipei', 'hongkong'] },
    qing: { capitals: ['beijing', 'shenyang'], keyCities: ['nanjing', 'guangzhou', 'hangzhou', 'chengdu', 'xian', 'shanghai', 'tianjin', 'humen', 'hongkong', 'taipei', 'lhasa', 'urumqi', 'chengde', 'macau', 'harbin'] },
    roc: { capitals: ['nanjing', 'chongqing'], keyCities: ['beijing', 'shanghai', 'yanan', 'hongkong', 'guangzhou', 'wuhan', 'xian', 'chengdu', 'taipei', 'shenyang', 'changsha', 'kunming', 'luding', 'zunyi', 'xibaipo'] },
    prc: { capitals: ['beijing'], keyCities: ['shanghai', 'nanjing', 'guangzhou', 'hongkong', 'chengdu', 'xian', 'wuhan', 'chongqing', 'taipei', 'lhasa', 'urumqi', 'harbin', 'shenzhen', 'macau', 'xibaipo'] },
  };
  let lastLod = { tier: 1, pinPlaces: [], hiddenInView: [], available: 0, shown: 0, subclusters: [], searchOverride: false };

  function parseView(text) {
    const [x, y, w, h] = String(text).trim().split(/\s+/).map(Number);
    return { x, y, w, h };
  }

  function fold(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/['’]/g, '');
  }

  function localeHref(path) {
    const base = payload.base || '/';
    const prefix = payload.localePrefix || '';
    const clean = String(path || '').replace(/^\/+/, '').replace(/\/+$/, '');
    const joined = [prefix, clean].filter(Boolean).join('/');
    const href = `${base.endsWith('/') ? base : `${base}/`}${joined}`;
    return href.endsWith('/') ? href : `${href}/`;
  }

  function assetHref(file) {
    const base = payload.base || '/';
    return `${base.endsWith('/') ? base : `${base}/`}${String(file || '').replace(/^\/+/, '')}`;
  }

  function selectedDynastyList() {
    return (payload.periodFilters || []).filter((id) => selectedDynasties.has(id));
  }

  function dynastyBit(dynastyId) {
    const index = (payload.periodFilters || []).indexOf(dynastyId);
    return index >= 0 ? (1 << index) : 0;
  }

  function placeRelevantTo(place, dynastyId) {
    return Boolean((place.relevantMask || 0) & dynastyBit(dynastyId));
  }

  function placeMatchesDynasties(place) {
    if (!selectedDynasties.size) return true;
    for (const dynastyId of selectedDynasties) {
      if (placeRelevantTo(place, dynastyId)) return true;
    }
    return false;
  }

  function dynastyNameAt(place, dynastyId) {
    const index = (payload.periodFilters || []).indexOf(dynastyId);
    return (index >= 0 && place.periodNames?.[index]) || place.short || place.modern;
  }

  function relevantSelectedDynasties(place) {
    return selectedDynastyList().filter((id) => placeRelevantTo(place, id));
  }

  function uniqueDynastyNames(place, dynastyIds) {
    const names = [];
    for (const dynastyId of dynastyIds) {
      const name = dynastyNameAt(place, dynastyId);
      if (name && names[names.length - 1] !== name) names.push(name);
    }
    return names;
  }

  function periodName(place) {
    if (!selectedDynasties.size) return place.short || place.modern;
    const names = uniqueDynastyNames(place, relevantSelectedDynasties(place));
    if (!names.length) return place.short || place.modern;
    return names.join(' → ');
  }

  function mapLabel(place) {
    if (!selectedDynasties.size) return place.short || place.modern;
    const names = uniqueDynastyNames(place, relevantSelectedDynasties(place));
    if (names.length <= 1) return names[0] || place.short || place.modern;
    const latest = names[names.length - 1];
    const combo = `${names[0]}／${latest}`;
    if (combo.length <= 8) return combo;
    return latest;
  }

  const LICENSE_URLS = {
    CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
    'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0',
    'CC BY 2.5': 'https://creativecommons.org/licenses/by/2.5',
    'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0',
    'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0',
    'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0',
    'CC BY-SA 2.5': 'https://creativecommons.org/licenses/by-sa/2.5',
    'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0',
    'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0',
  };

  function expandSite(site, id) {
    if (!site) return null;
    if (site.name && site.file) return site;
    const illustration = Boolean(site.k);
    const license = site.l || '';
    const file = site.u || '';
    const landmarkId = site.i || id;
    return {
      id: site.i || '',
      kind: illustration ? 'illustration' : 'photo',
      name: site.n,
      note: site.o,
      file: site.p || `images/places/${landmarkId}.jpg`,
      width: site.w || 800,
      height: site.y,
      credit: illustration ? (payload.labels.illustrationCredit || '') : (site.c || ''),
      url: file ? (file.startsWith('http') ? file : `https://commons.wikimedia.org/wiki/File:${file}`) : '',
      license,
      licenseUrl: site.h || LICENSE_URLS[license] || '',
      x: site.px,
      y: site.py,
    };
  }

  function placeSites(place) {
    if (place?.visitableSites?.length) return place.visitableSites;
    return place?.visitableSite ? [place.visitableSite] : [];
  }

  function expandPlace(raw) {
    if (raw.id) return raw;
    const dict = payload.nameDict || [];
    const periodNames = Array.isArray(raw.n)
      ? raw.n.map((entry) => (entry === -1 ? raw.s : (typeof entry === 'number' ? dict[entry] : entry)))
      : (raw.n || []);
    return {
      id: raw.i,
      kind: raw.k,
      mapRegion: raw.r || '',
      labelPriority: Boolean(raw.p),
      x: raw.x,
      y: raw.y,
      modern: raw.m,
      short: raw.s,
      region: raw.g,
      aliases: raw.a || [],
      periodNames,
      relevantMask: Number.isInteger(raw.d) ? raw.d : 0,
      timeline: raw.t || [],
      significance: raw.z,
      lessons: raw.l || [],
      simulations: raw.v || [],
      events: raw.e || [],
      visitableSite: expandSite(raw.f, raw.i),
      visitableSites: Array.isArray(raw.vs) ? raw.vs.map((site) => expandSite(site, site.i || raw.i)) : undefined,
    };
  }

  function searchText(place) {
    if (place._search) return place._search;
    const names = Array.isArray(place.periodNames) ? place.periodNames : Object.values(place.periodNames || {});
    const timeline = (place.timeline || []).flatMap((step) => (Array.isArray(step) ? step : [step.dynasty, step.name]));
    place._search = fold([
      place.id,
      place.modern,
      place.short,
      place.region,
      ...(place.aliases || []),
      ...names,
      ...timeline,
      place.visitableSite?.name,
      ...placeSites(place).map((site) => site.name),
    ].join(' '));
    return place._search;
  }

  function matches(place) {
    if (!placeMatchesDynasties(place)) return false;
    if (region === 'hongkong') {
      if (!hongKongIds.has(place.id)) return false;
    } else if (region !== 'all' && place.mapRegion !== region) {
      return false;
    }
    if (!query) return true;
    return searchText(place).includes(fold(query));
  }

  function zoomLevel() {
    return home.w / view.w;
  }

  function dynastySelected() {
    return selectedDynasties.size > 0;
  }

  function dynastyFocusIds() {
    const ids = new Set();
    if (!dynastySelected()) return ids;
    for (const dynastyId of selectedDynasties) {
      for (const id of dynastyCapitals.get(dynastyId) || []) ids.add(id);
      for (const id of dynastyKeyCities.get(dynastyId) || []) ids.add(id);
    }
    return ids;
  }

  function isDynastyCapital(place) {
    if (!dynastySelected()) return false;
    for (const dynastyId of selectedDynasties) {
      if ((dynastyCapitals.get(dynastyId) || []).includes(place.id)) return true;
    }
    return false;
  }

  function isDynastyKeyPlace(place) {
    return dynastySelected() && dynastyFocusIds().has(place.id);
  }

  function dynastyRank(place) {
    if (!dynastySelected()) return 0;
    if (isDynastyCapital(place)) return 3;
    if (isDynastyKeyPlace(place)) return 2;
    return 1;
  }

  function clusterViewActive() {
    return clusterMode && !selectedDynasties.size && region === 'all' && !query && zoomLevel() < TIER2_ZOOM;
  }

  function lodTier() {
    const zoom = zoomLevel();
    if (zoom < TIER2_ZOOM) return 1;
    if (zoom < TIER3_ZOOM) return 2;
    if (zoom < TIER4_ZOOM) return 3;
    if (zoom < TIER5_ZOOM) return 4;
    return 5;
  }

  function isNationalHub(place) {
    return nationalHubIds.has(place.id);
  }

  function isPrimaryHub(place) {
    return Boolean(place.labelPriority) || place.kind === 'capital' || place.kind === 'port' || place.kind === 'pass' || isNationalHub(place);
  }

  function pinScore(place) {
    let score = 0;
    if (place.id === selectedId || place.id === hoverId) score += 100;
    if (isDynastyCapital(place)) score += 80;
    else if (isDynastyKeyPlace(place)) score += 56;
    if (isNationalHub(place)) score += 40;
    if (place.labelPriority) score += 24;
    if (place.kind === 'capital') score += 16;
    else if (place.kind === 'port' || place.kind === 'pass') score += 12;
    else if (place.kind === 'frontier' || place.kind === 'hongkong') score += 8;
    else if (place.kind === 'battle') score += 4;
    return score;
  }

  function declutterPins(list, minPx) {
    const ordered = list.slice().sort((a, b) => pinScore(b) - pinScore(a) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    const kept = [];
    const keptScreens = [];
    for (const place of ordered) {
      const screen = mapToScreen(place.x, place.y);
      const forced = place.id === selectedId || place.id === hoverId || isDynastyKeyPlace(place);
      if (!forced && keptScreens.some((other) => Math.hypot(other.x - screen.x, other.y - screen.y) < minPx)) continue;
      kept.push(place);
      keptScreens.push(screen);
    }
    return kept;
  }

  function subclusterItems(hiddenPlaces) {
    if (!hiddenPlaces.length) return [];
    const cell = compact() ? 52 : 58;
    const buckets = new Map();
    for (const place of hiddenPlaces) {
      const screen = mapToScreen(place.x, place.y);
      const key = `${Math.floor(screen.x / cell)}:${Math.floor(screen.y / cell)}`;
      const bucket = buckets.get(key);
      if (bucket) bucket.push(place);
      else buckets.set(key, [place]);
    }
    const items = [];
    for (const members of buckets.values()) {
      if (members.length < 4) continue;
      items.push({
        id: members.map((place) => place.id).sort().join(','),
        count: members.length,
        members,
        x: members.reduce((sum, place) => sum + place.x, 0) / members.length,
        y: members.reduce((sum, place) => sum + place.y, 0) / members.length,
        radius: Math.max(9, Math.min(13, 7 + Math.sqrt(members.length))),
      });
    }
    return items;
  }

  function computeLod() {
    const matched = matchingPlaces();
    const inView = matched.filter((place) => inViewport(place));
    const selected = selectedId ? byId.get(selectedId) : null;
    const hovered = hoverId ? byId.get(hoverId) : null;
    const searchOverride = Boolean(query);
    if (clusterViewActive()) {
      lastLod = { tier: 1, pinPlaces: [], hiddenInView: inView, available: inView.length, shown: 0, subclusters: [], searchOverride };
      return lastLod;
    }
    const tier = lodTier();
    let candidates = inView;
    if (!searchOverride) {
      if (dynastySelected()) {
        const keyIds = dynastyFocusIds();
        if (tier === 1) candidates = inView.filter((place) => keyIds.has(place.id));
        else if (tier === 2) candidates = inView.filter((place) => keyIds.has(place.id) || isPrimaryHub(place));
        for (const place of inView) {
          if (keyIds.has(place.id) && !candidates.includes(place)) candidates = candidates.concat(place);
        }
      } else if (tier === 1) candidates = inView.filter((place) => isNationalHub(place));
      else if (tier === 2) candidates = inView.filter((place) => isPrimaryHub(place));
      if (selected && matches(selected) && inViewport(selected) && !candidates.includes(selected)) candidates = candidates.concat(selected);
      if (hovered && matches(hovered) && inViewport(hovered) && !candidates.includes(hovered)) candidates = candidates.concat(hovered);
      if (tier === 2 || tier === 3) candidates = declutterPins(candidates, tier === 2 ? 18 : 14);
      if (tier === 1 && !dynastySelected()) {
        const hubs = candidates.filter((place) => isNationalHub(place) || place.id === selectedId || place.id === hoverId);
        candidates = hubs.length ? hubs : candidates;
      }
    } else {
      if (selected && !candidates.includes(selected) && inViewport(selected)) candidates = candidates.concat(selected);
    }
    if (selected && matches(selected) && !candidates.includes(selected)) candidates = candidates.concat(selected);
    const shownIds = new Set(candidates.map((place) => place.id));
    const hiddenInView = inView.filter((place) => !shownIds.has(place.id));
    const subclusters = !searchOverride && tier >= 2 && tier < 4 ? subclusterItems(hiddenInView) : [];
    lastLod = {
      tier,
      pinPlaces: candidates,
      hiddenInView,
      available: inView.length,
      shown: candidates.length,
      subclusters,
      searchOverride,
    };
    return lastLod;
  }

  function clampView(next) {
    const minW = home.w / MAX_ZOOM;
    const minH = home.h / MAX_ZOOM;
    const w = Math.min(home.w, Math.max(minW, next.w));
    const h = Math.min(home.h, Math.max(minH, next.h));
    const x = Math.min(home.x + home.w - w, Math.max(home.x, next.x));
    const y = Math.min(home.y + home.h - h, Math.max(home.y, next.y));
    return { x, y, w, h };
  }

  function viewsClose(a, b) {
    return Math.abs(a.x - b.x) < CONVERGE
      && Math.abs(a.y - b.y) < CONVERGE
      && Math.abs(a.w - b.w) < CONVERGE
      && Math.abs(a.h - b.h) < CONVERGE;
  }

  function lerpView(a, b, t) {
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      w: a.w + (b.w - a.w) * t,
      h: a.h + (b.h - a.h) * t,
    };
  }

  function regionLabel(id) {
    const labels = payload.labels || {};
    if (id === 'north') return labels.regionNorth || id;
    if (id === 'jiangnan') return labels.regionJiangnan || id;
    if (id === 'gba') return labels.regionGba || id;
    if (id === 'hongkong') return labels.regionHongKong || id;
    if (id === 'west') return labels.regionWest || id;
    return id;
  }

  function compact() {
    return cssW < 560;
  }

  function fontPx() {
    return compact() ? 12 : 11;
  }

  function drawCapitalStar(x, y, r, fill) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
      const inner = angle + Math.PI / 5;
      ctx.lineTo(x + Math.cos(inner) * r * 0.42, y + Math.sin(inner) * r * 0.42);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#f4d27a';
    ctx.stroke();
  }

  function pinRadius(place) {
    if (isDynastyCapital(place)) return compact() ? 6.2 : 5.6;
    if (place?.labelPriority || isDynastyKeyPlace(place)) return compact() ? 4.6 : 4.2;
    return compact() ? 3.3 : 3.05;
  }

  function mapToScreen(x, y, current = view) {
    return {
      x: ((x - current.x) / current.w) * cssW,
      y: ((y - current.y) / current.h) * cssH,
    };
  }

  function screenToMap(sx, sy, current = view) {
    return {
      x: current.x + (sx / cssW) * current.w,
      y: current.y + (sy / cssH) * current.h,
    };
  }

  function canvasPoint(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      sx: clientX - rect.left,
      sy: clientY - rect.top,
    };
  }

  function wrapPoint(clientX, clientY, current = view) {
    const { sx, sy } = canvasPoint(clientX, clientY);
    return screenToMap(sx, sy, current);
  }

  function setAnimating(on) {
    root.toggleAttribute('data-places-animating', on);
  }

  function stopLoop() {
    if (animRaf) cancelAnimationFrame(animRaf);
    animRaf = 0;
    animMode = '';
    setAnimating(false);
  }

  function startLoop() {
    setAnimating(true);
    if (animRaf) return;
    animRaf = requestAnimationFrame(tick);
  }

  function tick(now) {
    animRaf = 0;
    if (animMode === 'ease' && easeFrom && easeTo) {
      const t = Math.min(1, (now - easeStart) / EASE_MS);
      const eased = 1 - (1 - t) ** 3;
      view = clampView(lerpView(easeFrom, easeTo, eased));
      if (t >= 1) {
        view = { ...easeTo };
        targetView = { ...easeTo };
        animMode = '';
      }
    } else if (animMode === 'lerp') {
      view = clampView(lerpView(view, targetView, LERP));
      if (viewsClose(view, targetView)) {
        view = { ...targetView };
        animMode = '';
      }
    }
    draw();
    if (animMode) startLoop();
    else setAnimating(false);
  }

  function requestDraw() {
    if (animMode) {
      startLoop();
      return;
    }
    draw();
  }

  function animateTo(next, immediate) {
    const dest = clampView(next);
    targetView = { ...dest };
    if (immediate || reduceMotion) {
      stopLoop();
      view = { ...dest };
      draw();
      return;
    }
    easeFrom = { ...view };
    easeTo = { ...dest };
    easeStart = performance.now();
    animMode = 'ease';
    startLoop();
  }

  function zoomTargetAt(factor, cx, cy, source = targetView) {
    const nextW = source.w / factor;
    const nextH = source.h / factor;
    const nx = cx - ((cx - source.x) * nextW) / source.w;
    const ny = cy - ((cy - source.y) * nextH) / source.h;
    return clampView({ x: nx, y: ny, w: nextW, h: nextH });
  }

  function zoomAt(factor, cx, cy, immediate) {
    const next = zoomTargetAt(factor, cx, cy, immediate ? view : targetView);
    if (immediate) animateTo(next, true);
    else animateTo(next, false);
  }

  function wheelZoom(event) {
    let dy = event.deltaY;
    if (event.deltaMode === 1) dy *= 16;
    else if (event.deltaMode === 2) dy *= 400;
    dy = Math.max(-80, Math.min(80, dy));
    const factor = Math.exp(-dy * (event.ctrlKey ? 0.008 : 0.0022));
    const point = wrapPoint(event.clientX, event.clientY, targetView);
    targetView = zoomTargetAt(factor, point.x, point.y, targetView);
    if (reduceMotion) {
      view = { ...targetView };
      draw();
      return;
    }
    animMode = 'lerp';
    startLoop();
  }

  function resetView(immediate) {
    animateTo({ ...home }, Boolean(immediate));
  }

  function viewForPlaces(list) {
    if (!list.length) return { ...home };
    const xs = list.map((place) => place.x);
    const ys = list.map((place) => place.y);
    const padX = 36;
    const padY = 28;
    let minX = Math.min(...xs) - padX;
    let minY = Math.min(...ys) - padY;
    let maxX = Math.max(...xs) + padX;
    let maxY = Math.max(...ys) + padY;
    let w = Math.max(70, maxX - minX);
    let h = Math.max(50, maxY - minY);
    const aspect = home.w / home.h;
    if (w / h > aspect) h = w / aspect;
    else w = h * aspect;
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    return clampView({ x: cx - w / 2, y: cy - h / 2, w, h });
  }

  function zoomToPlaces(list, immediate) {
    animateTo(viewForPlaces(list), Boolean(immediate));
  }

  function overlaps(a, b, pad) {
    return a.x < b.x + b.w + pad && a.x + a.w + pad > b.x && a.y < b.y + b.h + pad && a.y + a.h + pad > b.y;
  }

  function createIndex(cell = 28) {
    const buckets = new Map();
    let stamp = 1;
    const key = (cx, cy) => (cx + 512) * 1024 + (cy + 512);
    return {
      add(box) {
        const x0 = Math.floor(box.x / cell);
        const y0 = Math.floor(box.y / cell);
        const x1 = Math.floor((box.x + box.w) / cell);
        const y1 = Math.floor((box.y + box.h) / cell);
        for (let cx = x0; cx <= x1; cx++) {
          for (let cy = y0; cy <= y1; cy++) {
            const id = key(cx, cy);
            const list = buckets.get(id);
            if (list) list.push(box);
            else buckets.set(id, [box]);
          }
        }
      },
      hits(box, pad, ignoreId) {
        stamp += 1;
        const x0 = Math.floor((box.x - pad) / cell);
        const y0 = Math.floor((box.y - pad) / cell);
        const x1 = Math.floor((box.x + box.w + pad) / cell);
        const y1 = Math.floor((box.y + box.h + pad) / cell);
        for (let cx = x0; cx <= x1; cx++) {
          for (let cy = y0; cy <= y1; cy++) {
            for (const other of buckets.get(key(cx, cy)) || []) {
              if (other._stamp === stamp || (ignoreId && other.id === ignoreId)) continue;
              other._stamp = stamp;
              if (overlaps(box, other, pad)) return true;
            }
          }
        }
        return false;
      },
    };
  }

  function nearestDistance(box, x, y) {
    const nx = Math.max(box.x, Math.min(x, box.x + box.w));
    const ny = Math.max(box.y, Math.min(y, box.y + box.h));
    return Math.hypot(nx - x, ny - y);
  }

  function revealMatchingLabels() {
    return Boolean(query) || lodTier() >= 4 || region === 'hongkong' || region === 'gba';
  }

  function landmarkPinsActive() {
    return lodTier() >= 5 && !clusterViewActive();
  }

  function visibleLandmarks() {
    if (!landmarkPinsActive()) return [];
    const items = [];
    for (const place of matchingPlaces()) {
      for (const site of placeSites(place)) {
        if (!Number.isFinite(site.x) || !Number.isFinite(site.y)) continue;
        if (!inViewport(site)) continue;
        items.push({ place, site, id: site.id || `${place.id}:${site.name}` });
      }
    }
    return items;
  }

  function landmarkScreen(item) {
    return lastLandmarkScreens.get(item.id) || mapToScreen(item.site.x, item.site.y);
  }

  function separateLandmarkPins(landmarks) {
    const pts = landmarks.map((item) => {
      const screen = mapToScreen(item.site.x, item.site.y);
      return { id: item.id, x: screen.x, y: screen.y };
    });
    const minSep = compact() ? 14 : 13;
    for (let iter = 0; iter < 12; iter++) {
      let moved = false;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          let dx = pts[j].x - pts[i].x;
          let dy = pts[j].y - pts[i].y;
          let dist = Math.hypot(dx, dy);
          if (dist >= minSep) continue;
          if (dist < 0.01) {
            const angle = ((i * 47 + j * 19) % 360) * (Math.PI / 180);
            dx = Math.cos(angle);
            dy = Math.sin(angle);
            dist = 1;
          }
          const push = (minSep - dist) / 2;
          const ux = dx / dist;
          const uy = dy / dist;
          pts[i].x -= ux * push;
          pts[i].y -= uy * push;
          pts[j].x += ux * push;
          pts[j].y += uy * push;
          moved = true;
        }
      }
      if (!moved) break;
    }
    lastLandmarkScreens = new Map(pts.map((pt) => [pt.id, { x: pt.x, y: pt.y }]));
  }

  function measureLabel(text) {
    const key = `${fontPx()}|${text}`;
    const cached = labelWidthCache.get(key);
    if (cached) return cached;
    ctx.font = `600 ${fontPx()}px "WenQuanYi Micro Hei", "Noto Sans CJK TC", "Noto Sans TC", sans-serif`;
    const width = ctx.measureText(text).width;
    const box = { w: width, h: fontPx() * 1.15 };
    labelWidthCache.set(key, box);
    return box;
  }

  function warmDenseLayout() {
    const savedView = { ...view };
    const savedCluster = clusterMode;
    clusterMode = false;
    view = clampView({ x: home.x + 80, y: home.y + 40, w: home.w / 1.35, h: home.h / 1.35 });
    layoutLabels(places.filter((place) => isNationalHub(place) || place.labelPriority));
    clusterMode = savedCluster;
    view = savedView;
  }

  function warmLabelGlyphs() {
    if (!ctx) return;
    const names = new Set();
    for (const place of places) {
      names.add(place.modern);
      names.add(place.short || place.modern);
      for (const name of place.periodNames || []) if (name) names.add(name);
    }
    for (const id of clusterRegions) names.add(regionLabel(id));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `600 ${fontPx()}px "WenQuanYi Micro Hei", "Noto Sans CJK TC", "Noto Sans TC", sans-serif`;
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#f7f6f2';
    ctx.fillStyle = '#1d2428';
    let y = 16;
    for (const name of names) {
      measureLabel(name);
      ctx.strokeText(name, 8, y);
      ctx.fillText(name, 8, y);
      y += 14;
      if (y > cssH - 8) y = 16;
    }
  }

  function labelBox(text, pinX, pinY, dx, dy, anchor) {
    const size = measureLabel(text);
    let x = pinX + dx;
    if (anchor === 'middle') x -= size.w / 2;
    else if (anchor === 'end') x -= size.w;
    const y = pinY + dy - size.h * 0.78;
    return { x, y, w: size.w, h: size.h };
  }

  function labelOffsets(dense) {
    const radii = dense ? [8, 12, 16] : revealMatchingLabels() ? [7, 9, 11, 13, 15, 18, 22, 26, 30, 34, 36] : [7, 9, 11, 13, 15];
    const options = [];
    for (const r of radii) {
      options.push(
        [r, -2, 'start'], [-r, -2, 'end'],
        [0, -r - 1, 'middle'], [0, r + 8, 'middle'],
        [r * 0.72, r + 6, 'start'], [-r * 0.72, r + 6, 'end'],
        [r * 0.72, -r, 'start'], [-r * 0.72, -r, 'end'],
        [r, 8, 'start'], [-r, 8, 'end'],
        [r * 0.4, -r - 2, 'start'], [-r * 0.4, -r - 2, 'end'],
      );
    }
    return options;
  }

  function fallbackOffsets() {
    const options = [];
    for (const r of [34, 40, 46, 54, 62, 72, 84, 96, 108]) {
      options.push(
        [r, -2, 'start'], [-r, -2, 'end'],
        [0, -r - 1, 'middle'], [0, r + 8, 'middle'],
        [r * 0.72, r + 6, 'start'], [-r * 0.72, r + 6, 'end'],
        [r * 0.72, -r, 'start'], [-r * 0.72, -r, 'end'],
        [r * 0.4, -r - 2, 'start'], [-r * 0.4, -r - 2, 'end'],
        [r, 8, 'start'], [-r, 8, 'end'],
      );
    }
    return options;
  }

  const neighbourCache = new Map();
  function neighbourCount(place) {
    const cached = neighbourCache.get(place.id);
    if (cached != null) return cached;
    let count = 0;
    for (const other of places) {
      if (other !== place && Math.hypot(other.x - place.x, other.y - place.y) < 42) count += 1;
    }
    neighbourCache.set(place.id, count);
    return count;
  }

  function hideTooltip() {
    if (!tooltip) return;
    tooltip.hidden = true;
    tooltip.textContent = '';
  }

  function showTooltip(place, screen) {
    if (!tooltip || !mapWrap || !place || !screen) return;
    tooltip.hidden = false;
    tooltip.replaceChildren();
    const modern = document.createElement('strong');
    modern.textContent = place.modern;
    const historical = document.createElement('span');
    historical.textContent = periodName(place);
    tooltip.append(modern, historical);
    tooltip.style.left = `${screen.x}px`;
    tooltip.style.top = `${Math.max(8, screen.y - 8)}px`;
  }

  function showLandmarkTooltip(item, screen) {
    if (!tooltip || !mapWrap || !item || !screen) return;
    tooltip.hidden = false;
    tooltip.replaceChildren();
    const name = document.createElement('strong');
    name.textContent = item.site.name;
    const parent = document.createElement('span');
    parent.textContent = item.place.modern;
    tooltip.append(name, parent);
    tooltip.style.left = `${screen.x}px`;
    tooltip.style.top = `${Math.max(8, screen.y - 8)}px`;
  }

  function inViewport(place, pad = 0.06) {
    const padX = view.w * pad;
    const padY = view.h * pad;
    return place.x >= view.x - padX && place.x <= view.x + view.w + padX
      && place.y >= view.y - padY && place.y <= view.y + view.h + padY;
  }

  function matchingPlaces() {
    const matched = places.filter(matches);
    if (!dynastySelected()) return matched;
    return matched.slice().sort((a, b) => dynastyRank(b) - dynastyRank(a) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  }

  function visiblePinPlaces() {
    return computeLod().pinPlaces;
  }

  function clusterItems() {
    return clusterRegions.map((id) => {
      const members = matchingPlaces().filter((place) => place.mapRegion === id);
      if (!members.length) return null;
      return {
        id,
        count: members.length,
        x: members.reduce((sum, place) => sum + place.x, 0) / members.length,
        y: members.reduce((sum, place) => sum + place.y, 0) / members.length,
        radius: Math.max(15, Math.min(22, 11 + Math.sqrt(members.length) * 0.7)),
      };
    }).filter(Boolean);
  }

  function layoutLabels(pinPlaces) {
    const layouts = new Map();
    if (clusterViewActive() || !ctx) return layouts;
    const pad = compact() ? 2.2 : 1.4;
    const pinBoxes = pinPlaces.map((place) => {
      const screen = mapToScreen(place.x, place.y);
      const r = pinRadius(place) + 1.2;
      return { id: place.id, x: screen.x - r, y: screen.y - r, w: r * 2, h: r * 2 };
    });
    const pinIndex = createIndex();
    for (const box of pinBoxes) pinIndex.add(box);
    const occupied = [];
    const occupiedIndex = createIndex();
    const reveal = revealMatchingLabels();
    const offsets = labelOffsets(pinPlaces.length > 180);
    const ordered = pinPlaces.slice().sort((a, b) => {
      const leftForce = Number(a.id === selectedId || a.id === hoverId) * 2 + Number(a.labelPriority) + Number(isNationalHub(a)) + dynastyRank(a);
      const rightForce = Number(b.id === selectedId || b.id === hoverId) * 2 + Number(b.labelPriority) + Number(isNationalHub(b)) + dynastyRank(b);
      return rightForce - leftForce || neighbourCount(b) - neighbourCount(a) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    });
    const pending = [];
    for (const place of ordered) {
      const text = mapLabel(place);
      const screen = mapToScreen(place.x, place.y);
      const focused = place.id === selectedId || place.id === hoverId;
      const preferLabel = focused || place.labelPriority || isNationalHub(place) || isPrimaryHub(place) || isDynastyKeyPlace(place) || lodTier() >= 3;
      const skipSecondary = !preferLabel;
      const maxPushPx = isDynastyKeyPlace(place) ? 78 : pinPlaces.length > 180 ? 18 : reveal ? 36 : preferLabel ? 16 : 14;
      let chosen = null;
      if (!skipSecondary) {
        for (const option of offsets) {
          const box = labelBox(text, screen.x, screen.y, option[0], option[1], option[2]);
          const distancePx = nearestDistance(box, screen.x, screen.y);
          if (distancePx > maxPushPx) continue;
          if (box.x < 2 || box.y < 2 || box.x + box.w > cssW - 2 || box.y + box.h > cssH - 2) continue;
          if (pinIndex.hits(box, pad, place.id)) continue;
          if (occupiedIndex.hits(box, pad)) continue;
          chosen = { text, box, option, distancePx, screen };
          break;
        }
      }
      if (!chosen) {
        pending.push(place);
        continue;
      }
      occupied.push(chosen.box);
      occupiedIndex.add(chosen.box);
      layouts.set(place.id, chosen);
    }
    const useFallback = reveal || lodTier() <= 2 || dynastySelected() || pending.some((place) => place.id === selectedId || place.id === hoverId || isDynastyKeyPlace(place));
    if (!useFallback) return layouts;
    if (pinPlaces.length > 180 && !dynastySelected()) return layouts;
    const extras = fallbackOffsets();
    for (const place of pending) {
      if (!inViewport(place, 0) && place.id !== selectedId) continue;
      const text = mapLabel(place);
      const screen = mapToScreen(place.x, place.y);
      let chosen = null;
      for (const option of extras) {
        const box = labelBox(text, screen.x, screen.y, option[0], option[1], option[2]);
        const distancePx = nearestDistance(box, screen.x, screen.y);
        if (distancePx > (isDynastyKeyPlace(place) ? 148 : 112)) continue;
        if (box.x < 2 || box.y < 2 || box.x + box.w > cssW - 2 || box.y + box.h > cssH - 2) continue;
        if (pinIndex.hits(box, pad, place.id)) continue;
        if (occupiedIndex.hits(box, pad)) continue;
        chosen = { text, box, option, distancePx, screen };
        break;
      }
      if (!chosen && isDynastyKeyPlace(place)) {
        for (const option of extras) {
          const box = labelBox(text, screen.x, screen.y, option[0], option[1], option[2]);
          if (box.x < 2 || box.y < 2 || box.x + box.w > cssW - 2 || box.y + box.h > cssH - 2) continue;
          if (occupiedIndex.hits(box, 0.6)) continue;
          chosen = { text, box, option, distancePx: nearestDistance(box, screen.x, screen.y), screen };
          break;
        }
      }
      if (!chosen && isDynastyKeyPlace(place)) {
        const box = labelBox(text, screen.x, screen.y, 10, -8, 'start');
        chosen = { text, box, option: [10, -8, 'start'], distancePx: 10, screen };
      }
      if (!chosen) continue;
      occupied.push(chosen.box);
      occupiedIndex.add(chosen.box);
      layouts.set(place.id, chosen);
    }
    return layouts;
  }

  function layoutLandmarkLabels(landmarks, cityLayouts, pinPlaces) {
    const layouts = new Map();
    if (!landmarks.length || !ctx) return layouts;
    const pad = compact() ? 2.2 : 1.4;
    const occupiedIndex = createIndex();
    const pinIndex = createIndex();
    for (const place of pinPlaces) {
      const screen = mapToScreen(place.x, place.y);
      const r = pinRadius(place) + 1.2;
      pinIndex.add({ id: place.id, x: screen.x - r, y: screen.y - r, w: r * 2, h: r * 2 });
      const layout = cityLayouts.get(place.id);
      if (layout) occupiedIndex.add(layout.box);
    }
    for (const item of landmarks) {
      const screen = landmarkScreen(item);
      const r = 5.2;
      pinIndex.add({ id: item.id, x: screen.x - r, y: screen.y - r, w: r * 2, h: r * 2 });
    }
    const offsets = [];
    for (const r of [8, 12, 16, 20, 26, 32, 40, 48, 58, 70, 84, 98, 114]) {
      offsets.push(
        [r, -2, 'start'], [-r, -2, 'end'],
        [0, -r - 1, 'middle'], [0, r + 8, 'middle'],
        [r * 0.72, r + 6, 'start'], [-r * 0.72, r + 6, 'end'],
        [r * 0.72, -r, 'start'], [-r * 0.72, -r, 'end'],
        [r, 8, 'start'], [-r, 8, 'end'],
      );
    }
    const ordered = landmarks.slice().sort((a, b) => {
      const left = Number(a.id === hoverLandmarkId || (a.place.id === selectedId && placeSites(a.place)[selectedSiteIndex]?.id === a.site.id));
      const right = Number(b.id === hoverLandmarkId || (b.place.id === selectedId && placeSites(b.place)[selectedSiteIndex]?.id === b.site.id));
      return right - left || (a.id < b.id ? -1 : 1);
    });
    for (const item of ordered) {
      const text = item.site.name;
      const screen = landmarkScreen(item);
      let chosen = null;
      for (const option of offsets) {
        const box = labelBox(text, screen.x, screen.y, option[0], option[1], option[2]);
        const distancePx = nearestDistance(box, screen.x, screen.y);
        if (distancePx > 118) continue;
        if (box.x < 2 || box.y < 2 || box.x + box.w > cssW - 2 || box.y + box.h > cssH - 2) continue;
        if (pinIndex.hits(box, pad, item.id)) continue;
        if (occupiedIndex.hits(box, pad)) continue;
        chosen = { text, box, option, distancePx, screen };
        break;
      }
      if (!chosen) {
        for (const option of offsets) {
          const box = labelBox(text, screen.x, screen.y, option[0], option[1], option[2]);
          if (box.x < 1 || box.y < 1 || box.x + box.w > cssW - 1 || box.y + box.h > cssH - 1) continue;
          if (occupiedIndex.hits(box, pad)) continue;
          chosen = { text, box, option, distancePx: nearestDistance(box, screen.x, screen.y), screen };
          break;
        }
      }
      if (!chosen) continue;
      occupiedIndex.add(chosen.box);
      layouts.set(item.id, chosen);
    }
    return layouts;
  }

  function screenBoxToMap(box) {
    const topLeft = screenToMap(box.x, box.y);
    const bottomRight = screenToMap(box.x + box.w, box.y + box.h);
    return {
      x: topLeft.x,
      y: topLeft.y,
      w: bottomRight.x - topLeft.x,
      h: bottomRight.y - topLeft.y,
    };
  }

  function resizeCanvas() {
    if (!canvas || !mapWrap) return;
    const rect = mapWrap.getBoundingClientRect();
    cssW = Math.max(1, Math.round(rect.width));
    cssH = Math.max(1, Math.round(cssW * (home.h / home.w)));
    dpr = Math.max(1, window.devicePixelRatio || 1);
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    labelWidthCache.clear();
  }

  function parseMap(map) {
    if (!map?.land?.d || typeof Path2D !== 'function') return null;
    return {
      sea: map.sea?.fill || '#d4e2e8',
      landFill: map.land.fill || '#f4efe4',
      landStroke: map.land.stroke || '#8e8575',
      land: new Path2D(map.land.d),
      lakes: (map.lakes || []).map((lake) => new Path2D(lake.d)),
      rivers: (map.rivers || []).map((river) => new Path2D(river.d)),
    };
  }

  function drawGeography() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = mapPaths?.sea || '#d4e2e8';
    ctx.fillRect(0, 0, cssW, cssH);
    if (!mapPaths) return;
    const sx = cssW / view.w;
    const sy = cssH / view.h;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, cssW, cssH);
    ctx.clip();
    ctx.setTransform(dpr * sx, 0, 0, dpr * sy, -view.x * dpr * sx, -view.y * dpr * sy);
    ctx.fillStyle = mapPaths.landFill;
    ctx.fill(mapPaths.land);
    ctx.strokeStyle = 'rgba(142, 133, 117, 0.18)';
    ctx.lineWidth = 0.7 / sx;
    ctx.beginPath();
    for (let x = Math.ceil(home.x / 40) * 40; x <= home.x + home.w; x += 40) {
      ctx.moveTo(x, home.y);
      ctx.lineTo(x, home.y + home.h);
    }
    for (let y = Math.ceil(home.y / 40) * 40; y <= home.y + home.h; y += 40) {
      ctx.moveTo(home.x, y);
      ctx.lineTo(home.x + home.w, y);
    }
    ctx.stroke();
    ctx.fillStyle = '#c5d7e0';
    ctx.strokeStyle = '#8e8575';
    ctx.lineWidth = 0.7 / sx;
    for (const lake of mapPaths.lakes) {
      ctx.fill(lake);
      ctx.stroke(lake);
    }
    ctx.strokeStyle = '#7aa0b0';
    ctx.lineWidth = 1.25 / sx;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const river of mapPaths.rivers) ctx.stroke(river);
    ctx.strokeStyle = mapPaths.landStroke;
    ctx.lineWidth = 1.15 / sx;
    ctx.stroke(mapPaths.land);
    ctx.restore();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawClusters() {
    const items = clusterItems();
    ctx.font = `700 ${fontPx()}px "WenQuanYi Micro Hei", "Noto Sans CJK TC", "Noto Sans TC", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const item of items) {
      const screen = mapToScreen(item.x, item.y);
      const hot = hoverHit?.type === 'cluster' && hoverHit.id === item.id;
      ctx.beginPath();
      ctx.arc(screen.x, screen.y, item.radius, 0, Math.PI * 2);
      ctx.fillStyle = hot ? '#b91c1c' : 'rgba(15, 76, 92, 0.9)';
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillText(String(item.count), Math.round(screen.x), Math.round(screen.y + 0.5));
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = '#f7f6f2';
      ctx.fillStyle = '#1d2428';
      const nameX = Math.round(screen.x);
      const nameY = Math.round(screen.y + item.radius + 13);
      ctx.strokeText(regionLabel(item.id), nameX, nameY);
      ctx.fillText(regionLabel(item.id), nameX, nameY);
    }
  }

  function subclusterHitsLayout(item, pinPlaces, layouts) {
    const screen = mapToScreen(item.x, item.y);
    for (const place of pinPlaces) {
      const pin = mapToScreen(place.x, place.y);
      if (Math.hypot(pin.x - screen.x, pin.y - screen.y) < item.radius + 16) return true;
      const layout = layouts.get(place.id);
      if (!layout) continue;
      const box = layout.box;
      const nx = Math.max(box.x, Math.min(screen.x, box.x + box.w));
      const ny = Math.max(box.y, Math.min(screen.y, box.y + box.h));
      if (Math.hypot(nx - screen.x, ny - screen.y) < item.radius + 4) return true;
    }
    return false;
  }

  function visibleSubclusters(items, pinPlaces, layouts) {
    return items.filter((item) => !subclusterHitsLayout(item, pinPlaces, layouts));
  }

  function drawSubclusters(items) {
    if (!items.length) return;
    ctx.font = `700 ${Math.max(10, fontPx() - 1)}px "WenQuanYi Micro Hei", "Noto Sans CJK TC", "Noto Sans TC", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const item of items) {
      const screen = mapToScreen(item.x, item.y);
      const hot = hoverHit?.type === 'subcluster' && hoverHit.id === item.id;
      ctx.beginPath();
      ctx.arc(screen.x, screen.y, item.radius, 0, Math.PI * 2);
      ctx.fillStyle = hot ? 'rgba(185, 28, 28, 0.88)' : 'rgba(15, 76, 92, 0.62)';
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`+${item.count}`, Math.round(screen.x), Math.round(screen.y + 0.4));
    }
  }

  function drawPins(pinPlaces, layouts) {
    ctx.lineCap = 'round';
    for (const place of pinPlaces) {
      const layout = layouts.get(place.id);
      if (!layout || layout.distancePx <= 8) continue;
      const box = layout.box;
      const nx = Math.max(box.x, Math.min(layout.screen.x, box.x + box.w));
      const ny = Math.max(box.y, Math.min(layout.screen.y, box.y + box.h));
      ctx.beginPath();
      ctx.moveTo(layout.screen.x, layout.screen.y);
      ctx.lineTo(nx, ny);
      ctx.strokeStyle = 'rgba(138, 106, 88, 0.72)';
      ctx.lineWidth = 0.75;
      ctx.stroke();
    }
    for (const place of pinPlaces) {
      const screen = mapToScreen(place.x, place.y);
      const selected = place.id === selectedId;
      const hovered = place.id === hoverId;
      const match = Boolean(query);
      const capital = isDynastyCapital(place);
      let fill = place.labelPriority || isDynastyKeyPlace(place) ? '#b91c1c' : '#c45b5b';
      if (match) fill = '#8a5a12';
      if (selected || hovered) fill = '#0f4c5c';
      if (capital) {
        ctx.beginPath();
        ctx.arc(screen.x, screen.y, pinRadius(place) + 3.4, 0, Math.PI * 2);
        ctx.strokeStyle = '#d4a017';
        ctx.lineWidth = 2.1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(screen.x, screen.y, pinRadius(place) + 1.5, 0, Math.PI * 2);
        ctx.strokeStyle = '#8a1c1c';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        drawCapitalStar(screen.x, screen.y, pinRadius(place) + 0.4, selected || hovered ? '#0f4c5c' : '#b45309');
      } else {
        ctx.beginPath();
        ctx.arc(screen.x, screen.y, pinRadius(place), 0, Math.PI * 2);
        ctx.globalAlpha = place.labelPriority || isDynastyKeyPlace(place) || selected || hovered ? 1 : 0.78;
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
      }
    }
    ctx.font = `600 ${fontPx()}px "WenQuanYi Micro Hei", "Noto Sans CJK TC", "Noto Sans TC", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    for (const place of pinPlaces) {
      const layout = layouts.get(place.id);
      if (!layout) continue;
      const x = Math.round(layout.box.x);
      const y = Math.round(layout.box.y + layout.box.h * 0.78);
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = '#f7f6f2';
      ctx.fillStyle = '#1d2428';
      ctx.strokeText(layout.text, x, y);
      ctx.fillText(layout.text, x, y);
    }
  }

  function drawLandmarks(landmarks, layouts) {
    if (!landmarks.length) return;
    ctx.lineCap = 'round';
    for (const item of landmarks) {
      const layout = layouts.get(item.id);
      if (!layout || layout.distancePx <= 8) continue;
      const box = layout.box;
      const nx = Math.max(box.x, Math.min(layout.screen.x, box.x + box.w));
      const ny = Math.max(box.y, Math.min(layout.screen.y, box.y + box.h));
      ctx.beginPath();
      ctx.moveTo(layout.screen.x, layout.screen.y);
      ctx.lineTo(nx, ny);
      ctx.strokeStyle = 'rgba(168, 122, 42, 0.82)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    for (const item of landmarks) {
      const screen = landmarkScreen(item);
      const selected = item.place.id === selectedId && placeSites(item.place)[selectedSiteIndex]?.id === item.site.id;
      const hovered = item.id === hoverLandmarkId;
      const r = compact() ? 4.4 : 4.1;
      ctx.beginPath();
      ctx.moveTo(screen.x, screen.y - r);
      ctx.lineTo(screen.x + r, screen.y);
      ctx.lineTo(screen.x, screen.y + r);
      ctx.lineTo(screen.x - r, screen.y);
      ctx.closePath();
      ctx.fillStyle = selected || hovered ? '#0f4c5c' : '#d4a017';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = selected || hovered ? '#f4d27a' : '#8a1c1c';
      ctx.stroke();
    }
    ctx.font = `600 ${fontPx()}px "WenQuanYi Micro Hei", "Noto Sans CJK TC", "Noto Sans TC", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    for (const item of landmarks) {
      const layout = layouts.get(item.id);
      if (!layout) continue;
      const x = Math.round(layout.box.x);
      const y = Math.round(layout.box.y + layout.box.h * 0.78);
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = '#f7f6f2';
      ctx.fillStyle = '#5c4310';
      ctx.strokeText(layout.text, x, y);
      ctx.fillText(layout.text, x, y);
    }
  }

  function ensureA11yPins() {
    if (!pinLayer || pins.length === places.length) return;
    const fragment = document.createDocumentFragment();
    for (const place of places) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = place.labelPriority ? 'places-pin is-primary' : 'places-pin is-secondary';
      button.dataset.placePin = place.id;
      button.dataset.mapRegion = place.mapRegion || '';
      const hanName = Array.isArray(place.periodNames) ? place.periodNames[2] : place.periodNames?.han;
      button.setAttribute('aria-label', `${place.modern} · ${hanName || place.short}`);
      const label = document.createElement('span');
      label.dataset.placeLabel = place.id;
      button.append(label);
      fragment.append(button);
    }
    pinLayer.replaceChildren(fragment);
    pins = [...pinLayer.querySelectorAll('[data-place-pin]')];
  }

  function syncA11y(pinPlaces, layouts) {
    const clustered = clusterViewActive();
    const lod = lastLod;
    const matched = matchingPlaces();
    const matchedIds = new Set(matched.map((place) => place.id));
    const visibleIds = new Set(pinPlaces.map((place) => place.id));
    const nextKey = `${clustered ? 1 : 0}|${region}|${selectedDynastyList().join('+') || 'all'}|${query}|${selectedId}|${lod.tier}|${lod.shown}|${lod.subclusters.map((item) => item.id).join(';')}|${matched.map((place) => place.id).join(',')}`;
    if (clusterLayer) clusterLayer.toggleAttribute('hidden', !(clustered || lod.subclusters.length));
    if (pinLayer) pinLayer.toggleAttribute('hidden', clustered);
    ensureA11yPins();
    const keyChanged = nextKey !== a11yKey;
    if (keyChanged) {
      a11yKey = nextKey;
      if (clusterLayer) {
        if (clustered) {
          const fragment = document.createDocumentFragment();
          for (const item of clusterItems()) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'places-cluster';
            button.dataset.placeCluster = item.id;
            button.dataset.count = String(item.count);
            button.setAttribute('aria-label', `${regionLabel(item.id)} · ${item.count}`);
            button.textContent = `${regionLabel(item.id)} · ${item.count}`;
            fragment.append(button);
          }
          clusterLayer.replaceChildren(fragment);
        } else if (lod.subclusters.length) {
          const fragment = document.createDocumentFragment();
          for (const item of lod.subclusters) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'places-cluster places-subcluster';
            button.dataset.placeSubcluster = item.id;
            button.dataset.count = String(item.count);
            button.setAttribute('aria-label', `+${item.count}`);
            button.textContent = `+${item.count}`;
            fragment.append(button);
          }
          clusterLayer.replaceChildren(fragment);
        } else {
          clusterLayer.replaceChildren();
        }
      }
    }
    if (clustered) {
      for (const pin of pins) {
        pin.classList.add('is-hidden');
        pin.classList.add('is-label-hidden');
      }
      return;
    }
    if (animMode && !keyChanged) return;
    for (const pin of pins) {
      const place = byId.get(pin.dataset.placePin);
      const layout = place ? layouts.get(place.id) : null;
      const shown = matchedIds.has(pin.dataset.placePin) && visibleIds.has(pin.dataset.placePin);
      pin.classList.toggle('is-hidden', !shown);
      pin.classList.toggle('is-match', Boolean(query) && shown);
      pin.classList.toggle('is-selected', pin.dataset.placePin === selectedId);
      const labelHidden = !shown || !layout || !visibleIds.has(pin.dataset.placePin);
      pin.classList.toggle('is-label-hidden', labelHidden);
      const label = pin.querySelector('[data-place-label]');
      if (!label || !place) continue;
      const text = mapLabel(place);
      if (label.textContent !== text) label.textContent = text;
      if (layout && shown && !labelHidden) {
        const mapBox = screenBoxToMap(layout.box);
        const boxX = String(mapBox.x);
        const boxY = String(mapBox.y);
        const boxW = String(mapBox.w);
        const boxH = String(mapBox.h);
        if (label.dataset.boxX !== boxX) label.dataset.boxX = boxX;
        if (label.dataset.boxY !== boxY) label.dataset.boxY = boxY;
        if (label.dataset.boxW !== boxW) label.dataset.boxW = boxW;
        if (label.dataset.boxH !== boxH) label.dataset.boxH = boxH;
      } else if (label.dataset.boxX) {
        delete label.dataset.boxX;
        delete label.dataset.boxY;
        delete label.dataset.boxW;
        delete label.dataset.boxH;
      }
    }
  }

  function draw() {
    if (!canvas || !ctx) return;
    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) resizeCanvas();
    drawGeography();
    const lod = computeLod();
    const pinPlaces = lod.pinPlaces;
    const layouts = layoutLabels(pinPlaces);
    const landmarks = visibleLandmarks();
    separateLandmarkPins(landmarks);
    lastLandmarkLayouts = layoutLandmarkLabels(landmarks, layouts, pinPlaces);
    lod.subclusters = visibleSubclusters(lod.subclusters, pinPlaces, layouts);
    lastLod.subclusters = lod.subclusters;
    if (clusterViewActive()) drawClusters();
    else {
      drawPins(pinPlaces, layouts);
      drawSubclusters(lod.subclusters);
      drawLandmarks(landmarks, lastLandmarkLayouts);
    }
    canvas.dataset.landmarkCount = String(landmarks.length);
    canvas.dataset.viewBox = `${view.x} ${view.y} ${view.w} ${view.h}`;
    canvas.dataset.lodTier = String(lod.tier);
    canvas.dataset.lodShown = String(lod.shown);
    canvas.dataset.lodAvailable = String(lod.available);
    root.dataset.placesLodTier = String(lod.tier);
    syncA11y(pinPlaces, layouts);
    syncClusterToggle();
    updatePinCount();
    if (hoverLandmarkId) {
      const item = visibleLandmarks().find((entry) => entry.id === hoverLandmarkId);
      if (item) showLandmarkTooltip(item, landmarkScreen(item));
    } else if (hoverId) {
      const place = byId.get(hoverId);
      if (place) showTooltip(place, mapToScreen(place.x, place.y));
    }
    syncLandmarkA11y(landmarks, lastLandmarkLayouts);
  }

  function hitTest(clientX, clientY) {
    const { sx, sy } = canvasPoint(clientX, clientY);
    if (clusterViewActive()) {
      for (const item of clusterItems()) {
        const screen = mapToScreen(item.x, item.y);
        if (Math.hypot(sx - screen.x, sy - screen.y) <= item.radius + 4) return { type: 'cluster', id: item.id, screen };
      }
      return null;
    }
    let best = null;
    let bestDist = 12;
    for (const item of lastLod.subclusters) {
      const screen = mapToScreen(item.x, item.y);
      if (Math.hypot(sx - screen.x, sy - screen.y) <= item.radius + 4) return { type: 'subcluster', id: item.id, members: item.members, screen };
    }
    let landmarkHit = null;
    let landmarkDist = 12;
    for (const item of visibleLandmarks()) {
      const screen = landmarkScreen(item);
      const dist = Math.hypot(sx - screen.x, sy - screen.y);
      if (dist <= 11 && dist < landmarkDist) {
        landmarkHit = { type: 'landmark', id: item.id, placeId: item.place.id, siteId: item.site.id, screen };
        landmarkDist = dist;
      }
    }
    if (landmarkHit) return landmarkHit;
    for (const place of visiblePinPlaces()) {
      const screen = mapToScreen(place.x, place.y);
      const dist = Math.hypot(sx - screen.x, sy - screen.y);
      if (dist <= Math.max(bestDist, pinRadius(place) + 6) && dist < bestDist + 8) {
        best = { type: 'pin', id: place.id, screen };
        bestDist = dist;
      }
    }
    return best;
  }

  function updatePinCount() {
    if (!pinCountNode) return;
    const lod = lastLod;
    if (clusterViewActive()) {
      const template = payload.labels.pinCount || '{n}';
      pinCountNode.classList.remove('is-lod');
      pinCountNode.textContent = template.replace('{n}', String(clusterRegions.filter((id) => matchingPlaces().some((place) => place.mapRegion === id)).length));
      return;
    }
    if (!lod.searchOverride && lod.shown < lod.available) {
      const template = payload.labels.lodCount || '{shown} / {total}';
      pinCountNode.classList.add('is-lod');
      pinCountNode.textContent = template.replace('{shown}', String(lod.shown)).replace('{total}', String(lod.available));
      return;
    }
    const template = payload.labels.pinCount || '{n}';
    pinCountNode.classList.remove('is-lod');
    pinCountNode.textContent = template.replace('{n}', String(lod.searchOverride ? matchingPlaces().length : lod.shown));
  }

  function syncClusterToggle() {
    if (!clusterToggle) return;
    clusterToggle.setAttribute('aria-pressed', String(clusterMode));
    clusterToggle.textContent = clusterMode
      ? (payload.labels.clusters || clusterToggle.textContent)
      : (payload.labels.allPins || clusterToggle.textContent);
  }

  function sortedMatchingPlaces() {
    const locale = payload.locale === 'en' ? 'en' : 'zh-HK';
    return matchingPlaces().slice().sort((a, b) => {
      if (dynastySelected()) {
        const rank = dynastyRank(b) - dynastyRank(a);
        if (rank) return rank;
      }
      const left = sortKey === 'period' ? periodName(a) : sortKey === 'region' ? a.region : a.modern;
      const right = sortKey === 'period' ? periodName(b) : sortKey === 'region' ? b.region : b.modern;
      return String(left).localeCompare(String(right), locale) * sortDir;
    });
  }

  function timelineText(place) {
    return (place.timeline || []).map((step) => (Array.isArray(step) ? `${step[0]} ${step[1]}` : `${step.dynasty} ${step.name}`)).join(' → ');
  }

  function timelineSteps(place) {
    return (place.timeline || []).map((step) => (Array.isArray(step) ? { dynasty: step[0], name: step[1] } : step));
  }

  function siteSrc(site) {
    return site?.src || (site?.file ? assetHref(site.file) : '');
  }

  function sitesBadgeText(count) {
    return (payload.labels.sitesBadge || '{n}').replace('{n}', String(count));
  }

  function syncLandmarkA11y(landmarks, layouts) {
    if (!pinLayer) return;
    const fragmentIds = new Set(landmarks.map((item) => item.id));
    for (const pin of landmarkPins) {
      if (!fragmentIds.has(pin.dataset.landmarkPin)) pin.remove();
    }
    landmarkPins = [...pinLayer.querySelectorAll('[data-landmark-pin]')];
    const existing = new Set(landmarkPins.map((pin) => pin.dataset.landmarkPin));
    for (const item of landmarks) {
      if (existing.has(item.id)) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'places-pin is-landmark';
      button.dataset.landmarkPin = item.id;
      button.dataset.placeParent = item.place.id;
      button.dataset.siteId = item.site.id || '';
      button.setAttribute('aria-label', `${item.site.name} · ${item.place.modern}`);
      const label = document.createElement('span');
      label.dataset.landmarkLabel = item.id;
      button.append(label);
      pinLayer.append(button);
    }
    landmarkPins = [...pinLayer.querySelectorAll('[data-landmark-pin]')];
    const visible = new Set(landmarks.map((item) => item.id));
    for (const pin of landmarkPins) {
      const shown = visible.has(pin.dataset.landmarkPin);
      pin.classList.toggle('is-hidden', !shown);
      const layout = layouts.get(pin.dataset.landmarkPin);
      const label = pin.querySelector('[data-landmark-label]');
      pin.classList.toggle('is-label-hidden', !shown || !layout);
      if (!label) continue;
      const item = landmarks.find((entry) => entry.id === pin.dataset.landmarkPin);
      if (item && label.textContent !== item.site.name) label.textContent = item.site.name;
      if (layout && shown) {
        const mapBox = screenBoxToMap(layout.box);
        label.dataset.boxX = String(mapBox.x);
        label.dataset.boxY = String(mapBox.y);
        label.dataset.boxW = String(mapBox.w);
        label.dataset.boxH = String(mapBox.h);
      }
    }
  }

  function viewForLandmarks(place) {
    const sites = placeSites(place).filter((site) => Number.isFinite(site.x) && Number.isFinite(site.y));
    if (!sites.length) return viewForPlaces([place]);
    const xs = sites.map((site) => site.x);
    const ys = sites.map((site) => site.y);
    const padX = 3.4;
    const padY = 2.6;
    let minX = Math.min(...xs) - padX;
    let minY = Math.min(...ys) - padY;
    let maxX = Math.max(...xs) + padX;
    let maxY = Math.max(...ys) + padY;
    let w = Math.max(home.w / MAX_ZOOM, maxX - minX);
    let h = Math.max(home.h / MAX_ZOOM, maxY - minY);
    const aspect = home.w / home.h;
    if (w / h > aspect) h = w / aspect;
    else w = h * aspect;
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    let next = clampView({ x: cx - w / 2, y: cy - h / 2, w, h });
    if (home.w / next.w < TIER5_ZOOM) {
      const targetW = home.w / TIER5_ZOOM;
      const targetH = home.h / TIER5_ZOOM;
      next = clampView({ x: cx - targetW / 2, y: cy - targetH / 2, w: targetW, h: targetH });
    }
    return next;
  }

  function zoomToLandmarks(place, immediate) {
    if (clusterMode && clusterViewActive()) clusterMode = false;
    previousView = { ...view };
    animateTo(viewForLandmarks(place), Boolean(immediate));
  }

  function zoomOutFromLandmarks() {
    if (previousView) {
      const dest = { ...previousView };
      previousView = null;
      animateTo(dest, false);
      return;
    }
    resetView(false);
  }

  function cardMarkup(place) {
    const article = document.createElement('article');
    article.className = 'places-card';
    article.dataset.placeCard = place.id;
    article.dataset.mapRegion = place.mapRegion || '';
    if (place.id === selectedId) article.classList.add('is-selected');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'places-card-open';
    button.dataset.placeOpen = place.id;
    const photo = document.createElement('span');
    photo.className = 'places-card-photo';
    if (place.visitableSite) {
      const image = document.createElement('img');
      image.src = siteSrc(place.visitableSite);
      image.width = place.visitableSite.width;
      image.height = place.visitableSite.height;
      image.alt = place.visitableSite.name;
      image.loading = 'lazy';
      image.decoding = 'async';
      const badge = document.createElement('span');
      const illustration = place.visitableSite.kind === 'illustration';
      badge.className = illustration ? 'places-visitable-badge is-illustration' : 'places-visitable-badge';
      badge.textContent = illustration ? payload.labels.illustrationBadge : payload.labels.visitableBadge;
      photo.append(image, badge);
      const siteCount = placeSites(place).length;
      if (siteCount > 1) {
        const sitesBadge = document.createElement('span');
        sitesBadge.className = 'places-sites-badge';
        sitesBadge.textContent = sitesBadgeText(siteCount);
        photo.append(sitesBadge);
      }
    } else {
      photo.classList.add('places-card-empty');
      photo.textContent = payload.labels.noPhoto || '';
    }
    const body = document.createElement('span');
    body.className = 'places-card-body';
    const title = document.createElement('strong');
    title.textContent = place.modern;
    const subtitle = document.createElement('span');
    subtitle.textContent = place.visitableSite ? place.visitableSite.name : place.region;
    body.append(title, subtitle);
    button.append(photo, body);
    article.append(button);
    return article;
  }

  function renderCards() {
    if (!grid) return;
    const matched = matchingPlaces();
    const visible = matched.slice(0, shownLimit);
    grid.replaceChildren(...visible.map(cardMarkup));
    cards = [...grid.querySelectorAll('[data-place-card]')];
    if (countNode) {
      if (selectedDynasties.size && payload.labels.relevantCount) {
        countNode.textContent = payload.labels.relevantCount.replace('{n}', String(matched.length));
      } else if (payload.labels.shownCount) {
        countNode.textContent = payload.labels.shownCount
          .replace('{shown}', String(visible.length))
          .replace('{total}', String(matched.length));
      }
    }
    if (moreButton) {
      moreButton.hidden = visible.length >= matched.length;
      moreButton.textContent = payload.labels.showMore || moreButton.textContent;
    }
  }

  function rowMarkup(place) {
    const row = document.createElement('tr');
    row.id = `place-row-${place.id}`;
    row.dataset.placeRow = place.id;
    row.dataset.mapRegion = place.mapRegion || '';
    row.dataset.modern = place.modern;
    row.dataset.region = place.region;
    row.dataset.period = periodName(place);
    if (place.id === selectedId) row.classList.add('is-selected');
    const nameCell = document.createElement('th');
    nameCell.scope = 'row';
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.placeOpen = place.id;
    button.dataset.periodName = '';
    button.textContent = periodName(place);
    nameCell.append(button);
    const modern = document.createElement('td');
    modern.textContent = place.modern;
    const regionCell = document.createElement('td');
    regionCell.textContent = place.region;
    const timeline = document.createElement('td');
    timeline.textContent = timelineText(place);
    row.append(nameCell, modern, regionCell, timeline);
    return row;
  }

  function renderTable() {
    if (!tableBody) return;
    const matched = sortedMatchingPlaces();
    const visible = matched.slice(0, tableLimit);
    tableBody.replaceChildren(...visible.map(rowMarkup));
    rows = [...tableBody.querySelectorAll('[data-place-row]')];
    if (tableMoreButton) {
      tableMoreButton.hidden = visible.length >= matched.length;
      tableMoreButton.textContent = payload.labels.showMoreRows || payload.labels.showMore || tableMoreButton.textContent;
    }
  }

  function setHash(id) {
    const next = id ? `#place-${id}` : '';
    if ((location.hash || '') === next) return;
    history.replaceState(null, '', `${location.pathname}${location.search}${next}`);
  }

  function hashPlaceId() {
    const raw = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    if (!raw) return '';
    if (raw.startsWith('place-')) return raw.slice(6);
    return byId.has(raw) ? raw : '';
  }

  function lessonHref(entry) {
    if (typeof entry === 'string') return { href: localeHref(entry), label: payload.lessonLabels?.[entry] || entry };
    if (Array.isArray(entry)) return { href: localeHref(entry[0]), label: entry[1] };
    return entry;
  }

  function simulationHref(entry) {
    const id = Array.isArray(entry) ? entry[0] : entry;
    if (typeof id !== 'string') return entry;
    const path = id === payload.firstSimulationId ? 'simulations' : `simulations/${id}`;
    const label = Array.isArray(entry) ? entry[1] : (payload.simulationLabels?.[id] || id);
    return { href: `${localeHref(path)}#sim-${id}`, label };
  }

  function eventHref(entry) {
    const id = Array.isArray(entry) ? entry[0] : entry;
    if (typeof id !== 'string') return entry;
    const label = Array.isArray(entry) ? entry[1] : (payload.eventLabels?.[id] || id);
    return { href: `${localeHref('timeline')}#event-${id}`, label };
  }

  function renderInspector(id, options) {
    const place = byId.get(id);
    if (!place || !detail || !empty) return;
    if (id !== selectedId) selectedSiteIndex = 0;
    selectedId = id;
    const sites = placeSites(place);
    if (options?.siteId) {
      const index = sites.findIndex((site) => site.id === options.siteId);
      if (index >= 0) selectedSiteIndex = index;
    }
    if (selectedSiteIndex >= sites.length) selectedSiteIndex = 0;
    empty.hidden = true;
    detail.hidden = false;
    detail.querySelector('[data-places-kind]').textContent = payload.kinds[place.kind] || place.kind;
    detail.querySelector('[data-places-modern]').textContent = place.modern;
    detail.querySelector('[data-places-region]').textContent = place.region;
    const timeline = detail.querySelector('[data-places-timeline]');
    timeline.replaceChildren(...timelineSteps(place).map((step) => {
      const item = document.createElement('li');
      item.textContent = `${step.dynasty}　${step.name}`;
      return item;
    }));
    detail.querySelector('[data-places-significance]').textContent = place.significance;
    const visitable = detail.querySelector('[data-places-visitable]');
    if (visitable) {
      const site = sites[selectedSiteIndex] || place.visitableSite;
      visitable.hidden = !site;
      if (site) {
        const src = siteSrc(site);
        const image = visitable.querySelector('[data-places-visitable-img]');
        const link = visitable.querySelector('[data-places-visitable-link]');
        const open = visitable.querySelector('[data-places-visitable-open]');
        const credit = visitable.querySelector('[data-places-visitable-credit]');
        const license = visitable.querySelector('[data-places-visitable-license]');
        const badge = visitable.querySelector('[data-places-visitable-badge]');
        const photoCredit = visitable.querySelector('[data-places-visitable-photo-credit]');
        const illustrationCredit = visitable.querySelector('[data-places-visitable-illustration-credit]');
        const illustration = site.kind === 'illustration';
        image.src = src;
        image.alt = site.name;
        image.width = site.width;
        image.height = site.height;
        image.decoding = 'async';
        link.href = src;
        open.href = src;
        visitable.querySelector('[data-places-visitable-name]').textContent = site.name;
        visitable.querySelector('[data-places-visitable-note]').textContent = site.note;
        if (badge) {
          badge.textContent = illustration ? payload.labels.illustrationBadge : payload.labels.visitableBadge;
          badge.classList.toggle('is-illustration', illustration);
        }
        if (photoCredit) photoCredit.hidden = illustration;
        if (illustrationCredit) {
          illustrationCredit.hidden = !illustration;
          illustrationCredit.textContent = payload.labels.illustrationCredit || site.credit;
        }
        if (!illustration) {
          credit.href = site.url;
          credit.textContent = site.credit;
          license.textContent = site.license;
          if (site.licenseUrl) {
            license.href = site.licenseUrl;
            license.hidden = false;
          } else {
            license.removeAttribute('href');
          }
        }
        renderGallery(sites);
      }
    }
    const links = detail.querySelector('[data-places-links]');
    const items = [];
    for (const lesson of place.lessons || []) items.push([payload.labels.lessons, lessonHref(lesson)]);
    for (const simulation of place.simulations || []) items.push([payload.labels.simulations, simulationHref(simulation)]);
    for (const event of place.events || []) items.push([payload.labels.events, eventHref(event)]);
    links.replaceChildren(...items.map(([kind, link]) => {
      const item = document.createElement('li');
      const anchor = document.createElement('a');
      anchor.href = link.href;
      anchor.textContent = `${kind}：${link.label}`;
      item.append(anchor);
      return item;
    }));
    hideTooltip();
    rows.forEach((row) => row.classList.toggle('is-selected', row.dataset.placeRow === id));
    cards.forEach((card) => card.classList.toggle('is-selected', card.dataset.placeCard === id));
    if (!options || options.hash !== false) setHash(id);
    if (options?.keepView) {
      requestDraw();
    } else if (placeSites(place).length > 1) {
      if (clusterMode && clusterViewActive()) clusterMode = false;
      zoomToLandmarks(place, false);
    } else if (clusterViewActive()) {
      clusterMode = false;
      zoomToPlaces([place], false);
    } else if (!inViewport(place, 0) && !placeSites(place).some((site) => inViewport(site, 0))) {
      zoomToPlaces([place], false);
    } else {
      requestDraw();
    }
    if (!options || options.scroll !== false) inspector?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function renderGallery(sites) {
    const gallery = detail?.querySelector('[data-places-gallery]');
    if (!gallery) return;
    const multi = sites.length > 1;
    gallery.hidden = !multi;
    if (!multi) return;
    const count = gallery.querySelector('[data-places-gallery-count]');
    if (count) {
      count.textContent = (payload.labels.galleryCount || '{current} / {total}')
        .replace('{current}', String(selectedSiteIndex + 1))
        .replace('{total}', String(sites.length));
    }
    const thumbs = gallery.querySelector('[data-places-gallery-thumbs]');
    if (thumbs) {
      thumbs.replaceChildren(...sites.map((site, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.placesGalleryIndex = String(index);
        button.setAttribute('aria-pressed', String(index === selectedSiteIndex));
        button.setAttribute('aria-label', site.name);
        const image = document.createElement('img');
        image.src = siteSrc(site);
        image.alt = '';
        image.width = 80;
        image.height = 54;
        image.loading = 'lazy';
        image.decoding = 'async';
        button.append(image);
        return button;
      }));
    }
    const zoom = gallery.querySelector('[data-places-zoom-landmarks]');
    if (zoom) zoom.textContent = payload.labels.zoomLandmarks || zoom.textContent;
    const zoomOut = gallery.querySelector('[data-places-zoom-out-landmarks]');
    if (zoomOut) zoomOut.textContent = payload.labels.zoomOutLandmarks || zoomOut.textContent;
    const prev = gallery.querySelector('[data-places-gallery-prev]');
    const next = gallery.querySelector('[data-places-gallery-next]');
    if (prev) prev.textContent = payload.labels.galleryPrev || prev.textContent;
    if (next) next.textContent = payload.labels.galleryNext || next.textContent;
  }

  function shiftGallery(delta) {
    const place = byId.get(selectedId);
    const sites = placeSites(place);
    if (sites.length < 2) return;
    selectedSiteIndex = (selectedSiteIndex + delta + sites.length) % sites.length;
    renderInspector(selectedId, { hash: false, scroll: false, keepView: true, siteId: sites[selectedSiteIndex].id });
  }

  function applyFilters(options) {
    if (!options || options.resetPage !== false) {
      shownLimit = payload.pageSize || 25;
      tableLimit = payload.pageSize || 25;
    }
    renderCards();
    renderTable();
    requestDraw();
  }

  function regionTargetView(next) {
    if (next === 'all') return { ...home };
    if (next === 'gba') {
      let nextView = viewForPlaces(places.filter((place) => gbaCoreIds.has(place.id)));
      if (nextView.w > home.w / 16) {
        const cx = nextView.x + nextView.w / 2;
        const cy = nextView.y + nextView.h / 2;
        nextView = zoomTargetAt(nextView.w / (home.w / 16), cx, cy, nextView);
      }
      return nextView;
    }
    if (next === 'hongkong') {
      let nextView = viewForPlaces(places.filter((place) => hongKongIds.has(place.id)));
      if (nextView.w > home.w / 18) {
        const cx = nextView.x + nextView.w / 2;
        const cy = nextView.y + nextView.h / 2;
        nextView = zoomTargetAt(nextView.w / (home.w / 18), cx, cy, nextView);
      }
      return nextView;
    }
    if (next === 'jiangnan' || next === 'north' || next === 'west') {
      const members = next === 'jiangnan'
        ? places.filter((place) => place.mapRegion === 'jiangnan')
        : places.filter((place) => place.mapRegion === next);
      return clampRegionalView(viewForPlaces(members));
    }
    return viewForPlaces(places.filter((place) => (next === 'hongkong' ? hongKongIds.has(place.id) : place.mapRegion === next)));
  }

  function clampRegionalView(nextView) {
    const zoom = home.w / nextView.w;
    const target = Math.min(3.4, Math.max(2.2, zoom));
    if (Math.abs(target - zoom) < 0.02) return nextView;
    const cx = nextView.x + nextView.w / 2;
    const cy = nextView.y + nextView.h / 2;
    return zoomTargetAt(target / zoom, cx, cy, nextView);
  }

  function selectRegion(next, zoom) {
    region = next || 'all';
    regionButtons.forEach((item) => item.setAttribute('aria-pressed', String(item.dataset.placesRegion === region)));
    applyFilters();
    if (!zoom) return;
    animateTo(regionTargetView(region), false);
  }

  function bindUi() {
    function syncDynastyButtons() {
      periodButtons.forEach((item) => {
        const id = item.dataset.placesPeriod || 'all';
        const pressed = id === 'all' ? selectedDynasties.size === 0 : selectedDynasties.has(id);
        item.setAttribute('aria-pressed', String(pressed));
      });
    }

    periodButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const id = button.dataset.placesPeriod || 'all';
        if (id === 'all') selectedDynasties.clear();
        else if (selectedDynasties.has(id)) selectedDynasties.delete(id);
        else selectedDynasties.add(id);
        syncDynastyButtons();
        applyFilters();
        if (region === 'all' && !query) animateTo({ ...home }, false);
      });
    });

    regionButtons.forEach((button) => {
      button.addEventListener('click', () => {
        selectRegion(button.dataset.placesRegion || 'all', true);
      });
    });

    searchInput?.addEventListener('input', () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => {
        query = searchInput.value.trim();
        applyFilters();
        const visible = matchingPlaces();
        if (!query) resetView(false);
        else if (visible.length === 1) {
          zoomToPlaces(visible, false);
          renderInspector(visible[0].id);
        } else if (visible.length > 0) zoomToPlaces(visible, false);
      }, 120);
    });

    moreButton?.addEventListener('click', () => {
      shownLimit += payload.pageSize || 25;
      renderCards();
    });

    tableMoreButton?.addEventListener('click', () => {
      tableLimit += payload.pageSize || 25;
      renderTable();
    });

    clusterToggle?.addEventListener('click', () => {
      clusterMode = !clusterMode;
      if (clusterMode && (region !== 'all' || query)) {
        query = '';
        if (searchInput) searchInput.value = '';
        selectRegion('all', true);
        return;
      }
      applyFilters({ resetPage: false });
    });

    root.addEventListener('click', (event) => {
      const cluster = event.target.closest('[data-place-cluster]');
      if (cluster && root.contains(cluster)) {
        selectRegion(cluster.dataset.placeCluster, true);
        return;
      }
      const subcluster = event.target.closest('[data-place-subcluster]');
      if (subcluster && root.contains(subcluster)) {
        const item = lastLod.subclusters.find((entry) => entry.id === subcluster.dataset.placeSubcluster);
        if (item) zoomToPlaces(item.members, false);
        return;
      }
      const landmark = event.target.closest('[data-landmark-pin]');
      if (landmark && root.contains(landmark)) {
        if (dragMoved) return;
        renderInspector(landmark.dataset.placeParent, { siteId: landmark.dataset.siteId, keepView: true });
        return;
      }
      const pin = event.target.closest('[data-place-pin]');
      if (pin && root.contains(pin)) {
        if (dragMoved) return;
        renderInspector(pin.dataset.placePin);
        return;
      }
      if (event.target.closest('[data-places-gallery-prev]')) {
        shiftGallery(-1);
        return;
      }
      if (event.target.closest('[data-places-gallery-next]')) {
        shiftGallery(1);
        return;
      }
      const thumb = event.target.closest('[data-places-gallery-index]');
      if (thumb && root.contains(thumb)) {
        const place = byId.get(selectedId);
        const sites = placeSites(place);
        const index = Number(thumb.dataset.placesGalleryIndex);
        if (sites[index]) renderInspector(selectedId, { hash: false, scroll: false, keepView: true, siteId: sites[index].id });
        return;
      }
      if (event.target.closest('[data-places-zoom-landmarks]')) {
        const place = byId.get(selectedId);
        if (place) zoomToLandmarks(place, false);
        return;
      }
      if (event.target.closest('[data-places-zoom-out-landmarks]')) {
        zoomOutFromLandmarks();
        return;
      }
      const open = event.target.closest('[data-place-open]');
      if (open && root.contains(open)) renderInspector(open.dataset.placeOpen);
    });

    root.addEventListener('keydown', (event) => {
      const cluster = event.target.closest('[data-place-cluster]');
      if (cluster && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        selectRegion(cluster.dataset.placeCluster, true);
        return;
      }
      const pin = event.target.closest('[data-place-pin]');
      if (pin && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        renderInspector(pin.dataset.placePin);
      }
    });

    root.querySelectorAll('[data-places-sort]').forEach((button) => {
      button.addEventListener('click', () => {
        const key = button.dataset.placesSort;
        if (sortKey === key) sortDir *= -1;
        else {
          sortKey = key;
          sortDir = 1;
        }
        tableLimit = payload.pageSize || 25;
        renderTable();
      });
    });

    root.querySelectorAll('[data-places-zoom]').forEach((button) => {
      button.addEventListener('click', () => {
        const action = button.dataset.placesZoom;
        if (action === 'reset') resetView(false);
        else zoomAt(action === 'in' ? 1.35 : 1 / 1.35, view.x + view.w / 2, view.y + view.h / 2, false);
      });
    });

    if (canvas && mapWrap) {
      mapWrap.addEventListener('wheel', (event) => {
        event.preventDefault();
        wheelZoom(event);
      }, { passive: false });

      const onPointerDown = (event) => {
        canvas.setPointerCapture?.(event.pointerId);
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
        if (pointers.size === 2) {
          const pts = [...pointers.values()];
          pinchStart = {
            dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1,
            view: { ...view },
            mid: wrapPoint((pts[0].x + pts[1].x) / 2, (pts[0].y + pts[1].y) / 2, view),
          };
          dragging = false;
          dragStart = null;
          return;
        }
        const hit = hitTest(event.clientX, event.clientY);
        if (hit) {
          dragMoved = false;
          return;
        }
        dragging = true;
        dragMoved = false;
        dragStart = { x: event.clientX, y: event.clientY, view: { ...view } };
        stopLoop();
        targetView = { ...view };
      };

      const onPointerMove = (event) => {
        if (pointers.has(event.pointerId)) pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
        if (pointers.size === 2 && pinchStart) {
          const pts = [...pointers.values()];
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
          const factor = dist / pinchStart.dist;
          view = zoomTargetAt(factor, pinchStart.mid.x, pinchStart.mid.y, pinchStart.view);
          targetView = { ...view };
          requestDraw();
          return;
        }
        if (dragging && dragStart) {
          const dx = event.clientX - dragStart.x;
          const dy = event.clientY - dragStart.y;
          if (Math.hypot(dx, dy) > 3) dragMoved = true;
          view = clampView({
            x: dragStart.view.x - (dx / cssW) * dragStart.view.w,
            y: dragStart.view.y - (dy / cssH) * dragStart.view.h,
            w: dragStart.view.w,
            h: dragStart.view.h,
          });
          targetView = { ...view };
          requestDraw();
          return;
        }
        const hit = hitTest(event.clientX, event.clientY);
        hoverHit = hit;
        canvas.classList.toggle('is-hot', Boolean(hit));
        if (hit?.type === 'landmark') {
          const changed = hoverLandmarkId !== hit.id || hoverId;
          hoverLandmarkId = hit.id;
          hoverId = '';
          const item = visibleLandmarks().find((entry) => entry.id === hit.id);
          if (item) showLandmarkTooltip(item, hit.screen);
          if (changed) requestDraw();
        } else if (hit?.type === 'pin') {
          const changed = hoverId !== hit.id || hoverLandmarkId;
          hoverId = hit.id;
          hoverLandmarkId = '';
          showTooltip(byId.get(hit.id), hit.screen);
          if (changed) requestDraw();
        } else if (hoverId || hoverLandmarkId) {
          hoverId = '';
          hoverLandmarkId = '';
          hideTooltip();
          requestDraw();
        }
      };

      const endPointer = (event) => {
        pointers.delete(event.pointerId);
        if (pointers.size < 2) pinchStart = null;
        if (dragging) {
          dragging = false;
          dragStart = null;
          setTimeout(() => { dragMoved = false; }, 0);
        }
      };

      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerup', (event) => {
        const hit = hitTest(event.clientX, event.clientY);
        endPointer(event);
        if (dragMoved || pinchStart) return;
        if (hit?.type === 'cluster') selectRegion(hit.id, true);
        else if (hit?.type === 'subcluster') zoomToPlaces(hit.members, false);
        else if (hit?.type === 'landmark') renderInspector(hit.placeId, { siteId: hit.siteId, keepView: true });
        else if (hit?.type === 'pin') renderInspector(hit.id);
      });
      canvas.addEventListener('pointercancel', endPointer);
      canvas.addEventListener('pointerleave', () => {
        if (hoverId || hoverLandmarkId) {
          hoverId = '';
          hoverLandmarkId = '';
          hoverHit = null;
          hideTooltip();
          canvas.classList.remove('is-hot');
          requestDraw();
        }
      });

      canvas.addEventListener('keydown', (event) => {
        const pan = 0.12;
        if (event.key === '+' || event.key === '=') {
          event.preventDefault();
          zoomAt(1.35, view.x + view.w / 2, view.y + view.h / 2, false);
        } else if (event.key === '-' || event.key === '_') {
          event.preventDefault();
          zoomAt(1 / 1.35, view.x + view.w / 2, view.y + view.h / 2, false);
        } else if (event.key === '0') {
          event.preventDefault();
          resetView(false);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          animateTo({ ...view, x: view.x - view.w * pan }, false);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          animateTo({ ...view, x: view.x + view.w * pan }, false);
        } else if (event.key === 'ArrowUp') {
          event.preventDefault();
          animateTo({ ...view, y: view.y - view.h * pan }, false);
        } else if (event.key === 'ArrowDown') {
          event.preventDefault();
          animateTo({ ...view, y: view.y + view.h * pan }, false);
        }
      });
    }

    window.addEventListener('resize', () => {
      resizeCanvas();
      requestDraw();
    });
    window.addEventListener('hashchange', () => {
      const id = hashPlaceId();
      if (id && byId.has(id)) renderInspector(id, { hash: false });
    });
  }

  async function boot() {
    bindUi();
    resizeCanvas();
    const [response, mapResponse] = await Promise.all([
      fetch(dataUrl),
      mapUrl ? fetch(mapUrl) : Promise.resolve(null),
    ]);
    payload = await response.json();
    if (mapResponse) mapPaths = parseMap(await mapResponse.json());
    places = (payload.places || []).map(expandPlace);
    byId = new Map(places.map((place) => [place.id, place]));
    neighbourCache.clear();
    for (const place of places) neighbourCount(place);
    shownLimit = payload.pageSize || 25;
    tableLimit = payload.pageSize || 25;
    for (const id of payload.hongKongIds || []) hongKongIds.add(id);
    for (const id of payload.gbaCoreIds || []) gbaCoreIds.add(id);
    for (const id of payload.jiangnanCoreIds || []) jiangnanCoreIds.add(id);
    for (const id of payload.nationalHubIds || DEFAULT_NATIONAL_HUBS) nationalHubIds.add(id);
    const keyPlaces = payload.dynastyKeyPlaces || DEFAULT_DYNASTY_KEY_PLACES;
    for (const [dynastyId, spec] of Object.entries(keyPlaces)) {
      dynastyCapitals.set(dynastyId, spec.capitals || []);
      dynastyKeyCities.set(dynastyId, spec.keyCities || []);
    }
    warmLabelGlyphs();
    warmDenseLayout();
    ensureA11yPins();
    applyFilters();
    view = { ...home };
    targetView = { ...home };
    draw();
    const deepLink = hashPlaceId();
    if (deepLink && byId.has(deepLink)) renderInspector(deepLink, { hash: false, scroll: false });
    root.setAttribute('data-places-ready', 'true');
    root.__placesMap = {
      getView: () => ({ ...view }),
      isAnimating: () => Boolean(animMode || animRaf),
      getLod: () => ({
        tier: lastLod.tier,
        zoom: zoomLevel(),
        shown: lastLod.shown,
        available: lastLod.available,
        labels: lastLod.pinPlaces.length,
        clusters: clusterViewActive() ? clusterItems().length : lastLod.subclusters.length,
        pinIds: lastLod.pinPlaces.map((place) => place.id),
        landmarks: visibleLandmarks().map((item) => item.id),
        landmarkLabels: [...lastLandmarkLayouts.keys()],
        maxZoom: MAX_ZOOM,
      }),
      zoomToLandmarks: (id) => {
        const place = byId.get(id);
        if (place) zoomToLandmarks(place, true);
      },
      selectPlace: (placeId) => renderInspector(placeId, { scroll: false }),
      selectSite: (placeId, siteId) => renderInspector(placeId, { siteId, keepView: true, scroll: false }),
      getLabelBoxes: () => [...(pinLayer?.querySelectorAll('[data-place-label]') || [])]
        .filter((label) => {
          const pin = label.closest('[data-place-pin]');
          return pin && !pin.classList.contains('is-label-hidden');
        })
        .map((label) => ({
          id: label.dataset.placeLabel,
          x: Number(label.dataset.boxX),
          y: Number(label.dataset.boxY),
          w: Number(label.dataset.boxW),
          h: Number(label.dataset.boxH),
        })),
    };
  }

  boot().catch((error) => {
    console.error(error);
  });
})();
