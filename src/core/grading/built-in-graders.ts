import type { AnswerValue, JsonValue, Question } from '../../domain/types';
import type { KeyedAssignmentGrade, MatrixRowGrade } from './result-types';

/**
 * Pure, ID-based graders for every grading mode in the domain union.
 *
 * The graders compare stable IDs, never option order or labels, so shuffled
 * options, rows, targets, tiles, and token banks can never change a score.
 * They never read storage, never touch the DOM, and never branch on a course
 * ID: the same question shape grades identically under any course. Partial
 * credit is arithmetic only; there is no randomness and no clock.
 *
 * Scoring contract (preserves the Task 3 data-level oracle's verified
 * behaviours: stable IDs, ungraded rows excluded from the maximum, and
 * nesting permutations accepted):
 *
 * - String modes (`exact`, `any`, `visual-choice`): all-or-nothing. The
 *   accepted answers are the primary expected ID plus any rule-level
 *   `acceptedAlternatives`.
 * - `all` (multi-select): the full set earns full credit, order-insensitive.
 *   A submission containing an option outside every accepted set scores zero:
 *   wrong options never earn positive credit, with or without partial credit.
 *   A subset of the key (nothing wrong selected) earns
 *   `maxPoints * submitted / expected` unless the rule sets
 *   `partialCredit: false`.
 * - `per-row` (matrix): each graded row is worth `maxPoints / gradedRows`;
 *   ungraded rows are excluded from the key and the maximum and never earn or
 *   reduce points. `partialCredit: false` makes it all-or-nothing.
 * - Keyed record modes (`matching`, `categorisation`, `code-slots`,
 *   `annotation`, `visual-completion`): a full mapping earns full credit,
 *   matched against the primary expected mapping or any accepted alternative
 *   mapping. A partial submission earns `maxPoints * matched / total` when
 *   every submitted assignment is correct under one single accepted mapping;
 *   any wrong assignment scores zero. `partialCredit: false` disables the
 *   partial branch. Code slots also honour per-slot `acceptedAlternatives`.
 * - `ungraded`: 0 of 0, never wrong, excluded from the maximum.
 * - Unanswered values (null, blank, empty array/record) score 0, keep their
 *   maximum in the exam totals, and are reported as unanswered.
 */

/** Internal per-question outcome of one built-in grading mode. */
export interface ModeGrade {
  answered: boolean;
  correct: boolean;
  points: number;
  /** The effective maximum for this question (ungraded rows and missing keys contribute nothing). */
  maxPoints: number;
  acceptedAnswers: JsonValue[];
  note?: string;
  rows?: MatrixRowGrade[];
  assignments?: KeyedAssignmentGrade[];
}

export type BuiltInGrader = (question: Question, answer: AnswerValue) => ModeGrade;

/* ------------------------------------------------------------------ *
 * Shared helpers
 * ------------------------------------------------------------------ */

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Narrows JSON values (unlike `isRecord`, the predicate type is itself a `JsonValue`). */
const isJsonObject = (value: unknown): value is { [key: string]: JsonValue } =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const usableString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

/** Mirrors the domain validator's notion of a usable answer candidate. */
export function isUsableAnswer(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.some(usableString);
  if (isRecord(value)) {
    return Object.values(value).some(
      (member) => usableString(member) || (Array.isArray(member) && member.some(usableString)),
    );
  }
  return true;
}

const sameStringSet = (a: readonly string[], b: readonly string[]): boolean => {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((value, index) => value === sortedB[index]);
};

const uniqueStrings = (values: readonly unknown[]): string[] => {
  const seen = new Set<string>();
  const unique: string[] = [];
  values.forEach((value) => {
    if (typeof value === 'string' && !seen.has(value)) {
      seen.add(value);
      unique.push(value);
    }
  });
  return unique;
};

/** Rule-level alternative mappings, as string records. */
const stringRecordAlternatives = (
  acceptedAlternatives: JsonValue[] | undefined,
): Array<Record<string, string>> =>
  (acceptedAlternatives ?? [])
    .filter((value): value is { [key: string]: JsonValue } => isJsonObject(value))
    .map((alternative) => {
      const record: Record<string, string> = {};
      for (const [key, value] of Object.entries(alternative)) {
        if (typeof value === 'string') record[key] = value;
      }
      return record;
    });

