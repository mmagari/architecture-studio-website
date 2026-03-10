import { useParams } from "react-router-dom";
import portfolioPL from "../../content/pl/portfolio";
import portfolioEN from "../../content/en/portfolio";
import BackToPortfolio from "../../components/portfolio/BackToPortfolio";
import MasonryGallery from "../../components/portfolio/MasonryGallery";

import styles from "./portfolioProject.module.scss";

import useLang from "../../i18n/useLang";

export default function PortfolioProject() {
  const { category, project } = useParams();
  const { lang } = useLang();

  const content = lang === "en" ? portfolioEN : portfolioPL;

  const section = content.categories.find(
    (c) => c.key === category
  );

  if (!section) return <p>Category not found</p>;

  const projectData = section.projects.find(
    (p) => p.slug === project
  );

  if (!projectData) return <p>Project not found</p>;

  return (
    <section className={styles.section}>
      
      <BackToPortfolio />

      <header className={styles.header}>
        <h1 className={styles.title}>{projectData.title}</h1>
      </header>

      <p className={styles.description}>{projectData.description}</p>
      
      <MasonryGallery images={projectData.images} />
      
    </section>
  );
}