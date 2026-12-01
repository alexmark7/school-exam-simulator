# School exam simulator: agent handoff (v3)

**Project scope:** a reusable multi-subject school assessment platform. WEB1 is the initial course and reference exam, not the identity or limit of the application. Java/PRO1 is a planned next course; other school modules must be addable without rebuilding the core engine. A browser-based local UI is acceptable; the subjects being assessed are not restricted to web development.

## 0. Mandatory project setup: school folder, Git, GitHub and VS Code

Before implementing the simulator, set up a standalone, version-controlled project inside my existing school folder on my local computer. I want to be able to inspect the complete source code, changes and commit history locally in VS Code and remotely on GitHub.

### 0.1 Locate the correct school folder

- Inspect the local workspace and identify my existing school/VIA folder. The project must be a direct child of the existing school folder, alongside course folders such as WEB1 and PRO1, not inside either course folder.
- If several plausible folders exist, the folder is inaccessible, or its location cannot be established confidently, ask me for the exact path before creating anything. Do not invent a path or silently create a second school folder. Do not assume the reference package's extraction directory is the intended project location.
- Create a dedicated project directory named `school-exam-simulator` inside the confirmed location. Reuse an existing general simulator project if appropriate, after checking its contents and Git status. If an earlier WEB1-specific project or remote already exists, inspect it and propose a safe migration preserving history; ask before moving or renaming it. Do not create duplicate implementations. Do not overwrite or move unrelated school files.
- Check whether the destination is inside an existing Git repository (`git rev-parse --show-toplevel`). Do not accidentally initialise the entire school folder or commit its contents. If there is a parent repository, ask before choosing a nested repository, submodule or another agreed arrangement. The default objective is a standalone project repository.

### 0.2 Create the local Git repository

- Check that Git is installed and inspect any existing repository, branches, remotes and uncommitted changes. Preserve existing work. For a new standalone project, initialise Git with `git init -b main` from the project directory only.
- Create a meaningful `README.md`, stack-appropriate `.gitignore`, and an `.env.example` only if environment variables are needed. Ignore real `.env` files, API keys, credentials, dependency folders, build outputs, caches, personal attempt data and local/private course source materials. Never commit secrets, personal identifiers from exam screenshots, or unrelated school work.
- Keep the handoff and reference materials organised locally. Copy rather than move the originals. Before staging or pushing course materials, confirm which reconstructed exam content, original screenshots and notes I am permitted and willing to upload. Default to keeping original screenshots, private notes and unapproved exam data outside tracked files. Provide a documented local import path and a small original synthetic demo question bank if restricted materials must stay local. Keep my full reconstructed exam usable locally.
- Create an initial commit for the project scaffold and subsequent meaningful commits for the question schema, interactive question components, navigation/state, grading, question generation and tests as work progresses. Inspect diffs and staged files before each commit. Do not use blanket staging of an unreviewed directory. Do not rewrite history, force-push or discard existing changes.
- Respect the existing Git author configuration; if absent, ask me which identity to use rather than inventing one.

### 0.3 Create and connect a GitHub repository

- Use a **private** GitHub repository named `school-exam-simulator` by default, in my confirmed personal account or chosen organisation. Check available GitHub CLI/connector access, authentication (`gh auth status` if available), existing remotes and whether the intended repository already exists.
- Ask me before publishing or pushing if the account, ownership, repository visibility or permission to upload course content is uncertain. Never make the repository public without my explicit approval. If authentication is required, ask me to authenticate using the normal GitHub flow; never request passwords or tokens in chat or store credentials in the repository.
- Once the destination and upload scope are confirmed, create the private remote if it does not exist, connect it as `origin` if no conflicting remote exists, and push the local `main` branch with upstream tracking. For example, on a fresh repository with reviewed commits and authenticated GitHub CLI: `gh repo create school-exam-simulator --private --source=. --remote=origin --push`. If using an existing repository, inspect it and reconcile safely rather than overwriting it. Do not change an existing remote without approval.
- Verify the repository URL, visibility, remote configuration, current branch and successful push. If remote setup is blocked, continue with the local project and Git commits and report the exact blocker and the commands I can use to finish connecting it. Do not claim a remote was created or pushed unless verified.

### 0.4 Make it ready for VS Code

- Keep the entire project in a single openable directory. Add useful `.vscode/` workspace settings, tasks and launch configuration where appropriate to the chosen stack; avoid machine-specific absolute paths and forced extensions. Include format/lint and test commands if supported.
- Document prerequisites, dependency installation, local development server, production build, tests, question-bank import and how to add new exams. Provide exact working commands for the selected stack and a local URL when applicable. Do not introduce a backend, container stack or AI service solely for tooling convenience.
- If VS Code's `code` command is installed, open the project directory with `code .` from the repository root when the environment permits GUI access. Otherwise provide the exact `cd` and `code .` commands and the folder path for File > Open Folder. Ensure Git changes are visible in VS Code's Source Control view.

Suggested layout (adapt to the chosen stack):

```text
<existing-school-folder>/
├── WEB1/                # existing course folder, unchanged
├── PRO1/                # existing course folder, if present, unchanged
└── school-exam-simulator/
    ├── .git/
    ├── .gitignore
    ├── .vscode/
    ├── README.md
    ├── AGENT_HANDOFF.md
    ├── src/
    │   ├── core/         # exam lifecycle, grading, persistence
    │   ├── components/   # reusable question renderers
    │   ├── courses/      # course registration and configuration
    │   └── app/          # navigation and screens
    ├── data/
    │   ├── schema/       # versioned import contracts
    │   ├── demo/         # shareable synthetic fixtures
    │   └── local/        # private imports, ignored by Git
    │       ├── web1/
    │       └── pro1/     # future course, no invented syllabus
    ├── reference/        # local sources, ignored unless approved
    │   └── web1/
    └── tests/
```

