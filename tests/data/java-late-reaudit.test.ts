import { describe, expect, it } from 'vitest';
import type { Question } from '../../src/domain/types';
import { gradeQuestion } from '../../src/core/grading/grader';
import { missingDanish } from '../../src/data/pools/danish';
import { outputRuns } from '../../src/data/pools/builders';
import { pool as pool14 } from '../../src/data/pools/java/14-if-statements';
import { pool as pool18 } from '../../src/data/pools/java/18-while-loops';
import { pool as pool19 } from '../../src/data/pools/java/19-for-loop';
import { pool as pool20 } from '../../src/data/pools/java/20-nested-loops';
import { pool as pool21 } from '../../src/data/pools/java/21-loops';
import { pool as pool22 } from '../../src/data/pools/java/22-incrementing-and-decrementing';
import { pool as pool23 } from '../../src/data/pools/java/23-arrays';
import { pool as pool24 } from '../../src/data/pools/java/24-records';
import { pool as pool25 } from '../../src/data/pools/java/25-arraylists';
import { pool as pool26 } from '../../src/data/pools/java/26-exceptions';
import { pool as pool27 } from '../../src/data/pools/java/27-objects';
import { pool as pool28 } from '../../src/data/pools/java/28-uml-unified-modeling-language';
import { pool as pool29 } from '../../src/data/pools/java/29-relationships';
import { pool as pool30 } from '../../src/data/pools/java/30-inheritance';
import { pool as pool31 } from '../../src/data/pools/java/31-abstract-classes-interfaces';
import { pool as pool32 } from '../../src/data/pools/java/32-lambda-expressions';
import { pool as pool33 } from '../../src/data/pools/java/33-streams';
import { pool as pool34 } from '../../src/data/pools/java/34-javadoc';

it.each([
  [pool14, 'cold-condition-equivalents', '!(temperature > 9)'],
  [pool14, 'middle-range-condition-equivalents', 'x >= 10 && x <= 99'],
  [pool14, 'adult-with-license-equivalents', 'hasLicense && age > 17'],
  [pool18, 'positive-number-condition-equivalents', 'number < 0 || number == 0'],
  [pool21, 'menu-until-quit', '!(choice == 4)'],
  [pool23, 'loop-condition', 'i != numbers.length'],
] as const)('accepts a valid alternative for %s / %s in new attempts', (pool, slug, submitted) => {
  const original = pool.questions.find(({ id }) => id.endsWith(`.${slug}`));
  const active = pool.questions.find(({ id, retired }) =>
    !retired && (id.endsWith(`.${slug}`) || id.endsWith(`.${slug}-v2`)),
  );
  if (original?.type !== 'code-completion' || active?.type !== 'code-completion') {
    throw new Error(`Missing typed question revision: ${slug}`);
  }
  const answer = { [active.slots[0].id]: submitted };
  expect(gradeQuestion(active, answer).correct).toBe(true);
  expect(original.retired).toBe(true);
  expect(gradeQuestion(original, answer).correct).toBe(false);
});

it.each([
  [pool30, 'interface-reference-output', 'Nothing is printed', 'Der udskrives intet'],
  [pool32, 'anonymous-and-lambda-print', 'Nothing', 'Intet'],
  [pool32, 'lambda-not-run-on-creation', 'Nothing is printed', 'Der udskrives intet'],
  [pool32, 'foreach-names-output', 'Nothing', 'Intet'],
] as const)('translates the absence of output in %s / %s without dropping its executable check', (pool, slug, label, labelDa) => {
  const question = pool.questions.find(({ id }) => id.endsWith(`.${slug}`));
  if (question?.type !== 'single-select') throw new Error(`Missing output question ${slug}`);
  expect(question.options.find((option) => option.label === label)?.labelDa).toBe(labelDa);
  expect(outputRuns.get(question)).toBeDefined();
});

/**
 * Read-only re-audit of the late Java pools (19–34).
 *
 * The re-audit found questions whose teaching was wrong or over-general. A
 * correction that only touches a prompt, an explanation or the Danish text
 * keeps the question ID, because those fields are not part of the shipped
 * content fingerprint. A correction that touches an English choice, a code
 * sample or the grading is hashed, so the original is retired untouched and a
 * new question with a unique ID carries the correction.
 */

