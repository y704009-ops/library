import { useCallback, useEffect, useRef, useState } from 'react';
import { Award } from 'lucide-react';
import { FEATURED_BOOK, FEATURED_BOOK_ID } from './data/bookMetadata';
import { COMIC_PAGES } from './data/comicPages';
import { LibraryScene } from './components/LibraryScene';
import { FloatingBook } from './components/FloatingBook';
import { ComicReader } from './components/ComicReader';
import { BackCover } from './components/BackCover';
import { playUiTone } from './utils/soundEffects';

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * State Machine (Milestones 1 & 2, with Milestone 3 completion hook):
 * 'library' -> 'floatingBook' -> 'bookClasp' -> 'unlocking'
 *   -> 'reading' (Pages 1–15) -> 'closingBook' -> 'backCover'
 *   -> 'returningToShelf' -> 'library' (+ post-return completionHookOpen)
 */
export function App() {
  const [appState, setAppState] = useState('library');
  const [activeBookId, setActiveBookId] = useState(null);
  const [selectedCopy, setSelectedCopy] = useState(null);
  const [comicPageIndex, setComicPageIndex] = useState(1);
  const [turnDirection, setTurnDirection] = useState('next');
  const [soundEnabled, setSoundEnabled] = useState(false); // Strictly OFF by default
  const [completionHookOpen, setCompletionHookOpen] = useState(false);

  const transitionTimerRef = useRef(null);
  const lastTriggerElRef = useRef(null);

  const clearPendingTimer = useCallback(() => {
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingTimer();
  }, [clearPendingTimer]);

  const restoreShelfFocus = useCallback(() => {
    const triggerEl = lastTriggerElRef.current;
    if (triggerEl && typeof triggerEl.focus === 'function') {
      requestAnimationFrame(() => triggerEl.focus());
    }
  }, []);

  const handleSelectBook = useCallback(
    (copy) => {
      clearPendingTimer();
      lastTriggerElRef.current = document.activeElement;
      // Every visible book copy resolves to the exact same featured book ID
      setActiveBookId(copy.bookId || FEATURED_BOOK_ID);
      setSelectedCopy(copy);
      setComicPageIndex(1);
      setTurnDirection('next');
      setCompletionHookOpen(false);
      setAppState('floatingBook');
      playUiTone(soundEnabled, 'select');
    },
    [clearPendingTimer, soundEnabled],
  );

  const handleEnterFromStage4 = useCallback(
    (copy) => {
      clearPendingTimer();
      lastTriggerElRef.current = document.activeElement;
      setActiveBookId(copy.bookId || FEATURED_BOOK_ID);
      setSelectedCopy(copy);
      setComicPageIndex(1);
      setTurnDirection('next');
      setCompletionHookOpen(false);
      // Book animates forward from the shelf directly into the sealed antique clasp state
      setAppState('bookClasp');
      playUiTone(soundEnabled, 'select');
    },
    [clearPendingTimer, soundEnabled],
  );

  const handleEnterWorld = useCallback(() => {
    if (appState !== 'floatingBook') return;
    setAppState('bookClasp');
    playUiTone(soundEnabled, 'select');
  }, [appState, soundEnabled]);

  const handleUnlockClasp = useCallback(() => {
    if (appState !== 'bookClasp') return;
    playUiTone(soundEnabled, 'unlock');

    if (prefersReducedMotion()) {
      setComicPageIndex(1);
      setAppState('reading');
      return;
    }

    setAppState('unlocking');
    transitionTimerRef.current = setTimeout(() => {
      setComicPageIndex(1);
      setAppState('reading');
      transitionTimerRef.current = null;
    }, 420);
  }, [appState, soundEnabled]);

  const handlePreviousPage = useCallback(() => {
    setComicPageIndex((prev) => {
      if (prev <= 1) return 1;
      setTurnDirection('prev');
      playUiTone(soundEnabled, 'turn');
      return prev - 1;
    });
  }, [soundEnabled]);

  const handleNextPage = useCallback(() => {
    setComicPageIndex((prev) => {
      if (prev >= COMIC_PAGES.length) return COMIC_PAGES.length;
      setTurnDirection('next');
      playUiTone(soundEnabled, 'turn');
      return prev + 1;
    });
  }, [soundEnabled]);

  const handleCloseBook = useCallback(() => {
    if (appState !== 'reading') return;
    playUiTone(soundEnabled, 'unlock');

    if (prefersReducedMotion()) {
      setAppState('backCover');
      return;
    }

    setAppState('closingBook');
    transitionTimerRef.current = setTimeout(() => {
      setAppState('backCover');
      transitionTimerRef.current = null;
    }, 440);
  }, [appState, soundEnabled]);

  const handlePlaceBookInShelf = useCallback(() => {
    if (appState !== 'backCover') return;
    playUiTone(soundEnabled, 'select');

    const finishReturnToLibrary = () => {
      setAppState('library');
      setActiveBookId(null);
      setSelectedCopy(null);
      // Trigger Milestone 3 course-completion popup hook ONLY after returning to the library
      setCompletionHookOpen(true);
    };

    if (prefersReducedMotion()) {
      finishReturnToLibrary();
      return;
    }

    setAppState('returningToShelf');
    transitionTimerRef.current = setTimeout(() => {
      transitionTimerRef.current = null;
      finishReturnToLibrary();
    }, 480);
  }, [appState, soundEnabled]);

  const handleReturnToShelfImmediate = useCallback(() => {
    clearPendingTimer();
    setAppState('library');
    setActiveBookId(null);
    setSelectedCopy(null);
    restoreShelfFocus();
  }, [clearPendingTimer, restoreShelfFocus]);

  const handleDismissCompletionHook = useCallback(() => {
    setCompletionHookOpen(false);
    restoreShelfFocus();
  }, [restoreShelfFocus]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const isOverlayActive = appState !== 'library' && activeBookId === FEATURED_BOOK_ID;

  // Prevent background body double-scrollbar when an overlay modal/reader is active
  useEffect(() => {
    if (isOverlayActive || completionHookOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOverlayActive, completionHookOpen]);
  const isEntryOverlay =
    isOverlayActive &&
    (appState === 'floatingBook' || appState === 'bookClasp' || appState === 'unlocking');
  const isReaderOverlay =
    isOverlayActive && (appState === 'reading' || appState === 'closingBook');
  const isBackCoverOverlay =
    isOverlayActive && (appState === 'backCover' || appState === 'returningToShelf');

  return (
    <>
      <LibraryScene
        isOverlayActive={isOverlayActive}
        selectedCopyId={selectedCopy?.copyId || null}
        onSelectBook={handleSelectBook}
        onEnterFromStage4={handleEnterFromStage4}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {isEntryOverlay ? (
        <FloatingBook
          stage={appState}
          selectedCopy={selectedCopy}
          onEnterWorld={handleEnterWorld}
          onUnlockClasp={handleUnlockClasp}
          onReturnToShelf={handleReturnToShelfImmediate}
        />
      ) : null}

      {isReaderOverlay ? (
        <ComicReader
          currentPage={comicPageIndex}
          turnDirection={turnDirection}
          isClosing={appState === 'closingBook'}
          onPreviousPage={handlePreviousPage}
          onNextPage={handleNextPage}
          onCloseBook={handleCloseBook}
          onReturnToShelfImmediate={handleReturnToShelfImmediate}
        />
      ) : null}

      {isBackCoverOverlay ? (
        <BackCover
          selectedCopy={selectedCopy}
          isReturning={appState === 'returningToShelf'}
          onPlaceInShelf={handlePlaceBookInShelf}
        />
      ) : null}

      {/* Milestone 3 Course-Completion Popup Hook (triggered only after returning to library) */}
      {completionHookOpen && appState === 'library' ? (
        <div
          className="completion-hook-scrim"
          role="dialog"
          aria-modal="true"
          aria-labelledby="completion-hook-title"
        >
          <div className="completion-hook-card">
            <span className="tome-back-cover-badge">Mission Returned · Milestone 3 Hook</span>
            <div style={{ marginTop: '12px', color: '#e6c16e' }} aria-hidden="true">
              <Award size={38} />
            </div>
            <h2 id="completion-hook-title">Chronicle Completed!</h2>
            <p>
              You finished all 15 pages of <strong>{FEATURED_BOOK.title}</strong> and placed the
              ancient tome back on the shelf. Milestone 3&apos;s interactive 5-question quiz prompt
              connects cleanly at this post-return checkpoint.
            </p>
            <div className="book-action-buttons">
              <button
                type="button"
                className="cta-primary"
                onClick={handleDismissCompletionHook}
              >
                <span>Return to Library</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export default App;
