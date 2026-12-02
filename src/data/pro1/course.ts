import type {
  Exam,
  ExamBlueprint,
  ExamPage,
  ImportBundle,
  Question,
  QuestionBank,
} from '../../domain/types';
import { controlAndData } from './control-and-data';
import { foundations } from './foundations';
import { objectsAndRelationships } from './objects-and-relationships';
import { optionalPractice } from './optional-practice';
import { pro1PromptsDa } from './prompts-da';
import { pro1MockCases } from './mock-cases';
import { pro1PracticeVariants } from './practice-variants';
import { poolQuestionsFor } from '../pools';
import { withNoteTag } from '../registrations';
import { withDanish } from '../danish-overlay';
import { pro1AnswersDa } from './answers-da';

const courseId = 'pro1';
const mockTitle = 'PRO1 Java mock exam';
const practiceTitle = 'PRO1 Java practice';
const coreTopics = [...controlAndData, ...objectsAndRelationships];
const topics = [...foundations, ...coreTopics, ...optionalPractice];
/** Topics whose notes all have a complete pool: their older practice questions are no longer drawn. */
const supersededByPools = new Set(['pro1.s09']);

function page(id: string, title: string, questions: Question[]): ExamPage {
  return { id: `${courseId}.${id}`, title, questionIds: questions.map((question) => question.id) };
}

/** The mock is drawn on start from `pro1.mock.draw`; the page here is only a placeholder. */
const mockPages: ExamPage[] = [{ id: `${courseId}.mock.drawn`, title: 'Drawn on start', questionIds: [] }];

const variantsByTopic = new Map(pro1PracticeVariants.map((entry) => [entry.topic, entry]));
const practicePages = topics.flatMap<ExamPage>((topic) => {
  const set = variantsByTopic.get(topic.id);
  const original = {
    ...page(`practice.${topic.id}`, topic.title, topic.practice),
    materials: [{
      id: `${courseId}.practice.${topic.id}.refresher`,
      type: 'text' as const,
      title: 'Refresher',
      content: topic.refresher,
    }],
  };
  if (!set) return [original];
  return [
    ...(set.replaceOriginal ? [] : [{ ...original, practiceGroup: topic.id }]),
    ...set.variants.map((variant) => ({
      ...original,
      ...page(`practice.${topic.id}.${variant.id}`, topic.title, variant.questions),
      practiceGroup: topic.id,
    })),
  ];
});

function assessment(
  kind: 'mock' | 'practice',
  title: string,
  pages: ExamPage[],
  durationMinutes?: number,
) {
  const blueprint: ExamBlueprint = {
    id: `${courseId}.${kind}.blueprint`,
    courseId,
    title,
    ...(durationMinutes === undefined ? {} : { durationMinutes }),
    language: 'en',
    ...(kind === 'mock' ? {} : { pageQuestionIds: pages.map(({ questionIds }) => questionIds) }),
    scoring: { defaultPoints: 1, partialCredit: true },
  };
  const exam: Exam = {
    id: `${courseId}.${kind}.exam`,
    courseId,
    blueprintId: blueprint.id,
    title,
    version: kind === 'mock' ? 4 : 2,
    pages,
    ...(kind === 'practice'
      ? { practiceOnly: true }
      : { draw: { kind: 'blueprint' as const, blueprintId: `${courseId}.mock.draw` } }),
  };
  const bank: QuestionBank = {
    id: `${courseId}.${kind}.bank`,
    courseId,
    version: kind === 'mock' ? 3 : 2,
    // Keep retired question IDs available for earlier saved exam snapshots.
    questions: [
      ...[
        ...topics.flatMap((topic) => topic[kind]).map((question) => ({
          ...question,
          promptDa: pro1PromptsDa[question.id.slice('pro1.'.length)],
        })),
        // The UML cases are drawn through their generators; these copies only resolve old snapshots.
        ...(kind === 'mock'
          ? pro1MockCases.flatMap(({ questions }) => questions.map((question) => ({ ...question, retired: true })))
          : pro1PracticeVariants.flatMap(({ variants }) => variants.flatMap(({ questions }) => questions))),
      ].map((question) => (kind === 'practice' && question.topics.some((topic) => supersededByPools.has(topic))
        ? { ...question, retired: true }
        : withNoteTag(question))).map((question) => withDanish(question, pro1AnswersDa)),
      ...(kind === 'practice' ? poolQuestionsFor(courseId) : []),
    ],
  };
  return { blueprint, exam, bank };
}

const mock = assessment('mock', mockTitle, mockPages, 60);
const practice = assessment('practice', practiceTitle, practicePages);

export const pro1CourseBundle: ImportBundle = {
  schemaVersion: 1,
  course: {
    id: courseId,
    title: 'PRO1 Programming 1 (Java)',
    description:
      'Practise with untimed topic drills or take the 40-question Java mock with three UML and live-coding cases. Streams and lambdas are optional topic drills.',
    defaultLanguage: 'en',
    topics: topics.map((topic) => ({
      id: `${courseId}.${topic.id}`,
      courseId,
      title: topic.title,
    })),
    blueprintIds: [mock.blueprint.id, practice.blueprint.id],
    examIds: [mock.exam.id, practice.exam.id],
  },
  blueprints: [mock.blueprint, practice.blueprint],
  questionBanks: [mock.bank, practice.bank],
  exams: [mock.exam, practice.exam],
};
