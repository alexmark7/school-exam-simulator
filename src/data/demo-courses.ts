import syntheticJavaBundle from '../../data/demo/synthetic-java-bank.json';
import textMatrixBundle from '../../data/demo/text-matrix-fixture.json';
import type { ImportBundle } from '../domain/types';
import { importBundleSchema } from '../domain/schema';

export const syntheticJavaCourse = importBundleSchema.parse(syntheticJavaBundle) as unknown as ImportBundle;
export const textMatrixCourse = importBundleSchema.parse(textMatrixBundle) as unknown as ImportBundle;
export const demoCourses: ImportBundle[] = [syntheticJavaCourse, textMatrixCourse];
