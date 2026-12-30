import { compareDates } from './chronology.mjs';
import s1Visuals from '../data/s1/visuals.json';
import s2Visuals from '../data/s2/visuals.json';
import s3Visuals from '../data/s3/visuals.json';
import s1Comics from '../data/s1/comics.json';
import s2Comics from '../data/s2/comics.json';
import s3Comics from '../data/s3/comics.json';
import s1Maps from '../data/s1/maps.json';
import s2Maps from '../data/s2/maps.json';
import s3Maps from '../data/s3/maps.json';
import s1Tables from '../data/s1/tables.json';
import s2Tables from '../data/s2/tables.json';
import s3Tables from '../data/s3/tables.json';
import curriculumJson from '../data/curriculum.json';
import uiJson from '../data/ui.json';
import s1PeriodsJson from '../data/s1/periods.json';
import s1TopicsJson from '../data/s1/topics.json';
import s1FiguresJson from '../data/s1/figures.json';
import s1GlossaryJson from '../data/s1/glossary.json';
import s1TimelineJson from '../data/s1/timeline.json';
import { chapterQuizzes } from './chapter-questions';
import s1QuizzesJson from '../data/s1/quizzes.json';
import s2PeriodsJson from '../data/s2/periods.json';
import s2TopicsJson from '../data/s2/topics.json';
import s2FiguresJson from '../data/s2/figures.json';
import s2GlossaryJson from '../data/s2/glossary.json';
import s2TimelineJson from '../data/s2/timeline.json';
import s2QuizzesJson from '../data/s2/quizzes.json';
import s3PeriodsJson from '../data/s3/periods.json';
import s3TopicsJson from '../data/s3/topics.json';
import s3FiguresJson from '../data/s3/figures.json';
import s3GlossaryJson from '../data/s3/glossary.json';
import s3TimelineJson from '../data/s3/timeline.json';
import s3QuizzesJson from '../data/s3/quizzes.json';
import type {
  CurriculumFile,
  CurriculumPeriod,
  CurriculumTopic,
  FigureRecord,
  GlossaryTerm,
  GradeId,
  Locale,
  ComicSeries,
  LessonTable,
  LessonVisual,
  PeriodContent,
  QuizItem,
  QuizQuestion,
  QuizSet,
  Reading,
  StudyMap,
  TimelineEvent,
  TopicContent,
} from './types';

export const curriculum = curriculumJson as CurriculumFile;
export const ui = uiJson as Record<string, Record<Locale, string>>;

const visuals = [...s1Visuals, ...s2Visuals, ...s3Visuals] as LessonVisual[];
export const visualsByTopic = new Map(visuals.map((visual) => [visual.topicId, visual]));
export const allComics = [...s1Comics, ...s2Comics, ...s3Comics] as ComicSeries[];
export const comicsByTopic = new Map<string, ComicSeries[]>();
for (const comic of allComics) {
  const list = comicsByTopic.get(comic.topicId) ?? [];
  list.push(comic);
  comicsByTopic.set(comic.topicId, list);
}
export const comicsByPeriod = new Map<string, ComicSeries[]>();
for (const comic of allComics) {
  const list = comicsByPeriod.get(comic.periodId) ?? [];
  list.push(comic);
  comicsByPeriod.set(comic.periodId, list);
}
export const comicsByEvent = new Map(
  allComics.filter((comic) => comic.timelineEventId).map((comic) => [comic.timelineEventId!, comic]),
);
export function comicsForFigure(figureId: string) {
  return allComics.filter((comic) => comic.panels.some((panel) => panel.nameplates?.some((plate) => plate.figureId === figureId)));
}
export function getComic(id: string): ComicSeries {
  const comic = allComics.find((item) => item.id === id);
  if (!comic) throw new Error(`Unknown comic: ${id}`);
  return comic;
}
export function figuresInComic(comic: ComicSeries): FigureRecord[] {
  const byId = new Map(allFigures.map((figure) => [figure.id, figure]));
  const seen = new Set<string>();
  const result: FigureRecord[] = [];
  for (const panel of comic.panels) {
    for (const plate of panel.nameplates ?? []) {
      if (!plate.figureId || seen.has(plate.figureId)) continue;
      const figure = byId.get(plate.figureId);
      if (figure) {
        seen.add(plate.figureId);
        result.push(figure);
      }
    }
  }
  return result;
}
export function getTimelineEvent(id: string): TimelineEvent | undefined {
  return allTimeline.find((event) => event.id === id);
}
const tables: LessonTable[] = [...s1Tables, ...s2Tables, ...s3Tables];
export const tablesByTopic = new Map(tables.map((table) => [table.topicId, table]));
export const studyMaps = { ...s1Maps, ...s2Maps, ...s3Maps } as Record<string, StudyMap[]>;
export const mapKey = (map: StudyMap) => map.id ?? map.topicId;
export const mapsById = new Map(Object.values(studyMaps).flat().map((map) => [mapKey(map), map]));
export const s1Periods = s1PeriodsJson as PeriodContent[];
export const s1Topics = s1TopicsJson as TopicContent[];
export const s1Figures = s1FiguresJson as FigureRecord[];
export const s1Glossary = s1GlossaryJson as GlossaryTerm[];
export const s1Timeline = s1TimelineJson as TimelineEvent[];
export const s1Questions = s1QuizzesJson.questions as QuizQuestion[];
export const s1QuizSets = s1QuizzesJson.sets as QuizSet[];

