import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";
import { ParallaxLayer } from "@/components/ui/ParallaxLayer/ParallaxLayer";
import { heroContent } from "@/data/site";
import styles from "./Hero.module.css";

export function Hero() {
  const { meta, headlineTop, headlineBottom, intro, cta, image, footer } =
    heroContent;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <ParallaxLayer className={styles.media}>
        <Image
          className={styles.image}
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
        />
      </ParallaxLayer>
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.content}>
        <div className={styles.meta}>
          <span>{meta.left}</span>
          <span>{meta.center}</span>
          <span>{meta.right}</span>
        </div>

        <ParallaxLayer className={styles.headline} speed={-0.18}>
          <p className={styles.intro}>{intro}</p>

          <h1 id="hero-title" className={styles.title}>
            <span className={styles.lineTop}>{headlineTop}</span>
            <span className={styles.lineBottom}>{headlineBottom}</span>
          </h1>

          <Button href={cta.href} variant="light" className={styles.cta}>
            {cta.label}
          </Button>
        </ParallaxLayer>

        <div className={styles.footer}>
          <Link href={footer.left.href} className={styles.scroll}>
            {footer.left.label}
          </Link>
          <span>{footer.right}</span>
        </div>
      </div>
    </section>
  );
}
