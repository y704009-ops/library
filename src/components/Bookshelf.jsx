import { BOOKSHELF_ROWS } from '../data/bookshelfLayout';
import { BookItem } from './BookItem';

/**
 * Renders interactive antique book rows aligned to the curved wooden shelves
 * of library-rotunda.jpg. Positioned inside .rotunda-scene-plane so all books
 * scale and pan in exact lockstep with the background image.
 */
export function Bookshelf({ extractedBookId, interactionDisabled, onSelectBook }) {
  return (
    <div
      className="bookshelf-overlay-layer"
      role="region"
      aria-label="Interactive ancient library bookshelves"
    >
      {BOOKSHELF_ROWS.map((row) => (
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
          {row.books.map((book) => (
            <BookItem
              key={book.id}
              book={book}
              bayName={row.bayName}
              isExtracted={extractedBookId === book.id}
              isDisabled={interactionDisabled}
              onSelectBook={onSelectBook}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
