import styles from "./offerWhy.module.scss";

export default function OfferWhy({ question, text }) {
  return (
    <aside className={styles.why}>
      <h3>{question}</h3>
      {text.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </aside>
  );
}
