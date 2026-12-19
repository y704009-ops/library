import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  BookX,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pin,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { FEATURED_BOOK } from '../data/bookMetadata';
import { BOOK_SPREADS } from '../data/chapters';
import { BookCover } from './BookCover';

function OrnateCornerFiligree() {
  return (
    <div className="spread-ornate-border" aria-hidden="true">
      <svg className="ornate-corner ornate-corner--tl" viewBox="0 0 48 48">
        <path d="M2 44 V10 Q2 2 10 2 H44 M6 28 Q10 10 28 6 M12 18 Q16 12 22 12" fill="none" stroke="#9e6d24" strokeWidth="2" />
        <circle cx="9" cy="9" r="2.6" fill="#c99c43" />
        <circle cx="19" cy="9" r="1.4" fill="#9e6d24" />
        <circle cx="9" cy="19" r="1.4" fill="#9e6d24" />
      </svg>
      <svg className="ornate-corner ornate-corner--tr" viewBox="0 0 48 48">
        <path d="M46 44 V10 Q46 2 38 2 H4 M42 28 Q38 10 20 6 M36 18 Q32 12 26 12" fill="none" stroke="#9e6d24" strokeWidth="2" />
        <circle cx="39" cy="9" r="2.6" fill="#c99c43" />
        <circle cx="29" cy="9" r="1.4" fill="#9e6d24" />
        <circle cx="39" cy="19" r="1.4" fill="#9e6d24" />
      </svg>
      <svg className="ornate-corner ornate-corner--bl" viewBox="0 0 48 48">
        <path d="M2 4 V38 Q2 46 10 46 H44 M6 20 Q10 38 28 42 M12 30 Q16 36 22 36" fill="none" stroke="#9e6d24" strokeWidth="2" />
        <circle cx="9" cy="39" r="2.6" fill="#c99c43" />
        <circle cx="19" cy="39" r="1.4" fill="#9e6d24" />
        <circle cx="9" cy="29" r="1.4" fill="#9e6d24" />
      </svg>
      <svg className="ornate-corner ornate-corner--br" viewBox="0 0 48 48">
        <path d="M46 4 V38 Q46 46 38 46 H4 M42 20 Q38 38 20 42 M36 30 Q32 36 26 36" fill="none" stroke="#9e6d24" strokeWidth="2" />
        <circle cx="39" cy="39" r="2.6" fill="#c99c43" />
        <circle cx="29" cy="39" r="1.4" fill="#9e6d24" />
        <circle cx="39" cy="29" r="1.4" fill="#9e6d24" />
      </svg>
    </div>
  );
}

function SpreadLeftPage({ spread }) {
  const { left } = spread;
  return (
    <article className="spread-page spread-page--left">
      <OrnateCornerFiligree />
      <div className="spread-page-header">
        <span className="spread-eyebrow">{left.eyebrow}</span>
        <span className="spread-page-num">Page {left.pageNumber}</span>
      </div>

      <h3 className="spread-title">{left.title}</h3>
      <div className="spread-vintage-divider" aria-hidden="true"><span>✦</span></div>
      <p className="spread-subtitle">{left.subtitle}</p>

      {spread.id === 'intro-college' || left.composition ? (
        <div className="illuminated-story-stage">
          <div className="illuminated-art-layer">
            <img
              src={left.image}
              alt={left.characterName}
              className="illuminated-hero-art"
              style={{
                objectPosition: left.composition?.objectPosition || 'center center',
                mixBlendMode: left.composition?.blendMode || 'normal',
              }}
            />
            <svg className="illuminated-vine-frame" viewBox="0 0 320 260" aria-hidden="true">
              <path
                d="M16 244 V48 Q16 16 48 16 H272 Q304 16 304 48 V244"
                fill="none"
                stroke="#8c5f20"
                strokeWidth="1.6"
                strokeDasharray="6 4"
                opacity="0.7"
              />
              <path
                d="M24 236 V54 Q24 26 52 26 H268 Q296 26 296 54 V236"
                fill="none"
                stroke="#b88839"
                strokeWidth="1"
                opacity="0.55"
              />
              <path
                d="M140 16 Q160 4 180 16 M152 12 L160 6 L168 12"
                fill="none"
                stroke="#9e6d24"
                strokeWidth="1.6"
              />
            </svg>
            {left.speech ? (
              <div
                className="comic-speech-bubble comic-speech-bubble--illuminated"
                data-tail={left.composition?.tailSide || 'bottom-left'}
                style={left.composition?.bubbleStyle}
              >
                {left.speech}
              </div>
            ) : null}
          </div>
          <div className="comic-quote-plaque">{left.quote}</div>
        </div>
      ) : (
        <div className="comic-left-stage comic-left-stage--parchment-only">
          <div className="parchment-illustration-space" aria-hidden="true">
            <span className="parchment-space-seal">✦</span>
          </div>
          <div className="comic-quote-plaque">{left.quote}</div>
        </div>
      )}
    </article>
  );
}

