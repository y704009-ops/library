# Cyber Chronicles – The ShadowByte Incident

An interactive, cinematic cybersecurity comic-book web experience designed for young explorers aged 10–15.

> **Current Status:** Milestone 1 (Futuristic Library & Magnetic Clasp Tome) and Milestone 2 (Complete 15-Page Interactive Comic Book Reader, Back Cover & Return-to-Shelf Flow) are implemented. Milestone 3 (Course-Completion Decision Modal & 5-Question Quiz) connects to the post-return completion hook.

## Tech Stack

- **Framework:** React 19 + Vite 6 (JavaScript, no TypeScript)
- **Icons:** `lucide-react`
- **Styling:** Organized plain CSS (`src/styles/tokens.css`, `global.css`, `library.css`, `book.css`, `comic.css`) with CSS 3D transforms, `prefers-reduced-motion` support, and zero external API calls or tracking scripts.

## Project Structure

```text
src/
├── assets/
│   └── README.md             # Planned asset slots (library, book, characters, backgrounds, sounds)
├── components/
│   ├── AssetPlaceholder.jsx  # Designed fallback card for pending artwork
│   ├── BackCover.jsx         # Ancient leather back cover with re-engaged lock & PLACE BOOK IN SHELF
│   ├── BookCover.jsx         # Ancient dark-brown leather front cover with burnt edges & clasp
│   ├── BookItem.jsx          # Clickable shelf hotspot referencing FEATURED_BOOK_ID
│   ├── Bookshelf.jsx         # Left & right archive bookshelves
│   ├── CharacterCutout.jsx   # 15 unique page-specific SVG character/topic illustrations
│   ├── ComicPage.jsx         # Chapter header, 2–4 panels, editable Page 2 fields, FactBox & cutout
│   ├── ComicPanel.jsx        # Visual comic panel frame with scene note & speech bubbles
│   ├── ComicReader.jsx       # 65–75% floating desktop reader shell with keyboard & page navigation
│   ├── FactBox.jsx           # Highlighted educational fact/remember card
│   ├── FloatingBook.jsx      # Foreground floating tome, CTA & magnetic clasp stage
│   ├── LibraryScene.jsx      # Cinematic dark library interior & central reading area
│   ├── MagneticLock.jsx      # Interactive magnetic security clasp (locked/unlocking/unlocked)
│   ├── PageNavigation.jsx    # Previous / PAGE XX / 15 / Next or CLOSE BOOK navigation
│   ├── SoundToggle.jsx       # Optional sound toggle (OFF by default, zero autoplay)
│   └── SpeechBubble.jsx      # Speaker-coded dialogue bubble
├── data/
│   ├── assetManifest.js      # Canonical asset key manifest
│   ├── bookMetadata.js       # Featured book metadata, shelf copies & editable placeholders
│   ├── characters.js         # Page-specific character cutout metadata & asset keys (Pages 01–15)
│   └── comicPages.js         # Complete 15-page script data from 06_Complete_15_Page_Comic_Script.pdf
├── styles/
│   ├── book.css
│   ├── comic.css
│   ├── global.css
│   ├── library.css
│   └── tokens.css
├── utils/
│   └── soundEffects.js       # Optional Web Audio feedback (strictly gated behind user toggle)
├── App.jsx
└── main.jsx
```

## Getting Started

### Prerequisites

- Node.js 18+ (tested on Node `v26.14.0`) and npm

### Install Dependencies

```bash
npm install
```

*(Note on Windows PowerShell if `npm.ps1` execution policy is restricted: use `npm.cmd install`.)*

### Run Development Server

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Lint & Production Build

```bash
npm run lint
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment Notes

`npm run build` outputs a static bundle to `dist/`, ready for static hosting (such as Vercel or GitHub Pages). If deploying under a repository subpath on GitHub Pages, set `VITE_BASE_PATH`:

```bash
VITE_BASE_PATH=/your-repo-name/ npm run build
```

## Implemented Milestones

- **Milestone 1:** Dark futuristic library with cyan/teal lighting, purple accents, central reading lounge, left/right bookshelves with six identical book hotspots, floating book CTA, and interactive magnetic clasp unlock.
- **Milestone 2:** Floating ancient open book occupying ~70% desktop width (with library shelves visible around it) and single-page mobile layout, complete 15-page comic reader (`PAGE 01 / 15`–`PAGE 15 / 15`), 2–4 visual panels per page, 15 unique page-specific character cutouts, educational Fact Boxes, editable Page 1 & Page 2 academic placeholders, keyboard navigation (`ArrowLeft`/`ArrowRight`/`Escape`), and `CLOSE BOOK` -> `BackCover` -> `PLACE BOOK IN SHELF` -> library + Milestone 3 completion hook.
