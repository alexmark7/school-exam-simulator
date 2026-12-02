# Variety Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the engine, schema, UI and quality harness for randomised drills and mocks, the blue theme, clickable answer boxes and Danish answers, so the content plan can fill the pools.

**Architecture:** Registered exams that carry a `draw` description are materialised into a concrete exam when an attempt is created. A course-independent `drawExam` picks hand-written questions from note pools and instances from versioned generators, using a seeded RNG. Snapshots store question IDs, an `order` map for shuffled options, and `{ generatorId, seed }` references, so they stay small and resolve the same way forever.

**Tech Stack:** TypeScript, React, Vite, Zod, Vitest, Playwright, Node scripts via `tsx`, and `javac`/`java` 17 for code checks.

**Spec:** `docs/superpowers/specs/2026-12-02-random-variety-design.md`

**Follow-up plan:** `docs/superpowers/plans/2026-12-02-variety-content.md` (pools, templates and translations, delegated to cheap subagents).

## Global Constraints

- **Unchanged exams:** The WEB1 reconstructed exam (`web1.reconstructed.exam`) keeps its questions, order, materials and answers, and is never randomised.
- **Durations:** Full mocks keep the advisory 60-minute target. Drills are untimed.
- **PRO1 mock scope:** 40 questions across 12 pages. Streams and lambdas are never drawn into it.
- **Old attempts:** Every question ID and generator version that ever shipped stays registered. Old attempts load and grade unchanged.
- **Engine independence:** Renderers, graders and `drawExam` never branch on course, topic or note IDs.
- **Storage:** Both courses together hold at least 300 drills plus 100 mocks per course in under 4 MB.
- **Danish text:** It is required on every question reachable from a current exam or drill: prompt, options, tiles, categories, matrix rows and columns, and explanation. Legacy-only questions are exempt.
- **Colours:** Correct and incorrect review colours stay green and red. Blue is the accent and the selection colour only.
- **Delegation:** Small isolated tasks go to `commandcode/z-ai/glm-5.3-flash` or `commandcode/deepseek/deepseek-v4.1-flash` with variant `max`. Engine, schema and UI tasks stay in the main session.

## Review Focus

1. **Small pools:** A drill of 20 on a note with only 6 questions should draw everything available, without throwing or duplicating (Task 3).
2. **Retry from an in-progress screen:** Choosing **New questions** while another attempt is in progress must show the existing "one exam at a time" conflict, not overwrite it (Task 5).
3. **Ordered options:** Options whose order carries meaning ("All of the above", numbered steps) must not shuffle when `fixedOrder` is set (Task 2).
4. **Old practice snapshots:** **New questions** on a pre-change `…:practice:…` attempt must draw a fresh drill for the same topics (Task 4).
5. **Refresh during a drawn attempt:** Refreshing restores the same questions in the same option order. It must never redraw (Task 4 and Task 9 browser test).

---

### Task 1: Shared RNG, schema and type additions

**Files:**
- Create: `src/core/random.ts`
- Modify: `src/data/generate-web1-mock.ts` (re-export `Rng`, `hashString`, `createRng` from `src/core/random.ts`), `src/domain/types.ts`, `src/domain/schema.ts`, `src/domain/validate-import.ts`
- Test: `tests/core/random.test.ts`, `tests/domain/schema.test.ts`

**Interfaces:**
- Produces:
  - `src/core/random.ts`:
    - `hashString(value: string): number`
    - `createRng(seed: number): Rng`
    - `rngFromSeed(seed: string): Rng` (that is, `createRng(hashString(seed))`)
    - `newSeed(): string` (12 base-36 chars from `crypto.getRandomValues`)
    - `Rng` keeps `next`, `int`, `pick` and `shuffle` exactly as today.
  - `types.ts` additions:
    - `Option.labelDa?`, `MatrixRow.labelDa?`, `Category.labelDa?`, `VisualChoiceOption.labelDa?` and `MatchingTile.labelDa?`, all `string`
    - `MatrixQuestion.columnsDa?: string[]`
    - On `QuestionBase`: `explanationDa?: string`, `noteId?: string`, `noteSection?: string`, `fixedOrder?: boolean`
    - On `CodeCompletionQuestion`: `codeCheck?: { language: 'java' | 'javascript'; harness: string }`. `harness` contains `{{answer}}`, may contain `{{answer:<slotId>}}` and is never rendered.
    - `QuestionOrder = { options?: string[]; rows?: string[]; columns?: number[]; fragments?: string[]; targets?: string[]; tiles?: string[]; categories?: string[]; choices?: string[]; tokens?: string[]; annotations?: string[] }`
    - `GeneratedRef = { generatorId: string; seed: string }`
    - `ExamDraw = { kind: 'blueprint'; blueprintId: string } | { kind: 'drill'; topicIds: string[]; noteIds?: string[]; size: number }`
    - On `Exam`: `draw?: ExamDraw`, `seed?: string`, `order?: Record<string, QuestionOrder>`, `generated?: GeneratedRef[]`
    - On `Topic`: `drillOnly?: boolean`
