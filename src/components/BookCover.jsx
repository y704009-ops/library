/**
 * Ancient dark-brown leather front cover with antique gold embossed detailing,
 * subtle engraved cybersecurity crest integrated into the antique aesthetic,
 * worn/burnt yellowish parchment page edges, and an antique magnetic clasp.
 */
import { FEATURED_BOOK } from '../data/bookMetadata';
import { SPINE_PALETTES } from '../data/bookshelfLayout';
import frontLeatherImg from '../assets/book/book-cover-front.jpg';
import { MagneticLock } from './MagneticLock';

function AntiqueCrestEmblem() {
  return (
    <svg
      className="tome-antique-crest"
      viewBox="0 0 110 110"
      width="92"
      height="92"
      aria-hidden="true"
    >
      {/* Outer embossed antique gold ring */}
      <circle cx="55" cy="55" r="46" fill="rgba(26, 12, 6, 0.72)" stroke="#b88839" strokeWidth="2.2" />
      <circle cx="55" cy="55" r="39" fill="none" stroke="#e6c16e" strokeWidth="1" strokeDasharray="3 3" />
      {/* Subtle engraved compass/circuit filigree lines in antique brass */}
      <path d="M 55 12 V 22 M 55 88 V 98 M 12 55 H 22 M 88 55 H 98" stroke="#b88839" strokeWidth="1.6" />
      {/* Engraved Antique Shield */}
      <path
        d="M 55 24 L 77 34 V 53 C 77 69 66 79 55 86 C 44 79 33 69 33 53 V 34 Z"
        fill="#2c150b"
        stroke="#e6c16e"
        strokeWidth="2"
      />
      {/* Keyhole / Security Lock engraved inside shield */}
      <circle cx="55" cy="49" r="6.5" fill="#1b0c06" stroke="#e6c16e" strokeWidth="1.8" />
      <path d="M 51.5 54 L 50 67 H 60 L 58.5 54" fill="#1b0c06" stroke="#e6c16e" strokeWidth="1.6" />
      {/* Subtle antique geometric nodes */}
      <circle cx="39" cy="42" r="2" fill="#b88839" />
      <circle cx="71" cy="42" r="2" fill="#b88839" />
    </svg>
  );
}

export function BookCover({ bookMeta, lockState, lockInteractive, onUnlockClasp }) {
  const isFeatured = bookMeta ? Boolean(bookMeta.isFeatured) : true;
  const palette = (bookMeta?.palette && SPINE_PALETTES[bookMeta.palette]) || SPINE_PALETTES.chestnut;
  const displayTitle = bookMeta?.title || FEATURED_BOOK.title;
  const displaySubtitle = bookMeta?.subtitle || FEATURED_BOOK.subtitle;

  return (
    <div
      className={`ancient-tome ${isFeatured ? 'ancient-tome--featured' : ''}`}
      style={{
        '--tome-base': palette.base,
        '--tome-light': palette.light,
        '--tome-dark': palette.dark,
        '--tome-trim': palette.trim,
      }}
    >
      <div className="tome-page-edges" aria-hidden="true" />
      <div className="tome-page-edges-bottom" aria-hidden="true" />

      <MagneticLock
        lockState={lockState}
        interactive={lockInteractive}
        onUnlock={onUnlockClasp}
      />

      <div className="tome-cover">
        <img src={frontLeatherImg} alt="" className="tome-leather-texture" />
        <div className="tome-spine" aria-hidden="true">
          <span className="tome-spine-band" />
          <span className="tome-spine-band" />
          <span className="tome-spine-band" />
          <span className="tome-spine-band" />
          <span className="tome-spine-band" />
        </div>

        {/* Antique Gold Corner Filigree Brackets */}
        <span className="tome-corner tome-corner--tr" aria-hidden="true" />
        <span className="tome-corner tome-corner--br" aria-hidden="true" />

        <div className="tome-cover-inner-frame">
          <span className="tome-edition-tag">
            {isFeatured ? FEATURED_BOOK.editionLabel : 'Medieval Library Archive'}
          </span>

          <AntiqueCrestEmblem />

          <div>
            <h3 className="tome-title">{displayTitle}</h3>
            <p className="tome-subtitle">{displaySubtitle}</p>
          </div>

          <span className="tome-cover-footer">
            {isFeatured ? 'Volume I · Guardian Edition' : 'Antique Leather Binding'}
          </span>
        </div>
      </div>
    </div>
  );
}