const POOLS = [
  pool19, pool20, pool21, pool22, pool23, pool24, pool25, pool26,
  pool27, pool28, pool29, pool30, pool31, pool32, pool33, pool34,
];

/** Active static items per pool, as inventoried by the re-audit. */
const ACTIVE_PER_POOL: Record<string, number> = {
  'java.19-for-loop': 23,
  'java.20-nested-loops': 40,
  'java.21-loops': 12,
  'java.22-incrementing-and-decrementing': 25,
  'java.23-arrays': 44,
  'java.24-records': 31,
  'java.25-arraylists': 31,
  'java.26-exceptions': 30,
  'java.27-objects': 65,
  'java.28-uml-unified-modeling-language': 61,
  'java.29-relationships': 43,
  'java.30-inheritance': 64,
  'java.31-abstract-classes-interfaces': 53,
  'java.32-lambda-expressions': 51,
  'java.33-streams': 51,
  'java.34-javadoc': 53,
};

/** Retired original and the unique replacement that carries its correction. */
const REPLACED: Array<[string, string]> = [
  ['pro1.java.19-for-loop.cd-write-header', 'pro1.java.19-for-loop.cd-write-header-block'],
  ['pro1.java.20-nested-loops.inner-header-six-columns', 'pro1.java.20-nested-loops.inner-header-six-columns-block'],
  ['pro1.java.20-nested-loops.inner-header-row-bound', 'pro1.java.20-nested-loops.inner-header-row-bound-block'],
  ['pro1.java.20-nested-loops.typed-tab-before-column', 'pro1.java.20-nested-loops.typed-tab-before-column-condition'],
  ['pro1.java.20-nested-loops.for-loop-roles', 'pro1.java.20-nested-loops.for-loop-roles-grid'],
  ['pro1.java.20-nested-loops.nested-or-single-task', 'pro1.java.20-nested-loops.nested-or-single-task-fit'],
  ['pro1.java.20-nested-loops.while-reset-and-nesting', 'pro1.java.20-nested-loops.while-reset-and-nesting-declared-outside'],
  ['pro1.java.20-nested-loops.break-continue-rules', 'pro1.java.20-nested-loops.break-continue-rules-inner-scope'],
  ['pro1.java.21-loops.pick-the-loop', 'pro1.java.21-loops.pick-the-loop-fixed-counts'],
  ['pro1.java.21-loops.loop-facts', 'pro1.java.21-loops.loop-facts-condition-recheck'],
  ['pro1.java.21-loops.for-header-one-to-five', 'pro1.java.21-loops.for-header-one-to-five-block'],
  ['pro1.java.21-loops.menu-until-quit', 'pro1.java.21-loops.menu-until-quit-v2'],
  ['pro1.java.22-incrementing-and-decrementing.postfix-facts', 'pro1.java.22-incrementing-and-decrementing.postfix-facts-update-order'],
  ['pro1.java.22-incrementing-and-decrementing.expression-orders', 'pro1.java.22-incrementing-and-decrementing.expression-orders-return-and-update'],
  ['pro1.java.23-arrays.creation-forms', 'pro1.java.23-arrays.creation-forms-default-values'],
  ['pro1.java.23-arrays.default-values', 'pro1.java.23-arrays.default-values-reference-types'],
  ['pro1.java.23-arrays.length-facts', 'pro1.java.23-arrays.length-facts-non-empty'],
  ['pro1.java.23-arrays.loop-condition', 'pro1.java.23-arrays.loop-condition-v2'],
  ['pro1.java.23-arrays.one-type-scenario', 'pro1.java.23-arrays.one-type-scenario-string-and-int'],
  ['pro1.java.23-arrays.numbering-needs-index', 'pro1.java.23-arrays.numbering-needs-index-counter'],
  ['pro1.java.23-arrays.for-vs-foreach', 'pro1.java.23-arrays.for-vs-foreach-next-element'],
  ['pro1.java.23-arrays.foreach-facts', 'pro1.java.23-arrays.foreach-facts-loop-variable'],
  ['pro1.java.23-arrays.direct-print', 'pro1.java.23-arrays.direct-print-hash-code'],
  ['pro1.java.23-arrays.2d-facts', 'pro1.java.23-arrays.2d-facts-row-length'],
  ['pro1.java.24-records.record-declaration-facts', 'pro1.java.24-records.record-declaration-facts-scope'],
  ['pro1.java.24-records.defensive-copy-purpose', 'pro1.java.24-records.defensive-copy-purpose-unmodifiable-list'],
  ['pro1.java.24-records.mutable-component-statements-list-component', 'pro1.java.24-records.mutable-component-statements-list-component-copy-parameter'],
  ['pro1.java.24-records.printed-form-contents', 'pro1.java.24-records.printed-form-contents-jdk'],
  ['pro1.java.25-arraylists.arraylist-int-not-allowed', 'pro1.java.25-arraylists.arraylist-int-not-allowed-reference-type'],
  ['pro1.java.25-arraylists.regular-for-use-cases', 'pro1.java.25-arraylists.regular-for-use-cases-index-loop'],
  ['pro1.java.26-exceptions.trace-contents', 'pro1.java.26-exceptions.trace-contents-message'],
  ['pro1.java.26-exceptions.catch-block-jobs', 'pro1.java.26-exceptions.catch-block-jobs-finally-scope'],
  ['pro1.java.26-exceptions.try-with-resources-parts', 'pro1.java.26-exceptions.try-with-resources-parts-catch'],
  ['pro1.java.27-objects.hash-facts', 'pro1.java.27-objects.hash-facts-contract'],
  ['pro1.java.27-objects.hash-field-mismatch', 'pro1.java.27-objects.hash-field-mismatch-id'],
  ['pro1.java.27-objects.null-facts', 'pro1.java.27-objects.null-facts-instance-method'],
  ['pro1.java.27-objects.npe-causes', 'pro1.java.27-objects.npe-causes-dereference'],
  ['pro1.java.28-uml-unified-modeling-language.uml-or-java-notation', 'pro1.java.28-uml-unified-modeling-language.uml-or-java-notation-mermaid'],
  ['pro1.java.28-uml-unified-modeling-language.uml-java-correspondence', 'pro1.java.28-uml-unified-modeling-language.uml-java-correspondence-class-diagram'],
  ['pro1.java.29-relationships.multiplicity-vs-type', 'pro1.java.29-relationships.multiplicity-vs-type-plain-association'],
  ['pro1.java.29-relationships.omitted-multiplicity', 'pro1.java.29-relationships.omitted-multiplicity-no-basis'],
  ['pro1.java.28-uml-unified-modeling-language.abstract-method-with-body', 'pro1.java.28-uml-unified-modeling-language.abstract-method-with-body-in-abstract-class'],
  ['pro1.java.29-relationships.safe-to-share', 'pro1.java.29-relationships.safe-to-share-immutable-vs-copy'],
  ['pro1.java.29-relationships.order-service-parts', 'pro1.java.29-relationships.order-service-parts-distinct-roles'],
  ['pro1.java.30-inheritance.single-inheritance-rules', 'pro1.java.30-inheritance.single-inheritance-rules-constructors'],
  ['pro1.java.30-inheritance.protected-access', 'pro1.java.30-inheritance.protected-access-receiver-restriction'],
  ['pro1.java.30-inheritance.overload-vs-override-resolution', 'pro1.java.30-inheritance.overload-vs-override-resolution-compile-time'],
  ['pro1.java.31-abstract-classes-interfaces.interface-facts', 'pro1.java.31-abstract-classes-interfaces.interface-facts-null-reference'],
  ['pro1.java.31-abstract-classes-interfaces.interface-member-meanings', 'pro1.java.31-abstract-classes-interfaces.interface-member-meanings-inherited'],
  ['pro1.java.31-abstract-classes-interfaces.contract-change-ripples', 'pro1.java.31-abstract-classes-interfaces.contract-change-ripples-inheritance-chain'],
  ['pro1.java.32-lambda-expressions.annotation-and-inheritance', 'pro1.java.32-lambda-expressions.annotation-and-inheritance-contract'],
  ['pro1.java.33-streams.unboxing-facts', 'pro1.java.33-streams.unboxing-facts-mapper'],
  ['pro1.java.34-javadoc.throws-tag-adds-no-clause', 'pro1.java.34-javadoc.throws-tag-adds-no-clause-javadoc'],
  ['pro1.java.34-javadoc.package-structure', 'pro1.java.34-javadoc.package-structure-source-path'],
];

