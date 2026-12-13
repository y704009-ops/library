import { BookLock, ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Comic navigation footer:
 * - Previous button on the left (disabled on Page 1)
 * - PAGE XX / 15 progress indicator in the center
 * - Next button on the right, replaced with CLOSE BOOK on Page 15
 */
export function PageNavigation({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
  onCloseBook,
  isClosing,
}) {
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;
  const formattedPage = String(currentPage).padStart(2, '0');
  const formattedTotal = String(totalPages).padStart(2, '0');
  const progressPercent = Math.round((currentPage / totalPages) * 100);

  return (
    <nav className="page-navigation" aria-label="Comic page navigation">
      <button
        type="button"
        className="nav-btn"
        onClick={onPrevious}
        disabled={isFirstPage || isClosing}
        aria-label="Previous comic page"
      >
        <ChevronLeft size={18} aria-hidden="true" />
        <span>Previous</span>
      </button>

      <div className="page-progress-center">
        <span className="page-counter-label" aria-live="polite">
          PAGE {formattedPage} / {formattedTotal}
        </span>
        <div className="page-progress-track" aria-hidden="true">
          <div className="page-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {isLastPage ? (
        <button
          type="button"
          className="nav-btn nav-btn--close-book"
          onClick={onCloseBook}
          disabled={isClosing}
          aria-label="Close book and view back cover"
        >
          <BookLock size={18} aria-hidden="true" />
          <span>{isClosing ? 'Closing...' : 'CLOSE BOOK'}</span>
        </button>
      ) : (
        <button
          type="button"
          className="nav-btn"
          onClick={onNext}
          disabled={isClosing}
          aria-label="Next comic page"
        >
          <span>Next</span>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      )}
    </nav>
  );
}