At handover, provide the actual absolute project path, the GitHub repository URL (if created), branch name, latest commit, push status, exact VS Code opening command, run/test commands, and any unresolved setup steps. Git and GitHub setup are part of the task, not optional suggestions. Do not stop at scaffolding; continue with the full simulator requirements below.

## 1. Your task

Act as a senior software engineer and educational assessment designer. Build or extend a reusable, interactive school exam simulator supporting multiple courses and assessment styles. Implement WEB1 first using the reconstructed VIA WEB1 practice exam in Appendix A and supplied WEB1 materials. Design for Java/PRO1 and additional courses without assuming that their topics, exam formats, length or grading match WEB1. Do not build a second application per course. Java/PRO1 content beyond synthetic test fixtures is out of scope until I supply the relevant materials or request it.

The purpose is to practise outside the original WISEflow exam environment, identify gaps in my knowledge, and generate new exams that feel like the original. I want to learn the concepts, not memorise one set of answers.

Do not turn this into a generic multiple-choice quiz or a static study guide. The variety of interactions, shared code examples, visual questions and page structure is a core requirement.

## 2. Reference materials and priorities

- Appendix A contains the reconstructed original exam: 40 identifiable questions across 12 pages, transcribed from 51 photographs. It is not an official exam copy. Some text and answer options were cropped; these gaps are explicitly marked.
- `reference/web1/web1_exam_data.json` (or the same file at the package root), if supplied, contains a machine-readable version and provisional answer keys prepared for the practice simulator. It includes some repairs to ambiguous and incomplete items. Review and validate it rather than treating it as authoritative.
- `reference/web1/WEB1_Interactive_Practice_Exam.html` (or the same file at the package root), if supplied, is an existing standalone prototype. You may reuse or improve it after inspecting its implementation.
- Use my supplied WEB1 notes as the primary scope for new questions. No WEB1 notes are embedded in this handoff. Do not claim to have read notes that I have not supplied.
- If I supply original screenshots, use them to resolve uncertainties. Preserve the original transcription independently from any corrected practice variant.

Read all available materials before designing the question bank. Keep original/reconstructed questions, repaired questions and newly generated questions distinguishable in the data and review screens.

## 3. Exam structure to replicate

The original exam has 12 pages with question numbering restarting on each page. Several pages share an HTML, CSS, JavaScript or JSON example that is used by several subsequent questions. Some pages contain only one question. Keep the shared code visible above the relevant questions rather than converting each page into unrelated single-question cards.

| Page | Topic | Questions |
|---|---|---:|
| 1 | HTML fundamentals | 5 |
| 2 | CSS fundamentals | 5 |
| 3 | Responsive design and media queries | 1 |
| 4 | CSS Grid | 5 |
| 5 | HTML forms and validation | 5 |
| 6 | Accessibility | 3 |
| 7 | JavaScript variable scope | 2 |
| 8 | JavaScript variable declarations | 2 |
| 9 | JavaScript functions | 3 |
| 10 | DOM manipulation | 1 |
| 11 | JavaScript event handling | 3 |
| 12 | JSON and Fetch API | 5 |
| Total | | 40 |

For a full generated WEB1 mock exam, use this 12-page, approximately 40-question structure by default, unless the supplied course materials justify a different distribution. Other courses define their own exam blueprints, timing, page structure, interaction mix and scoring; never inherit WEB1 defaults implicitly. Preserve the original order in reconstructed exam mode. Default to English, matching the reconstructed material; support Danish/bilingual content if supplied. Do not invent Danish source wording and pass it off as original.

## 4. Required interaction types

Implement all of these as actual interactive components, not as descriptions or ordinary multiple-choice substitutes.

### Single-choice questions

One selectable answer; typically four or five options, but support other counts. Display the answer letters and allow changing the selection before submission.

### Multiple-choice questions with multiple correct answers

Checkboxes with clear instructions that more than one answer can be correct. Support any valid number of correct options. Do not expose the number of correct answers unless the question explicitly states it.

### True/false and classification matrices

Display several statements in rows with True/False radio columns, or other category columns such as Green border/Red border. Each row is answered independently. Do not split a matrix into separate exam questions merely for implementation convenience.

### Drag-and-drop matching

Display code fragments, selectors or descriptions in a column beside empty drop zones, with a bank of draggable answer tiles beneath. Each tile must actually be draggable, droppable, replaceable and removable. Allow a click/select-then-place and keyboard alternative. Some matching questions permit reuse; others are one-to-one. Follow the configuration for each question.

### Drag-and-drop categorisation

Display category containers, such as Semantic and Non-semantic, and an unsorted bank of draggable HTML tags. Allow moving a tag between categories and returning it to the bank. Avoid displaying previously selected answers in a new attempt.

### Drag-and-drop code completion and nesting

Display syntax-highlighted code with inline empty slots. The learner drags literal tags, keywords or expressions into slots. Preserve indentation, line breaks, angle brackets and quotation marks. Include distractor tiles. Support repeated use of tags where appropriate, for example when constructing a table. For the formatting/nesting question, accept every semantically correct nesting order of the three required tags, not just one arbitrary sequence.

### Drag-and-drop code annotation

Reproduce the function-terminology question with labels attached to specific source-code fragments or clearly identified highlights. The learner matches function name, parameter, argument, function call and return statement to their respective locations. Make the pointers unambiguous even on small screens.

### Visual layout choice

Render actual HTML/CSS or SVG diagrams for layout answer choices. For the Grid questions, preserve the geometry of separate cells, spanning cells, empty grid cells, rows and columns. The diagrams must be selectable. ASCII diagrams in the transcription are reference descriptions, not the intended final presentation.

### Visual browser-output completion

Show a before/after browser preview with empty drop zones in the after state. Supply tiles that differ in visible text, colour, size or formatting. The learner must select and place the correct visual representation, not just pick a textual explanation. For DOM examples, do not execute the solution on the exam screen before submission.

### Code interpretation

