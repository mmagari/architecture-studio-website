import { useParams, Link } from "react-router-dom";
import portfolioPL from "../../content/pl/portfolio";
import portfolioEN from "../../content/en/portfolio";
import useLang from "../../i18n/useLang";
import BackToPortfolio from "../../components/portfolio/BackToPortfolio";
import styles from "./portfolioCategory.module.scss";

export default function PortfolioCategory() {
  const { category } = useParams();
  const { lang } = useLang();

  const content = lang === "en" ? portfolioEN : portfolioPL;

  const base = lang === "en" ? "/en/portfolio" : "/pl/portfolio";

  const section = content.categories.find(
    (c) => c.key === category
  );

  if (!section) return <p>Category not found</p>;

  return (
    <section className={styles.section}>
      <BackToPortfolio />
      
      <h1 className={styles.title}>{section.title}</h1>

      <div className={styles.grid}>
        {section.projects.map((project) => (
          <Link
            key={project.slug}
            to={`${base}/${category}/${project.slug}`}
            className={styles.card}
          >
            <div className={styles.cover}>
              <img src={project.cover} alt={project.title} />
              <div className={styles.overlay}>
                <h3>{project.title}</h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}