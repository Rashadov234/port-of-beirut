import { useState } from 'react';
import { STAMPS } from '../data/portData';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * "Six figures worth stamping": cards that flip over on click to show the detail.
 * The stamps and the title come from the port JSON; no stamps, no section.
 */
export default function KeyFigureStamps() {
  const { t } = useLanguage();
  if (STAMPS.length === 0) return null;

  return (
    <section className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>{t.stampsTitle}</h2>
        <p className="hint">{t.stampsIntro}</p>
        <div className="stamps">
          {STAMPS.map((figure, i) => (
            <Stamp key={i} figure={figure} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** One stamp: icon, figure and label on the front; the detail on the back. Click to flip. */
function Stamp({ figure }) {
  const { pick } = useLanguage();
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <button
      className={`stamp${isFlipped ? ' on' : ''}`}
      type="button"
      aria-pressed={isFlipped}
      onClick={() => setIsFlipped((flipped) => !flipped)}
    >
      <span className="in">
        <span className="face">
          <span className="e">{figure.icon}</span>
          <span className="n">{figure.figure}</span>
          <span className="s">{pick(figure.label)}</span>
        </span>
        <span className="face bk">{pick(figure.detail)}</span>
      </span>
    </button>
  );
}
