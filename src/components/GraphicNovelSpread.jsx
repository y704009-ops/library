import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import '../styles/graphicNovel.css';

function GraphicNovelPanel({ panel }) {
  const accentCls =
    panel.accent === 'hero'
      ? 'gn-panel--hero'
      : panel.accent === 'villain'
        ? 'gn-panel--villain'
        : '';

  if (panel.isDataVisual) {
    return (
      <div className={`gn-panel ${accentCls}`} style={{ gridArea: panel.slot }}>
        <div className="gn-data-screen">
          <div className="gn-data-top">
            <span className="gn-data-header">THREAT TELEMETRY</span>
            {panel.sfx ? (
              <span className={`gn-sfx-inline gn-sfx--${panel.sfx.tone}`}>{panel.sfx.text}</span>
            ) : null}
          </div>
          <div className="gn-data-rows">
            {panel.mockDataRows.map((row) => (
              <div key={row.key} className="gn-data-row">
                <span className="gn-data-key">{row.key}</span>
                <span className="gn-data-val">{row.val}</span>
              </div>
            ))}
          </div>
          {panel.narration ? <div className="gn-narration-inline">{panel.narration}</div> : null}
        </div>
      </div>
    );
  }

  const artSide = panel.artSide === 'right' ? 'right' : 'left';

  return (
    <div
      className={`gn-panel gn-panel--split gn-panel--art-${artSide} ${accentCls}`}
      style={{ gridArea: panel.slot }}
    >
      {/* Dedicated Character Artwork Half (face & eyes completely unobstructed) */}
      <div className="gn-art-box">
        <img
          src={panel.image}
          alt={panel.alt}
          className="gn-panel-img"
          style={{
            objectPosition: panel.objectPosition || 'center 22%',
            objectFit: panel.objectFit || 'cover',
          }}
        />
        <div className="gn-panel-vignette" aria-hidden="true" />
        {panel.isShieldOverlay ? <div className="gn-shield-fx" aria-hidden="true" /> : null}
        {panel.hasBlockedScreen ? (
          <div className="gn-blocked-laptop gn-blocked-laptop--interactive" aria-hidden="true">
            <div className="gn-laptop-screen gn-laptop-screen--wide">
              <div className="gn-laptop-bar">
                <span className="gn-laptop-dot" />
                <span className="gn-laptop-status">FIREWALL · SECURED</span>
              </div>
              <div className="gn-laptop-code">
                <span>&gt; BLOCK PHISHING_HOST</span>
                <span>&gt; 2FA SHIELD: ACTIVE</span>
              </div>
            </div>
            <div className="gn-laptop-keyboard" />
          </div>
        ) : null}
        {panel.imageSecondary ? (
          <img src={panel.imageSecondary} alt="" className="gn-emblem-inset" aria-hidden="true" />
        ) : null}
      </div>

      {/* Dedicated Story / Dialogue Half */}
      <div className="gn-story-box">
        {panel.sfx ? (
          <span className={`gn-sfx-inline gn-sfx--${panel.sfx.tone}`}>{panel.sfx.text}</span>
        ) : null}

        {panel.narration ? <div className="gn-narration-inline">{panel.narration}</div> : null}

        {panel.dialogue ? (
          <div className={`gn-bubble-inline gn-bubble--${panel.dialogue.tone}`}>
            {panel.dialogue.text}
          </div>
        ) : null}

        {panel.mockUi?.kind === 'link' ? (
          <div className="gn-mock-link-inline">{panel.mockUi.label}</div>
        ) : null}

        {panel.imageInset ? (
          <div className="gn-inset-row">
            <img
              src={panel.imageInset}
              alt="Ishaan relieved and safe"
              className="gn-relieved-inset-inline"
            />
            <span className="gn-safe-badge">2FA SECURED</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Phase 2 Graphic Novel Two-Page Spread Renderer (fixed width, 3 panels per page)
 */
export function GraphicNovelSpread({
  spread,
  canTurnPrev,
  canTurnNext,
  onTurnPrev,
  onTurnNext,
  onLessonCheck,
}) {
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [prevSpreadId, setPrevSpreadId] = useState(spread?.id);
  if (spread?.id !== prevSpreadId) {
    setPrevSpreadId(spread?.id);
    setSelectedOpt(null);
  }

  if (!spread) return null;

  const hook = spread.lessonCheckHook;
  const isAnswered = selectedOpt !== null && hook?.options;
  const isCorrect = isAnswered && selectedOpt === hook.answer;

  return (
    <div className="gn-book-scroll-area" role="region" aria-label={spread.title}>
      <div className="gn-spread-shell">
        <article
          className={`gn-page gn-page--left${canTurnPrev ? ' gn-page--clickable' : ''}`}
          onClick={canTurnPrev ? onTurnPrev : undefined}
          title={canTurnPrev ? 'Click left page for previous spread' : undefined}
        >
          <div className="gn-page-header">
            <span className="gn-chapter-chip">{spread.chapterLabel}</span>
            <span className="gn-page-num">PAGE {spread.leftPageNumber}</span>
          </div>
          <h3 className="gn-title">{spread.title}</h3>

          <div className="gn-grid--3panel">
            {spread.leftPanels.map((panel) => (
              <GraphicNovelPanel key={panel.id} panel={panel} />
            ))}
          </div>
        </article>

        <div className="gn-gutter-spine" aria-hidden="true" />

        <article
          className={`gn-page gn-page--right${canTurnNext ? ' gn-page--clickable' : ''}`}
          onClick={canTurnNext ? onTurnNext : undefined}
          title={canTurnNext ? 'Click right page for next spread' : undefined}
        >
          <div className="gn-page-header">
            <span className="gn-chapter-chip gn-chapter-chip--villain">
              {spread.rightLabel || 'THREAT DETECTED'}
            </span>
            <span className="gn-page-num">PAGE {spread.rightPageNumber}</span>
          </div>

          <div className="gn-grid--3panel">
            {spread.rightPanels.map((panel) => (
              <GraphicNovelPanel key={panel.id} panel={panel} />
            ))}
          </div>
        </article>
      </div>

      {/* Brown Lower Book Area: Integrated Interactive Lesson-Check Section */}
      {hook ? (
        <section className="gn-brown-lesson-area" aria-label="Lesson Check">
          <div className="gn-brown-divider" aria-hidden="true">
            <span />
            <em>✦</em>
            <span />
          </div>
          <div className="gn-brown-lesson-inner">
            <div className="gn-brown-lesson-copy">
              <span className="gn-brown-topic">{hook.lessonTag}</span>
              <p className="gn-brown-question">{hook.prompt}</p>
              {hook.options ? (
                <div className="gn-brown-options">
                  {hook.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`gn-brown-opt${
                        selectedOpt === idx
                          ? idx === hook.answer
                            ? ' gn-brown-opt--correct'
                            : ' gn-brown-opt--wrong'
                          : ''
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedOpt(idx);
                        onLessonCheck?.(spread, idx);
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : null}
              {isAnswered ? (
                <p className={`gn-brown-feedback ${isCorrect ? 'gn-brown-feedback--ok' : 'gn-brown-feedback--retry'}`}>
                  {isCorrect
                    ? `✓ Sahi jawab! ${hook.explanation}`
                    : `✗ Dobara sochein: ${hook.explanation}`}
                </p>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
