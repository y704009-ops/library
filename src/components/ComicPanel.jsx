import { SpeechBubble } from './SpeechBubble';

/**
 * Single visual comic panel with scene direction beat and dialogue bubbles.
 */
export function ComicPanel({ panel }) {
  return (
    <article className="comic-panel" aria-label={`Panel ${panel.panelNumber}: ${panel.sceneLabel}`}>
      <div className="comic-panel-header">
        <span className="comic-panel-label">
          Panel 0{panel.panelNumber} · {panel.sceneLabel}
        </span>
        <span className="comic-panel-scene">{panel.sceneNote}</span>
      </div>

      <div className="comic-panel-bubbles">
        {panel.bubbles.map((bubble, idx) => (
          <SpeechBubble
            key={`${panel.panelNumber}-${bubble.speaker}-${idx}`}
            speaker={bubble.speaker}
            dialogue={bubble.dialogue}
          />
        ))}
      </div>
    </article>
  );
}
