# Bilingual PRO1 oral practice implementation plan

> **For agentic workers:** Execute inline with tests first. Steps use checkbox syntax.

**Goal:** Add authentic Danish-first PRO1 oral practice and Danish descriptions for every built-in question, then verify the entire simulator.

**Architecture:** Keep `Question.prompt` as the original English and add `promptDa` without changing question IDs or grading. Generate translations for dynamic WEB1 prompts using the same parameters as English. Add a dedicated, lazy-loaded PRO1 oral worksheet rather than converting spoken explanations and live code into auto-graded questions.

**Tech stack:** React, TypeScript, Vitest, Playwright, Java 17+ for independent sample checks.

## Scope and choices

- Each question description is available in Danish and English. Existing answer options, identifiers, and source code stay as authored. Oral prompts, clarifications, and rubrics are bilingual.
- Use the UML-to-live-coding portion of the provided mock transcript as the source for exercise structure. Publish original examples, not the transcript, participant details, or purported official questions.
- Three oral cases, one at a time: greenhouse filtering, museum counting, and bike hire lookup. Each covers UML, private fields, constructors and `this`, inheritance and `super`, accessors and validation, single/list relationships, and a loop task. No stream pipelines or lambda exercises; Java `List` is used as a standard collection type, not as an interface implementation exercise.
- No browser execution, microphone, or automated grade. Provide a Java starter for the learner’s IDE and self-review with reference code. Use a 25-minute practice target, not a rule for the official exam.

The source exercise runs roughly 28:34–58:19 in the provided mock recording, with list-task variants described in the closing feedback. The cases practise the same skills; they are not reproductions of the official draw pool.

## Tasks

- [x] Add failing coverage for missing Danish prompts in every built-in bank and for dynamic WEB1 prompt parameters. Implement `promptDa`, bilingual rendering in `QuestionRenderer`, author translations and regenerate the tracked WEB1 export.
- [x] Add failing browser coverage for the PRO1 oral link, Danish and English prompts, case selection, and hidden-then-revealed solutions. Add `#/course/pro1/oral`, compact practice UI, and authored cases. Compile/run starter files and solution checks independently.
- [x] Verify WEB1/PRO1 launches, grading, resume, flags, retry/history, topic practice, course isolation, oral practice, removed import, and mobile layouts. Run all unit and browser tests, lint, typecheck, data validation, git diff checks and the Pages build.

Release check: verify the mounted site and oral route in Chromium after Pages deploys.
