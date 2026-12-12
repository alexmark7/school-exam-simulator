# WEB1 content review

This report records the independent educational review of the migrated WEB1 content: every reconstructed question was re-solved from its shared code and the real HTML/CSS/JavaScript semantics, every provisional key was compared against that derivation, and every repair was checked against the photographed gaps. The review also covers the seeded generated mock exam. The automated counterparts of these checks live in `tests/data/web1-accuracy.test.ts`, `tests/data/web1-content.test.ts`, and `tests/data/web1-generation.test.ts`; the review explains the judgements behind them.

Sources: `reference/web1/source/WEB1_Test_Exam_Consolidated.md` (primary reconstruction), `reference/web1/source/web1_exam_data.json` (legacy data and provisional keys), `reports/web1-note-analysis.md` (course-note coverage), `reports/web1-migration-map.md` (planned decisions).

## Reconstructed exam overview

- 12 pages in photographed order with question counts `[5, 5, 1, 5, 5, 3, 2, 2, 3, 1, 3, 5]` and 40 stable question IDs `web1.p01.q01` … `web1.p12.q05`.
- 30 questions keep `reconstructed` provenance with their visible content intact; 10 carry `repaired` provenance because visible answer content was cropped, malformed, or ambiguous.
- The separate archive bank `web1-reconstruction-archive-v1` keeps eight unrepaired originals. The Lighthouse version qualification did not change the answer choices. Page 9 question 3 originally used a matching table; the fixed exam now uses `web1.p09.q03.v2` for new attempts and keeps the original matching record for version 1 attempts.
- The Page 5 Question 1 First Name row is ungraded, carries a source note, and is excluded from the maximum score (3 points over 3 graded rows).

## Page-by-page findings

### Page 1 - HTML Fundamentals

| Question | Reviewed outcome | Notes |
| --- | --- | --- |
| q01 | `<nav>`, `<main>`, `<header>`, `<section>` semantic; `<div>`, `<span>` non-semantic. | Key inferred; prompt not captured (noted). |
| q02 | Relative page, mailto, `#fragment`, and `target="_blank"` behaviours. | Mailto label inferred; photographed malformed attribute pair preserved in the archive variant. |
| q03 | A true, B false, C true, D true. | Fully visible. |
| q04 | Any order of `<b>`, `<i>`, `<u>` opens with mirrored closes; all 6 permutations accepted, all 5 non-mirrored close orders rejected. | Fully visible; the nesting key is enumerated structurally. |
| q05 | `<table>`, `<tr>`, `<th>`/`</th>` ×2, `</tr>`, `<tr>`, `<td>`/`</td>` ×2, `</tr>`, `</table>`; reused row/header/data tokens. | `</tr>` missing from the photographed bank (repair, archived). |

### Page 2 - CSS Fundamentals

| Question | Reviewed outcome | Notes |
| --- | --- | --- |
| q01 | External CSS is reusable across pages. | Fully visible. |
| q02 | element < class < id < inline specificity. | Fully visible. |
| q03 | Inline `color: red` beats the stylesheet; `#mission p` stays blue. | Answer-choice wording omits `p` after `#awesomeProducts` (retained as photographed). |
| q04 | 100 + 2×10 + 2×5 = 130px (content-box). | Results show the corrected calculation. The archived English explanation contains the transcription `100 + 20 + 20 = 130px`. |
| q05 | `#mission h2`. | Fully visible. |

### Page 3 - Responsive Design

| Question | Reviewed outcome | Notes |
| --- | --- | --- |
| q01 | At 400px both `max-width` queries match; the last one (500px) wins, so one column. | Only options A and B were visible and neither is correct; option "1" added (repair, archived). |

### Page 4 - CSS Grid

| Question | Reviewed outcome | Notes |
| --- | --- | --- |
| q01 | A spans both columns of row 1; B and C fill row 2; D takes row 3 column 1 with an empty cell beside it. | Layout C reconstructed from the code and cropped diagram (repair, archived). |
| q02 | `grid-column: 1 / 3` spans both columns. | Fully visible. |
| q03 | Without `.a`: plain 2 × 2 auto-placement. | Layout D inferred from the code and the cropped C/D fragment (repair, archived). |
| q04 | `gap` adds space between items. | Fully visible. |
| q05 | The fifth item fills the empty cell beside D in the existing third row. | Visible options A-D contain no defensible answer; option E added (repair, archived). |

### Page 5 - HTML Forms and Validation

| Question | Reviewed outcome | Notes |
| --- | --- | --- |
| q01 | Email format check true; age above 65 false; comment single-line false. | First Name constraints not captured: row ungraded with a source note and excluded from the maximum. |
| q02 | Name-attribute pairs, address-bar visibility, and default GET. | Opening form attributes missing: GET default is an explicit `assumed`-confidence assumption. |
| q03 | "This is the WEB1 exam" (20 chars ≥ minlength 10) and the empty value (textarea not required). | Original was single-select; repaired to multi-select (archive keeps the single-select form). |
| q04 | Only `123-45-678` matches `[0-9]{3}-[0-9]{2}-[0-9]{3}`. | Fully visible. |
| q05 | Ages 16 invalid, 64/18 valid; emails `@via.dk` and `student.via.dk` invalid, the other two valid; phones `33344555` invalid, `333-44-555` and `777-88-999` valid. | "out HTML form" typo retained as photographed. |

