import { useDialogBehaviour } from './dialog-behaviour';
import { Bilingual } from '../../components/questions/answer-controls';
import type { AttemptKind } from '../../core/attempts/attempt-service';

/** One question referenced by the submission confirmation. */
export interface SubmissionEntry {
  pageIndex: number;
  localNumber: number;
}

function countLine(count: number, adjective: string): string {
  return count === 1 ? `1 question is ${adjective}.` : `${count} questions are ${adjective}.`;
}

/**
 * The strict submission confirmation.
 *
 * Lists what submitting would lock in - unanswered, partly answered, and
 * flagged items, referenced by page and page-local number - and nothing about
 * the answer key. Submitting is always the learner's explicit choice.
 */
export function SubmissionDialog({
  kind,
  unanswered,
  partial,
  flagged,
  onConfirm,
  onCancel,
}: {
  kind: AttemptKind;
  unanswered: SubmissionEntry[];
  partial: SubmissionEntry[];
  flagged: SubmissionEntry[];
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const dialogRef = useDialogBehaviour(onCancel);
  const practice = kind === 'practice';

  const entryLabel = (entry: SubmissionEntry): string =>
    `Page ${entry.pageIndex + 1}, Question ${entry.localNumber}`;

  return (
    <div
      className="dialog-backdrop"
      onMouseDown={onCancel}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={practice ? 'Finish this practice round' : 'Submit this exam'}
        tabIndex={-1}
        className="dialog submission-dialog"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <h2>
          {practice ? <Bilingual en="Finish this practice round?" da="Vil du afslutte denne øvelse?" /> : 'Submit this exam?'}
        </h2>
        <p>{unanswered.length === 0 ? 'Every question has an answer.' : countLine(unanswered.length, 'unanswered')}</p>
        <p>{partial.length === 0 ? 'No question is partly answered.' : countLine(partial.length, 'partly answered')}</p>
        <p>{flagged.length === 0 ? 'No question is flagged for review.' : countLine(flagged.length, 'flagged for review')}</p>

        {unanswered.length > 0 ? (
          <section>
            <h3>Unanswered questions</h3>
            <ul className="submission-list">
              {unanswered.map((entry) => (
                <li key={`unanswered-${entry.pageIndex}-${entry.localNumber}`}>{entryLabel(entry)}</li>
              ))}
            </ul>
          </section>
        ) : null}
        {partial.length > 0 ? (
          <section>
            <h3>Partly answered questions</h3>
            <ul className="submission-list">
              {partial.map((entry) => (
                <li key={`partial-${entry.pageIndex}-${entry.localNumber}`}>{entryLabel(entry)}</li>
              ))}
            </ul>
          </section>
        ) : null}
        {flagged.length > 0 ? (
          <section>
            <h3>Flagged for review</h3>
            <ul className="submission-list">
              {flagged.map((entry) => (
                <li key={`flagged-${entry.pageIndex}-${entry.localNumber}`}>{entryLabel(entry)}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="dialog-actions">
          <button
            type="button"
            className="app-button"
            onClick={onConfirm}
            aria-label={practice ? 'Finish practice now' : undefined}
            aria-describedby={practice ? 'confirm-finish-practice-da' : undefined}
          >
            {practice ? (
              <Bilingual en="Finish practice now" da="Afslut øvelsen nu" daId="confirm-finish-practice-da" />
            ) : 'Submit exam now'}
          </button>
          <button type="button" className="app-button is-quiet" onClick={onCancel}>
            Keep working
          </button>
        </div>
      </div>
    </div>
  );
}
