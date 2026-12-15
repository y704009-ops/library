import { KeyRound, Lock, LockOpen } from 'lucide-react';

/**
 * Antique bronze & brass magnetic clasp attached to the fore-edge of the ancient book.
 * Supports locked -> unlocking -> unlocked states with keyboard and pointer access.
 */
export function MagneticLock({ lockState, interactive, onUnlock }) {
  const isLocked = lockState === 'locked';
  const isUnlocking = lockState === 'unlocking';

  const statusText = isLocked
    ? 'Locked'
    : isUnlocking
      ? 'Unsealing...'
      : 'Unlocked';

  const content = (
    <>
      <span className="magnetic-clasp-core" aria-hidden="true">
        {isLocked ? (
          <Lock size={14} />
        ) : isUnlocking ? (
          <KeyRound size={14} />
        ) : (
          <LockOpen size={14} />
        )}
      </span>
      <span className="magnetic-clasp-label">{statusText}</span>
    </>
  );

  if (!interactive) {
    return (
      <span
        className={`magnetic-clasp magnetic-clasp--${lockState} magnetic-clasp--static`}
        aria-hidden="true"
      >
        {content}
      </span>
    );
  }

  return (
    <button
      type="button"
      className={`magnetic-clasp magnetic-clasp--${lockState}`}
      onClick={onUnlock}
      disabled={!isLocked}
      aria-label={
        isLocked
          ? 'Unlock antique magnetic clasp on the ancient book'
          : `Antique clasp status: ${statusText}`
      }
    >
      {content}
    </button>
  );
}
