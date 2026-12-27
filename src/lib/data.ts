import atlas from '../data/s1/maps.json';
import curriculumJson from '../data/curriculum.json';
import uiJson from '../data/ui.json';
import periodsJson from '../data/s1/periods.json';
import topicsJson from '../data/s1/topics.json';
import figuresJson from '../data/s1/figures.json';
import glossaryJson from '../data/s1/glossary.json';
import timelineJson from '../data/s1/timeline.json';
import quizzesJson from '../data/s1/quizzes.json';
import type {
  CurriculumFile,
  CurriculumPeriod,
  CurriculumTopic,
  FigureRecord,
  GlossaryTerm,
  Locale,
  PeriodContent,
  QuizQuestion,
  QuizSet,
  StudyMap,
  TimelineEvent,
  TopicContent,
} from './types';

export const curriculum = curriculumJson as CurriculumFile;
export const ui = uiJson as Record<string, Record<Locale, string>>;
export const studyMaps = atlas as Record<string, StudyMap[]>;
export const mapsByTopic = new Map(Object.values(studyMaps).flat().map((map) => [map.topicId, map]));
export const s1Periods = periodsJson as PeriodContent[];
export const s1Topics = topicsJson as TopicContent[];
export const s1Figures = figuresJson as FigureRecord[];
export const s1Glossary = glossaryJson as GlossaryTerm[];
export const s1Timeline = timelineJson as TimelineEvent[];
export const s1Questions = quizzesJson.questions as QuizQuestion[];
export const s1QuizSets = quizzesJson.sets as QuizSet[];

export function uiText(key: string, locale: Locale): string {
  const entry = ui[key];
  if (!entry) throw new Error(`Missing UI string: ${key}`);
  return entry[locale];
}

export function periodsByGrade(grade: 's1' | 's2' | 's3'): CurriculumPeriod[] {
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

export function getS1PeriodContent(id: string): PeriodContent {
  const content = s1Periods.find((item) => item.id === id);
  if (!content) throw new Error(`Missing S1 period content: ${id}`);
  return content;
}

export function getS1TopicContent(id: string): TopicContent {
  const content = s1Topics.find((item) => item.id === id);
  if (!content) throw new Error(`Missing S1 topic content: ${id}`);
  return content;
}

export function getFigure(id: string): FigureRecord {
  const figure = s1Figures.find((item) => item.id === id);
  if (!figure) throw new Error(`Unknown figure: ${id}`);
  return figure;
}

export function getQuizSet(id: string): QuizSet {
  const set = s1QuizSets.find((item) => item.id === id);
  if (!set) throw new Error(`Unknown quiz set: ${id}`);
  return set;
}

export function questionsForSet(set: QuizSet): QuizQuestion[] {
  return set.questionIds.map((id) => {
    const question = s1Questions.find((item) => item.id === id);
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