- Schema: all new fields are optional, and `.strict()` objects get them explicitly. The validator rejects an `order` entry whose IDs are not a permutation of the question's IDs. It rejects that only when the question is resolvable, and skips generated IDs.

- [ ] **Step 1: Write failing tests.**
  - `random.test.ts`: `rngFromSeed('a').int(1000)` equals the same value twice. It equals the value from the old `createRng(hashString('a'))` path imported from `generate-web1-mock`. `newSeed()` matches `/^[0-9a-z]{12}$/` and two calls differ.
  - `schema.test.ts`: an exam with `draw`, `seed`, `order` and `generated` parses. An option with `labelDa` parses. `columnsDa` parses.
- [ ] **Step 2:** Run `npm test -- --run tests/core/random.test.ts tests/domain/schema.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement the module, types and schema. Move the RNG code without changing its algorithm, so existing WEB1 seeds reproduce the same output.
- [ ] **Step 4:** Run `npm test -- --run && npm run typecheck`. Expected: all pass, including `tests/data/web1-generation.test.ts`, which is unchanged.
- [ ] **Step 5:** Commit: `feat: shared RNG and schema fields for Danish answers and drawn exams`.

### Task 2: Resolution with order maps, generators and fingerprints

**Files:**
- Create: `src/core/exams/generators.ts`, `scripts/fingerprint-content.ts`, `src/data/content-fingerprints.json`
- Modify: `src/core/exams/exam-selection.ts`, `src/domain/types.ts` (`CourseRegistration.generators?`), callers in `src/app/screens/{ExamScreen,ResultsScreen,CourseDashboard}.tsx` and `src/core/attempts/attempt-service.ts`, and `package.json` (script `"fingerprints": "tsx scripts/fingerprint-content.ts"`)
- Test: `tests/core/exam-selection.test.ts`, `tests/data/content-fingerprints.test.ts`

**Interfaces:**
- Produces:
  - `QuestionGenerator = { id: string /* includes @version */; topics: string[]; noteId?: string; typeKey: TypeKey | 'case'; build(seed: string, instanceId: string): { questions: Question[]; materials?: Material[] } }`
  - `TypeKey = Question['type'] | 'typed'`
  - `typeKeyOf(q: Question): TypeKey` (`'typed'` for code-completion with `inputMode: 'typed'`)
  - `instanceIdOf(ref: GeneratedRef): string` (returns `${generatorId}~${seed}`)
  - `buildGenerated(ref, generators: ReadonlyMap<string, QuestionGenerator>): { questions: Question[]; materials?: Material[] }`. It throws on an unknown generator or on question IDs that don't start with the instance ID.
  - `applyOrder(question: Question, order: QuestionOrder | undefined): Question` is a pure function. It returns the same object when `order` is undefined or `question.fixedOrder` is true, and it ignores an order that isn't a permutation.
  - `resolveExamQuestions(exam: Exam, source: QuestionSourceLike, generators?: ReadonlyMap<string, QuestionGenerator>): Question[]` keeps its signature for old callers. It adds generated questions from `exam.generated` and applies `exam.order[id]`. All callers pass `course.generators`.
  - `CourseRegistration.generators?: ReadonlyMap<string, QuestionGenerator>`
- Fingerprint: `fingerprintQuestion(q)` is the SHA-256 of a stable JSON string of `{ type, grading, option/row/tile/category/slot/choice IDs, columns }`. Prompts, explanations and Danish text are excluded, so wording fixes are allowed. Generator fingerprints are taken over `build(seed)` for seeds `fp1` to `fp5`.

- [ ] **Step 1: Write failing tests.**
  - `applyOrder` reorders single-select options to `['c','a','b']`. With `fixedOrder: true` it returns the original order.
  - `resolveExamQuestions` with `generated: [{ generatorId: 'g@1', seed: 's' }]` and a stub generator returns the built question with ID `g@1~s`.
  - An unknown generator throws `/unknown generator g@2/`.
  - `content-fingerprints.test.ts`: every entry in `content-fingerprints.json` resolves to a registered question or generator with an equal fingerprint. Message on failure: `Question <id> changed meaning; give the changed question a new ID`.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement. The fingerprint script writes every currently registered question and generator, sorted by ID. It keeps existing entries; an entry is removed only by hand.
- [ ] **Step 4:** Run `npm run fingerprints && npm test -- --run && npm run typecheck`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: resolve shuffled and generated questions; freeze shipped content by fingerprint`.

