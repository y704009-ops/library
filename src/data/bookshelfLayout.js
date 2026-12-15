import { FEATURED_BOOK, FEATURED_BOOK_ID } from './bookMetadata';

/**
 * Palette of realistic antique leather & cloth book spine finishes.
 * Each entry provides base, highlight, and trim colors for natural variety.
 */
export const SPINE_PALETTES = {
  oxblood: { base: '#4a1b14', light: '#6c2a1f', dark: '#270c08', trim: '#cfa454' },
  umber: { base: '#3d2212', light: '#5c351d', dark: '#1e0f07', trim: '#c79b4b' },
  forest: { base: '#1d3423', light: '#2d4f36', dark: '#0e1b11', trim: '#c8a358' },
  navy: { base: '#1a273b', light: '#293d5a', dark: '#0c131e', trim: '#c49f59' },
  ochre: { base: '#5e3c16', light: '#825521', dark: '#301d09', trim: '#e0b868' },
  burgundy: { base: '#531823', light: '#752534', dark: '#29090f', trim: '#d2a657' },
  chestnut: { base: '#4c2815', light: '#6e3c21', dark: '#261208', trim: '#cfa355' },
  slate: { base: '#2c2b29', light: '#44423f', dark: '#151413', trim: '#bfa065' },
};

/**
 * Bookshelf bays aligned to the exact perspective and horizontal shelf
 * boundaries of library-rotunda.jpg (percentage coordinates within .rotunda-stage-box).
 *
 * Each shelf row defines:
 * - id, bayName, left (%), top (%), width (%), height (%), skewY (deg)
 * - books: array of individual interactive book definitions
 */
