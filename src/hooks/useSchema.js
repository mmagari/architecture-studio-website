import { useEffect } from "react";
import useLang from "../i18n/useLang";

import schemaPL from "../content/pl/schema";
import schemaEN from "../content/en/schema";

export default function useSchema() {
  const { lang } = useLang();
  const schema = lang === "pl" ? schemaPL : schemaEN;

  useEffect(() => {
    // usuń starą schemę
    const old = document.getElementById("schema-org");
    if (old) old.remove();

    // dodaj nową
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "schema-org";
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

  }, [lang, schema]);
}
