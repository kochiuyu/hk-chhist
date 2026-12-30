import rulerJson from '../data/dynasty-ruler.json';
import type { Locale, Localized } from './types';

export interface DynastyRegime {
  id: string;
  lane: number;
  start: number;
  end: number;
  name: Localized;
  startEvent?: string;
  endEvent?: string;
}

export const dynastyRulerNote = rulerJson.note as Localized;
export const dynastyRegimes = rulerJson.regimes as DynastyRegime[];

export function regimeName(regime: DynastyRegime, locale: Locale): string {
  return regime.name[locale];
}
