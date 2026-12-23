import Image from "next/image";
import type { CSSProperties } from "react";
import "@/styles/reveal.css";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import { Button } from "@/components/ui/Button/Button";
import { Motion } from "@/components/ui/Motion/Motion";
import { aboutContent, materialsContent } from "@/data/site";
import { CountUp } from "./CountUp";
import s from "./page.module.css";

export const metadata = { title: "Studio | Cosmic" };

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const principles = [
  { t: "Light first", p: "We study where the sun falls before we draw a wall, so every room works in the morning and at night." },
  { t: "Honest materials", p: "Stone, timber, lime and clay, chosen to age slowly and look better with use." },
  { t: "Slow drawing", p: "We draw by hand early and often, and agree on direction before anything becomes expensive." },
  { t: "Local hands", p: "We build with masons and carpenters who know the site, the climate and the monsoon." },
];

const places = [
  { city: "Kundapura", note: "Coastal Karnataka", image: "/images/process-05.webp", alt: "A finished tiled-roof house among coconut palms" },
  { city: "Bengaluru", note: "Karnataka", image: "/images/process-03.webp", alt: "Plans and material samples on a studio table" },
];

export default function StudioPage() {
  const { statementStrong, statementMuted, image, stats, quote } = aboutContent;
  const { items } = materialsContent;
  return (
    <>
      <Header />
      <main className={s.page} data-motion-root>
        <Motion />

        <section className={s.hero}>
          <p className={s.kicker} data-a="up">{aboutContent.label}</p>
          <h1 className={s.title} data-a="title" style={d(80)}>Studio</h1>
          <p className={s.statement} data-a="words">
            {statementStrong.split(" ").map((w, i) => (
              <span key={i} style={d(200 + i * 45)}>{w} </span>
            ))}
          </p>
        </section>

        <figure className={s.band} data-a="img">
          <Image src="/images/linen-built.webp" alt="A double-height living room with a timber stair and arched window" fill priority sizes="100vw" className={s.parallax} />
        </figure>

        <section className={s.story}>
          <figure className={s.portrait} data-a="img">
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 809px) 100vw, 40vw" className={s.img} />
          </figure>
          <div>
            <p className={s.lead} data-a="up">{statementMuted}</p>
            <ul className={s.stats}>
              {stats.map((x, i) => (
                <li key={x.label} data-a="up" style={d(i * 120)}>
                  <strong><CountUp value={x.value} /></strong>
                  <span>{x.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.principles}>
          <p className={s.kickerL} data-a="up">How we think</p>
          <h2 className={s.h2} data-a="up" style={d(80)}>Four things we hold on to</h2>
          <ol className={s.rows}>
            {principles.map((x, i) => (
              <li key={x.t} data-a="up" style={d(i * 90)}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{x.t}</h3>
                <p>{x.p}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={s.marquee} aria-label="Materials we use">
          <div className={s.track}>
            {[...items, ...items].map((m, i) => (
              <figure key={i} aria-hidden={i >= items.length}>
                <div className={s.swatch}>
                  <Image src={m.image.src} alt={m.image.alt} fill sizes="240px" className={s.img} />
                </div>
                <figcaption>{m.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <blockquote className={s.quote} data-a="up">
          <p>“{quote}”</p>
        </blockquote>

        <section className={s.places}>
          {places.map((x, i) => (
            <article key={x.city} data-a="up" style={d(i * 150)}>
              <div className={s.placeImg}>
                <Image src={x.image} alt={x.alt} fill sizes="(max-width: 809px) 100vw, 50vw" className={s.img} />
              </div>
              <h3>{x.city}</h3>
              <p>{x.note}</p>
            </article>
          ))}
        </section>

        <section className={s.cta} data-a="up">
          <h2 className={s.h2}>Come and build with us.</h2>
          <Button href="/#contact">Start a project</Button>
        </section>
      </main>
      <Footer />
    </>
  );
}
