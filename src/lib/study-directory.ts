import { curriculum, getPeriod, getTopic, periodLabel, topicPath, uiText } from './data';
import { directoryPeriods } from './directory-periods';
import { lessons, courseLink, unitName } from './dse';
import { localeHref } from './i18n';
import { simulationPath } from './simulations';
import { studyText, type Stage } from './studies';
import type { AllGradeId, InstitutionalDiagramData, Locale, WarSimulationData } from './types';

export const grades = ['s1', 's2', 's3', 's4', 's5', 's6'] as const;
const isSenior = (grade: AllGradeId): grade is Stage => grade === 's4' || grade === 's5' || grade === 's6';
export const gradeName = (grade: AllGradeId, locale: Locale) =>
  isSenior(grade) ? studyText(locale)(grade) : uiText(grade, locale);

// Build the same search index and related lesson links for both kinds of activity.
export function directoryItem(item: WarSimulationData | InstitutionalDiagramData, locale: Locale) {
  const { id, title, subtitle, grade, periodId, topicId, alsoTopicIds } = item;
  const base = import.meta.env.BASE_URL;
  const linked = [topicId, ...(alsoTopicIds ?? [])].map(code => {
    if (isSenior(grade)) {
      const lesson = lessons.find(lesson => lesson.code === code)!;
      return { name: lesson.title, href: courseLink(lesson, locale) };
    }
    // A related topic can be in a neighbouring period.
    const period = curriculum.periods.find(p => p.grade === grade && p.topics.some(t => t.id === code))!;
    return { name: getTopic(period.id, code).name, href: localeHref(locale, topicPath(period.id, code), base) };
  });
  const periods = directoryPeriods(item);
  const unit = isSenior(grade) ? unitName(periodId, locale) : periodLabel(getPeriod(periodId), locale);
  const labels = 'phases' in item
    ? [...item.phases.flatMap(p => [p.yearLabel, p.label]), ...item.capitals.map(c => c.name)]
    : [...item.nodes.map(n => n.label), ...item.modes.flatMap(m => [m.label, ...m.steps.map(s => s.label)])];
  return {
    id, grade, periods, unit, title: title[locale], subtitle: subtitle[locale],
    group: gradeName(grade, locale) + ' · ' + unit,
    href: 'phases' in item ? localeHref(locale, simulationPath(id), base) + '#sim-' + id : '#diagram-' + id,
    links: linked.map(item => ({ title: item.name[locale], href: item.href })),
    keywords: [title, subtitle, ...linked.map(item => item.name), ...periods.map(p => getPeriod(p).name), ...labels]
      .flatMap(label => Object.values(label)).join(' '),
  };
}
export type DirectoryItem = ReturnType<typeof directoryItem>;
