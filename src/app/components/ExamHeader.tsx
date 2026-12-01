import { AppLink } from './AppLink';
import { formatClock } from '../state/format';
import type { AppStore } from '../state/app-store';

/** The running exam's header: course context, title, timing, and actions. */
export function ExamHeader({
  store,
  courseId,
  courseTitle,
  examTitle,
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
  pageIndex: number;
  pageCount: number;
  elapsedSeconds: number;
  /** Blueprint practice time left, or null when the exam has no duration. */
  remainingSeconds: number | null;
  overviewOpen: boolean;
  onToggleOverview: () => void;
  onSubmit: () => void;
}) {
  return (
    <header className="exam-header">
      <p className="eyebrow">{courseTitle}</p>
      <h2>{examTitle}</h2>
      <p className="exam-meta">
        <span>
          Page {pageIndex + 1} of {pageCount}
        </span>
        <span>Elapsed {formatClock(elapsedSeconds)}</span>
        {remainingSeconds === null ? null : remainingSeconds > 0 ? (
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
          onClick={onToggleOverview}
        >
          Exam overview
        </button>
        <AppLink to={{ name: 'course', courseId }} store={store}>
          Course dashboard
        </AppLink>
        <AppLink to={{ name: 'landing' }} store={store}>
          Back to course selection
        </AppLink>
        <button type="button" className="app-button" onClick={onSubmit}>
          Submit exam
        </button>
      </div>
    </header>
  );
}
