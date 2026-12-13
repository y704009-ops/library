import { useEffect, useRef } from 'react';
import { ArrowRight, BookOpen, Unlock, X } from 'lucide-react';
import { FEATURED_BOOK } from '../data/bookMetadata';
import { BookCover } from './BookCover';

/**
 * Foreground presentation of the single main Cyber Chronicles tome:
 * - floatingBook: book emerges from the curved shelf with "Enter the World of Cyber" CTA
 * - bookClasp: settled close-up ancient leather book with antique clasp
 * - unlocking: brief staged antique clasp disengagement before opening the 15-page ComicReader
 */
export function FloatingBook({
  stage,
  selectedCopy,
  onEnterWorld,
  onUnlockClasp,
  onReturnToShelf,
}) {
  const enterBtnRef = useRef(null);
  const unlockBtnRef = useRef(null);

  useEffect(() => {
    if (stage === 'floatingBook') {
      enterBtnRef.current?.focus();
    } else if (stage === 'bookClasp') {
      unlockBtnRef.current?.focus();
    }
  }, [stage]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onReturnToShelf();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onReturnToShelf]);

  const lockState = stage === 'unlocking' ? 'unlocking' : 'locked';

  const stageLabel =
    stage === 'floatingBook'
      ? `Taken from ${selectedCopy?.shelfLabel || 'Grand Circular Shelf'}`
      : stage === 'bookClasp'
        ? 'Ancient Leather Tome · Antique Clasp Engaged'
        : 'Unlatching Antique Clasp...';

  return (
    <div
      className="book-overlay-scrim"
      role="dialog"
      aria-modal="true"
      aria-labelledby="floating-book-dialog-title"
    >
      <div className="floating-book-stage">
        <div className="floating-stage-topbar">
          <span className="stage-status-chip" role="status" aria-live="polite">
            <BookOpen size={14} aria-hidden="true" />
            <span>{stageLabel}</span>
          </span>

          <button
            type="button"
            className="stage-close-btn"
            onClick={onReturnToShelf}
            disabled={stage === 'unlocking'}
            aria-label="Return book to library shelf"
          >
            <X size={16} aria-hidden="true" />
            <span>Return to Shelf</span>
          </button>
        </div>

        <h2 id="floating-book-dialog-title" className="sr-only">
          {FEATURED_BOOK.title} – {FEATURED_BOOK.subtitle}
        </h2>

        <div
          className={`ancient-tome-wrapper ${
            stage === 'floatingBook' ? 'ancient-tome-wrapper--floating' : ''
          }`}
        >
          <BookCover
            lockState={lockState}
            lockInteractive={stage === 'bookClasp'}
            onUnlockClasp={onUnlockClasp}
          />
        </div>

        <div className="book-action-panel">
          {stage === 'floatingBook' ? (
            <>
              <h3 className="book-action-heading">The Ancient Chronicle Awaits</h3>
              <p className="book-action-copy">
                You have drawn <strong>{FEATURED_BOOK.title}: {FEATURED_BOOK.subtitle}</strong> from{' '}
                {selectedCopy?.shelfLabel || 'the curved library shelves'}.
              </p>
              <div className="book-action-buttons">
                <button
                  ref={enterBtnRef}
                  type="button"
                  className="cta-primary"
                  onClick={onEnterWorld}
                >
                  <span>{FEATURED_BOOK.ctaLabel}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="cta-secondary"
                  onClick={onReturnToShelf}
                >
                  <span>Return to Shelf</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <h3 className="book-action-heading">Unseal the Antique Clasp</h3>
              <p className="book-action-copy">
                {stage === 'unlocking'
                  ? 'Releasing the brass clasp and opening the aged parchment pages...'
                  : 'Inspect the worn leather cover, burnt parchment edges, and antique brass clasp. Click the clasp or press Unlock Antique Clasp to open the chronicle.'}
              </p>
              <div className="book-action-buttons">
                <button
                  ref={unlockBtnRef}
                  type="button"
                  className="cta-primary"
                  onClick={onUnlockClasp}
                  disabled={stage === 'unlocking'}
                >
                  <Unlock size={18} aria-hidden="true" />
                  <span>
                    {stage === 'unlocking' ? 'Unlocking Clasp...' : 'Unlock Antique Clasp'}
                  </span>
                </button>
                <button
                  type="button"
                  className="cta-secondary"
                  onClick={onReturnToShelf}
                  disabled={stage === 'unlocking'}
                >
                  <span>Return to Shelf</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
