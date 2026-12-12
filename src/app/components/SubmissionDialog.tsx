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
  onJumpTo,
}: {
  kind: AttemptKind;
  unanswered: SubmissionEntry[];
  partial: SubmissionEntry[];
  flagged: SubmissionEntry[];
  onConfirm: () => void;
  onCancel: () => void;
  onJumpTo: (entry: SubmissionEntry) => void;
}) {
  const dialogRef = useDialogBehaviour(onCancel);
  const practice = kind === 'practice';

  const entryLabel = (entry: SubmissionEntry): string =>
    `Page ${entry.pageIndex + 1}, Question ${entry.localNumber}`;
  const list = (title: string, entries: SubmissionEntry[]) => entries.length > 0 ? (
    <section>
      <h3>{title}</h3>
      <ul className="submission-list">
        {entries.map((entry) => (
          <li key={`${entry.pageIndex}-${entry.localNumber}`}>
            <button type="button" className="submission-jump" onClick={() => onJumpTo(entry)}>{entryLabel(entry)}</button>
          </li>
        ))}
      </ul>
    </section>
  ) : null;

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
        <div className="dialog-body">
          {list('Unanswered questions', unanswered)}
          {list('Partly answered questions', partial)}
          {list('Flagged for review', flagged)}
        </div>
      </div>
    </div>
  );
}
