import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Eye, EyeOff, KeyRound } from 'lucide-react';
import { FEATURED_BOOK } from '../data/bookMetadata';

const PIN_LENGTH = 4;

/**
 * Ancient-library-styled PIN unlock interface.
 * Provides a clean, extensible validation hook (`onValidatePin`) without
 * hardcoding a PIN or implementing real authentication.
 */
export function PinUnlockPanel({ onValidatePin, onBackToBook, onReturnToShelf }) {
  const [digits, setDigits] = useState(Array(PIN_LENGTH).fill(''));
  const [showPin, setShowPin] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const focusSlot = (index) => {
    const clamped = Math.max(0, Math.min(PIN_LENGTH - 1, index));
    inputRefs.current[clamped]?.focus();
  };

  const handleDigitChange = (index, rawValue) => {
    const clean = rawValue.replace(/\D/g, '');
    if (!clean) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      setFeedback(null);
      return;
    }

    // Support pasting or fast multi-character entry
    if (clean.length > 1) {
      setDigits((prev) => {
        const next = [...prev];
        for (let offset = 0; offset < clean.length && index + offset < PIN_LENGTH; offset += 1) {
          next[index + offset] = clean[offset];
        }
        return next;
      });
      setFeedback(null);
      focusSlot(Math.min(PIN_LENGTH - 1, index + clean.length));
      return;
    }

    setDigits((prev) => {
      const next = [...prev];
      next[index] = clean;
      return next;
    });
    setFeedback(null);

    if (index < PIN_LENGTH - 1) {
      focusSlot(index + 1);
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace') {
      if (!digits[index] && index > 0) {
        event.preventDefault();
        setDigits((prev) => {
          const next = [...prev];
          next[index - 1] = '';
          return next;
        });
        focusSlot(index - 1);
      }
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusSlot(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusSlot(index + 1);
    }
  };

  const pinValue = digits.join('');
  const isComplete = pinValue.length === PIN_LENGTH;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isComplete || submitting) {
      setFeedback({
        tone: 'warn',
        text: `Please enter all ${PIN_LENGTH} digits of the seal code.`,
      });
      const firstEmpty = digits.findIndex((d) => !d);
      if (firstEmpty !== -1) focusSlot(firstEmpty);
      return;
    }

    setSubmitting(true);
    try {
      const result = await onValidatePin(pinValue);
      setFeedback({
        tone: 'ready',
        text:
          result?.message ||
          'Seal code captured. Ready for authentication integration.',
      });
    } catch {
      setFeedback({
        tone: 'warn',
        text: 'Unable to verify seal code at this moment.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className="pin-unlock-panel"
      aria-labelledby="pin-unlock-heading"
    >
      <span className="pin-panel-corner pin-panel-corner--tl" aria-hidden="true" />
      <span className="pin-panel-corner pin-panel-corner--tr" aria-hidden="true" />
      <span className="pin-panel-corner pin-panel-corner--bl" aria-hidden="true" />
      <span className="pin-panel-corner pin-panel-corner--br" aria-hidden="true" />

      <div className="pin-seal-emblem" aria-hidden="true">
        <KeyRound size={22} />
      </div>

      <span className="pin-panel-eyebrow">{FEATURED_BOOK.title} · Sealed Tome</span>
      <h3 id="pin-unlock-heading" className="pin-panel-title">
        Enter the Guardian Seal
      </h3>
      <p className="pin-panel-subtitle">
        Inscribe the {PIN_LENGTH}-digit chronicle code to unlatch the antique clasp.
      </p>

      <form className="pin-form" onSubmit={handleSubmit} noValidate>
        <div className="pin-slots-row" role="group" aria-label="4-digit chronicle PIN">
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type={showPin ? 'text' : 'password'}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={PIN_LENGTH}
              value={digit}
              onChange={(e) => handleDigitChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className={`pin-digit-slot ${digit ? 'pin-digit-slot--filled' : ''}`}
              aria-label={`Seal digit ${index + 1} of ${PIN_LENGTH}`}
              disabled={submitting}
            />
          ))}
        </div>

        <div className="pin-utility-row">
          <button
            type="button"
            className="pin-visibility-btn"
            onClick={() => setShowPin((prev) => !prev)}
            aria-pressed={showPin}
          >
            {showPin ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
            <span>{showPin ? 'Hide digits' : 'Reveal digits'}</span>
          </button>
        </div>

        {feedback ? (
          <p
            className={`pin-feedback pin-feedback--${feedback.tone}`}
            role="status"
            aria-live="polite"
          >
            {feedback.text}
          </p>
        ) : null}

        <div className="pin-action-row">
          <button
            type="submit"
            className="cta-primary"
            disabled={!isComplete || submitting}
          >
            <KeyRound size={17} aria-hidden="true" />
            <span>{submitting ? 'Verifying Seal...' : 'Unseal Chronicle'}</span>
          </button>

          <button
            type="button"
            className="cta-secondary"
            onClick={onBackToBook}
            disabled={submitting}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Inspect Tome</span>
          </button>

          <button
            type="button"
            className="cta-secondary"
            onClick={onReturnToShelf}
            disabled={submitting}
          >
            <span>Return to Shelf</span>
          </button>
        </div>
      </form>
    </section>
  );
}
