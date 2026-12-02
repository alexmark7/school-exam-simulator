import { pool as javaExceptions } from './java/26-exceptions';
import type { NotePool } from './types';

export type { NotePool, NoteManifestEntry, T } from './types';
export { POOL_ALLOWLIST } from './pool-allowlist';

/** Every note pool written so far. */
export const allPools: NotePool[] = [javaExceptions];

export const poolQuestionsFor = (courseId: string) =>
  allPools.flatMap((pool) => pool.questions).filter((question) => question.courseId === courseId);
