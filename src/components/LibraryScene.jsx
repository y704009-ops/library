import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Library } from 'lucide-react';
import libraryRotundaImg from '../assets/library/library-rotunda.jpg';
import { FEATURED_BOOK, FEATURED_BOOK_ID, SCROLL_STAGES } from '../data/bookMetadata';
import { Bookshelf } from './Bookshelf';
import { SoundToggle } from './SoundToggle';

const GOLDEN_DUST_MOTES = [
  { id: 1, top: '20%', left: '34%', size: 5, dx: '12px', dy: '-20px', duration: '9s', delay: '0s' },
  { id: 2, top: '28%', left: '62%', size: 4, dx: '-10px', dy: '-18px', duration: '11s', delay: '1.1s' },
  { id: 3, top: '42%', left: '46%', size: 6, dx: '8px', dy: '-22px', duration: '10s', delay: '0.5s' },
  { id: 4, top: '46%', left: '54%', size: 5, dx: '-8px', dy: '-16px', duration: '8.5s', delay: '1.7s' },
  { id: 5, top: '34%', left: '50%', size: 4, dx: '10px', dy: '-14px', duration: '12s', delay: '2.1s' },
  { id: 6, top: '54%', left: '41%', size: 4, dx: '-12px', dy: '-18px', duration: '9.5s', delay: '0.8s' },
];

function computeStageFromProgress(p) {
  if (p >= 0.82) return 4;
  if (p >= 0.54) return 3;
  if (p >= 0.2) return 2;
  return 1;
}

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
 * - Stage 3: Main Cyber Chronicles book focus with warm golden highlight
 * - Stage 4: Clear "Enter the World of Cyber" interaction
 */