/** Retired by the earlier pass, before this re-audit, with their own replacements. */
const EARLIER_RETIREMENTS = [
  'pro1.java.21-loops.terminating-whiles',
  'pro1.java.24-records.mutable-component-statements',
  'pro1.java.27-objects.final-facts',
  'pro1.java.28-uml-unified-modeling-language.abstract-class-marking',
  'pro1.java.30-inheritance.payroll-design',
  'pro1.java.30-inheritance.relationship-examples',
];

const ALL = POOLS.flatMap((pool) => pool.questions);
const byId = new Map(ALL.map((question) => [question.id, question]));

const find = (id: string): Question => {
  const question = byId.get(id);
  if (!question) throw new Error(`Missing question ${id}`);
  return question;
};

/** Every learner-facing string of a question, in one searchable blob. */
function textOf(question: Question): string {
  const parts: string[] = [question.prompt, question.promptDa, question.explanation, question.explanationDa]
    .filter((value): value is string => typeof value === 'string');
  const push = (value?: string) => { if (value) parts.push(value); };
  switch (question.type) {
    case 'single-select':
    case 'multi-select':
      question.options.forEach((option) => { push(option.label); push(option.labelDa); });
      break;
    case 'matrix':
      question.rows.forEach((row) => { push(row.label); push(row.labelDa); });
      break;
    case 'matching':
      question.fragments.forEach((tile) => { push(tile.label); push(tile.labelDa); });
      question.targets.forEach((tile) => { push(tile.label); push(tile.labelDa); });
      break;
    case 'categorisation':
      question.tiles.forEach((tile) => { push(tile.label); push(tile.labelDa); });
      question.categories.forEach((category) => { push(category.label); push(category.labelDa); });
      break;
    case 'code-annotation':
      question.annotations.forEach((tile) => { push(tile.label); push(tile.labelDa); });
      break;
    default:
      break;
  }
  return parts.filter(Boolean).join('\n');
}

