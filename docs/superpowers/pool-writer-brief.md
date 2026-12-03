# Pool writer brief

You write exam practice questions for one note of a Danish computer-science
student's first semester (Java programming, PRO1; web development, WEB1). The
app draws random questions from these pools for drills and mock exams, so the
pool must be large, varied and test **every part** of the note. The student
complained earlier that exercises were lazy: shallow, repetitive, or not
covering what was taught. Write questions an examiner would actually set.

Repository: `/home/alex/Documents/Coding Projects/School/Sem1/school-exam-simulator`

## Read first, in order

1. The note (path in your task). Read all of it, including the code samples
   and the pitfalls.
2. `src/data/pools/builders.ts`: the only API you may use.
3. `src/data/pools/java/26-exceptions.ts`: the reference pool. Copy its style,
   its prompt tone and the shape of its `codeCheck` harnesses.

## What to write

One file, the path given in your task, exporting `pool: NotePool`:

```ts
import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = '<noteId>';
const b = poolBuilder('<courseId>', noteId, [<topicIds>]);

export const pool: NotePool = {
  noteId,
  questions: [
    // <Section name>
    b.single({ ... }),
  ],
};
```

### Size and spread

- **Target size:** at least 1.5 × the note's minimum (6 → 9 or more, 12 → 18 or
  more, 20 → 30 or more). The minimum is a hard floor, the target is the goal.
- **Sections:** every section listed in your task gets at least one question.
  Bigger sections get more. Use the section names exactly as listed; the
  builder throws on an unknown name.
- **Interaction types:** use at least 5 different builders when the minimum is
  12 or more, and at least 3 when it is 6. Where the note has code, include
  output prediction (`b.output`), bug finding (`b.bug`) and typed code
  (`b.typed`). Theory notes (design, UX, infrastructure, accessibility) lean on
  scenario-based `single`, `multi`, `matrix`, `match` and `categorise`.
- **No repeats:** no two questions test the same fact. The same idea may come
  back only with different code or a different interaction type.
- **Scenarios over recall:** prefer "here is a situation or a piece of code,
  what happens or what should you do" over "what is the definition of X".

### Quality rules

- **Test what the note teaches.** Don't go beyond it, but cover all of it,
  including the details and pitfalls.
- **One defensible answer.** In `single` and `output`, exactly one option is
  correct by the note. No "all of the above" or "none of the above".
- **Plausible distractors.** Wrong options come from real misconceptions (the
  note's pitfalls, off-by-one, confusing two similar concepts), not jokes.
  Options of similar length and form. 4 options is normal.
- **Self-contained.** A question that talks about code shows the code (`code`
  field). Never refer to "the note" or "the example above".
- **Explanations:** 1 to 3 sentences that say why the answer is right and why
  the tempting wrong answer is wrong.
- **Matrix:** 3 to 5 rows. Default columns are True / False; give custom
  `columns` when another pair reads better (e.g. Valid / Invalid,
  Block / Inline).
- **Match:** 3 to 5 pairs; **categorise:** 4 to 8 items in 2 or 3 categories.
- **Multi:** 2 or 3 correct out of 4 or 5; the prompt says "Select all that
  apply." (Danish "Vælg alle, der passer.").
- **Bug:** exactly one wrong line; the prompt says what the code should do and
  what goes wrong. The bug is a real mistake from the note, not a typo.
  Every other line must be correct.

### Typed code (`b.typed`)

- The prompt says exactly what to write so the answer is close to unique
  (names to use, what to return). Keep the typed part short: one statement,
  one expression, one header, one condition, or one small block.
- `expected` is the most natural answer. List in `alternatives` the other
  equally correct ways a student would write it (braces or none, `<= 0` vs
  `< 1`, `i++` vs `i += 1`, `"` vs `'` in JS, …). Spacing never matters; the
  grader compares tokens.
- **Java and JavaScript need `codeCheck`:** a complete program containing
  `{{answer}}` that **asserts behaviour**: it must exit non-zero
  (`throw new AssertionError(...)` in Java, `throw new Error(...)` in
  JavaScript) when the answer is wrong, and also when it is blank. Test more
  than one input. Java runs with `javac --release 17` then `java -ea`; the
  public class may have any name. JavaScript runs in Node as an ES module (no
  DOM; for DOM questions, build a tiny fake object in the harness or use a
  `single` instead).
- CSS and HTML typed questions need no `codeCheck`; be generous with
  `alternatives`.

### Output prediction (`b.output`)

- `options` are exact printed output; Java uses `System.out.print`/`println`,
  JavaScript uses `console.log`. For several lines, separate with `\n`.
- **The checker runs your code and compares what it prints with the keyed
  option.** Java code may be bare statements (wrapped in `main` with
  `java.util.*` and `java.io.*` imported), or static methods plus a `main`
  (wrapped in a class), or a full program. JavaScript runs in Node as is.
  If the shown code is only a fragment that cannot run alone, pass
  `run: '<complete program that prints the same>'`. Use `run: false` only for
  browser-only code (DOM, `fetch`, `alert`).

### Danish

- Every learner text is `{ en, da }`: prompt, options, rows, columns, tiles,
  annotations and explanation. Code and printed output stay as they are.
- Write natural Danish as used in Danish academy and university teaching, not
  word-for-word translation. Keep Java, JavaScript, CSS and HTML keywords,
  identifiers, method and property names in English (`for`-løkke,
  `String`-objekt, `display: flex`).
- Common terms: variabel, metode, klasse, objekt, instans, felt, konstruktør,
  parameter, argument, returværdi, løkke, betingelse, udtryk, sætning
  (statement), undtagelse (exception), arv, nedarvning, grænseflade or
  interface, abstrakt klasse, liste, streng, heltal, kommatal, typekonvertering,
  sammenligning, operator, element, attribut, egenskab (property), selektor,
  hændelse (event), funktion, tilbagekaldsfunktion (callback), løfte (promise),
  anmodning (request), svar (response), server, browser, tilgængelighed,
  brugervenlighed (usability), skærmlæser, formular, inputfelt.
- No English sentence may be left in a `da` field.

## Done check

Run this on your file only, and fix until it passes:

```
npm run check:pool -- <your file path>
```

It type-checks and lints the file, then checks size, sections, interaction
types, Danish, schema, repeats, every `codeCheck` (expected answer and every
alternative must pass, blank must fail) and every output question.

Write your file early (a first few questions) and grow it in place, so your
progress survives an interrupted session. If your file already exists when you
start, continue from it instead of starting over.

## Do not

- Edit any file except your own pool file. Do not register it in
  `index.ts`, the allowlist or anywhere else; the coordinator does that.
- Run `npm test`, `npm run typecheck` or `npm run check:code`: other writers
  are working at the same time, and those commands see their half-written
  files.
- Commit, stash, reset or use any git command that changes the working tree.

## Report

Reply with: the file path, the final `check:pool` line, the number of
questions per section, and any doubts (facts in the note you were unsure about,
questions you think are borderline).
