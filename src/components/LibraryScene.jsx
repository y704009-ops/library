import { useCallback, useEffect, useRef, useState } from 'react';
import { Moon, Sun, Sunset } from 'lucide-react';
import libraryRotundaImg from '../assets/library/medieval-library-bg.jpg';
import { FEATURED_BOOK, FEATURED_BOOK_ID } from '../data/bookMetadata';
import { Bookshelf } from './Bookshelf';
import { KageThreeLayer } from './KageThreeLayer';
import { LibraryLights } from './LibraryLights';
import { LibraryWindows } from './LibraryWindows';
import { MedievalClock } from './MedievalClock';
import { SoundToggle } from './SoundToggle';
import { playUiTone } from '../utils/soundEffects';

const TIME_MODES = ['day', 'dusk', 'night'];

const GOLDEN_DUST_MOTES = [
  { id: 1, top: '20%', left: '34%', size: 5, dx: '12px', dy: '-20px', duration: '9s', delay: '0s' },
  { id: 2, top: '28%', left: '62%', size: 4, dx: '-10px', dy: '-18px', duration: '11s', delay: '1.1s' },
  { id: 3, top: '42%', left: '46%', size: 6, dx: '8px', dy: '-22px', duration: '10s', delay: '0.5s' },
  { id: 4, top: '46%', left: '54%', size: 5, dx: '-8px', dy: '-16px', duration: '8.5s', delay: '1.7s' },
  { id: 5, top: '34%', left: '50%', size: 4, dx: '10px', dy: '-14px', duration: '12s', delay: '2.1s' },
  { id: 6, top: '54%', left: '41%', size: 4, dx: '-12px', dy: '-18px', duration: '9.5s', delay: '0.8s' },
];

function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Scroll-driven Ancient Circular Library landing experience:
 * - Uses native window scrolling with critically-damped rAF camera smoothing
 *   (zero scroll hijacking, zero idle rAF loops).
 * - Stage 1: Wide library view at entrance
 * - Stage 2: Smooth forward glide along the single long wooden study table
 * - Stage 3: Main Cyber Chronicles book focus in the center bookshelf
 * - Stage 4: Clear "Enter the World of Cyber" interaction
 */
