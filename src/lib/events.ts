import importantEventsJson from '../data/important-events.json';
import { compareDates } from './chronology.mjs';
import { allComics, allTimeline, comicsByEvent, curriculum, getComic, topicPath } from './data';
import { diagramsById } from './diagrams';
import { simulationsById } from './simulations';
import type { ComicSeries, GradeId, InstitutionalDiagramData, TimelineEvent, WarSimulationData } from './types';

export const extraEventIds = importantEventsJson.extraEventIds as string[];
export const relatedComicByEvent = importantEventsJson.relatedComics as Record<string, string>;
export const relatedDiagramsByEvent = importantEventsJson.relatedDiagrams as Record<string, string[]>;
export const relatedSimulationsByEvent = importantEventsJson.relatedSimulations as Record<string, string[]>;

const extraEventIdSet = new Set(extraEventIds);

export type ComicCoverageKind = 'own' | 'related' | 'none';

export interface EventComicCoverage {
  kind: ComicCoverageKind;
  comic?: ComicSeries;
}

export interface EventVisualCoverage {
  comic: EventComicCoverage;
  diagrams: InstitutionalDiagramData[];
  simulations: WarSimulationData[];
}

export function isImportantEvent(event: TimelineEvent): boolean {
  return event.level === 'core' || extraEventIdSet.has(event.id);
}

export function importantEventsForPeriod(periodId: string): TimelineEvent[] {
  return allTimeline
    .filter((event) => event.periodId === periodId && isImportantEvent(event))
    .sort(compareDates);
}

export function importantEventPeriods() {
  return curriculum.periods.map((period) => ({
    period,
    events: importantEventsForPeriod(period.id),
  }));
}

export function importantEventsByGrade(grade: GradeId) {
  return importantEventPeriods().filter(({ period }) => period.grade === grade);
}

export function comicCoverage(event: TimelineEvent): EventComicCoverage {
  const own = comicsByEvent.get(event.id) ?? allComics.find((comic) => comic.timelineEventId === event.id);
  if (own) return { kind: 'own', comic: own };
  const relatedId = relatedComicByEvent[event.id];
  if (relatedId) return { kind: 'related', comic: getComic(relatedId) };
  return { kind: 'none' };
}

export function diagramsForEvent(event: TimelineEvent): InstitutionalDiagramData[] {
  return (relatedDiagramsByEvent[event.id] ?? []).map((id) => {
    const diagram = diagramsById.get(id);
    if (!diagram) throw new Error(`Unknown diagram ${id} for event ${event.id}`);
    return diagram;
  });
}

export function simulationsForEvent(event: TimelineEvent): WarSimulationData[] {
  return (relatedSimulationsByEvent[event.id] ?? []).map((id) => {
    const simulation = simulationsById.get(id);
    if (!simulation) throw new Error(`Unknown simulation ${id} for event ${event.id}`);
    return simulation;
  });
}

export function visualCoverage(event: TimelineEvent): EventVisualCoverage {
  return {
    comic: comicCoverage(event),
    diagrams: diagramsForEvent(event),
    simulations: simulationsForEvent(event),
  };
}

export function comicLessonPath(comic: ComicSeries): string {
  return `${topicPath(comic.periodId, comic.topicId)}#comic-${comic.id}`;
}

export function diagramLessonPath(diagram: InstitutionalDiagramData): string {
  return `${topicPath(diagram.periodId, diagram.topicId)}#diagram-${diagram.id}`;
}

export function simulationLessonPath(simulation: WarSimulationData): string {
  return `${topicPath(simulation.periodId, simulation.topicId)}#sim-${simulation.id}`;
}

export const importantEventCount = importantEventPeriods().reduce((sum, group) => sum + group.events.length, 0);

export function importantEventVisualCounts() {
  const events = importantEventPeriods().flatMap((group) => group.events);
  let comic = 0;
  let diagram = 0;
  let simulation = 0;
  let needsComic = 0;
  for (const event of events) {
    const coverage = visualCoverage(event);
    if (coverage.comic.kind !== 'none') comic += 1;
    else needsComic += 1;
    if (coverage.diagrams.length) diagram += 1;
    if (coverage.simulations.length) simulation += 1;
  }
  return { total: events.length, comic, diagram, simulation, needsComic };
}
