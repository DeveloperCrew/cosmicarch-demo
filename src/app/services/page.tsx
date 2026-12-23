import Image from "next/image";
import "@/styles/reveal.css";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import { Button } from "@/components/ui/Button/Button";
import { Motion } from "@/components/ui/Motion/Motion";
import { disciplinesContent, processContent } from "@/data/site";
import s from "./page.module.css";

export const metadata = { title: "Services | Cosmic" };

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/* "What's included" per service, in the same order as the disciplines in site.ts. */
const includes = [
  ["Feasibility and site study", "Concept and planning drawings", "Permit applications", "Site supervision to handover"],
  ["Space planning", "Joinery and lighting design", "Material and colour palettes", "Furniture, fabric and styling"],
  ["Building survey", "Heritage and structural advice", "Restoration and repair details", "Phased works planning"],
  ["Furniture and lighting design", "Prototyping with local workshops", "Small-edition production", "Hardware and fittings"],
];

const ways = [
  { t: "Full service", p: "One team from the first visit to the day you move in: design, permits, builders and the final styling." },
  { t: "Design only", p: "Concept through to detailed drawings, handed to your own builder with clear specifications." },
  { t: "Consultation", p: "A half day on site with a short written note and sketches, to help you decide before you commit." },
];

const slug = (t: string) => t.toLowerCase();

export default function ServicesPage() {
  const { items } = disciplinesContent;
  return (
    <>
      <Header />
      <main className={s.page} data-motion-root>
        <Motion />
        <section className={s.hero}>
          <p className={s.kicker} data-a="up">Services</p>
          <h1 className={s.title} data-a="title" style={d(80)}>What we do</h1>
          <div className={s.heroRow} data-a="up" style={d(200)}>
            <p className={s.lead}>{disciplinesContent.text}</p>
            <nav className={s.jump} aria-label="Services">
              {items.map((it) => (<a key={it.number} href={`#${slug(it.title)}`}><span>{it.number}</span>{it.title}</a>))}
            </nav>
          </div>
        </section>

        <section className={s.services}>
          {items.map((it, i) => (
            <article key={it.number} id={slug(it.title)} className={s.service}>
              <figure className={s.media} data-a="img">
                <Image src={it.image.src} alt={it.image.alt} fill sizes="(max-width: 809px) 100vw, 45vw" className={s.img} />
              </figure>
              <div className={s.copy}>
                <span className={s.no} data-a="up">{it.number} / 04</span>
                <h2 data-a="up" style={d(80)}>{it.title}</h2>
                <p className={s.desc} data-a="up" style={d(160)}>{it.description}</p>
                <ul className={s.tags} data-a="up" style={d(220)}>
                  {it.tags.split(", ").map((t) => (<li key={t}>{t}</li>))}
                </ul>
                <p className={s.inc} data-a="up" style={d(260)}>Included</p>
                <ul className={s.list} data-a="up" style={d(300)}>
                  {includes[i].map((t) => (<li key={t}>{t}</li>))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className={s.process}>
          <div className={s.head}>
            <p className={s.kicker} data-a="up">{processContent.label}</p>
            <h2 className={s.h2} data-a="up" style={d(80)}>{processContent.titleLines.join(" ")}</h2>
          </div>
          <ol className={s.steps}>
            {processContent.steps.map((st) => (
              <li key={st.number} data-a="up">
                <span className={s.sn}>{st.number}</span>
                <h3>{st.title}<em>{st.duration}</em></h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={s.ways}>
          <p className={s.kickerL} data-a="up">Engagement</p>
          <h2 className={`${s.h2} ${s.light}`} data-a="up" style={d(80)}>Ways to work with us</h2>
          <div className={s.cards}>
            {ways.map((w, i) => (
              <div key={w.t} className={s.way} data-a="up" style={d(i * 120)}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{w.t}</h3>
                <p>{w.p}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={s.cta} data-a="up">
          <h2 className={s.h2}>Tell us about your project.</h2>
          <Button href="/#contact">Start a project</Button>
        </section>
      </main>
      <Footer />
    </>
  );
}
