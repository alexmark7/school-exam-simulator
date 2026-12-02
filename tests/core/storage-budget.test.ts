import { describe, expect, it } from 'vitest';
import { createAttemptService } from '../../src/core/attempts/attempt-service';
import type { AttemptStore } from '../../src/core/attempts/storage';
import { createDrill } from '../../src/core/exams/draw';
import { rngFromSeed } from '../../src/core/random';
import { getCourse } from '../../src/domain/course-registry';
import type { Attempt, CourseRegistration, DrawPage, Exam } from '../../src/domain/types';

const BUDGET_BYTES = 4_000_000;
const DRILLS = 300;
const MOCKS = 100;

/** A store that keeps nothing, so each submission is measured on its own. */
const nullStore: AttemptStore = { read: () => null, write: () => undefined };

/** Uses the course's registered drawn mock when it has one, else a 40-question stand-in over all topics. */
function drawnMock(course: CourseRegistration): { course: CourseRegistration; mock: Exam } {
  const registered = course.exams.find((exam) => exam.draw?.kind === 'blueprint');
  if (registered) return { course, mock: registered };
  const topicIds = course.topics.map((topic) => topic.id);
  const pages: DrawPage[] = Array.from({ length: 12 }, (_, index) => ({
    id: `budget-p${index + 1}`,
    title: `Page ${index + 1}`,
    count: index < 4 ? 4 : 3,
    topicIds,
  }));
  const mock: Exam = {
    id: `${course.id}.budget.mock`,
    courseId: course.id,
    blueprintId: course.blueprints[0].id,
    title: 'Budget mock',
    version: 1,
    draw: { kind: 'blueprint', blueprintId: 'budget.draw' },
    pages: [{ id: 'placeholder', title: 'Drawn on start', questionIds: [] }],
  };
  return {
    course: { ...course, exams: [...course.exams, mock], drawBlueprints: [{ id: 'budget.draw', pages }] },
    mock,
  };
}

describe('storage budget', () => {
  it(`keeps ${DRILLS} drills and ${MOCKS} mocks per course under 4 MB`, () => {
    let totalBytes = 0;
    for (const courseId of ['pro1', 'web1']) {
      const { course, mock } = drawnMock(getCourse(courseId)!);
      let seed = 0;
      const service = createAttemptService({
        getRegistration: () => course,
        store: nullStore,
        newSeed: () => `budget${(seed += 1)}`,
      });
      const rng = rngFromSeed(courseId);
      const topics = course.topics.filter((topic) => !topic.drillOnly).map((topic) => topic.id);
      const submitted: Attempt[] = [];
      for (let index = 0; index < DRILLS; index += 1) {
        const drill = createDrill(course, [rng.pick(topics)], undefined, 10);
        submitted.push(service.submitAttempt(service.createAttempt(drill)));
      }
      for (let index = 0; index < MOCKS; index += 1) {
        submitted.push(service.submitAttempt(service.createAttempt(mock)));
      }
      const bytes = new TextEncoder().encode(JSON.stringify(submitted)).length;
      totalBytes += bytes;
    }
    expect(totalBytes).toBeLessThan(BUDGET_BYTES);
  });
});
