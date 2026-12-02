# Import format

An import is a JSON object with a schema version and course-scoped collections. The validator checks stable IDs, ownership, supported question types, references, provenance, and grading rules before a bundle reaches the registry.

The initial bundle shape is:

```json
{
  "schemaVersion": 1,
  "course": {
    "id": "course-id",
    "title": "Course title",
    "topics": [{ "id": "topic-id", "title": "Topic title" }],
    "defaultLanguage": "javascript",
    "blueprintIds": ["blueprint-id"]
  },
  "blueprints": [],
  "questionBanks": [],
  "exams": []
}
```

## Stable identifiers

IDs are strings and are unique within their collection and course. A new bundle must use a unique course ID. Answers reference option, row, tile, category, and slot IDs instead of array positions. This keeps grading stable when a renderer shuffles visible options.

Questions include a course ID, provenance value, topic IDs, difficulty, supported question type, learner-facing prompt, and a grading rule. Provenance uses `reconstructed`, `repaired`, or `generated`. A question with unresolved source constraints can use an `ungraded` rule and a source note so it does not reduce the score denominator.

Materials are serializable records such as text, code, table, diagram, image, math, or browser preview. Code records may declare any language, including `java`, `html`, `css`, `javascript`, and `json`. Imported code is rendered as data and is never executed.

Use `type: "uml"` for a rendered class diagram. Provide a title, an equivalent text description, class names and positions (`x`, `y`), and relations whose `from` and `to` name existing classes. Diamonds are drawn at `from`; a generalization triangle is drawn at `to`. Either end of an association can carry a multiplicity.

Pages in a `practiceOnly` exam can share a `practiceGroup`. Topic practice selects one eligible page per group and rotates to the next page on retry. For a `code-completion` question, `inputMode: "typed"` turns slots into text inputs. Use literal snippets as the grading values and `acceptedAlternatives` on slots for other accepted forms.

## Synthetic Java example

`data/demo/synthetic-java-bank.json` contains a clearly labelled synthetic Java course with its own topic IDs, a short exam blueprint, Java code material, and a matrix question. It is a data-only extension example and contains no authentic PRO1 content. The text/matrix fixture in `data/demo/text-matrix-fixture.json` proves that a non-programming course can use the same generic model.

Validate a file from the repository root with:

```bash
npm run validate:data -- data/demo/synthetic-java-bank.json
```

## Adding a course

1. Create a unique course ID and define its topics.
2. Add one or more blueprints with that course ID, its page structure, language, and scoring configuration. A blueprint without a duration provides untimed practice.
3. Add stable-ID questions and grading rules to a course-owned bank.
4. Assemble exam pages from course-owned questions and shared materials. Mark an exam `practiceOnly` to use its questions for topic practice on the course dashboard.
5. Run schema validation before registering the bundle.
6. Add course-specific content under `src/data` only when it is approved for tracking. Keep private imports under `data/local`.

The shared renderer and grader registries are extended only when a course needs a genuinely new interaction type. Adding Java questions that use an existing type remains data-only.
