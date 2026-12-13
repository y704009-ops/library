import { FEATURED_BOOK } from '../data/bookMetadata';
import shelfLeatherImg from '../assets/book/book-shelf-leather.jpg';

/**
 * The single interactive Cyber Chronicles ancient leather-bound book
 * mounted on the center bookshelf alcove.
 * Rendered at native Stage-4 resolution and scaled down in earlier stages
 * so text, gold embossing, and crest never blur from CSS upscaling.
 */
export function BookItem({ isFocusedStage, isSelected, onSelectBook }) {
  return (
    <button
      type="button"
      className={`shelf-cyber-tome ${isFocusedStage ? 'shelf-cyber-tome--focused' : ''} ${
        isSelected ? 'shelf-cyber-tome--selected' : ''
      }`}
      onClick={onSelectBook}
      aria-label={`Select ${FEATURED_BOOK.title}: ${FEATURED_BOOK.subtitle} from the center bookshelf`}
      data-book-id={FEATURED_BOOK.id}
    >
      {/* Warm golden aura radiating behind the book */}
      <span className="shelf-tome-halo" aria-hidden="true" />

      <span className="shelf-tome-physical" aria-hidden="true">
        {/* Thick aged yellowish parchment edges */}
        <span className="shelf-tome-pages" />
        <span className="shelf-tome-pages-bottom" />

        {/* Dark-brown leather cover with antique gold embossing */}
        <span className="shelf-tome-cover">
          <img src={shelfLeatherImg} alt="" className="shelf-tome-leather-tex" />
          <span className="shelf-tome-spine" />

          <span className="shelf-tome-gold-frame">
            <span className="shelf-corner shelf-corner--tl" />
            <span className="shelf-corner shelf-corner--tr" />
            <span className="shelf-corner shelf-corner--bl" />
            <span className="shelf-corner shelf-corner--br" />

            <svg
              className="shelf-tome-crest"
              viewBox="0 0 64 64"
              width="48"
              height="48"
              aria-hidden="true"
            >
              <path
                d="M 32 8 L 52 17 V 34 C 52 46 43 54 32 59 C 21 54 12 46 12 34 V 17 Z"
                fill="#2a1308"
                stroke="#e6c16e"
                strokeWidth="3"
              />
              <path
                d="M 25 31 V 26 C 25 21 39 21 39 26 V 31"
                fill="none"
                stroke="#e6c16e"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <rect x="22" y="31" width="20" height="14" rx="2.5" fill="#e6c16e" />
              <circle cx="32" cy="37" r="2" fill="#2a1308" />
              <rect x="31" y="38" width="2" height="4" fill="#2a1308" />
            </svg>

            <span className="shelf-tome-title">
              Cyber
              <br />
              Chronicles
            </span>
          </span>

          {/* Antique leather & brass buckle clasp */}
          <span className="shelf-tome-clasp">
            <span className="shelf-tome-clasp-pin" />
          </span>
        </span>
      </span>
    </button>
  );
}
