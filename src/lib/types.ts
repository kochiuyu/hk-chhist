export const LOCALES = ['zh-HK', 'zh-CN', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export type Localized = Record<Locale, string>;

export interface VisitableSite {
  /** Real Wikimedia Commons photographs default to `photo`. */
  kind?: 'photo' | 'illustration';
  /** Landmark slug used by visitableSites[] galleries. */
  id?: string;
  lat?: number;
  lon?: number;
  x?: number;
  y?: number;
  name: Localized;
  note: Localized;
  file: string;
  width: number;
  height: number;
  credit: string;
  url?: string;
  license?: string;
  licenseUrl?: string;
}

export type StrandId = 'political' | 'cultural' | 'hongkong';
export type GradeId = 's1' | 's2' | 's3';
export type AllGradeId = GradeId | 's4' | 's5' | 's6';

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

interface LessonReading {
  reference?: { url: string; label: Localized };
  title: Localized;
  paragraphs: Localized[];
}

// The phrase is quoted verbatim from the learning requirements, while
// the heading can pose a question in language students use.
interface StudyPoint {
  id: string;
  // A repeated word such as 影響 can refer to different rows.
  scope?: 'expected' | 'extended' | 'hongKong';
  row?: number;
  phrase: Localized;
  heading: Localized;
}

export interface LessonPassage {
  lang?: 'zh-Hant' | 'zh-Hans';
  reading?: Localized;
  url: string;
  citation: Localized;
  original: string;
}

// A source can be cited here or shared with a quiz or senior source collection.
// Each written prompt and model answer is specific to this lesson.
export type SourceCheck = {
  question: Localized;
  answer: Localized;
} & (LessonPassage | {
  collection: 'quiz' | 'sources' | 'seminar-sources' | 'witnesses';
  sourceId: string;
  reading?: Localized;
});

type StudyParagraph = Localized & { point?: StudyPoint };

export interface StudySection {
  id: string;
  heading: Localized;
  body: (StudyParagraph & { subheading?: Localized; evidence?: SourceCheck })[];
  explanation: LessonReading;
  caseStudy: LessonReading;
  terms: Partial<Record<string, Localized>>;
  comparison?: {
    title: Localized;
    items: { label: Localized; text: Localized }[];
  };
}

export interface TopicContent {
  id: string;
  periodId: string;
  summary: Localized;
  sections: StudySection[];
  keyPoints: StudyParagraph[];
  reviewLinks: Partial<Record<string, Localized>>;
  electiveLinks?: Partial<Record<string, string>>;
  frameworkPage: number;
}

export interface PeriodContent {
  id: string;
  overview: Localized;
  mapId: string;
}

export interface Reading {
  jyutping: string;
  pinyin: string;
}

export interface FigurePortrait {
  file: string;
  width: number;
  height: number;
  alt: Localized;
}

export interface FigureRecord extends Reading {
  audioId?: string;
  id: string;
  periodId: string;
  topicIds: string[];
  strand?: StrandId;
  name: Localized;
  dates: Localized;
  role: Localized;
  significance: Localized;
  question?: Localized;
  answer?: Localized;
  noteAnchor?: string;
  extended?: boolean;
  portrait?: FigurePortrait;
}

export interface GlossaryTerm extends Reading {
  id: string;
  periodId: string;
  topicIds: string[];
  strand?: StrandId;
  term: Localized;
  short: Localized;
  definition: Localized;
  example: Localized;
  noteAnchor: string;
}

export interface TimelineEvent {
  /** A specific atlas view for this event, ahead of the usual section fallback. */
  mapId?: string;
  id: string;
  periodId: string;
  strand: StrandId;
  year: number;
  month?: number;
  day?: number;
  yearLabel: Localized;
  era: Localized;
  level: 'core' | 'supplement' | 'extension';
  background: Localized;
  title: Localized;
  detail: Localized;
  topicId: string;
  noteAnchor: string;
}

export interface LessonTable {
  topicId: string;
  section: string;
  title: Localized;
  headers: Localized[];
  rows: Localized[][];
  detail: Localized;
}

export interface PhotoNote {
  /** Percentages of the full, uncropped photograph. */
  x: number;
  y: number;
  text: Localized;
}

export interface QuizQuestion {
  seniorGrade?: 's4' | 's5' | 's6';
  /** Sequence questions number the events in the order given here. */
  timeline?: { skill: 'sequence' | 'connection' | 'earliest' | 'latest'; eventIds: string[] };
  /** Reuse senior lesson resources, with a neutral caption for the workshop picture. */
  courseMap?: string;
  courseSource?: string;
  /** Translation alone when the original reading includes a discussion question. */
  courseReading?: Localized;
  workshopCaption?: Localized;
  /** Indices of the comparison table rows in the order shown for outcomes X, Y, Z. */
  matching?: number[];
  extract?: Localized;
  /** Reuse a credited image from a companion question in the same lesson. */
  imageFrom?: string;
  image?: {
    file: string;
    width: number;
    height: number;
    caption: Localized;
    credit: string;
    url: string;
    license: string;
    licenseUrl?: string;
    notes?: PhotoNote[];
  };
  /** true selects the lesson's original map. A string selects a named map. */
  map?: boolean | string;
  source?: {
    lang?: 'zh-Hant' | 'zh-Hans';
    citation: Localized;
    reading: Localized;
    original: string;
    url: string;
    phrase: string;
    hint: Localized;
  };
  id: string;
  topicId: string;
  periodId: string;
  noteAnchor: string;
  stem: Localized;
  options: Localized[];
  answer: number;
  explanation: Localized;
}

export type BlankQuestion = Omit<QuizQuestion, 'options' | 'answer' | 'explanation'> & {
  /** First entry in each language is the displayed answer. */
  accepted: Record<Locale, string[]>;
};

export type QuizItem = QuizQuestion | BlankQuestion;

export interface QuizSet {
  seniorGrade?: QuizQuestion['seniorGrade'];
  id: string;
  kind: 'topic' | 'senior' | 'period' | 's1' | 's2' | 's3';
  periodId?: string;
  topicId?: string;
  title: Localized;
  questionIds: string[];
}

export interface StudyMap {
  reference?: { label: Localized; url: string };
  /** The original map uses its topic ID for stable links. */
  id?: string;
  topicId: string;
  section: string;
  base: string;
  label: Localized;
  era: Localized;
  title: Localized;
  reading: Localized;
  question: Localized;
  answer: Localized;
  paths: {
    type: 'ties' | 'canal' | 'trade' | 'shipping' | 'move' | 'flight' | 'wall' | 'rail' | 'road' | 'bridge' | 'equator' | 'river' | 'lake' | 'mountain';
    d: string;
  }[];
  points: {
    type: 'capital' | 'site' | 'ceded' | 'battle' | 'region' | 'water';
    x: number;
    y: number;
    dx: number;
    dy: number;
    label: Localized;
  }[];
}

export interface LessonVisual {
  topicId: string;
  section: string;
  title: Localized;
  map: Pick<StudyMap, 'base' | 'points' | 'paths'> & { notes: Localized[] };
  photo: NonNullable<QuizQuestion['image']> & {
    licenseUrl: string;
    notes: PhotoNote[];
  };
  question: Localized;
  answer: Localized;
}

/** Percentage box on the uncropped panel artwork. */
export interface ComicPlace {
  x: number;
  y: number;
  w?: number;
}

/** Percentage box on the uncropped 4:3 panel artwork around a foreground character's face. */
export interface ComicFaceZone {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
}

export type ComicTail = 'left' | 'right' | 'top' | 'bottom';

export interface ComicLayout {
  narration?: ComicPlace;
  nameplates?: ComicPlace[];
  bubbles?: (ComicPlace & { tail: ComicTail; breakAt?: number })[];
}

export interface ComicNameplate {
  figureId?: string;
  name: Localized;
  role: Localized;
}

export interface ComicBubble {
  speaker?: string;
  text: Localized;
}

export interface ComicPanel {
  id: string;
  image: string;
  width: number;
  height: number;
  alt: Localized;
  narration: Localized;
  nameplates?: ComicNameplate[];
  bubbles?: ComicBubble[];
  faceZones?: ComicFaceZone[];
  caption: {
    title: Localized;
    text: Localized;
  };
  layout: {
    chinese: ComicLayout;
    english: ComicLayout;
  };
}

export interface ComicSeries {
  id: string;
  grade: GradeId;
  periodId: string;
  topicId: string;
  section: string;
  timelineEventId?: string;
  title: Localized;
  lead?: Localized;
  panels: ComicPanel[];
}

export interface SimulationPoint {
  x: number;
  y: number;
}

export interface SimulationLabelOffset {
  dx: number;
  dy: number;
}

export interface SimulationMapLabel extends SimulationPoint {
  angle?: number;
}

export interface SimulationBaseMap {
  id: string;
  kind: string;
  viewBox: string;
  mobileViewBox?: string;
  width: number;
  height: number;
  schematic: boolean;
  disclaimer: Localized;
  badge: Localized;
  sea: { fill: string; shallow?: string };
  land: { d: string; coast?: string; fill: string; stroke: string; strokeWidth: number };
  lakes?: { id: string; d: string; label?: SimulationPoint; name?: Localized }[];
  grid: { d?: string; step?: number; stroke: string; opacity: number };
  rivers: {
    id: string;
    name: Localized;
    d: string;
    segments?: { d: string; strokeWidth: number }[];
    label: SimulationMapLabel;
    labelEn?: SimulationMapLabel;
    hideLabel?: boolean;
  }[];
  terrain: {
    id: string;
    name: Localized;
    d: string;
    ticks?: string;
    label: SimulationMapLabel;
    labelEn?: SimulationMapLabel;
    hideLabel?: boolean;
  }[];
  waters?: { id: string; name: Localized; x: number; y: number }[];
  passes: {
    id: string;
    name: Localized;
    x: number;
    y: number;
    label: SimulationLabelOffset;
    labelEn?: SimulationLabelOffset;
  }[];
  north: {
    x: number;
    y: number;
    label: Localized;
  };
}

export interface SimulationFaction {
  id: string;
  name: Localized;
  color: string;
  ink: string;
}

export interface SimulationTerritory {
  id: string;
  faction: string;
  name?: Localized;
  capitalId?: string | null;
  annexedYear: number | null;
  d: string;
  label: SimulationPoint;
  labelEn?: SimulationPoint;
  showLabel?: boolean;
  note: Localized;
}

export interface SimulationCapital {
  id: string;
  faction: string;
  territoryId?: string;
  phases?: number[];
  name: Localized;
  x: number;
  y: number;
  label: SimulationLabelOffset;
  labelEn?: SimulationLabelOffset;
  note: Localized;
}

export type SimulationArrowKind = 'campaign' | 'canal' | 'sea' | 'trade' | 'migration';

export interface SimulationArrow {
  id: string;
  from: [number, number];
  to: [number, number];
  controlPoint: [number, number];
  waypoints?: [number, number][];
  label: Localized;
  labelOffset?: SimulationPoint;
  labelOffsetEn?: SimulationPoint;
  labelPos?: SimulationPoint;
  labelPosEn?: SimulationPoint;
  trimStart?: boolean;
  trimEnd?: boolean;
  muted?: boolean;
  kind?: SimulationArrowKind;
}

export interface SimulationWallOverlay {
  id: string;
  type: 'wall';
  d: string;
  label?: Localized;
  labelPos?: SimulationPoint;
  labelPosEn?: SimulationPoint;
  style?: 'wall' | 'divider';
  phases?: number[];
}

export interface SimulationInsetItem {
  kind: 'dot' | 'arrow' | 'label' | 'river';
  x?: number;
  y?: number;
  d?: string;
  from?: [number, number];
  to?: [number, number];
  controlPoint?: [number, number];
  waypoints?: [number, number][];
  arrowKind?: SimulationArrowKind;
  text?: Localized;
  dx?: number;
  dy?: number;
  anchor?: 'start' | 'middle' | 'end';
  hot?: boolean;
  fontSize?: number;
  strokeWidth?: number;
  color?: string;
}

export interface SimulationInsetOverlay {
  id: string;
  type: 'inset';
  title: Localized;
  box: { x: number; y: number; w: number; h: number };
  viewBox: string;
  anchor?: [number, number];
  phases?: number[];
  items?: SimulationInsetItem[];
}

export type SimulationOverlay = SimulationWallOverlay | SimulationInsetOverlay;

export interface SimulationPhase {
  id: string;
  year: number;
  yearLabel: Localized;
  stepLabel?: Localized;
  balanceNote?: Localized;
  fallen: string | null;
  label: Localized;
  summary: Localized;
  keyTakeaway: Localized;
  ownership: Record<string, string>;
  arrows: SimulationArrow[];
  highlightCapitals: string[];
  relatedFigures: string[];
  relatedComics: string[];
}

export interface WarSimulationData {
  id: string;
  grade: AllGradeId;
  topicId: string;
  alsoTopicIds?: string[];
  periodId: string;
  baseMapId: string;
  title: Localized;
  subtitle: Localized;
  schematicDisclaimer: Localized;
  factions: SimulationFaction[];
  territories: SimulationTerritory[];
  capitals: SimulationCapital[];
  phases: SimulationPhase[];
  unifiedLabel?: SimulationPoint;
  homeFactionId?: string;
  openingLabel?: Localized;
  unifiedNote?: Localized;
  showPasses?: boolean;
  terrainLabelOffsets?: Record<string, { dx?: number; dy?: number }>;
  riverLabelOffsets?: Record<string, { dx?: number; dy?: number }>;
  balanceMode?: 'conquest' | 'conflict' | 'network';
  balanceTitle?: Localized;
  overlays?: SimulationOverlay[];
}

export type DiagramNodeKind = 'seal' | 'card' | 'box' | 'band';
export type DiagramTone = 'cinnabar' | 'jade' | 'ochre' | 'ink' | 'paper';
export type DiagramAnchor = 'top' | 'bottom' | 'left' | 'right';
export type DiagramRoute = 'straight' | 'orthogonal' | 'curve';
export type DiagramEdgeStyle = 'solid' | 'dashed';

export interface DiagramNode {
  id: string;
  kind: DiagramNodeKind;
  tone: DiagramTone;
  x: number;
  y: number;
  w: number;
  h: number;
  label: Localized;
  sublabel?: Localized;
  note: Localized;
}

export interface DiagramEdge {
  id: string;
  from: string;
  to: string;
  route: DiagramRoute;
  style: DiagramEdgeStyle;
  tone: DiagramTone;
  fromAnchor: DiagramAnchor;
  toAnchor: DiagramAnchor;
  mid?: number;
  curve?: number;
  label?: Localized;
  labelOffset?: { x: number; y: number };
  labelOffsetEn?: { x: number; y: number };
}

export interface DiagramStep {
  id: string;
  label: Localized;
  summary: Localized;
  takeaway: Localized;
  visibleNodes: string[];
  highlightNodes: string[];
  visibleEdges: string[];
  highlightEdges: string[];
}

export interface DiagramMode {
  id: string;
  label: Localized;
  steps: DiagramStep[];
}

export interface InstitutionalDiagramData {
  id: string;
  grade: AllGradeId;
  topicId: string;
  periodId: string;
  alsoTopicIds?: string[];
  viewBox: string;
  kicker?: Localized;
  title: Localized;
  subtitle: Localized;
  disclaimer: Localized;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  modes: DiagramMode[];
}
