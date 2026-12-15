import { useEffect, useMemo } from 'react';
import { BookOpen, X } from 'lucide-react';
import { FEATURED_BOOK } from '../data/bookMetadata';
import { BookCover } from './BookCover';

/**
 * Foreground presentation of the Cyber Chronicles tome across states:
 * - extracting: animates smoothly from the exact shelf position to the center
 * - centered: settles into a gentle floating presentation
 * - returning: smoothly glides back toward the bookshelf before closing
 */
export function FloatingBook({
  stage,
  selectedCopy,
  originRect,
  onReturnToShelf,
}) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape' && (stage === 'centered' || stage === 'unlocking')) {
        onReturnToShelf();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onReturnToShelf, stage]);

  // Compute exact translation & scale from the shelf book's viewport coordinates
  const extractStyle = useMemo(() => {
    if (!originRect || typeof window === 'undefined') {
      return {
        '--extract-x': '0px',
        '--extract-y': '-40px',
        '--extract-scale': '0.45',
      };
    }

    const viewportCenterX = window.innerWidth / 2;
    const viewportCenterY = window.innerHeight / 2;
    const dx = originRect.centerX - viewportCenterX;
    const dy = originRect.centerY - viewportCenterY;
    const targetWidth = Math.min(370, window.innerWidth * 0.86);
    const ratio = Math.max(0.24, Math.min(0.85, originRect.width / targetWidth));

    return {
      '--extract-x': `${dx.toFixed(1)}px`,
      '--extract-y': `${dy.toFixed(1)}px`,
      '--extract-scale': ratio.toFixed(3),
    };
  }, [originRect]);

  const stageLabel =
    stage === 'extracting'
      ? `Drawing from ${selectedCopy?.shelfLabel || 'Center Bookshelf'}...`
      : stage === 'centered'
        ? `${FEATURED_BOOK.title} · ${FEATURED_BOOK.subtitle}`
        : 'Returning Tome to Shelf...';

  const isBusy = stage === 'extracting' || stage === 'returning';

  return (
    <div
      className={`book-overlay-scrim book-overlay-scrim--${stage}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="floating-book-dialog-title"
    >
      <div className={`floating-book-stage floating-book-stage--${stage}`}>
        <div className="floating-stage-topbar">
          <span className="stage-status-chip" role="status" aria-live="polite">
            <BookOpen size={14} aria-hidden="true" />
            <span>{stageLabel}</span>
          </span>

          <button
            type="button"
            className="stage-close-btn"
            onClick={onReturnToShelf}
            disabled={isBusy}
            aria-label="Return book to library shelf"
          >
            <X size={16} aria-hidden="true" />
            <span>Return to Shelf</span>
          </button>
        </div>

        <h2 id="floating-book-dialog-title" className="sr-only">
          {FEATURED_BOOK.title} – {FEATURED_BOOK.subtitle}
        </h2>

        <div className={`floating-book-layout floating-book-layout--${stage}`}>
          <div
            style={extractStyle}
            className={`ancient-tome-wrapper ${
              stage === 'extracting' ? 'ancient-tome-wrapper--extracting' : ''
            } ${stage === 'centered' ? 'ancient-tome-wrapper--floating' : ''} ${
              stage === 'returning' ? 'ancient-tome-wrapper--returning' : ''
            }`}
          >
            <div className="centered-book-static">
              {stage === 'extracting' ? (
                <div className="extraction-magic-motes" aria-hidden="true">
                  <span className="magic-mote magic-mote--1" />
                  <span className="magic-mote magic-mote--2" />
                  <span className="magic-mote magic-mote--3" />
                  <span className="magic-mote magic-mote--4" />
                  <span className="magic-mote magic-mote--5" />
                  <span className="magic-mote magic-mote--6" />
                </div>
              ) : null}
              <BookCover
                bookMeta={selectedCopy}
                lockState="locked"
                lockInteractive={false}
                onUnlockClasp={() => {}}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
