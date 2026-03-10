import styles from "./AboutSection.module.scss";
import aboutImage from "../assets/gallery/zdj_o_mnie.png";

export default function AboutSection({ content }) {
  return (
    <section className={styles.about} id="opracowni">
      <div className={styles.inner}>

        {/* IMAGE */}
        <div className={styles.imageWrapper}>
          <img src={aboutImage} alt="Studio projektowania wnętrz BOGEA FORM" />
        </div>

        {/* CONTENT */}
        <div className={styles.content}>
          <h2 className={styles.title}>{content.heading}</h2>
          <ul className={styles.list}>
            {content.description.map((item, index) => (
              <p key={index}>{item}</p>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
