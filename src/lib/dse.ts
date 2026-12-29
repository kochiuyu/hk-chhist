import a from '../data/dse/s4.json';
import b from '../data/dse/s5.json';
import c from '../data/dse/s6.json';
import mockEssays from '../data/dse/mock-essays.json';
import dbqs from '../data/dse/dbq.json';
import labels from '../data/dse/labels.json';
import sources from '../data/dse/sources.json';
import geography from '../data/dse/maps.json';
import chapters from '../data/dse/chapters.json';
import { allTimeline, allFigures, allGlossary, allQuestions, allTopics, imagesByQuestion, visualsByTopic, mapsById } from './data';
import { fullPapers, senior, studyHref } from './studies';
import type { Locale, QuizQuestion, StudyMap } from './types';

export const lessons = [...a, ...b, ...c];
export type Lesson = typeof lessons[number];
type Document = Pick<NonNullable<QuizQuestion['source']>, 'citation' | 'url' | 'reading' | 'original'> & { lang?: string };
export type CourseMap = Pick<StudyMap, 'base' | 'era' | 'paths' | 'points' | 'question' | 'answer' | 'reading'> & Partial<Pick<StudyMap, 'title' | 'reference'>>;
const additionalMaps = new Map<string, CourseMap>(Object.entries(geography) as [string, CourseMap][]);
const documents = new Map<string, Document>(Object.entries(sources));
for (const q of allQuestions) if (q.source) documents.set(q.id, q.source);
for (const paper of fullPapers) {
  paper.sets.flatMap((s) => s.documents).forEach((doc, i) => {
    documents.set(`paper-${paper.id}-${i + 1}`, doc);
  });
}

export function mapFor(id: string): CourseMap {
  const item = additionalMaps.get(id) ?? mapsById.get(id);
  if (!item) throw new Error('Missing senior map ' + id);
  return item;
}
export function sourceFor(id: string) {
  const item = documents.get(id);
  if (!item) throw new Error('Missing senior source ' + id);
  return item;
}
export function exerciseFor(lesson: Lesson) {
  const task = dbqs[lesson.code as keyof typeof dbqs];
  if (!task) throw new Error('Missing data-based question ' + lesson.code);
  const photo = task.image === 'photo' ? lesson.workshop.photo : workshopFor(lesson).comparison;
  return {
    ...task, chart: mapFor(task.map), document: sourceFor(task.source),
    photo: { ...photo, caption: task.caption, notes: undefined },
  };
}

export const courseText = (locale: Locale) => (key: keyof typeof labels) => labels[key][locale];
export const unitName = (id: string, locale: Locale) => {
  const key = 'group' + id.slice(1).replace('-', '');
  return courseText(locale)(key as keyof typeof labels);
};
export const pathFor = (lesson: Lesson) => lesson.grade + '/' + lesson.code;
export const courseLink = (lesson: Lesson, locale: Locale) => studyHref(locale, pathFor(lesson));
export const unitLessons = (id: string) => lessons.filter((item) => item.unit === id);
export const mockUnits = [...new Set(mockEssays.map(q => q.unit))];
export const mockQuestions = (unit: string) => mockEssays.filter(q => q.unit === unit);
export const mockTitle = (unit: string, locale: Locale) =>
  unit === 'paper1' ? courseText(locale)('mockCore') : unit.slice(-1) + ' · ' + unitName(unit, locale);
export const seniorRoutes = () => [
  ...mockUnits.map(unit => ({ params: { study: 'mock/' + unit }, props: { view: 'mock', topic: unit } })),
  ...lessons.map((item) => ({ params: { study: pathFor(item) }, props: { view: 'course', topic: item.code } })),
  { params: { study: 'exams' }, props: { view: 'course', topic: 'exams' } },
];

// One practice selection per paper. Paper 2 students attempt one unit only.
export const choices = [
  { id: 's4', codes: ['a3', 'a6', 'a10'] },
  { id: 's5', codes: ['b2', 'b7', 'b11'] },
  ...senior.filter((u) => u.grade === 's6').map(({ id }) => ({
    id, codes: id === 's6-3' ? ['c8', 'c9', 'c10'] :
      id === 's6-5' ? ['c15', 'c17', 'c18'] : unitLessons(id).map(({ code }) => code),
  })),
];
export const assessments = [
  [2027, '2027hkdse-c-chist'], [2028, '2028hkdse-c-chist-3c7'], [2029, '2029hkdse-c-chist-1ps'],
].map(([year, file]) => ({ year, href: 'https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/chist/' + file + '.pdf' }));

const sections = new Map(allTopics.flatMap((topic) => topic.sections.map((s) => [s.id, s] as const)));
export function workshopFor({ workshop }: Lesson) {
  const comparison = imagesByQuestion.get(workshop.comparison) ?? visualsByTopic.get(workshop.comparison)?.photo;
  if (!comparison) throw new Error('Missing comparison photograph ' + workshop.comparison);
  const readings = workshop.readings.map(({ section, kind }) => {
    const entry = sections.get(section);
    if (!entry || (kind !== 'explanation' && kind !== 'caseStudy')) throw new Error('Unknown reading ' + section);
    return entry[kind];
  });
  return { comparison, readings, doc: sourceFor(workshop.document) };
}

export function chapterFor(lesson: Lesson) {
  const chapter = chapters[lesson.code as keyof typeof chapters];
  if (!chapter) throw new Error('Missing chapter for ' + lesson.code);
  return {
    ...chapter,
    events: allTimeline.filter((e) => chapter.events.includes(e.id)),
    people: chapter.people.map((id) => allFigures.find((f) => f.id === id)!),
    terms: chapter.terms.map((id) => allGlossary.find((g) => g.id === id)!),
    maps: chapter.maps.map(mapFor),
    sources: chapter.sources.map(sourceFor),
    related: lessons.find((other) => other.code === chapter.related)!,
  };
}
