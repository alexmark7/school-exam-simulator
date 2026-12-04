import { Bilingual } from '../../components/questions/answer-controls';

/** Previous/next page navigation with an honest page counter. */
export function PageNavigator({
  pageIndex,
  pageCount,
  onPrevious,
  onNext,
  onFinish,
  practice,
}: {
  pageIndex: number;
  pageCount: number;
  onPrevious: () => void;
  onNext: () => void;
  onFinish: () => void;
  practice: boolean;
}) {
  const lastPage = pageIndex === pageCount - 1;
  const finishLabel = practice ? 'Finish practice' : 'Finish exam';
  return (
    <nav className="page-navigator" aria-label="Page navigation">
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
