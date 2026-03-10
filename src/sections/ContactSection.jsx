import useReveal from "../hooks/useReveal";

import styles from "./ContactSection.module.scss";
import useLang from "../i18n/useLang";

import contactPL from "../content/pl/contact";
import contactEN from "../content/en/contact";


export default function ContactSection() {
  const { lang } = useLang();
  const content = lang === "pl" ? contactPL : contactEN;
  const [ref, visible] = useReveal();

  return (
    <section 
      id="oferta"
      ref={ref} 
      className={`${styles.contact} reveal ${visible ? "is-visible" : ""}`}>
        
        <div className={styles.inner}>

        {/* TEXT */}
        <div className={styles.text}>
          <h1>{content.heading}</h1>
          <p>{content.intro}</p>

          <div className={styles.details}>
            <a href={`mailto:${content.details.email}`}>
              {content.details.email}
            </a>
            <span>{content.details.city}</span>
          </div>

          <a
            href={`mailto:${content.details.email}`}
            className={styles.cta}
          >
            {content.cta}
          </a>
        </div>

      </div>
    </section>
  );
}
