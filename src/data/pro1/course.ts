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

const courseId = 'pro1';
const mockTitle = 'PRO1 Java mock exam';
const practiceTitle = 'PRO1 Java practice';
const coreTopics = [...controlAndData, ...objectsAndRelationships];
const topics = [...foundations, ...coreTopics, ...optionalPractice];

function page(id: string, title: string, questions: Question[]): ExamPage {
  return { id: `${courseId}.${id}`, title, questionIds: questions.map((question) => question.id) };
}

const mockPages = [
  page(
    'mock.basics',
    'Java basics and types',
    foundations.slice(0, 2).flatMap((topic) => topic.mock),
  ),
  page(
    'mock.branches',
    'Conditions, switch and enums',
    foundations.slice(2).flatMap((topic) => topic.mock),
  ),
  ...coreTopics.map((topic) => page(`mock.${topic.id}`, topic.title, topic.mock)),
];

const practicePages = topics.map((topic) => ({
  ...page(`practice.${topic.id}`, topic.title, topic.practice),
  materials: [
    {
      id: `${courseId}.practice.${topic.id}.refresher`,
      type: 'text' as const,
      title: 'Refresher',
      content: topic.refresher,
    },
  ],
}));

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
    pageQuestionIds: pages.map(({ questionIds }) => questionIds),
    scoring: { defaultPoints: 1, partialCredit: true },
  };
  const exam: Exam = {
    id: `${courseId}.${kind}.exam`,
    courseId,
    blueprintId: blueprint.id,
    title,
    version: 1,
    pages,
    ...(kind === 'practice' ? { practiceOnly: true } : {}),
  };
  const bank: QuestionBank = {
    id: `${courseId}.${kind}.bank`,
    courseId,
    version: 1,
    questions: topics.flatMap((topic) => topic[kind]).map((question) => ({
      ...question,
      promptDa: pro1PromptsDa[question.id.slice('pro1.'.length)],
    })),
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
      'Study the semester Java topics with untimed drills or try an original mock focused on loops through inheritance. Streams and lambdas are optional topic drills.',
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
