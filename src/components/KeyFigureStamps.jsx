import { useState } from 'react';
import { KEY_FIGURES } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';

/** "Six figures worth stamping": cards that flip over on click to show the detail. */
export default function KeyFigureStamps() {
  const { t, lang } = useLanguage();

  return (
    <section className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>{t.stampsTitle}</h2>
        <p className="hint">{t.stampsIntro}</p>
        <div className="stamps" id="stamps">
          {KEY_FIGURES.map((figure, i) => (
            // Keyed by language too, so every stamp turns face-up again when the language changes.
            <Stamp key={`${lang}-${i}`} figure={figure} />
          ))}
        </div>
      </div>
    </section>
  );
}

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
