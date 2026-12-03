import syntheticJavaBundle from '../../data/demo/synthetic-java-bank.json';
import textMatrixBundle from '../../data/demo/text-matrix-fixture.json';
import { registerCourse } from '../../src/domain/course-registry';
import { importBundleSchema } from '../../src/domain/schema';

export function registerDemoCourses(): void {
  for (const bundle of [syntheticJavaBundle, textMatrixBundle]) {
    registerCourse(importBundleSchema.parse(bundle), { replaceExisting: true });
  }
}
