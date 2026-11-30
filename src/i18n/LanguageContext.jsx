import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { TRANSLATIONS } from './translations';
import { YEARS } from '../data/portData';
import { fillTemplate } from '../utils/format';

const LanguageContext = createContext(null);

/**
 * Holds the current language ('en' or 'ar') and gives every component:
 * - t:              the text for the current language
 * - fill(key, ...): a text with its {placeholders} filled in
 * - pick({en, ar}): the right half of a two-language pair
 * - monthName(i):   "July 2026" / "تموز 2026" for a month index
 */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  // Mirror the language on <html> so the whole page flips to right-to-left in Arabic.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const value = useMemo(() => {
    const t = TRANSLATIONS[lang];
    return {
      lang,
      isArabic: lang === 'ar',
      t,
      toggleLanguage: () => setLang((current) => (current === 'en' ? 'ar' : 'en')),
      fill: (key, values) => fillTemplate(t[key], values),
      pick: (pair) => pair[lang],
      monthName: (monthIndex) => `${t.months[monthIndex % 12]} ${YEARS[Math.floor(monthIndex / 12)]}`,
    };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
