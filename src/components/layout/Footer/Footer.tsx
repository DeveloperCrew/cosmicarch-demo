import Link from "next/link";
import { LogoMark } from "@/components/icons/LogoMark";
import { footerContent, siteConfig } from "@/data/site";
import styles from "./Footer.module.css";

const { email, links, legal, credit } = footerContent;

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <Link
          href="/"
          className={styles.logo}
          aria-label={`${siteConfig.name} home`}
        >
          <LogoMark className={styles.mark} />
          <span>{siteConfig.name}</span>
        </Link>

        <nav className={styles.nav} aria-label="Footer">
          <ul className={styles.links}>
            {links.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a href={`mailto:${email}`} className={`${styles.link} ${styles.email}`}>
          {email}
        </a>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copy}>
          {credit.prefix}{" "}
          <a
            href={credit.href}
            className={styles.credit}
            target="_blank"
            rel="noopener noreferrer"
          >
            {credit.name}
          </a>
          . {credit.suffix}
        </p>

        <ul className={styles.legal}>
          {legal.map((item) => (
            <li key={item.label}>
              <Link href={item.href} className={styles.small}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
