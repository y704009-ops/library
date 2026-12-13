import { Lightbulb } from 'lucide-react';

/**
 * Educational Fact File / Remember box rendered in readable HTML text.
 */
export function FactBox({ title, content }) {
  return (
    <aside className="fact-box" aria-label={title || 'Educational fact box'}>
      <div className="fact-box-header">
        <Lightbulb size={16} aria-hidden="true" />
        <span>{title || 'Fact File'}</span>
      </div>
      <p className="fact-box-text">{content}</p>
    </aside>
  );
}