### Task 3: `drawExam` engine

**Files:**
- Create: `src/core/exams/draw.ts`
- Modify: `src/domain/types.ts` (add `DrawBlueprint`, `DrawPage` and `CourseRegistration.drawBlueprints?` / `notes?`)
- Test: `tests/core/draw.test.ts`

**Interfaces:**
- Consumes: Task 1 RNG, Task 2 `QuestionGenerator`, `typeKeyOf`, `instanceIdOf`
- Produces:
  - `NoteInfo = { id: string; title: string; topicIds: string[] }`
  - `DrawPage = { id: string; title: string; count: number; topicIds?: string[]; noteIds?: string[]; excludeTopicIds?: string[]; minTypes?: Partial<Record<TypeKey, number>>; maxTypes?: Partial<Record<TypeKey, number>>; scenario?: { generatorIds: string[] } }`
  - `DrawBlueprint = { id: string; pages: DrawPage[] }`
  - `DrawInput = { exam: Exam /* the registered definition */; pages: DrawPage[]; questions: readonly Question[]; generators: ReadonlyMap<string, QuestionGenerator>; seed: string; recentIds: ReadonlySet<string> }`
  - `drawExam(input: DrawInput): Exam`
  - `drillPages(topicIds: string[], noteIds: string[] | undefined, size: number, notes: NoteInfo[]): DrawPage[]` returns one page titled by the joined topic titles, with `count = size`, and minimums `{ typed: 1 }` when `size >= 10`.

Algorithm (per page, RNG `rngFromSeed(seed + ':' + page.id)`):

```
1. If page.scenario: choose generatorId with rng.pick, seed2 = seed + ':' + page.id,
   ref = { generatorId, seed: seed2 }; add ref to exam.generated; its questions fill
   the page first and its materials become page.materials.
2. Candidates:
   - pool questions whose topics/noteId match the page, minus excludeTopicIds and
     IDs already used;
   - one candidate per matching non-'case' generator (ref seed = seed + ':' +
     page.id + ':' + generatorId).
   A recent candidate is one whose ID, or whose generatorId for generated items,
   is in recentIds.
3. Satisfy minTypes: for each type in key order, take fresh candidates of that
   type in shuffled order, then recent ones.
4. Fill to count by round-robin over noteIds in shuffled order, taking one fresh
   candidate per note per round while respecting maxTypes. Then do the same pass
   with recent candidates. Stop when the page is full or candidates run out
   (never throw; a short page is allowed).
5. For every hand-written question that is not fixedOrder, store
   order[id] = shuffled IDs of its options/rows/fragments/targets/tiles/
   categories/choices/tokens/annotations (matrix columns as an index permutation).
```

Return `{ ...exam, pages: drawnPages, seed, order, generated, draw: exam.draw }`. The page `questionIds` are pool IDs plus instance question IDs.

