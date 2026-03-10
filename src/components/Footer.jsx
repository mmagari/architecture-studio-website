import styles from "./footer.module.scss";
import { NavLink } from "react-router-dom";
import useLang from "../i18n/useLang";

import InstagramIcon from "../ui/icons/Instagram";
import FacebookIcon from "../ui/icons/Facebook";
import BogeaFormLogo from "../assets/gallery/cblogo.png";

import footerPL from "../content/pl/footer";
import footerEN from "../content/en/footer";

export default function Footer() {
  const { lang } = useLang();
  const content = lang === "pl" ? footerPL : footerEN;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>

        {/* BRAND */}
        <div className={styles.brand}>
          <div className={styles.logo}>
            <img 
            src={BogeaFormLogo} 
            alt="Bogea | Form - Autorskie Studio Projektowania Wnętrz" 
            className={styles.bogeaLogo} />
          </div>
        </div>

        {/* NAV */}
        <div className={styles.columns}>
          <nav className={styles.nav}>
            {content.nav.map((item) => (
              <NavLink
                key={item.label}
                to={item.path === ""
                        ? `/${lang}`
                        : `/${lang}/${item.path}`
                    }
                end={item.path === ""}
                className={({ isActive }) => 
                  `${styles.link} ${isActive ? styles.active : ""}`}
                >
                  {item.label}
                </NavLink>
            ))}
          </nav>

          {/* CONTACT */}
          <div className={styles.contact}>
            <span>{content.contact.country}</span>
            <a href={`mailto:${content.contact.email}`}>
              {content.contact.email}
            </a>
            <a href="tel:+48605409525">+48 605 409 525</a>
          </div>

          <div className={styles.socials}>
              <a href="#" className={styles.ig} aria-label="Instagram">
                <InstagramIcon />
            </a>
              <a href="#" className={styles.fb} aria-label="Facebook">
                <FacebookIcon />
            </a>
          </div>
        </div>

      </div>
      
      {/* BOTTOM */}
      <div className={styles.bottom}>
        © {new Date().getFullYear()} BOGEA | FORM - {content.rights}
      </div>
    </footer>
  );
}