export function LibraryScene({
  isOverlayActive,
  selectedCopyId,
  onSelectBook,
  soundEnabled,
  onToggleSound,
}) {
  const scrollTrackRef = useRef(null);
  const stageViewportRef = useRef(null);
  const rafRef = useRef(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);

  const [timeOfDay, setTimeOfDay] = useState('day');
  const [openWindows, setOpenWindows] = useState(() => new Set());
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);

  const windActive = openWindows.size > 0;
  const isOverlayActiveRef = useRef(isOverlayActive);

  useEffect(() => {
    isOverlayActiveRef.current = isOverlayActive;
  }, [isOverlayActive]);

  const handleClockRevolution = useCallback(() => {
    // If user has opened or is reading a book, skip magical shuffle while clock keeps running
    if (isOverlayActiveRef.current) return;
    setIsShuffling(true);
    setShuffleSeed((prev) => prev + 1);
    playUiTone(soundEnabled, 'select');
    window.setTimeout(() => {
      setIsShuffling(false);
    }, 4200);
  }, [soundEnabled]);

  const cycleTimeOfDay = useCallback(() => {
    setTimeOfDay((prev) => {
      const idx = TIME_MODES.indexOf(prev);
      return TIME_MODES[(idx + 1) % TIME_MODES.length];
    });
    playUiTone(soundEnabled, 'select');
  }, [soundEnabled]);

  // Automatically cycle Day -> Dusk -> Night every 5 minutes
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimeOfDay((prev) => {
        const idx = TIME_MODES.indexOf(prev);
        return TIME_MODES[(idx + 1) % TIME_MODES.length];
      });
    }, 5 * 60 * 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const handleToggleWindow = useCallback(
    (windowId) => {
      setOpenWindows((prev) => {
        const next = new Set(prev);
        if (next.has(windowId)) {
          next.delete(windowId);
        } else {
          next.add(windowId);
        }
        return next;
      });
      playUiTone(soundEnabled, 'turn');
    },
    [soundEnabled],
  );

  const applyScrollTransforms = useCallback((rawProgress) => {
    const p = clamp01(rawProgress);
    const el = stageViewportRef.current;
    if (el) {
      // Keep library at normal 1.0x viewing scale (zoom removed)
      const vignetteStrength = 0.12 + smoothstep(0.45, 0.95, p) * 0.24;

      el.style.setProperty('--scroll-p', p.toFixed(4));
      el.style.setProperty('--cam-scale', '1');
      el.style.setProperty('--cam-ty', '0%');
      el.style.setProperty('--dome-py', '0px');
      el.style.setProperty('--fg-scale', '1');
      el.style.setProperty('--vignette-opacity', vignetteStrength.toFixed(3));
    }
  }, []);

  useEffect(() => {
    const stepCamera = () => {
      rafRef.current = null;
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const delta = target - current;

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion || Math.abs(delta) < 0.0004) {
        currentProgressRef.current = target;
        applyScrollTransforms(target);
        return;
      }

      // Smooth damped interpolation — stops automatically once settled
      const next = current + delta * 0.15;
      currentProgressRef.current = next;
      applyScrollTransforms(next);
      rafRef.current = window.requestAnimationFrame(stepCamera);
    };

    const readScrollTarget = (immediate = false) => {
      const track = scrollTrackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const maxScrollable = track.offsetHeight - window.innerHeight;
      const nextTarget = maxScrollable <= 0 ? 0 : clamp01(-rect.top / maxScrollable);
      targetProgressRef.current = nextTarget;

      if (immediate) {
        currentProgressRef.current = nextTarget;
        applyScrollTransforms(nextTarget);
        return;
      }

      if (rafRef.current == null) {
        rafRef.current = window.requestAnimationFrame(stepCamera);
      }
    };

    const handleScroll = () => {
      if (isOverlayActive) return;
      readScrollTarget(false);
    };

    const handleResize = () => {
      if (isOverlayActive) return;
      readScrollTarget(true);
    };

    readScrollTarget(true);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (rafRef.current != null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [applyScrollTransforms, isOverlayActive]);

  const handleShelfBookClick = useCallback(
    (book, bayName, originRect) => {
      onSelectBook(
        {
          copyId: book.id,
          bookId: FEATURED_BOOK_ID,
          title: book.isFeatured ? FEATURED_BOOK.title : book.title,
          subtitle: book.isFeatured ? FEATURED_BOOK.subtitle : `Ancient Folio · ${bayName}`,
          palette: book.palette,
          symbol: book.symbol,
          isFeatured: Boolean(book.isFeatured),
          shelfLabel: bayName,
          slotCode: bayName,
        },
        originRect,
      );
    },
    [onSelectBook],
  );

  return (
    <div className="library-scene">
      <a className="skip-link" href="#main-reading-area">
        Skip to ancient circular library
      </a>

      {/* Scroll Track driving the 4 cinematic camera stages */}
      <div ref={scrollTrackRef} className="library-scroll-track">
        <div
          ref={stageViewportRef}
          id="main-reading-area"
          className={`library-sticky-viewport library-sticky-viewport--${timeOfDay} ${
            isOverlayActive ? 'library-sticky-viewport--dimmed' : ''
          }`}
        >
          {/* Minimal Antique Top Header (controls only) */}
          <header className="library-hud">
            <div className="library-hud-controls">
              <button
                type="button"
                className="sound-toggle-btn time-cycle-btn"
                onClick={cycleTimeOfDay}
                aria-label={`Time of day: ${timeOfDay}. Click to switch.`}
                title={`Switch time of day (currently ${timeOfDay})`}
              >
                {timeOfDay === 'day' ? (
                  <Sun size={15} aria-hidden="true" />
                ) : timeOfDay === 'dusk' ? (
                  <Sunset size={15} aria-hidden="true" />
                ) : (
                  <Moon size={15} aria-hidden="true" />
                )}
                <span style={{ textTransform: 'capitalize' }}>{timeOfDay}</span>
              </button>

              <SoundToggle soundEnabled={soundEnabled} onToggle={onToggleSound} />
            </div>
          </header>

          {/* Architectural Camera Stage (preserves exact 16:9 image proportions) */}
          <main className="library-camera-frame" aria-label="Ancient Circular Library Scene">
            <div className="rotunda-stage-box">
              <div className="rotunda-scene-plane">
                <img
                  src={libraryRotundaImg}
                  alt="Grand circular ancient library with curved bookshelves, golden chandelier, and a long wooden study table leading straight toward the center shelf"
                  className="rotunda-bg-image"
                />

                {/* Parallax Layer: Upper Dome Sunbeams */}
                <div className="rotunda-dome-rays" aria-hidden="true" />

                {/* Parallax Layer: Subtle Warm Golden Dust Motes */}
                <div className="library-particles" aria-hidden="true">
                  {GOLDEN_DUST_MOTES.map((mote) => (
                    <span
                      key={mote.id}
                      className="particle-mote"
                      style={{
                        top: mote.top,
                        left: mote.left,
                        width: `${mote.size}px`,
                        height: `${mote.size}px`,
                        '--mote-dx': mote.dx,
                        '--mote-dy': mote.dy,
                        '--mote-duration': mote.duration,
                        '--mote-delay': mote.delay,
                      }}
                    />
                  ))}
                </div>

                {/* Stone-matched patch concealing the baked-in lower chandelier */}
                <div className="lower-chandelier-cover" aria-hidden="true" />

                {/* Medieval Magical Working Wall Clock (replaces back chandelier) */}
                <MedievalClock
                  timeOfDay={timeOfDay}
                  onRevolution={handleClockRevolution}
                  onClockClick={handleClockRevolution}
                />

                {/* Interactive Arched Windows (3D casement + live Day/Dusk/Night sky) */}
                <LibraryWindows
                  timeOfDay={timeOfDay}
                  openWindows={openWindows}
                  onToggleWindow={handleToggleWindow}
                />

                {/* Interactive Library Lights (chandeliers, sconces, table lamps) */}
                <LibraryLights soundEnabled={soundEnabled} windActive={windActive} />

                {/* Interactive Bookshelf Spines aligned to background shelves */}
                <Bookshelf
                  extractedBookId={isOverlayActive ? selectedCopyId : null}
                  interactionDisabled={isOverlayActive}
                  shuffleSeed={shuffleSeed}
                  isShuffling={isShuffling}
                  onSelectBook={handleShelfBookClick}
                />

                {/* Warm Focus Vignette (intensifies gently in Stage 3 & 4) */}
                <div className="rotunda-focus-vignette" aria-hidden="true" />
              </div>
            </div>

            {/* Foreground Parallax Depth Vignette along Bottom Study Table Edge */}
            <div className="rotunda-foreground-parallax" aria-hidden="true" />

            {/* Kage-style Three.js 3D WebGL Atmospheric Layer */}
            <KageThreeLayer
              isOverlayActive={isOverlayActive}
              windActive={windActive}
              timeOfDay={timeOfDay}
            />
          </main>
        </div>
      </div>
    </div>
  );
}
