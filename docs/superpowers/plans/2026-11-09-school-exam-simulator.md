# School Exam Simulator Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local-first, course-independent React and TypeScript exam simulator with the complete reconstructed WEB1 experience, seeded random question variations, notes-backed topic expansion, functional topic practice, synthetic Java extensibility, validated imports, persistence, grading, and browser-tested interactions.

**Architecture:** Vite hosts a React application. Typed course, exam, question, attempt, grading, and import contracts live in `src/domain`. Course content is registered through manifests and versioned data modules. A renderer and grader registry maps stable question-type IDs to reusable components and pure grading functions. The UI layer consumes immutable exam snapshots and a storage repository without inspecting course IDs.

**Tech Stack:** Vite, React, TypeScript, Zod, Vitest, React Testing Library, `@testing-library/user-event`, Playwright, PrismJS, ESLint, and Prettier.

**Spec:** `docs/superpowers/specs/2026-11-09-school-exam-simulator-design.md`

## Global Constraints

- The project lives at `/home/alex/Documents/Coding Projects/School/Sem1/school-exam-simulator` as a standalone Git repository on `main`.
- WEB1 is the first complete course. Synthetic Java and non-programming fixtures must be clearly labelled and must not be presented as authentic exams.
- Reconstructed, repaired, and generated questions use separate provenance metadata and stable IDs.
- The 12 WEB1 pages and 40 identifiable questions remain in reconstructed order in reconstructed-exam mode.
- Exam mode cannot reveal answer keys, correctness, hints, or feedback before submission.
- Imported code is rendered as data and is never executed by the application.
- Original screenshots, private notes, credentials, `.env` files, dependency directories, build output, and personal attempt exports are ignored by default.
- The reconstructed WEB1 data is approved for tracked files and a private GitHub repository. Original screenshots and private notes remain local unless separately approved.
- Generated WEB1 practice may vary scenario values, option order, distractors, code parameters, and visual arrangements through a seeded generator. Every generated item records its seed, source note references, topic, learning objective, and generated provenance so a learner can reproduce an attempt and the educational review can verify it.
- Current Chromium is the browser-test target. Keyboard and click/select fallbacks are required for drag interactions, with touch-friendly controls where practical.
- No AI service, backend, Java runtime, or paid API is required for ordinary practice.

## Review Focus

- **Stable answer IDs under option shuffling.** Test that shuffled options and tiles still grade the same answer. Owns Task 3.
- **Ambiguous and ungraded reconstruction rows.** Test that missing first-name constraints and other unresolved items are visible and excluded from the score denominator. Owns Task 3.
- **Interaction parity across pointer, keyboard, replacement, and removal.** Test matching, categorisation, code slots, and visual completion through accessible controls as well as drag events. Owns Task 5.
- **Attempt snapshot isolation.** Test that editing a bank after submission does not change historical results and that courses cannot read each other’s attempts. Owns Task 4.
- **No pre-submission leakage.** Test the exam DOM and accessibility tree before submission for answer-key text, correctness classes, and feedback. Owns Task 6.

---

### Task 1: Repository scaffold and project documentation

**Files:**

- Create: `package.json`, `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts`, `index.html`
- Create: `.gitignore`, `.editorconfig`, `.vscode/settings.json`, `.vscode/tasks.json`, `.vscode/launch.json`
- Create: `README.md`, `docs/architecture.md`, `docs/import-format.md`, `docs/source-gaps-and-assumptions.md`
- Create: `data/demo/synthetic-java-bank.json`, `data/demo/text-matrix-fixture.json`
- Create: `data/local/.gitkeep`, `reference/web1/.gitkeep`, `reports/coverage-manifest.json`, `reports/knowledge-cache.md`
- Create: `src/main.tsx`, `src/app/App.tsx`, `src/app/styles.css`
- Test: `tests/smoke/app-start.test.tsx`

**Interfaces:**

- Consumes: approved design and implementation plan.
- Produces: runnable Vite React TypeScript project, documented commands, ignored local import paths, and a smoke-test entry point.

