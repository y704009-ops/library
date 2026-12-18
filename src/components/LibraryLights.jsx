import { useState } from 'react';
import { playUiTone } from '../utils/soundEffects';

const LIBRARY_LIGHTS = [
  { id: 'chandelier-upper', label: 'Upper Chandelier', left: 51.4, top: 13.5, size: 12.5, poolSize: 34 },
  { id: 'sconce-far-left', label: 'Far-Left Wall Sconce', left: 17.5, top: 23.8, size: 5.0, poolSize: 18 },
  { id: 'sconce-left-mid', label: 'Left Arch Sconce', left: 17.8, top: 56.0, size: 4.5, poolSize: 18 },
  { id: 'sconce-right-mid', label: 'Right Arch Sconce', left: 83.2, top: 56.0, size: 4.5, poolSize: 18 },
  { id: 'sconce-far-right', label: 'Far-Right Wall Sconce', left: 87.2, top: 23.8, size: 5.0, poolSize: 18 },
  { id: 'lamp-table-front', label: 'Front Table Lamp', left: 44.8, top: 76.2, size: 6.0, poolSize: 24 },
  { id: 'lamp-table-back', label: 'Back Table Lamp', left: 53.0, top: 70.8, size: 4.8, poolSize: 20 },
];

/**
 * Interactive light fixtures (chandeliers, wall sconces, and table lamps).
 * Uses a subtle ambient shadow layer + per-light radial light pools so turning
 * a light off smoothly removes its pool of light from the room.
 */
export function LibraryLights({ soundEnabled, windActive = false }) {
  const [offLights, setOffLights] = useState(() => new Set());
  const [chandelierSwinging, setChandelierSwinging] = useState(false);

  const toggleLight = (id) => {
    setOffLights((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
    if (id === 'chandelier-upper') {
      setChandelierSwinging(true);
      window.setTimeout(() => setChandelierSwinging(false), 3200);
    }
    playUiTone(soundEnabled, 'turn');
  };

  return (
    <div
      className={`library-lights-layer ${windActive ? 'library-lights-layer--wind' : ''}`}
      role="group"
      aria-label="Interactive library lights"
    >
      {/* Subtle ambient shadow so lit fixtures cast a natural warm pool */}
      <div className="library-ambient-dim" aria-hidden="true" />

      {LIBRARY_LIGHTS.map((light) => {
        const isOff = offLights.has(light.id);
        const isSwinging =
          light.id === 'chandelier-upper' && (windActive || chandelierSwinging);
        return (
          <div key={light.id}>
            {/* Warm radial light pool cast into the room when ON */}
            <span
              className={`library-light-pool ${isOff ? 'library-light-pool--off' : ''} ${
                isSwinging ? 'library-light-pool--swing' : ''
              }`}
              style={{
                left: `${light.left}%`,
                top: `${light.top}%`,
                width: `${light.poolSize}%`,
              }}
              aria-hidden="true"
            />

            {/* Clickable fixture hotspot */}
            <button
              type="button"
              className={`library-light-btn ${isOff ? 'library-light-btn--off' : 'library-light-btn--on'} ${
                isSwinging ? 'library-light-btn--swing' : ''
              }`}
              style={{
                left: `${light.left}%`,
                top: `${light.top}%`,
                width: `${light.size}%`,
              }}
              onClick={() => toggleLight(light.id)}
              aria-pressed={!isOff}
              aria-label={`${light.label}: ${isOff ? 'Off' : 'On'}. Click to toggle.`}
              title={`${light.label} (${isOff ? 'Off' : 'On'})`}
              data-light-id={light.id}
            />
          </div>
        );
      })}
    </div>
  );
}
