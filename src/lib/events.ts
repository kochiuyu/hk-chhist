import importantEventsJson from '../data/important-events.json';
import { compareDates } from './chronology.mjs';
import { allComics, allTimeline, comicsByEvent, curriculum, getComic } from './data';
import type { ComicSeries, GradeId, TimelineEvent } from './types';

export const extraEventIds = importantEventsJson.extraEventIds as string[];
export const relatedComicByEvent = importantEventsJson.relatedComics as Record<string, string>;

const extraEventIdSet = new Set(extraEventIds);

export type ComicCoverageKind = 'own' | 'related' | 'none';

export interface EventComicCoverage {
  kind: ComicCoverageKind;
  comic?: ComicSeries;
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

export const importantEventCount = importantEventPeriods().reduce((sum, group) => sum + group.events.length, 0);
