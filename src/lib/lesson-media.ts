import s1 from '../data/s1/lesson-media.json';
import s2 from '../data/s2/lesson-media.json';
import s3 from '../data/s3/lesson-media.json';
import senior from '../data/dse/lesson-media.json';
import { comicsByTopic } from './data';
import { diagramsByTopic } from './diagrams';
import { simulationsByTopic } from './simulations';
import type { Localized } from './types';

interface Placement {
  section?: string;
  after: string;
  cue?: Localized;
  simulations?: string[];
  diagrams?: string[];
  comics?: string[];
  phase?: number;
  stage?: number;
}

const placements: Record<string, Placement[]> = { ...s1, ...s2, ...s3, ...senior };

// Use the same paragraph numbers across translations. Keep the lesson index
// and its legacy "first activity" links in the order students encounter them.
export function lessonMedia(topic: string) {
  function resolve<T extends { id: string }>(ids: string[] = [], items: T[] = []) {
    return ids.map(id => {
      const item = items.find(item => item.id === id);
      if (!item) throw new Error(`Missing lesson media: ${topic}/${id}`);
      return item;
    });
  }
  const groups = placements[topic].map(entry => ({
    ...entry,
    simulations: resolve(entry.simulations, simulationsByTopic.get(topic)),
    diagrams: resolve(entry.diagrams, diagramsByTopic.get(topic)),
    comics: resolve(entry.comics, comicsByTopic.get(topic)),
  }));
  return {
    simulations: groups.flatMap(group => group.simulations),
    diagrams: groups.flatMap(group => group.diagrams),
    comics: groups.flatMap(group => group.comics),
    at: (after: string, section?: string) => groups.find(g => g.after === after && g.section === section),
  };
}

export type LessonMedia = ReturnType<typeof lessonMedia>;
