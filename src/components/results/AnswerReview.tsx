import { Fragment } from 'react';
import type { AnswerValue, CodeCompletionQuestion, JsonValue, Question } from '../../domain/types';
import type { KeyedAssignmentGrade, MatrixRowGrade, QuestionGradeResult } from '../../core/grading/result-types';
import { Bilingual } from '../questions/answer-controls';
import { annotationLineDa, layoutAnnotationLines } from '../questions/annotation-layout';
import { describeBrowserTile, humanizeLabel } from '../questions/drag-state';
import { CodeBlock, CodeText } from '../questions/CodeBlock';
import { highlightCode } from '../questions/code-syntax';
import { FormattedText, OptionText } from '../questions/FormattedText';
import { danish, englishLabel } from '../questions/danish';

/**
 * The score and accepted answers come from the review feedback. The question
 * and submitted answer provide display context, such as the annotated code.
 */

interface LabelEntry {
  en: string;
  da?: string;
}

interface LabelIndex {
  byId: Map<string, LabelEntry>;
  /** English label text → Danish label text, for translating grader descriptions. */
  daByEnglish: Map<string, string>;
  displayedKeys: Map<string, string>;
  legacyDisplayLabels: Map<string, string>;
}

function buildLabelIndex(question: Question): LabelIndex {
  const byId = new Map<string, LabelEntry>();
  const daByEnglish = new Map<string, string>();
  const displayedKeys = new Map<string, string>();
  const legacyDisplayLabels = new Map<string, string>();
  const add = (id: string, en: string, da?: string) => {
    const english = englishLabel(en, da);
    if (english !== en) legacyDisplayLabels.set(en, english);
    if (!byId.has(id)) byId.set(id, { en, ...(da === undefined ? {} : { da }) });
    if (da !== undefined && da.trim() !== '' && !daByEnglish.has(english)) {
      daByEnglish.set(english, da);
    }
  };

  switch (question.type) {
    case 'single-select':
    case 'multi-select':
      question.options.forEach((option) => add(option.id, option.label, option.labelDa));
      break;
    case 'matrix':
      question.rows.forEach((row) => add(row.id, row.label, row.labelDa));
      question.columns.forEach((column, index) => {
        const columnDa = question.columnsDa?.[index];
        add(column, humanizeLabel(column), columnDa);
        if (columnDa !== undefined && columnDa.trim() !== '' && !daByEnglish.has(column)) {
          daByEnglish.set(column, columnDa);
        }
      });
      break;
    case 'matching':
      question.fragments.forEach((fragment) => add(fragment.id, fragment.label, fragment.labelDa));
      question.targets.forEach((target) => add(target.id, target.label, target.labelDa));
      break;
    case 'categorisation':
      question.tiles.forEach((tile) => add(tile.id, tile.label, tile.labelDa));
      question.categories.forEach((category) => add(category.id, category.label, category.labelDa));
      break;
    case 'code-completion':
      question.slots.forEach((slot) => add(slot.id, slot.id));
      (question.tokens ?? []).forEach((token) => add(token.id, token.label, token.labelDa));
      break;
    case 'code-annotation': {
      const layout = layoutAnnotationLines(question);
      const displayLabels = new Map(layout?.lines.flatMap(({ entry }) => entry ? [[entry.target.id, entry.target.label]] : []));
      question.targets.forEach((target, index) => {
        const label = displayLabels.get(target.id) ?? target.label ?? `Target ${index + 1}`;
        const labelDa = annotationLineDa(label) ?? (typeof target.labelDa === 'string' ? target.labelDa : undefined);
        if (target.label && label !== target.label) displayedKeys.set(target.label, label);
        add(target.id, label, labelDa);
      });
      question.annotations.forEach((annotation) => add(annotation.id, annotation.label, annotation.labelDa));
      break;
    }
    case 'visual-choice':
      question.choices.forEach((choice) => add(choice.id, choice.label, choice.labelDa));
      break;
    case 'visual-completion':
      question.tiles.forEach((tile) => add(tile.id, describeBrowserTile(tile)));
      question.cells.forEach((cell) => {
        const labelDa = typeof cell.labelDa === 'string' ? cell.labelDa : undefined;
        add(cell.id, typeof cell.label === 'string' ? cell.label : cell.id, labelDa);
      });
      break;
  }

  return { byId, daByEnglish, displayedKeys, legacyDisplayLabels };
}

