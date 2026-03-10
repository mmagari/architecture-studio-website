import styles from "./offerIntro.module.scss";

export default function OfferIntro({ title, subtitle, paragraphs }) {
  return (
    <section className={styles.intro}>
      <h1>{title}</h1>
      <h2>{subtitle}</h2>

      <div className={styles.text}>
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </section>
  );
}
