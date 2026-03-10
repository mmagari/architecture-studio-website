// src/i18n/LangProvider.jsx
import { useLocation, useNavigate } from "react-router-dom";
import LangContext from "./LangContext";

export default function LangProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const lang = location.pathname.startsWith("/en") ? "en" : "pl";

  const switchLang = (nextLang) => {
    if (nextLang === lang) return;

    const newPath = location.pathname.replace(
      /^\/(pl|en)/,
      `/${nextLang}`
    );

    navigate(newPath);
  };

  return (
    <LangContext.Provider
      value={{
        lang,
        isPL: lang === "pl",
        isEN: lang === "en",
        switchLang
      }}
    >
      {children}
    </LangContext.Provider>
  );
}
