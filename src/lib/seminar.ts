import sources from '../data/dse/seminar-sources.json';
import practice from '../data/dse/elective-practice.json';

export function seminarFor(code: string) {
  const task = Object.hasOwn(practice, code) ? practice[code as keyof typeof practice] : undefined;
  const documents = task
    ? [sources[task.document as keyof typeof sources]]
    : Object.values(sources).filter(source => source.lessons.includes(code));
  return { task, documents };
}
