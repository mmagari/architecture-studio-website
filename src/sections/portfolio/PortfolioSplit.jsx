import { NavLink } from "react-router-dom";
import styles from "../offer/offerSplit.module.scss";
import portfolioPL from "../../content/pl/portfolio";
import portfolioEN from "../../content/en/portfolio";
import useLang from "../../i18n/useLang";

export default function PortfolioSplit() {
  const { lang } = useLang();

  const isEN = lang === "en";
  const content = isEN ? portfolioEN : portfolioPL;
  const base = isEN ? "/en/portfolio" : "/pl/portfolio";

  return (
    <nav className={`${styles.split} ${styles.portfolioSplit}`}>
      {content.split.map((item) => (
        <NavLink
          key={item.key}
          to={`${base}/${item.key}`}
          end={false}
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