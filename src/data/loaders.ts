import { registerCourse } from '../domain/course-registry';
import { demoCourses } from './demo-courses';

export function loadDemoCourses() {
  demoCourses.forEach((bundle) => registerCourse(bundle));
  return demoCourses;
}
