import { createContext, useContext, useEffect, useMemo } from 'react';
import { TRANSLATIONS } from './translations';
import { COUNTRY_NAME, PORT_NAME, PORT_TEXT, SCALES, monthOfMonthIndex, yearOfMonthIndex } from '../data/portData';
import { fillTemplate, formatNumber } from '../utils/format';

const LanguageContext = createContext(null);

/**
 * Provides the page language ('en' or 'ar') to every component through useLanguage():
 * - lang, isArabic: the language itself
 * - t:              all text for that language: the shared text (translations.js)
 *                   with the port's own text (port JSON) on top, and the port's
 *                   name, country and drawing scales already filled in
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

  // Keep the browser tab title in the page language.
  useEffect(() => {
    document.title = PORT_TEXT[lang].pageTitle;
  }, [lang]);

  const value = useMemo(() => {
    const t = fillAll({ ...TRANSLATIONS[lang], ...PORT_TEXT[lang] }, portPlaceholders(lang));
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

/** Placeholders available in every text: the port's names and its drawing scales. */
function portPlaceholders(lang) {
  const scales = Object.fromEntries(Object.entries(SCALES).map(([key, value]) => [key, formatNumber(value)]));
  return { ...scales, portName: PORT_NAME[lang], country: COUNTRY_NAME[lang] };
}

/** Fills placeholders in every string of a text object, including nested objects (but not lists). */
function fillAll(texts, values) {
  return Object.fromEntries(
    Object.entries(texts).map(([key, text]) => {
      if (typeof text === 'string') return [key, fillTemplate(text, values)];
      if (text && typeof text === 'object' && !Array.isArray(text)) return [key, fillAll(text, values)];
      return [key, text];
    }),
  );
}

/** The language helpers described above. Only works inside <LanguageProvider>. */
export function useLanguage() {
  return useContext(LanguageContext);
}
