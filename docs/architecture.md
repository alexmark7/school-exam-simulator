# Architecture

School Exam Simulator uses one course-independent assessment engine. Vite serves the React application and TypeScript provides the contracts shared by content, rendering, grading, and persistence.

## Boundaries

- `src/domain` defines serializable contracts for courses, topics, question banks, blueprints, exams, pages, materials, questions, grading rules, answers, and attempts. Schemas validate imported JSON before registration.
- `src/data` contains versioned course manifests and demo fixtures. Course modules describe content and blueprints without adding conditions to shared UI or grading code.
- `src/components/questions` maps stable question-type IDs to renderers. Renderers receive a question, answer, mode, and optional feedback. They do not inspect course IDs.
- `src/core/grading` maps the same question-type IDs to pure graders. Graders return points, maximum points, accepted-answer details, explanations, and provenance without depending on React.
- `src/core/attempts` creates immutable exam snapshots, tracks answer values by stable question ID, persists in-progress attempts, and stores submitted results separately.
- `src/app` owns navigation, screens, local state, and the course-first user experience. It consumes domain and core interfaces rather than encoding course content.
- `src/app/import` reads local JSON files, presents validation issues, and calls the registry only after explicit confirmation of a valid bundle. Existing course IDs are rejected before registry mutation.

## Data flow

1. A built-in or imported course bundle is validated against the versioned schema.
2. The import review keeps the parsed bundle in memory until the learner confirms registration. The registry rejects an existing course ID and otherwise stores course-scoped topics, banks, blueprints, and exams for the current browser session.
3. Starting an exam creates an immutable snapshot for the attempt.
4. Question renderers write serializable answers keyed by stable question IDs.
5. Submission passes the snapshot and answers to pure graders.
6. The attempt repository stores the submitted snapshot and result so later content edits cannot change history.

Imported code is displayed as text or structured data. It is never evaluated by the application. Visual layouts use serializable geometry and tile metadata instead of arbitrary imported HTML.

## Course isolation

Every topic, blueprint, bank, exam, question, and attempt reference includes a course ID or resolves through a course-scoped parent. Topic practice, history, scoring, and imports filter through the selected course. A synthetic Java course can therefore use a shorter blueprint, Java materials, and different scoring defaults without changing the WEB1 engine.

## Domain walkthrough

- A `Course` owns its `Topic` taxonomy and references its available blueprints and exams.
- A `QuestionBank` stores versioned stable-ID questions. Each `Question` records its type, prompt, topics, provenance, materials, and grading rule.
- An `ExamBlueprint` describes duration, page grouping, language, and scoring defaults. An `Exam` is an assembled immutable snapshot with `ExamPage` records and shared materials.
- An `Attempt` stores the selected course and exam snapshot, answers, flags, elapsed time, status, and a submitted result snapshot.
- The renderer registry maps each question type to a React renderer. The grader registry maps the same type ID to a pure scoring function.
- Import validation checks the complete bundle before registration. Scoring is unofficial practice feedback. The browser import path reads local files and keeps registered imports in the current session.

The synthetic Java fixture follows the same data-only path as WEB1 with Java-labelled code and a short matrix exam. It demonstrates the engine's course independence and does not contain authentic PRO1 material. PRO1 content is intentionally excluded because no approved source bundle is present.

## Repository paths

Shareable demo fixtures live in `data/demo`. Private local course imports belong in the ignored `data/local` directory. Approved WEB1 source files are copied into `reference/web1/source`, while screenshots and private notes remain ignored or outside the repository. The coverage manifest in `reports/coverage-manifest.json` records source paths, approval status, and tracked copies.
