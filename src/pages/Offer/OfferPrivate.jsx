import useLang from "../../i18n/useLang";
import offerPL from "../../content/pl/offer";
import offerEN from "../../content/en/offer";
import OfferSection from "../../sections/offer/OfferSection";
import OfferSplit from "../../sections/offer/OfferSplit";
import BackToOffer from "./BackToOffer";



export default function OfferPrivate() {
  const { lang } = useLang();
  const content = lang === "pl" ? offerPL : offerEN;

  const section = content.sections.find(
    s => s.key === "private"
  );
  
  if (!section) return null;

  const {key, ...sectionProps} = section;

 return (
  <>
    <BackToOffer />
    <OfferSplit />
    <OfferSection {...sectionProps} />
   </>
  );
}