function displayDescription(description: string, labels: LabelIndex): string {
  for (const [legacyLabel, displayLabel] of labels.legacyDisplayLabels) {
    description = description.replaceAll(legacyLabel, () => displayLabel);
  }
  if (!labels.displayedKeys.size) return description;
  return description.replace(/(^|; )([^;]+?)(?= → )/g, (original, separator: string, key: string) => {
    const displayed = labels.displayedKeys.get(key);
    return displayed ? `${separator}${displayed}` : original;
  });
}

/**
 * Adds the Danish label under a grader description when every part of the
 * description is a question label we know. Descriptions contain submitted code
 * and answer values too, so unknown text is kept exactly as the grader wrote it.
 */
function danishDescription(
  description: string,
  labels: LabelIndex,
  matrix: boolean,
): string | undefined {
  const direct = labels.daByEnglish.get(description);
  if (direct !== undefined) return direct;

  const separator = matrix ? ': ' : ' → ';
  const segments = matrix ? description.split('; ') : description.split(/; (?!→ )/);
  let translated = false;
  const localized = segments.map((segment) => {
    const whole = labels.daByEnglish.get(segment);
    if (whole !== undefined) {
      translated = true;
      return whole;
    }
    const splitAt = matrix ? segment.lastIndexOf(separator) : segment.indexOf(separator);
    if (splitAt < 0) return segment;
    const key = segment.slice(0, splitAt);
    const value = segment.slice(splitAt + separator.length);
    const keyDa = labels.daByEnglish.get(key);
    const valueDa = labels.daByEnglish.get(value);
    if (keyDa === undefined && valueDa === undefined) return segment;
    translated = true;
    return `${keyDa ?? key}${separator}${valueDa ?? value}`;
  });

  return translated ? localized.join('; ') : undefined;
}

function localesFor(labels: LabelIndex, id: string, humanize = false): LabelEntry {
  return labels.byId.get(id) ?? { en: humanize ? humanizeLabel(id) : id };
}

function AnswerLabel({ labels, id, language }: { labels: LabelIndex; id: string; language?: string }) {
  const label = labels.byId.get(id);
  return <Bilingual en={label?.en ?? id} da={label?.da} formatCode={label !== undefined} language={language} />;
}

function completeExample(question: CodeCompletionQuestion, answer: JsonValue | undefined): string | undefined {
  if (!answer || typeof answer !== 'object' || Array.isArray(answer)) return undefined;
  const slots = new Set(question.slots.map(({ id }) => id));
  const tokens = new Map(question.tokens?.map(({ id, label }) => [id, label]));
  let filled = false;
  let incomplete = false;
  const code = question.code.replace(/\{\{([^{}]+)\}\}/g, (original, key: string) => {
    const id = key.trim();
    if (!slots.has(id)) return original;
    const value = Object.hasOwn(answer, id) ? answer[id] : undefined;
    const snippet = typeof value === 'string'
      ? question.inputMode === 'typed' ? value : tokens.get(value)
      : undefined;
    if (snippet === undefined) {
      incomplete = true;
      return original;
    }
    filled = true;
    return snippet;
  });
  return filled && !incomplete ? code : undefined;
}

function singleLineReview(question: Question, answer: AnswerValue, feedback: QuestionGradeResult) {
  if (question.type !== 'code-annotation' || question.annotations.length !== 1) return undefined;
  const { acceptedAnswers, maxPoints } = feedback;
  if (maxPoints <= 0 || !Array.isArray(acceptedAnswers) || acceptedAnswers.length === 0) return undefined;
  const layout = layoutAnnotationLines(question);
  if (!layout) return undefined;

  const markerId = question.annotations[0].id;
  const findLine = (placement: unknown) => {
    if (!placement || typeof placement !== 'object' || Array.isArray(placement)) return undefined;
    const entries = Object.entries(placement);
    if (entries.length !== 1 || entries[0][1] !== markerId) return undefined;
    const line = layout.lines.find(({ entry }) => entry?.target.id === entries[0][0]);
    return line?.entry && { label: line.entry.target.label, code: line.text.trimStart() };
  };

  const submitted = findLine(answer);
  if (feedback.answered && !submitted) return undefined;
  const accepted = acceptedAnswers.map(findLine).filter((line) => line !== undefined);
  if (accepted.length !== acceptedAnswers.length) return undefined;
  return { submitted, accepted };
}

