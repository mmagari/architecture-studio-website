import { NavLink } from "react-router-dom";
import styles from "./offerSplit.module.scss";
import offerPL from "../../content/pl/offer";
import offerEN from "../../content/en/offer";
import useLang from "../../i18n/useLang";

export default function OfferSplit() {
  const { lang } = useLang();

  const isEN = lang === "en";
  const content = isEN ? offerEN : offerPL;
  const base = isEN ? "/en/offer" : "/pl/oferta";

  return (
    <nav className={styles.split}>
      {content.split.map((item) => (
        <NavLink
          key={item.slug}
          to={`${base}/${item.slug}`}
          className={({ isActive }) =>
            isActive
              ? `${styles.item} ${styles.active}`
              : styles.item
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}