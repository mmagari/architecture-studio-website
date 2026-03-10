import styles from "./offerSection.module.scss";
import OfferPackages from "./OfferPackages";
import OfferWhy from "./OfferWhy";

export default function OfferSection({
  sectionId,
  title,
  tagline,
  description,
  packages,
  scope,
  why
}) {
  return (
    <section className={styles.section} id={sectionId}>
      <header className={styles.header}>
        <h2>{title}</h2>
        <p className={styles.tagline}>{tagline}</p>
      </header>

      <div className={styles.description}>
        {description.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <OfferPackages scope={scope} packages={packages} />

      {why && <OfferWhy question={why.question} text={why.text} />}
    </section>
  );
}