function SpreadRightPage({ spread }) {
  const { right } = spread;
  return (
    <article className="spread-page spread-page--right">
      <OrnateCornerFiligree />
      <div className="spread-page-header">
        <span className="spread-eyebrow">Lesson &amp; Tips</span>
        <span className="spread-page-num">Page {right.pageNumber}</span>
      </div>

      <div className="comic-right-sections">
        <section className="comic-info-block">
          <h4 className="comic-section-heading">
            <BookOpen size={14} aria-hidden="true" />
            <span>{right.whatTitle}</span>
          </h4>
          <p className="comic-section-text">{right.whatText}</p>
        </section>

        <section className="comic-info-block">
          <h4 className="comic-section-heading">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>{right.whyTitle}</span>
          </h4>
          <p className="comic-section-text comic-why-bullet">
            <span className="comic-diamond-bullet" aria-hidden="true">◆</span>
            <span>{right.whyText}</span>
          </p>
        </section>

        <section className="comic-info-block">
          <h4 className="comic-section-heading">Top Tips</h4>
          <ul className="comic-tips-list">
            {right.tips.map((tip) => (
              <li key={tip}>
                <span className="comic-tip-icon" aria-hidden="true">
                  <CheckCircle2 size={12} />
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <aside className="comic-remember-note">
        <span className="comic-remember-pin" aria-hidden="true">
          <Pin size={12} />
        </span>
        <strong>Remember!</strong>
        <span>{right.remember}</span>
      </aside>
    </article>
  );
}

/**
 * Foreground presentation of the selected medieval tome:
 * - extracting / centered / returning: 3D shelf-to-center flight & return
 * - opening / open / closing: Ornate Chapters sidebar + 2-page medieval comic spread
 *   with 3D spine-hinged page-turn animation
 */
export function FloatingBook({
  stage,
  selectedCopy,
  originRect,
  onCenteredBookClick,
  onCloseOpenBook,
  onReturnToShelf,
}) {
  const centeredBtnRef = useRef(null);
  const closeBookBtnRef = useRef(null);
  const turnTimerRef = useRef(null);

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [turnDirection, setTurnDirection] = useState(null);
  const [isTurning, setIsTurning] = useState(false);

  useEffect(() => {
    if (stage === 'centered') centeredBtnRef.current?.focus();
    else if (stage === 'open') closeBookBtnRef.current?.focus();
  }, [stage]);

  useEffect(() => {
    if (stage !== 'open') {
      setSpreadIndex(0);
      setTurnDirection(null);
      setIsTurning(false);
    }
  }, [stage]);

  useEffect(() => {
    return () => {
      if (turnTimerRef.current) clearTimeout(turnTimerRef.current);
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key !== 'Escape') return;
      if (stage === 'open') onCloseOpenBook();
      else if (stage === 'centered') onReturnToShelf();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCloseOpenBook, onReturnToShelf, stage]);

  const jumpToSpread = (targetIndex) => {
    if (isTurning || stage !== 'open' || targetIndex === spreadIndex) return;
    if (targetIndex < 0 || targetIndex >= BOOK_SPREADS.length) return;
    const direction = targetIndex > spreadIndex ? 'next' : 'prev';
    setIsTurning(true);
    setTurnDirection(direction);
    turnTimerRef.current = window.setTimeout(() => {
      turnTimerRef.current = null;
      setSpreadIndex(targetIndex);
      setIsTurning(false);
      setTurnDirection(null);
    }, 640);
  };

  const extractStyle = useMemo(() => {
    if (!originRect || typeof window === 'undefined') {
      return { '--extract-x': '0px', '--extract-y': '-40px', '--extract-scale': '0.45' };
    }
    const dx = originRect.centerX - window.innerWidth / 2;
    const dy = originRect.centerY - window.innerHeight / 2;
    const targetWidth = Math.min(370, window.innerWidth * 0.86);
    const ratio = Math.max(0.24, Math.min(0.85, originRect.width / targetWidth));
    return {
      '--extract-x': `${dx.toFixed(1)}px`,
      '--extract-y': `${dy.toFixed(1)}px`,
      '--extract-scale': ratio.toFixed(3),
    };
  }, [originRect]);

  const isBusy =
    stage === 'extracting' || stage === 'opening' || stage === 'closing' || stage === 'returning';
  const isBookOpenFlow = stage === 'opening' || stage === 'open' || stage === 'closing';
  const bookTitle = selectedCopy?.title || FEATURED_BOOK.title;
  const currentSpread = BOOK_SPREADS[spreadIndex] || BOOK_SPREADS[0];
  const totalPages = BOOK_SPREADS.length * 2;

  const stageLabel =
    stage === 'extracting'
      ? `Drawing from ${selectedCopy?.shelfLabel || 'Center Bookshelf'}...`
      : stage === 'centered'
        ? `${bookTitle} · Click Tome to Open`
        : stage === 'opening'
          ? 'Opening Ancient Cover...'
          : stage === 'open'
            ? `${bookTitle} · Pages ${currentSpread.left.pageNumber}–${currentSpread.right.pageNumber} / ${totalPages}`
            : stage === 'closing'
              ? 'Closing Ancient Cover...'
              : 'Returning Tome to Shelf...';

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
            onClick={stage === 'open' ? onCloseOpenBook : onReturnToShelf}
            disabled={isBusy}
            aria-label={stage === 'open' ? 'Close open book' : 'Return book to library shelf'}
          >
            <X size={16} aria-hidden="true" />
            <span>{stage === 'open' ? 'Close Book' : 'Return to Shelf'}</span>
          </button>
        </div>

        <h2 id="floating-book-dialog-title" className="sr-only">
          {bookTitle}
        </h2>

        <div className={`floating-book-layout floating-book-layout--${stage}`}>
          {isBookOpenFlow ? (
            <div className={`open-spread-workspace open-spread-shell--${stage}`}>
              {/* Floating Ornate Chapters Sidebar */}
              <aside className="chapters-sidebar" aria-label="Chapters">
                <h3 className="chapters-sidebar-title">Chapters</h3>
                <nav className="chapters-sidebar-list">
                  {BOOK_SPREADS.map((sp, idx) => (
                    <button
                      key={sp.id}
                      type="button"
                      className={`chapters-sidebar-btn ${
                        idx === spreadIndex ? 'chapters-sidebar-btn--active' : ''
                      }`}
                      onClick={() => jumpToSpread(idx)}
                      disabled={isTurning || stage !== 'open'}
                    >
                      <span className="chapters-diamond" aria-hidden="true">◆</span>
                      <span>{sp.navLabel}</span>
                    </button>
                  ))}
                </nav>
              </aside>

              {/* 2-Page Open Book Spread */}
              <div className="open-spread-shell">
                <div className="open-spread-book">
                  <SpreadLeftPage spread={currentSpread} />
                  <div className="open-spread-spine" aria-hidden="true" />
                  <SpreadRightPage spread={currentSpread} />

                  {isTurning && turnDirection ? (
                    <div
                      className={`turning-sheet-3d turning-sheet-3d--${turnDirection}`}
                      aria-hidden="true"
                    >
                      <div className="turning-sheet-face turning-sheet-face--front" />
                      <div className="turning-sheet-face turning-sheet-face--back" />
                    </div>
                  ) : null}
                </div>

                {/* Bottom Bar: Previous | Page X / Y | Next | Close Book */}
                <div className="spread-controls-bar">
                  <button
                    type="button"
                    className="chapter-nav-btn"
                    onClick={() => jumpToSpread(spreadIndex - 1)}
                    disabled={isTurning || spreadIndex === 0 || stage !== 'open'}
                  >
                    <ChevronLeft size={15} aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <span className="spread-page-indicator">
                    Page {currentSpread.left.pageNumber}–{currentSpread.right.pageNumber} / {totalPages}
                  </span>

                  <button
                    type="button"
                    className="chapter-nav-btn"
                    onClick={() => jumpToSpread(spreadIndex + 1)}
                    disabled={
                      isTurning || spreadIndex === BOOK_SPREADS.length - 1 || stage !== 'open'
                    }
                  >
                    <span>Next</span>
                    <ChevronRight size={15} aria-hidden="true" />
                  </button>

                  <button
                    ref={closeBookBtnRef}
                    type="button"
                    className="cta-secondary"
                    onClick={onCloseOpenBook}
                    disabled={isTurning || stage !== 'open'}
                  >
                    <BookX size={16} aria-hidden="true" />
                    <span>Close Book</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div
              style={extractStyle}
              className={`ancient-tome-wrapper ${
                stage === 'extracting' ? 'ancient-tome-wrapper--extracting' : ''
              } ${stage === 'centered' ? 'ancient-tome-wrapper--floating' : ''} ${
                stage === 'returning' ? 'ancient-tome-wrapper--returning' : ''
              }`}
            >
              {stage === 'centered' ? (
                <button
                  ref={centeredBtnRef}
                  type="button"
                  className="centered-book-trigger"
                  onClick={onCenteredBookClick}
                  aria-label={`Open ${bookTitle}`}
                >
                  <BookCover
                    bookMeta={selectedCopy}
                    lockState="locked"
                    lockInteractive={false}
                    onUnlockClasp={() => {}}
                  />
                  <span className="centered-book-hint" aria-hidden="true">
                    <Sparkles size={14} />
                    <span>Click the tome to open</span>
                  </span>
                </button>
              ) : (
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
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
