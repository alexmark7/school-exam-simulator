import { AppLink } from './AppLink';
import { Bilingual } from '../../components/questions/answer-controls';
import type { AttemptKind } from '../../core/attempts/attempt-service';
import { formatClock } from '../state/format';
import type { AppStore } from '../state/app-store';

/** The running exam's header: course context, title, timing, and actions. */
export function ExamHeader({
  store,
  courseId,
  courseTitle,
  examTitle,
  kind,
  pageIndex,
  pageCount,
  elapsedSeconds,
  remainingSeconds,
  overviewOpen,
  onToggleOverview,
  onSubmit,
}: {
  store: AppStore;
  courseId: string;
  courseTitle: string;
  examTitle: string;
  kind: AttemptKind;
  pageIndex: number;
  pageCount: number;
  elapsedSeconds: number;
  /** Blueprint practice time left, or null when the exam has no duration. */
  remainingSeconds: number | null;
  overviewOpen: boolean;
  onToggleOverview: () => void;
  onSubmit: () => void;
}) {
  const practice = kind === 'practice';
  return (
    <header className="exam-header">
      <p className="eyebrow">{courseTitle}</p>
      <h2>{examTitle}</h2>
      <p className="exam-meta">
        <span>
          Page {pageIndex + 1} of {pageCount}
        </span>
        {practice ? (
          <Bilingual en="Untimed practice" da="Øvelse uden tidsgrænse" />
        ) : (
          <span>Elapsed {formatClock(elapsedSeconds)}</span>
        )}
        {practice || remainingSeconds === null ? null : remainingSeconds > 0 ? (
          <span>Time remaining {formatClock(remainingSeconds)}</span>
        ) : (
          <span>Planned time elapsed</span>
        )}
      </p>
      <div className="exam-actions">
        <button
          type="button"
          className="app-button is-quiet"
          aria-expanded={overviewOpen}
          aria-label={practice ? 'Practice overview' : undefined}
          aria-describedby={practice ? 'practice-overview-da' : undefined}
          onClick={onToggleOverview}
        >
          {practice ? (
            <Bilingual en="Practice overview" da="Øvelsesoversigt" daId="practice-overview-da" />
          ) : 'Exam overview'}
        </button>
        <AppLink to={{ name: 'course', courseId }} store={store}>
          Course dashboard
        </AppLink>
        <AppLink to={{ name: 'landing' }} store={store}>
          Back to course selection
        </AppLink>
        <button
          type="button"
          className="app-button"
          onClick={onSubmit}
          aria-label={practice ? 'Finish practice' : undefined}
          aria-describedby={practice ? 'finish-practice-da' : undefined}
        >
          {practice ? (
            <Bilingual en="Finish practice" da="Afslut øvelse" daId="finish-practice-da" />
          ) : 'Submit exam'}
        </button>
      </div>
    </header>
  );
}
