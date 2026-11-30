import { DASHBOARD_URL } from '../data/portData';
import { useLanguage } from '../i18n/LanguageContext';

/** Headline figures for 2025 shown in the hero (labels come from the translations). */
const HEADLINE_STATS = [
  { value: '944,242', labelKey: 'statContainers' },
  { value: '2,042', labelKey: 'statVessels' },
  { value: '7,807', labelKey: 'statGoods' },
  { value: '784', labelKey: 'statPassengers' },
];

export default function Hero() {
  const { t, toggleLanguage } = useLanguage();

  return (
    <header className="hero">
      <div className="wrap">
        <div className="top">
          <a href={DASHBOARD_URL}>{t.backToDashboard}</a>
          <button className="pill" id="lang" type="button" onClick={toggleLanguage}>
            {t.languageSwitch}
          </button>
        </div>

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
