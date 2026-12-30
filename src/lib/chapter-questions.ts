import s1 from '../data/practice/s1.json';
import s2 from '../data/practice/s2.json';
import s3 from '../data/practice/s3.json';
import s4 from '../data/practice/s4.json';
import s5 from '../data/practice/s5.json';
import s6 from '../data/practice/s6.json';
import a from '../data/dse/s4.json';
import b from '../data/dse/s5.json';
import c from '../data/dse/s6.json';
import type { QuizItem, QuizSet, QuizQuestion, BlankQuestion } from './types';

type ChapterItem = Omit<QuizQuestion, 'topicId' | 'periodId'> | Omit<BlankQuestion, 'topicId' | 'periodId'>;
// JSON widens the timeline skill to string. The data check verifies each skill and answer.
const chapters = { ...s1, ...s2, ...s3, ...s4, ...s5, ...s6 } as Record<string, ChapterItem[]>;

export function chapterQuizzes(junior: QuizSet[]) {
  const senior: QuizSet[] = [...a, ...b, ...c].map(({ grade, code, title, unit }) => ({
    id: 'topic-' + code, kind: 'senior', seniorGrade: grade as QuizSet['seniorGrade'],
    periodId: unit, topicId: code, title, questionIds: [],
  }));
  const questions: QuizItem[] = [];
  const sets = [...junior, ...senior].map((set) => {
    if (!set.topicId || !set.periodId) return set;
    const { topicId, periodId, seniorGrade } = set;
    const choices: string[] = [];
    const blanks: string[] = [];
    for (const item of chapters[topicId]) {
      questions.push({ ...item, topicId, periodId, seniorGrade });
      ('accepted' in item ? blanks : choices).push(item.id);
    }
    // Preserve existing question IDs, links and saved results.
    return { ...set, questionIds: [...choices, ...set.questionIds, ...blanks] };
  });
  return { sets, questions };
}