/** The primary expected mapping for keyed modes; empty when unusable. */
const primaryStringRecord = (expected: JsonValue | undefined): Record<string, string> => {
  if (!isJsonObject(expected)) return {};
  const record: Record<string, string> = {};
  for (const [key, value] of Object.entries(expected)) {
    if (typeof value === 'string') record[key] = value;
  }
  return record;
};

/* ------------------------------------------------------------------ *
 * Record-key scoring core (keyed modes and per-row matrices)
 * ------------------------------------------------------------------ */

interface ScoredKey {
  keyId: string;
  expected: string;
  submitted: string | null;
  answered: boolean;
  correct: boolean;
}

interface RecordKeyOutcome {
  /** 'unanswered' when nothing usable was submitted; 'malformed' when usable but not a record. */
  status: 'ok' | 'unanswered' | 'malformed';
  keys: ScoredKey[];
  /** True when some submitted assignment is wrong under every accepted mapping. */
  wrongAssignment: boolean;
  /** Answered keys correct under the scoring mapping. */
  matchedCount: number;
  /** True when every key is answered and correct under the scoring mapping. */
  fullMatch: boolean;
  /** The mapping the submission was scored against (primary when nothing matched). */
  scoringMapping: Record<string, string>;
}

/**
 * Scores a submitted record against a primary mapping plus accepted
 * alternative mappings. A submission can only score when every answered key is
 * correct under one single accepted mapping, so alternative mappings compose
 * consistently (nesting permutations accept only true reverse-order closes).
 * `slotAlternatives` adds mapping-independent accepted values per key (code
 * slots with per-slot accepted alternatives).
 */
function scoreRecordKeys(
  primary: Record<string, string>,
  alternatives: ReadonlyArray<Record<string, string>>,
  answer: AnswerValue,
  slotAlternatives: Readonly<Record<string, readonly string[]>> = {},
  equal: (expected: string, value: string) => boolean = (expected, value) => expected === value,
): RecordKeyOutcome {
  const keyIds = Object.keys(primary);
  const unansweredKeys = (): ScoredKey[] =>
    keyIds.map((keyId) => ({
      keyId,
      expected: primary[keyId] ?? '',
      submitted: null,
      answered: false,
      correct: false,
    }));

  if (!isUsableAnswer(answer)) {
    return {
      status: 'unanswered',
      keys: unansweredKeys(),
      wrongAssignment: false,
      matchedCount: 0,
      fullMatch: false,
      scoringMapping: primary,
    };
  }
  if (!isRecord(answer)) {
    return {
      status: 'malformed',
      keys: unansweredKeys(),
      wrongAssignment: false,
      matchedCount: 0,
      fullMatch: false,
      scoringMapping: primary,
    };
  }

  const mappings = [primary, ...alternatives];
  const submitted = answer as Record<string, unknown>;
  const answeredKeys: Array<{ keyId: string; value: string }> = [];
  keyIds.forEach((keyId) => {
    const value = submitted[keyId];
    if (usableString(value)) answeredKeys.push({ keyId, value });
  });

  const isCorrectUnder = (mapping: Record<string, string>, keyId: string, value: string): boolean => {
    const expected = mapping[keyId];
    return (expected !== undefined && equal(expected, value)) ||
      (slotAlternatives[keyId]?.some((alternative) => equal(alternative, value)) ?? false);
  };

  const matchedMapping = mappings.find((mapping) =>
    answeredKeys.every((key) => isCorrectUnder(mapping, key.keyId, key.value)),
  );
  const scoringMapping = matchedMapping ?? primary;
  const wrongAssignment = matchedMapping === undefined;
  const matchedCount = answeredKeys.filter((key) =>
    isCorrectUnder(scoringMapping, key.keyId, key.value),
  ).length;
  const fullMatch =
    keyIds.length > 0 && answeredKeys.length === keyIds.length && matchedCount === keyIds.length;

  const keys: ScoredKey[] = keyIds.map((keyId) => {
    const raw = submitted[keyId];
    const value = usableString(raw) ? raw : null;
    return {
      keyId,
      expected: scoringMapping[keyId] ?? '',
      submitted: value,
      answered: value !== null,
      correct: value !== null && isCorrectUnder(scoringMapping, keyId, value),
    };
  });

  return { status: 'ok', keys, wrongAssignment, matchedCount, fullMatch, scoringMapping };
}

const keyedAssignments = (outcome: RecordKeyOutcome): KeyedAssignmentGrade[] =>
  outcome.keys.map((key) => ({
    keyId: key.keyId,
    answered: key.answered,
    correct: key.correct,
    expected: key.expected,
    ...(key.submitted === null ? {} : { submitted: key.submitted }),
  }));

