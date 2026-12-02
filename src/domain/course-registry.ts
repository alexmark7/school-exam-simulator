import { demoCourses } from '../data/demo-courses';
import { pro1CourseBundle } from '../data/pro1/course';
import { web1CourseBundle } from '../data/web1/course';
import type { CourseRegistration, Exam, ImportBundle } from './types';
import { validateImport } from './validate-import';

const courses = new Map<string, CourseRegistration>();

export interface RegisterCourseOptions {
  replaceExisting?: boolean;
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
  const registration = toRegistration(report.data);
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

registerCourse(web1CourseBundle);
registerCourse(pro1CourseBundle);
