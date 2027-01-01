import atlas from '../data/place-names.json';
import type { Localized, VisitableSite } from './types';

export type { VisitableSite };

export interface PlaceLessonLink {
  periodId: string;
  topicId: string;
}

export interface PlaceTimelineStep {
  dynasty: Localized;
  name: Localized;
}

export interface PlaceRecord {
  id: string;
  kind: string;
  lon: number;
  lat: number;
  x: number;
  y: number;
  coordSource: string;
  modern: Localized;
  short: Localized;
  region: Localized;
  aliases: string[];
  periodNames: Record<string, Localized>;
  dynastyNames?: Record<string, Localized>;
  relevantDynasties?: string[];
  timeline: PlaceTimelineStep[];
  significance: Localized;
  lessons: PlaceLessonLink[];
  simulations: string[];
  events: string[];
  visitableSite?: VisitableSite;
  visitableSites?: VisitableSite[];
  mapRegion?: 'north' | 'jiangnan' | 'gba' | 'west';
  labelPriority?: boolean;
  label: { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' };
}

export interface PlaceAtlas {
  mapId: string;
  viewBox: string;
  mobileViewBox: string;
  periodFilters: string[];
  dynastyFilters?: string[];
  dynastyKeyPlaces?: Record<string, { capitals: string[]; keyCities: string[] }>;
  places: PlaceRecord[];
}

export const placeAtlas = atlas as PlaceAtlas;
export const historicalPlaces = placeAtlas.places;
