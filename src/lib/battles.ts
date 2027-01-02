import battlesJson from '../data/battles.json';
import { allGlossary, allFigures, getComic, getTimelineEvent, uiText } from './data';
import { diagramsById } from './diagrams';
import { glossaryVisual } from './glossary-visuals';
import {
  glossaryLocatorHighlight,
  glossaryMapLocator,
  type GlossaryLocatorScope,
  type LocatorHighlight,
} from './glossary-map-locators';
import { historicalPlaces } from './places';
import { simulationPath } from './simulations';
import { localeHref } from './i18n';
import type { Locale, Localized } from './types';

export type BattleGrade = 'S1' | 'S2' | 'S3';
export type BattleWarfareType =
  | 'naval'
  | 'siege'
  | 'cavalry-field'
  | 'mountain-ambush'
  | 'coastal-modern'
  | 'modern-guerrilla';
export type BattleContext = 'unity-division' | 'frontier' | 'modern-resistance' | 'regime-change';

export interface BattleCommander {
  name: Localized;
  figureId?: string;
}

export interface BattleLinks {
  places?: string[];
  timeline?: string[];
  comics?: string[];
  simulations?: string[];
  diagrams?: string[];
}

export interface GinDrinkersSpotlight {
  title: Localized;
  edbFocus: Localized;
  body: Localized;
}

export interface BattleRecord {
  year: number;
  yearLabel: Localized;
  grade: BattleGrade;
  dynastyId: string;
  dynasty: Localized;
  warfareType: BattleWarfareType;
  context: BattleContext;
  legendary?: boolean;
  result: Localized;
  belligerents: Localized;
  commanders: BattleCommander[];
  turningPoint: Localized;
  significance: Localized;
  inquiry: Localized;
  edbFocus?: Localized;
  ginDrinkers?: GinDrinkersSpotlight;
  links: BattleLinks;
}

export interface BattleVisuals {
  scene: string;
  map: string;
  primaryIsMap: boolean;
}

export interface BattlePageEntry {
  id: string;
  record: BattleRecord;
  term: Localized;
  short: Localized;
  scene: string;
  map: string;
  primaryIsMap: boolean;
  locator: LocatorHighlight;
  locatorScope: GlossaryLocatorScope;
  locatorCaption: Localized;
  locatorLon: number;
  locatorLat: number;
  locatorBbox?: [number, number, number, number];
  locatorPoints?: [number, number][];
  search: string;
}

const battles = battlesJson as Record<string, BattleRecord>;
const glossaryById = new Map(allGlossary.map((term) => [term.id, term]));
const figureIds = new Set(allFigures.map((figure) => figure.id));
const placeById = new Map(historicalPlaces.map((place) => [place.id, place]));

export const battleChinaViewBox = '430 90 340 360';
export const battleEurasiaViewBox = '148 6 720 621';

export const battleWarfareTypes: BattleWarfareType[] = [
  'naval',
  'siege',
  'cavalry-field',
  'mountain-ambush',
  'coastal-modern',
  'modern-guerrilla',
];

export const battleContexts: BattleContext[] = [
  'unity-division',
  'frontier',
  'modern-resistance',
  'regime-change',
];

export const battleDynastyIds = [
  'prehistoric',
  'shang-zhou',
  'spring-autumn',
  'warring-states',
  'qin',
  'han',
  'three-kingdoms',
  'jin',
  'sui',
  'tang',
  'song',
  'ming',
  'qing',
  'roc',
  'prc',
] as const;

export const edbBattleLessonIds = [
  'changping-battlefield',
  'red-cliffs',
  'feishui-battlefield',
  'battle-of-xiangzhou',
  'battle-of-yancheng',
  'battle-of-ningyuan',
  'battle-of-humen',
  'yellow-sea-battle',
  'battle-of-hong-kong',
] as const;

export const edbFieldTrips = [
  { id: 'humen', placeId: 'humen' },
  { id: 'shing-mun', placeId: 'shatin' },
] as const;

export function allBattleIds(): string[] {
  return Object.keys(battles);
}

export function battleRecord(id: string): BattleRecord {
  const record = battles[id];
  if (!record) throw new Error(`Unknown battle: ${id}`);
  return record;
}

