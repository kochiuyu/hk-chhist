import locatorsJson from '../data/glossary-map-locators.json';
import locatorBase from '../data/glossary-locator-base.json';
import type { Locale, Localized } from './types';

export type GlossaryLocatorScope = 'china' | 'eurasia';

export interface GlossaryMapLocator {
  scope: GlossaryLocatorScope;
  center: [number, number];
  bbox?: [number, number, number, number];
  points?: [number, number][];
  caption: Localized;
}

export interface LocatorHighlight {
  id: string;
  caption: Localized;
  cx: number;
  cy: number;
  region?: string;
  route?: string;
}

const locators = locatorsJson as unknown as Record<string, GlossaryMapLocator>;

export const glossaryLocatorBase = locatorBase;
export const glossaryLocatorViewBox = locatorBase.viewBox;

function rad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function albersRaw(lon: number, lat: number, lon0: number, lat0: number, lat1: number, lat2: number): [number, number] {
  const phi = rad(lat);
  const phi0 = rad(lat0);
  const phi1 = rad(lat1);
  const phi2 = rad(lat2);
  const n = (Math.sin(phi1) + Math.sin(phi2)) / 2;
  const c = Math.cos(phi1) ** 2 + 2 * n * Math.sin(phi1);
  const rho0 = Math.sqrt(c - 2 * n * Math.sin(phi0)) / n;
  const rho = Math.sqrt(Math.max(0, c - 2 * n * Math.sin(phi))) / n;
  const theta = n * rad(lon - lon0);
  return [rho * Math.sin(theta), rho0 - rho * Math.cos(theta)];
}

export function projectLocator(lon: number, lat: number): [number, number] {
  const { lon0, lat0, standardParallels, fit } = locatorBase.projection;
  const lat1 = standardParallels[0];
  const lat2 = standardParallels[1];
  const [x, y] = albersRaw(lon, lat, lon0, lat0, lat1, lat2);
  return [
    round1(fit.ox + (x - fit.minX) * fit.scale),
    round1(fit.oy + (fit.maxY - y) * fit.scale),
  ];
}

function bboxRing(bbox: [number, number, number, number]): [number, number][] {
  const [minLon, minLat, maxLon, maxLat] = bbox;
  const samples: [number, number][] = [];
  const steps = 6;
  for (let i = 0; i <= steps; i += 1) samples.push([minLon + ((maxLon - minLon) * i) / steps, minLat]);
  for (let i = 1; i <= steps; i += 1) samples.push([maxLon, minLat + ((maxLat - minLat) * i) / steps]);
  for (let i = 1; i <= steps; i += 1) samples.push([maxLon - ((maxLon - minLon) * i) / steps, maxLat]);
  for (let i = 1; i < steps; i += 1) samples.push([minLon, maxLat - ((maxLat - minLat) * i) / steps]);
  return samples;
}

function pathFrom(points: [number, number][], close: boolean): string {
  const body = points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x} ${y}`).join('');
  return close ? `${body}Z` : body;
}

export function glossaryMapLocator(id: string): GlossaryMapLocator | undefined {
  return locators[id];
}

export function glossaryLocatorCaption(id: string, locale: Locale): string | undefined {
  return locators[id]?.caption[locale];
}

export function glossaryLocatorHighlight(id: string): LocatorHighlight | undefined {
  const locator = locators[id];
  if (!locator) return undefined;
  const [cx, cy] = projectLocator(locator.center[0], locator.center[1]);
  const highlight: LocatorHighlight = { id, caption: locator.caption, cx, cy };
  if (locator.bbox) {
    highlight.region = pathFrom(bboxRing(locator.bbox).map(([lon, lat]) => projectLocator(lon, lat)), true);
  }
  if (locator.points && locator.points.length >= 2) {
    highlight.route = pathFrom(locator.points.map(([lon, lat]) => projectLocator(lon, lat)), false);
  }
  return highlight;
}

export function allGlossaryMapLocators(): Record<string, GlossaryMapLocator> {
  return locators;
}
