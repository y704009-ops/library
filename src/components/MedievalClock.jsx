import { useEffect, useRef, useState } from 'react';

const REVOLUTION_MS = 60 * 1000; // 1 full magical minute-hand revolution per 60s

/**
 * Medieval & magical working astronomical wall clock mounted on the stone wall
 * (replacing the back chandelier). Runs continuously with the Day / Dusk / Night cycle
 * and triggers `onRevolution` each time the minute hand completes a 360° sweep.
 */
export function MedievalClock({ timeOfDay, onRevolution, onClockClick }) {
  const [minuteAngle, setMinuteAngle] = useState(0);
  const lastRevolutionRef = useRef(0);
  const onRevolutionRef = useRef(onRevolution);

  useEffect(() => {
    onRevolutionRef.current = onRevolution;
  }, [onRevolution]);

  useEffect(() => {
    const startTime = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const revolutions = Math.floor(elapsed / REVOLUTION_MS);
      const progress = (elapsed % REVOLUTION_MS) / REVOLUTION_MS;
      setMinuteAngle(progress * 360);

      if (revolutions > lastRevolutionRef.current) {
        lastRevolutionRef.current = revolutions;
        onRevolutionRef.current?.();
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, []);

  const hourAngle =
    timeOfDay === 'day'
      ? (minuteAngle / 12)
      : timeOfDay === 'dusk'
        ? 180 + minuteAngle / 12
        : 300 + minuteAngle / 12;

  return (
    <button
      type="button"
      className={`medieval-wall-clock medieval-wall-clock--${timeOfDay}`}
      onClick={onClockClick}
      title="Click the magical clock to reshuffle all books"
      aria-label={`Magical medieval wall clock (${timeOfDay} phase). Click to reshuffle books.`}
    >
      <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
        {/* Magical outer rune ring */}
        <circle
          cx="60"
          cy="60"
          r="57"
          fill="none"
          stroke="rgba(245, 198, 108, 0.45)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          className="medieval-clock-rune-ring"
        />

        {/* Aged bronze bezel */}
        <circle cx="60" cy="60" r="52" fill="#3a2412" stroke="#b88839" strokeWidth="4" />
        <circle cx="60" cy="60" r="46" fill="#4b2f18" stroke="#e6c16e" strokeWidth="1.4" />
        <circle
          cx="60"
          cy="60"
          r="40"
          fill="none"
          stroke="rgba(230, 193, 110, 0.32)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />

        {/* Day / Dusk / Night celestial emblem */}
        {timeOfDay === 'day' ? (
          <circle cx="60" cy="34" r="5.5" fill="#f5c66c" />
        ) : timeOfDay === 'dusk' ? (
          <circle cx="60" cy="34" r="5.5" fill="#e58647" />
        ) : (
          <path d="M62 28 A5.5 5.5 0 1 0 66 38 A4.5 4.5 0 1 1 62 28 Z" fill="#c9dcf7" />
        )}

        {/* Roman numerals */}
        <text x="60" y="21" textAnchor="middle" fill="#e6c16e" fontSize="8.5" fontFamily="Georgia, serif">
          XII
        </text>
        <text x="97" y="63" textAnchor="middle" fill="#e6c16e" fontSize="8.5" fontFamily="Georgia, serif">
          III
        </text>
        <text x="60" y="102" textAnchor="middle" fill="#e6c16e" fontSize="8.5" fontFamily="Georgia, serif">
          VI
        </text>
        <text x="23" y="63" textAnchor="middle" fill="#e6c16e" fontSize="8.5" fontFamily="Georgia, serif">
          IX
        </text>

        {/* Hour hand */}
        <g transform={`rotate(${hourAngle.toFixed(1)} 60 60)`}>
          <path d="M58 60 L60 33 L62 60 Z" fill="#e6c16e" />
        </g>

        {/* Minute hand */}
        <g transform={`rotate(${minuteAngle.toFixed(1)} 60 60)`}>
          <path d="M58.8 60 L60 22 L61.2 60 Z" fill="#f6dca0" />
        </g>

        {/* Center brass pin */}
        <circle cx="60" cy="60" r="3.6" fill="#e6c16e" stroke="#241206" strokeWidth="1" />
      </svg>
    </button>
  );
}
