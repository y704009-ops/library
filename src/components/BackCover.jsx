import { useEffect, useRef } from 'react';
import { ArchiveRestore, Award } from 'lucide-react';
import { FEATURED_BOOK } from '../data/bookMetadata';
import backLeatherImg from '../assets/book/book-cover-back.jpg';
import { MagneticLock } from './MagneticLock';

/**
 * Ancient dark-brown leather back cover revealed after closing Page 15.
 * Displays the re-engaged antique magnetic clasp and the "PLACE BOOK IN SHELF" action.
 */
export function BackCover({ selectedCopy, isReturning, onPlaceInShelf }) {
  const placeBtnRef = useRef(null);

  useEffect(() => {
    placeBtnRef.current?.focus();
  }, []);

  return (
    <div
      className="book-overlay-scrim book-overlay-scrim--reading"
      role="dialog"
      aria-modal="true"
      aria-labelledby="back-cover-heading"
    >
      <div
        className={`back-cover-stage ${
          isReturning ? 'back-cover-stage--returning' : ''
        }`}
      >
        <div className="ancient-tome">
          <div className="tome-page-edges" aria-hidden="true" />
          <div className="tome-page-edges-bottom" aria-hidden="true" />

          {/* Antique clasp re-engaged on the sealed back cover */}
          <MagneticLock lockState="locked" interactive={false} onUnlock={() => {}} />

          <div className="tome-cover">
            <img src={backLeatherImg} alt="" className="tome-leather-texture" />
            <div className="tome-spine" aria-hidden="true">
              <span className="tome-spine-band" />
              <span className="tome-spine-band" />
              <span className="tome-spine-band" />
              <span className="tome-spine-band" />
              <span className="tome-spine-band" />
            </div>

            <span className="tome-corner tome-corner--tr" aria-hidden="true" />
            <span className="tome-corner tome-corner--br" aria-hidden="true" />

            <div className="tome-cover-inner-frame">
              <span className="tome-back-cover-badge">Back Cover · Chronicle Sealed</span>

              <div className="tome-medallion" aria-hidden="true">
                <Award size={40} />
              </div>

              <div>
                <h2 id="back-cover-heading" className="tome-title" style={{ fontSize: '1.35rem' }}>
                  Mission Chronicle Complete
                </h2>
                <p className="tome-subtitle">
                  {FEATURED_BOOK.title}: {FEATURED_BOOK.subtitle}
                </p>
              </div>

              <span className="tome-cover-footer">
                Return Alcove: {selectedCopy?.slotCode || 'Grand Center Alcove'}
              </span>
            </div>
          </div>
        </div>

        <div className="book-action-panel">
          <h3 className="book-action-heading">The Ancient Tome Is Sealed Again</h3>
          <p className="book-action-copy">
            {isReturning
              ? `Returning the leather tome to ${selectedCopy?.shelfLabel || 'the library shelves'}...`
              : 'The antique clasp has latched shut. Return the chronicle to its resting place in the circular library.'}
          </p>
          <div className="book-action-buttons">
            <button
              ref={placeBtnRef}
              type="button"
              className="cta-primary"
              onClick={onPlaceInShelf}
              disabled={isReturning}
            >
              <ArchiveRestore size={18} aria-hidden="true" />
              <span>{isReturning ? 'Returning to Shelf...' : 'PLACE BOOK IN SHELF'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
