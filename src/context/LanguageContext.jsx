// src/context/LanguageContext.jsx

import { createContext, useState, useContext } from "react";

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  // Default language: English
  const [language, setLanguage] = useState("en");

  const changeLanguage = (lang) => {
    if (lang === "en" || lang === "mr") {
      setLanguage(lang);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);