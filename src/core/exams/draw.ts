import { orderableIds } from '../../domain/question-order';
import type {
  CourseRegistration,
  DrawPage,
  Exam,
  ExamPage,
  GeneratedRef,
  GeneratorMap,
  Material,
  NoteInfo,
  Question,
  QuestionGenerator,
  QuestionOrder,
  Topic,
  TypeKey,
} from '../../domain/types';
import { rngFromSeed, type Rng } from '../random';
import { questionsById } from './exam-selection';
import { buildGenerated, typeKeyOf } from './generators';

/**
 * Drawing a concrete exam from a definition. Each page takes questions from
 * the note pools and single-question generators that match it, spreads them
 * across notes, meets the page's type quotas, and prefers questions the
 * learner has not seen recently. The result stores only IDs, option orders,
 * and generator references, so a stored attempt resolves the same forever.
 * Course-independent: nothing here knows about any course, topic, or note.
 */

export interface DrawInput {
  /** The registered definition; its ID, version, and blueprint carry over. */
  exam: Exam;
  pages: DrawPage[];
  questions: readonly Question[];
  generators: GeneratorMap;
  seed: string;
  /** Question IDs and generator IDs from the learner's recent attempts. */
  recentIds: ReadonlySet<string>;
}

interface Candidate {
  group: string;
  typeKey: TypeKey;
  recent: boolean;
  question?: Question;
  generator?: QuestionGenerator;
}

const overlaps = (a: readonly string[] | undefined, b: readonly string[]) =>
  (a ?? []).some((value) => b.includes(value));

function matchesPage(
  page: Pick<DrawPage, 'noteIds' | 'topicIds' | 'excludeTopicIds'>,
  topics: readonly string[],
  noteId: string | undefined,
): boolean {
  if (overlaps(page.excludeTopicIds, topics)) return false;
  if (page.noteIds?.length) return noteId !== undefined && page.noteIds.includes(noteId);
  return overlaps(page.topicIds, topics);
}

const groupOf = (noteId: string | undefined, topics: readonly string[]) => noteId ?? `topic:${topics[0] ?? ''}`;

function shuffledOrder(question: Question, rng: Rng): QuestionOrder | undefined {
  if (question.fixedOrder) return undefined;
  const order: QuestionOrder = {};
  for (const [key, ids] of Object.entries(orderableIds(question)) as Array<[keyof QuestionOrder, string[]]>) {
    if (ids && ids.length > 1) (order as Record<string, string[]>)[key] = rng.shuffle(ids);
  }
  return Object.keys(order).length > 0 ? order : undefined;
}

