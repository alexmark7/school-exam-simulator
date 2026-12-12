# WEB1 migration map

This map was prepared from the supplied consolidated reconstruction, legacy JSON, and interactive prototype. It is an implementation aid. The consolidated reconstruction remains the primary source.

## Fixed reconstruction shape

The reconstructed exam has 12 pages and 40 questions with counts `[5, 5, 1, 5, 5, 3, 2, 2, 3, 1, 3, 5]`.

| Page | Topic | Question IDs |
|---|---|---|
| 1 | HTML Fundamentals | `web1.p01.q01`–`q05` |
| 2 | CSS Fundamentals | `web1.p02.q01`–`q05` |
| 3 | Responsive Design | `web1.p03.q01` |
| 4 | CSS Grid | `web1.p04.q01`–`q05` |
| 5 | HTML Forms and Validation | `web1.p05.q01`–`q05` |
| 6 | Web Accessibility | `web1.p06.q01`–`q03` |
| 7 | JavaScript Variable Scope | `web1.p07.q01`–`q02` |
| 8 | JavaScript Variable Declarations | `web1.p08.q01`–`q02` |
| 9 | JavaScript Functions | `web1.p09.q01`, `web1.p09.q02`, `web1.p09.q03.v2` |
| 10 | DOM Manipulation | `web1.p10.q01` |
| 11 | JavaScript Event Handling | `web1.p11.q01`–`q03` |
| 12 | JSON and Fetch API | `web1.p12.q01`–`q05` |

## Question-family mapping

- `single-select` covers direct single-answer items.
- `multi-select` covers multiple accepted choices.
- `matrix` covers row-by-row true/false or option assignment.
- `matching` covers one-to-one and reusable target assignments.
- `categorisation` covers HTML semantic element grouping.
- `code-completion` covers nesting and table token banks. Page 1 Q5 needs reusable tokens. Page 1 Q4 needs structural nesting metadata.
- `code-annotation` covers the five pointers on Page 9 Q3.
- `visual-choice` covers Page 4 grid alternatives. Each choice needs its own layout cells, positions, spans, and labels.
- `visual-completion` covers Page 10 browser-output tiles with stable output-cell IDs.

Stable IDs should use `web1.pNN.qNN` for questions and explicit IDs for every option, row, column, tile, category, slot, material, and layout cell. Stable IDs must remain independent of display order.

## Source gaps and repaired records

- `web1.p01.q01` has a reconstructed prompt and inferred key.
- `web1.p01.q02` normalizes an inferred mailto description and malformed source details.
- `web1.p01.q05` adds a visible closing row token and requires token reuse.
- `web1.p03.q01`, `web1.p04.q01`, `web1.p04.q03`, and `web1.p04.q05` include inferred or added options because source choices were cropped.
- `web1.p05.q02` assumes default GET behavior because opening form attributes are missing.
- `web1.p05.q03` is repaired as multi-select because the optional textarea accepts both an empty value and a value meeting `minlength`.
- `web1.p06.q03` is repaired and version-qualified because Lighthouse classifications can vary.
- `web1.p09.q03.v2` places the five pointers in the JavaScript for new attempts. The original matching item, `web1.p09.q03`, remains available to saved version 1 attempts under its original grading.
- `web1.p10.q01` adds stable tile labels and visual metadata.
- `web1.p12.q03` preserves the ambiguity around outer quotes in `JSON.stringify` output.
- `web1.p12.q05` explains that `.catch()` handles rejected promises while `response.ok` is required for HTTP-status handling.
- Page 5 Q1’s missing First Name constraint row must be `graded: false` and excluded from the maximum score.

## Seeded variation boundary

Use a deterministic seed derived from the attempt seed and base question ID, for example `hash("web1:v1:" + attemptSeed + ":" + baseQuestionId)`. Keep the base question ID in generated provenance and record the seed.

Safe generated variations include option and target order, matrix column order, category order, token-bank order, product values and indexes, CSS values, viewport thresholds, Grid dimensions, form patterns and candidate values, JavaScript names and values, click counts, DOM text, and JSON records. Every changed answer must be recomputed from the generated scenario. Repaired reconstructed items remain fixed in reconstructed mode.

## Notes-backed expansion

Generated WEB1 practice may add note-backed topics absent from the photographed reconstruction. Candidate coverage includes semantic HTML, links and paths, tables, forms and native validation, selectors, cascade and specificity, box model, Grid, Flexbox, responsive design, accessibility, ARIA, skip links, keyboard focus, contrast, variables, scope, closures, functions, events, DOM, JSON, Fetch, promises, arrays, objects, and Web Storage.

Every generated question records source file paths and headings, a learning objective, generated provenance, and a practice label. The archive contains multiple dated snapshots. Prefer revised `2026-11-09` topic/session material where available and record uncertainty when a concept may exceed the original WEB1 syllabus.
