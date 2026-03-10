import styles from "./offerPackages.module.scss";

export default function OfferPackages({ scope, packages }) {
  return (
    <div className={styles.packages}>
      <h3>{scope}</h3>

      {packages.map((pkg, i) => (
        <div key={i} className={styles.package}>
          <h4>{pkg.title}</h4>
          <p className={styles.lead}>{pkg.lead}</p>
          <p className={styles.lead}>{pkg.range}</p>
          <ul>
            {pkg.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
          <p className={styles.comment}>{pkg.comment}</p>
        </div>
      ))}
    </div>
  );
}
