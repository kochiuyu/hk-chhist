import requirements from '../data/dse/requirements.json';
import periods from '../data/dse/period-backgrounds.json';
import narratives from '../data/dse/narratives.json';
import type { Localized } from './types';

interface Content {
  rows: { page: number; point: Localized; parts: { title: Localized; body: Localized }[] }[];
  test: { prompt: Localized; model: Localized[] };
}

const guides = new Map<string, Content>(Object.entries(requirements));
interface MapCaption {
  map: string;
  title: Localized;
  date: Localized;
  pins: { point: number; x: number; y: number; text: Localized }[];
}
type Evidence = { heading: Localized; comment: Localized } & (
  { source: string } | { document: { citation: Localized; original: string; url: string } }
);
export interface Narrative {
  overview: Localized[];
  backgroundRefs: string[];
  references: Record<string, { url: string; label: Localized }>;
  sections: {
    title: Localized;
    point: number;
    paragraphs: ({ part: string } | { text: Localized })[];
    evidence?: Evidence;
    references: string[];
    maps?: { pair: MapCaption[]; question: Localized; response: Localized };
    opening?: boolean;
    related?: { target: string; label: Localized };
  }[];
  milestones: string[];
  summary: Localized[];
  columns: Localized[];
  table: Localized[][];
}
const readings = new Map<string, Narrative>(Object.entries(narratives));

export function guideFor(code: string) {
  const guide = guides.get(code);
  if (!guide) throw new Error('Missing senior curriculum for ' + code);
  const rows = guide.rows.map((row, i) => {
    const id = 'study-' + code + '-' + (i + 1);
    return { ...row, id, parts: row.parts.map((part, j) => ({ ...part, id: id + '-' + (j + 1) })) };
  });
  return { rows, test: guide.test, period: periods.find(p => p.codes.includes(code)), narrative: readings.get(code) };
}