- [ ] **Step 1: Write failing tests** using a synthetic pool (3 notes × 8 questions of mixed types and 1 generator):
  - The same seed gives a deep-equal exam. A different seed gives different `questionIds`.
  - A page with `count: 6, minTypes: { typed: 2 }` contains at least 2 typed questions.
  - No two pages share a question ID.
  - With `recentIds` holding 20 of 24 IDs, a 4-question page uses only the 4 fresh ones.
  - Notes are spread: in a 6-question page across 3 notes, each note supplies 2.
  - A drill of size 20 on an 8-question pool returns 8 questions without duplicates.
  - The order map is a permutation and is absent for `fixedOrder` questions.
  - A scenario page records one `generated` ref and inline materials.
  - `excludeTopicIds: ['streams']` never yields a streams question.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `npm test -- --run tests/core/draw.test.ts`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: seeded balanced exam drawing with recency and note spread`.

### Task 4: Attempt service materialises and retries

**Files:**
- Modify: `src/core/attempts/attempt-service.ts`, `src/core/exams/topic-practice.ts` (keep `topicPracticeExamId`, and add `parseLegacyPracticeTopics(examId): string[] | undefined`), `src/app/state/app-store.ts`
- Test: `tests/core/attempt-service.test.ts`, `tests/core/storage-budget.test.ts`

**Interfaces:**
- Consumes: `drawExam`, `drillPages`, `resolveExamQuestions(…, generators)`
- Produces:
  - `AttemptServiceOptions.newSeed?: () => string` (default `newSeed`)
  - `createAttempt(exam: Exam): Attempt`: when `exam.draw` is set and `exam.seed` is unset, it materialises with `recentIds = recentQuestionIds(courseId)`. Otherwise it behaves as today.
  - `retryAttempt(attempt: Attempt, options?: { fresh?: boolean }): Attempt`:
    - `fresh: true` with `snapshot.draw` set: re-materialise from the registered exam (blueprint) or the same drill topics, notes and size.
    - `fresh: true` on a legacy `…:practice:…` snapshot: a drill of size 10 over the parsed topics.
    - Otherwise: the same snapshot (today's behaviour).
    - The `nextTopicPractice` rotation is removed.
  - `recentQuestionIds(courseId: string): Set<string>` gathers question IDs, plus the generator IDs of `generated` refs, from the 2 newest submitted attempts of the course.
  - `createDrill(course: CourseRegistration, topicIds: string[], noteIds: string[] | undefined, size: 5 | 10 | 20): Exam`, exported from `src/core/exams/draw.ts`. It returns the definition: ID `${course.id}.drill:${sorted topicIds}[+notes]`, title `"<topic titles> · practice"`, `draw: { kind: 'drill', … }`, one placeholder page with `questionIds: []`, and the blueprint of the course's practice blueprint (or first blueprint).
  - `app-store`: `retrySubmitted(courseId, attemptId, fresh: boolean)`

- [ ] **Step 1: Write failing tests.**
  - Starting a drawn exam twice with seeds `s1`/`s2` gives different questions.
  - `retryAttempt(submitted, { fresh: true })` gives a different snapshot. `retryAttempt(submitted)` gives an equal snapshot.
  - Recency: the second fresh draw avoids the first draw's IDs when the pool allows.
  - A legacy practice snapshot retried fresh gives a drill over `pro1.s09`.
  - Restore after save returns an identical snapshot, so refresh never redraws.
  - `storage-budget.test.ts` builds 300 drills (size 10) and 100 drawn mocks per course with the real registrations and an in-memory store. It asserts that the serialised JSON of both courses is under 4,000,000 bytes.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `npm test -- --run`. Expected: PASS. Existing exact-retry tests still pass, because the default is not fresh.
- [ ] **Step 5:** Commit: `feat: materialise drawn exams on start and offer fresh or repeat retries`.

### Task 5: Dashboard drill picker and results retry buttons

**Files:**
- Modify: `src/app/screens/CourseDashboard.tsx`, `src/app/screens/ResultsScreen.tsx`, `src/app/styles.css`
- Test: `tests/app/course-dashboard.test.tsx` (create if absent, following the existing component-test setup in `tests/components`), `tests/browser/variety.spec.ts`

**Interfaces:**
- Consumes: `createDrill`, `store.startExam`, `store.retrySubmitted(courseId, id, fresh)`
- UI copy, fixed:
  - Section "Topic practice". Each topic has a checkbox `Select topic: <title>` and a disclosure "Choose notes" listing note checkboxes `Select note: <title>`.
  - A size select labelled "Questions per drill" with options 5, 10 and 20 (default 10).
  - Button "Start topic practice".
  - The muted line "Each start draws new questions from the chosen topics."
  - The practice-source select is removed. Its `practiceOnly` exams stay registered and hidden.
- Exam cards for drawn exams show "40 questions · 12 pages · new questions each attempt".
- Results for drawn snapshots show a primary button **New questions** (aria `New questions: <title>`) and a secondary **Repeat these questions**. Other snapshots keep **Retry this exam**. Both go through the existing conflict handling.

- [ ] **Step 1:** Write failing component tests:
  - Choosing a topic and size 5 then starting calls `startExam` with a drill definition of size 5.
  - The results screen of a drawn attempt shows both buttons. The reconstructed exam's results show one.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `npm test -- --run`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: note-level drill picker and new-or-repeat retry`.

