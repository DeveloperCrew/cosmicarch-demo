import "@/styles/reveal.css";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import { Button } from "@/components/ui/Button/Button";
import { Motion } from "@/components/ui/Motion/Motion";
import { projects } from "@/data/projects";
import { projectImage } from "@/lib/projectImages";
import { ProjectGrid, type Item } from "./ProjectGrid";
import s from "./page.module.css";

export const metadata = { title: "Projects | Cosmic" };

/* Card images come from public/images/projects/<slug>/hero.jpg (see data/projects.ts). */
const items: Item[] = projects.map((p) => ({
  number: p.number, name: p.name, location: p.location, year: p.year, typology: p.typology, area: p.area,
  href: `/projects/${p.slug}`, image: projectImage(p, "hero"),
}));

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className={s.page} data-motion-root>
        <Motion />
        <section className={s.hero}>
          <p className={s.kicker} data-a="up">Selected work</p>
          <h1 className={s.title} data-a="title" style={{ "--d": "80ms" } as React.CSSProperties}>Projects</h1>
          <div className={s.heroRow} data-a="up" style={{ "--d": "200ms" } as React.CSSProperties}>
            <p className={s.lead}>Houses, hotels and workplaces, drawn slowly and built with local hands. {items.length} projects, 2019 to 2025.</p>
            <p className={s.count}>{String(items.length).padStart(2, "0")}<span>projects</span></p>
          </div>
        </section>

        <section className={s.list}>
          <ProjectGrid items={items} />
        </section>

        <section className={s.cta} data-a="up">
          <h2>Have a site in mind?</h2>
          <Button href="/#contact">Start a project</Button>
        </section>
      </main>
      <Footer />
    </>
  );
}