describe('late Java pool re-audit (19–34)', () => {
  it('keeps the audited number of active items in every pool', () => {
    let total = 0;
    for (const pool of POOLS) {
      const active = pool.questions.filter((question) => !question.retired).length;
      expect(active, pool.noteId).toBe(ACTIVE_PER_POOL[pool.noteId] ?? -1);
      total += active;
    }
    expect(total).toBe(677);
  });

  it('retires every corrected question and keeps its unique replacement', () => {
    for (const [original, replacement] of REPLACED) {
      const retired = find(original);
      expect(retired.retired, original).toBe(true);
      const fresh = find(replacement);
      expect(fresh.retired, replacement).toBeFalsy();
      expect(replacement.startsWith(`${original}-`), replacement).toBe(true);
    }
    const retiredIds = ALL.filter((question) => question.retired).map((question) => question.id).sort();
    expect(retiredIds).toEqual([...REPLACED.map(([original]) => original), ...EARLIER_RETIREMENTS].sort());
  });

  it('gives every question in the pools a unique ID and Danish text', () => {
    expect(new Set(ALL.map((question) => question.id)).size).toBe(ALL.length);
    for (const question of ALL) {
      expect(missingDanish(question), question.id).toEqual([]);
    }
  });

  it('scopes the halving scenario to a starting value of at least 1', () => {
    const question = find('pro1.java.19-for-loop.fw-scenario-while');
    expect(question.prompt).toContain('starts at 8');
    expect(question.explanation).toContain('false from the start');
    expect(question.explanation).not.toContain('The inverted condition number < 1 would never run');
  });

  it('teaches that a postfix value is used while the variable is already updated', () => {
    const facts = find('pro1.java.22-incrementing-and-decrementing.postfix-facts-update-order');
    expect(textOf(facts)).toContain('before the enclosing call or assignment uses the value');
    const printed = find('pro1.java.22-incrementing-and-decrementing.postfix-prints-old');
    expect(printed.explanation).toContain('before the println call runs');
    const orders = find('pro1.java.22-incrementing-and-decrementing.expression-orders-return-and-update');
    expect(textOf(orders)).toContain('before the call or assignment uses it');
  });

  it('shows the character default as a Java literal and names reference types', () => {
    const defaults = find('pro1.java.23-arrays.default-values-reference-types');
    expect(textOf(defaults)).toContain("'\\u0000'");
    expect(textOf(defaults)).toContain('reference types');
  });

  it('asks whether a String[] or int[] can hold a name and grades', () => {
    const scenario = find('pro1.java.23-arrays.one-type-scenario-string-and-int');
    expect(scenario.prompt).toContain('String[]');
    expect(scenario.prompt).toContain('int[]');
    expect(textOf(scenario)).toContain('Object[]');
  });

  it('keeps the index loop need for the element that follows', () => {
    const loop = find('pro1.java.23-arrays.for-vs-foreach-next-element');
    expect(textOf(loop)).toContain('the element that follows it');
  });

  it('asks for a reference type as the ArrayList type argument', () => {
    const question = find('pro1.java.25-arraylists.arraylist-int-not-allowed-reference-type');
    expect(textOf(question)).toContain('a type argument must be a reference type');
  });

  it('scopes an uncaught exception to the default handler and the running thread', () => {
    const question = find('pro1.java.26-exceptions.uncaught-ending');
    expect(question.prompt).toContain('default exception handler');
    expect(question.explanation).toContain('the current thread ends');
  });

  it('scopes finally to the control leaving the try or catch', () => {
    const question = find('pro1.java.26-exceptions.catch-block-jobs-finally-scope');
    expect(textOf(question)).toContain('when control leaves this try or catch');
  });

  it('states the hashCode contract as equal hashes, not the same fields', () => {
    const facts = find('pro1.java.27-objects.hash-facts-contract');
    expect(textOf(facts)).toContain('must use exactly the same fields as equals()');
    const mismatch = find('pro1.java.27-objects.hash-field-mismatch-id');
    expect(textOf(mismatch)).toContain('hashing id');
  });

  it('uses the standard UML abstract marking and keeps the Mermaid markers', () => {
    expect(textOf(find('pro1.java.28-uml-unified-modeling-language.standard-uml-abstract-class'))).toContain('{abstract}');
    expect(textOf(find('pro1.java.28-uml-unified-modeling-language.mermaid-markers'))).toContain('<<abstract>>');
  });

  it('puts the faulty abstract method inside an already abstract class', () => {
    const question = find('pro1.java.28-uml-unified-modeling-language.abstract-method-with-body-in-abstract-class');
    expect(question).toMatchObject({
      type: 'code-annotation',
      code: expect.stringContaining('abstract class Shape {\n    public abstract double getArea() {'),
      grading: { expected: { 'line-2': 'bug' } },
    });
  });

  it('says plain association, and that an omitted multiplicity gives no basis', () => {
    expect(textOf(find('pro1.java.29-relationships.multiplicity-vs-type-plain-association'))).toContain('plain association');
    expect(textOf(find('pro1.java.29-relationships.omitted-multiplicity-no-basis'))).toContain('gives no basis');
  });

  it('keeps the protected receiver restriction and the compile-time resolution', () => {
    expect(textOf(find('pro1.java.30-inheritance.protected-access-receiver-restriction'))).toContain('subclass type or a subtype');
    expect(textOf(find('pro1.java.30-inheritance.overload-vs-override-resolution-compile-time'))).toContain('receiver and argument types');
  });

  it('asks for a compatible implementation in the inheritance chain', () => {
    expect(textOf(find('pro1.java.31-abstract-classes-interfaces.contract-change-ripples-inheritance-chain'))).toContain('inheritance chain');
  });

  it('counts one abstract method contract, and scopes unnamed parameters to Java 22', () => {
    expect(textOf(find('pro1.java.32-lambda-expressions.annotation-and-inheritance-contract'))).toContain('one abstract method contract');
    const underscore = find('pro1.java.32-lambda-expressions.underscore-rules');
    expect(underscore.prompt).toContain('Java 22');
    expect(underscore.explanationDa).toContain('markør for en unavngiven parameter');
  });

  it('scopes unboxing to the mapper that converts the element', () => {
    const question = find('pro1.java.33-streams.unboxing-facts-mapper');
    expect(textOf(question)).toContain('mapToInt(n -> n).sum()');
    expect(textOf(question)).toContain('mapToInt(n -> 0).sum()');
  });

  it('scopes the package layout to the source path and the Javadoc tag check', () => {
    expect(textOf(find('pro1.java.34-javadoc.package-structure-source-path'))).toContain('-sourcepath');
    expect(textOf(find('pro1.java.34-javadoc.throws-tag-adds-no-clause-javadoc'))).toContain('Javadoc can still reject an invalid @throws tag');
  });
});
