# Renderer interface map

This map records the Task 5 preparation review against the current domain contracts and WEB1 data.

## Renderer contract

React adapters should receive a complete controlled answer and emit only stable IDs.

```ts
type QuestionRendererProps = {
  question: Question
  answer: AnswerValue
  onChange: (next: AnswerValue) => void
  mode: 'exam' | 'review'
  feedback?: QuestionGradeResult
  idPrefix?: string
}
```

Renderers do not grade, read answer keys, persist state, branch on course IDs, mutate incoming answers, or emit labels and positions. Clear values use `null`, `[]`, or `{}` according to the family. Unknown types render an accessible fallback.

## Family contracts

| Family | Answer | Interaction |
|---|---|---|
| `single-select` | option ID or `null` | Native radio group |
| `multi-select` | stable option ID array | Native checkbox group |
| `matrix` | `rowId -> column string` | Independent row controls, including ungraded rows |
| `matching` | `fragmentId -> targetId` | Drag plus select-then-place and keyboard fallback |
| `categorisation` | `tileId -> categoryId` | Drag plus select-then-place, move, and return-to-bank |
| `code-completion` | `slotId -> tokenId` | Inline slots, token bank, replacement, removal, token reuse |
| `code-annotation` | `targetId -> annotationId` | Range highlights or labelled markers, plus keyboard fallback |
| `visual-choice` | choice ID or `null` | Native radio group with per-choice layouts |
| `visual-completion` | `cellId -> tileId` | Preview cells, tile placement, replacement, and removal |

Stable IDs remain unchanged when options, targets, categories, tokens, or tiles are reordered. Matrix column strings are emitted unchanged while labels are humanized for display.

## Strict exam mode

When `mode === 'exam'`, do not render explanations, grading expectations, accepted alternatives, source notes, provenance hints, learning objectives, generation seeds, feedback text, correctness classes, expected IDs, or accepted-answer descriptions. Do not prefill visual completion with the expected after-state or execute imported code. Review mode may show points, explanations, accepted/submitted descriptions, row/assignment detail, provenance, and ungraded exclusions.

## Keyboard and touch fallback

Drag-capable families use real buttons for bank tiles and zones. Selecting a tile then activating a zone with Enter or Space must perform the same operation as native drag. Escape cancels selection. Delete or Backspace removes an assignment. Replacement returns the previous item to the bank. `aria-live="polite"` announces placement and removal without revealing correctness.

## WEB1 coverage

WEB1 exercises all families except `code-annotation`. Task 5 must add a small synthetic annotation fixture to prove range highlighting and marker fallback. Reconstructed and generated visual-choice questions use per-choice layouts. Page 10 visual completion uses page-level browser-preview material for the static before state.

## Task 5 decisions

- Define a React-specific registry adapter while leaving generic domain registries course-independent.
- Use per-choice visual layout as authoritative and render defensively for missing or malformed cells.
- Keep matrix column values as raw stable strings and humanize labels in the UI.
- Add optional code language metadata or a documented default for syntax labels.
- Keep categorisation as one category per tile because the existing answer and grader contract are single-assignment and no shipped content uses reuse.
- Validate or defensively handle annotation offsets and provide labelled-marker fallback.
- Treat generated questions without explanations as valid review records with a neutral fallback.
