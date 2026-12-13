/**
 * Single Main Book metadata & scroll stage definitions.
 * Only ONE interactive Cyber Chronicles book exists on the center bookshelf.
 * Decorative books on the long study table and surrounding shelves are non-interactive.
 */

export const FEATURED_BOOK_ID = 'cyber-chronicles-vol-1';

export const FEATURED_BOOK = {
  id: FEATURED_BOOK_ID,
  title: 'Cyber Chronicles',
  subtitle: 'The ShadowByte Incident',
  editionLabel: 'Ancient Chronicle · Ages 10–15',
  totalPages: 15,
  mainCast: ['Nova', 'ShadowByte', 'Cipher', 'PIX'],
  ctaLabel: 'Enter the World of Cyber',
  claspLabel: 'Antique Magnetic Clasp',
  shelfLocation: 'Center Grand Bookshelf Alcove',
  // Editable placeholders for Page 1 & Page 2 academic details
  editableAcademicPlaceholders: {
    projectIntro: '[Project introduction and team details: editable placeholder.]',
    collegeName: '[College Name — editable placeholder]',
    department: '[Department — editable placeholder]',
    subject: '[Subject — editable placeholder]',
    branch: '[Branch — editable placeholder]',
    projectTitle: 'Cyber Chronicles – The ShadowByte Incident',
    projectTeam: '[Project Team — editable placeholder]',
  },
};

export const SCROLL_STAGES = [
  {
    id: 1,
    key: 'wide-view',
    label: 'Wide Library',
    targetProgress: 0,
    caption: 'Enter the grand circular library and follow the long oak study table.',
  },
  {
    id: 2,
    key: 'move-forward',
    label: 'Walk Forward',
    targetProgress: 0.42,
    caption: 'Moving forward along the central table toward the curved bookshelves.',
  },
  {
    id: 3,
    key: 'book-focus',
    label: 'Book Focus',
    targetProgress: 0.74,
    caption: 'The ancient Cyber Chronicles tome glows in the center bookshelf.',
  },
  {
    id: 4,
    key: 'book-interaction',
    label: 'Enter World',
    targetProgress: 1,
    caption: 'Select the Cyber Chronicles book or click Enter the World of Cyber.',
  },
];
