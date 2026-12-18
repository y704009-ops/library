const ROTUNDA_WINDOWS = [
  { id: 'win-far-left', label: 'Far-Left Gothic Window', left: 17.8, top: -1.8, width: 7.3, height: 20.2, skewY: 20 },
  { id: 'win-second-left', label: 'Second-Left Gothic Window', left: 29.9, top: 6.8, width: 6.3, height: 22.6, skewY: 12.5 },
  { id: 'win-center-left', label: 'Center-Left Gothic Window', left: 40.3, top: 16.2, width: 6.5, height: 22.2, skewY: 4.5 },
  { id: 'win-center-right', label: 'Center-Right Gothic Window', left: 65.1, top: 15.8, width: 6.2, height: 22.2, skewY: -4.5 },
  { id: 'win-second-right', label: 'Right Gothic Window', left: 75.5, top: 7.0, width: 5.5, height: 21.8, skewY: -10.5 },
];

/**
 * Interactive arched Gothic window overlays aligned to the rotunda windows.
 * Clicking any window swings its casement open in 3D perspective to reveal
 * the live Day / Dusk / Night sky outside and lets a gentle breeze inside.
 */
export function LibraryWindows({ timeOfDay, openWindows, onToggleWindow }) {
  return (
    <div className="library-windows-layer" role="group" aria-label="Interactive library windows">
      {ROTUNDA_WINDOWS.map((win) => {
        const isOpen = openWindows.has(win.id);
        return (
          <button
            key={win.id}
            type="button"
            className={`library-window-btn ${isOpen ? 'library-window-btn--open' : ''}`}
            style={{
              left: `${win.left}%`,
              top: `${win.top}%`,
              width: `${win.width}%`,
              height: `${win.height}%`,
              transform: `skewY(${win.skewY}deg)`,
            }}
            onClick={() => onToggleWindow(win.id)}
            aria-pressed={isOpen}
            aria-label={`${win.label}: ${isOpen ? 'Open' : 'Closed'}. Click to ${
              isOpen ? 'close' : 'open'
            }.`}
            title={`${win.label} (${isOpen ? 'Open' : 'Closed'})`}
            data-window-id={win.id}
          >
            {/* Live Sky Layer revealed when casement swings open */}
            <span className={`window-sky-backdrop window-sky-backdrop--${timeOfDay}`} aria-hidden="true">
              {timeOfDay === 'night' ? <span className="window-sky-stars" /> : null}
            </span>

            {/* 3D-Hinged Casement Frame */}
            <span className="window-casement-hinge" aria-hidden="true">
              <span className="window-casement-pane" />
            </span>
          </button>
        );
      })}
    </div>
  );
}
