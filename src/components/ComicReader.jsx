import { useEffect, useRef } from 'react';
import { BookOpen, X } from 'lucide-react';
import { COMIC_PAGES } from '../data/comicPages';
import { FEATURED_BOOK } from '../data/bookMetadata';
import { ComicPage } from './ComicPage';
import { PageNavigation } from './PageNavigation';

/**
 * Floating ancient comic-book reader occupying ~65–75% of the desktop viewport
 * so the Milestone 1 futuristic library and bookshelves remain visible around it.
 */
export function ComicReader({
  currentPage,
  turnDirection,
  isClosing,
  onPreviousPage,
  onNextPage,
  onCloseBook,
  onReturnToShelfImmediate,
}) {
  const readerHeadingRef = useRef(null);
  const totalPages = COMIC_PAGES.length;
  const activePageData = COMIC_PAGES[currentPage - 1] || COMIC_PAGES[0];

  useEffect(() => {
    readerHeadingRef.current?.focus();
  }, []);

  // Keyboard shortcuts: ArrowLeft / ArrowRight for paging, Escape to return to shelf
  useEffect(() => {
    function handleKeyDown(event) {
      const tag = event.target?.tagName?.toLowerCase();
      const isEditingInput = tag === 'input' || tag === 'textarea';
      if (isEditingInput) return;

      if (event.key === 'ArrowLeft') {
        if (currentPage > 1 && !isClosing) {
          onPreviousPage();
        }
      } else if (event.key === 'ArrowRight') {
        if (currentPage < totalPages && !isClosing) {
          onNextPage();
        }
      } else if (event.key === 'Escape') {
        onReturnToShelfImmediate();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, totalPages, isClosing, onPreviousPage, onNextPage, onReturnToShelfImmediate]);

  return (
    <div
      className="book-overlay-scrim book-overlay-scrim--reading"
      role="dialog"
      aria-modal="true"
      aria-labelledby="comic-reader-title"
    >
      <div className="comic-reader-stage">
        <div className="comic-reader-topbar">
          <span className="stage-status-chip">
            <BookOpen size={14} aria-hidden="true" />
            <span>
              {FEATURED_BOOK.title} · {FEATURED_BOOK.subtitle}
            </span>
          </span>

          <button
            type="button"
            className="stage-close-btn"
            onClick={onReturnToShelfImmediate}
            disabled={isClosing}
            aria-label="Exit reader and return book to shelf"
          >
            <X size={16} aria-hidden="true" />
            <span>Return to Shelf</span>
          </button>
        </div>

        <h1
          id="comic-reader-title"
          ref={readerHeadingRef}
          tabIndex={-1}
          className="sr-only"
        >
          {FEATURED_BOOK.title}: {FEATURED_BOOK.subtitle} — Interactive 15-Page Comic Reader
        </h1>

        <div
          className={`comic-tome-frame ${
            isClosing ? 'comic-tome-frame--closing' : ''
          }`}
        >
          <ComicPage page={activePageData} turnDirection={turnDirection} />

          <PageNavigation
            currentPage={currentPage}
            totalPages={totalPages}
            onPrevious={onPreviousPage}
            onNext={onNextPage}
            onCloseBook={onCloseBook}
            isClosing={isClosing}
          />
        </div>
      </div>
    </div>
  );
}