### Task 6: Blue theme, clickable answer boxes, Danish rendering

**Files:**
- Modify: `src/app/styles.css` and `src/components/questions/{SingleSelect,MultiSelect,Matrix,VisualChoice,Matching,Categorisation,CodeCompletion,CodeAnnotation,VisualCompletion}Question.tsx`
- Modify: `src/components/questions/answer-controls.tsx` (add `Bilingual`), `src/app/screens/ResultsScreen.tsx` (`explanationDa`)
- Test: `tests/components/answer-boxes.test.tsx`, `tests/app/theme.test.ts`

**Interfaces:**
- Produces: `Bilingual({ en, da, as?: 'span' | 'div' }): JSX.Element`. It renders `<span class="bi-en">en</span>` plus `<span class="bi-da" lang="da">da</span>` when `da` is set.
- CSS custom properties on `:root`, with these values:

  | Property | Value |
  |---|---|
  | `--ink` | `#16212e` |
  | `--muted` | `#5b6878` |
  | `--bg` | `#f3f6fb` |
  | `--surface` | `#ffffff` |
  | `--border` | `#d4dce8` |
  | `--accent` | `#1f5fbf` |
  | `--accent-strong` | `#174a96` |
  | `--accent-soft` | `#e8f0fc` |
  | `--focus` | `#f0a400` |

  Correct and incorrect review colours keep their current green and red values. All old green hexes are replaced:

  ```
  #52745b #829e8a #f3f8f3 #263d31 #466453 #e6efe7 #a4b7a9 #f8faf8 #f4f6f2
  #d8e0d8 #e2e8e2 #fbfdfb #c9d7cd #7fae86 #f0f7f0 #b9c8bb
  ```
- Answer boxes:
  - In single choice, multiple choice and visual choice, the `<label class="option">` wraps the native input and the content, so a click anywhere selects.
  - `.option:has(input:checked)` gets `outline: 3px solid var(--accent)`, `background: var(--accent-soft)` and a check mark via `::after`.
  - `.option:focus-within` gets a 3px `--focus` outline.
  - Matrix cells: each `<td>` is filled by a label around its radio.
  - Review mode keeps the selected outline and adds the correct/incorrect state.
- Danish appears through `Bilingual` for:
  - options, matrix rows and `columnsDa`
  - matching fragments and targets
  - categories and tiles
  - code tokens and annotations
  - visual choices
  - `explanationDa` under the explanation in review

- [ ] **Step 1: Write failing tests.**
  - Clicking the Danish text span of option B selects option B: `onChange('b')`.
  - The selected `.option` has a `data-selected="true"` attribute, used as a styling hook alongside `:has`.
  - `Bilingual` renders `lang="da"`.
  - `theme.test.ts` reads `styles.css` and asserts that none of the old green hexes above occur, and that `--accent: #1f5fbf` is present.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `npm test -- --run && npm run lint`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: blue theme, fully clickable answer boxes, Danish answer text`.

### Task 7: Typed-code grading for JavaScript, CSS and HTML

**Files:**
- Create: `src/core/grading/code-tokens.ts`
- Modify: `src/core/grading/built-in-graders.ts` (replace `javaSlotTokens` with `codeTokens(language, code)`)
- Test: `tests/core/code-tokens.test.ts`

**Interfaces:**
- Produces: `codeTokens(language: string | undefined, code: string): string[]`.
  - Java tokenisation is unchanged.
  - `javascript` adds: template literals as one token, `===`, `!==`, `=>`, `??`, `?.`, `**`. Single and double quoted strings are normalised to double quotes when they contain no quote characters.
  - `css`: identifiers may contain `-`; numbers with units such as `1.5rem` are one token; property names and keywords are lower-cased; a trailing `;` before `}` is optional.
  - `html`: tag and attribute names are lower-cased; attribute values are normalised to double quotes; whitespace between tags is ignored.
  - Unknown languages fall back to trimmed exact comparison.

- [ ] **Step 1: Write failing tests.**
  - `JS: const x = 'a';` equals `const x="a";` but not `const x = "b";`.
  - `a===b` differs from `a==b`.
  - CSS: `color:RED;` equals `color: red`.
  - HTML: `<INPUT type='email' required>` equals `<input type="email" required>`.
  - The existing Java cases still pass.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `npm test -- --run tests/core`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: language-aware typed code grading`.

