import type {
  CourseExtensions,
  DrawPage,
  NoteInfo,
  Question,
  QuestionGenerator,
} from '../domain/types';
import { notesManifest } from './pools/notes-manifest';
import { pro1Templates, web1Templates } from './generators';
import { archivedPro1CaseGenerators, pro1CaseGenerators } from './pro1/case-generators';
import { controlAndData } from './pro1/control-and-data';
import { objectsAndRelationships } from './pro1/objects-and-relationships';
import { archivedWeb1ScenarioGenerators, web1ScenarioGenerators, WEB1_SCENARIO_PAGE_COUNTS } from './web1/scenario-generators';
import { WEB1_PAGE_TOPICS } from './web1/topics';
import { generateWeb1Mock } from './generate-web1-mock';

/**
 * Code-only course extensions: question generators, the blueprints drawn
 * mocks are drawn from, and the vault notes question pools are written
 * against. They never travel in an import bundle.
 */

/** Notes for the questions written before the note pools, by question ID. */
const NOTE_GROUPS: Record<string, string[]> = {
  'java.01-main-method': ['pro1.s01.main'],
  'java.04-variables': ['pro1.s01.scope', 'pro1.s01.local'],
  'java.05-naming': ['pro1.s01.naming'],
  'java.12-declaration-and-assignment': ['pro1.s01.declaration'],
  'java.06-numbers': ['pro1.s02.division'],
  'java.07-casting': ['pro1.s02.widen-first'],
  'java.08-escape-characters': ['pro1.s02.escape'],
  'java.13-string-methods': ['pro1.s02.string', 'pro1.s02.content'],
  'java.11-bitwise-and-boolean-operators': ['pro1.s03.short-circuit', 'pro1.s03.bit-mask'],
  'java.14-if-statements': ['pro1.s03.first-branch'],
  'java.15-ternary-operator': ['pro1.s03.ternary'],
  'java.16-enums': ['pro1.s04.enum'],
  'java.17-switch-cases': ['pro1.s04.arrow', 'pro1.s04.fallthrough'],
  'java.18-while-loops': ['pro1.s05.while-trace'],
  'java.19-for-loop': ['pro1.s05.sum', 'pro1.s05.reverse-count', 'pro1.s05.practice-count-even'],
  'java.20-nested-loops': ['pro1.s05.nested'],
  'java.21-loops': ['pro1.s05.skip-stop', 'pro1.s05.loop-kinds', 'pro1.s05.practice-loop-control'],
  'java.22-incrementing-and-decrementing': ['pro1.s05.post-increment'],
  'java.23-arrays': [
    'pro1.s06.index',
    'pro1.s06.reverse',
    'pro1.s06.jagged',
    'pro1.s06.foreach',
    'pro1.s06.fixed',
    'pro1.s06.indexed-update',
    'pro1.s06.bounds',
    'pro1.s06.practice-copy-element',
    'pro1.s06.practice-array-roles',
  ],
  'java.24-records': [
    'pro1.s07.accessor',
    'pro1.s07.method',
    'pro1.s07.equality',
    'pro1.s07.call',
    'pro1.s07.mutable-component',
    'pro1.s07.argument',
    'pro1.s07.new-record',
    'pro1.s07.practice-record-total',
    'pro1.s07.practice-record-roles',
  ],
  'java.25-arraylists': [
    'pro1.s08.mutate',
    'pro1.s08.remove-int',
    'pro1.s08.list-read',
    'pro1.s08.wrapper',
    'pro1.s08.remove-shift',
    'pro1.s08.list-methods',
    'pro1.s08.practice-list-first',
    'pro1.s08.practice-list-roles',
  ],
  'java.26-exceptions': ['pro1.s09.catch-order', 'pro1.s09.throw', 'pro1.s09.checked'],
  'java.27-objects': [
    'pro1.s10.constructor',
    'pro1.s10.alias',
    'pro1.s10.encapsulation',
    'pro1.s10.separate-instances',
    'pro1.s10.setter',
    'pro1.s10.practice-square-constructor',
    'pro1.s10.practice-access-roles',
    'pro1.s10.class-diagram',
    'pro1.s11.static-counter',
    'pro1.s11.constructor-chaining',
    'pro1.s11.value-methods',
    'pro1.s11.overload',
    'pro1.s11.instance-field',
    'pro1.s11.printing',
    'pro1.s11.practice-default-constructor',
    'pro1.s11.practice-instance-vs-class',
  ],
  'java.28-uml-unified-modeling-language': ['pro1.s13.diamond'],
  'java.29-relationships': [
    'pro1.s12.one-many',
    'pro1.s12.multiple',
    'pro1.s12.optional',
    'pro1.s12.many-both',
    'pro1.s12.maintain-link',
    'pro1.s12.practice-members-collection',
    'pro1.s12.practice-multiplicity-matching',
    'pro1.s12.read-multiplicity',
    'pro1.s13.classify',
    'pro1.s13.defensive-copy',
    'pro1.s13.shared-parts',
    'pro1.s13.temporary-use',
    'pro1.s13.protect-parts',
    'pro1.s13.practice-ownership-matching',
    'pro1.s13.practice-copy-owned-list',
  ],
  'java.30-inheritance': [
    'pro1.s14.dispatch',
    'pro1.s14.base-constructor',
    'pro1.s14.safe-downcast',
    'pro1.s14.arrow',
    'pro1.s14.super-call',
    'pro1.s14.override',
    'pro1.s14.final',
    'pro1.s14.practice-parent-init',
    'pro1.s14.practice-inheritance-roles',
  ],
  'java.31-abstract-classes-interfaces': [
    'pro1.s14.abstract-interface',
    'pro1.s14.abstract-method',
    'pro1.s14.interface-reference',
  ],
  'java.32-lambda-expressions': ['pro1.lambdas.predicate', 'pro1.lambdas.capture'],
  'java.33-streams': ['pro1.streams.pipeline', 'pro1.streams.terminal'],
  'java.34-javadoc': ['pro1.javadoc.tag', 'pro1.javadoc.contract'],
  'web.html.09-links': ['web1.gen.p01.q05'],
  'web.html.11-tables': ['web1.gen.p01.q04'],
  'web.css.03-cascade-and-specificity': ['web1.gen.p02.q02', 'web1.gen.p02.q05'],
  'web.css.05-box-model': ['web1.gen.p02.q04'],
  'web.css.10-flexbox': ['web1.gen.p03.q02'],
  'web.css.11-grid': ['web1.gen.p04.q03', 'web1.gen.p04.q04'],
  'web.html.18-form-controls': ['web1.gen.p05.q03'],
  'web.html.20-form-submission': ['web1.gen.p05.q04'],
  'web.html.15-keyboard-and-focus': ['web1.gen.p06.q02'],
  'web.html.21-aria': ['web1.gen.p06.q03'],
  'web.js.12-scope': ['web1.gen.p07.q02'],
  'web.js.04-variables': ['web1.gen.p08.q02'],
  'web.js.08-functions': ['web1.gen.p09.q03'],
  'web.js.22-dom': ['web1.gen.p10.q02'],
  'web.js.23-events': ['web1.gen.p11.q02', 'web1.gen.p11.q03'],
  'web.js.20-json': ['web1.gen.p12.q04'],
  'web.js.27-async-and-await': ['web1.gen.p12.q03'],
  'web.js.28-fetch-api': ['web1.gen.p12.q02', 'web1.gen.p12.q05'],
};