function ReviewedLine({ label, code, language }: { label?: string; code: string; language?: string }) {
  return (
    <>
      {label !== undefined ? <Bilingual en={label} da={annotationLineDa(label)} /> : null}
      <pre className="code-pre review-code">
        <code><CodeText code={code} tokens={highlightCode(code, language)} /></code>
      </pre>
    </>
  );
}

function reviewStatus(feedback: QuestionGradeResult): { status: string; label: string } {
  if (feedback.mode === 'ungraded') {
    return { status: 'ungraded', label: 'Not graded' };
  }
  if (!feedback.answered) {
    return { status: 'unanswered', label: 'Not answered' };
  }
  if (feedback.correct) {
    return { status: 'correct', label: 'Correct' };
  }
  if (feedback.points > 0) {
    return { status: 'partial', label: 'Partially correct' };
  }
  return { status: 'incorrect', label: 'Incorrect' };
}

function RowDetail({
  row,
  labels,
  matrix,
}: {
  row: MatrixRowGrade;
  labels: LabelIndex;
  matrix: boolean;
}) {
  const status = row.graded
    ? row.answered
      ? row.correct
        ? 'Correct'
        : 'Incorrect'
      : 'Not answered'
    : 'Not graded — excluded from the score';
  const expected = localesFor(labels, row.expected ?? '', matrix);
  const submitted =
    typeof row.submitted === 'string' ? localesFor(labels, row.submitted, matrix) : undefined;
  return (
    <li
      className="review-row"
      data-correct={row.graded && row.answered ? (row.correct ? 'true' : 'false') : undefined}
      data-ungraded={row.graded ? undefined : 'true'}
    >
      <span className="review-key">
        <AnswerLabel labels={labels} id={row.rowId} />
      </span>
      <span className="review-item-status">{status}</span>
      {row.graded && row.expected !== undefined ? (
        <span className="review-expected">
          Expected: <Bilingual en={expected.en} da={expected.da} formatCode />
        </span>
      ) : null}
      {submitted !== undefined ? (
        <span className="review-submitted">
          Your answer: <Bilingual en={submitted.en} da={submitted.da} formatCode />
        </span>
      ) : null}
    </li>
  );
}

function AssignmentDetail({
  assignment,
  labels,
}: {
  assignment: KeyedAssignmentGrade;
  labels: LabelIndex;
}) {
  return (
    <li
      className="review-assignment"
      data-correct={assignment.answered ? (assignment.correct ? 'true' : 'false') : undefined}
    >
      <span className="review-key">
        <AnswerLabel labels={labels} id={assignment.keyId} />
      </span>
      <span className="review-item-status">
        {assignment.answered ? (assignment.correct ? 'Correct' : 'Incorrect') : 'Not answered'}
      </span>
      <span className="review-expected">
        Expected: <AnswerLabel labels={labels} id={assignment.expected} />
      </span>
      {typeof assignment.submitted === 'string' ? (
        <span className="review-submitted">
          Your answer: <AnswerLabel labels={labels} id={assignment.submitted} />
        </span>
      ) : null}
    </li>
  );
}

