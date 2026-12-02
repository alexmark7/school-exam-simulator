# Random variety, full note coverage, blue theme

Date: 2026-12-02. Status: draft for approval.

## Intent

The learner retries drills and mocks to prepare for the PRO1 (Java) and WEB1 (HTML, CSS, JavaScript) exams. Today every retry shows the same or nearly the same questions. Most of their notes have few or no questions, and many exercises are shallow. They want:

1. Random variety in every topic drill and mock: a new selection on every start and retry.
2. Large question pools that test every part of their notes, using many exercise types.
3. A blue theme instead of green.
4. Answer boxes that are fully clickable, with a thick outline when selected.
5. Danish translations of the answers, not only the prompts.

## Goals

- Every note in `/home/alex/Documents/Obsidian Vault/Computer Science/Semester 1/` (34 Java, 78 Web) has its own question pool. Every main section (H2 heading) of a note is tested by at least one question.
- Two content sources (the learner chose "both"):
  - **Hand-written pools** for every note.
  - **Templates** that produce new questions with fresh values for notes where you calculate or trace.
- Topic drills and mocks draw a random, balanced selection for every attempt. Answer options are shuffled.
- Each question, answer option, matching tile, category, matrix row and matrix column has English and Danish text.
- Blue theme. Clickable answer boxes with a thick selected outline and a check mark.

## Non-goals

- No compiling or running learner code in the browser. Typed answers are compared with accepted snippets.
- No change to the WEB1 reconstructed exam's questions, order, materials or answers. It stays a fixed copy of the real exam. Only its colors and answer boxes change with the rest of the app.
- No course import, accounts or server.
- No change to the advisory 60-minute target for full mocks.

## Anti-goals

These would count as failure even if the code works:

- Shallow filler, such as "What is X?" with obvious distractors, or wrong options that are never plausible.
- Pools that technically differ but repeat the same fact under new wording.
- A random mock whose topic balance or difficulty differs noticeably from attempt to attempt.
- Old attempts that change, fail to load, or regrade differently.
- Danish that is machine-literal or leaves English in the answers.

## Constraints from the existing project

- An `Exam` stores question IDs, and questions are resolved from the course's banks (`src/core/exams/exam-selection.ts`). Snapshots are frozen JSON (`src/core/attempts/attempt-snapshot.ts`).
- Every question ID that ever shipped stays registered, so stored attempts still resolve.
- `src/data/generate-web1-mock.ts` already makes a full WEB1 mock from a seed (`generateWeb1Mock(seed)`) with a seeded RNG (`hashString`, `createRng`). The app currently ships one fixed seed. Reuse this RNG for all randomness.
- `src/data/pro1/mock-cases.ts` already builds UML case pages from a small spec (`buildCase`). There are three specs today.
- The PRO1 mock focuses on sessions 5–14 and excludes streams and lambdas. Streams, lambdas and Javadoc appear only in drills.
- Attempts persist in `localStorage` with a memory fallback. Grading, history, answers, flags and resume position are kept separately for each course.
- The engine stays course-independent. Renderers and graders never branch on course or topic IDs.

## Approaches considered

- **A. Hand-written only.** Large authored pools. Best control over quality and Danish, but the pool is finite and becomes recognisable.
- **B. Templates only.** Unlimited variety, but it can't test concepts such as accessibility, UX, UML relationships or design choices, and the Danish is stiffer.
- **C. Both (chosen by the learner).** Hand-written pools for every note, plus templates for the notes where you calculate or trace. Templates add unlimited fresh values, and the hand-written pools cover concepts.

## Design

### 1. Content model

- Each question gets a `noteId` (stable slug of its source note, for example `java.26-exceptions`, `web.css.05-box-model`) and keeps the course `topics`.
- Add Danish fields to the schema, validator and types: `labelDa` on `Option`, `MatrixRow`, `MatchingTile`, `Category` and `VisualChoiceOption`, plus `columnsDa` on `MatrixQuestion`. `promptDa` already exists. `explanationDa` is added and shown in review.
- Pool size scales with the note:

  | Note size (words) | Minimum questions |
  |---|---|
  | Under 200 | 6 |
  | 200–1,500 | 12 |
  | Over 1,500 | 20 |

  Template families count toward the minimum as one question each.
