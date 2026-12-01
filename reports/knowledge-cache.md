# Knowledge cache

This file records the compact source knowledge used by the implementation plan. The original note archive remains at its local path and is not copied into this repository.

## Approved source package

The WEB1 source package is approved for tracked files in this private repository. The copied files remain under `reference/web1/source` with their original filenames and contents. Original screenshots and private notes remain local.

## Note coverage

`reports/web1-note-analysis.md` records analyzed HTML, CSS, accessibility, and JavaScript note coverage, preferred archive snapshots, and generation boundaries. `reports/coverage-manifest.json` is the machine-readable source inventory.

## Content policy

Reconstructed, repaired, and generated questions use separate provenance values. Missing or cropped source details stay visible as uncertainty. Synthetic Java and text fixtures are demonstration data and do not represent authentic course exams.

## WEB1 data layer (Task 3)

- `src/data/web1/course.ts` assembles the registered WEB1 bundle: 12 topics, the reconstructed 12-page exam (`web1.reconstructed.exam`, 40 questions `web1.pNN.qNN`), the unrepaired archive bank kept separately, and the seeded generated mock (`web1.generated.mock.exam`, 25 questions). Registering the course runs the shared `validateImport`.
- `src/data/migrate-legacy-web1.ts` holds the typed legacy view of `reference/web1/source/web1_exam_data.json`, the 40 positional migration decisions, and `checkWeb1MigrationFidelity()` which verifies prompts, option labels, keys, and legacy notes survived migration. It never modifies the legacy file.
- `src/data/web1/repaired-exam.ts` records every repair (`WEB1_REPAIR_RECORDS`) and keeps the 8 unrepaired originals in `web1-reconstruction-archive-v1`. The archive bank is not registered as a learner exam.
- `src/data/web1/answer-key-notes.ts` holds the reviewed provisional explanations for all 40 questions; they attach as post-submission explanations only.
- `src/data/generate-web1-mock.ts` implements the seeded variation factories. Per-item seed: `web1:v1:<attemptSeed>:<baseQuestionId>` (FNV-1a hash into mulberry32). Same seed reproduces IDs, prompts, and answers; different seeds change supported values and orders with answers recomputed from the scenario. Option IDs derive from content, never from correctness wording.
- `npm run export:web1` regenerates `data/web1/web1-course-bundle.json` from the TypeScript data modules; `npm run validate:data -- data/web1/web1-course-bundle.json` validates the full built-in course through the CLI. A drift test in `tests/data/web1-content.test.ts` fails when the committed export is stale.
- Durations are provisional (reconstructed 60 minutes, generated 45 minutes); the official duration and grading weights are not verified by any source. The Page 5 Question 1 First Name row stays ungraded with a source note and is excluded from the maximum score.
- `reports/web1-content-review.md` records the page-by-page educational review of the reconstructed and generated content, including residual uncertainty.
- Tests for shuffle-safe answer IDs, ungraded rows, nesting permutations, and seeded reproducibility live in `tests/data/`. The reference grader used by those tests is a test oracle in `tests/data/helpers/reference-grader.ts`; the production grading engine belongs to the later core task.
