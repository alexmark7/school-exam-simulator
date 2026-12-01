# School Exam Simulator design

## Intent

Build a local-first browser application for practising school exams. The application will use one course-independent assessment engine. WEB1 is the first complete course because a 12-page, 40-question reconstructed exam and an interactive prototype are available. The user should be able to practise the reconstructed exam, inspect performance after submission, and add later courses through validated data imports.

The application is educational practice software. It will identify reconstructed, repaired, and generated material clearly, preserve uncertainty from the source photographs, and label scoring as unofficial.

## Goals

- Provide a course-first landing screen with course-scoped exams, topic practice entry points, progress, attempt history, and an import/add-course workflow.
- Implement all 12 WEB1 pages and 40 identifiable questions in their reconstructed order.
- Preserve shared source material above the relevant page questions.
- Implement the requested interaction families as real reusable interactions, including single-select, multi-select, matrices, matching, categorisation, code completion, code annotation, visual layout choices, and visual browser-output completion.
- Keep course manifests, topics, blueprints, question banks, rendering, grading, attempt persistence, results, and generation concerns separate.
- Demonstrate data-only extensibility with a clearly synthetic Java bank and a non-programming text/matrix fixture.
- Persist in-progress attempts locally and store submitted snapshots so later content edits do not alter historical results.
- Provide schema validation, import/export documentation, automated domain tests, and browser-level checks for the primary exam flow.

## Non-goals for the first release

- Authentic PRO1 content, syllabus claims, or a Java compiler/runtime.
- Copying the WISEflow brand or creating an official-looking exam environment.
- Uploading private course notes, screenshots, or unapproved source material to GitHub.
- Executing imported question code in the browser or on the host.
- Building every hypothetical future interaction before a real course requires it.
- Generating a new WEB1 exam from notes before the available note coverage has been analyzed and referenced.

## Anti-goals

- A generic multiple-choice quiz that discards the reconstructed interaction variety.
- Course-specific conditionals in the shared engine.
- Positional answer keys that break when options are shuffled.
- Guessing cropped source material while presenting the guess as an observed fact.
- Mixing attempts, topics, or exams between courses.

## Approaches considered

### React and TypeScript

Use Vite, React, and TypeScript with a typed domain model and a registry of question renderers and graders. This has the clearest component boundaries for the exam lifecycle, page navigation, import flows, visual interactions, and result views. Vitest can exercise pure grading and persistence logic, while Playwright can exercise browser interactions.

### Vanilla TypeScript

Use Vite and typed DOM modules without a UI framework. This minimizes dependencies and stays close to the supplied prototype, but complex screens and interactive state would require more hand-written DOM lifecycle code.

### Continue the standalone HTML prototype

Extend the existing one-file prototype. This would be the fastest route to a WEB1 demo, but its positional question data, global state, and WEB1 assumptions would make the requested course registry, import validation, attempt snapshots, and test coverage harder to maintain.

### Selected approach

React and TypeScript are selected because the application is a multi-screen, stateful product with many reusable interaction components. The prototype and JSON will be treated as source material for migration and validation, rather than as the application architecture.

## Constraints and source handling

- The active school folder is `/home/alex/Documents/Coding Projects/School/Sem1`, confirmed by the existing `PRO1` course and neighbouring semester projects. The new project will be its direct child at `/home/alex/Documents/Coding Projects/School/Sem1/school-exam-simulator`.
- The new project will have its own Git repository. Existing school projects will not be moved, rewritten, or staged.
- The supplied handoff and WEB1 reference package will be copied into a local `reference/` area only after checking the repository ignore policy. Private notes and screenshots will remain outside tracked files by default.
- The tracked WEB1 data will contain the reconstructed exam only if the user confirms that the reconstructed content is approved for upload. The application will otherwise load the full local bank from an ignored `data/local/` import path while tracking synthetic fixtures and schema examples.
- The source gaps and provisional repairs will be represented in provenance metadata and surfaced in review results.
- WEB1 notes are available in `/home/alex/Documents/Web Notes Research Archive/2026-11-09-before-simplification/` and related dated session/topic files. The first release will include a traceable generated WEB1 mock exam based on the delegated note-analysis reports. It will label generated questions separately from reconstructed and repaired material and will record archive-version uncertainty in the coverage report.

