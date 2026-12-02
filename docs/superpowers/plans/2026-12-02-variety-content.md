# Variety Content Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to dispatch the tasks below. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fill every note's pool, write the template families and UML cases, and add Danish answers to existing banks, until the coverage allowlist is empty.

**Architecture:** Each content task writes one data file through the bilingual builders from the foundation plan (Task 8). Tasks are independent, so any number run in parallel on cheap models. The main session reviews, runs the gates and merges.

**Tech Stack:** TypeScript data files, Vitest gates, `npm run check:code` (javac 17, Node).

**Spec:** `docs/superpowers/specs/2026-12-02-random-variety-design.md`

**Depends on:** `docs/superpowers/plans/2026-12-02-variety-foundation.md`, which must be complete through Task 9.

## Global Constraints

- **Models:** Writers and reviewers run on `commandcode/z-ai/glm-5.3-flash` or `commandcode/deepseek/deepseek-v4.1-flash` with variant `max`. A pool written by one model is reviewed by the other. Assignment alternates by note number: odd numbers go to GLM and even to DeepSeek, and the reviewer is the opposite model.
- **Danish:** Every text is `{ en, da }`. The Danish must be natural, using Danish programming vocabulary as taught at Danish academies. Java, JS, CSS and HTML keywords and identifiers stay in English. No English may be left in a `da` field except code.
- **Pool size:** Minimum questions per note follow the manifest's `minimum` (6/12/20). There must be at least 4 type keys when the minimum is 12 or more, and every manifest section must be covered.
- **Content source:** Questions test what the note actually teaches. Distractors must be plausible misconceptions taken from the note's own pitfalls. Every question has an explanation of 1–3 sentences in both languages.
- **No duplicates:** No duplicate facts within a pool. Two questions may test the same idea only with different code or a different interaction type.
- **PRO1 mock scope:** Streams (`33`) and lambdas (`32`) pools are tagged only with topics `streams` and `lambdas`, so the mock never draws them.
- **Old IDs:** Never edit or delete an existing question ID. Re-authored versions get new slugs.

## Review Focus

1. **Wrong typed answer keys:** Every typed Java/JS answer and alternative compiles and passes its harness (`npm run check:code`). Writers must include a `codeCheck` that asserts behaviour, not only compilation.
2. **Untested generator correctness:** A template's computed answer must be checked by executing the generated code for 25 seeds (`npm run check:generators`, Task C2).
3. **Ambiguous single-answer questions:** The reviewer rejects any single-select where a second option is defensible according to the note.
4. **Danish left in English or literal:** The reviewer reads every `da` field.
5. **Mock-page fill:** Every mock page's topic set must have at least 3× its page count in eligible questions, so recency avoidance works (`drawn-exams.test.ts` asserts this ratio after Task C6).

---

## Java note → topic map

| Notes | Topic |
|---|---|
| 01 Main Method, 02 Classes, 03 Commands, 04 Variables, 05 Naming, 12 Declaration and assignment | `s01` |
| 06 Numbers, 07 Casting, 08 Escape Characters, 13 String methods | `s02` |
| 09 Equality Operators, 10 Relational Operators, 11 Bitwise and Boolean Operators, 14 If statements, 15 Ternary Operator | `s03` |
| 16 Enums, 17 Switch Cases | `s04` |
| 18 While Loops, 19 For Loop, 20 Nested Loops, 21 Loops, 22 Incrementing and Decrementing | `s05` |
| 23 Arrays | `s06` |
| 24 Records | `s07` |
| 25 ArrayLists | `s08` |
| 26 Exceptions | `s09` (reference pool already done in foundation Task 8) |
| 27 Objects | `s10`, `s11` (question `topics` pick by section: basics/encapsulation → `s10`; constructors/static/`this` chaining → `s11`) |
| 28 UML | `s13` |
| 29 Relationships | `s12`, `s13` |
| 30 Inheritance, 31 Abstract Classes & Interfaces | `s14` |
| 32 Lambda Expressions | `lambdas` |
| 33 Streams | `streams` |
| 34 Javadoc | `javadoc` |

The Web mapping is in spec §4.

## Writer prompt (template for tasks C1, C3, C4, C5)

Fill in the angle-bracket values and dispatch with `agent: general`, `model: <model>` and variant `max`:

