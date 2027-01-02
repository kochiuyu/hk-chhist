import s1 from '../data/s1/readings.json';
import s2 from '../data/s2/readings.json';
import s3 from '../data/s3/readings.json';
import type { Localized } from './types';

interface GuidedQuestion {
  section: string;
  question: Localized;
  answer: Localized;
}

export interface JuniorReading {
  overview: Localized[];
  leads: Record<string, Localized>;
  source: GuidedQuestion & {
    citation: Localized;
    url: string;
    lang?: string;
    original: string;
    reading: Localized;
  };
  maps: GuidedQuestion & {
    pair: {
      map: string;
      pins: { point: number; x: number; y: number; text: Localized }[];
    }[];
  };
  milestones: string[];
  headers: Localized[];
  rows: Localized[][];
  summary: Localized[];
}

// Imported by the lesson view at build time. Only the requested language is rendered.
export const juniorReadings: Record<string, JuniorReading> = { ...s1, ...s2, ...s3 };