export const s2Periods = s2PeriodsJson as PeriodContent[];
export const s2Topics = s2TopicsJson as TopicContent[];
export const s2Figures = s2FiguresJson as FigureRecord[];
export const s2Glossary = s2GlossaryJson as GlossaryTerm[];
export const s2Timeline = s2TimelineJson as TimelineEvent[];
export const s2Questions = s2QuizzesJson.questions as QuizQuestion[];
export const s2QuizSets = s2QuizzesJson.sets as QuizSet[];

export const s3Periods = s3PeriodsJson as PeriodContent[];
export const s3Topics = s3TopicsJson as TopicContent[];
export const s3Figures = s3FiguresJson as FigureRecord[];
export const s3Glossary = s3GlossaryJson as GlossaryTerm[];
export const s3Timeline = s3TimelineJson as TimelineEvent[];
export const s3Questions = s3QuizzesJson.questions as QuizQuestion[];
export const s3QuizSets = s3QuizzesJson.sets as QuizSet[];

export const allPeriods = [...s1Periods, ...s2Periods, ...s3Periods];
export const allTopics = [...s1Topics, ...s2Topics, ...s3Topics];
export const allFigures = [...s1Figures, ...s2Figures, ...s3Figures];
export const allGlossary = [...s1Glossary, ...s2Glossary, ...s3Glossary];
export const allTimeline = [...s1Timeline, ...s2Timeline, ...s3Timeline].sort(compareDates);
// Use the same names and aliases in both directions, in every locale.
export function figuresForEvent(event: TimelineEvent) {
  const text = [event.title, event.background, event.detail].map((s) => s['zh-HK']).join(' ');
  return allFigures.filter((f) => f.periodId === event.periodId &&
    f.name['zh-HK'].split(/[（）]/).some((name) => name && name !== '建國後' && text.includes(name)));
}

export const timelineLevels = {
  core: 'timelineCore', supplement: 'timelineSupplement', extension: 'timelineExtension',
};
const chapters = chapterQuizzes([...s1QuizSets, ...s2QuizSets, ...s3QuizSets]);
export const allQuestions: QuizItem[] = [...s1Questions, ...s2Questions, ...s3Questions, ...chapters.questions];
const questionsById = new Map(allQuestions.map((q) => [q.id, q]));
export const imagesByQuestion = new Map(allQuestions.filter((q) => q.image).map((q) => [q.id, q.image]));
export const allQuizSets = chapters.sets;

// Search already folds tone marks. Include joined spellings and unnumbered Jyutping too.
export function pronunciationSearch({ jyutping, pinyin }: Reading) {
  const plain = jyutping.replace(/[1-6]/g, '');
  return [jyutping, plain, pinyin].flatMap((text) => [text, text.replaceAll(' ', '')]).join(' ');
}

export function uiText(key: string, locale: Locale): string {
  const entry = ui[key];
  if (!entry) throw new Error(`Missing UI string: ${key}`);
  return entry[locale];
}

export function periodsByGrade(grade: GradeId): CurriculumPeriod[] {
  return curriculum.periods.filter((period) => period.grade === grade);
}

export function getPeriod(id: string): CurriculumPeriod {
  const period = curriculum.periods.find((item) => item.id === id);
  if (!period) throw new Error(`Unknown period: ${id}`);
  return period;
}

export function getTopic(periodId: string, topicId: string): CurriculumTopic {
  const topic = getPeriod(periodId).topics.find((item) => item.id === topicId);
  if (!topic) throw new Error(`Unknown topic: ${periodId}/${topicId}`);
  return topic;
}

export function getPeriodContent(id: string): PeriodContent {
  const content = allPeriods.find((item) => item.id === id);
  if (!content) throw new Error(`Missing period content: ${id}`);
  return content;
}

export function getTopicContent(id: string): TopicContent {
  const content = allTopics.find((item) => item.id === id);
  if (!content) throw new Error(`Missing topic content: ${id}`);
  return content;
}

export function getS1PeriodContent(id: string): PeriodContent {
  return getPeriodContent(id);
}

export function getS1TopicContent(id: string): TopicContent {
  return getTopicContent(id);
}

export function getFigure(id: string): FigureRecord {
  const figure = allFigures.find((item) => item.id === id);
  if (!figure) throw new Error(`Unknown figure: ${id}`);
  return figure;
}

export function getQuizSet(id: string): QuizSet {
  const set = allQuizSets.find((item) => item.id === id);
  if (!set) throw new Error(`Unknown quiz set: ${id}`);
  return set;
}

export function questionsForSet(set: QuizSet): QuizItem[] {
  return set.questionIds.map((id) => {
    const question = questionsById.get(id);
    if (!question) throw new Error(`Unknown question: ${id}`);
    return question;
  });
}

export function topicQuizId(topicId: string): string {
  return `topic-${topicId}`;
}

export function periodQuizId(periodId: string): string {
  return `period-${periodId}`;
}

export function gradePath(grade: GradeId): string {
  return grade;
}

export function periodPath(periodId: string): string {
  const period = getPeriod(periodId);
  return `${period.grade}/${period.id}`;
}

export function topicPath(periodId: string, topicId: string): string {
  return `${periodPath(periodId)}/${topicId}`;
}

const shortPeriods: Record<string, string> = {
  'prehistoric-xia-shang-zhou': 'Prehistory to Zhou',
  'qin-han': 'Qin and Han',
  'three-kingdoms-jin-nb': 'Three Kingdoms to Northern and Southern Dynasties',
  'sui-tang': 'Sui and Tang',
};

export function periodLabel(period: CurriculumPeriod, locale: Locale): string {
  return locale === 'en' ? shortPeriods[period.id] ?? period.name.en : period.name[locale];
}

export function lessonLabel(topicId: string, locale: Locale): string {
  return getQuizSet(topicQuizId(topicId)).title[locale];
}
