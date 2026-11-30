import { DASHBOARD_URL } from '../data/portData';
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer>
      <div className="wrap">
        <span>{t.source}</span> <a href={DASHBOARD_URL}>{t.sourceLink}</a>
      </div>
    </footer>
  );
}
