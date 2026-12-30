import { Volume2, VolumeX } from 'lucide-react';

export function SoundToggle({ soundEnabled, onToggle }) {
  return (
    <button
      type="button"
      className="sound-toggle-btn"
      aria-pressed={soundEnabled}
      aria-label={soundEnabled ? 'Mute sound and narration' : 'Enable sound and narration'}
      onClick={onToggle}
    >
      {soundEnabled ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
      <span>{soundEnabled ? 'Sound: On' : 'Sound: Off'}</span>
    </button>
  );
}
