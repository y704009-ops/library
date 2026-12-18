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
  // 1. Far Left Ground Arch
  {
    id: 'far-left-upper',
    bayName: 'Far Left Arch · Upper Shelf',
    left: 2.0,
    top: 49.5,
    width: 11.2,
    height: 10.2,
    skewY: 8.5,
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
    bayName: 'Far Left Arch · Lower Shelf',
    left: 2.0,
    top: 62.2,
    width: 11.2,
    height: 10.5,
    skewY: 6.5,
    books: [
      { id: 'fl-l-1', title: 'Foundations of Logic', palette: 'chestnut', widthRatio: 1.05, heightRatio: 0.95 },
      { id: 'fl-l-2', title: 'The Brass Astrolabe', palette: 'navy', widthRatio: 0.92, heightRatio: 0.9 },
      { id: 'fl-l-3', title: 'Chronicles of Iron', palette: 'oxblood', widthRatio: 1.12, heightRatio: 0.98 },
      { id: 'fl-l-4', title: 'Guild Statutes', palette: 'slate', widthRatio: 0.85, heightRatio: 0.87 },
      { id: 'fl-l-5', title: 'Lantern & Ink', palette: 'ochre', widthRatio: 1.0, heightRatio: 0.93 },
      { id: 'fl-l-6', title: 'Archive Index', palette: 'forest', widthRatio: 0.95, heightRatio: 0.91 },
    ],
  },

  // 2. Left-Mid Ground Arch (houses the featured Cyber Chronicles tome)
  {
    id: 'left-mid-upper',
    bayName: 'Left Alcove · Upper Shelf',
    left: 16.8,
    top: 56.2,
    width: 9.0,
    height: 8.4,
    skewY: 5.5,
    books: [
      { id: 'lm-u-1', title: 'Scrolls of Alexandria', palette: 'umber', widthRatio: 0.95, heightRatio: 0.92 },
      {
        id: FEATURED_BOOK_ID,
        title: FEATURED_BOOK.title,
        subtitle: FEATURED_BOOK.subtitle,
        isFeatured: true,
        palette: 'chestnut',
        widthRatio: 1.32,
        heightRatio: 1.02,
      },
      { id: 'lm-u-3', title: 'Letters in Amber', palette: 'ochre', widthRatio: 0.86, heightRatio: 0.88 },
      { id: 'lm-u-4', title: 'Vault of Mirrors', palette: 'burgundy', widthRatio: 1.02, heightRatio: 0.95 },
      { id: 'lm-u-5', title: 'De Secretis', palette: 'navy', widthRatio: 0.94, heightRatio: 0.91 },
      { id: 'lm-u-6', title: 'Brass & Parchment', palette: 'oxblood', widthRatio: 1.05, heightRatio: 0.96 },
    ],
  },
  {
    id: 'left-mid-lower',
    bayName: 'Left Alcove · Lower Shelf',
    left: 16.8,
    top: 66.4,
    width: 9.0,
    height: 8.6,
    skewY: 4.2,
    books: [
      { id: 'lm-l-1', title: 'Codex Aureus', palette: 'ochre', widthRatio: 1.0, heightRatio: 0.94 },
      { id: 'lm-l-2', title: 'Gatekeeper Notes', palette: 'slate', widthRatio: 0.9, heightRatio: 0.88 },
      { id: 'lm-l-3', title: 'History of Locks', palette: 'oxblood', widthRatio: 1.1, heightRatio: 0.98 },
      { id: 'lm-l-4', title: 'Starlight Tables', palette: 'navy', widthRatio: 0.95, heightRatio: 0.91 },
      { id: 'lm-l-5', title: 'Oak & Vellum', palette: 'umber', widthRatio: 1.02, heightRatio: 0.95 },
      { id: 'lm-l-6', title: 'The Silent Bell', palette: 'forest', widthRatio: 0.9, heightRatio: 0.89 },
    ],
  },

  // 3. Center-Left Arch
  {
    id: 'center-left-upper',
    bayName: 'Center-Left Alcove · Shelf',
    left: 40.4,
    top: 62.0,
    width: 5.4,
    height: 6.4,
    skewY: 1.2,
    books: [
      { id: 'cl-u-1', title: 'Aegis Primer', palette: 'forest', widthRatio: 0.95, heightRatio: 0.92 },
      { id: 'cl-u-2', title: 'Old Signals', palette: 'umber', widthRatio: 1.05, heightRatio: 0.96 },
      { id: 'cl-u-3', title: 'Cipher Folio', palette: 'burgundy', widthRatio: 0.9, heightRatio: 0.88 },
      { id: 'cl-u-4', title: 'Runes of Brass', palette: 'ochre', widthRatio: 1.02, heightRatio: 0.95 },
      { id: 'cl-u-5', title: 'Sentinel Log', palette: 'navy', widthRatio: 0.96, heightRatio: 0.91 },
    ],
  },

  // 4. Center-Right Arch
  {
    id: 'center-right-upper',
    bayName: 'Center-Right Alcove · Shelf',
    left: 60.6,
    top: 62.0,
    width: 5.2,
    height: 6.4,
    skewY: -1.2,
    books: [
      { id: 'cr-u-1', title: 'Beacon Manual', palette: 'navy', widthRatio: 0.96, heightRatio: 0.92 },
      { id: 'cr-u-2', title: 'Copper & Quill', palette: 'ochre', widthRatio: 1.04, heightRatio: 0.96 },
      { id: 'cr-u-3', title: 'Silent Vault', palette: 'oxblood', widthRatio: 0.9, heightRatio: 0.89 },
      { id: 'cr-u-4', title: 'Keeper Folio', palette: 'forest', widthRatio: 1.0, heightRatio: 0.94 },
      { id: 'cr-u-5', title: 'Gilded Logic', palette: 'umber', widthRatio: 0.94, heightRatio: 0.91 },
    ],
  },

  // 5. Right-Mid Ground Arch
  {
    id: 'right-mid-upper',
    bayName: 'Right Alcove · Upper Shelf',
    left: 79.2,
    top: 56.8,
    width: 5.2,
    height: 8.2,
    skewY: -5.2,
    books: [
      { id: 'rm-u-1', title: 'Lantern Keepers', palette: 'oxblood', widthRatio: 0.98, heightRatio: 0.94 },
      { id: 'rm-u-2', title: 'Treatise on Trust', palette: 'forest', widthRatio: 1.06, heightRatio: 0.97 },
      { id: 'rm-u-3', title: 'Old Cryptography', palette: 'navy', widthRatio: 0.9, heightRatio: 0.89 },
      { id: 'rm-u-4', title: 'Parchment Guild', palette: 'ochre', widthRatio: 1.02, heightRatio: 0.95 },
    ],
  },
  {
    id: 'right-mid-lower',
    bayName: 'Right Alcove · Lower Shelf',
    left: 79.2,
    top: 66.6,
    width: 5.2,
    height: 8.4,
    skewY: -4.0,
    books: [
      { id: 'rm-l-1', title: 'Chronicle Index', palette: 'chestnut', widthRatio: 1.0, heightRatio: 0.94 },
      { id: 'rm-l-2', title: 'Scribe Manual', palette: 'navy', widthRatio: 0.92, heightRatio: 0.89 },
      { id: 'rm-l-3', title: 'The Brass Lock', palette: 'oxblood', widthRatio: 1.08, heightRatio: 0.97 },
      { id: 'rm-l-4', title: 'Garden of Keys', palette: 'forest', widthRatio: 0.94, heightRatio: 0.91 },
    ],
  },

  // 6. Far Right Ground Arch
  {
    id: 'far-right-upper',
    bayName: 'Far Right Arch · Upper Shelf',
    left: 87.6,
    top: 50.8,
    width: 10.6,
    height: 10.2,
    skewY: -8.0,
    books: [
      { id: 'fr-u-1', title: 'Wing Archive I', palette: 'oxblood', widthRatio: 1.0, heightRatio: 0.96 },
      { id: 'fr-u-2', title: 'Wing Archive II', palette: 'navy', widthRatio: 0.95, heightRatio: 0.92 },
      { id: 'fr-u-3', title: 'Gilded Compass', palette: 'ochre', widthRatio: 0.92, heightRatio: 0.9 },
      { id: 'fr-u-4', title: 'Sentinel Annals', palette: 'burgundy', widthRatio: 1.1, heightRatio: 0.98 },
      { id: 'fr-u-5', title: 'Ink & Brass', palette: 'forest', widthRatio: 0.9, heightRatio: 0.88 },
      { id: 'fr-u-6', title: 'Scrolls of Dawn', palette: 'navy', widthRatio: 1.02, heightRatio: 0.94 },
    ],
  },
  {
    id: 'far-right-lower',
    bayName: 'Far Right Arch · Lower Shelf',
    left: 87.6,
    top: 63.0,
    width: 10.6,
    height: 10.4,
    skewY: -6.2,
    books: [
      { id: 'fr-l-1', title: 'Eastern Ledger', palette: 'umber', widthRatio: 1.05, heightRatio: 0.95 },
      { id: 'fr-l-2', title: 'Vault Keys', palette: 'oxblood', widthRatio: 0.95, heightRatio: 0.91 },
      { id: 'fr-l-3', title: 'Stone & Iron', palette: 'slate', widthRatio: 0.9, heightRatio: 0.88 },
      { id: 'fr-l-4', title: 'Golden Margin', palette: 'ochre', widthRatio: 1.02, heightRatio: 0.95 },
      { id: 'fr-l-5', title: 'Old Bindery', palette: 'umber', widthRatio: 0.92, heightRatio: 0.89 },
      { id: 'fr-l-6', title: 'Crimson Folio', palette: 'burgundy', widthRatio: 1.04, heightRatio: 0.96 },
    ],
  },
];
