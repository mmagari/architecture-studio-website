import { Link, useLocation } from "react-router-dom";
import styles from "./backToOffer.module.scss";

export default function BackToOffer() {
  const location = useLocation();

  const lang = location.pathname.startsWith("/en")
    ? "en"
    : "pl";

  const base = lang === "pl" ? "/pl/oferta" : "/en/offer";

  return (
    <Link to={base} className={styles.back}>
      <svg
        className={styles.icon}
        width="100"
        height="12"
        viewBox="0 0 120 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line
          x1="90"
          y1="6"
          x2="0"
          y2="6"
          stroke="currentColor"
          strokeWidth="1"
        />
        <polyline
          points="6,1 0,6 6,11"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    </Link>
  );
}