export function LibraryScene({
  isOverlayActive,
  selectedCopyId,
  onSelectBook,
  onEnterFromStage4,
  soundEnabled,
  onToggleSound,
}) {
  const scrollTrackRef = useRef(null);
  const stageViewportRef = useRef(null);
  const rafRef = useRef(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);

  const [activeStage, setActiveStage] = useState(1);

  const applyScrollTransforms = useCallback((rawProgress) => {
    const p = clamp01(rawProgress);
    const el = stageViewportRef.current;
    if (el) {
      // Gentle cinematic curve down the study table toward the center bookshelf
      const forwardEase = smoothstep(0, 0.62, p);
      const focusEase = smoothstep(0.55, 1.0, p);

      const camScale = 1 + forwardEase * 0.64 + focusEase * 0.88; // 1.00 -> 2.52
      // Keep the interactive book at native 1.0x resolution in Stage 4 and scale DOWN in Stages 1-3
      const bookScale = Math.min(1, 0.39 * camScale);
      const camTranslateY = forwardEase * -2.1 - focusEase * 1.3;
      const domeParallaxY = p * -36;
      const tableForegroundScale = 1 + p * 0.22;
      const vignetteStrength = 0.12 + smoothstep(0.45, 0.95, p) * 0.42;
      const bookGlow = 0.24 + smoothstep(0.48, 0.88, p) * 0.76;

      el.style.setProperty('--scroll-p', p.toFixed(4));
      el.style.setProperty('--cam-scale', camScale.toFixed(4));
      el.style.setProperty('--book-scale', bookScale.toFixed(4));
      el.style.setProperty('--cam-ty', `${camTranslateY.toFixed(2)}%`);
      el.style.setProperty('--dome-py', `${domeParallaxY.toFixed(1)}px`);
      el.style.setProperty('--fg-scale', tableForegroundScale.toFixed(4));
      el.style.setProperty('--vignette-opacity', vignetteStrength.toFixed(3));
      el.style.setProperty('--book-glow', bookGlow.toFixed(3));
    }

    const nextStage = computeStageFromProgress(p);
    setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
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

  const scrollToStage = useCallback((targetProgress) => {
    const track = scrollTrackRef.current;
    if (!track) return;
    const maxScrollable = Math.max(0, track.offsetHeight - window.innerHeight);
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const targetY = trackTop + maxScrollable * targetProgress;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: targetY,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  const currentStageMeta = SCROLL_STAGES[activeStage - 1] || SCROLL_STAGES[0];
  const isFocusedStage = activeStage >= 3;
  const isInteractionStage = activeStage === 4;

  const handleShelfBookClick = useCallback(() => {
    onSelectBook({
      copyId: 'center-alcove-main-tome',
      bookId: FEATURED_BOOK_ID,
      shelfLabel: FEATURED_BOOK.shelfLocation,
      slotCode: 'Center Alcove',
    });
  }, [onSelectBook]);

  const handleStage4Enter = useCallback(() => {
    onEnterFromStage4({
      copyId: 'center-alcove-main-tome',
      bookId: FEATURED_BOOK_ID,
      shelfLabel: FEATURED_BOOK.shelfLocation,
      slotCode: 'Center Alcove',
    });
  }, [onEnterFromStage4]);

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
          className={`library-sticky-viewport ${
            isOverlayActive ? 'library-sticky-viewport--dimmed' : ''
          }`}
        >
          {/* Minimal Antique Top Header */}
          <header className="library-hud">
            <div className="library-brand">
              <span className="library-brand-badge" aria-hidden="true">
                <Library size={16} />
              </span>
              <div>
                <p className="library-brand-title">{FEATURED_BOOK.title}</p>
                <span className="library-brand-sub">{FEATURED_BOOK.subtitle}</span>
              </div>
            </div>

            <div className="library-hud-controls">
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

                {/* Warm Focus Vignette (intensifies gently in Stage 3 & 4) */}
                <div className="rotunda-focus-vignette" aria-hidden="true" />
              </div>

              {/* Un-upscaled sibling overlay plane locked to (50%, 48%) so the book never blurs */}
              <div className="rotunda-overlay-plane">
                <Bookshelf
                  isFocusedStage={isFocusedStage}
                  isSelected={Boolean(selectedCopyId)}
                  onSelectBook={handleShelfBookClick}
                />
              </div>
            </div>

            {/* Foreground Parallax Depth Vignette along Bottom Study Table Edge */}
            <div className="rotunda-foreground-parallax" aria-hidden="true" />
          </main>

          {/* Stage 4 Interactive CTA Overlay (appears when scrolled to Stage 4) */}
          {isInteractionStage && !isOverlayActive ? (
            <div className="stage4-cta-dock" role="region" aria-label="Enter the World of Cyber">
              <button
                type="button"
                className="stage4-enter-btn"
                onClick={handleStage4Enter}
              >
                <span>{FEATURED_BOOK.ctaLabel}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          ) : null}

          {/* Minimal Bottom Scroll Progress & Keyboard-Accessible Stage Controls */}
          <footer className="library-scroll-hud">
            <div className="scroll-progress-rail" aria-hidden="true">
              <div className="scroll-progress-fill" />
            </div>

            <div className="library-hud-bottom-row">
              <div className="stage-caption-pill" role="status" aria-live="polite">
                <span className="stage-number-tag">Stage {activeStage} / 4</span>
                <span className="stage-caption-text">{currentStageMeta.caption}</span>
              </div>

              <nav className="stage-pills-nav" aria-label="Library camera stages">
                {SCROLL_STAGES.map((stage) => (
                  <button
                    key={stage.id}
                    type="button"
                    className={`stage-pill-btn ${
                      activeStage === stage.id ? 'stage-pill-btn--active' : ''
                    }`}
                    onClick={() => scrollToStage(stage.targetProgress)}
                    aria-current={activeStage === stage.id ? 'step' : undefined}
                  >
                    <span>
                      {stage.id}. {stage.label}
                    </span>
                  </button>
                ))}
              </nav>

              {activeStage === 1 ? (
                <button
                  type="button"
                  className="scroll-cue-btn"
                  onClick={() => scrollToStage(SCROLL_STAGES[1].targetProgress)}
                  aria-label="Scroll forward along the study table"
                >
                  <span>Scroll to Explore</span>
                  <ChevronDown size={15} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
