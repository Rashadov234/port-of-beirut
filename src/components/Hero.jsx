import { HEADLINE_STATS } from '../data/portData';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Navy banner at the top: title, intro paragraph and the headline figures.
 * Title and intro come from the port JSON ("text"); each figure is computed
 * from the data and labelled from "headlineStats".
 */
export default function Hero() {
  const { t, pick } = useLanguage();

  return (
    <header className="hero">
      <div className="wrap">
        <div className="hg">
          <div>
            <h1>{t.title}</h1>
            <p className="lede">{t.lede}</p>
          </div>
          <div className="hs">
            {HEADLINE_STATS.map((stat, i) => (
              <div key={i}>
                <b>{stat.value}</b>
                <span>{pick(stat.label)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