/* ------------------------------------------------------------------ *
 * Label resolution for submitted/accepted answer descriptions
 * ------------------------------------------------------------------ */

interface LabelLookup {
  labelFor(id: string): string | undefined;
}

function buildLabelLookup(question: Question): LabelLookup {
  const labels = new Map<string, string>();
  const push = (values: Array<{ id: string; label?: unknown }> | undefined) => {
    values?.forEach((value) => {
      const existing = labels.get(value.id);
      if (existing === undefined) {
        labels.set(value.id, typeof value.label === 'string' ? value.label : value.id);
      }
    });
  };
  if ('options' in question) push(question.options);
  if ('rows' in question) push(question.rows);
  if ('fragments' in question) push(question.fragments);
  if ('targets' in question) push(question.targets);
  if ('tiles' in question) push(question.tiles);
  if ('categories' in question) push(question.categories);
  if ('tokens' in question) push(question.tokens);
  if ('annotations' in question) push(question.annotations);
  if ('choices' in question) push(question.choices);
  if ('cells' in question)
    push(question.cells as unknown as Array<{ id: string; label?: unknown }>);
  if ('columns' in question) question.columns.forEach((column) => labels.set(column, column));
  return { labelFor: (id: string) => labels.get(id) };
}

/** Human label of an answer key: the row, fragment, tile, slot, target, or cell an assignment attaches to. */
function keyLabel(question: Question, lookup: LabelLookup, keyId: string): string {
  if (question.type === 'code-completion') return keyId; // slots carry no labels
  return lookup.labelFor(keyId) ?? keyId;
}

/** Human description of one answer value. */
function valueLabel(lookup: LabelLookup, value: string): string {
  return lookup.labelFor(value) ?? value;
}

const assignmentSeparator = (question: Question): string =>
  question.type === 'matrix' ? ': ' : ' → ';

/** Human description of a full key → value mapping. */
function describeMapping(
  question: Question,
  lookup: LabelLookup,
  mapping: Record<string, string>,
): string {
  return Object.entries(mapping)
    .map(
      ([keyId, value]) =>
        `${keyLabel(question, lookup, keyId)}${assignmentSeparator(question)}${valueLabel(lookup, value)}`,
    )
    .join('; ');
}

/** Human description of what was submitted; undefined when unanswered or unusable. */
export function describeSubmittedAnswer(
  question: Question,
  answer: AnswerValue,
): string | undefined {
  if (!isUsableAnswer(answer)) return undefined;
  const lookup = buildLabelLookup(question);
  const separator = assignmentSeparator(question);
  if (typeof answer === 'string') return valueLabel(lookup, answer);
  if (Array.isArray(answer)) {
    const labels = answer.filter(usableString).map((value) => valueLabel(lookup, value));
    return labels.length === 0 ? undefined : labels.join('; ');
  }
  if (isRecord(answer)) {
    const described: string[] = [];
    Object.entries(answer).forEach(([keyId, member]) => {
      if (usableString(member)) {
        described.push(
          `${keyLabel(question, lookup, keyId)}${separator}${valueLabel(lookup, member)}`,
        );
      } else if (Array.isArray(member)) {
        const labels = member.filter(usableString).map((value) => valueLabel(lookup, value));
        if (labels.length > 0) {
          described.push(`${keyLabel(question, lookup, keyId)}${separator}${labels.join('; ')}`);
        }
      }
    });
    return described.length === 0 ? undefined : described.join('; ');
  }
  return undefined;
}

/** Human descriptions of the accepted answers, for review UIs. */
export function describeAcceptedAnswers(
  question: Question,
  acceptedAnswers: JsonValue[],
): string[] {
  const lookup = buildLabelLookup(question);
  return acceptedAnswers.flatMap((accepted) => {
    if (typeof accepted === 'string') return [valueLabel(lookup, accepted)];
    if (Array.isArray(accepted)) {
      const labels = accepted.filter(usableString).map((value) => valueLabel(lookup, value));
      return labels.length === 0 ? [] : [labels.join('; ')];
    }
    if (isJsonObject(accepted)) {
      const mapping: Record<string, string> = {};
      for (const [key, value] of Object.entries(accepted)) {
        if (typeof value === 'string') mapping[key] = value;
      }
      return [describeMapping(question, lookup, mapping)];
    }
    return [];
  });
}