## Domain architecture

The project will use these course-independent concepts.

- `Course` identifies a subject, topic taxonomy, supported languages, blueprint IDs, and available exam IDs.
- `Topic` belongs to one course and is referenced by stable topic IDs.
- `QuestionBank` identifies a versioned course import and contains stable question IDs.
- `ExamBlueprint` defines course-specific duration, page structure, question selection, language, and scoring defaults.
- `Exam` is an immutable assembled exam snapshot with pages and shared materials.
- `ExamPage` contains a title, shared materials, and page-local questions.
- `Question` stores stable IDs, type, prompt, materials, provenance, topics, difficulty, options or slots, and a grading rule.
- `Attempt` stores course and exam identifiers, an exam snapshot, answers, elapsed time, flags, status, and result data.

Question types are registered by generic type ID. The initial registry will cover single select, multi select, matrix, matching, categorisation, code completion, code annotation, visual choice, and visual completion. Each renderer receives a question, answer value, and exam-mode context. Each grader receives a question and submitted answer and returns points, maximum points, accepted-answer details, and an explanation. No renderer or grader will inspect a course ID.

Stable option, tile, category, row, and slot IDs will be used in answer values and grading rules. Choice order may be shuffled from the data model without changing grading. Structured visual layouts and browser-output tiles will be data objects rendered by React, with no arbitrary imported HTML inserted into the application.

## Course and import model

The application will register built-in course manifests for WEB1 and synthetic Java. It will expose import validation for course manifests, blueprints, banks, and exams. Imported material will be checked for schema version, stable IDs, course consistency, supported question types, unique references, and valid grading rules before it enters the registry.

WEB1 will have three distinguishable content layers where needed. The reconstructed record preserves the supplied source wording and visible choices. Repaired practice variants carry explicit repair metadata and separate IDs. The initial generated mock is notes-backed, traceable to the analyzed archive, and separate from the reconstructed and repaired records.

The synthetic Java bank will use generic code rendering with `language: "java"`, a different short blueprint, and questions that reuse existing single-select, code interpretation, and matrix types. It will be clearly marked as synthetic demonstration content. A separate text/matrix fixture will be used in tests to prove course isolation and renderer independence.

## Exam lifecycle and screens

The landing screen selects a course before showing available actions. An empty course shows an honest empty state. Starting an exam creates an attempt from a versioned exam snapshot. The exam screen shows page-local numbering, shared materials, progress, elapsed time, page and question status, flag-for-review controls, previous/next navigation, and an overview.

Answers are stored by stable question ID and persisted in local storage through a versioned repository. The current attempt is restored after refresh. Submission presents unanswered and partly answered questions for confirmation. Exam mode never displays correctness, answer keys, hints, or feedback before submission.

Results show total points, fully correct count, topic breakdown, each original prompt, the submitted answer, accepted answer or answers, provenance note, concise explanation, and helpful code or visual outcome details. Matrix and matching rows can receive partial credit. Single-select, multi-select, and code-completion items use configurable item scoring. Unresolved source rows are explicitly ungraded and excluded from the denominator. Retrying creates a fresh attempt and preserves the previous submitted attempt.

Topic practice and generation entry points will be represented in the course model. Topic practice will select a filtered exam from the current course and use the course's own blueprint and scoring. The initial generated WEB1 mock will consume the validated note coverage map and blueprint without changing the exam engine. A future course generator will use the same import contract.

## WEB1 content and accuracy decisions