Display real HTML, CSS, JavaScript and JSON with syntax highlighting for WEB1; support arbitrary configured languages including Java for PRO1 without course-specific renderer forks. Include questions about console output, errors, function calls, browser state, form validation and data access. Use code blocks or visual choices where the original uses them.

All interactions must retain answers when navigating between pages, avoid revealing correctness before submission, and be usable with a mouse, touch or keyboard where practical.

## 5. Exam experience

Create a clean, desktop-first assessment interface inspired by the supplied exam, without copying WISEflow branding or implying official affiliation. Prioritise readable code and questions over decorative design. Support responsive layouts and accessibility.

Required:

- Landing screen: choose a course first; within the selected course offer reconstructed test exams, generated mock exams, topic practice and review of past attempts. Include course-specific progress and an overall dashboard. Offer an import/add-course workflow; an empty course must display an honest empty state rather than invented exam content.
- Page counter, page-local question numbering, Previous/Next, and exam overview.
- Unanswered/partly answered/completed status for each page and question; optional flag-for-review.
- Elapsed-time counter and optional configurable countdown (official exam duration is not verified).
- Persist the current attempt locally; restore answers after page navigation and refresh.
- Submission confirmation that identifies unanswered questions. No answers, correctness colours, hints or feedback in exam mode before submission.
- Results after submission: points, fully correct question count, topic breakdown, original question, submitted answer, accepted answer(s), and concise explanation. For code or visual questions, present the resulting code or visual outcome when helpful.
- Restart/retry with a clean answer state. Store prior attempts separately if implementing history.
- Clearly state that scoring is unofficial. A reasonable configurable default is one point per single/multi-choice or code completion question, and one point per independently graded matching/matrix row. Define partial credit and handling of ungraded items explicitly.

For topic practice, optional hints and immediate feedback are allowed only if explicitly enabled. Keep mock exam mode strict.

## 6. Question bank and architecture

Prefer a data-driven, extensible multi-course implementation. Keep rendering, grading, attempt state and content separate. Reuse the same components for original and new questions. Choose the implementation stack based on the existing project; do not rewrite a functional app merely to change frameworks. A local-first HTML/CSS/JavaScript or TypeScript application is a suitable default. No backend or AI API is required to take an existing exam. If AI-assisted generation is added, make it optional and do not expose credentials in client-side code.

### 6.1 Course-independent architecture

- Separate the generic exam engine (navigation, question rendering, answer state, scoring, persistence, results and accessibility) from course content, topic taxonomy, exam blueprints, validation tooling and generation prompts. Register question renderers and graders by type, not by subject. Use one engine for all courses; avoid checks such as `if (course === "web1")` in generic components.
- Model Course, Topic, QuestionBank, ExamBlueprint, Exam, ExamPage, Question and Attempt as separate concepts. Every imported bank, question and attempt must resolve to a stable course ID; topic IDs are scoped by course. Store schema versions and exam snapshots with attempts so later content edits do not change historical grades. Keep results and generation scoped to the selected course, with aggregate reporting optional.
- Add new courses through validated manifests and data imports without modifying the engine. A new interaction type may require a renderer/grader extension, but adding Java questions using an existing type must be data-only. Support plain text, arbitrary code languages, tables, SVG/structured diagrams, images and mathematical notation as appropriate. For future Java questions allow UML/class diagrams, code tracing, object/reference diagrams, code ordering and completion, and typed responses as optional extensions. Do not invent actual PRO1 exam content or require a Java runtime for taking a static question.
- Provide an extensible language-aware validation interface for authors: JS/browser validation for WEB1, optional local Java compiler/runtime for Java questions with the version established from the course materials, and manual/other validators for other courses. Never execute arbitrary imported code on the host or in the main UI. Any future code execution requires explicit isolation, resource limits and a separate design decision; it is not required for the initial release.
- Keep existing notes in their original school course folders; read them with permission, and store references rather than copying the whole school folder. Do not upload course notes, screenshots or exam content to an AI service or repository without appropriate permission. No required cloud account or paid API for ordinary practice.
- First release: complete WEB1 experience with all 40 identifiable questions. Prove extensibility with a small, clearly labelled synthetic Java demonstration bank and a non-programming text/matrix fixture used in tests; do not present either as an authentic course exam. PRO1 can be added as a real course later using my notes. Do not spend the initial release implementing every hypothetical future feature.

### 6.2 Suggested schema (adapt it if appropriate)


```ts
interface Course {
  id: string;
  title: string;
  topics: { id: string; title: string }[];
  defaultLanguage?: string;
  blueprintIds: string[];
}
interface ExamBlueprint {
  id: string;
  courseId: string;
  title: string;
  pageCount?: number;
  questionCount?: number;
  durationMinutes?: number;
  topicWeights?: Record<string, number>;
  typeWeights?: Record<string, number>;
}
interface QuestionBank {
  id: string;
  courseId: string;
  schemaVersion: number;
  questions: Question[];
}
interface Attempt {
  id: string;
  courseId: string;
  examId: string;
  examVersion: number;
  examSnapshot: Exam;
  answers: Record<string, unknown>;
  status: 'in-progress' | 'submitted';
}
interface Exam {
  id: string;
  courseId: string;
  blueprintId?: string;
  title: string;
  pages: ExamPage[];
  version: number;
}
interface ExamPage {
  id: string;
  title: string;
  sharedMaterials: Material[];
  questions: Question[];
}
interface Material {
  id: string;
  type: 'code' | 'text' | 'diagram' | 'browser-preview' | 'table' | 'image' | 'math';
  language?: string; // e.g. html, css, javascript, json, java; not a WEB1-only enum
  content: unknown;
}
interface Question {
  id: string;
  courseId: string;
  source: 'reconstructed' | 'repaired' | 'generated';
  sourceRef?: string;
  reconstructionNote?: string;
  topics: string[];
  difficulty: 'introductory' | 'exam-level' | 'challenging';
  type: 'single-select' | 'multi-select' | 'matrix' | 'matching'
      | 'categorisation' | 'code-completion' | 'code-annotation'
      | 'visual-choice' | 'visual-completion';
  prompt: string;
  materials?: Material[];
  options?: Option[];
  slots?: Slot[];
  allowReuse?: boolean;
  grading: GradingRule;
  explanation: string;
}
interface Option { id: string; label: string; visual?: unknown; }
interface Slot { id: string; label?: string; }
interface GradingRule {
  mode: 'exact' | 'per-slot' | 'accepted-alternatives' | 'custom' | 'ungraded';
  expected: unknown;
  maxPoints: number;
}
```

