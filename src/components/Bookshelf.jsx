import { useMemo } from 'react';
import { BOOKSHELF_ROWS } from '../data/bookshelfLayout';
import { BookItem } from './BookItem';

function shuffleWithSeed(items, seed) {
  if (!seed) return items;
  const copy = [...items];
  let s = seed * 9301 + 49297;
  for (let i = copy.length - 1; i > 0; i -= 1) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Renders interactive antique book rows aligned to the curved wooden shelves.
 * When `shuffleSeed` increments (after a clock revolution while no book is open),
 * all books magically shuffle their shelf positions.
 */
export function Bookshelf({
  extractedBookId,
  interactionDisabled,
  shuffleSeed = 0,
  isShuffling = false,
  onSelectBook,
}) {
  const rows = useMemo(() => {
    if (!shuffleSeed) return BOOKSHELF_ROWS;
    const allBooks = BOOKSHELF_ROWS.flatMap((row) => row.books);
    const shuffled = shuffleWithSeed(allBooks, shuffleSeed);
    let cursor = 0;
    return BOOKSHELF_ROWS.map((row) => {
      const count = row.books.length;
      const slice = shuffled.slice(cursor, cursor + count);
      cursor += count;
      return { ...row, books: slice };
    });
  }, [shuffleSeed]);

  return (
    <div
      className={`bookshelf-overlay-layer ${
        isShuffling ? 'bookshelf-overlay-layer--shuffling' : ''
      }`}
      role="region"
      aria-label="Interactive ancient library bookshelves"
    >
      {rows.map((row) => (
        <div
          key={row.id}
          className="shelf-bay-row"
          style={{
            left: `${row.left}%`,
            top: `${row.top}%`,
            width: `${row.width}%`,
            height: `${row.height}%`,
            transform: row.skewY ? `skewY(${row.skewY}deg)` : undefined,
          }}
          aria-label={row.bayName}
        >
          {row.books.map((book, bookIdx) => {
            const h1 = (book.id.charCodeAt(0) * 37 + bookIdx * 23 + shuffleSeed * 19) % 100;
            const h2 = (book.id.charCodeAt(book.id.length - 1) * 53 + bookIdx * 41 + shuffleSeed * 29) % 100;
            const flyOffset = {
              x1: ((h1 % 19) - 9) * 46,
              y1: -70 - (h1 % 9) * 24,
              r1: ((h1 % 11) - 5) * 9,
              x2: ((h2 % 19) - 9) * 48,
              y2: -40 - (h2 % 11) * 20,
              r2: ((h2 % 11) - 5) * 8,
              delayMs: ((h1 + h2) % 14) * 85,
              durationMs: 2200 + ((h1 * 7) % 800),
            };
            return (
              <BookItem
                key={book.id}
                book={book}
                bayName={row.bayName}
                isExtracted={extractedBookId === book.id}
                isDisabled={interactionDisabled}
                isShuffling={isShuffling}
                flyOffset={flyOffset}
                onSelectBook={onSelectBook}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
