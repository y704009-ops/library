/**
 * Speaker-coded speech bubble for comic panel dialogue.
 */
export function SpeechBubble({ speaker, dialogue }) {
  const normalized = speaker.toLowerCase();

  let variant = 'neutral';
  if (normalized === 'nova') variant = 'nova';
  else if (normalized === 'pix') variant = 'pix';
  else if (normalized === 'cipher') variant = 'cipher';
  else if (normalized === 'shadowbyte') variant = 'shadowbyte';
  else if (normalized === 'message') variant = 'alert';

  return (
    <div className={`speech-bubble speech-bubble--${variant}`}>
      <span className="speech-bubble-speaker">{speaker}:</span>
      <span>&ldquo;{dialogue}&rdquo;</span>
    </div>
  );
}
