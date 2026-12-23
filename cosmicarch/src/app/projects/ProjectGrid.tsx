"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import s from "./page.module.css";

export interface Item {
  number: string; name: string; location: string; year: string;
  typology: string; area: string; href: string; image: string;
}

export function ProjectGrid({ items }: { items: Item[] }) {
  const types = ["All", ...Array.from(new Set(items.map((i) => i.typology)))];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? items : items.filter((i) => i.typology === active);

  return (
    <>
      <div className={s.filters} role="group" aria-label="Filter projects by type">
        {types.map((t) => (
          <button key={t} type="button" className={s.chip} aria-pressed={t === active} onClick={() => setActive(t)}>
            {t}
          </button>
        ))}
      </div>

      <ul className={s.grid} key={active}>
        {shown.map((p, i) => {
          const live = p.href.startsWith("/projects/");
          const body = (
            <>
              <div className={s.media}>
                {p.image ? (
                  <Image src={p.image} alt={p.name} fill sizes="(max-width: 809px) 100vw, 60vw" className={s.img} />
                ) : (
                  <span className={s.ph}><b>Image</b><i>{p.name}</i></span>
                )}
              </div>
              <div className={s.info}>
                <span className={s.no}>{p.number}</span>
                <h3>{p.name}</h3>
                <span className={s.go}>{live ? "View project ↗" : "Case study soon"}</span>
                <p>{p.location} · {p.year} · {p.typology} · {p.area}</p>
              </div>
            </>
          );
          return (
            <li key={p.number} className={s.card} style={{ "--i": i } as CSSProperties}>
              {live ? <Link href={p.href} className={s.link}>{body}</Link> : <div className={s.link}>{body}</div>}
            </li>
          );
        })}
      </ul>
    </>
  );
}
