import { useEffect } from "react";
import useLang from "../i18n/useLang";

import seoPL from "../content/pl/seo";
import seoEN from "../content/en/seo";

export default function useSEO(page) {
  const { lang } = useLang();
  const seo = lang === "pl" ? seoPL : seoEN;
  const data = seo[page];

  useEffect(() => {
    if (!data) return;

    document.documentElement.lang = lang;
    document.title = data.title;

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = data.description;
  }, [lang, page, data]);
}
