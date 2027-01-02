import requirements from '../data/dse/requirements.json';
import periods from '../data/dse/period-backgrounds.json';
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
type Evidence = { heading?: Localized; comment?: Localized } & (
  { source: string } | { witness: true } | { seminar: string } | { document: { citation: Localized; original: string; url: string; lang?: string } }
);
export interface Narrative {
  overview: Localized[];
  backgroundRefs: string[];
  references: Record<string, { url: string; label: Localized }>;
  sections: {
    title?: Localized;
    lead?: string;
    turningPoints?: boolean;
    synthesis?: boolean;
    point: number;
    paragraphs: ({ part: string } | { text: Localized })[];
    evidence?: Evidence[];
    references: string[];
    maps?: { heading?: Localized; pair: MapCaption[]; question: Localized; response: Localized[] };
    opening?: boolean;
    related?: { target: string; label: Localized };
  }[];
  milestones: (string | { year: number; yearLabel: Localized; title: Localized; target: string })[];
  summary: Localized[];
  columns: Localized[];
  table: Localized[][];
}
// Only the selected reading is rendered. No lesson data is sent as client-side JSON.
const readings = import.meta.glob<Narrative>('../data/dse/readings/*.json', { eager: true, import: 'default' });

export function guideFor(code: string) {
  const guide = guides.get(code);
  if (!guide) throw new Error('Missing senior curriculum for ' + code);
  const rows = guide.rows.map((row, i) => {
    const id = 'study-' + code + '-' + (i + 1);
    return { ...row, id, parts: row.parts.map((part, j) => ({ ...part, id: id + '-' + (j + 1) })) };
  });
  return { rows, test: guide.test, period: periods.find(p => p.codes.includes(code)), narrative: readings[`../data/dse/readings/${code}.json`] };
}
