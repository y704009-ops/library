import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, BookX, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import { FEATURED_BOOK } from '../data/bookMetadata';
import { STORY_PAGES } from '../data/chapters';
import { BookCover } from './BookCover';
import { CharacterPortrait } from './CharacterPortrait';

function CharacterCutout({ character }) {
  if (!character) return null;
  return (
    <div
      className="spread-character-cutout"
      style={{ '--char-bg': character.color }}
      title={`${character.name} (${character.universe})`}
    >
      <CharacterPortrait name={character.name} color={character.color} />
      <span className="spread-char-name">{character.name}</span>
      <span className="spread-char-universe">{character.universe}</span>
    </div>
  );
}

function SpreadPage({ page, side }) {
  if (!page) {
    return (
      <div className={`spread-page spread-page--${side} spread-page--blank`}>
        <span className="spread-end-note">Finis · Cyber Chronicles</span>
      </div>
    );
  }

  return (
    <article className={`spread-page spread-page--${side}`}>
      <div className="spread-page-header">
        <span className="spread-eyebrow">
          {page.type === 'intro' ? `Preface · ${page.numeral}` : `Chapter ${page.numeral}`}
        </span>
        <span className="spread-page-num">Page {page.pageNumber}</span>
      </div>

      <h3 className="spread-title">{page.title}</h3>
      <p className="spread-subtitle">{page.subtitle}</p>

      <div className="spread-content-row">
        <div className="spread-text-col">
          {page.type === 'intro' ? (
            <dl className="spread-intro-list">
              {page.fields.map((f) => (
                <div key={f.label} className="spread-intro-item">
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <>
              <p className="spread-lesson spread-dropcap">{page.lesson}</p>
              <div className="spread-scenario">
                <strong>Story Example:</strong> {page.scenario}
              </div>
              <div className="spread-remember">
                <strong>Remember This:</strong> {page.rememberThis}
              </div>
            </>
          )}
        </div>

        <CharacterCutout character={page.character} />
      </div>
    </article>
  );
}

/**
 * Foreground presentation of the selected medieval tome:
 * - extracting: animates smoothly from exact shelf position to center
 * - centered: gentle floating presentation; clicking opens the 2-page spread
 * - opening / open / closing: 2-page open book spread on charred-edge parchment
 *   with real 3D spine-hinged page-turn animation (rotateY around center spine)
 * - returning: smoothly glides back to its exact original shelf slot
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

  const [spreadStart, setSpreadStart] = useState(0); // 0, 2, 4, ... (Left + Right pages)
  const [turnDirection, setTurnDirection] = useState(null); // 'next' | 'prev' | null
  const [isTurning, setIsTurning] = useState(false);

  useEffect(() => {
    if (stage === 'centered') {
      centeredBtnRef.current?.focus();
    } else if (stage === 'open') {
      closeBookBtnRef.current?.focus();
    }
  }, [stage]);

  useEffect(() => {
    if (stage !== 'open') {
      setSpreadStart(0);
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
      if (stage === 'open') {
        onCloseOpenBook();
      } else if (stage === 'centered') {
        onReturnToShelf();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCloseOpenBook, onReturnToShelf, stage]);

  const turnSpread = (direction) => {
    if (isTurning || stage !== 'open') return;
    const nextStart = direction === 'next' ? spreadStart + 2 : spreadStart - 2;
    if (nextStart < 0 || nextStart >= STORY_PAGES.length) return;

    setIsTurning(true);
    setTurnDirection(direction);
    turnTimerRef.current = window.setTimeout(() => {
      turnTimerRef.current = null;
      setSpreadStart(nextStart);
      setIsTurning(false);
      setTurnDirection(null);
    }, 680);
  };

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

  const isBusy =
    stage === 'extracting' ||
    stage === 'opening' ||
    stage === 'closing' ||
    stage === 'returning';

  const isBookOpenFlow = stage === 'opening' || stage === 'open' || stage === 'closing';
  const bookTitle = selectedCopy?.title || FEATURED_BOOK.title;
  const bookSubtitle = selectedCopy?.subtitle || FEATURED_BOOK.subtitle;

  const leftPage = STORY_PAGES[spreadStart] || null;
  const rightPage = STORY_PAGES[spreadStart + 1] || null;
  const hasPrev = spreadStart > 0;
  const hasNext = spreadStart + 2 < STORY_PAGES.length;

  const stageLabel =
    stage === 'extracting'
      ? `Drawing from ${selectedCopy?.shelfLabel || 'Center Bookshelf'}...`
      : stage === 'centered'
        ? `${bookTitle} · Click Tome to Open`
        : stage === 'opening'
          ? 'Opening Ancient Cover...'
          : stage === 'open'
            ? `${bookTitle} · Pages ${spreadStart + 1}–${Math.min(
                spreadStart + 2,
                STORY_PAGES.length,
              )} of ${STORY_PAGES.length}`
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
          {bookTitle} – {bookSubtitle}
        </h2>

        <div className={`floating-book-layout floating-book-layout--${stage}`}>
          {isBookOpenFlow ? (
            <div className={`open-spread-shell open-spread-shell--${stage}`}>
              <div className="open-spread-book">
                {/* Left & Right Pages bound at the center spine */}
                <SpreadPage page={leftPage} side="left" />
                <div className="open-spread-spine" aria-hidden="true" />
                <SpreadPage page={rightPage} side="right" />

                {/* 3D Spine-Hinged Turning Sheet */}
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

              <div className="spread-controls-bar">
                <button
                  type="button"
                  className="chapter-nav-btn"
                  onClick={() => turnSpread('prev')}
                  disabled={isTurning || !hasPrev || stage !== 'open'}
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                  <span>Prev Spread</span>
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

                <button
                  type="button"
                  className="chapter-nav-btn"
                  onClick={() => turnSpread('next')}
                  disabled={isTurning || !hasNext || stage !== 'open'}
                >
                  <span>Next Spread</span>
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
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