- [ ] **Step 1: Write the project configuration and empty app smoke test.**

  The smoke test must render the application shell and assert that the page title and empty course registry state are present. Configure scripts for `dev`, `build`, `preview`, `test`, `test:watch`, `test:browser`, `lint`, `format`, `validate:data`, and `typecheck`.

- [ ] **Step 2: Run the smoke test before the implementation exists.**

  Run `npm test -- --run tests/smoke/app-start.test.tsx`.

  Expected: the test fails because the application shell and registry are not implemented.

- [ ] **Step 3: Implement the minimal Vite and React shell.**

  Add the root render, global styles, strict TypeScript settings, lint/format configuration, VS Code tasks, and a README with exact installation, development, build, test, browser-test, import, and VS Code commands. Include local URL `http://localhost:5173`.

- [ ] **Step 4: Run the smoke test, typecheck, and build.**

  Run `npm test -- --run tests/smoke/app-start.test.tsx`, `npm run typecheck`, and `npm run build`.

  Expected: all commands pass.

- [ ] **Step 5: Copy the approved source package without moving it.**

  Copy `AGENT_HANDOFF.md`, `WEB1_Test_Exam_Consolidated.md`, `WEB1_Interactive_Practice_Exam.html`, and `web1_exam_data.json` into `reference/web1/source/`. Keep source filenames and contents intact. Add the package paths and approval scope to `reports/coverage-manifest.json`.

- [ ] **Step 6: Inspect the staged file list and commit the scaffold.**

  Run `git diff --check`, `git status --short`, and `git diff --stat`. Stage only the scaffold, documentation, demo fixtures, source references, and reports. Commit with `git commit -m "chore: scaffold exam simulator"`.

### Task 2: Domain contracts, registry, and import validation

**Files:**

- Create: `src/domain/types.ts`, `src/domain/question-types.ts`, `src/domain/registry.ts`
- Create: `src/domain/schema.ts`, `src/domain/validate-import.ts`, `src/domain/course-registry.ts`
- Create: `src/data/demo-courses.ts`, `src/data/loaders.ts`
- Test: `tests/domain/schema.test.ts`, `tests/domain/registry.test.ts`, `tests/domain/import-validation.test.ts`

**Interfaces:**

- Consumes: Task 1 project shell and demo fixture files.
- Produces: `Course`, `Topic`, `QuestionBank`, `ExamBlueprint`, `Exam`, `ExamPage`, `Material`, `Question`, `AnswerValue`, `Attempt`, `GradingRule`, `ImportBundle`, `QuestionRenderer`, and `QuestionGrader` types. Expose `registerCourse(course)`, `getCourse(courseId)`, `getExam(courseId, examId)`, `validateImport(bundle)`, `registerRenderer(type, renderer)`, and `registerGrader(type, grader)`.

- [ ] **Step 1: Write schema tests for valid and invalid bundles.**

  Cover a valid course with a short non-WEB1 blueprint, a Java code material, stable question IDs, and a matrix question. Reject duplicate IDs, unknown topic IDs, cross-course questions, unsupported question types, missing grading rules, invalid provenance, and malformed exam page references.

- [ ] **Step 2: Run the schema tests and confirm they fail.**

  Run `npm test -- --run tests/domain/schema.test.ts tests/domain/import-validation.test.ts`.

  Expected: FAIL because the domain contracts and validator do not yet exist.

- [ ] **Step 3: Implement versioned TypeScript contracts and Zod schemas.**

  Use stable string IDs and discriminated unions for question payloads. Keep language values open strings. Represent structured diagrams, layout cells, browser-output tiles, code slots, annotation targets, and category containers as serializable data. Keep expected answers and accepted alternatives in grading rules.

- [ ] **Step 4: Implement registry and import validation.**

  `validateImport` returns a structured report with errors and warnings. It must verify course ownership for every topic, question, blueprint, exam, and attempt reference. Built-in course registration must be data-driven and must not branch on course IDs inside rendering or grading.

- [ ] **Step 5: Make the demo fixtures load through the same registry.**

  Register the synthetic Java bank and text/matrix fixture. Assert in tests that Java uses its own topics, blueprint length, duration, language, and scoring configuration.

