import { LOCALE_PATH } from './i18n';
import { getTimelineEvent, getTopic, topicPath, uiText } from './data';
import { historicalPlaces, placeAtlas } from './places';
import { getWarSimulation, warSimulations } from './simulations';
import type { Locale } from './types';

export const PLACES_PAGE_SIZE = 25;

export const HONG_KONG_PLACE_IDS = [
  'hongkong', 'central-hk', 'sheungwan', 'aberdeen', 'stanley', 'kowloon-walled-city', 'shatin',
  'tuenmun', 'pingshan', 'yuenlong', 'fanling', 'taipo', 'saikung', 'lantau', 'cheungchau',
  'tsuenwan', 'wanchai', 'saiyingpun', 'tsimshatsui', 'shamshuipo', 'pokfulam',
] as const;

export const GBA_CORE_IDS = [
  'guangzhou', 'foshan', 'humen', 'shenzhen', 'hongkong', 'central-hk', 'sheungwan', 'aberdeen', 'stanley',
  'tuenmun', 'pingshan', 'yuenlong', 'fanling', 'taipo', 'saikung', 'lantau', 'cheungchau', 'kowloon-walled-city', 'shatin', 'macau',
  'kaiping', 'yashan', 'zhongshan', 'zhuhai', 'zhaoqing', 'huizhou', 'meizhou', 'shaoguan', 'zhanjiang', 'dongguan',
  'tsuenwan', 'wanchai', 'yangjiang', 'saiyingpun', 'tsimshatsui', 'qingyuan', 'shamshuipo', 'pokfulam', 'maoming',
] as const;

export const JIANGNAN_CORE_IDS = [
  'shanghai', 'suzhou', 'wuxi', 'zhenjiang', 'yangzhou', 'nanjing',
  'hangzhou', 'liangzhu', 'shaoxing', 'hemudu', 'ningbo',
  'jiaxing', 'huzhou', 'changzhou', 'nantong', 'huaian',
] as const;

export const NATIONAL_HUB_IDS = [
  'xian', 'luoyang', 'beijing', 'nanjing', 'kaifeng', 'hangzhou',
  'guangzhou', 'hongkong', 'dunhuang', 'lhasa', 'taipei', 'chengdu',
  'wuhan', 'shanghai', 'shenyang', 'kashgar', 'harbin', 'kunming',
] as const;

export const PLACE_PERIOD_FILTERS = [
  'prehistoric-xia-shang-zhou',
  'qin-han',
  'three-kingdoms-jin-nb',
  'sui-tang',
  'song-yuan',
  'ming',
  'qing',
  's3',
] as const;

export const PLACE_DYNASTY_FILTERS = [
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
] as const;

export function orderedHistoricalPlaces() {
  const priority = historicalPlaces.filter((place) => place.labelPriority);
  const rest = historicalPlaces.filter((place) => !place.labelPriority);
  return [...priority, ...rest];
}

export function featuredHistoricalPlaces(limit = PLACES_PAGE_SIZE) {
  return orderedHistoricalPlaces().slice(0, limit);
}

export function placesDataFile(locale: Locale) {
  if (locale === 'zh-CN') return 'data/places-zh-cn.json';
  if (locale === 'en') return 'data/places-en.json';
  return 'data/places-zh-hk.json';
}

