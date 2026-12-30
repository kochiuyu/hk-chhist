import requirements from '../data/dse/requirements.json';
import periods from '../data/dse/period-backgrounds.json';
import type { Localized } from './types';

interface Content {
  rows: { page: number; point: Localized; parts: { title: Localized; body: Localized }[] }[];
  test: { prompt: Localized; model: Localized[] };
}

const guides = new Map<string, Content>(Object.entries(requirements));

export function guideFor(code: string) {
  const guide = guides.get(code);
  if (!guide) throw new Error('Missing senior curriculum for ' + code);
  const rows = guide.rows.map((row, i) => {
    const id = 'study-' + code + '-' + (i + 1);
    return { ...row, id, parts: row.parts.map((part, j) => ({ ...part, id: id + '-' + (j + 1) })) };
  });
  return { rows, test: guide.test, period: periods.find(p => p.codes.includes(code)) };
}