- [ ] **Step 6: Run tests and commit the domain layer.**

  Run `npm test -- --run tests/domain`, `npm run typecheck`, and `npm run validate:data`. Commit with `git commit -m "feat: add versioned course and question contracts"`.

### Task 3: WEB1 migration, generated mock data, and educational coverage

**Files:**

- Create: `src/data/web1/course.ts`, `src/data/web1/reconstructed-exam.ts`, `src/data/web1/repaired-exam.ts`, `src/data/web1/generated-mock-exam.ts`
- Create: `src/data/web1/topics.ts`, `src/data/web1/answer-key-notes.ts`
- Create: `src/data/migrate-legacy-web1.ts`, `src/data/generate-web1-mock.ts`
- Create: `reports/web1-content-review.md`, `reports/web1-note-analysis.md`
- Modify: `reports/coverage-manifest.json`, `reports/knowledge-cache.md`
- Test: `tests/data/web1-content.test.ts`, `tests/data/web1-accuracy.test.ts`, `tests/data/web1-generation.test.ts`

**Interfaces:**

- Consumes: Task 2 domain contracts, copied reference package, and compact note-analysis reports from the HTML/CSS and JavaScript source batches.
- Produces: registered WEB1 course, reconstructed 12-page 40-question exam, repaired variants with provenance, and a complete generated WEB1 mock exam when note coverage is available.

- [ ] **Step 1: Write coverage and content-count tests before migration.**

  Assert 12 pages with question counts `[5, 5, 1, 5, 5, 3, 2, 2, 3, 1, 3, 5]`, 40 identifiable reconstructed questions, stable IDs, shared materials on the correct pages, and source values `reconstructed`, `repaired`, or `generated` as appropriate.

- [ ] **Step 2: Write educational accuracy tests for all provisional answer keys.**

  Assert the known WEB1 outcomes, including semantic elements, relative URLs, CSS cascade and box width, media-query precedence at 400px, CSS Grid spanning and auto-placement repair, form validation, scope, const reassignment, nested function output, DOM visual output, event toggling, JSON indexing, and `catch` plus the `response.ok` explanation. Assert the nesting grader accepts all valid permutations of `<b>`, `<i>`, and `<u>`.

- [ ] **Step 3: Migrate the supplied legacy JSON to the stable schema.**

  Preserve page order, shared code, visual layout geometry, tile appearance metadata, source notes, cropped-option warnings, and answer explanations. Use stable IDs for every option, row, tile, category, and slot. Keep the original reconstruction separately from repaired variants.

- [ ] **Step 4: Add the WEB1 manifest and reconstructed content.**

  Define topics for HTML fundamentals, CSS fundamentals, responsive design, grid, forms, accessibility, variables/scope, functions, DOM, events, JSON, and Fetch. Register the reconstructed exam with the 12-page blueprint. Do not claim missing notes or uncropped official wording.

- [ ] **Step 5: Build the initial generated WEB1 mock exam from the note map.**

  Use the delegated note reports and `reports/coverage-manifest.json` as source references. Generate new scenarios and distractors across the same 12-page structure, include topics in the notes that are absent from the reconstructed sample where suitable, group questions around shared materials, and label every question `generated`. Store source references and learning objectives separately from learner-visible prompts. Add seeded variation factories so repeated practice can change supported values, option order, distractors, code parameters, and visual arrangements while preserving reproducibility for tests and attempt review.

- [ ] **Step 6: Add tests for shuffle-safe grading and unresolved rows.**

  Shuffle option objects and prove expected IDs still grade correctly. Assert unresolved rows show a source note, receive no points, and do not reduce the maximum score.

- [ ] **Step 7: Run content tests, inspect report coverage, and commit.**

  Run `npm test -- --run tests/data`, `npm run validate:data`, and `git diff --check`. Commit with `git commit -m "feat: add WEB1 reconstructed and generated exams"`.

### Task 4: Grading, attempt state, persistence, and history

**Files:**

