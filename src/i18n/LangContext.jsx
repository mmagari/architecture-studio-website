import { createContext } from "react";

const LangContext = createContext({
  lang: "pl",
  switchLang: () => {}
});

export default LangContext;
