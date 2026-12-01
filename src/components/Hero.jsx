import { useLanguage } from '../i18n/LanguageContext';

/**
 * Headline figures for 2025 (labels come from the translations).
 * Typed in by hand: update them when the data changes (see README).
 */
const HEADLINE_STATS = [
  { value: '944,242', labelKey: 'statContainers' },
  { value: '2,042', labelKey: 'statVessels' },
  { value: '7,807', labelKey: 'statGoods' },
  { value: '784', labelKey: 'statPassengers' },
];

/** Navy banner at the top: title, intro paragraph and four headline figures. */
export default function Hero() {
  const { t } = useLanguage();

  return (
    <header className="hero">
      <div className="wrap">
        <div className="hg">
          <div>
            <h1>{t.title}</h1>
            <p className="lede">{t.lede}</p>
          </div>
          <div className="hs">
            {HEADLINE_STATS.map((stat) => (
              <div key={stat.labelKey}>
                <b>{stat.value}</b>
                <span>{t[stat.labelKey]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
