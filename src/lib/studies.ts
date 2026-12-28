import fullPapers from '../data/dse/papers.json';
import labels from '../data/study-labels.json';
import enquiries from '../data/enquiries.json';
import senior from '../data/senior.json';
import synthesis from '../data/synthesis.json';
import type { Locale, Localized } from './types';
import { localeHref } from './i18n';

export type PaperSet = typeof fullPapers[number]['sets'][number];
export { fullPapers, enquiries, senior, synthesis };
export type Study = typeof enquiries[number];
export type Part = Study['parts'][number];
export type Stage = 's4' | 's5' | 's6';
export const stages: Stage[] = ['s4', 's5', 's6'];
export const frameworks = {
  guide: 'https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/CHistCAGuide_updated_c_20180108_clean.pdf',
  assessment: 'https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/chist/2027hkdse-c-chist.pdf',
};

export function studyText(locale: Locale) {
  return (key: keyof typeof labels) => labels[key][locale];
}
export function studyHref(locale: Locale, path = '') {
  return localeHref(locale, 'studies/' + path, import.meta.env.BASE_URL);
}
export function furtherReading(locale: Locale, topic: string) {
  const unit = senior.find((u) => u.grade !== 's6' && u.topics.includes(topic))!;
  return { title: unit.title[locale], href: studyHref(locale, unit.grade) + '#' + unit.id };
}
export function studyPaths() {
  return [
    { params: { study: undefined }, props: { view: 'index' } },
    ...stages.map((grade) => ({ params: { study: grade }, props: { view: grade } })),
    { params: { study: 'paper' }, props: { view: 'paper' } },
    ...fullPapers.map(({ id }) => ({
      params: { study: 'paper/' + id }, props: { view: 'paper', topic: id },
    })),
    ...enquiries.map(({ topic }) => ({
      params: { study: 'question/' + topic }, props: { view: 'question', topic },
    })),
  ];
}

// Each sentence of the response earns its own marks. An alternative
// historical argument can earn credit for the same reasoning.
const criteria = [
  [['detail', 1], ['inference', 2]],
  [['first', 2], ['second', 2]],
  [['judgement', 1], ['reason', 2], ['weigh', 2]],
] as const;
const comparison = [
  ['sui', 'qing', 'similarity', 'difference'],
  ['criterion', 'sui', 'qing', 'limitations'],
] as const;
export function marking(part: Part, index: number, cross: boolean, locale: Locale) {
  const t = studyText(locale);
  return part.points.map((point: Localized, i: number) => {
    const [key, marks] = cross ? [comparison[index][i], 2] as const : criteria[index][i];
    return { label: t(key), marks, sample: point[locale], criterion: part.criteria[i][locale] };
  });
}