/* ------------------------------------------------------------------ *
 * Mode graders
 * ------------------------------------------------------------------ */

const MISSING_KEY_NOTE = 'The answer key is missing or malformed; the question cannot be graded.';
const MALFORMED_ANSWER_NOTE = 'The submitted answer is not in the expected answer format.';
const PARTIAL_DISABLED_NOTE = 'Partial credit is disabled for this question.';
const ALTERNATIVE_MATCH_NOTE = 'Matched an accepted alternative answer key.';
const WRONG_OPTION_NOTE = 'Contains a wrong option; no points are awarded.';
const WRONG_ASSIGNMENT_NOTE = 'Contains a wrong assignment; no points are awarded.';
const UNGRADED_NOTE = 'Not graded; excluded from the maximum.';

function gradeUngraded(_question: Question, answer: AnswerValue): ModeGrade {
  return {
    answered: isUsableAnswer(answer),
    correct: true,
    points: 0,
    maxPoints: 0,
    acceptedAnswers: [],
    note: UNGRADED_NOTE,
  };
}

function gradeStringMode(question: Question, answer: AnswerValue): ModeGrade {
  const rule = question.grading;
  const expected = typeof rule.expected === 'string' ? rule.expected : undefined;
  const accepted =
    expected === undefined
      ? []
      : [
          expected,
          ...(rule.acceptedAlternatives ?? []).filter(
            (value): value is string => typeof value === 'string',
          ),
        ];
  const acceptedAnswers: JsonValue[] = expected === undefined ? [] : accepted;
  if (expected === undefined) {
    return {
      answered: isUsableAnswer(answer),
      correct: false,
      points: 0,
      maxPoints: 0,
      acceptedAnswers,
      note: MISSING_KEY_NOTE,
    };
  }
  if (!isUsableAnswer(answer)) {
    return {
      answered: false,
      correct: false,
      points: 0,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
    };
  }
  if (typeof answer !== 'string') {
    return {
      answered: true,
      correct: false,
      points: 0,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
      note: MALFORMED_ANSWER_NOTE,
    };
  }
  const correct = accepted.includes(answer);
  return {
    answered: true,
    correct,
    points: correct ? rule.maxPoints : 0,
    maxPoints: rule.maxPoints,
    acceptedAnswers,
  };
}

function gradeAllMode(question: Question, answer: AnswerValue): ModeGrade {
  const rule = question.grading;
  const expected = Array.isArray(rule.expected) ? uniqueStrings(rule.expected) : undefined;
  const alternatives = (rule.acceptedAlternatives ?? [])
    .filter((value): value is string[] => Array.isArray(value))
    .map((value) => uniqueStrings(value))
    .filter((value) => value.length > 0);
  const acceptedAnswers: JsonValue[] =
    expected === undefined || expected.length === 0
      ? [...alternatives]
      : [expected, ...alternatives];
  if (expected === undefined || expected.length === 0) {
    return {
      answered: isUsableAnswer(answer),
      correct: false,
      points: 0,
      maxPoints: 0,
      acceptedAnswers,
      note: MISSING_KEY_NOTE,
    };
  }
  if (!isUsableAnswer(answer)) {
    return {
      answered: false,
      correct: false,
      points: 0,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
    };
  }
  if (!Array.isArray(answer)) {
    return {
      answered: true,
      correct: false,
      points: 0,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
      note: MALFORMED_ANSWER_NOTE,
    };
  }
  const submitted = uniqueStrings(answer);
  if (submitted.length !== answer.length) {
    return {
      answered: true,
      correct: false,
      points: 0,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
      note: MALFORMED_ANSWER_NOTE,
    };
  }
  const fullMatch =
    sameStringSet(submitted, expected) || alternatives.some((set) => sameStringSet(submitted, set));
  if (fullMatch) {
    return {
      answered: true,
      correct: true,
      points: rule.maxPoints,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
    };
  }
  const acceptedUnion = new Set<string>([...expected, ...alternatives.flat()]);
  if (submitted.some((value) => !acceptedUnion.has(value))) {
    return {
      answered: true,
      correct: false,
      points: 0,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
      note: WRONG_OPTION_NOTE,
    };
  }
  if (rule.partialCredit === false) {
    return {
      answered: true,
      correct: false,
      points: 0,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
      note: PARTIAL_DISABLED_NOTE,
    };
  }
  return {
    answered: true,
    correct: false,
    points: (rule.maxPoints * submitted.length) / expected.length,
    maxPoints: rule.maxPoints,
    acceptedAnswers,
    note: `Partial credit for ${submitted.length} of ${expected.length} key options.`,
  };
}

