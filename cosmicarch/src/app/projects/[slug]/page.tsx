import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import { Button } from "@/components/ui/Button/Button";
import { Motion } from "@/components/ui/Motion/Motion";
import { getProject, projects, type ImgKey } from "@/data/projects";
import { expectedPath, projectImage } from "@/lib/projectImages";
import { FloorPlan, planRooms } from "./FloorPlan";
import s from "./page.module.css";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  return { title: p ? `${p.name} | Cosmic` : "Project | Cosmic", description: p?.lead };
}

function Ph({ src, label, hint, cls, delay = 0 }: { src: string; label: string; hint: string; cls: string; delay?: number }) {
  return (
    <figure className={`${s.ph} ${cls}`} data-a="img" style={d(delay)}>
      {src ? (
        <Image src={src} alt={label} fill sizes="(max-width: 809px) 100vw, 60vw" className={s.img} />
      ) : (
        <figcaption><b>Image</b><span>{label}</span><small>Save as {hint}</small></figcaption>
      )}
    </figure>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const img = (k: ImgKey) => projectImage(p, k);
  const hint = (k: ImgKey) => expectedPath(p, k);
  const rooms = planRooms(p.rows);
  const facts = [["Location", p.location], ["Year", p.year], ["Typology", p.typology], ["Area", p.area], ["Status", "Completed"], ["Services", p.services]];
  const stepImg: Record<number, { key: ImgKey; cap: string }> = {
    1: { key: "site", cap: `The site, ${p.location}` },
    3: { key: "materials", cap: "Materials and details" },
  };

  return (
    <>
      <Header />
      <main className={s.page} data-motion-root>
        <Motion />
        <section className={s.hero}>
          <div className={s.top} data-a="up">
            <Link href="/projects" className={s.back}>← All projects</Link>
            <span>Project {p.number} of {String(projects.length).padStart(2, "0")}</span>
          </div>
          <h1 className={s.title} data-a="title" style={d(80)}>{p.name}</h1>
          <Ph src={img("hero")} hint={hint("hero")} label={`Hero image: ${p.name}`} cls={s.heroImg} delay={250} />
        </section>

        <section className={s.intro}>
          <p className={s.lead} data-a="up">{p.lead}</p>
          <dl className={s.facts}>
            {facts.map(([k, v], n) => (<div key={k} data-a="up" style={d(n * 90)}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
        </section>

        <section className={s.flow}>
          <div className={s.flowHead} data-a="up">
            <p className={s.kicker}>The process</p>
            <h2 className={s.h2}>From brief to building</h2>
          </div>
          <ol className={s.steps}>
            {p.steps.map((st, n) => (
              <li key={st.t} className={s.step} data-a="up">
                <span className={s.num}>{String(n + 1).padStart(2, "0")}</span>
                <h3>{st.t}</h3>
                <p>{st.p}</p>
                {stepImg[n] && <Ph src={img(stepImg[n].key)} hint={hint(stepImg[n].key)} label={stepImg[n].cap} cls={s.stepImg} />}
              </li>
            ))}
          </ol>
        </section>

        <section className={s.plan} aria-labelledby="plan-h" data-a="plan">
          <div className={s.planHead} data-a="up">
            <p className={s.kickerL}>Ground floor</p>
            <h2 id="plan-h" className={`${s.h2} ${s.light}`}>The plan</h2>
          </div>
          <div className={s.planGrid}>
            <div className={s.planBox}><FloorPlan rows={p.rows} label={`Ground floor plan of ${p.name}`} /></div>
            <ol className={s.legend}>
              {rooms.map((r) => (
                <li key={r.n} data-a="up" style={d(r.n * 60)}><span className={s.dot}>{r.n}</span><span>{r.name}</span><em>{r.area} m²</em></li>
              ))}
            </ol>
          </div>
          <p className={s.note}>Indicative drawing, not to construction scale.</p>
        </section>

        <section className={s.gallery}>
          <h2 className={s.h2} data-a="up">Inside and out</h2>
          <div className={s.grid}>
            <Ph src={img("gallery-1")} hint={hint("gallery-1")} label="Gallery 1: tall" cls={s.g1} />
            <Ph src={img("gallery-2")} hint={hint("gallery-2")} label="Gallery 2" cls={s.g2} delay={150} />
            <Ph src={img("gallery-3")} hint={hint("gallery-3")} label="Gallery 3" cls={s.g2} delay={300} />
          </div>
        </section>

        <section className={s.nextWrap} data-a="up">
          <Link href={`/projects/${next.slug}`} className={s.nextP}>
            <span>Next project · {next.number}</span>
            <strong>{next.name}</strong>
            <em>{next.location} · {next.typology}</em>
          </Link>
        </section>

        <section className={s.cta} data-a="up">
          <h2 className={s.h2}>Planning something similar?</h2>
          <Button href="/#contact">Start a project</Button>
        </section>
      </main>
      <Footer />
    </>
  );
}
