import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enTranslations from './en.json';
import arTranslations from './ar.json';
import { langFromPath } from '../utils/locale';

// The URL is the source of truth for language: `/ar/...` => Arabic, else English.
// This makes prerendered pages (and shared links) render in the correct language
// on first paint, before any React effect runs.
const initialLanguage =
  typeof window !== 'undefined' ? langFromPath(window.location.pathname) : 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslations },
      ar: { translation: arTranslations }
    },
    lng: initialLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
