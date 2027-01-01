import { localeHref } from './i18n';
import { getTimelineEvent, getTopic, topicPath, uiText } from './data';
import { historicalPlaces } from './places';
import { getWarSimulation, simulationPath } from './simulations';
import type { Locale } from './types';

export const PLACES_PAGE_SIZE = 24;

export const HONG_KONG_PLACE_IDS = [
  'hongkong', 'central-hk', 'sheungwan', 'aberdeen', 'stanley', 'kowloon-walled-city', 'shatin',
  'tuenmun', 'pingshan', 'yuenlong', 'fanling', 'taipo', 'saikung', 'lantau', 'cheungchau',
  'tsuenwan', 'wanchai', 'saiyingpun', 'tsimshatsui', 'shamshuipo', 'pokfulam',
] as const;

export const GBA_CORE_IDS = [
  'guangzhou', 'foshan', 'humen', 'shenzhen', 'hongkong', 'central-hk', 'sheungwan', 'aberdeen', 'stanley',
  'tuenmun', 'pingshan', 'yuenlong', 'fanling', 'taipo', 'saikung', 'lantau', 'cheungchau', 'kowloon-walled-city', 'shatin', 'macau',
  'kaiping', 'yashan', 'zhongshan', 'zhuhai', 'zhaoqing', 'huizhou', 'meizhou', 'shaoguan', 'zhanjiang', 'dongguan',
  'tsuenwan', 'wanchai', 'yangjiang', 'saiyingpun', 'tsimshatsui', 'shamshuipo', 'pokfulam',
] as const;

export const JIANGNAN_CORE_IDS = [
  'shanghai', 'suzhou', 'wuxi', 'zhenjiang', 'yangzhou', 'nanjing',
  'hangzhou', 'liangzhu', 'shaoxing', 'hemudu', 'ningbo',
  'jiaxing', 'huzhou', 'changzhou', 'nantong', 'huaian',
] as const;

export function searchBlob(place: (typeof historicalPlaces)[number]) {
  return [
    place.id,
    ...place.aliases,
    ...Object.values(place.modern),
    ...Object.values(place.short),
    ...Object.values(place.region),
    ...Object.values(place.periodNames).flatMap((name) => Object.values(name)),
    ...place.timeline.flatMap((step) => [...Object.values(step.dynasty), ...Object.values(step.name)]),
    ...(place.visitableSite ? Object.values(place.visitableSite.name) : []),
  ].join(' ').toLowerCase();
}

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

export function placesClientPayload(locale: Locale, base: string) {
  const places = orderedHistoricalPlaces().map((place) => ({
    id: place.id,
    kind: place.kind,
    mapRegion: place.mapRegion || '',
    labelPriority: Boolean(place.labelPriority),
    x: place.x,
    y: place.y,
    modern: place.modern[locale],
    short: place.short[locale],
    region: place.region[locale],
    periodNames: Object.fromEntries(Object.entries(place.periodNames).map(([id, name]) => [id, name[locale]])),
    allPeriodName: place.short[locale],
    timeline: place.timeline.map((step) => ({ dynasty: step.dynasty[locale], name: step.name[locale] })),
    significance: place.significance[locale],
    search: searchBlob(place),
    lessons: place.lessons.map((lesson) => ({
      href: localeHref(locale, topicPath(lesson.periodId, lesson.topicId), base),
      label: getTopic(lesson.periodId, lesson.topicId).name[locale],
    })),
    simulations: place.simulations.map((id) => ({
      href: `${localeHref(locale, simulationPath(id), base)}#sim-${id}`,
      label: getWarSimulation(id).title[locale],
    })),
    events: place.events.map((id) => {
      const event = getTimelineEvent(id);
      if (!event) throw new Error(`Unknown place event: ${id}`);
      return {
        href: `${localeHref(locale, 'timeline', base)}#event-${id}`,
        label: event.title[locale],
      };
    }),
    visitableSite: place.visitableSite
      ? {
          kind: place.visitableSite.kind === 'illustration' ? 'illustration' : 'photo',
          name: place.visitableSite.name[locale],
          note: place.visitableSite.note[locale],
          src: `${base}${place.visitableSite.file}`,
          width: place.visitableSite.width,
          height: place.visitableSite.height,
          credit: place.visitableSite.kind === 'illustration'
            ? uiText('placesIllustrationCredit', locale)
            : place.visitableSite.credit,
          url: place.visitableSite.url ?? '',
          license: place.visitableSite.license ?? '',
          licenseUrl: place.visitableSite.licenseUrl ?? '',
        }
      : null,
  }));

  return {
    locale,
    pageSize: PLACES_PAGE_SIZE,
    hongKongIds: [...HONG_KONG_PLACE_IDS],
    gbaCoreIds: [...GBA_CORE_IDS],
    jiangnanCoreIds: [...JIANGNAN_CORE_IDS],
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
      showMore: uiText('placesShowMore', locale),
      visitableBadge: uiText('placesVisitableBadge', locale),
      illustrationBadge: uiText('placesIllustrationBadge', locale),
      illustrationCredit: uiText('placesIllustrationCredit', locale),
      noPhoto: uiText('placesNoPhoto', locale),
      clusters: uiText('placesClusters', locale),
      allPins: uiText('placesAllPins', locale),
      pinCount: uiText('placesPinCount', locale),
      regionNorth: uiText('placesRegionNorth', locale),
      regionJiangnan: uiText('placesRegionJiangnan', locale),
      regionGba: uiText('placesRegionGba', locale),
      regionHongKong: uiText('placesRegionHongKong', locale),
      regionWest: uiText('placesRegionWest', locale),
    },
  };
}