### Page 6 - Web Accessibility

| Question | Reviewed outcome | Notes |
| --- | --- | --- |
| q01 | Skip links jump to important content. | Fully visible. |
| q02 | Only-blind false; source order true; contrast true; removing CSS true. | "blind user" wording retained as photographed. |
| q03 | Poor contrast, generic link text, missing alt. | The reconstructed key includes generic link text. Lighthouse documents descriptive link text as an SEO audit, while contrast and missing alternative text are accessibility audits. The reconstructed question retains its key. |

### Page 7 - JavaScript Variable Scope

| Question | Reviewed outcome | Notes |
| --- | --- | --- |
| q01 | The shadowed local `"Hi"` prints first. | Fully visible. |
| q02 | Global unchanged false; local scope true; two variables true. | Fully visible. |

### Page 8 - JavaScript Variable Declarations

| Question | Reviewed outcome | Notes |
| --- | --- | --- |
| q01 | const / var / let as classified; targets reusable. | Reusable-options remark merged into the prompt. |
| q02 | Assigning to `const` throws before logging. | Fully visible. |

### Page 9 - JavaScript Functions

| Question | Reviewed outcome | Notes |
| --- | --- | --- |
| q01 | `calculate(5)` → 10 → `"Result: 10"`. | Fully visible. |
| q02 | The global `x` keeps 10. | Fully visible. |
| q03 | Function name, return statement, parameter, function call, argument. | New attempts use `web1.p09.q03.v2`. Saved version 1 attempts use the original matching table and key. |

The consolidated source places the pointers on `calculate` in the function declaration, `return x;`, `value` in the parameter list, the start of `calculate(5)`, and its argument `5`. The call marker covers the identifier so it has a separate hit area from the argument. Questions 1 and 2 use the shared code above the questions. Question 3 displays the same code with its interactive markers.

### Page 10 - DOM Manipulation

| Question | Reviewed outcome | Notes |
| --- | --- | --- |
| q01 | Heading: "WEB1 Exam", black, large. Paragraph: "Ready", red, small. | Original tiles unlettered; letters plus text/colour/size metadata added (repair, archived). Relative font sizes rather than photographed pixels. |

### Page 11 - JavaScript Event Handling

| Question | Reviewed outcome | Notes |
| --- | --- | --- |
| q01 | First click shows "Running". | Fully visible. |
| q02 | Fourth click shows "Ready" (toggle parity). | Fully visible. |
| q03 | Handler, registration, event type, content update. | Fully visible. |

### Page 12 - JSON and Fetch API

| Question | Reviewed outcome | Notes |
| --- | --- | --- |
| q01 | Two objects. | Fully visible. |
| q02 | `data[1].name` → "Mouse". | Fully visible. |
| q03 | `JSON.stringify` prints the array as one JSON text string. | Photographed option shows outer single quotes; console does not display them (ambiguity preserved in provenance). |
| q04 | Request, convert, index, name access. | Fully visible. |
| q05 | `.catch` handles the rejected promise; HTTP statuses need an explicit `response.ok` check (recorded in the explanation and provenance). | Fully visible. |

## Generated mock exam review

The generated mock mirrors the 12-page structure with 25 questions grouped around shared page materials. Every generated question records source references, a learning objective, `generated` provenance, and its per-item seed; every answer is recomputed from the generated scenario, which the tests verify by re-parsing the generated materials (box-model width, media-query thresholds, grid geometry, phone pattern, age bounds, shadowed values, nested-call factors, closure start, DOM text/colour, click parity, JSON records).

Note-backed concepts absent from the photographed exam are included where the note archive supports them, each flagged with the uncertainty note that it may exceed the photographed scope: CSS inheritance (p02), Flexbox wrapping (p03), meaningful alt text and keyboard focus (p06), closures (p09), textContent versus innerHTML (p10), handler removal (p11), the `response.ok` status check and async/await rewrites (p12). These are practice expansion, not claims about the photographed exam.

## Seeded variation contract

- Per-item seed: `web1:v1:<attemptSeed>:<baseQuestionId>` (`deriveQuestionSeed`), hashed with FNV-1a into a mulberry32 generator.
- Same seed reproduces identical item IDs, prompts, options, and answers; a different seed produces a changed but valid variation that still passes the full bundle validator.
- Safe variation dimensions: option and target order, matrix column order, category order, token-bank order, product values and indexes, CSS values, viewport thresholds, grid dimensions, form patterns and candidate values, JavaScript names and values, click counts, DOM text, and JSON records.
- Answer option IDs derive from option content, never from correctness wording, so option order never changes which ID is expected.

## Residual uncertainty

- The official exam duration, grading weights, and answer key are not verified anywhere in the sources; the 60-minute reconstructed duration and 45-minute generated duration are provisional practice settings.
- Page 4 Questions 1 and 3 keep only the layouts that could be reconstructed; further photographed options, if any existed, are not invented.
- Page 12 Question 3 keeps the photographed outer quotes in the option text; learners reviewing the explanation are told the console shows the string without quotes.
- The archive bank records the photographed state of the repaired items and is intentionally not registered as a learner exam.
