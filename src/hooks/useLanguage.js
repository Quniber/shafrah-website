import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { localizePath, stripLangPrefix } from '../utils/locale';

export const useLanguage = () => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  // Switch language by navigating to the same page under the other language's
  // URL (/about <-> /ar/about). The URL change drives i18n via App's LangSync.
  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    localStorage.setItem('language', newLang);
    const bare = stripLangPrefix(location.pathname);
    navigate(localizePath(bare, newLang) + location.search + location.hash);
  };

  const setLanguage = (lang) => {
    localStorage.setItem('language', lang);
    const bare = stripLangPrefix(location.pathname);
    navigate(localizePath(bare, lang) + location.search + location.hash);
  };

  useEffect(() => {
    const isArabic = i18n.language === 'ar';
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.body.style.direction = isArabic ? 'rtl' : 'ltr';
    document.body.style.textAlign = isArabic ? 'right' : 'left';
  }, [i18n.language]);

  return {
    currentLanguage: i18n.language,
    isRTL: i18n.language === 'ar',
    toggleLanguage,
    setLanguage
  };
};
