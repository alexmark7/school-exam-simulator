import { registerCourse } from '../domain/course-registry';
import { demoCourses } from './demo-courses';
import { pro1CourseBundle } from './pro1/course';
import { courseExtensions } from './registrations';
import { web1CourseBundle } from './web1/course';

export function loadDemoCourses() {
  demoCourses.forEach((bundle) => registerCourse(bundle, { replaceExisting: true }));
  return demoCourses;
}

/** Re-registers the built-in WEB1 course (reconstruction, archive, and generated mock). */
export function loadWeb1Course() {
  registerCourse(web1CourseBundle, { replaceExisting: true, extensions: courseExtensions.web1 });
  return web1CourseBundle;
}

export function loadBuiltInCourses() {
  registerCourse(pro1CourseBundle, { replaceExisting: true, extensions: courseExtensions.pro1 });
  return [...loadDemoCourses(), loadWeb1Course(), pro1CourseBundle];
}
