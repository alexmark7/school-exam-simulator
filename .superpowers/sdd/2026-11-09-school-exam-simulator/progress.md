# SDD ledger — plan: /home/alex/Documents/Coding Projects/School/Sem1/school-exam-simulator/docs/superpowers/plans/2026-11-09-school-exam-simulator.md

## Setup

- Workspace: `/home/alex/Documents/Coding Projects/School/Sem1/school-exam-simulator/.superpowers/sdd/2026-11-09-school-exam-simulator`
- Repository: `/home/alex/Documents/Coding Projects/School/Sem1/school-exam-simulator`
- Branch: `main`
- Consent: user approved direct implementation in this standalone repository and approved reconstructed WEB1 content in a private GitHub repository.
- Current base: no commits yet. Task 1 will include the approved design, reports, and plan files already present in the working tree.

## Plan decisions before implementation

- WEB1 source package is `/home/alex/Downloads/School_Exam_Simulator_Agent_Package_v3`.
- `WEB1_Test_Exam_Consolidated.md` is the primary transcription. The JSON and prototype are provisional implementation references.
- The note archive is available and delegated analysis is recorded in `reports/web1-note-analysis.md`. Generated WEB1 material may be notes-backed and must retain source references.
- Topic practice is a functional filtered practice mode.
- Scoring uses configurable rules with the one-point defaults in the approved design and explicit handling for unresolved reconstructed rows.
- Browser target is current Chromium with keyboard and click/select fallbacks for drag interactions.
- Original screenshots, private notes, credentials, personal attempts, and other local-only material remain ignored or outside tracked source.

## Pre-flight conflict and interface scan

The scan compares the plan against the approved design as the binding authority. Each row records a shared file or interface relationship. The final column records the ruling where an implementation-order or scope choice was needed.

| Tasks | Shared file or interface | Finding | Ruling |
|---|---|---|---|
| 1 → 2 | `src/app/App.tsx`, demo fixtures, project scripts | Task 1 creates the shell and fixtures. Task 2 makes fixtures load through the registry. | Task 1 owns only the minimal shell. Task 2 owns registry behavior and may replace placeholder course data without redesigning the shell. |
| 1 → 3 | `reports/coverage-manifest.json`, copied `reference/web1/source/` | Task 1 creates the manifest and copies source material. Task 3 updates coverage and migrates content. | Task 1 records source presence and copy paths. Task 3 appends content coverage and migration status while preserving source files unchanged. |
| 1 → 5 | `src/app/styles.css` | Task 1 creates global styles. Task 5 adds question renderer styles. | Task 1 provides tokens, layout primitives, focus, and reset styles. Task 5 adds namespaced question styles and does not replace global tokens. |
| 1 → 6 | `src/app/App.tsx`, `src/app/styles.css` | Task 1 shell is later replaced by lifecycle UI. | Task 6 owns integration changes after Task 1. Existing shell behavior is preserved through the app tests. |
| 1 → 7 | `package.json`, `README.md` | Task 1 creates scripts and base docs. Task 7 adds import/CLI commands and details. | Task 7 edits existing scripts/docs incrementally and keeps the original commands working. |
| 1 → 8 | `.gitignore`, `README.md` | Task 8 adds browser tooling and final delivery notes. | Task 8 may add only browser artifacts and final verification documentation. It must preserve local-only ignore rules. |
| 2 → 3 | domain contracts, registry, `validateImport` | Task 3 depends on stable discriminated unions and registration APIs. | Task 2 is authoritative for contracts. Task 3 adapts content to them and may request a fix only when a content requirement cannot be represented. |
| 2 → 4 | `Question`, `Attempt`, `GradingRule`, `getExam` | Task 4 consumes domain values and exposes grading/attempt services. | Task 4 uses domain types without adding course-specific branches. Any missing type is fixed in Task 2's owning module before Task 4 proceeds. |
| 2 → 5 | question payload unions, renderer/grader registries | Task 5 renders every supported question family registered by Task 2. | Question type IDs and payload shapes are fixed in Task 2. Renderer props are fixed in Task 5 and graders remain pure core services. |
| 2 → 6 | course registry and course data | Task 6 consumes course-scoped registry data. | Screens query the registry and never hard-code WEB1 or Java in rendering logic. |
| 2 → 7 | import schema and validator | Task 7 exposes the same validator in browser and CLI. | Browser and CLI call the same `validateImport` implementation and share error paths. |
| 3 → 4 | WEB1 exams, answer keys, provenance, unresolved rows | Task 4 grades the content migrated in Task 3. | Task 3 encodes all accepted alternatives and ungraded-row metadata. Task 4 treats metadata as data-driven policy. |
| 3 → 6 | WEB1 course registration and blueprint | Task 6 displays reconstructed, repaired, generated, and topic-practice exams. | Task 3 registers content before Task 6. Screens expose provenance and practice status from manifest fields. |
| 4 → 5 | `gradeQuestion`, answer values, feedback | Task 5 collects serializable answers and displays post-submit feedback. | Renderer answer values must round-trip through Task 4 graders. No renderer embeds answer keys. |
| 4 → 6 | attempt lifecycle, persistence, results | Task 6 wires service APIs into screens. | Task 4 owns state transitions and storage keys. Task 6 owns user interaction and route state. |
| 4 → 8 | submitted attempts, retry, restoration | Task 8 browser tests exercise Task 4 behavior. | Browser tests use the public app flow and local storage isolation, with no direct internal mutation. |
| 5 → 6 | renderer registry and renderer props | Task 6 hosts Task 5 renderers. | Task 6 passes mode, answer, and feedback props through the registry and does not duplicate question-type markup. |
| 5 → 8 | accessible drag fallback and strict exam mode | Task 8 tests Task 5 interactions. | Task 5 must expose accessible names and keyboard/select fallbacks before browser tests are written. |
| 6 → 7 | Import screen and registration | Task 7 implements the import screen consumed by the app. | Task 6 owns route placement and shell state. Task 7 owns file reading, validation report, and explicit import action. |
| 6 → 8 | route URLs and learner journey | Task 8 browser tests the completed UI. | Task 6 establishes stable route labels and accessible names before Task 8. |
| 7 → 8 | validation scripts and documentation | Task 8 runs the CLI and records final verification. | Task 7 provides deterministic exit codes and commands. Task 8 records evidence without changing validation semantics. |