export function AnswerReview({
  question,
  answer,
  feedback,
}: {
  question: Question;
  answer: AnswerValue;
  feedback: QuestionGradeResult;
}) {
  const status = reviewStatus(feedback);
  const lineReview = singleLineReview(question, answer, feedback);
  const labels = buildLabelIndex(question);
  const matrix = question.type === 'matrix';
  const acceptedDescriptions = feedback.acceptedDescriptions ?? [];
  const acceptedAnswers = feedback.acceptedAnswers ?? [];
  const reviewLanguage = 'language' in question ? question.language
    : question.material?.type === 'code' ? question.material.language : undefined;
  const typedCompletion = question.type === 'code-completion' && question.inputMode === 'typed';
  const acceptedHeading = typedCompletion ? 'Example solution' : 'Accepted answer';
  const { submittedDescription } = feedback;
  const renderDescription = (description: string, value: unknown) => {
    if (question.type === 'multi-select' && Array.isArray(value) && value.length > 0) {
      const ids = value.filter((id): id is string => typeof id === 'string' && labels.byId.has(id));
      if (ids.length === value.length) {
        return ids.map((id, index) => (
          <Fragment key={index}>
            {index === 0 ? null : '; '}
            <AnswerLabel labels={labels} id={id} language={reviewLanguage} />
          </Fragment>
        ));
      }
    }

    const shown = typedCompletion ? description : displayDescription(description, labels);
    const translation = danish(shown, danishDescription(shown, labels, matrix));
    return (
      <Bilingual
        en={typedCompletion ? shown : <OptionText text={shown} language={reviewLanguage} />}
        da={translation}
        formatCode={!typedCompletion}
        language={reviewLanguage}
      />
    );
  };
  const canShowExample = question.type === 'code-completion'
    && completeExample(question, acceptedAnswers[0]) !== undefined;
  const solution = (description: string, index: number) => {
    const example = question.type === 'code-completion' ? completeExample(question, acceptedAnswers[index]) : undefined;
    return (
      <li key={index}>
        {example === undefined ? (
          renderDescription(description, acceptedAnswers[index])
        ) : <CodeBlock code={example} language={reviewLanguage} />}
      </li>
    );
  };
  const explanation = feedback.explanation;
  const explanationDa = danish(explanation, question.explanationDa);

  return (
    <section className="answer-review" aria-label="Answer review">
      <h4 className="review-title">Review</h4>
      <p className="review-summary">
        <span className={`review-badge is-${status.status}`} data-status={status.status}>
          {status.label}
        </span>
        <span className="review-points">
          Points: {feedback.points} of {feedback.maxPoints}
        </span>
      </p>
      {!lineReview && feedback.note !== undefined ? <p className="review-note">{feedback.note}</p> : null}
      <dl className="review-facts">
        <div className="review-fact">
          <dt>Your answer</dt>
          <dd>
            {lineReview?.submitted ? (
              <ReviewedLine {...lineReview.submitted} language={reviewLanguage} />
            ) : submittedDescription === undefined ? (
              <Bilingual en="No answer submitted." da="Intet svar afleveret." />
            ) : (
              renderDescription(submittedDescription, answer)
            )}
          </dd>
        </div>
        <div className="review-fact">
          <dt>{acceptedHeading}</dt>
          <dd>
            {lineReview ? (
              <ul className="accepted-list accepted-code-list review-lines">
                {lineReview.accepted.map((line, index) => (
                  <li key={index}><ReviewedLine {...line} language={reviewLanguage} /></li>
                ))}
              </ul>
            ) : canShowExample && acceptedDescriptions.length > 1 ? (
              <>
                <ul className="accepted-list accepted-code-list">{solution(acceptedDescriptions[0], 0)}</ul>
                <details className="accepted-alternatives">
                  <summary><Bilingual en="Other accepted examples" da="Andre accepterede eksempler" /></summary>
                  <ul className="accepted-list accepted-code-list">
                    {acceptedDescriptions.slice(1).map((description, index) => solution(description, index + 1))}
                  </ul>
                </details>
              </>
            ) : acceptedDescriptions.length > 0 ? (
              <ul className={`accepted-list${canShowExample ? ' accepted-code-list' : ''}`}>
                {acceptedDescriptions.map(solution)}
              </ul>
            ) : (
              <span>Not recorded.</span>
            )}
          </dd>
        </div>
        {explanation !== undefined ? (
          <div className="review-fact review-explanation-fact">
            <dt>Explanation</dt>
            <dd>
              <div className="review-explanation">
                <p><FormattedText text={explanation} language={reviewLanguage} /></p>
                {explanationDa ? <p className="bi-da" lang="da"><FormattedText text={explanationDa} language={reviewLanguage} /></p> : null}
              </div>
            </dd>
          </div>
        ) : null}
      </dl>
      {feedback.rows !== undefined && feedback.rows.length > 0 ? (
        <div className="review-rows">
          <h5>Rows</h5>
          <ul>
            {feedback.rows.map((row) => (
              <RowDetail key={row.rowId} row={row} labels={labels} matrix={matrix} />
            ))}
          </ul>
        </div>
      ) : null}
      {!lineReview && feedback.assignments !== undefined && feedback.assignments.length > 0 ? (
        <div className="review-assignments">
          <h5>Assignments</h5>
          <ul>
            {feedback.assignments.map((assignment) => (
              <AssignmentDetail key={assignment.keyId} assignment={assignment} labels={labels} />
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