- Mix of types: each note with 12 or more questions uses at least 4 different interaction types. Code-heavy notes include typed code, output prediction and bug finding. The available types are:
  - single choice
  - multiple choice
  - true/false grid (matrix)
  - matching (including code block → role)
  - sorting into groups (categorisation)
  - typed code
  - token code completion
  - code annotation (pointing at lines)
  - output prediction (single choice or typed)
  - spot-the-bug (annotation or single choice)
  - visual layout choice
  - UML case questions
- Question types that already exist are reused. No new renderer is required. Output prediction and spot-the-bug are authoring patterns built on existing types.
- Typed code grading generalises the current Java token comparison to JavaScript, CSS and HTML: tokens are compared and string literals stay exact. Every typed question lists accepted alternatives.

### 2. Templates

- A template is a function `(rng) => Question`. It returns a complete question with English and Danish text, and it computes the correct answer from the values it generated.
- Instance IDs are `<templateId>~<seed>`. The template ID is registered so that history and filters can group instances.
- Java template families (at minimum):
  - integer and floating arithmetic, `/` and `%`
  - casting and widening/narrowing
  - pre/post increment
  - String methods (`substring`, `indexOf`, `charAt`, `length`, `equals` vs `==`)
  - ternary and relational/boolean expressions
  - switch fall-through
  - while/for loop traces and nested-loop counts
  - array indexing and out-of-bounds
  - ArrayList operation sequences
  - try/catch/finally flow with a random throw point
  - overriding and dynamic dispatch output
- Web template families (at minimum):
  - selector specificity comparison
  - unit calculation (`em`, `rem`, `%`, `vw`)
  - box-model total size (content-box vs border-box)
  - grid placement and spans
  - which media query applies at a width
  - flex distribution basics
  - JS equality and coercion
  - `typeof`
  - array method results
  - scope and hoisting traces
  - string methods
  - `Math` rounding
  - `JSON.stringify`/`parse` results
  - event bubbling order
  - promise, `setTimeout` and microtask order
  - regex match results
- Each template is tested with many seeds. The test checks that the computed answer is correct by running the code: `javac`/`java` in a test helper for Java, and Node for JS. The test also checks that there are no duplicate options and that every Danish field is filled in.

### 3. Compact snapshots (builder's call, to fit browser storage)

Embedding every question in full would take about 80–100 KB per mock. Browser storage (~5 MB, shared by both courses) would then fill after about 50 mocks. History is never trimmed, so snapshots stay compact:

- **Hand-written questions** are stored by ID, plus an `order` map that records the shuffled order of options, tiles, rows and columns. They are resolved from the banks as today. Rule: once a question has shipped, changing its answer, options or meaning requires a new ID. The old ID stays registered, so old attempts never change. A test compares shipped question content with a committed fingerprint file and fails if a registered ID changes meaning.
- **Template and scenario instances** are stored by reference as `{ generatorId, seed }`. They are rebuilt when an attempt loads. Generator IDs carry a version (`…@1`). Once a version has shipped, it is frozen, and a fix ships as a new version while the old one stays registered. The fingerprint test also covers each generator's output for fixed seeds. Embedding instances in full was rejected: a mock would grow by about 30 KB, and storage would fill after about 100 mocks.
- Page materials produced by a scenario, such as a UML diagram, are stored inline on the drawn page (1–3 KB).
- Resolution builds generated instances, then reads the banks. Snapshots stored before this change keep working unchanged.
- The snapshot records its `seed`.
- A storage test checks that 300 drills plus 100 mocks per course fit within 4 MB.

### 4. Selection

A shared `drawExam(blueprint, pools, seed, recentIds)` builds every randomised exam.

