import { createContext, useContext, useEffect, useMemo } from 'react';
import { TRANSLATIONS } from './translations';
import { monthOfMonthIndex, yearOfMonthIndex } from '../data/portData';
import { fillTemplate } from '../utils/format';

const LanguageContext = createContext(null);

/**
 * Provides the page language ('en' or 'ar') to every component through useLanguage():
 * - lang, isArabic: the language itself
 * - t:              all text for that language (see translations.js)
 * - fill(key, ...): a text with its {placeholders} filled in
 * - pick({en, ar}): the right half of a two-language pair
 * - monthName(i):   "July 2026" / "تموز 2026" for a month index
 *
 * The language is fixed while the page is open (there is no on-page switch).
 * It is chosen in App.jsx: <LanguageProvider lang="ar"> gives the Arabic page.
 */
export function LanguageProvider({ lang = 'en', children }) {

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
      fill: (key, values) => fillTemplate(t[key], values),
      pick: (pair) => pair[lang],
      monthName: (monthIndex) => `${t.months[monthOfMonthIndex(monthIndex)]} ${yearOfMonthIndex(monthIndex)}`,
    };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** The language helpers described above. Only works inside <LanguageProvider>. */
export function useLanguage() {
  return useContext(LanguageContext);
}
