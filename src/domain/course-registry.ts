import { demoCourses } from '../data/demo-courses';
import { pro1CourseBundle } from '../data/pro1/course';
import { courseExtensions } from '../data/registrations';
import { web1CourseBundle } from '../data/web1/course';
import type { CourseExtensions, CourseRegistration, Exam, ImportBundle } from './types';
import { validateImport } from './validate-import';

const courses = new Map<string, CourseRegistration>();

export interface RegisterCourseOptions {
  replaceExisting?: boolean;
  /** Code-only generators, draw blueprints and notes, checked against the course. */
  extensions?: CourseExtensions;
}

/** Every reference the extensions and drawn exams make that the course does not define. */
function extensionErrors(registration: CourseRegistration, extensions: CourseExtensions | undefined): string[] {
  const errors: string[] = [];
  const topics = new Set(registration.topics.map((topic) => topic.id));
  const notes = new Set(extensions?.notes.map((note) => note.id));
  const generators = extensions?.generators ?? new Map();
  const blueprints = new Set(extensions?.drawBlueprints.map((blueprint) => blueprint.id));
  const check = (ids: readonly string[] | undefined, known: Set<string>, kind: string, path: string) =>
    ids?.forEach((id) => {
      if (!known.has(id)) errors.push(`${path} names unknown ${kind} ${id}`);
    });

  extensions?.notes.forEach((note) => check(note.topicIds, topics, 'topic', `note ${note.id}`));
  generators.forEach((generator, id) => {
    if (generator.id !== id) errors.push(`generator ${id} is registered under another ID ${generator.id}`);
    check(generator.topics, topics, 'topic', `generator ${id}`);
    check(generator.noteId === undefined ? [] : [generator.noteId], notes, 'note', `generator ${id}`);
    if (generator.typeKey !== 'case') {
      // A drawn page counts a single-question generator as one slot.
      const built = generator.build('registration-check', `${id}~registration-check`).questions.length;
      if (built !== 1) errors.push(`generator ${id} builds ${built} questions; only case generators may build several`);
    }
  });
  extensions?.drawBlueprints.forEach((blueprint) =>
    blueprint.pages.forEach((page) => {
      const path = `draw blueprint ${blueprint.id} page ${page.id}`;
      check(page.topicIds, topics, 'topic', path);
      check(page.excludeTopicIds, topics, 'topic', path);
      check(page.noteIds, notes, 'note', path);
      page.scenario?.generatorIds.forEach((id) => {
        if (generators.get(id)?.typeKey !== 'case') errors.push(`${path} names unknown case generator ${id}`);
      });
    }),
  );
  registration.exams.forEach((exam) => {
    if (exam.draw?.kind === 'blueprint') check([exam.draw.blueprintId], blueprints, 'draw blueprint', `exam ${exam.id}`);
  });
  if (extensions) {
    registration.questionBanks.forEach((bank) =>
      bank.questions.forEach((question) => {
        check(question.noteId === undefined ? [] : [question.noteId], notes, 'note', `question ${question.id}`);
      }),
    );
  }
  return errors;
}

function toRegistration(bundle: ImportBundle): CourseRegistration {
  return {
    ...bundle.course,
    examIds: bundle.course.examIds ?? bundle.exams.map((exam) => exam.id),
    blueprints: bundle.blueprints,
    questionBanks: bundle.questionBanks,
    exams: bundle.exams,
    attempts: bundle.attempts,
  };
}

export function registerCourse(
  bundle: ImportBundle | CourseRegistration,
  options: RegisterCourseOptions = {},
): CourseRegistration {
  const candidate = 'course' in bundle ? bundle : {
    schemaVersion: 1 as const,
    course: bundle,
    blueprints: bundle.blueprints,
    questionBanks: bundle.questionBanks,
    exams: bundle.exams,
    attempts: bundle.attempts,
  };
  const report = validateImport(candidate);
  if (!report.valid || !report.data) {
    throw new Error(`Cannot register invalid course: ${report.errors.map((error) => `${error.path} ${error.message}`).join('; ')}`);
  }
  const registration = { ...toRegistration(report.data), ...options.extensions };
  const errors = extensionErrors(registration, options.extensions);
  if (errors.length > 0) throw new Error(`Cannot register course ${registration.id}: ${errors.join('; ')}`);
  if (courses.has(registration.id) && !options.replaceExisting) {
    throw new Error(`Course ${registration.id} is already registered.`);
  }
  courses.set(registration.id, registration);
  return registration;
}

export function getCourse(courseId: string): CourseRegistration | undefined {
  return courses.get(courseId);
}

export function listCourses(): CourseRegistration[] {
  return [...courses.values()];
}

export function getExam(courseId: string, examId: string): Exam | undefined {
  return courses.get(courseId)?.exams.find((exam) => exam.id === examId);
}

export function clearCourses(): void {
  courses.clear();
}

for (const bundle of demoCourses) {
  registerCourse(bundle);
}

registerCourse(web1CourseBundle, { extensions: courseExtensions.web1 });
registerCourse(pro1CourseBundle, { extensions: courseExtensions.pro1 });
