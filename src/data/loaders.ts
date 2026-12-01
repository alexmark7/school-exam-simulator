import { registerCourse } from '../domain/course-registry';
import { demoCourses } from './demo-courses';
import { web1CourseBundle } from './web1/course';

export function loadDemoCourses() {
  demoCourses.forEach((bundle) => registerCourse(bundle));
  return demoCourses;
}

/** Re-registers the built-in WEB1 course (reconstruction, archive, and generated mock). */
export function loadWeb1Course() {
  registerCourse(web1CourseBundle);
  return web1CourseBundle;
}

export function loadBuiltInCourses() {
  return [...loadDemoCourses(), loadWeb1Course()];
}