export const BOOKSHELF_ROWS = [
  // 1. Far Left Wing (upper & lower rows along the main shelf line)
  {
    id: 'far-left-upper',
    bayName: 'Far Left Wing · Upper Shelf',
    left: 4.8,
    top: 41.2,
    width: 11.4,
    height: 11.2,
    skewY: 11.5,
    books: [
      { id: 'fl-u-1', title: 'Treatise on Ciphers', palette: 'oxblood', widthRatio: 1.0, heightRatio: 0.96 },
      { id: 'fl-u-2', title: 'Annals of the Watch', palette: 'umber', widthRatio: 0.85, heightRatio: 0.88 },
      { id: 'fl-u-3', title: 'Ledger of Keys', palette: 'forest', widthRatio: 1.1, heightRatio: 0.98 },
      { id: 'fl-u-4', title: 'Old Cartography', palette: 'ochre', widthRatio: 0.9, heightRatio: 0.91 },
      { id: 'fl-u-5', title: 'Compendium IV', palette: 'navy', widthRatio: 1.05, heightRatio: 0.95 },
      { id: 'fl-u-6', title: 'Vellum Notes', palette: 'chestnut', widthRatio: 0.88, heightRatio: 0.86 },
      { id: 'fl-u-7', title: 'Seal & Signet', palette: 'burgundy', widthRatio: 1.0, heightRatio: 0.94 },
    ],
  },
  {
    id: 'far-left-lower',
    bayName: 'Far Left Wing · Lower Shelf',
    left: 5.0,
    top: 57.6,
    width: 11.2,
    height: 11.4,
    skewY: 8.5,
    books: [
      { id: 'fl-l-1', title: 'Foundations of Logic', palette: 'chestnut', widthRatio: 1.05, heightRatio: 0.95 },
      { id: 'fl-l-2', title: 'The Brass Astrolabe', palette: 'navy', widthRatio: 0.92, heightRatio: 0.9 },
      { id: 'fl-l-3', title: 'Chronicles of Iron', palette: 'oxblood', widthRatio: 1.12, heightRatio: 0.98 },
      { id: 'fl-l-4', title: 'Guild Statutes', palette: 'slate', widthRatio: 0.85, heightRatio: 0.87 },
      { id: 'fl-l-5', title: 'Lantern & Ink', palette: 'ochre', widthRatio: 1.0, heightRatio: 0.93 },
      { id: 'fl-l-6', title: 'Archive Index', palette: 'forest', widthRatio: 0.95, heightRatio: 0.91 },
    ],
  },

  // 2. Left-Mid Bay
  {
    id: 'left-mid-upper',
    bayName: 'Left Alcove · Upper Shelf',
    left: 19.0,
    top: 44.8,
    width: 11.2,
    height: 8.6,
    skewY: 4.5,
    books: [
      { id: 'lm-u-1', title: 'Scrolls of Alexandria', palette: 'umber', widthRatio: 0.95, heightRatio: 0.92 },
      { id: 'lm-u-2', title: 'The Clockwork Mind', palette: 'forest', widthRatio: 1.08, heightRatio: 0.97 },
      { id: 'lm-u-3', title: 'Letters in Amber', palette: 'ochre', widthRatio: 0.86, heightRatio: 0.88 },
      { id: 'lm-u-4', title: 'Vault of Mirrors', palette: 'burgundy', widthRatio: 1.02, heightRatio: 0.95 },
      { id: 'lm-u-5', title: 'De Secretis', palette: 'navy', widthRatio: 0.94, heightRatio: 0.91 },
      { id: 'lm-u-6', title: 'Brass & Parchment', palette: 'oxblood', widthRatio: 1.05, heightRatio: 0.96 },
      { id: 'lm-u-7', title: 'Steward Manual', palette: 'chestnut', widthRatio: 0.9, heightRatio: 0.89 },
    ],
  },
  {
    id: 'left-mid-lower',
    bayName: 'Left Alcove · Lower Shelf',
    left: 19.2,
    top: 58.0,
    width: 11.0,
    height: 8.8,
    skewY: 3.2,
    books: [
      { id: 'lm-l-1', title: 'Codex Aureus', palette: 'ochre', widthRatio: 1.0, heightRatio: 0.94 },
      { id: 'lm-l-2', title: 'Gatekeeper Notes', palette: 'slate', widthRatio: 0.9, heightRatio: 0.88 },
      { id: 'lm-l-3', title: 'History of Locks', palette: 'oxblood', widthRatio: 1.1, heightRatio: 0.98 },
      { id: 'lm-l-4', title: 'Starlight Tables', palette: 'navy', widthRatio: 0.95, heightRatio: 0.91 },
      { id: 'lm-l-5', title: 'Oak & Vellum', palette: 'umber', widthRatio: 1.02, heightRatio: 0.95 },
      { id: 'lm-l-6', title: 'The Silent Bell', palette: 'forest', widthRatio: 0.9, heightRatio: 0.89 },
    ],
  },

  // 3. Center-Left Bay
  {
    id: 'center-left-upper',
    bayName: 'Center-Left Alcove · Upper Shelf',
    left: 32.6,
    top: 46.8,
    width: 8.8,
    height: 7.2,
    skewY: 1.8,
    books: [
      { id: 'cl-u-1', title: 'Aegis Primer', palette: 'forest', widthRatio: 0.95, heightRatio: 0.92 },
      { id: 'cl-u-2', title: 'Old Signals', palette: 'umber', widthRatio: 1.05, heightRatio: 0.96 },
      { id: 'cl-u-3', title: 'Cipher Folio', palette: 'burgundy', widthRatio: 0.9, heightRatio: 0.88 },
      { id: 'cl-u-4', title: 'Runes of Brass', palette: 'ochre', widthRatio: 1.02, heightRatio: 0.95 },
      { id: 'cl-u-5', title: 'Sentinel Log', palette: 'navy', widthRatio: 0.96, heightRatio: 0.91 },
      { id: 'cl-u-6', title: 'Tome of Dust', palette: 'chestnut', widthRatio: 0.92, heightRatio: 0.9 },
    ],
  },
  {
    id: 'center-left-lower',
    bayName: 'Center-Left Alcove · Lower Shelf',
    left: 32.8,
    top: 58.8,
    width: 8.6,
    height: 7.2,
    skewY: 1.2,
    books: [
      { id: 'cl-l-1', title: 'Warden Records', palette: 'oxblood', widthRatio: 1.0, heightRatio: 0.94 },
      { id: 'cl-l-2', title: 'Iron Bindings', palette: 'slate', widthRatio: 0.9, heightRatio: 0.89 },
      { id: 'cl-l-3', title: 'Amber Seals', palette: 'ochre', widthRatio: 1.08, heightRatio: 0.97 },
      { id: 'cl-l-4', title: 'Night Watch', palette: 'navy', widthRatio: 0.94, heightRatio: 0.91 },
      { id: 'cl-l-5', title: 'Old Quills', palette: 'umber', widthRatio: 0.96, heightRatio: 0.92 },
    ],
  },

  // 4. Center Bay (houses the special Cyber Chronicles book naturally among the other books)
  {
    id: 'center-upper',
    bayName: FEATURED_BOOK.shelfLocation,
    left: 44.0,
    top: 47.6,
    width: 12.0,
    height: 6.8,
    skewY: 0,
    books: [
      { id: 'c-u-1', title: 'First Principles', palette: 'umber', widthRatio: 0.92, heightRatio: 0.9 },
      { id: 'c-u-2', title: 'Atlas of Thought', palette: 'navy', widthRatio: 1.0, heightRatio: 0.94 },
      { id: 'c-u-3', title: 'The Golden Key', palette: 'oxblood', widthRatio: 0.88, heightRatio: 0.88 },
      {
        id: FEATURED_BOOK_ID,
        title: FEATURED_BOOK.title,
        subtitle: FEATURED_BOOK.subtitle,
        isFeatured: true,
        palette: 'chestnut',
        widthRatio: 1.32,
        heightRatio: 1.02,
      },
      { id: 'c-u-5', title: 'Book of Shields', palette: 'forest', widthRatio: 0.94, heightRatio: 0.92 },
      { id: 'c-u-6', title: 'Ink & Ember', palette: 'burgundy', widthRatio: 1.02, heightRatio: 0.95 },
      { id: 'c-u-7', title: 'Archivist Notes', palette: 'ochre', widthRatio: 0.88, heightRatio: 0.89 },
      { id: 'c-u-8', title: 'Old Ledgers', palette: 'slate', widthRatio: 0.95, heightRatio: 0.91 },
    ],
  },
  {
    id: 'center-lower',
    bayName: 'Center Alcove · Lower Shelf',
    left: 44.2,
    top: 59.4,
    width: 11.6,
    height: 6.6,
    skewY: 0,
    books: [
      { id: 'c-l-1', title: 'Rotunda Plans', palette: 'chestnut', widthRatio: 1.0, heightRatio: 0.93 },
      { id: 'c-l-2', title: 'Gilded Spines', palette: 'ochre', widthRatio: 0.92, heightRatio: 0.9 },
      { id: 'c-l-3', title: 'Deep Archive', palette: 'navy', widthRatio: 1.05, heightRatio: 0.96 },
      { id: 'c-l-4', title: 'Wax & Seal', palette: 'oxblood', widthRatio: 0.9, heightRatio: 0.88 },
      { id: 'c-l-5', title: 'Library Charter', palette: 'forest', widthRatio: 1.0, heightRatio: 0.94 },
      { id: 'c-l-6', title: 'Brass Fittings', palette: 'umber', widthRatio: 0.95, heightRatio: 0.91 },
      { id: 'c-l-7', title: 'Scroll Index', palette: 'burgundy', widthRatio: 0.92, heightRatio: 0.89 },
    ],
  },

  // 5. Center-Right Bay
  {
    id: 'center-right-upper',
    bayName: 'Center-Right Alcove · Upper Shelf',
    left: 58.6,
    top: 46.8,
    width: 8.8,
    height: 7.2,
    skewY: -1.8,
    books: [
      { id: 'cr-u-1', title: 'Beacon Manual', palette: 'navy', widthRatio: 0.96, heightRatio: 0.92 },
      { id: 'cr-u-2', title: 'Copper & Quill', palette: 'ochre', widthRatio: 1.04, heightRatio: 0.96 },
      { id: 'cr-u-3', title: 'Silent Vault', palette: 'oxblood', widthRatio: 0.9, heightRatio: 0.89 },
      { id: 'cr-u-4', title: 'Keeper Folio', palette: 'forest', widthRatio: 1.0, heightRatio: 0.94 },
      { id: 'cr-u-5', title: 'Gilded Logic', palette: 'umber', widthRatio: 0.94, heightRatio: 0.91 },
      { id: 'cr-u-6', title: 'Tome of Echoes', palette: 'slate', widthRatio: 0.92, heightRatio: 0.9 },
    ],
  },
  {
    id: 'center-right-lower',
    bayName: 'Center-Right Alcove · Lower Shelf',
    left: 58.8,
    top: 58.8,
    width: 8.6,
    height: 7.2,
    skewY: -1.2,
    books: [
      { id: 'cr-l-1', title: 'Bound Letters', palette: 'burgundy', widthRatio: 1.0, heightRatio: 0.94 },
      { id: 'cr-l-2', title: 'Timber & Brass', palette: 'chestnut', widthRatio: 0.92, heightRatio: 0.9 },
      { id: 'cr-l-3', title: 'Old Passwords', palette: 'navy', widthRatio: 1.06, heightRatio: 0.97 },
      { id: 'cr-l-4', title: 'Seal Registry', palette: 'umber', widthRatio: 0.94, heightRatio: 0.91 },
      { id: 'cr-l-5', title: 'Amber Ink', palette: 'ochre', widthRatio: 0.95, heightRatio: 0.92 },
    ],
  },

  // 6. Right-Mid Bay
  {
    id: 'right-mid-upper',
    bayName: 'Right Alcove · Upper Shelf',
    left: 69.8,
    top: 44.8,
    width: 11.0,
    height: 8.6,
    skewY: -4.5,
    books: [
      { id: 'rm-u-1', title: 'Lantern Keepers', palette: 'oxblood', widthRatio: 0.98, heightRatio: 0.94 },
      { id: 'rm-u-2', title: 'Treatise on Trust', palette: 'forest', widthRatio: 1.06, heightRatio: 0.97 },
      { id: 'rm-u-3', title: 'Old Cryptography', palette: 'navy', widthRatio: 0.9, heightRatio: 0.89 },
      { id: 'rm-u-4', title: 'Parchment Guild', palette: 'ochre', widthRatio: 1.02, heightRatio: 0.95 },
      { id: 'rm-u-5', title: 'Vellum Codex', palette: 'umber', widthRatio: 0.92, heightRatio: 0.91 },
      { id: 'rm-u-6', title: 'Crimson Folio', palette: 'burgundy', widthRatio: 1.04, heightRatio: 0.96 },
      { id: 'rm-u-7', title: 'Stone & Iron', palette: 'slate', widthRatio: 0.88, heightRatio: 0.88 },
    ],
  },
  {
    id: 'right-mid-lower',
    bayName: 'Right Alcove · Lower Shelf',
    left: 69.8,
    top: 58.0,
    width: 11.0,
    height: 8.8,
    skewY: -3.2,
    books: [
      { id: 'rm-l-1', title: 'Chronicle Index', palette: 'chestnut', widthRatio: 1.0, heightRatio: 0.94 },
      { id: 'rm-l-2', title: 'Scribe Manual', palette: 'navy', widthRatio: 0.92, heightRatio: 0.89 },
      { id: 'rm-l-3', title: 'The Brass Lock', palette: 'oxblood', widthRatio: 1.08, heightRatio: 0.97 },
      { id: 'rm-l-4', title: 'Garden of Keys', palette: 'forest', widthRatio: 0.94, heightRatio: 0.91 },
      { id: 'rm-l-5', title: 'Golden Margin', palette: 'ochre', widthRatio: 1.02, heightRatio: 0.95 },
      { id: 'rm-l-6', title: 'Old Bindery', palette: 'umber', widthRatio: 0.9, heightRatio: 0.88 },
    ],
  },

  // 7. Far Right Wing (adjacent to the display lectern book on upper shelf, full lower shelf)
  {
    id: 'far-right-upper',
    bayName: 'Far Right Wing · Upper Shelf',
    left: 84.0,
    top: 41.8,
    width: 3.4,
    height: 11.0,
    skewY: -9.5,
    books: [
      { id: 'fr-u-1', title: 'Wing Archive I', palette: 'oxblood', widthRatio: 1.0, heightRatio: 0.96 },
      { id: 'fr-u-2', title: 'Wing Archive II', palette: 'navy', widthRatio: 0.95, heightRatio: 0.92 },
    ],
  },
  {
    id: 'far-right-lower',
    bayName: 'Far Right Wing · Lower Shelf',
    left: 84.0,
    top: 57.6,
    width: 10.8,
    height: 11.2,
    skewY: -8.0,
    books: [
      { id: 'fr-l-1', title: 'Eastern Ledger', palette: 'umber', widthRatio: 1.05, heightRatio: 0.95 },
      { id: 'fr-l-2', title: 'Gilded Compass', palette: 'ochre', widthRatio: 0.92, heightRatio: 0.9 },
      { id: 'fr-l-3', title: 'Sentinel Annals', palette: 'burgundy', widthRatio: 1.1, heightRatio: 0.98 },
      { id: 'fr-l-4', title: 'Ink & Brass', palette: 'forest', widthRatio: 0.9, heightRatio: 0.88 },
      { id: 'fr-l-5', title: 'Scrolls of Dawn', palette: 'navy', widthRatio: 1.02, heightRatio: 0.94 },
      { id: 'fr-l-6', title: 'Vault Keys', palette: 'oxblood', widthRatio: 0.95, heightRatio: 0.91 },
    ],
  },
];
