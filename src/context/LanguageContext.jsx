import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext(null);

const VALID_LANGUAGES = ['en', 'gu', 'hi'];

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const stored = localStorage.getItem('language');
      if (stored && VALID_LANGUAGES.includes(stored)) {
        return stored;
      }
    } catch {}
    return 'en';
  });

  // Always ask the user to choose Gujarati, Hindi, or English on every fresh page load
  const [showLanguagePrompt, setShowLanguagePrompt] = useState(true);

  const t = translations[language] || translations.en;

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.title;
    try {
      localStorage.setItem('language', language);
    } catch {}
  }, [language, t.meta.title]);

  const selectLanguage = (langCode) => {
    if (!VALID_LANGUAGES.includes(langCode)) return;
    setLanguage(langCode);
    setShowLanguagePrompt(false);
  };

  const openLanguagePrompt = () => setShowLanguagePrompt(true);
  const closeLanguagePrompt = () => setShowLanguagePrompt(false);

  return (
    <LanguageContext.Provider
      value={{
        language,
        t,
        showLanguagePrompt,
        selectLanguage,
        openLanguagePrompt,
        closeLanguagePrompt,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
