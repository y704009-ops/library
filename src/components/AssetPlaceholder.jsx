import { ImageIcon } from 'lucide-react';

/**
 * Designed temporary placeholder for missing/planned artwork assets.
 * Never shows a broken-image icon; displays character/subject and asset key.
 */
export function AssetPlaceholder({ label, topic, assetKey }) {
  return (
    <div className="asset-placeholder" role="img" aria-label={`Placeholder artwork for ${label}: ${topic}`}>
      <span className="asset-placeholder-badge">Temporary Designed Placeholder</span>
      <ImageIcon size={28} color="#22d3ee" aria-hidden="true" />
      <p className="asset-placeholder-title">{label}</p>
      {topic ? <span style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>{topic}</span> : null}
      {assetKey ? <code className="asset-placeholder-key">{assetKey}</code> : null}
    </div>
  );
}
