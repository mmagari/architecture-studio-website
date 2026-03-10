import styles from "./hero.module.scss";
import ImageCarousel from "../components/ImageCarousel";
import useReveal from "../hooks/useReveal";


export default function Hero({ content }) {

  const [ref, visible] = useReveal();

  return (
    <section 
      ref={ref} 
      className={`${styles.hero} reveal ${visible ? "is-visible" : ""}`}>
    <div className={styles.content}>
      <h2 className={styles.h2}>{content.title}</h2>
      <p>{content.subtitle}</p>
    </div>
    <div className={styles.imagePlaceholder} >
      <ImageCarousel />
    </div>
    </section>
  );
}