- **Blueprint**: an ordered list of pages, each with a title, a question count, a topic/note weighting and a type quota (for example, page "Exceptions": 4 questions; at least 1 typed code and 1 output/flow, at most 2 single choice).
- **Draw**: weighted sampling without replacement. Template instances count toward the quotas. Notes are spread across the page, so the questions aren't all from one note.
- **Recently seen**: questions in the learner's last 2 submitted attempts of the same exam are avoided while the pool allows.
- **Topic drills**: the learner picks topics (and can expand to individual notes). Each drill draws 10 questions by default, with a choice of 5, 10 or 20, spread across the chosen notes.
- **PRO1 mock** (builder's call; "prioritise 5–14" means most weight, not excluding the basics): 40 questions across 12 pages.

  | Page | Covers | Questions |
  |---|---|---|
  | 1 | Sessions 1–4: basics, types/operators/strings, conditions, switch/enums | 4 |
  | 2–8 | One page each for sessions 5–11 | 3–4 each |
  | 9 | Sessions 12–14: relationships, UML and inheritance/abstract/interfaces | 4 |
  | 10–12 | 3 different UML cases from a pool of at least 12 case specs | 4 each, including the typed loop |

  Page sizes add up to 28 for pages 1–9, as today.
- **WEB1 generated mock**: 40 questions across the same 12 exam pages. Each page draws from every note mapped to that exam topic. A fresh `generateWeb1Mock` seed contributes its scenario items. Mapping (builder's call):

  | Exam topic | Notes |
  |---|---|
  | HTML fundamentals | HTML 03 Setup and File Organization, 04 Basics, 05 Document Structure, 06 Validation, 07 Text and Semantics, 08 Lists, 09 Links, 10 Images, 11 Tables, 12 Document Structuring |
  | CSS fundamentals | CSS 01 Basics, 02 Selectors, 03 Cascade and Specificity, 04 Units, 05 Box Model, 06 Display, 07 Colors, 08 Typography, 12 Positioning, 13 Stacking Context, 14 Custom Properties, 22 Transitions and Animations |
  | Responsive design | CSS 10 Flexbox, 15 Media Queries, 16 Responsive Web Design, 20 Navigation Bar |
  | CSS Grid | CSS 11 Grid |
  | Forms and validation | HTML 17 Forms, 18 Form Controls, 19 Form Validation, 20 Form Submission; CSS 21 Form Styling |
  | Accessibility | HTML 13 Web Accessibility, 14 Accessible Links and Images, 15 Keyboard and Focus, 16 Skip Links, 21 ARIA, 22 Accessibility Audits; CSS 09 Color Contrast |
  | JS variables and scope | JS 03 Basics, 04 Variables, 05 Data Types, 06 Equality, 07 Conditionals, 11 Loops, 12 Scope, 13 Null and Undefined, 14 Strings, 15 Numbers and Math |
  | JS functions | JS 08 Functions, 09 Arrays, 10 Objects, 17 Recursion |
  | DOM manipulation | JS 21 Browser APIs Overview, 22 DOM |
  | Events | JS 23 Events |
  | JSON | JS 20 JSON, 25 Web Storage API |
  | Fetch | JS 24 HTTP Basics, 26 Promises, 27 async and await, 28 Fetch API, 30 Consuming Web APIs |

- **Drill-only Web notes**: HTML 01 Web Infrastructure, 02 Request Lifecycle, 23 GitHub Pages; JS 01 Introduction, 02 Developer Tools, 16 Debugging, 18 Dates, 19 Regular Expressions, 29 Timing Functions; CSS 17 Web Design Introduction, 18 UX and UI, 19 Wireframes and Prototypes, 23 Design Systems, 24 Heuristic Evaluation, 25 Usability Testing. Overview notes (`HTML.md`, `CSS.md`, `JavaScript.md`, `Web.md`, `Java.md`) are indexes, not pools.
- **WEB1 reconstructed exam**: questions, order, materials and answers stay unchanged, and it is not randomised. Danish translations are added under its answer options for display only (builder's call; the learner asked for Danish answers everywhere). The English text stays exactly as authored.

### 5. Retry

- After submitting a randomised exam, the results screen offers:
  - **New questions** (primary): a fresh draw.
  - **Repeat these questions**: a clean attempt with the same snapshot.
- The reconstructed exam keeps its single **Retry this exam** button.
- The `practiceGroup` rotation added in `5822e63` is replaced by random drawing. Its authored variant questions become part of the pools. Old attempts that use it still load.

### 6. Look and answer boxes

- Replace the green palette in `src/app/styles.css` with a blue palette defined once as CSS custom properties. Correct/incorrect review colors stay green/red, so blue never means "correct".
- Single choice, multiple choice, visual choice and matrix cells: the whole box is the `<label>`, so a click anywhere selects. The selected box gets a 3px blue outline, a tinted background and a check mark. A visible focus ring is kept for keyboard users. Native inputs stay in place for accessibility.
- Danish text appears in smaller muted type under each English answer, tile, category, row and column. The same layout is used in exam and review.

### 7. Quality process

- Content is written from the notes subject by subject: Java sessions, HTML, CSS and JavaScript. Each subject file lists its notes and the H2 sections covered.
- An automated coverage report fails the tests if any of the following is true:
  - a note is below its minimum
  - a note has too few types
  - a Danish field is missing
  - a typed Java or JS answer doesn't compile or run
  - a template fails its seed sweep
- After automated checks, a review pass reads every pool against its note. It removes shallow or duplicate questions and checks that distractors are plausible.

### 8. Shared pools (proposal; the learner hasn't answered yet)

- Drills and mocks draw from the same pool for each note. Nothing is reserved for mocks only.
- The "recently seen" window covers the learner's whole course history, both drills and mocks, not just one exam. Mocks therefore prefer questions that weren't seen lately anywhere.
- Template questions get fresh values every time.

### 9. Delegation (decided by the learner)

- Smaller individual tasks go to cheaper subagents on max effort, from the CommandCode provider:
  - `commandcode/z-ai/glm-5.3-flash#max`
  - `commandcode/deepseek/deepseek-v4.1-flash#max`
- Such tasks include:
  - writing one note's pool
  - writing one template family
  - translating one bank's answers into Danish
  - adding the Danish answers to the reconstructed exam
  - reviewing one pool against its note
- Any number of these subagents may run in parallel.
- Each delegated task gets self-contained instructions with:
  - the note path
  - the target file
  - the builder API and an example
  - the pool minimum and type mix
  - the Danish requirement
  - the command that validates its output
- The main session keeps engine, schema, selection, snapshot and UI changes. It also reviews and merges every delegated file.
- Writing and review are split between the two models: a pool written by one model is reviewed by the other.

## Decided by the learner

- Approach C: hand-written pools and templates.
- The WEB1 reconstructed exam stays fixed.
- Blue theme, fully clickable answer boxes with a thick selected outline, Danish under each answer.
- Every drill and every mock other than the reconstructed one is randomised.
- Cheap CommandCode subagents (GLM-5.3-Flash and DeepSeek V4.1 Flash, max effort) handle the small individual tasks, as many as needed.

## Builder's calls (marked as proposals)

- Pool minimums, type quotas, drill size and the "last 2 attempts" window.
- PRO1 mock page layout (section 4).
- Which notes feed each WEB1 exam page; Web notes outside the 12 exam topics are drill-only.
- Compact snapshots and the fingerprint rule for shipped question IDs (section 3).
- Display-only Danish answers on the reconstructed exam.
- Shared pools for drills and mocks (section 8), pending the learner's answer.
- Retry offers both **New questions** and **Repeat these questions**.
- The exact blue palette and spacing.
- File layout for the new content (one data file per note group) and how authoring is split across helpers.
- The order of delivery. Suggested order:
  1. engine, snapshot and selection changes
  2. theme and answer boxes
  3. templates
  4. Java pools
  5. Web pools

  Ship after each stage, so the learner gets improvements early.

## Verification

- Unit tests for the following:
  - drawing (quotas, weighting, recently-seen, determinism per seed)
  - compact snapshots (old and new attempts load and grade the same; storage budget; fingerprint check)
  - Danish completeness
  - typed-code grading for all languages
- Seed sweeps for every template.
- Compile and run checks for every typed Java and JS answer and its alternatives.
- Browser tests:
  - two starts of the same drill and two mock retries give different questions
  - **Repeat these questions** gives the same questions
  - the reconstructed exam is unchanged
  - clicking anywhere in an answer box selects it, and the outline is visible
  - Danish shows under answers
  - no horizontal overflow on a phone
  - refresh keeps answers and position
- Live check on GitHub Pages after each stage.