const COMMONS_FILE_PREFIX = 'https://commons.wikimedia.org/wiki/File:';
const LICENSE_URLS: Record<string, string> = {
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

function compactSite(site: NonNullable<(typeof historicalPlaces)[number]['visitableSite']>, locale: Locale, fileId?: string) {
  const illustration = site.kind === 'illustration';
  const payload: Record<string, unknown> = {
    n: site.name[locale],
    o: site.note[locale],
    y: site.height,
  };
  if (site.width !== 800) payload.w = site.width;
  if (illustration) payload.k = 1;
  else {
    if (site.credit) payload.c = site.credit;
    if (site.url) payload.u = site.url.startsWith(COMMONS_FILE_PREFIX) ? site.url.slice(COMMONS_FILE_PREFIX.length) : site.url;
    if (site.license) payload.l = site.license;
    if (site.licenseUrl && LICENSE_URLS[site.license ?? ''] !== site.licenseUrl) payload.h = site.licenseUrl;
  }
  if (site.id) payload.i = site.id;
  if (Number.isFinite(site.x) && Number.isFinite(site.y)) {
    payload.px = site.x;
    payload.py = site.y;
  }
  const expectedFile = fileId ? `images/places/${fileId}.jpg` : '';
  if (site.file && site.file !== expectedFile) payload.p = site.file;
  return payload;
}

function compactGallery(place: (typeof historicalPlaces)[number], locale: Locale) {
  if (!place.visitableSites?.length) return undefined;
  return place.visitableSites.map((site) => compactSite(site, locale, site.id));
}

export function placesClientPayload(locale: Locale, base: string) {
  const lessonLabels: Record<string, string> = {};
  const simulationLabels: Record<string, string> = {};
  const eventLabels: Record<string, string> = {};
  const nameDict: string[] = [];
  const nameIndex = new Map<string, number>();
  const internName = (name: string) => {
    const existing = nameIndex.get(name);
    if (existing !== undefined) return existing;
    const next = nameDict.length;
    nameDict.push(name);
    nameIndex.set(name, next);
    return next;
  };
  const places = orderedHistoricalPlaces().map((place) => {
    const dynastyNames = PLACE_DYNASTY_FILTERS.map((id) => {
      const name = place.dynastyNames?.[id];
      if (!name) throw new Error(`Place ${place.id} missing dynasty name ${id}`);
      return name[locale];
    });
    const knownNames = new Set([
      place.modern[locale],
      place.short[locale],
      place.region[locale],
      ...dynastyNames,
      ...place.timeline.flatMap((step) => [step.dynasty[locale], step.name[locale]]),
    ]);
    const aliases = place.aliases.filter((alias) => !knownNames.has(alias));
    const relevantMask = PLACE_DYNASTY_FILTERS.reduce((mask, id, index) => (
      place.relevantDynasties?.includes(id) ? mask | (1 << index) : mask
    ), 0);
    if (!relevantMask) throw new Error(`Place ${place.id} needs at least one relevant dynasty`);
    const entry: Record<string, unknown> = {
      i: place.id,
      k: place.kind,
      r: place.mapRegion || '',
      x: place.x,
      y: place.y,
      m: place.modern[locale],
      s: place.short[locale],
      g: place.region[locale],
      a: aliases.length >= 2 ? aliases : place.aliases,
      n: dynastyNames.map((name) => (name === place.short[locale] ? -1 : internName(name))),
      d: relevantMask,
      t: place.timeline.map((step) => [step.dynasty[locale], step.name[locale]]),
      z: place.significance[locale],
    };
    if (place.labelPriority) entry.p = 1;
    if (place.lessons.length) {
      entry.l = place.lessons.map((lesson) => {
        const path = topicPath(lesson.periodId, lesson.topicId);
        lessonLabels[path] = getTopic(lesson.periodId, lesson.topicId).name[locale];
        return path;
      });
    }
    if (place.simulations.length) {
      entry.v = place.simulations.map((id) => {
        simulationLabels[id] = getWarSimulation(id).title[locale];
        return id;
      });
    }
    if (place.events.length) {
      entry.e = place.events.map((id) => {
        const event = getTimelineEvent(id);
        if (!event) throw new Error(`Unknown place event: ${id}`);
        eventLabels[id] = event.title[locale];
        return id;
      });
    }
    const site = place.visitableSite ? compactSite(place.visitableSite, locale, place.id) : undefined;
    if (site) entry.f = site;
    const gallery = compactGallery(place, locale);
    if (gallery) entry.vs = gallery;
    return entry;
  });

  return {
    locale,
    base,
    localePrefix: LOCALE_PATH[locale],
    firstSimulationId: warSimulations[0].id,
    pageSize: PLACES_PAGE_SIZE,
    periodFilters: [...PLACE_DYNASTY_FILTERS],
    dynastyKeyPlaces: placeAtlas.dynastyKeyPlaces,
    nameDict,
    hongKongIds: [...HONG_KONG_PLACE_IDS],
    gbaCoreIds: [...GBA_CORE_IDS],
    jiangnanCoreIds: [...JIANGNAN_CORE_IDS],
    nationalHubIds: [...NATIONAL_HUB_IDS],
    lessonLabels,
    simulationLabels,
    eventLabels,
    places,
    kinds: {
      capital: uiText('placesKindCapital', locale),
      port: uiText('placesKindPort', locale),
      hongkong: uiText('placesKindHongKong', locale),
      frontier: uiText('placesKindFrontier', locale),
      pass: uiText('placesKindPass', locale),
      battle: uiText('placesKindBattle', locale),
      city: uiText('placesKindCity', locale),
    },
    labels: {
      lessons: uiText('placesLessonLink', locale),
      simulations: uiText('placesSimLink', locale),
      events: uiText('placesEventLink', locale),
      openPhoto: uiText('placesOpenPhoto', locale),
      cardCount: uiText('placesCardCount', locale),
      shownCount: uiText('placesShownCount', locale),
      relevantCount: uiText('placesRelevantCount', locale),
      dynastyMultiHint: uiText('placesDynastyMultiHint', locale),
      showMore: uiText('placesShowMore', locale),
      showMoreRows: uiText('placesShowMoreRows', locale),
      visitableBadge: uiText('placesVisitableBadge', locale),
      illustrationBadge: uiText('placesIllustrationBadge', locale),
      illustrationCredit: uiText('placesIllustrationCredit', locale),
      noPhoto: uiText('placesNoPhoto', locale),
      clusters: uiText('placesClusters', locale),
      allPins: uiText('placesAllPins', locale),
      pinCount: uiText('placesPinCount', locale),
      lodCount: uiText('placesLodCount', locale),
      sitesBadge: uiText('placesSitesBadge', locale),
      galleryPrev: uiText('placesGalleryPrev', locale),
      galleryNext: uiText('placesGalleryNext', locale),
      galleryCount: uiText('placesGalleryCount', locale),
      zoomLandmarks: uiText('placesZoomLandmarks', locale),
      zoomOutLandmarks: uiText('placesZoomOutLandmarks', locale),
      regionNorth: uiText('placesRegionNorth', locale),
      regionJiangnan: uiText('placesRegionJiangnan', locale),
      regionGba: uiText('placesRegionGba', locale),
      regionHongKong: uiText('placesRegionHongKong', locale),
      regionWest: uiText('placesRegionWest', locale),
    },
  };
}