- Create: `src/core/grading/grader.ts`, `src/core/grading/built-in-graders.ts`, `src/core/grading/result-types.ts`
- Create: `src/core/attempts/attempt-service.ts`, `src/core/attempts/attempt-repository.ts`, `src/core/attempts/storage.ts`, `src/core/attempts/attempt-snapshot.ts`
- Create: `src/core/exams/exam-selection.ts`, `src/core/exams/topic-practice.ts`
- Test: `tests/core/grading.test.ts`, `tests/core/attempt-service.test.ts`, `tests/core/persistence.test.ts`, `tests/core/exam-selection.test.ts`

**Interfaces:**

- Consumes: Task 2 domain types, Task 3 WEB1 and demo exams.
- Produces: `gradeExam(exam, answers)`, `gradeQuestion(question, answer)`, `createAttempt(exam)`, `saveAttempt(attempt)`, `restoreAttempt(courseId)`, `submitAttempt(attempt)`, `retryAttempt(attempt)`, `listAttemptSummaries(courseId)`, and `selectTopicPractice(exam, topicIds)`.

- [ ] **Step 1: Write grader tests for every question family.**

  Test exact single select, exact multi-select, per-row matrices, one-to-one matching, reusable matching, categorisation, code slots with accepted alternatives, code annotation, visual choices, visual completion, partial credit, ungraded rows, unanswered values, and configurable maximum points. Wrong multi-select options must not receive positive credit unless the rule explicitly allows it.

- [ ] **Step 2: Implement pure graders and result summaries.**

  Return per-question points, maximum points, fully-correct status, topic totals, accepted answers, submitted answer descriptions, explanations, and provenance. Keep grading independent of React and course IDs.

- [ ] **Step 3: Write attempt lifecycle tests.**

  Assert attempts include an immutable exam snapshot and version, preserve stable answers, track flags and elapsed time, submit once, retry with a clean answer map, and retain old submitted attempts. Assert topic practice selects only the requested course topics and uses that course’s blueprint and scoring. Assert seeded generated exams reproduce the same item IDs and prompts for the same seed and produce a changed but valid variation for a different seed.

- [ ] **Step 4: Implement versioned local persistence.**

  Store current and submitted attempts under versioned keys. Handle malformed local storage by returning an empty state with a recoverable warning. Never combine records across course IDs. Keep personal exports out of the tracked repository.

- [ ] **Step 5: Run core tests and commit.**

  Run `npm test -- --run tests/core`, `npm run typecheck`, and `npm run build`. Commit with `git commit -m "feat: add grading and persistent attempts"`.

### Task 5: Reusable question renderers and interaction components

**Files:**

- Create: `src/components/questions/QuestionRenderer.tsx`, `src/components/questions/renderer-registry.ts`
- Create: `src/components/questions/SingleSelectQuestion.tsx`, `MultiSelectQuestion.tsx`, `MatrixQuestion.tsx`
- Create: `src/components/questions/MatchingQuestion.tsx`, `CategorisationQuestion.tsx`, `CodeCompletionQuestion.tsx`, `CodeAnnotationQuestion.tsx`
- Create: `src/components/questions/VisualChoiceQuestion.tsx`, `VisualCompletionQuestion.tsx`, `src/components/questions/CodeBlock.tsx`
- Create: `src/components/questions/drag-state.ts`, `src/components/questions/answer-controls.tsx`
- Create: `src/components/results/AnswerReview.tsx`
- Modify: `src/app/styles.css`
- Test: `tests/components/questions.test.tsx`, `tests/components/drag-interactions.test.tsx`, `tests/components/visual-questions.test.tsx`

**Interfaces:**

- Consumes: Task 2 renderer registry and Task 4 answer/grading types.
- Produces: renderer components that accept `question`, `answer`, `onChange`, `mode`, and optional `feedback` props. Every drag-capable component also exposes select-then-place and keyboard placement.

- [ ] **Step 1: Write renderer tests in strict exam mode.**

  Assert stable labels and question prompts, radio and checkbox behavior, independent matrix rows, code materials with language labels, and absence of feedback or accepted answers before submission.