/** Per-row matrix grading. Ungraded rows never earn or reduce points. */
function gradePerRowMode(question: Question, answer: AnswerValue): ModeGrade {
  const rule = question.grading;
  const rows = question.type === 'matrix' ? question.rows : [];
  const gradedRows = rows.filter((row) => row.graded !== false);
  const primary = primaryStringRecord(rule.expected);
  const alternatives = stringRecordAlternatives(rule.acceptedAlternatives);
  const keyCount = Object.keys(primary).length;
  const acceptedAnswers: JsonValue[] =
    keyCount === 0 ? [...alternatives] : [primary, ...alternatives];
  const rowPoints = gradedRows.length === 0 ? 0 : rule.maxPoints / gradedRows.length;
  const maxPoints = gradedRows.length === 0 ? 0 : rule.maxPoints;

  interface RowState {
    row: (typeof rows)[number];
    graded: boolean;
    expected?: string;
    submitted: string | null;
    answered: boolean;
    correct: boolean;
  }

  const readRowStates = (): RowState[] => {
    const rawSubmitted = isRecord(answer) ? (answer as Record<string, unknown>) : {};
    return rows.map((row) => {
      const graded = row.graded !== false;
      const expectedValue = primary[row.id];
      const expected = typeof expectedValue === 'string' ? expectedValue : undefined;
      const rawValue = rawSubmitted[row.id];
      const submitted = usableString(rawValue) ? rawValue : null;
      return {
        row,
        graded,
        expected,
        submitted,
        answered: submitted !== null,
        correct: graded && submitted !== null && submitted === expected,
      };
    });
  };

  const rowsDetail = (states: RowState[], awarded: boolean): MatrixRowGrade[] =>
    states.map((state) => ({
      rowId: state.row.id,
      graded: state.graded,
      answered: state.answered,
      correct: state.correct,
      points: state.correct && awarded ? rowPoints : 0,
      maxPoints: state.graded ? rowPoints : 0,
      ...(state.graded && state.expected !== undefined ? { expected: state.expected } : {}),
      ...(state.submitted === null ? {} : { submitted: state.submitted }),
    }));

  if (keyCount === 0) {
    return {
      answered: isUsableAnswer(answer),
      correct: false,
      points: 0,
      maxPoints: 0,
      acceptedAnswers,
      note: MISSING_KEY_NOTE,
      rows: rowsDetail(readRowStates(), false),
    };
  }

  if (!isUsableAnswer(answer)) {
    return {
      answered: false,
      correct: false,
      points: 0,
      maxPoints,
      acceptedAnswers,
      rows: rowsDetail(readRowStates(), false),
    };
  }
  if (!isRecord(answer)) {
    return {
      answered: true,
      correct: false,
      points: 0,
      maxPoints,
      acceptedAnswers,
      note: MALFORMED_ANSWER_NOTE,
      rows: rowsDetail(readRowStates(), false),
    };
  }

  const states = readRowStates();
  const gradedStates = states.filter((state) => state.graded);
  const correctGradedRows = gradedStates.filter((state) => state.correct);
  const allGradedCorrect =
    gradedStates.length > 0 &&
    keyCount === gradedStates.length &&
    correctGradedRows.length === gradedStates.length;
  // A full-match alternative row key rescues an otherwise-incorrect matrix.
  const alternativeMapping = allGradedCorrect
    ? undefined
    : alternatives.find((alternative) =>
        gradedStates.every(
          (state) => state.submitted !== null && alternative[state.row.id] === state.submitted,
        ),
      );

  let points: number;
  let correct: boolean;
  let note: string | undefined;
  if (allGradedCorrect || alternativeMapping !== undefined) {
    points = maxPoints;
    correct = true;
    note = alternativeMapping !== undefined ? ALTERNATIVE_MATCH_NOTE : undefined;
  } else if (rule.partialCredit === false) {
    points = 0;
    correct = false;
    note = PARTIAL_DISABLED_NOTE;
  } else {
    // A wrong row loses only its own share; unanswered rows lose theirs.
    points = correctGradedRows.length * rowPoints;
    correct = false;
    note =
      correctGradedRows.length === 0
        ? undefined
        : `Partial credit for ${correctGradedRows.length} of ${gradedStates.length} graded rows.`;
  }

  return {
    answered: true,
    correct,
    points,
    maxPoints,
    acceptedAnswers,
    ...(note === undefined ? {} : { note }),
    rows: rowsDetail(states, points > 0),
  };
}