## Per-task self-consistency scan

| Task | Tests versus implementation | Files created versus later touched | Ruling |
|---|---|---|---|
| 1 | Smoke test initially fails, then shell, typecheck, and build make it pass. | Task 1 creates all scaffold files it names. Later tasks intentionally touch `App.tsx`, styles, package, README, manifest, and ignore rules. | Consistent. Initial failure is intentional TDD evidence. |
| 2 | Schema and import tests cover the contracts and validator specified. | All domain/data files are created in Task 2. | Consistent. Demo fixtures are supplied by Task 1. |
| 3 | Count, key, shuffle, unresolved-row, and generation tests correspond to migration output. | Task 3 creates WEB1 files and updates the two reports created by Task 1. | Consistent. Generated content depends on note analysis already recorded. |
| 4 | Grader, lifecycle, persistence, and selection tests match listed service APIs. | All core files are new. | Consistent. Browser persistence behavior is later exercised by Task 8. |
| 5 | Renderer and drag tests cover every requested family and fallback. | Question files and styles are new except global CSS modification. | Consistent. Task 5 consumes contracts from Task 2 and services from Task 4. |
| 6 | Navigation, isolation, exam, submission, and results tests match screens. | New screens/components plus intentional app/style modifications. | Consistent. Import route is a placeholder integration point until Task 7 fills its behavior. |
| 7 | Import tests and CLI validation cover the public validator and file flow. | New import/scripts plus intentional package/docs modifications. | Consistent. The CLI may use a lightweight Node-compatible entrypoint while sharing domain validation. |
| 8 | Browser tests cover the public journey and final verification commands cover all scripts. | New Playwright files and reports plus final docs/ignore modifications. | Consistent. GitHub creation/push is a side effect requiring no further human approval because the user already approved private upload scope and account. |

## Pre-flight rulings

- Ruling: Task 1 may include the already-created approved design, reports, plan, and source coverage files in its first commit — these are project documentation required by the plan and have not been committed yet.
- Ruling: Task 3 may create the generated WEB1 mock from the analyzed notes even though the original handoff package lacked notes — the approved design was corrected after analysis and the source paths are recorded. Cost if wrong is reclassification or removal of generated fixtures, while reconstructed content remains separate.
- Ruling: Task 6 may implement the import route shell before Task 7 implements file validation — task order gives Task 7 ownership of behavior and its tests must close the placeholder gap.
- Ruling: Task 8 may create and push the private GitHub repository after final verification — the user explicitly approved reconstructed WEB1 content upload and selected the authenticated `alexmark7` account. This remains the only external side effect and will occur after inspection of the staged file list.
- Ruling: No subagent may create another subagent or reviewer. The controller dispatches all required reviews.
- Ruling: Generated WEB1 practice will include seeded random variations and note-backed topic expansion — the reconstructed exam remains fixed, while generated items may vary supported parameters, order, distractors, code values, and visual arrangements. This makes practice reusable and reproducible. Cost if wrong is additional generator and review work, which is isolated to Task 3 and Task 4.

## Todo ledger

- [x] Task 1 — Repository scaffold and project documentation
- [x] Task 2 — Domain contracts, registry, and import validation
- [x] Task 3 — WEB1 migration, generated mock data, and educational coverage
- [x] Task 4 — Grading, attempt state, persistence, and history
- [x] Task 5 — Reusable question renderers and interaction components
- [ ] Task 6 — Exam application screens and lifecycle UI
- [ ] Task 7 — Browser import, data validation CLI, and documentation
- [ ] Task 8 — Browser verification, review, and GitHub delivery

