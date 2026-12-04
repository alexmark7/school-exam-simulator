import type { QuestionGenerator } from '../../domain/types';
import { buildCase, caseSpecs, type Case } from './mock-cases';

/**
 * One versioned case generator per UML case spec: the diagram as page
 * material and the four case questions, re-IDed into the drawn instance.
 * The drawn exam shuffles their options; the case itself is fixed per spec.
 */
function caseGenerator(spec: Case, version: 1 | 2 | 3): QuestionGenerator {
  const built = buildCase(spec, version);
  const onPage = built.page.questionIds.map((id) =>
    built.questions.find((question) => question.id === id)!,
  );
  return {
    id: `pro1.case.${spec.id}@${version}`,
    topics: [...new Set(onPage.flatMap((question) => question.topics))],
    typeKey: 'case',
    build: (_seed, instanceId) => ({
      title: built.page.title,
      materials: built.page.materials,
      questions: onPage.map((question, index) => ({
        ...question,
        id: `${instanceId}.q${index + 1}`,
      })),
    }),
  };
}

export const pro1CaseGenerators = caseSpecs.map((spec) => caseGenerator(spec, 3));
export const archivedPro1CaseGenerators = caseSpecs.flatMap((spec) => [
  caseGenerator(spec, 1),
  caseGenerator(spec, 2),
]);