- The original reconstructed ordering and 12-page grouping are retained.
- Page 1 Q1 has a reconstructed prompt because the original prompt is missing.
- Page 1 Q2 normalizes malformed visible markup and labels the mailto description as inferred.
- Page 1 Q5 includes a repaired closing `</tr>` tile and allows repeated table tags.
- Page 4 Q1 and Q3 retain structured visual alternatives with provenance notes for cropped options.
- Page 4 Q5 has a repaired variant that represents CSS Grid auto-placement accurately when the original visible options have no valid answer.
- Page 5 Q1 leaves the first-name row ungraded because its constraints are cropped.
- Page 5 Q2 records the missing form method as an assumption for the usable practice variant.
- Page 5 Q3 is a repaired multi-select because the visible textarea is not required and therefore permits an empty value as well as sufficiently long content.
- Page 6 Q3 records the Lighthouse generic-link-text category as version-sensitive in its explanation.
- Page 12 Q5 explains that `catch` handles rejected promises while HTTP error statuses require an explicit `response.ok` check.

These decisions will be encoded as question provenance and explanations, not hidden in renderer logic.

## Note coverage findings

The delegated analysis covered the following source batches.

- HTML, CSS, and accessibility notes in `2026-11-09-before-simplification`, with direct coverage of semantics, links, tables, forms, validation, selectors, cascade, box model, Grid, media queries, responsive design, skip links, keyboard focus, ARIA, contrast, and audits.
- JavaScript notes in `2026-11-09-before-simplification/JavaScript`, with direct coverage of variables, scope, functions, events, DOM, JSON, Fetch, promises, arrays, objects, Web Storage, application state, and persistence.
- WEB1 session and topic references in the dated `2026-11-09` archive, including sessions 01, 05, 06, 08, 09, and 11 and the WEB1 test-exam topic note.

The archive contains multiple dated snapshots. The `2026-11-09` topic/session material is preferred when a revised counterpart exists. The `before-simplification` files remain useful for additional examples and are referenced with their snapshot path. The official exam format, duration, question count, grading weights, and full syllabus are not established by the notes, so the simulator will keep those values in the blueprint and label the generated exam as a practice construction.

## Validation and testing

- Pure grading tests will cover every initial question type, partial matrix/matching credit, ungraded rows, accepted nesting permutations, repeated-use tiles, one-to-one matching, and stable-ID shuffling.
- Schema tests will cover valid imports, malformed course IDs, duplicate IDs, unsupported types, and cross-course references.
- Persistence tests will cover create, update, refresh restoration, submitted snapshots, retries, and course isolation.
- Browser tests will cover course selection, starting WEB1, navigating pages, drag-and-drop plus keyboard placement, answer persistence, overview status, submission, result feedback, and synthetic Java switching.
- Browser checks will verify no pre-submission correctness leakage and accessible labels/focus behavior for interactive controls.
- Author-side educational checks will independently solve the reconstructed answer keys and run pure JavaScript examples where relevant. Browser-dependent behavior will be tested in an actual browser when available.

## VS Code and repository deliverables

The repository will include a README, `.gitignore`, `.vscode/settings.json`, tasks, launch configuration where practical, schema documentation, local import instructions, synthetic demo data, and an architecture/source-gaps report. Meaningful commits will separate scaffold, schema/domain, question content, renderers, lifecycle and persistence, results/imports, and tests. The final handoff will report the absolute path, branch, latest commit, Git status, GitHub URL and push status, exact VS Code command, run/test commands, and any blocked setup step.

The private GitHub repository will be created and pushed only after confirming the authenticated account, repository ownership, and whether the reconstructed WEB1 content is approved for upload. The local application will remain usable if remote setup is blocked.

## Builder calls

Unless a later review identifies a material issue, the builder may choose exact component names, CSS tokens, local-storage key formats, and the minimal dependency versions. The builder must preserve the architectural boundaries, provenance rules, course isolation, and testing commitments above.
