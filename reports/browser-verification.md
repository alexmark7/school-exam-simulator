# Browser verification

## Environment

- Local Vite server at `http://127.0.0.1:5173/`
- Playwright Chromium project
- Browser test command `npm run test:browser`

## Automated coverage

The browser suite covers the landing screen, course selection, WEB1 reconstructed exam start, page navigation through all 12 pages, strict pre-submit DOM checks, reload restoration, submission confirmation counts, stored results, history reopening entry points, local JSON import and explicit registration, and switching between synthetic Java and WEB1.

The current browser tests are `tests/browser/app-start.spec.ts`, `tests/browser/web1.spec.ts`, and `tests/browser/import-and-java.spec.ts`.

## Verification status

The extended suite passes with 4 tests in Chromium via `npm run test:browser`. This includes the original smoke test plus the WEB1 and import/Java journeys above.

The agent-browser session reached the live landing screen and import screen. Its file-upload command wedged the tab before transfer completed, so that manual upload interaction is recorded as unverified. Playwright is the authoritative repeatable browser check for file selection.

## Unsupported claims

The browser suite does not claim visual pixel parity with the old prototype, official exam timing, official grading weights, or execution of imported code. Imported code remains inert text by design.
