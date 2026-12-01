/** Previous/next page navigation with an honest page counter. */
export function PageNavigator({
  pageIndex,
  pageCount,
  onPrevious,
  onNext,
}: {
  pageIndex: number;
  pageCount: number;
  onPrevious: () => void;
  onNext: () => void;
}) {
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
        className="app-button is-quiet"
        disabled={pageIndex === pageCount - 1}
        aria-label="Go to next page"
        onClick={onNext}
      >
        Next page
      </button>
    </nav>
  );
}
