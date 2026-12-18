import { FEATURED_BOOK } from '../data/bookMetadata';
import { SPINE_PALETTES } from '../data/bookshelfLayout';

const MEDIEVAL_SYMBOLS = {
  shield: (
    <path
      d="M12 2.5 L20 6 V12.5 C20 17.5 16.5 20.5 12 22.5 C7.5 20.5 4 17.5 4 12.5 V6 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    />
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 3.5 V20.5 M3.5 12 H20.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </>
  ),
  crescent: (
    <path
      d="M14.5 4.5 A7.5 7.5 0 1 0 19.5 16.5 A6 6 0 1 1 14.5 4.5 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  ),
  diamond: (
    <>
      <path d="M12 3 L19 12 L12 21 L5 12 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </>
  ),
};

const SYMBOL_KEYS = Object.keys(MEDIEVAL_SYMBOLS);

/**
 * Individual interactive medieval antique book placed on a library shelf.
 * Each book has its own balanced palette, symbol ornament, and proportions,
 * while Cyber Chronicles has its own distinctive embossed gold-and-leather cover.
 */
export function BookItem({
  book,
  bayName,
  isExtracted,
  isDisabled,
  isShuffling = false,
  flyOffset = { x1: 0, y1: 0, r1: 0, x2: 0, y2: 0, r2: 0, delayMs: 0, durationMs: 2400 },
  onSelectBook,
}) {
  const palette = SPINE_PALETTES[book.palette] || SPINE_PALETTES.umber;
  const isFeatured = Boolean(book.isFeatured);
  const symbolKey =
    book.symbol || SYMBOL_KEYS[book.id.length % SYMBOL_KEYS.length];

  return (
    <button
      type="button"
      className={`shelf-book-btn ${isFeatured ? 'shelf-book-btn--featured' : ''} ${
        isExtracted ? 'shelf-book-btn--extracted' : ''
      } ${isShuffling ? 'shelf-book-btn--winged' : ''}`}
      style={{
        '--spine-base': palette.base,
        '--spine-light': palette.light,
        '--spine-dark': palette.dark,
        '--spine-trim': palette.trim,
        '--book-flex': book.widthRatio || 1,
        '--book-height': `${Math.round((book.heightRatio || 0.92) * 100)}%`,
        '--book-tilt': `${book.tiltDeg || 0}deg`,
        '--roam-x1': `${flyOffset.x1}px`,
        '--roam-y1': `${flyOffset.y1}px`,
        '--roam-r1': `${flyOffset.r1}deg`,
        '--roam-x2': `${flyOffset.x2}px`,
        '--roam-y2': `${flyOffset.y2}px`,
        '--roam-r2': `${flyOffset.r2}deg`,
        '--roam-delay': `${flyOffset.delayMs}ms`,
        '--roam-duration': `${flyOffset.durationMs}ms`,
      }}
      onClick={(event) => {
        if (isDisabled || isExtracted) return;
        const rect = event.currentTarget.getBoundingClientRect();
        onSelectBook(
          {
            ...book,
            symbol: symbolKey,
          },
          bayName,
          {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            centerX: rect.left + rect.width / 2,
            centerY: rect.top + rect.height / 2,
          },
        );
      }}
      disabled={isDisabled || isExtracted}
      title={isFeatured ? `${FEATURED_BOOK.title}: ${FEATURED_BOOK.subtitle}` : book.title}
      aria-label={
        isFeatured
          ? `${FEATURED_BOOK.title}: ${FEATURED_BOOK.subtitle} in ${bayName}`
          : `${book.title} in ${bayName}`
      }
      data-book-id={book.id}
    >
      <span className="shelf-book-spine" aria-hidden="true">
        <span className="shelf-book-band shelf-book-band--top" />
        {isFeatured ? (
          <span className="shelf-book-featured-crest">
            <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
              <path
                d="M12 2.5 L20 6 V12.5 C20 17.5 16.5 20.5 12 22.5 C7.5 20.5 4 17.5 4 12.5 V6 Z"
                fill="#241007"
                stroke="#e6c16e"
                strokeWidth="1.6"
              />
              <circle cx="12" cy="11.5" r="2.2" fill="#e6c16e" />
              <rect x="11" y="13" width="2" height="4" fill="#e6c16e" />
            </svg>
          </span>
        ) : (
          <span className="shelf-book-ornament">
            <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
              {MEDIEVAL_SYMBOLS[symbolKey]}
            </svg>
          </span>
        )}
        <span className="shelf-book-band shelf-book-band--mid" />
        <span className="shelf-book-band shelf-book-band--bottom" />
      </span>
    </button>
  );
}