Use stable identifiers rather than positional answer indices if shuffling options. Use structured data for diagram geometries, code fragments and visual answer tiles; do not interpolate arbitrary generated HTML into the main application. If executing examples for validation, isolate untrusted code and avoid access to the app's storage, network credentials and parent page. Do not execute code supplied by an imported question bank in the exam UI. Ensure the export/import format is documented and schema-validated.

## 7. Generating new exams from notes

1. Select the target course and its blueprint. Read the supplied course notes and exercises for that course thoroughly. Create a topic map with specific source references (file names, headings or section/page numbers).
2. For WEB1, analyse Appendix A to identify question styles, difficulty, shared-code structure and concepts. For later courses use their own examples where available; if none exist, ask for the preferred format or explicitly label an adapted practice style. The course notes determine scope; its exam references determine the assessment style.
3. Generate new scenarios, code examples and distractors that test the same skills. Do not simply replace names or numbers in every original question. Include concepts from the notes that were not in the sample exam when relevant.
4. For WEB1 preserve the mixture of single-select, multi-select, true/false matrices, matching, categorisation, code completion, visual choices and visual output exercises. Use several real drag-and-drop tasks in a full WEB1 mock exam. For other subjects select interactions suited to their own learning objectives and blueprint.
5. Group related questions around shared code snippets. Ensure each question remains answerable without seeing feedback from earlier questions. Clearly state any modifications to shared code for a particular question.
6. Include realistic distractors based on common misconceptions. Vary correct-answer positions and avoid giving away answers through option wording or length.
7. Independently solve every generated question and validate the exact code, accepted answers and explanations. Validate browser-dependent HTML/CSS/DOM questions in an actual browser when available; validate pure JavaScript examples with an appropriate runtime. For future Java questions verify against the course Java version using safe author-side validation where available; apply discipline-appropriate checks to other subjects. State assumptions when output depends on context. Do not confuse Java and JavaScript.
8. Store source references, difficulty, grading and explanations separately from learner-visible prompts. Do not duplicate an existing question verbatim in new exams. Ensure shuffling does not break references or answer keys.
9. Generate an initial complete mock exam when notes are available, and make adding further exams straightforward through the documented data format. Do not silently fabricate notes or course coverage if materials are missing.

## 8. Accuracy and reconstruction issues

Maintain a faithful original-exam record and a separate usable practice variant. The existing prototype contains provisional choices and grading adjustments; independently check them. In particular:

- Missing answer choices and code sections are listed at the end of Appendix A. Mark unresolved items or exclude them from graded attempts rather than inventing official content.
- Page 4 Q5: with A spanning both columns, a fifth normal grid item fills the remaining cell next to D, rather than necessarily creating a new row. The original answer list appears to lack the correct choice. Preserve the original and add an explicitly labelled repaired variant.
- Page 5 Q3: the visible textarea has minlength 10 and maxlength 100 but no required attribute. An empty value is permitted by those constraints; a sufficiently long nonempty value is also permitted. The original looks like single-select. A repaired multi-select version is appropriate, subject to verifying the source fragment.
- Page 5 Q1/Q2: the first-name field and opening form attributes are cropped. Do not treat guessed constraints or the absence of a method attribute as observed facts; mark assumptions or leave affected rows ungraded.
- Page 6 Q3: Lighthouse's generic-link-text audit may fall under SEO rather than Accessibility depending on version. Clarify the intended concept, or specify the audit version and verify it when making a scored variant.
- Page 12 Q5: fetch rejection is caught by .catch(), but HTTP error statuses do not automatically reject fetch; checking response.ok is a separate issue. Explain the distinction in feedback.

## 9. Implementation workflow and deliverables

Complete the project setup in Section 0 first, then inspect the provided project. If it is empty, initialise a simple local-first application. If it already contains the HTML prototype, inspect the existing question types and state management before changing it. Produce a short implementation plan, then implement it rather than stopping at a proposal. If working with subagents, delegate independent UI, question-data, grading/validation and test tasks with clear interfaces and have a final reviewer reconcile their outputs.

Deliver a working multi-course application with WEB1 as the first fully implemented module, the reconstructed question bank, repaired variants where needed, an import/export schema, a README explaining how to run it and add exams, and automated tests where practical. Include a concise report on source gaps, assumptions, grading choices, limitations and any tests that could not be run.

Acceptance criteria:

- A dedicated local project exists directly inside the confirmed school folder, alongside rather than inside course folders, with its own Git repository and meaningful commits.
- A course selector and course-scoped data, blueprints, attempts, results and import/export are implemented.
- A small synthetic Java bank and a non-programming fixture can be imported and graded without modifying core rendering or grading; switching courses cannot mix questions, topics or attempts.
- WEB1 defaults are not imposed on other courses; a second course can specify a different exam length, languages, structure and scoring.
- README documents how to register a new course, import its question bank and configure its blueprint, including a Java/PRO1 walkthrough using clearly synthetic data.
- The project opens in VS Code, and the README documents exact run and test commands.
- A private GitHub remote is connected and the approved content is pushed, or any authentication/permission blocker is explicitly reported without delaying local implementation.
- No unrelated school files, secrets or unapproved private course materials are committed or published.

