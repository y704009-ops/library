import { useCallback, useEffect, useRef, useState } from 'react';
import { Award } from 'lucide-react';
import { FEATURED_BOOK, FEATURED_BOOK_ID } from './data/bookMetadata';
import { COMIC_PAGES } from './data/comicPages';
import { LibraryScene } from './components/LibraryScene';
import { FloatingBook } from './components/FloatingBook';
import { ComicReader } from './components/ComicReader';
import { BackCover } from './components/BackCover';
import {
  playUiTone,
  startAmbientMusic,
  stopAllAudio,
  setBookOpenAudioMode,
  setMusicVolume,
  setSfxVolume,
  playWelcomeNarrationOnce,
} from './utils/soundEffects';

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * State Machine:
 * 'onShelf' -> 'extracting' -> 'centered' -> 'opening' -> 'open'
 *   -> 'closing' -> 'centered' -> 'returning' -> 'onShelf'
 * Preserves existing reader states:
 *   'reading' (Pages 1–15) -> 'closingBook' -> 'backCover' -> 'returningToShelf' -> 'onShelf'
 */
export function App() {
  const [appState, setAppState] = useState('onShelf');
  const [activeBookId, setActiveBookId] = useState(null);
  const [selectedCopy, setSelectedCopy] = useState(null);
  const [bookOriginRect, setBookOriginRect] = useState(null);
  const [comicPageIndex, setComicPageIndex] = useState(1);
  const [turnDirection, setTurnDirection] = useState('next');
  const [soundEnabled, setSoundEnabled] = useState(false); // Strictly OFF by default
  const [musicVolume, setMusicVolState] = useState(0.45);
  const [sfxVolume, setSfxVolState] = useState(0.65);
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

  const startBookExtraction = useCallback(
    (copy, originRect = null) => {
      // Prevent multiple clicks during extraction or while centered/returning
      if (appState !== 'onShelf') return;

      clearPendingTimer();
      lastTriggerElRef.current = document.activeElement;
      setActiveBookId(copy.bookId || FEATURED_BOOK_ID);
      setSelectedCopy(copy);
      setBookOriginRect(originRect);
      setComicPageIndex(1);
      setTurnDirection('next');
      setCompletionHookOpen(false);
      playUiTone(soundEnabled, 'select');

      if (prefersReducedMotion()) {
        setAppState('centered');
        return;
      }

      setAppState('extracting');
      transitionTimerRef.current = setTimeout(() => {
        transitionTimerRef.current = null;
        setAppState('centered');
      }, 2200);
    },
    [appState, clearPendingTimer, soundEnabled],
  );

  const handleSelectBook = useCallback(
    (copy, originRect) => {
      startBookExtraction(copy, originRect);
    },
    [startBookExtraction],
  );

  const handleEnterFromStage4 = useCallback(
    (copy) => {
      startBookExtraction(copy, null);
    },
    [startBookExtraction],
  );

  const handleCenteredBookClick = useCallback(() => {
    if (appState !== 'centered') return;
    playUiTone(soundEnabled, 'unlock');

    if (prefersReducedMotion()) {
      setAppState('open');
      return;
    }

    setAppState('opening');
    transitionTimerRef.current = setTimeout(() => {
      transitionTimerRef.current = null;
      setAppState('open');
    }, 1000);
  }, [appState, soundEnabled]);

  const handleCloseOpenBook = useCallback(() => {
    if (appState !== 'open') return;
    playUiTone(soundEnabled, 'turn');

    if (prefersReducedMotion()) {
      setAppState('centered');
      return;
    }

    setAppState('closing');
    transitionTimerRef.current = setTimeout(() => {
      transitionTimerRef.current = null;
      setAppState('centered');
    }, 900);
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
      setAppState('onShelf');
      setActiveBookId(null);
      setSelectedCopy(null);
      setBookOriginRect(null);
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

  const handleReturnToShelf = useCallback(() => {
    if (
      appState === 'onShelf' ||
      appState === 'extracting' ||
      appState === 'opening' ||
      appState === 'closing' ||
      appState === 'returning'
    ) {
      return;
    }
    clearPendingTimer();

    const finishReturn = () => {
      setAppState('onShelf');
      setActiveBookId(null);
      setSelectedCopy(null);
      setBookOriginRect(null);
      restoreShelfFocus();
    };

    if (
      prefersReducedMotion() ||
      appState === 'reading' ||
      appState === 'closingBook' ||
      appState === 'backCover' ||
      appState === 'returningToShelf'
    ) {
      finishReturn();
      return;
    }

    playUiTone(soundEnabled, 'turn');
    setAppState('returning');
    transitionTimerRef.current = setTimeout(() => {
      transitionTimerRef.current = null;
      finishReturn();
    }, 900);
  }, [appState, clearPendingTimer, restoreShelfFocus, soundEnabled]);

  const handleDismissCompletionHook = useCallback(() => {
    setCompletionHookOpen(false);
    restoreShelfFocus();
  }, [restoreShelfFocus]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        startAmbientMusic();
        playWelcomeNarrationOnce(true);
      } else {
        stopAllAudio();
      }
      return next;
    });
  }, []);

  const handleMusicVolumeChange = useCallback((val) => {
    setMusicVolState(val);
    setMusicVolume(val);
  }, []);

  const handleSfxVolumeChange = useCallback((val) => {
    setSfxVolState(val);
    setSfxVolume(val);
  }, []);

  useEffect(() => {
    setBookOpenAudioMode(appState === 'open');
  }, [appState]);

  useEffect(() => () => stopAllAudio(), []);

  const isOverlayActive = appState !== 'onShelf' && activeBookId === FEATURED_BOOK_ID;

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
    (appState === 'extracting' ||
      appState === 'centered' ||
      appState === 'opening' ||
      appState === 'open' ||
      appState === 'closing' ||
      appState === 'returning');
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
        musicVolume={musicVolume}
        onMusicVolumeChange={handleMusicVolumeChange}
        sfxVolume={sfxVolume}
        onSfxVolumeChange={handleSfxVolumeChange}
      />

      {isEntryOverlay ? (
        <FloatingBook
          stage={appState}
          selectedCopy={selectedCopy}
          originRect={bookOriginRect}
          onCenteredBookClick={handleCenteredBookClick}
          onCloseOpenBook={handleCloseOpenBook}
          onReturnToShelf={handleReturnToShelf}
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
          onReturnToShelfImmediate={handleReturnToShelf}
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
      {completionHookOpen && appState === 'onShelf' ? (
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