export function battleVisuals(id: string): BattleVisuals {
  const visual = glossaryVisual(id);
  if (!visual.companionImage || !visual.companionStyle) {
    throw new Error(`Battle ${id} is missing a companion visual`);
  }
  const primaryIsMap = visual.visualStyle === 'historical_map';
  const scene = primaryIsMap ? visual.companionImage : `${id}.jpg`;
  const map = primaryIsMap ? `${id}.jpg` : visual.companionImage;
  if (!scene.endsWith('.jpg') || !map.endsWith('.jpg')) {
    throw new Error(`Battle ${id} visual files are incomplete`);
  }
  return { scene, map, primaryIsMap };
}

export function battlePageEntries(): BattlePageEntry[] {
  return allBattleIds()
    .map((id) => {
      const record = battleRecord(id);
      const term = glossaryById.get(id);
      if (!term) throw new Error(`Battle ${id} is missing from the glossary`);
      const visuals = battleVisuals(id);
      const locator = glossaryLocatorHighlight(id);
      const locatorRecord = glossaryMapLocator(id);
      if (!locator || !locatorRecord) throw new Error(`Battle ${id} is missing a map locator`);
      const search = [
        ...Object.values(term.term),
        ...Object.values(term.short),
        ...Object.values(record.yearLabel),
        ...Object.values(record.dynasty),
        ...Object.values(record.belligerents),
        ...record.commanders.flatMap((commander) => Object.values(commander.name)),
        ...Object.values(record.result),
        id,
      ].join(' ');
      return {
        id,
        record,
        term: term.term,
        short: term.short,
        scene: visuals.scene,
        map: visuals.map,
        primaryIsMap: visuals.primaryIsMap,
        locator,
        locatorScope: locatorRecord.scope,
        locatorCaption: locatorRecord.caption,
        locatorLon: locatorRecord.center[0],
        locatorLat: locatorRecord.center[1],
        locatorBbox: locatorRecord.bbox,
        locatorPoints: locatorRecord.points,
        search,
      };
    })
    .sort((a, b) => a.record.year - b.record.year || a.id.localeCompare(b.id));
}

export function battleFigureHref(locale: Locale, figureId: string, base: string): string {
  if (!figureIds.has(figureId)) throw new Error(`Unknown battle figure ${figureId}`);
  return `${localeHref(locale, 'figures', base)}#person-${figureId}`;
}

export function battlePlaceLabel(placeId: string, locale: Locale): string {
  const place = placeById.get(placeId);
  if (!place) throw new Error(`Unknown battle place ${placeId}`);
  return place.short[locale] || place.modern[locale];
}

export function battleTimelineLabel(eventId: string, locale: Locale): string {
  const event = getTimelineEvent(eventId);
  if (!event) throw new Error(`Unknown battle timeline event ${eventId}`);
  return event.title[locale];
}

export function battleComicLabel(comicId: string, locale: Locale): string {
  return getComic(comicId).title[locale];
}

export function battleDiagramLabel(diagramId: string, locale: Locale): string {
  const diagram = diagramsById.get(diagramId);
  if (!diagram) throw new Error(`Unknown battle diagram ${diagramId}`);
  return diagram.title[locale];
}

export function battleSimulationHref(locale: Locale, simulationId: string, base: string): string {
  return `${localeHref(locale, simulationPath(simulationId), base)}#sim-${simulationId}`;
}

export function battleWarfareLabel(type: BattleWarfareType, locale: Locale): string {
  const keys: Record<BattleWarfareType, string> = {
    naval: 'battlesTypeNaval',
    siege: 'battlesTypeSiege',
    'cavalry-field': 'battlesTypeCavalry',
    'mountain-ambush': 'battlesTypeMountain',
    'coastal-modern': 'battlesTypeCoastal',
    'modern-guerrilla': 'battlesTypeModern',
  };
  return uiText(keys[type], locale);
}

export function battleContextLabel(context: BattleContext, locale: Locale): string {
  const keys: Record<BattleContext, string> = {
    'unity-division': 'battlesContextUnity',
    frontier: 'battlesContextFrontier',
    'modern-resistance': 'battlesContextModern',
    'regime-change': 'battlesContextRegime',
  };
  return uiText(keys[context], locale);
}

export function battleDynastyFilterLabel(dynastyId: string, locale: Locale): string {
  return uiText(`battlesDynasty_${dynastyId}`, locale);
}

export function battleGradeLabel(grade: BattleGrade, locale: Locale): string {
  if (grade === 'S1') return uiText('navS1', locale);
  if (grade === 'S2') return uiText('navS2', locale);
  return uiText('navS3', locale);
}