// Compare the common tokens used by short Java slots, not whole-program equivalence.
// Keep literals, identifiers and multi-character operators intact when ignoring spacing.
function javaSlotTokens(code: string): string {
  const tokens = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[\p{L}_$][\p{L}\p{N}_$]*|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[fFdDlL]?|>>>=|>>>|>>=|<<=|==|!=|<=|>=|&&|\|\||\+\+|--|->|::|\.\.\.|<<|>>|[+\-*/%&|^]=|\/\/|\/\*|\*\/|\S/gu;
  return JSON.stringify(code.match(tokens) ?? []);
}

/** Shared grader for the keyed record modes. */
function gradeKeyedMode(question: Question, answer: AnswerValue): ModeGrade {
  const rule = question.grading;
  const primary = primaryStringRecord(rule.expected);
  const alternatives = stringRecordAlternatives(rule.acceptedAlternatives);
  const keyCount = Object.keys(primary).length;
  const acceptedAnswers: JsonValue[] =
    keyCount === 0 ? [...alternatives] : [primary, ...alternatives];

  if (keyCount === 0) {
    return {
      answered: isUsableAnswer(answer),
      correct: false,
      points: 0,
      maxPoints: 0,
      acceptedAnswers,
      assignments: [],
      note: MISSING_KEY_NOTE,
    };
  }

  const slotAlternatives: Record<string, readonly string[]> = {};
  if (question.type === 'code-completion') {
    question.slots.forEach((slot) => {
      if (slot.acceptedAlternatives && slot.acceptedAlternatives.length > 0) {
        slotAlternatives[slot.id] = slot.acceptedAlternatives;
      }
    });
  }

  const compareTypedCode = question.type === 'code-completion' && question.inputMode === 'typed'
    ? (expected: string, value: string) => question.language === 'java'
      ? javaSlotTokens(expected) === javaSlotTokens(value)
      : expected.trim() === value.trim()
    : undefined;
  const outcome = scoreRecordKeys(primary, alternatives, answer, slotAlternatives, compareTypedCode);
  if (outcome.status !== 'ok') {
    return {
      answered: outcome.status === 'malformed',
      correct: false,
      points: 0,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
      assignments: keyedAssignments(outcome),
      ...(outcome.status === 'malformed' ? { note: MALFORMED_ANSWER_NOTE } : {}),
    };
  }

  if (outcome.fullMatch) {
    return {
      answered: true,
      correct: true,
      points: rule.maxPoints,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
      assignments: keyedAssignments(outcome),
      ...(outcome.scoringMapping !== primary ? { note: ALTERNATIVE_MATCH_NOTE } : {}),
    };
  }
  if (outcome.wrongAssignment) {
    return {
      answered: true,
      correct: false,
      points: 0,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
      assignments: keyedAssignments(outcome),
      note: WRONG_ASSIGNMENT_NOTE,
    };
  }
  if (rule.partialCredit === false) {
    return {
      answered: true,
      correct: false,
      points: 0,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
      assignments: keyedAssignments(outcome),
      note: PARTIAL_DISABLED_NOTE,
    };
  }
  if (outcome.matchedCount === 0) {
    return {
      answered: true,
      correct: false,
      points: 0,
      maxPoints: rule.maxPoints,
      acceptedAnswers,
      assignments: keyedAssignments(outcome),
    };
  }
  return {
    answered: true,
    correct: false,
    points: (rule.maxPoints * outcome.matchedCount) / keyCount,
    maxPoints: rule.maxPoints,
    acceptedAnswers,
    assignments: keyedAssignments(outcome),
    note: `Partial credit for ${outcome.matchedCount} of ${keyCount} assignments.`,
  };
}

/** Every grading mode in the domain union, keyed by mode. */
export const BUILT_IN_GRADERS: Readonly<Record<Question['grading']['mode'], BuiltInGrader>> = {
  ungraded: gradeUngraded,
  exact: gradeStringMode,
  any: gradeStringMode,
  all: gradeAllMode,
  'per-row': gradePerRowMode,
  matching: gradeKeyedMode,
  categorisation: gradeKeyedMode,
  'code-slots': gradeKeyedMode,
  annotation: gradeKeyedMode,
  'visual-choice': gradeStringMode,
  'visual-completion': gradeKeyedMode,
};
