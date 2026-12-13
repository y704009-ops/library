/**
 * Page-specific character cutout illustration.
 * Renders a unique original SVG character/topic composition for each of Pages 01–15
 * (no reused artwork across pages, no essential text baked inside SVG artwork)
 * alongside clearly labelled temporary placeholder metadata.
 */

function CharacterIllustrationSvg({ variant }) {
  switch (variant) {
    case 'nova-explorer':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="rgba(34,211,238,0.1)" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="5 4" />
          {/* Nova visor silhouette + glowing tome */}
          <path d="M40 94 C40 72, 80 72, 80 94 Z" fill="#164e63" stroke="#22d3ee" strokeWidth="2" />
          <circle cx="60" cy="48" r="16" fill="#0f2942" stroke="#67e8f9" strokeWidth="2" />
          <path d="M48 47 Q60 41 72 47 Q60 53 48 47 Z" fill="#22d3ee" />
          <rect x="68" y="66" width="22" height="17" rx="3" fill="#4c2d1f" stroke="#e3be74" strokeWidth="1.8" />
          <circle cx="28" cy="34" r="3" fill="#a855f7" />
          <circle cx="92" cy="30" r="2.5" fill="#22d3ee" />
        </svg>
      );
    case 'professor-atlas':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <polygon points="60,12 102,36 102,84 60,108 18,84 18,36" fill="rgba(20,184,166,0.12)" stroke="#14b8a6" strokeWidth="1.8" />
          <path d="M36 92 L46 66 L74 66 L84 92 Z" fill="#134e4a" stroke="#5eead4" strokeWidth="2" />
          <circle cx="60" cy="46" r="14" fill="#0f2942" stroke="#5eead4" strokeWidth="2" />
          <rect x="49" y="42" width="9" height="6" rx="2" fill="none" stroke="#e3be74" strokeWidth="1.8" />
          <rect x="62" y="42" width="9" height="6" rx="2" fill="none" stroke="#e3be74" strokeWidth="1.8" />
          <circle cx="92" cy="58" r="9" fill="none" stroke="#22d3ee" strokeWidth="1.6" />
          <circle cx="92" cy="58" r="3" fill="#22d3ee" />
        </svg>
      );
    case 'cipher-shield':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <path d="M60 14 L96 28 V58 C96 81 78 97 60 106 C42 97 24 81 24 58 V28 Z" fill="rgba(34,211,238,0.16)" stroke="#22d3ee" strokeWidth="2.4" />
          <path d="M60 25 L84 35 V56 C84 72 72 84 60 92 C48 84 36 72 36 56 V35 Z" fill="#0c2647" stroke="#e3be74" strokeWidth="1.8" />
          <circle cx="60" cy="48" r="10" fill="#1e3a8a" stroke="#67e8f9" strokeWidth="2" />
          <path d="M46 76 C48 64, 72 64, 74 76" fill="none" stroke="#67e8f9" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'privacy-sentinel':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <circle cx="60" cy="60" r="46" fill="rgba(139,92,246,0.14)" stroke="#a855f7" strokeWidth="1.8" />
          {/* Cloaked sentinel + hidden ID card */}
          <path d="M32 94 L46 42 Q60 28 74 42 L88 94 Z" fill="#2e1065" stroke="#c084fc" strokeWidth="2" />
          <rect x="48" y="42" width="24" height="10" rx="5" fill="#22d3ee" />
          <rect x="66" y="66" width="24" height="16" rx="3" fill="#0f172a" stroke="#c084fc" strokeWidth="1.6" />
          <line x1="70" y1="72" x2="84" y2="72" stroke="#c084fc" strokeWidth="2" />
          <line x1="70" y1="77" x2="79" y2="77" stroke="#22d3ee" strokeWidth="2" />
        </svg>
      );
    case 'password-knight':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <rect x="22" y="20" width="76" height="80" rx="12" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="1.8" />
          {/* Knight helm + golden dual-gate key */}
          <path d="M44 48 L60 26 L76 48 L72 66 H48 Z" fill="#1e293b" stroke="#fcd34d" strokeWidth="2" />
          <line x1="51" y1="48" x2="69" y2="48" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
          <circle cx="44" cy="82" r="8" fill="none" stroke="#fcd34d" strokeWidth="2.4" />
          <path d="M52 82 H84 M74 82 V89 M82 82 V89" stroke="#fcd34d" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'phish-hunter':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <circle cx="60" cy="60" r="46" fill="rgba(20,184,166,0.12)" stroke="#2dd4bf" strokeWidth="1.8" />
          {/* Scanner crosshair cutting a deceptive hook */}
          <path d="M74 26 V64 C74 75 56 77 56 64" fill="none" stroke="#c084fc" strokeWidth="3" strokeLinecap="round" />
          <circle cx="52" cy="58" r="20" fill="none" stroke="#2dd4bf" strokeWidth="2.4" />
          <line x1="34" y1="78" x2="76" y2="36" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          <circle cx="52" cy="58" r="4" fill="#2dd4bf" />
        </svg>
      );
    case 'otp-guardian':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <circle cx="60" cy="60" r="46" fill="rgba(245,158,11,0.12)" stroke="#fbbf24" strokeWidth="2" />
          <circle cx="60" cy="60" r="32" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.6" strokeDasharray="6 4" />
          {/* Vault padlock */}
          <path d="M47 54 V44 C47 36 73 36 73 44 V54" fill="none" stroke="#fcd34d" strokeWidth="3" />
          <rect x="42" y="54" width="36" height="28" rx="6" fill="#1e293b" stroke="#fcd34d" strokeWidth="2.2" />
          <circle cx="52" cy="68" r="2.6" fill="#22d3ee" />
          <circle cx="60" cy="68" r="2.6" fill="#22d3ee" />
          <circle cx="68" cy="68" r="2.6" fill="#22d3ee" />
        </svg>
      );
    case 'kindness-hero':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <circle cx="60" cy="60" r="46" fill="rgba(168,85,247,0.14)" stroke="#c084fc" strokeWidth="1.8" />
          {/* Protective halo + emblem heart shield */}
          <path d="M60 88 C36 72 28 56 28 43 C28 33 36 26 45 26 C52 26 57 30 60 35 C63 30 68 26 75 26 C84 26 92 33 92 43 C92 56 84 72 60 88 Z" fill="rgba(34,211,238,0.18)" stroke="#67e8f9" strokeWidth="2.4" />
          <circle cx="60" cy="54" r="10" fill="#c084fc" opacity="0.8" />
        </svg>
      );
    case 'shield-maiden':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <polygon points="60,14 98,38 84,96 36,96 22,38" fill="rgba(34,211,238,0.12)" stroke="#22d3ee" strokeWidth="2" />
          {/* Privacy control toggle bars */}
          <rect x="36" y="40" width="48" height="12" rx="6" fill="#0f2942" stroke="#67e8f9" strokeWidth="1.6" />
          <circle cx="75" cy="46" r="4" fill="#22d3ee" />
          <rect x="36" y="58" width="48" height="12" rx="6" fill="#0f2942" stroke="#c084fc" strokeWidth="1.6" />
          <circle cx="45" cy="64" r="4" fill="#c084fc" />
          <rect x="36" y="76" width="48" height="12" rx="6" fill="#0f2942" stroke="#14b8a6" strokeWidth="1.6" />
          <circle cx="75" cy="82" r="4" fill="#2dd4bf" />
        </svg>
      );
    case 'app-inspector':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <rect x="26" y="24" width="52" height="62" rx="10" fill="#0f2942" stroke="#2dd4bf" strokeWidth="2" />
          <path d="M40 54 L49 63 L65 45" fill="none" stroke="#2dd4bf" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Magnifier */}
          <circle cx="76" cy="72" r="18" fill="rgba(15,23,42,0.88)" stroke="#22d3ee" strokeWidth="2.6" />
          <line x1="89" y1="85" x2="102" y2="98" stroke="#e3be74" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
    case 'network-ranger':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <circle cx="60" cy="60" r="46" fill="rgba(34,211,238,0.1)" stroke="#38bdf8" strokeWidth="1.6" />
          <path d="M30 48 Q60 22 90 48" fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
          <path d="M40 60 Q60 40 80 60" fill="none" stroke="#2dd4bf" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 72 Q60 60 70 72" fill="none" stroke="#e3be74" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="84" r="5" fill="#22d3ee" />
          <path d="M46 92 H74" stroke="#67e8f9" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'echo-footprint':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <circle cx="60" cy="60" r="46" fill="rgba(139,92,246,0.12)" stroke="#a855f7" strokeWidth="1.8" />
          {/* Luminous mirrored footprints */}
          <ellipse cx="46" cy="48" rx="9" ry="14" transform="rotate(-12 46 48)" fill="rgba(34,211,238,0.35)" stroke="#67e8f9" strokeWidth="2" />
          <ellipse cx="74" cy="66" rx="9" ry="14" transform="rotate(10 74 66)" fill="rgba(192,132,252,0.35)" stroke="#c084fc" strokeWidth="2" />
          <circle cx="42" cy="30" r="3" fill="#67e8f9" />
          <circle cx="76" cy="46" r="3" fill="#c084fc" />
          <line x1="22" y1="90" x2="98" y2="90" stroke="#67e8f9" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
      );
    case 'truth-seeker':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <polygon points="60,18 98,88 22,88" fill="rgba(245,158,11,0.12)" stroke="#fbbf24" strokeWidth="2.2" />
          <circle cx="60" cy="62" r="16" fill="#0f2942" stroke="#22d3ee" strokeWidth="2.2" />
          <path d="M53 62 L58 67 L68 56" fill="none" stroke="#2dd4bf" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'cyber-medic':
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <circle cx="60" cy="60" r="46" fill="rgba(20,184,166,0.14)" stroke="#2dd4bf" strokeWidth="2" />
          {/* Rescue cyber-cross */}
          <rect x="51" y="28" width="18" height="64" rx="4" fill="#0f2942" stroke="#2dd4bf" strokeWidth="2" />
          <rect x="28" y="51" width="64" height="18" rx="4" fill="#0f2942" stroke="#2dd4bf" strokeWidth="2" />
          <circle cx="60" cy="60" r="7" fill="#22d3ee" />
        </svg>
      );
    case 'nova-final-hero':
    default:
      return (
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <circle cx="60" cy="60" r="48" fill="rgba(245,158,11,0.15)" stroke="#fcd34d" strokeWidth="2.2" />
          <polygon points="60,14 70,40 98,42 76,60 83,88 60,72 37,88 44,60 22,42 50,40" fill="rgba(34,211,238,0.22)" stroke="#fcd34d" strokeWidth="2" />
          <circle cx="60" cy="54" r="12" fill="#0f2942" stroke="#22d3ee" strokeWidth="2.2" />
          <path d="M52 54 L58 60 L69 48" fill="none" stroke="#fcd34d" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
  }
}

/**
 * Unique page-specific side character cutout with gentle floating motion
 * and explicit placeholder asset-key labeling.
 */
export function CharacterCutout({ character }) {
  return (
    <div
      className={`character-cutout character-cutout--${character.accent}`}
      role="figure"
      aria-label={character.altText}
    >
      <span className="character-cutout-role">{character.roleTitle}</span>

      <div className="character-cutout-figure">
        <CharacterIllustrationSvg variant={character.emblemVariant} />
      </div>

      <h3 className="character-cutout-name">{character.characterName}</h3>
      <p className="character-cutout-pose">{character.poseDescription}</p>
      <code className="character-cutout-asset-tag">
        Placeholder · {character.assetKey}
      </code>
    </div>
  );
}
