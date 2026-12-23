"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { disciplinesContent } from "@/data/site";
import styles from "./Disciplines.module.css";

const { id, label, titleLines, text, items } = disciplinesContent;

export function Disciplines() {
  const listRef = useRef<HTMLUListElement>(null);

  /**
   * On phones the card crossing the middle of the screen gets
   * data-active="true" (its title turns red). Written straight to the DOM,
   * so scrolling never re-renders React.
   */
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const cards = Array.from(list.children) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          (entry.target as HTMLElement).dataset.active = String(
            entry.isIntersecting,
          );
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      className={styles.section}
      aria-labelledby="disciplines-title"
    >
      <div className={styles.head}>
        <h2 id="disciplines-title" className={styles.title}>
          {titleLines.map((line) => (
            <span key={line} className={styles.line}>
              {line}
            </span>
          ))}
        </h2>

        <div className={styles.intro}>
          <p className={styles.label}>{label}</p>
          <p className={styles.text}>{text}</p>
        </div>
      </div>

      <ul ref={listRef} className={styles.grid}>
        {items.map((item) => (
          <li key={item.number} className={styles.card}>
            <div className={styles.media}>
              <Image
                className={styles.image}
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(max-width: 809px) 50vw, 25vw"
              />
            </div>

            <div className={styles.body}>
              <div className={styles.row}>
                <h3 className={styles.name}>{item.title}</h3>
                <span className={styles.number}>{item.number}</span>
              </div>
              <p className={styles.description}>{item.description}</p>
              <p className={styles.tags}>{item.tags}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
