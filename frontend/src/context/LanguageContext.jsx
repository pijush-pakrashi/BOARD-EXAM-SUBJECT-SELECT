import { createContext, useState, useEffect, useContext } from 'react';
import en from '../i18n/en.json';
import bn from '../i18n/bn.json';

const LanguageContext = createContext();

const translations = { en, bn };

export const LanguageProvider = ({ children }) => {
  const [currentLang, setCurrentLang] = useState(() => {
    const saved = localStorage.getItem('language');
    return saved || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', currentLang);
    document.body.className = `lang-${currentLang}`;
  }, [currentLang]);

  const toggleLanguage = () => {
    setCurrentLang((prev) => (prev === 'en' ? 'bn' : 'en'));
  };

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[currentLang];
    for (const k of keys) {
      if (value === undefined) break;
      value = value[k];
    }
    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
