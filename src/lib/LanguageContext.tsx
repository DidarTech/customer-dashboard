'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, TranslationKey, Language, Direction, LANGUAGE_CONFIG } from './translations';

interface LanguageContextType {
  language: Language;
  direction: Direction;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const defaultLanguage: Language = 'ku';

const LanguageContext = createContext<LanguageContextType>({
  language: defaultLanguage,
  direction: LANGUAGE_CONFIG[defaultLanguage].dir,
  setLanguage: () => {},
  t: (key) => translations[defaultLanguage][key] || key,
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(defaultLanguage);
  const [direction, setDirection] = useState<Direction>(LANGUAGE_CONFIG[defaultLanguage].dir);

  useEffect(() => {
    // Check local storage for saved preference
    const savedLang = localStorage.getItem('app_language') as Language;
    if (savedLang && LANGUAGE_CONFIG[savedLang]) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLanguageState(savedLang);
      setDirection(LANGUAGE_CONFIG[savedLang].dir);
      document.documentElement.dir = LANGUAGE_CONFIG[savedLang].dir;
      document.documentElement.lang = savedLang;
    } else {
      document.documentElement.dir = LANGUAGE_CONFIG[defaultLanguage].dir;
      document.documentElement.lang = defaultLanguage;
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    setDirection(LANGUAGE_CONFIG[lang].dir);
    document.documentElement.dir = LANGUAGE_CONFIG[lang].dir;
    document.documentElement.lang = lang;
    localStorage.setItem('app_language', lang);
  };

  const t = (key: TranslationKey): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, direction, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