### Task 8: Pool builder API, notes manifest, coverage gate, code checks

**Files:**
- Create:
  - `src/data/pools/builders.ts`
  - `src/data/pools/types.ts`
  - `scripts/build-notes-manifest.ts`
  - `src/data/pools/notes-manifest.ts` (generated, committed)
  - `src/data/pools/index.ts`
  - `scripts/check-code-answers.ts`
  - `tests/data/note-coverage.test.ts`
  - `tests/data/danish-completeness.test.ts`
  - `src/data/pools/java/26-exceptions.ts` (reference pool)
- Modify: `package.json` (scripts `"notes:manifest"` and `"check:code": "tsx scripts/check-code-answers.ts"`)

**Interfaces:**
- Produces:
  - Manifest entries: `NoteManifestEntry = { id: string; courseId: 'pro1' | 'web1'; title: string; vaultPath: string; words: number; sections: string[] /* H2 headings */; topicIds: string[]; minimum: 6 | 12 | 20; mockEligible: boolean }`.
    - Note IDs: `java.NN-slug`, `web.html.NN-slug`, `web.css.NN-slug`, `web.js.NN-slug`.
    - `minimum` comes from words: under 200 gives 6, up to 1,500 gives 12, otherwise 20.
    - Overview notes are skipped.
    - Topic mapping: Java follows the table in the content plan. Web follows spec §4, with drill-only notes under the new WEB1 topics.
  - `NotePool = { noteId: string; questions: Question[]; generatorIds?: string[] }`
  - `poolBuilder(courseId: string, noteId: string, topicIds: string[])` returns builders. Every text argument has type `T = { en: string; da: string }`, so Danish is enforced at compile time:
    - `single`, `multi`
    - `matrix` (rows with `T`, columns `T[]`)
    - `match` (pairs of `[T | code, T]`)
    - `categorise`
    - `typed` (language, code with `{{slot}}`, expected, alternatives, `codeCheck`)
    - `tokens`
    - `annotate`
    - `output` (code plus options, a single-select whose prompt starts "What is printed/logged?")
    - `bug` (code-annotation with one buggy line target)

    Each builder takes `slug`, `section` (must be in the manifest's sections) and `explanation: T`. It returns a `Question` with ID `${courseId}.${noteId}.${slug}`, `noteId`, `noteSection`, `promptDa`, `labelDa`/`columnsDa` and `explanationDa`.
  - `allPools: NotePool[]` in `src/data/pools/index.ts`
  - `POOL_ALLOWLIST: Set<string>`: notes not yet complete. It starts with every note except `java.26-exceptions`, and the content plan empties it.
- Coverage test: for each manifest note not in the allowlist:
  - question count, counting generators, is at least `minimum`
  - at least 4 distinct type keys when `minimum >= 12`
  - every manifest section is covered by at least one question's `noteSection`
  - every `typed` question with language java or javascript has `codeCheck`
  - no two questions in a pool have identical English prompts
- Danish test: every question reachable from current exams, drills and pools has non-empty Danish for every field listed in Global Constraints. Legacy-only questions are exempt: those referenced only by old snapshots.
- `check-code-answers.ts`: for every `codeCheck`, substitute the expected answer and each accepted alternative. Java runs `javac --release 17` then `java -ea`. JavaScript runs `node --input-type=module`. A non-zero exit fails, and the output lists each failing ID.
- Reference pool `java.26-exceptions`: at least 20 questions. It folds in the three existing exception variant sets from `src/data/pro1/practice-variants.ts`, re-authored through the builder, with new IDs. The old IDs stay registered.

- [ ] **Step 1:** Write the failing coverage and Danish tests against the reference pool.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement the builders, run the manifest script against the vault, write the reference pool, and register `allPools` questions in each course's practice bank.
- [ ] **Step 4:** Run `npm run notes:manifest && npm test -- --run && npm run check:code`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: bilingual pool builders, notes manifest, coverage and code-check gates`.

### Task 9: Wire drawn exams, scenarios and ship stage 1

**Files:**
- Create: `src/data/pro1/case-generators.ts`, `src/data/web1/scenario-generators.ts`, `src/data/registrations.ts` (code-only extensions: `generators`, `drawBlueprints`, `notes`)
- Modify:
  - `src/domain/course-registry.ts`: `registerCourse(bundle, { extensions })` validates that blueprint references name existing topics, notes and generators, then attaches the extensions to the registration.
  - `src/data/pro1/course.ts`
  - `src/data/web1/course.ts`
  - `src/data/web1/topics.ts`: add drill-only topics `web1.web-foundations`, `web1.web-design-ux` and `web1.js-dates-regex-timers`, each with `drillOnly: true`.
  - `README.md`
- Test: `tests/data/drawn-exams.test.ts`, `tests/browser/variety.spec.ts`

**Interfaces:**
- PRO1 mock `pro1.mock.exam`, version 4, `draw: { kind: 'blueprint', blueprintId: 'pro1.mock.draw' }`, with pages per spec §4:
  - page 1: topics `s01`–`s04`, 4 questions
  - pages 2–8: `s05`–`s11`, 3/4/3/3/4/4/3 questions (sum 24)
  - page 9: `s12`–`s14`, 4 questions, excluding `lambdas` and `streams`
  - pages 10–12: `scenario: { generatorIds: <all pro1.case.*@1> }`
- `pro1.case.<spec>@1` wraps `buildCase(spec)` from `src/data/pro1/mock-cases.ts`. It re-IDs questions to `${instanceId}.q1`–`.q4` and returns the UML diagram as materials. The existing 3 specs become the first 3 generators; the content plan adds 9 more.
- WEB1 generated mock `web1.generated.mock.exam`, version 3, `draw: { kind: 'blueprint', blueprintId: 'web1.generated.draw' }`:
  - The 12 pages keep their current titles and question counts.
  - Each page has `topicIds: [<its exam topic>]`.
  - Each page has `scenario: { generatorIds: ['web1.scenario.page-NN@1'] }`. That generator returns the questions and materials of `generateWeb1Mock(seed).exam.pages[NN-1]`, re-IDed to `${instanceId}.qNN`.
  - Pool items fill the rest of each page up to the count. Until the Web pools land, the existing generated bank questions are tagged with their topic, so the page fills.
- Existing PRO1 and WEB1 bank questions get `noteId` tags (a mapping table in `registrations.ts`) and join the pools. They count toward minimums only after they gain Danish answers (content plan).
- `drawn-exams.test.ts`:
  - 50 seeds of each mock yield 40 questions with the page counts above.
  - PRO1 never contains `lambdas` or `streams` topics.
  - The 3 case pages always differ.
  - Every drawn question grades its own key to full points.
  - The reconstructed exam is deep-equal to its committed fixture.
- Browser `variety.spec.ts`, at Pixel 7 and 1280×800:
  - Two drill starts on PRO1 Exceptions, and two **New questions** retries of each mock, differ.
  - **Repeat these questions** is identical.
  - Refresh keeps questions, option order and answers.
  - Clicking the Danish line of an option selects it, and the outline is visible: computed `outline-width` is `3px`.
  - No horizontal overflow.
  - The reconstructed exam shows **Retry this exam** only.

- [ ] **Step 1:** Write the failing data and browser tests.
- [ ] **Step 2:** Run `npm test -- --run tests/data/drawn-exams.test.ts && npm run test:browser -- tests/browser/variety.spec.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement the wiring and update the README (drills, retry choices, typed answers checked against accepted snippets).
- [ ] **Step 4:** Run the full gate:

  ```
  npm test -- --run && npm run test:browser && npm run lint && npm run typecheck && npm run check:code && git diff --check && VITE_BASE_PATH=/school-exam-simulator/ npm run build
  ```

  Expected: all pass.
- [ ] **Step 5:** Commit `feat: randomised PRO1 and WEB1 mocks with UML and scenario generators` and push. Wait for the Pages run, then check the live site in Chromium (Pixel 7):
  - A drill differs across two starts, and the mock differs across two retries.
  - Answer boxes are blue with a 3px outline.
  - There are no console errors and no 4xx asset responses.
