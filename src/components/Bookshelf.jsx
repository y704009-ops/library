import { BookItem } from './BookItem';

/**
 * Positions the single special Cyber Chronicles book inside the center bookshelf alcove
 * of the circular rotunda. All other books on the shelves and table are decorative.
 */
export function Bookshelf({ isFocusedStage, isSelected, onSelectBook }) {
  return (
    <div
      className="center-shelf-mount"
      role="region"
      aria-label="Center library bookshelf housing Cyber Chronicles"
    >
      <BookItem
        isFocusedStage={isFocusedStage}
        isSelected={isSelected}
        onSelectBook={onSelectBook}
      />
    </div>
  );
}