- All 12 original pages and 40 identifiable questions are represented, with original/repaired provenance.
- Every question format above is implemented with real interactions; no drag-and-drop type is reduced to multiple choice.
- Shared code, visual choices and browser-output tiles display correctly.
- Reusable and one-to-one matching, drop replacement/removal, and alternate valid nesting orders behave correctly.
- Navigation, refresh, reset, unanswered status, submission, and scoring work without leaking feedback before submission.
- Randomising choices preserves correct answer mapping.
- Ambiguous or missing source content is disclosed and handled fairly.
- New question sets can be imported without modifying the rendering engine.
- The app is tested in a browser if available; report untested functionality rather than claiming it passed.

## 10. Start here

Read this entire handoff, Appendix A and the companion files I provide. Follow Section 0 to locate my school folder, establish the local Git project, prepare VS Code and connect the private GitHub remote. Then implement or improve the shared multi-course engine and its initial WEB1 module, committing meaningful milestones as you go. Demonstrate data-only extensibility with synthetic fixtures, but defer actual PRO1 and other course content until I provide the relevant notes and exam examples. If I provide my WEB1 notes, also generate a new exam-level question set based on them. Keep the source reconstruction intact and clearly separate all newly generated questions.

---

# Appendix A: Original reconstructed WEB1 exam

# WEB1 Test Exam - Consolidated Reconstruction

Based on 51 photographs across three batches, covering all 12 WISEflow pages and 40 identifiable questions. English question wording and original answer order are retained where visible. Page-local question numbering is preserved; single-question pages 3 and 10 are numbered provisionally. Topic headings, table layouts and ASCII diagrams are added for usability. Existing answer selections have been removed. No answer key is included.

This is a reconstruction, not an official exam copy. Bracketed notes identify missing or inferred material. The remaining gaps are listed at the end.

# Page 1 - HTML Fundamentals

## Question 1 - Semantic and non-semantic HTML

[Original prompt not visible. Reconstructed task:] Classify the following HTML elements as semantic or non-semantic.

Available elements (order reset to avoid reproducing selections):

- `<div>`
- `<nav>`
- `<span>`
- `<main>`
- `<header>`
- `<section>`

Categories: Semantic / Non-semantic.

## Question 2 - HTML links

Match each HTML `<a>` element with what happens when it is clicked.

| HTML attributes | Match |
| --- | --- |
| `href="schedule.html"` | |
| `href="mailto:info@webdevsummit.com"` | |
| `href="#registration"` | |
| `href="https://www.webdevsummit.com" target="_blank"` | |

Available descriptions (order reset):

- Opens a new browser tab
- Navigates to a section on the same page
- [Inferred missing description: Opens the default email application]
- Navigates to another page on the same website

[The last attribute pair is normalized to valid HTML; the original screen displays a `+` between the URL and target and appears to omit a closing quote after the URL. The exact mailto description is cropped.]

## Question 3 - Relative and absolute URLs

Classify the following statement as true or false.

| Statement | True | False |
| --- | --- | --- |
| A. The URL "schedule.html" is an example of a relative URL. | ☐ | ☐ |
| B. A relative URL must always include the full file path from the server root. | ☐ | ☐ |
| C. An absolute URL includes the full web address including protocol. | ☐ | ☐ |
| D. A relative URL depends on the current page's location. | ☐ | ☐ |

## Question 4 - HTML tag nesting

Arrange the HTML tags so that they are nested correctly. The text "Registration closes on 1 October." should be bold, italic, and underlined.

```html
<p>
    [___][___][___]Registration closes on 1 October.[___][___][___]
</p>
```

Available tags, in original order:

`<u>` `</pre>` `</q>` `<q>` `<b>` `<i>` `</b>` `</i>` `</s>` `<pre>` `<s>` `</u>`

## Question 5 - HTML tables

You have to add a table to the website with some information about the schedule. Complete the HTML code below by selecting and drag and drop the correct tags into the empty containers. The completed code should create a 2 × 2 table where text in the first row is bold and centered.

```html
[___]
    [___]
        [___]Time[___]
        [___]Event[___]
    [___]
    [___]
        [___]9:00 AM[___]
        [___]Welcome Reception[___]
    [___]
[___]
```

Visible tag bank:

`</table>` `<td>` `</th>` `</td>` `<tr>` `<table>` `<th>`

[The closing row tag is not visible in the photograph. It may be missing from the captured tag bank; a usable practice version should additionally offer `</tr>`. Tags must be reusable.]

# Page 2 - CSS Fundamentals

## Shared source code

The following HTML and CSS are used by the questions on this page. Part of the HTML below the Mission paragraph is not captured. The missing tail is marked and closing tags for visible open elements are supplied for readability only.

### HTML

```html
<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <title>WEB1 Exam</title>
    <link href="css/styles.css" type="text/css" rel="stylesheet" />
</head>

<body>
    <header>
        <h1>Awesome Products</h1>
        <nav>
            <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="products.html">Products</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <div id="awesomeProducts" class="content">
            <h2>Products</h2>
            <img src="shoppingBasket.png" alt="Shopping basket image" />
            <p style="color: red;">
                Buy awesome products from our online store! We offer a wide range of high-quality items, including
                electronics, fashion, home goods, and more. Our products are carefully selected to ensure that you get
                the best value for your money. Shop now and enjoy fast shipping and excellent customer service.
            </p>
        </div>

        <div id="mission" class="content">
            <h2>Mission</h2>
            <img src="mission.png" alt="Mission image" />
            <p>
                <!-- Remaining HTML not captured -->
            </p>
        </div>
    </main>
</body>
</html>
```

### css/styles.css

```css
div {
    width: 100px;
    padding: 10px;
    border: 5px solid black;
    box-sizing: content-box;
}

p {
    color: blue;
}
```

## Question 1 - External CSS

The website is using external CSS. What is the advantage of external CSS?

A. It overrides all other styles.

B. It can be reused across multiple pages.

C. It must be written inside HTML.

D. It only affects one element.

## Question 2 - CSS specificity

The website uses different CSS selectors. Match the selector with its specificity level.

| Selector | Specificity level |
| --- | --- |
| `div` | |
| `style=""` | |
| `#awesomeProducts` | |
| `.content` | |

