import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";
import { projectsContent } from "@/data/site";
import styles from "./Projects.module.css";

export function Projects() {
  const { id, label, range, indexLink, featured, index, footer } =
    projectsContent;
  const { project } = featured;

  return (
    <section id={id} className={styles.projects} aria-labelledby="projects-label">
      <div className={styles.bar}>
        <h2 id="projects-label" className={styles.barLabel}>
          {label}
        </h2>
        <p className={styles.range}>{range}</p>
        <Link href={indexLink.href} className={styles.indexLink}>
          {indexLink.label}
        </Link>
      </div>

      <article className={styles.featured}>
        <div className={styles.side}>
          <p className={styles.kicker}>{featured.label}</p>
          <p className={styles.description}>{featured.description}</p>
        </div>

        <div className={styles.media}>
          <Image
            className={styles.image}
            src={featured.image.src}
            alt={featured.image.alt}
            fill
            sizes="(max-width: 809px) 100vw, 65vw"
          />
        </div>

        <h3 className={styles.featuredTitle}>{project.name}</h3>

        <div className={styles.card}>
          <h4>{project.name}</h4>
          <dl>
            <div>
              <dt>Location</dt>
              <dd>{project.location}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>Typology</dt>
              <dd>{project.typology}</dd>
            </div>
            <div>
              <dt>Area</dt>
              <dd>{project.area}</dd>
            </div>
          </dl>
          <Button href={project.href} variant="dark">
            {featured.cta}
          </Button>
        </div>
      </article>

      <ul className={styles.list}>
        {index.map((item) => (
          <li key={item.number}>
            <Link href={item.href} className={styles.row}>
              <span className={styles.number}>{item.number}</span>
              <span className={styles.name}>{item.name}</span>
              <span className={styles.location}>{item.location}</span>
              <span className={styles.year}>{item.year}</span>
              <span className={styles.typology}>{item.typology}</span>
              <span className={styles.area}>{item.area}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className={styles.footer}>
        <Button href={footer.cta.href} variant="light">
          {footer.cta.label}
        </Button>
        <p>{footer.note}</p>
      </div>
    </section>
  );
}
