import { Bilingual } from '../../components/questions/answer-controls';

/** Previous/next page navigation with an honest page counter. */
export function PageNavigator({
  pageIndex,
  pageCount,
  onPrevious,
  onNext,
  onFinish,
  practice,
  onOverview,
}: {
  pageIndex: number;
  pageCount: number;
  onPrevious: () => void;
  onNext: () => void;
  onFinish: () => void;
  practice: boolean;
  onOverview: () => void;
}) {
  const lastPage = pageIndex === pageCount - 1;
  const finishLabel = practice ? 'Finish practice' : 'Finish exam';
  return (
    <nav className="page-navigator page-nav-bar" aria-label="Page navigation">
      <button
        type="button"
        className="app-button is-quiet"
        disabled={pageIndex === 0}
        aria-label="Go to previous page"
        onClick={onPrevious}
      >
        Previous page
      </button>
      <span aria-hidden="true" className="page-counter">
        Page {pageIndex + 1} of {pageCount}
      </span>
      {pageCount > 1 ? (
        <button type="button" className="app-button is-quiet" onClick={onOverview} aria-label="Open page overview">
          Overview
        </button>
      ) : null}
      <button
        type="button"
        className={lastPage ? 'app-button' : 'app-button is-quiet'}
        aria-label={lastPage ? finishLabel : 'Go to next page'}
        aria-describedby={lastPage ? 'page-finish-da' : undefined}
        onClick={lastPage ? onFinish : onNext}
      >
        {lastPage ? (
          <Bilingual en={finishLabel} da={practice ? 'Afslut øvelse' : 'Afslut prøve'} daId="page-finish-da" />
        ) : 'Next page'}
      </button>
    </nav>
  );
}