Available levels:

- Lowest specificity
- Medium specificity
- High specificity
- Highest specificity

## Question 3 - CSS cascade

What color will the text inside the `<p>` elements be?

| Option | #awesomeProducts | #mission p |
| --- | --- | --- |
| A | black | black |
| B | blue | blue |
| C | red | red |
| D | red | blue |
| E | red | black |

[The original answer choices omit `p` after `#awesomeProducts`; retained here.]

## Question 4 - CSS box model

What is the total width of the `<div>` elements?

A. 100px

B. 120px

C. 130px

D. 150px

E. 100% of the browser window width.

## Question 5 - CSS selectors

Which CSS selector targets only the `<h2>` tag with the text "Mission"?

A. `.mission h2`

B. `#mission h2`

C. `main h2`

D. `h2#mission`

# Page 3 - Responsive Design

## Question 1 - Media queries

[No question number is shown; assigned Question 1 provisionally.]

How many columns are shown at 400px screen width (see code below)?

```css
.container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
}

@media (max-width: 800px) {
    .container {
        grid-template-columns: 1fr 1fr;
    }
}

@media (max-width: 500px) {
    .container {
        grid-template-columns: 1fr;
    }
}
```

A. 3

B. 2

[Remaining options cropped. For practice, answer with a number if the visible choices do not include your answer.]

# Page 4 - CSS Grid

## Shared source code

The screenshot begins at `<head>` and ends after the container's closing `</div>`. Document wrapper and closing body tags are not visible, so the excerpt is reproduced as shown.

```html
<head>
    <meta charset="utf-8">
    <title>WEB1 Exam</title>
    <style>
        .container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
        }

        .item {
            background-color: lightblue;
            padding: 20px;
            text-align: center;
        }

        .a {
            grid-column: 1 / 3;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="item a">A</div>
        <div class="item b">B</div>
        <div class="item c">C</div>
        <div class="item d">D</div>
    </div>
```

## Question 1 - Grid layout

How will the items be placed in the grid?

A.

```text
┌─────────┐ ┌─────────┐
│    A    │ │    B    │
└─────────┘ └─────────┘
┌─────────┐ ┌─────────┐
│    C    │ │    D    │
└─────────┘ └─────────┘
```

B.

```text
┌─────────┐ ┌─────────┐
│    A    │ │    A    │
└─────────┘ └─────────┘
┌─────────┐ ┌─────────┐
│    B    │ │    C    │
└─────────┘ └─────────┘
┌─────────┐
│    D    │
└─────────┘
```

C. [Only the top edge of the full-width block is visible. The bottom of an unidentified option showing D on the left is visible immediately before Question 2; it cannot be linked definitively to C.]

[Remaining layout options, if any, are not captured. For practice, sketch the expected layout.]

## Question 2 - Grid column spanning

What does the CSS rule `.a { grid-column: 1 / 3; }` do?

A. Spans across both columns in the CSS grid

B. Places item in column 1 only

C. Places the item starting in column 1 with a width of 3 columns

D. Creates a new column

E. Moves item to row 3

## Question 3 - Removing grid placement rules

What would the layout look like if the `.a` rule was removed?

A.

```text
┌─────────┐
│    A    │
└─────────┘
┌─────────┐ ┌─────────┐
│    B    │ │    C    │
└─────────┘ └─────────┘
┌─────────┐
│    D    │
└─────────┘
```

B.

```text
┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐
│  A  │ │  B  │ │  C  │ │  D  │
└─────┘ └─────┘ └─────┘ └─────┘
```

C. [Only the first full-width A block is visible.]

```text
┌─────────────────────┐
│          A          │
└─────────────────────┘
[Rest cropped]
```

[Remaining layout options, if any, are not captured. For practice, sketch the expected layout.]

[Additional evidence for Question 3: IMG_0980 shows the bottom row of a layout with C and D side by side immediately before Question 4. Its option letter and upper row are cropped; it cannot be assigned to a specific option with certainty.]

## Question 4 - Grid gap

What is the effect of "gap: 10px" in this layout?

A. Adds space between items

B. Increases item size

C. Adds margin to container

D. Positions items differently

## Question 5 - Grid auto-placement

What happens if a fifth element is added?

A. It creates a new column

B. It overlaps existing items

C. It disappears

D. It creates a new row automatically

# Page 5 - HTML Forms and Validation

## Shared source code

[The beginning of the form, including the opening form and fieldset tags, the First Name field and the start of the Last Name input, is not visible. The following is a transcription of the visible code, with gaps explicitly marked. The textarea closing tag is supplied for readability; it is not visible. The submit input and closing tags are visible in another photograph.]

```html
<!-- Beginning of form, fieldset, First Name and Last Name input omitted: not visible -->
    <!-- Last Name input begins above the visible area -->
        id="lastName"
        name="lastName"
        required
        minlength="2"
        maxlength="20">

    <label for="email">Email</label>
    <input
        type="email"
        id="email"
        name="email"
        required>

    <label for="phone">Phone Number</label>
    <input
        type="tel"
        id="phone"
        name="phone"
        pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}"
        required>

    <label for="age">Age</label>
    <input
        type="number"
        id="age"
        name="age"
        min="18"
        max="65">

    <label for="comment">Comment</label>
    <textarea
        id="comment"
        name="comment"
        minlength="10"
        maxlength="100">
    </textarea><!-- Closing tag inferred -->

    <!-- Any intervening content is not visible -->
    <input type="submit" value="Submit">
</fieldset>
</form>
```