```
You are writing exam practice questions for a Danish computer-science student.
Repository: /home/alex/Documents/Coding Projects/School/Sem1/school-exam-simulator

Read, in order:
1. The note: /home/alex/Documents/Obsidian Vault/Computer Science/Semester 1/<vaultPath>
2. src/data/pools/builders.ts (the only API you may use) and the reference pool
   src/data/pools/java/26-exceptions.ts (copy its style).
3. src/data/pools/notes-manifest.ts, entry <noteId>: minimum <N>, sections <list>.

Write src/data/pools/<group>/<file>.ts exporting `pool: NotePool` for noteId <noteId>,
topics <topicIds>. Requirements:
- At least <N> questions. Cover every listed section. Use at least 4 builder types,
  including typed code, output prediction and bug finding where the note has code.
- Every text is { en, da }. Write natural Danish; keep code and keywords in English.
- Distractors come from real misconceptions; exactly one defensible answer for single.
- Every typed Java/JavaScript question has codeCheck with a harness that asserts
  behaviour (assert / throw on wrong result), using {{answer}}.
- New slugs only; do not touch other files except adding one import line to
  src/data/pools/index.ts and removing <noteId> from POOL_ALLOWLIST.

Then run and fix until all pass:
  npx vitest --run tests/data/note-coverage.test.ts tests/data/danish-completeness.test.ts
  npm run check:code
  npm run typecheck
Report: file path, question count by type, sections covered, and any doubts.
```

## Reviewer prompt (template for task C7)

```
Review src/data/pools/<group>/<file>.ts against the note <vaultPath>. You may edit only
that file. Fix or replace: questions with more than one defensible answer, wrong facts,
shallow or duplicate questions, implausible distractors, unnatural or untranslated
Danish, explanations that don't explain. Keep IDs of questions you only reword; give a
new slug to any question whose answer or options change. Re-run the same three
commands as the writer. Report what you changed and why, in a short list.
```

---

### Task C1: Java pools (33 notes; 26 is already done)

- [ ] **Step 1:** Dispatch one writer per note from the manifest (`courseId: 'pro1'`), all in parallel, using the writer prompt and the model rule.
- [ ] **Step 2:** As each writer reports, run `npm test -- --run && npm run check:code` in the main session. Send failures back to the same subagent session with the failing output.
- [ ] **Step 3:** Commit in batches by topic: `content: PRO1 pools for <topic>`.

### Task C2: Template families

**Files:** `src/data/generators/java/*.ts`, `src/data/generators/web/*.ts`, `scripts/check-generators.ts`, `tests/data/generators.test.ts`, `package.json` (`"check:generators"`)

Each family is a `QuestionGenerator` with ID `<course>.gen.<family>@1`, a `noteId` and `topics`. Its `build(seed, instanceId)` uses `rngFromSeed(seed)`, writes `{ en, da }` text, and attaches `verify: { language, code, expectedOutput }` metadata on the instance (stored on the generator result and never rendered).

- **Java families:**

  | Family | Note |
  |---|---|
  | `int-arith` | 06 |
  | `casting` | 07 |
  | `inc-dec` | 22 |
  | `string-methods` | 13 |
  | `string-equality` | 09 |
  | `ternary-boolean` | 11/15 |
  | `switch-fallthrough` | 17 |
  | `loop-trace` | 18/19 |
  | `nested-count` | 20 |
  | `array-index` | 23 |
  | `arraylist-ops` | 25 |
  | `exception-flow` | 26 |
  | `dispatch` | 30 |

- **Web families:**

  | Family | Note |
  |---|---|
  | `specificity` | css.03 |
  | `units` | css.04 |
  | `box-size` | css.05 |
  | `grid-span` | css.11 |
  | `media-match` | css.15 |
  | `flex-grow` | css.10 |
  | `js-equality` | js.06 |
  | `typeof` | js.05 |
  | `array-methods` | js.09 |
  | `scope-hoist` | js.12 |
  | `js-strings` | js.14 |
  | `math-round` | js.15 |
  | `json-roundtrip` | js.20 |
  | `bubbling` | js.23 |
  | `event-loop` | js.26/29 |
  | `regex-match` | js.19 |

- `tests/data/generators.test.ts`: for 200 seeds per family:
  - the build succeeds
  - IDs start with the instance ID
  - options are unique and number at least 3
  - Danish is complete
  - `gradeQuestion(q, key)` gives full points
- `scripts/check-generators.ts`: for 25 seeds per family, run `verify.code` (javac/java or node) and compare stdout with `verify.expectedOutput`, which must match the keyed option.

