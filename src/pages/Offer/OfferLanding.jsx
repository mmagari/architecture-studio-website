import useLang from "../../i18n/useLang";
import offerPL from "../../content/pl/offer";
import offerEN from "../../content/en/offer";
import OfferIntro from "../../sections/offer/OfferIntro";
import OfferSplit from "../../sections/offer/OfferSplit";

export default function OfferLanding() {
  const { lang } = useLang();
  const content = lang === "pl" ? offerPL : offerEN;

  return (
    <>
      <OfferIntro {...content.intro} />
      <OfferSplit />
    </>
  );
}