export function drawExam(input: DrawInput): Exam {
  const { exam, pages, questions, generators, seed, recentIds } = input;
  const usedQuestions = new Set<string>();
  const usedGenerators = new Set<string>();
  const order: Record<string, QuestionOrder> = {};
  const generated: GeneratedRef[] = [];

  const drawnPages: ExamPage[] = pages.map((page) => {
    const rng = rngFromSeed(`${seed}:${page.id}`);
    const scenarioIds: string[] = [];

    let title = page.title;
    if (page.scenario?.generatorIds.length) {
      // A case is used once per exam while others remain, and recently seen cases come last.
      const unused = page.scenario.generatorIds.filter((id) => !usedGenerators.has(id));
      const open = unused.length > 0 ? unused : page.scenario.generatorIds;
      const fresh = open.filter((id) => !recentIds.has(id));
      const ref = { generatorId: rng.pick(fresh.length > 0 ? fresh : open), seed: `${seed}:${page.id}` };
      const instance = buildGenerated(ref, generators);
      generated.push(ref);
      usedGenerators.add(ref.generatorId);
      instance.questions.forEach((question) => {
        const questionOrder = shuffledOrder(question, rng);
        if (questionOrder) order[question.id] = questionOrder;
      });
      scenarioIds.push(...instance.questions.map((question) => question.id));
      title = instance.title ?? title;
    }

    const candidates: Candidate[] = [];
    questions.forEach((question) => {
      if (question.retired || usedQuestions.has(question.id)) return;
      if (!matchesPage(page, question.topics, question.noteId)) return;
      candidates.push({
        group: groupOf(question.noteId, question.topics),
        typeKey: typeKeyOf(question),
        recent: recentIds.has(question.id),
        question,
      });
    });
    generators.forEach((generator) => {
      if (generator.retired || generator.typeKey === 'case' || usedGenerators.has(generator.id)) return;
      if (!matchesPage(page, generator.topics, generator.noteId)) return;
      candidates.push({
        group: groupOf(generator.noteId, generator.topics),
        typeKey: generator.typeKey,
        recent: recentIds.has(generator.id),
        generator,
      });
    });

    const shuffled = rng.shuffle(candidates);
    const taken = new Set<Candidate>();
    const typeCounts = new Map<TypeKey, number>();
    const room = () => page.count - scenarioIds.length - taken.size;
    const canTake = (candidate: Candidate) => {
      const max = page.maxTypes?.[candidate.typeKey];
      return !taken.has(candidate) && (max === undefined || (typeCounts.get(candidate.typeKey) ?? 0) < max);
    };
    const take = (candidate: Candidate) => {
      taken.add(candidate);
      typeCounts.set(candidate.typeKey, (typeCounts.get(candidate.typeKey) ?? 0) + 1);
    };

    const minTypes = Object.entries(page.minTypes ?? {}).sort(([a], [b]) => (a < b ? -1 : 1)) as Array<
      [TypeKey, number]
    >;
    for (const [typeKey, minimum] of minTypes) {
      for (const recent of [false, true]) {
        for (const candidate of shuffled) {
          if ((typeCounts.get(typeKey) ?? 0) >= minimum || room() <= 0) break;
          if (candidate.typeKey === typeKey && candidate.recent === recent && canTake(candidate)) take(candidate);
        }
      }
    }

    const groups = rng.shuffle([...new Set(candidates.map((candidate) => candidate.group))].sort());
    for (const recent of [false, true]) {
      let progressed = true;
      while (progressed && room() > 0) {
        progressed = false;
        for (const group of groups) {
          if (room() <= 0) break;
          // Within a note, prefer the interaction type used least on this page so far.
          const next = shuffled
            .filter((candidate) => candidate.group === group && candidate.recent === recent && canTake(candidate))
            .reduce<Candidate | undefined>(
              (best, candidate) =>
                best === undefined || (typeCounts.get(candidate.typeKey) ?? 0) < (typeCounts.get(best.typeKey) ?? 0)
                  ? candidate
                  : best,
              undefined,
            );
          if (next) {
            take(next);
            progressed = true;
          }
        }
      }
    }

    const picks = rng.shuffle(shuffled.filter((candidate) => taken.has(candidate))).map((candidate) => {
      if (candidate.question) {
        usedQuestions.add(candidate.question.id);
        const questionOrder = shuffledOrder(candidate.question, rng);
        if (questionOrder) order[candidate.question.id] = questionOrder;
        return [candidate.question.id];
      }
      const generator = candidate.generator as QuestionGenerator;
      const ref = { generatorId: generator.id, seed: `${seed}:${page.id}:${generator.id}` };
      usedGenerators.add(generator.id);
      generated.push(ref);
      return buildGenerated(ref, generators).questions.map((question) => question.id);
    });

    return {
      id: page.id,
      title,
      questionIds: [...scenarioIds, ...picks.flat()],
      ...(page.materials?.length ? { materials: page.materials } : {}),
    };
  });

  if (drawnPages.every((page) => page.questionIds.length === 0)) {
    throw new Error(`No questions are available for ${exam.title} yet.`);
  }

  const definition: Exam = { ...exam };
  delete definition.order;
  delete definition.generated;
  return {
    ...definition,
    pages: drawnPages,
    seed,
    ...(Object.keys(order).length > 0 ? { order } : {}),
    ...(generated.length > 0 ? { generated } : {}),
  };
}

/**
 * How many questions a drill can draw per topic and per note: live bank
 * questions plus one per single-question generator. Case generators belong
 * to mock pages only. Topics and notes without any are absent.
 */
export function drawableCounts(
  questions: readonly Question[],
  generators: GeneratorMap,
): { topics: Map<string, number>; notes: Map<string, number> } {
  const topics = new Map<string, number>();
  const notes = new Map<string, number>();
  const add = (topicIds: readonly string[], noteId: string | undefined) => {
    topicIds.forEach((id) => topics.set(id, (topics.get(id) ?? 0) + 1));
    if (noteId !== undefined) notes.set(noteId, (notes.get(noteId) ?? 0) + 1);
  };
  questions.forEach((question) => {
    if (!question.retired && typeKeyOf(question) !== 'typed') add(question.topics, question.noteId);
  });
  generators.forEach((generator) => {
    if (!generator.retired && generator.typeKey !== 'case' && generator.typeKey !== 'typed') {
      add(generator.topics, generator.noteId);
    }
  });
  return { topics, notes };
}

