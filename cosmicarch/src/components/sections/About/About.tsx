import Image from "next/image";
import Link from "next/link";
import { aboutContent } from "@/data/site";
import styles from "./About.module.css";

export function About() {
  const { id, label, statementStrong, statementMuted, image, stats, quote, link } =
    aboutContent;

  return (
    <section id={id} className={styles.about} aria-labelledby="about-statement">
      <div className={styles.intro}>
        <p className={styles.label}>{label}</p>
        <h2 id="about-statement" className={styles.statement}>
          {statementStrong} <span>{statementMuted}</span>
        </h2>
      </div>

      <div className={styles.grid}>
        <div className={styles.media}>
          <Image
            className={styles.image}
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 809px) 100vw, 41vw"
          />
        </div>

        <dl className={styles.stats}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}

          <div className={styles.quote}>
            <p>{quote}</p>
            <Link href={link.href}>{link.label}</Link>
          </div>
        </dl>
      </div>
    </section>
  );
}
