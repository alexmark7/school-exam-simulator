# School Exam Simulator

School Exam Simulator is a local-first React and TypeScript application for practising exams across multiple courses. WEB1 is the first complete course planned for the shared assessment engine. Synthetic Java and text/matrix fixtures provide small examples for testing course-independent data contracts.

Imported question banks are treated as data. The application does not execute imported code, upload files, or require a backend for ordinary practice. Scoring is configurable and unofficial.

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

The data validation command and browser import flow are built on the versioned import contract described in [docs/import-format.md](docs/import-format.md).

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

## Importing and adding a course

Course imports contain a course manifest, topics, one or more blueprints, question banks, and exams. Stable IDs scope every reference to its course. The application validates the complete bundle before registering it, and imported content remains in the current browser session unless explicitly exported by a future workflow.

Open **Import a course**, choose a JSON bundle, inspect the validation report, and select **Register imported course** after a clean result. The browser reads the file locally. No upload or backend request is involved.

For the import shape and a synthetic Java walkthrough, see [docs/import-format.md](docs/import-format.md). The synthetic fixture is demonstration content and does not represent an authentic PRO1 exam.
