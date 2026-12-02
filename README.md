# School Exam Simulator

School Exam Simulator is a local-first React and TypeScript application for practising exams across multiple courses.

- **WEB1 Web Development** offers the fixed 40-question reconstruction of the real exam and a 40-question generated mock that draws new questions each attempt.
- **PRO1 Programming 1 (Java)** offers a 40-question mock that draws new questions each attempt, including three UML and Java coding cases based on the oral mock, and untimed topic drills. Streams and lambda expressions appear only in drills.

Every question has an English and a Danish prompt, and answers gain Danish translations as the question pools are filled. The written mocks use a 60-minute practice target. Scoring and timing are unofficial practice settings. Code examples are not executed in the browser, and written attempts are stored locally.

Use the three UML case pages at the end of the PRO1 mock to practise explaining UML aloud, then complete the Java snippets and write the for-each loop for each scenario. Each attempt draws three different cases. The mock grades answers and code slots, not the spoken explanation.

Topic drills draw 5, 10 or 20 questions from the selected topics' pools. Drills and mocks avoid questions from your two most recent submitted attempts in that course. After submitting a drill or drawn mock, choose **New questions** for a fresh draw or **Repeat these questions** to retake the same questions. The reconstructed WEB1 exam offers **Retry this exam** only. Some questions ask you to type a missing code snippet. Those answers are checked against accepted snippets (ignoring token spacing), rather than run or compiled.

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- VS Code is optional

## Install and run

From the project directory, install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev -- --host 127.0.0.1
```

Open [http://localhost:5173](http://localhost:5173).

Create a production build and preview it locally.

```bash
npm run build
npm run preview
```

## Tests and checks

Run the smoke and unit tests once.

```bash
npm test -- --run
```

Keep Vitest running while developing.

```bash
npm run test:watch
```

Run the Chromium browser suite after starting the development server.

```bash
npm run dev -- --host 127.0.0.1
npm run test:browser
```

Run static checks and formatting.

```bash
npm run typecheck
npm run lint
npm run format
```

Validate a course data file from the command line.

```bash
npm run validate:data -- data/demo/synthetic-java-bank.json
```

Regenerate the tracked source coverage manifest.

```bash
npm run coverage:report
```

The data validation command uses the versioned course bundle contract. [Bundle format](docs/import-format.md)

## VS Code

Open the repository from its root.

```bash
cd "/home/alex/Documents/Coding Projects/School/Sem1/school-exam-simulator"
code .
```

The workspace includes tasks for the development server, tests, and validation. The launch configuration opens `http://localhost:5173` in Chrome. Source Control shows the repository's `main` branch and local changes.

## Project layout

- `src/app` contains the React shell and application-level styling.
- `src/domain` will contain course-independent contracts, schemas, and registries.
- `src/core` will contain grading, attempts, persistence, and exam selection.
- `src/components` will contain reusable question and results components.
- `src/data` contains shareable demo data and later course modules.
- `data/local` is the ignored path for private local imports.
- `reference/web1/source` stores the approved WEB1 source package copied without moving the originals.
- `reports` records source coverage, gaps, and implementation evidence.

The architecture boundaries are documented in [docs/architecture.md](docs/architecture.md). Source uncertainties and reconstruction limits are recorded in [docs/source-gaps-and-assumptions.md](docs/source-gaps-and-assumptions.md).

## Adding a built-in course

Define the topics, blueprints, question banks, and exams under `src/data`, and register the bundle at startup. The registry validates the complete bundle. The demo data provides small Java and text/matrix examples. [Bundle format](docs/import-format.md)
