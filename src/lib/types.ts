export const LOCALES = ['zh-HK', 'zh-CN', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export type Localized = Record<Locale, string>;

export type StrandId = 'political' | 'cultural' | 'hongkong';
export type GradeId = 's1' | 's2' | 's3';

export type TopicKind = 'core' | 'elective';

export interface CurriculumTopic {
  id: string;
  number: number;
  maxLessons: number;
  kind: TopicKind;
  electiveChoose?: number;
  name: Localized;
  expected: Localized[];
  extended?: Localized[];
  electives?: { id: string; name: Localized; hongKong?: boolean }[];
  hongKong?: Localized;
}

export interface CurriculumPeriod {
  id: string;
  grade: GradeId;
  lessons: number;
  status: 'available' | 'upcoming';
  name: Localized;
  focus: Localized;
  topics: CurriculumTopic[];
}

export interface CurriculumFile {
  sources: {
    frameworkBilingual: string;
    curriculumGuide: string;
  };
  totals: {
    lessonsPerYear: number;
    lessonsTotal: number;
    strands: Record<StrandId, { lessons: number; percent: number }>;
  };
  strands: Record<StrandId, Localized>;
  grades: {
    id: GradeId;
    name: Localized;
    lessons: number;
    strandLessons: Record<StrandId, number>;
    status: 'available' | 'upcoming';
  }[];
  periods: CurriculumPeriod[];
}

export interface StudySection {
  id: string;
  heading: Localized;
  body: Localized[];
}

export interface TopicContent {
  id: string;
  periodId: string;
  summary: Localized;
  sections: StudySection[];
  keyPoints: Localized[];
}

export interface PeriodContent {
  id: string;
  overview: Localized;
  mapId: string;
}

export interface FigureRecord {
  id: string;
  periodId: string;
  topicIds: string[];
  strand?: StrandId;
  name: Localized;
  dates: Localized;
  role: Localized;
  significance: Localized;
  extended?: boolean;
}

export interface GlossaryTerm {
  id: string;
  periodId: string;
  topicIds: string[];
  strand?: StrandId;
  term: Localized;
  definition: Localized;
}

export interface TimelineEvent {
  id: string;
  periodId: string;
  strand: StrandId;
  year: number;
  yearLabel: Localized;
  title: Localized;
  detail: Localized;
  topicId?: string;
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  periodId: string;
  noteAnchor: string;
  stem: Localized;
  options: Localized[];
  answer: number;
  explanation: Localized;
}

export interface QuizSet {
  id: string;
  kind: 'topic' | 'period' | 's1' | 's2' | 's3';
  periodId?: string;
  topicId?: string;
  title: Localized;
  questionIds: string[];
}