- [ ] **Step 1:** Write `generators.test.ts` and `check-generators.ts` in the main session. Expected: FAIL (no families).
- [ ] **Step 2:** Dispatch one subagent per family, in parallel, with the family row, the note path, the `QuestionGenerator` interface from `src/core/exams/generators.ts`, and the two commands above as the done-check.
- [ ] **Step 3:** Register each family in its note's `NotePool.generatorIds`.
- [ ] **Step 4:** Run `npm test -- --run && npm run check:generators`. Expected: PASS. Then run `npm run fingerprints`.
- [ ] **Step 5:** Commit: `content: Java and Web template families`.

### Task C3: Nine more UML case specs

- [ ] **Step 1:** Dispatch 3 subagents with 3 specs each. Each spec follows the existing `specs` entries in `src/data/pro1/mock-cases.ts`: a new domain, classes, relations of every kind across the set, Danish titles, and an operation (`filter`/`count`/`find`).

  Suggested domains, not required:

  | | | |
  |---|---|---|
  | library loans | cinema bookings | hospital ward |
  | school timetable | food delivery | gym memberships |
  | parking garage | music festival | recycling station |

- [ ] **Step 2:** Run `npm test -- --run tests/data/drawn-exams.test.ts && npm run check:code`. Each typed loop compiles and passes the behaviour harness. Then run `npm run fingerprints`.
- [ ] **Step 3:** Commit: `content: twelve PRO1 UML cases`.

### Task C4: Web pools (78 notes minus 5 overview files = 73)

- [ ] **Step 1:** Same as C1, with `courseId: 'web1'` and the Web mapping. Dispatch in three waves (HTML, CSS, JavaScript), each wave in parallel.
- [ ] **Step 2:** Use the same verification and feedback loop as C1.
- [ ] **Step 3:** Commit per wave: `content: WEB1 <area> pools`.

### Task C5: Danish answers for existing banks

- [ ] **Step 1:** Dispatch one subagent per file:
  - `src/data/pro1/{foundations,control-and-data,objects-and-relationships,optional-practice,practice-variants,mock-cases}.ts`
  - `src/data/web1/{reconstructed-exam,additional-mock-questions,generated-mock-exam builders in generate-web1-mock.ts}`

  Each adds `labelDa`, `columnsDa` and `explanationDa` without changing any English text, ID or key. For `reconstructed-exam.ts`, the task statement adds: "Display-only translation. Do not change English, order, IDs or answers."
- [ ] **Step 2:** Run `npm test -- --run`. The fingerprint and reconstructed-fixture tests must stay green, and the Danish completeness test must lose those files from its failure list.
- [ ] **Step 3:** Commit: `content: Danish answers for existing PRO1 and WEB1 questions`.

### Task C6: Tag existing questions and verify mock fill

- [ ] **Step 1:** In the main session, map every existing bank question that is still drawable to a `noteId` and `noteSection` (the table in `src/data/registrations.ts`).
- [ ] **Step 2:** Extend `drawn-exams.test.ts` to assert that each mock page's eligible pool is at least 3× its count.
- [ ] **Step 3:** Run `npm test -- --run`. Expected: PASS.
- [ ] **Step 4:** Commit: `content: tag existing questions to notes`.

### Task C7: Cross-model review of every pool

- [ ] **Step 1:** After each pool lands, dispatch the reviewer prompt on the opposite model, all in parallel.
- [ ] **Step 2:** In the main session, read each reviewer's change list, spot-check 3 random questions per pool against the note, and run the full gate.
- [ ] **Step 3:** Commit: `content: reviewed pools for <area>`.

### Task C8: Final gate and release

- [ ] **Step 1:** `POOL_ALLOWLIST` is empty. Delete the constant and its use in the test.
- [ ] **Step 2:** Run:

  ```
  npm test -- --run && npm run test:browser && npm run lint && npm run typecheck && npm run check:code && npm run check:generators && git diff --check && VITE_BASE_PATH=/school-exam-simulator/ npm run build
  ```

  Expected: all pass.
- [ ] **Step 3:** Push. After the Pages run, do the live Chromium check:
  - 5 drills on random topics show no repeats across two starts.
  - Both mocks differ across retries.
  - The Danish appears under answers.
  - There are no console errors.

## Release stages

1. After foundation Task 9: engine, theme, answer boxes, Exceptions reference pool.
2. After C1 + C2 (Java) + C3 + C5 (PRO1 files): PRO1 complete.
3. After C4 + C2 (Web) + C5 (WEB1 files) + C6: WEB1 complete.
4. After C7 + C8: reviewed and gated.

Each stage pushes and runs the live check.