/** Counts distinct eligible items for one drill, including cross-listed notes only once. */
export function drillCapacity(course: CourseRegistration, topicIds: string[], noteIds?: string[]): number {
  const page = { topicIds, noteIds };
  const questions = course.questionBanks.flatMap((bank) => bank.questions);
  const generators = [...(course.generators?.values() ?? [])];
  return questions.filter((question) =>
    !question.retired && typeKeyOf(question) !== 'typed' && matchesPage(page, question.topics, question.noteId),
  ).length
    + generators.filter((generator) =>
      !generator.retired && generator.typeKey !== 'case' && generator.typeKey !== 'typed' &&
      matchesPage(page, generator.topics, generator.noteId),
    ).length;
}

/** The single page of a topic drill. Fresh rounds do not require typing code. */
export function drillPages(
  topicIds: string[],
  noteIds: string[] | undefined,
  size: number,
  notes: readonly NoteInfo[],
  topics: readonly Pick<Topic, 'id' | 'title'>[] = [],
): DrawPage[] {
  const titleOf = (id: string, entries: readonly { id: string; title: string }[]) =>
    entries.find((entry) => entry.id === id)?.title ?? id;
  const title = noteIds?.length
    ? noteIds.map((id) => titleOf(id, notes)).join(' · ')
    : topicIds.map((id) => titleOf(id, topics)).join(' · ');
  return [
    {
      id: 'drill',
      title,
      count: size,
      topicIds,
      ...(noteIds?.length ? { noteIds } : {}),
      maxTypes: { typed: 0 },
    },
  ];
}

/**
 * The definition of a topic drill: drawn fresh on every start. Runs under the
 * course's practice blueprint when it has one, else its first blueprint.
 */
export function createDrill(
  course: CourseRegistration,
  topicIds: string[],
  noteIds: string[] | undefined,
  size: number,
): Exam {
  const topics = [...topicIds].sort();
  const notes = noteIds?.length ? [...noteIds].sort() : undefined;
  const [page] = drillPages(topics, notes, size, course.notes ?? [], course.topics);
  const blueprint = course.blueprints.find((entry) => entry.id.includes('practice')) ?? course.blueprints[0];
  if (!blueprint) throw new Error(`Cannot create a drill: course ${course.id} has no blueprint.`);
  return {
    id: `${course.id}.drill:${[...topics, ...(notes ?? [])].join('+')}`,
    courseId: course.id,
    blueprintId: blueprint.id,
    title: `${page.title} · practice`,
    version: 1,
    draw: { kind: 'drill', topicIds: topics, ...(notes ? { noteIds: notes } : {}), size },
    pages: [{ id: 'drill', title: page.title, questionIds: [] }],
  };
}

/** The pages a definition is drawn from. Throws when a blueprint reference is unknown. */
export function drawPagesFor(course: CourseRegistration, exam: Exam): DrawPage[] {
  const draw = exam.draw;
  if (!draw) throw new Error(`Exam ${exam.id} is not drawn.`);
  if (draw.kind === 'drill') {
    const materials = drillMaterials(course, draw.topicIds);
    return drillPages(draw.topicIds, draw.noteIds, draw.size, course.notes ?? [], course.topics).map((page) =>
      materials.length > 0 ? { ...page, materials } : page,
    );
  }
  const blueprint = course.drawBlueprints?.find((entry) => entry.id === draw.blueprintId);
  if (!blueprint) throw new Error(`Exam ${exam.id} draws from unknown blueprint ${draw.blueprintId}.`);
  return blueprint.pages;
}

/** The text materials (refreshers) of the course's practice pages that cover any of `topicIds`. */
export function drillMaterials(course: CourseRegistration, topicIds: readonly string[]): Material[] {
  const byId = questionsById(course.questionBanks);
  const found = new Map<string, Material>();
  course.exams
    .filter((exam) => exam.practiceOnly)
    .forEach((exam) =>
      exam.pages.forEach((page) => {
        const covers = page.questionIds.some((id) => byId.get(id)?.topics.some((topic) => topicIds.includes(topic)));
        if (!covers) return;
        page.materials?.filter((material) => material.type === 'text').forEach((material) => found.set(material.id, material));
      }),
    );
  return [...found.values()];
}
