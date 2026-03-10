import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import useLang from "../i18n/useLang";
import routesMap from "../i18n/routesMap";

const SITE_URL = "https://bogeaform.com"; 

export default function useHreflang() {
  const { pathname } = useLocation();
  const { lang } = useLang();

  useEffect(() => {
    // /pl/oferta → ["pl", "oferta"]
    const [, currentLang, currentSlug = ""] = pathname.split("/");

    const routeKey = Object.keys(routesMap).find(
      key => routesMap[key][currentLang] === currentSlug
    );

    if (!routeKey) return;

    // usuń stare hreflangi
    document
      .querySelectorAll('link[rel="alternate"]')
      .forEach(el => el.remove());

    // dodaj nowe
    ["pl", "en"].forEach((lng) => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = lng;
      link.href = `${SITE_URL}/${lng}/${routesMap[routeKey][lng]}`;
      document.head.appendChild(link);
    });

    // x-default
    const xDefault = document.createElement("link");
    xDefault.rel = "alternate";
    xDefault.hreflang = "x-default";
    xDefault.href = `${SITE_URL}/pl/${routesMap[routeKey].pl}`;
    document.head.appendChild(xDefault);

  }, [pathname, lang]);
}