const NOTE_TAGS = new Map<string, string>();
Object.entries(NOTE_GROUPS).forEach(([noteId, questionIds]) =>
  questionIds.forEach((id) => {
    if (NOTE_TAGS.has(id)) throw new Error(`Question ${id} is tagged with two notes.`);
    NOTE_TAGS.set(id, noteId);
  }),
);

/** Section tags for the original questions that still participate in draws. */
const NOTE_SECTIONS: Record<string, string> = {
  'pro1.s01.scope': 'Scope and lifetime',
  'pro1.s01.declaration': 'Declaration and assignment',
  'pro1.s02.division': 'Integer Division',
  'pro1.s02.string': '`substring()`',
  'pro1.s03.first-branch': '`else if`',
  'pro1.s04.arrow': 'Switch Expressions',
  'pro1.s05.sum': 'Using Different Steps',
  'pro1.s05.nested': 'Nested `for` Loops',
  'pro1.s05.skip-stop': 'Loops',
  'pro1.s05.loop-kinds': 'Loops',
  'pro1.s06.index': 'Array Indexes',
  'pro1.s06.reverse': 'Array Indexes',
  'pro1.s06.jagged': 'Multi-Dimensional Arrays',
  'pro1.s06.foreach': 'Enhanced For-Loop / For-Each',
  'pro1.s07.accessor': 'Reading Values',
  'pro1.s07.method': 'Another Example',
  'pro1.s07.equality': 'Comparing Records',
  'pro1.s08.mutate': 'Removing Elements — `remove()`',
  'pro1.s08.remove-int': 'Removing Elements — `remove()`',
  'pro1.s08.list-read': 'Looping Through an ArrayList',
  'pro1.s09.catch-order': 'Multiple Catch Blocks',
  'pro1.s09.throw': '`throw` vs `throws`',
  'pro1.s09.checked': 'Checked vs Unchecked Exceptions',
  'pro1.s10.constructor': 'Constructors',
  'pro1.s10.alias': 'Object References',
  'pro1.s10.class-diagram': 'Methods (Instance Methods)',
  'pro1.s11.static-counter': 'Static Fields (Class Variables)',
  'pro1.s11.constructor-chaining': 'Constructor Chaining — `this()`',
  'pro1.s11.value-methods': 'Inheritance from `Object`',
  'pro1.s12.one-many': 'Multiplicity in UML',
  'pro1.s12.multiple': 'One-to-One and One-to-Many',
  'pro1.s12.optional': 'Multiplicity in UML',
  'pro1.s13.classify': 'The Four Relationship Types',
  'pro1.s13.diamond': 'Class Relationships',
  'pro1.s13.defensive-copy': 'Shallow vs Deep Copy',
  'pro1.s14.dispatch': 'Polymorphism',
  'pro1.s14.base-constructor': 'The `super` Keyword',
  'pro1.s14.safe-downcast': 'Casting and `instanceof`',
  'pro1.s14.abstract-interface': 'Choosing between an abstract class and an interface',
  'web1.gen.p01.q04': 'Caption and headers',
  'web1.gen.p01.q05': 'Relative and absolute URLs',
  'web1.gen.p02.q02': 'Inheritance and the cascade',
  'web1.gen.p02.q04': '`box-sizing`',
  'web1.gen.p02.q05': 'Specificity',
  'web1.gen.p03.q02': 'Wrapping and gaps',
  'web1.gen.p04.q03': 'Placing items',
  'web1.gen.p04.q04': 'Defining tracks',
  'web1.gen.p05.q03': 'Checkboxes and radio buttons',
  'web1.gen.p05.q04': 'Submitted entries',
  'web1.gen.p06.q02': 'Keyboard Behaviour',
  'web1.gen.p06.q03': 'Accessible Names',
  'web1.gen.p07.q02': 'Global, module, function, and block scope',
  'web1.gen.p08.q02': '`const` and mutable values',
  'web1.gen.p09.q03': 'Return values',
  'web1.gen.p10.q02': 'Text and HTML',
  'web1.gen.p11.q02': 'Removing listeners and options',
  'web1.gen.p11.q03': 'Default actions and forms',
  'web1.gen.p12.q02': 'HTTP errors and rejected requests',
  'web1.gen.p12.q03': 'Fetching data',
  'web1.gen.p12.q04': 'JSON values and syntax',
  'web1.gen.p12.q05': 'The `Response` object',
};