## Review recovery

- Task 1 implementer completed with commit `a6c7c6df648e09c7873bf2fc6abcc0a44e9f8e3d` and reported all scaffold checks passing.
- The first Task 1 reviewer failed before reading the diff with `connect ECONNREFUSED 127.0.0.1:1234`. A fresh reviewer was dispatched against the same immutable brief, report, and diff package. No implementation decision was made from the failed review.
- An independent read-only WEB1 migration-map agent was dispatched in parallel with the Task 2 review. It is limited to source analysis and will not touch the shared checkout or implementation commits.
- The migration map is persisted at `reports/web1-migration-map.md` for Task 3 implementer context.

## Task completion

- Task 1: complete (commits `8cd15a7`..`f30784f`, review clean after fix round 1)
- Task 1 fix round 1 addressed the runnable `validate:data` command, Playwright browser isolation/smoke coverage, and application-entry-point smoke assertion. The scoped re-review reported PASS with no new Critical or Important breakage.
- Task 2 review returned Needs changes. Open findings are nested blueprint/attempt references, code-completion schema/type mismatch, arbitrary attempt answer values, incomplete duplicate-ID checks, missing grading-metadata semantics, and incomplete Java fixture assertions. Task 2 remains open until the fix loop closes these findings.
- Task 2 fix round 1 addressed all six original findings, but scoped review found an Important regression: topic course-ownership validation was deleted without replacement. The round remains open for fix round 2. Minor observations about shallow expected-answer usability and duplicate-path coverage are recorded by the reviewer and will be considered in final review.
- Task 2 fix round 2 restored topic course ownership and added a targeted regression test. The scoped re-review approved the fix with no new Critical or Important issues.

- Task 2: complete (commits `f30784f`..`87ee6af`, review clean after fix rounds 1–2)
- Task 3: complete (commits `cc6be08`..`136a44e`, review clean)
- Task 3 review found no Moderate or High issues. Low observations about a fidelity-checker undefined-key guard, a redundant generator ternary, one weak branch assertion, CWD-sensitive test file loading, and machine-specific source references are deferred to final review or later cleanup.
- Task 4: complete (commits `136a44e`..`33c66fb`, review clean)
- Task 4 review accepted two documented Medium UI follow-ups. The app must pin the registration used for each seeded generated attempt and surface `restoreAttempt` recovery warnings before showing history. Minor grader leniency and helper duplication remain for final review.
- Task 5: complete (commits `c81ff91`..`8117c77`, 400 tests, component/typecheck/lint/build/diff checks clean)
- Task 5 report records the deliberate inert-code rendering choice instead of Prism and preserves both Task 4 UI follow-ups for Task 6.
- Task 5 review found one Important exam-mode annotation `data-correct` leak. Added a placed-answer regression test and fixed it in `8117c77`. Medium M-2 registry bridge naming remains a Task 6 integration consideration.
- Task 6: complete (commit `a72c3a9`, 38 app tests, 438 full tests, browser smoke, typecheck/lint/build clean). Review approved architecture and found Important malformed-hash and dialog-focus defects.
- Task 6 review fixes: malformed percent escapes now become unknown routes, and dialog focus is stable across timer renders. Both have RED→GREEN regressions and are included in Task 7 commit `b17fb36`.
- Task 7: complete (commit `b17fb36`, local import preview/registration, CLI validator, coverage command, docs, 449 full tests).
- Task 8: complete (commit `8449ba8`, 4 Chromium tests, browser verification and educational review reports). The agent-browser upload interaction wedged before transfer, so Playwright is the authoritative upload check.
- Final review follow-up: duplicate course IDs now fail before registry replacement, and missing-question snapshots have a recovery action that clears only the current attempt while retaining submitted history. Final suite is 451 tests.
- Model-routing decision: lightweight source mapping, fixture checks, and validator fixes may use the cheaper available subagent seats. Integration-heavy implementation and final review retain a stronger general-purpose seat. Current Task 2 fix must resume its original implementer per the fix-loop rule.
- User model-routing preference: use cheaper DeepSeek 4.1 Flash Max and GLM 5.3 Max seats as much as practical for speed and efficiency. Escalate to a stronger seat when integration or architectural judgment needs it. Do not dispatch Mimo for new work.
- User availability: user will be away for up to eight hours and authorized autonomous continuation without clarification questions. Use reversible, documented rulings from the approved design and keep implementation/review/push work moving.
Task 1: complete (commits 8cd15a7..a6c7c6d, tests: npm test -- --run →    Duration  894ms (environment 74%, setup 12%, tests 8%, import 5%, transform 1%, worker 1%))

- Task 2: complete (commit 6843c74b51ad69c623ce8441e410c2e14bfb658c, tests: npm test -- --run tests/domain → 3 files / 15 tests passed; npm run typecheck → passed; npm run validate:data -- data/demo/synthetic-java-bank.json → passed)