[The screenshot shows no `required` attribute in the textarea's visible opening tag. The actual contents of the textarea are not visible. The opening form attributes and First Name constraints are not captured; do not infer them from the answer options alone.]

## Question 1 - Form validation

Classify the statements below as true or false based on the following code.

| Statement | True | False |
| --- | --- | --- |
| The Email field checks whether the input looks like an email address | ☐ | ☐ |
| The Age field accepts values above 65 | ☐ | ☐ |
| The First Name field must contain at least 2 characters | ☐ | ☐ |
| The Comment field accepts only one line of text | ☐ | ☐ |

## Question 2 - Form submission

The user fills in all fields correctly and clicks Submit. Which statements are correct? (Multiple responses can be selected)

A. Each field is sent using its "name" attribute, e.g. "firstName=Ada"

B. The submitted data is visible in the browser's address bar

C. With no "method" attribute, the data is sent with GET

D. Each field is sent using its "id" attribute

E. The `<fieldset>` tag groups the fields, so they are sent as one combined value

## Question 3 - Textarea validation

Based on the code above, which text input in the `<textarea>` field can be submitted?

A. "Hello"

B. "This is the WEB1 exam"

C. "Hi"

D. "" (empty text)

## Question 4 - Telephone number validation

Based on the code above, which of the following formats for telephone number would be considered valid?

A. ABC-12-345

B. 123-45-678

C. 12-345-678

D. 1234-56-78

E. 12345678

## Question 5 - CSS validation pseudo-classes

We will add the CSS code below to out HTML form. Classify each field value according to whether it will receive a green border (:valid) or a red border (:invalid).

[The original screenshot says "out HTML form"; likely a typo for "our HTML form".]

```css
input:invalid {
    border: 2px solid red;
}

input:valid {
    border: 2px solid green;
}
```

| Field value | Green border | Red border |
| --- | --- | --- |
| A. Age: 16 | ☐ | ☐ |
| B. Email: @via.dk | ☐ | ☐ |
| C. Age: 64 | ☐ | ☐ |
| D. Email: frontend.dev@example.com | ☐ | ☐ |
| E. Phone: 33344555 | ☐ | ☐ |
| F. Email: grace.hopper@navy.mil | ☐ | ☐ |
| G. Phone: 333-44-555 | ☐ | ☐ |
| H. Email: student.via.dk | ☐ | ☐ |
| I. Age: 18 | ☐ | ☐ |
| J. Phone: 777-88-999 | ☐ | ☐ |

# Page 6 - Web Accessibility

## Shared source code

```html
<body>
    <a href="#main-content">Skip to main content</a>

    <header>
        <h1>VIA Travel</h1>
    </header>

    <nav>
        <a href="index.html">Home</a>
        <a href="destinations.html">Read more</a>
    </nav>

    <main id="main-content">
        <h2>Paris</h2>

        <img src="paris.jpg">

        <p style="color: #cccccc; background: #ffffff;">
            Visit Paris this summer.
        </p>

        <a href="booking.html">Click here</a>
    </main>

    <!-- Footer opening tag partially visible; footer contents missing -->
</body>
```

[The footer is not fully captured. Closing body tag visible in another photograph. Color preview squares displayed by the code editor are not literal source characters.]

## Question 1 - Skip links

What is the primary purpose of a skip link?

A. Validate forms

B. Change text size

C. Open a new browser tab

D. Jump directly to important content

## Question 2 - Accessibility principles

Classify the following statement as true or false.

| Statement | True | False |
| --- | --- | --- |
| Accessibility is only relevant for blind user | ☐ | ☐ |
| Screen readers read content based on the HTML source order | ☐ | ☐ |
| Good color contrast improves readability | ☐ | ☐ |
| Removing CSS can help evaluate accessibility | ☐ | ☐ |

## Question 3 - Lighthouse accessibility audit

Based on th code snippet above, which issues would Lighthouse likely report under Accessibility? Multiple answers options may be correct.

[Original wording retained, including apparent typos.]

A. Poor color contrast

B. Generic link text ("Click here")

C. Link uses a relative URL

D. The text is placed inside a `<p>` element

E. The page contains only one image

F. Missing alt text

# Page 7 - JavaScript Variable Scope

## Shared source code

The code below implements different elements /principles to make a JavaScript function. Multiple questions will be based on this code.

```javascript
let message = "Hello";
function greet() {
    let message = "Hi";
    console.log(message);
}

greet();
console.log(message);
```

## Question 1 - Console output

What is printed first?

A. Error

B. undefined

C. Hello

D. Hi

## Question 2 - Global and local scope

Classify the following statement as true or false.

| Statement | True | False |
| --- | --- | --- |
| A. The global variable is changed by the function | ☐ | ☐ |
| B. The variable inside greet() has local scope | ☐ | ☐ |
| C. Two different variables named message exist | ☐ | ☐ |

# Page 8 - JavaScript Variable Declarations

## Question 1 - const, let and var

Classify each statement according to whether it applies to const, let, or var.

(Answer options can be reused)

| Statement | Keyword |
| --- | --- |
| Cannot be reassigned after initialization | |
| Has function scope rather than block scope | |
| Can be reassigned, but is block-scoped | |

Available options: `const`, `var`, `let`.

## Question 2 - Constant reassignment

What is printed by the following code?

```javascript
const age = 20;
age = 21;

console.log(age);
```

A. 21

B. 20

C. An error

D. undefined

# Page 9 - JavaScript Functions

## Shared source code

The code below implements different elements /principles to make JavaScript functions. Multiple questions will be based on this code.

```javascript
let x = 10;

function calculate(a) {
    let x = a * 2;
    return x;
}

function display(value) {
    return "Result: " + value;
}

let result = display(calculate(5));

console.log(result);
console.log(x);
```

## Question 1 - Nested function calls

What is printed by the first console.log()?

A. Result: 10

B. 20

C. Result: 5

D. 10

## Question 2 - Variable scope

What is printed by the second console.log()?

A. 5

B. 10

C. undefined

D. 20

## Question 3 - Function terminology

Match each code fragment with its role.

The original drag-and-drop diagram points at five locations in the shared source code. These are represented as a matching table below, in top-to-bottom order. The fourth pointer is at the start of `calculate(5)` inside `display(...)`.

| Code fragment / location | Role |
| --- | --- |
| `calculate` in `function calculate(a)` | |
| `return x;` | |
| `value` in `function display(value)` | |
| `calculate(5)` in `display(calculate(5))` | |
| `5` in `calculate(5)` | |

Available labels (original order):

- Return statement
- Function call
- Argument
- Parameter
- Function name

# Page 10 - DOM Manipulation

## Question 1 - Browser output

[No question number appears in the photograph; Question 1 is assigned for consistent reference.]

How will the output in the browser window look after executing the JavaScript?

### HTML

```html
<h1 id="title">Welcome</h1>

<p id="status">Not started</p>
```

### JavaScript

```javascript
let heading = document.getElementById("title");

let status = document.getElementById("status");

heading.textContent = "WEB1 Exam";

status.style.color = "red";

status.textContent = "Ready";
```

### Browser window before JavaScript

| Browser window |
| --- |
| **Welcome** (large heading, black) |
| Not started (paragraph, black) |

### Browser window after JavaScript

| Position | Select one tile |
| --- | --- |
| Heading | __________ |
| Paragraph | __________ |

Available drag-and-drop tiles (text and color reproduced; original tile order retained):

| Tile | Text | Color | Size |
| --- | --- | --- | --- |
| A | Welcome | Red | Large |
| B | WEB1 Exam | Black | Large |
| C | Ready | Red | Small |
| D | Not started | Red | Small |
| E | Ready | Black | Small |
| F | Not started | Black | Small |
| G | WEB1 Exam | Red | Large |
| H | Welcome | Black | Large |

[Letters are added for practice; the original tiles are unlettered. Font sizes are represented relatively rather than reproducing the screenshot's exact pixel measurements.]

# Page 11 - JavaScript Event Handling

## Shared source code

The code below implements different elements /principles to implement event handeling in JavaScript. Multiple questions will be based on this code.

[Original spelling of "handeling" retained.]

### HTML

```html
<button id="btn">Change</button>

<p id="message">Ready</p>
```

### JavaScript

```javascript
let text = "Ready";

document.getElementById("btn")
    .addEventListener("click", function () {

        if (text === "Ready") {
            text = "Running";
        }
        else {
            text = "Ready";
        }

        document.getElementById("message")
            .textContent = text;
    });
```

### Browser window (initial state)

```text
┌──────────┐
│  Change  │
└──────────┘

Ready
```

## Question 1 - First click

What is displayed after the first click?

A. Ready

B. Running

C. text

D. Nothing (the `<p>` element is empty)

## Question 2 - Fourth click

What is shown after the 4th click?

A. Ready

B. Running

C. text

D. Nothing (the `<p>` element is empty)

## Question 3 - Event handling terminology

Match each code fragment with its role.

| Code fragment | Role |
| --- | --- |
| `function () {}` | |
| `addEventListener()` | |
| `"click"` | |
| `document.getElementById("message").textContent` | |

Available roles (original order):

- Event type
- Registers an event listener
- Event handler
- Updates content on the page

# Page 12 - JSON and Fetch API

## Shared source code

The code below implements different elements /principles to store and access data in JSON format. Multiple questions will be based on this code.

### JSON (products.json)

```json
[
    {
        "name": "Keyboard",
        "price": 299
    },
    {
        "name": "Mouse",
        "price": 149
    }
]
```

### JavaScript

```javascript
fetch("products.json")
    .then(response => response.json())
    .then(data => {
        console.log(data[1].price);
    });
```

## Question 1 - JSON arrays

How many objects are stored in the JSON array?

A. 0

B. 1

C. 2

D. 4

## Question 2 - Array indexing and object properties

What value does `data[1].name` return?

A. Keyboard

B. Mouse

C. 299

D. 149

E. undefined

## Question 3 - JSON.stringify()

What does this code print?

```javascript
console.log(JSON.stringify(data));
```

A.

```text
299 149
```

B.

```text
'[{"name":"Keyboard","price":299},{"name":"Mouse","price":149}]'
```

[Outer single quotes appear in the photographed option.]

C.

```text
Keyboard: 299
Mouse: 149
```

D.

```text
Keyboard Mouse
```

## Question 4 - Fetch and JSON code fragments

Match each code fragment with its purpose (from the JavaScript code).

| Code fragment | Purpose |
| --- | --- |
| `fetch("products.json")` | |
| `response.json()` | |
| `data[1]` | |
| `data[1].name` | |

Available descriptions (order reset):

- Accesses the product name
- Converts the response to JavaScript object
- Requests the JSON file
- Accesses the second object in the array

## Question 5 - Promise error handling

You want to display "Error loading data" in the console log if products.json cannot be loaded. Which code should be added?

A.

```javascript
.then(error => {
    console.log("Error loading data");
})
```

B.

```javascript
.finally(error => {
    console.log("Error loading data");
});
```

C.

```javascript
.error(error => {
    console.log("Error loading data");
})
```

D.

```javascript
.catch(error => {
    console.log("Error loading data");
})
```

# Remaining reconstruction gaps

- Page 1: Original Question 1 prompt, exact mailto matching label, and closing row tag in the visible tag bank are not captured.
- Page 2: The HTML after the start of the Mission paragraph is missing; the visible fragment has been closed for readability.
- Page 3: Only answer options A and B are visible. Other options are not invented.
- Page 4: Some graphical options in Questions 1 and 3 are cropped. A diagram fragment with C and D side by side is visible immediately before Question 4, but its option letter is unknown.
- Page 5: The beginning of the HTML form, First Name constraints and opening form attributes are missing. The textarea ending is not visible.
- Page 6: Footer content is missing.
- Pages 9–12: All questions identifiable from the supplied photos have their shared source and visible answer options. The pointer diagram on page 9 and the drag-and-drop tiles on page 10 are represented as matching tables.

Some questions may be ambiguous even when fully transcribed, particularly Page 4 Question 5 and Page 5 Question 3. The original wording is preserved; these issues can be discussed separately in an answer key.