/** The question with its vault note, when the mapping table names one. */
export function withNoteTag<T extends Question>(question: T): T {
  const noteId = NOTE_TAGS.get(question.id);
  return noteId && !question.noteId ? { ...question, noteId, noteSection: NOTE_SECTIONS[question.id] } : question;
}

const notesOf = (courseId: string): NoteInfo[] =>
  notesManifest
    .filter((note) => note.courseId === courseId)
    .map(({ id, title, topicIds }) => ({ id, title, topicIds }));

const generatorMap = (generators: QuestionGenerator[]) =>
  new Map(generators.map((generator) => [generator.id, generator]));

const OPTIONAL_JAVA = ['pro1.lambdas', 'pro1.streams', 'pro1.javadoc'];
const sessionTitles = new Map(
  [...controlAndData, ...objectsAndRelationships].map((topic) => [`pro1.${topic.id}`, topic.title]),
);
const session = (number: number) => `pro1.s${String(number).padStart(2, '0')}`;
const caseIds = pro1CaseGenerators.map((generator) => generator.id);

/**
 * PRO1 mock: 28 questions over sessions 1–14, most of them from sessions
 * 5–14, then three different UML and code-completion cases.
 */
const pro1MockPages: DrawPage[] = [
  {
    id: 'pro1.mock.basics',
    title: '01–04 · Java basics, conditions and switch',
    count: 3,
    topicIds: [1, 2, 3, 4].map(session),
  },
  ...[5, 6, 7, 8, 9, 10, 11].map((number) => ({
    id: `pro1.mock.s${String(number).padStart(2, '0')}`,
    title: sessionTitles.get(session(number)) ?? session(number),
    count: 3,
    topicIds: [session(number)],
  })),
  {
    id: 'pro1.mock.object-design',
    title: '12–14 · Relationships, UML and inheritance',
    count: 4,
    topicIds: [12, 13, 14].map(session),
  },
  ...[1, 2, 3].map((number) => ({
    id: `pro1.mock.case-${number}`,
    title: 'UML and code completion',
    count: 4,
    scenario: { generatorIds: caseIds },
  })),
].map((page) => ({ ...page, excludeTopicIds: OPTIONAL_JAVA, maxTypes: { typed: 0 } }));

const web1Pages = generateWeb1Mock('titles').exam.pages;

/** WEB1 generated mock: each page supplies its complete version 3 scenario set, so no pool fillers are drawn. */
const web1MockPages: DrawPage[] = web1ScenarioGenerators.map((generator, index) => ({
  id: `web1.generated.page-${String(index + 1).padStart(2, '0')}`,
  title: web1Pages[index].title,
  count: WEB1_SCENARIO_PAGE_COUNTS[index],
  topicIds: [...WEB1_PAGE_TOPICS[index]],
  maxTypes: { typed: 0 },
  scenario: { generatorIds: [generator.id] },
}));

export const courseExtensions: Record<'pro1' | 'web1', CourseExtensions> = {
  pro1: {
    generators: generatorMap([...pro1CaseGenerators, ...archivedPro1CaseGenerators, ...pro1Templates]),
    drawBlueprints: [{ id: 'pro1.mock.draw', pages: pro1MockPages }],
    notes: notesOf('pro1'),
  },
  web1: {
    generators: generatorMap([...web1ScenarioGenerators, ...archivedWeb1ScenarioGenerators, ...web1Templates]),
    drawBlueprints: [{ id: 'web1.generated.draw', pages: web1MockPages }],
    notes: notesOf('web1'),
  },
};
