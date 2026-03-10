import { NavLink, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import styles from "./header.module.scss";
import InstagramIcon from "../ui/icons/Instagram";
import FacebookIcon from "../ui/icons/Facebook";
import BogeaLogo from "../assets/gallery/bogea-form-logo.png";
import useLang from "../i18n/useLang";
import menuPL from "../content/pl/menu";
import menuEN from "../content/en/menu";

export default function Header() {
  const { lang, isPL, isEN, switchLang } = useLang();
  const menu = lang === "pl" ? menuPL : menuEN;
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 30);
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>      <div className={styles.inner}>
        {/* LOGO */}
        <div className={styles.logoWrapper}>
          <Link to={`/${lang}`} className={styles.logoLink}>
          <img 
            src={BogeaLogo} 
            alt={
              lang === "pl"
                ? "Bogea | Form - Autorskie Studio Projektowania Wnętrz"
                : "Bogea | Form - Interior Design Studio"
            }
            className={styles.bogeaLogo} />
          </Link>
        </div>

        {/* RIGHT SIDE */}
        <div className={styles.right}>
          <div className={styles.topBar}>
            <div className={styles.socials}>
              <a href="#" className={styles.ig} aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="#" className={styles.fb} aria-label="Facebook">
                <FacebookIcon />
              </a>
            </div>
            <div className={styles.lang}>
              <button onClick={() => switchLang("pl")} className={`${styles.langBtn} ${isPL ? styles.active : ""}`}>PL</button>
              <span>|</span>
              <button onClick={() => switchLang("en")} className={`${styles.langBtn} ${isEN ? styles.active : ""}`}>EN</button>
            </div>
          </div>
          
          <nav className={styles.nav}>
            {menu.map((item) => (
              <NavLink 
                key={item.label}
                to={
                    item.path === ""
                      ? `/${lang}`
                      : `/${lang}/${item.path}`
                  }
                end={item.path === ""}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      
        {/* 🍔 BURGER (MOBILE) */}
        <button
          className={`${styles.burger} ${menuOpen ? styles.active : ""}`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
      {/* 📱 MOBILE MENU */}
      <nav className={`${styles.navMobile} ${menuOpen ? styles.open : ""}`}>
        {menu.map((item) => (
          <NavLink
            key={item.label}
            to={`/${lang}/${item.path}`}
            end={item.path === ""}
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `${styles.mobileLink} ${isActive ? styles.active : ""}`
            }
          >
            {item.label}
          </NavLink>
        ))}

        {/* LANG + SOCIALS NA MOBILE */}
        <div className={styles.mobileExtras}>
          <div className={styles.socials}>
            <a href="#" className={styles.ig} aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="#" className={styles.fb} aria-label="Facebook">
              <FacebookIcon />
            </a>
          </div>
          <div className={styles.lang}>
            <button onClick={() => switchLang("pl")} className={isPL ? styles.active : ""}>PL</button>
            <span>|</span>
            <button onClick={() => switchLang("en")} className={isEN ? styles.active : ""}>EN</button>
          </div>
        </div>
      </nav>
    </>
  );
}
