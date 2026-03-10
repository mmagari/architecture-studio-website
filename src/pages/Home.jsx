import useLang from "../i18n/useLang";
import Hero from "../sections/Hero";
import AboutSection from "../sections/AboutSection";
import useSEO from "../hooks/useSEO"

import heroPL from "../content/pl/hero";
import aboutPL from "../content/pl/about";

import heroEN from "../content/en/hero";
import aboutEN from "../content/en/about";

export default function Home() {
  const { isPL } = useLang();
  useSEO("home");
  
  return (
    <>
      <Hero content={ isPL ? heroPL : heroEN } />
      <AboutSection content={ isPL ? aboutPL : aboutEN} />
    </>
  );
}