- [ ] **Step 2: Implement single-select, multi-select, and matrix renderers.**

  Use stable option IDs, visible answer letters where configured, accessible fieldsets, row labels, keyboard navigation, and no answer-key order assumptions.

- [ ] **Step 3: Write drag interaction tests.**

  Cover native drag start/drop, click-select then click-place, keyboard activation, replacement of an occupied slot, removal of an answer, reusable tiles, one-to-one tile movement, category return to the bank, and alternate valid nesting orders.

- [ ] **Step 4: Implement matching and categorisation.**

  Render fragments beside labeled drop zones and a tile bank. Implement native drag events plus explicit buttons for selection, placement, and clearing. Honour `allowReuse` and `oneToOne` configuration from the question data.

- [ ] **Step 5: Implement code completion, nesting, annotation, and code rendering.**

  Render code as text data with PrismJS language grammars. Inline slots preserve whitespace, delimiters, and indentation. Annotation targets render clear fragment labels or highlight anchors and use the same stable-ID tile model.

- [ ] **Step 6: Implement visual layout and browser-output renderers.**

  Render grid geometries as structured CSS grids with spans and empty cells. Render before/after browser previews with visible text, size, and color tiles. Keep the after preview unexecuted until results.

- [ ] **Step 7: Run component tests, accessibility checks, and commit.**

  Run `npm test -- --run tests/components`, `npm run typecheck`, and `npm run build`. Commit with `git commit -m "feat: add reusable interactive question renderers"`.

### Task 6: Exam application screens and lifecycle UI

**Files:**

- Create: `src/app/routes/AppRouter.tsx`, `src/app/state/app-store.ts`
- Create: `src/app/screens/LandingScreen.tsx`, `CourseDashboard.tsx`, `ExamScreen.tsx`, `ExamOverview.tsx`, `ResultsScreen.tsx`, `ImportScreen.tsx`, `AttemptHistoryScreen.tsx`
- Create: `src/app/components/CourseSelector.tsx`, `ExamHeader.tsx`, `PageNavigator.tsx`, `QuestionStatus.tsx`, `SubmissionDialog.tsx`, `ProgressSummary.tsx`
- Modify: `src/app/App.tsx`, `src/app/styles.css`
- Test: `tests/app/navigation.test.tsx`, `tests/app/exam-flow.test.tsx`, `tests/app/course-isolation.test.tsx`

**Interfaces:**

- Consumes: Task 2 registry, Task 4 attempt service, Task 5 renderer registry, and registered WEB1/demo courses.
- Produces: working course-first UI with reconstructed exam, generated mock, topic practice, review history, honest empty states, import entry point, page-local numbering, overview, timing, flags, submission confirmation, and results.

- [ ] **Step 1: Write navigation and course-isolation tests.**

  Assert the user selects a course before an exam, WEB1 shows its own exams, synthetic Java uses a shorter different blueprint, empty course content remains empty, and changing course never displays another course’s topics or attempts.

- [ ] **Step 2: Implement landing and course dashboard.**

  Show reconstructed test, generated mock, topic practice, past attempts, course progress, overall progress, and import/add-course actions. Mark synthetic Java explicitly and show unavailable states where no content is registered.

- [ ] **Step 3: Write and implement the exam flow.**

  Start an attempt from an immutable exam snapshot. Render page counter, shared materials, local question numbering, previous/next, overview, elapsed time, optional countdown, flags, and unanswered/partly answered/completed statuses. Restore the current attempt after refresh.

- [ ] **Step 4: Implement strict submission and results.**

  Submission confirmation lists unanswered and partly answered items. Results use Task 4 summaries and show points, fully correct count, topic breakdown, provenance, original prompt, submitted answer, accepted answer, explanation, and visual/code outcome where useful. Add retry and history actions.

- [ ] **Step 5: Run app tests and commit.**

  Run `npm test -- --run tests/app`, `npm run typecheck`, and `npm run build`. Commit with `git commit -m "feat: add course and exam application flow"`.

### Task 7: Browser import, data validation CLI, and documentation

**Files:**

- Create: `src/app/import/import-file.ts`, `src/app/import/import-review.tsx`
- Create: `scripts/validate-data.ts`, `scripts/generate-coverage-report.ts`
- Modify: `package.json`, `README.md`, `docs/import-format.md`, `docs/architecture.md`
- Test: `tests/import/import-file.test.ts`, `tests/import/cli-validation.test.ts`

**Interfaces:**

- Consumes: Task 2 validator and Task 6 import screen.
- Produces: user-facing JSON file picker, import preview with errors/warnings, validated in-memory registration, and CLI validation commands.

- [ ] **Step 1: Write import tests.**

  Test valid synthetic Java import, invalid cross-course topic, duplicate stable ID, unsupported question type, malformed JSON, and rejected content without mutating the current registry.

- [ ] **Step 2: Implement browser import and review.**

  Read JSON files locally, show a structured validation report, require explicit import action after a clean validation, and keep imports in the current browser session unless the user exports them. Never upload files.

- [ ] **Step 3: Implement CLI validation and coverage report.**

  `npm run validate:data -- data/demo/synthetic-java-bank.json` must exit zero. Invalid data must exit non-zero with stable error paths. Generate a coverage manifest that lists every analyzed source file and report status.

- [ ] **Step 4: Update import and architecture documentation.**

  Document the Course, Topic, QuestionBank, ExamBlueprint, Exam, ExamPage, Question, Attempt, renderer, grader, provenance, import, scoring, and Java/PRO1 walkthrough. State that actual PRO1 content is not included.

- [ ] **Step 5: Run tests and commit.**

  Run `npm test -- --run tests/import`, `npm run validate:data`, and `npm run build`. Commit with `git commit -m "feat: add validated course imports"`.

### Task 8: Browser verification, review, and GitHub delivery

**Files:**

- Create: `playwright.config.ts`, `tests/browser/web1.spec.ts`, `tests/browser/import-and-java.spec.ts`
- Create: `reports/browser-verification.md`, `reports/educational-review.md`
- Modify: `.gitignore`, `README.md`, `docs/source-gaps-and-assumptions.md`

**Interfaces:**

- Consumes: all previous tasks and approved tracked content.
- Produces: verified browser flow, educational accuracy report, final source-gap report, private GitHub repository, and final clean status report.

- [ ] **Step 1: Write browser tests for the primary learner journey.**

  Cover course selection, starting WEB1 reconstructed exam, navigating all pages, native drag and keyboard placement, local restoration after reload, page/question status, submission warning, strict pre-submission state, result explanations, retry, topic practice, and synthetic Java switching.

- [ ] **Step 2: Run browser tests and fix failures.**

  Run `npm run dev -- --host 127.0.0.1` in the background and `npm run test:browser`. Capture screenshots only as local verification artifacts if needed. Record unsupported browser behaviors rather than claiming them verified.

- [ ] **Step 3: Perform educational review.**

  Independently solve every reconstructed and generated question. Compare answer keys, explanations, accepted alternatives, partial-credit behavior, and source provenance against the consolidated reconstruction and note reports. Record any unresolved uncertainty in `reports/educational-review.md`.

- [ ] **Step 4: Run the complete verification gate.**

  Run `npm run lint`, `npm run typecheck`, `npm test -- --run`, `npm run build`, `npm run validate:data`, and `npm run test:browser`. Run `git diff --check` and inspect `git status --short`.

- [ ] **Step 5: Commit verification and documentation.**

  Commit with `git commit -m "test: verify exam simulator flows"`.

- [ ] **Step 6: Create the private GitHub repository and push approved content.**

  Confirm `gh auth status` still identifies `alexmark7`, verify no existing `origin`, run `gh repo create alexmark7/school-exam-simulator --private --source=. --remote=origin --push`, then verify repository URL, private visibility, remote, branch, and upstream. Do not stage ignored local notes, screenshots, `.env`, or attempt data.

- [ ] **Step 7: Provide final handoff details.**

  Report the absolute project path, GitHub URL, branch, latest commit, Git status, push status, `code` command, run/test commands, architecture documents, import instructions, course-addition walkthrough, source gaps, educational assumptions, and any tests or browser behaviors that remain unverified.
