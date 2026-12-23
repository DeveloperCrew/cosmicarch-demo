"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { processContent } from "@/data/site";
import styles from "./Process.module.css";

const { id, label, titleLines, steps } = processContent;

/** Scroll spent on the first step before anything moves (share of screen height). */
const INTRO = 0.3;
/** Scroll spent moving from one step to the next (share of screen height). */
const PER_STEP = 0.6;
/** Scroll spent on the last step before the page moves on (share of screen height). */
const HOLD = 0.3;

/**
 * Desktop and tablet: the whole section pins to the screen. Scrolling slides
 * the steps upward inside it and switches the image, and only after the last
 * step has been shown does the page scroll on.
 *
 * Phone: no pinning. The image sticks under the header while the steps scroll
 * past, and the step crossing the middle of the screen picks the image.
 */
export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const pinned = useRef(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const win = windowRef.current;
    const list = listRef.current;
    if (!section || !win || !list) return;

    const items = itemRefs.current.filter(Boolean) as HTMLLIElement[];
    const phone = window.matchMedia("(max-width: 809px)");
    let intro = 0;
    let travel = 0;
    let targets: number[] = [];
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!pinned.current || travel <= 0) return;

      const top = section.getBoundingClientRect().top;
      const progress = Math.min(1, Math.max(0, (-top - intro) / travel));

      // f = 0 shows step 1, f = 4 shows step 5. The steps slide up so the
      // current one sits at the top of the window.
      const f = progress * (items.length - 1);
      const from = Math.min(items.length - 2, Math.floor(f));
      const mix = f - from;
      const shift = targets[from] + (targets[from + 1] - targets[from]) * mix;

      list.style.transform = `translate3d(0, ${-shift}px, 0)`;
      setActive(Math.round(f));
    };

    const measure = () => {
      pinned.current = !phone.matches;

      if (!pinned.current) {
        section.style.height = "";
        list.style.transform = "";
        return;
      }

      const screen = window.innerHeight;
      const overflow = Math.max(0, list.scrollHeight - win.clientHeight);
      // Where the list must be shifted so each step reaches the top (capped at the end)
      targets = items.map((item) => Math.min(overflow, item.offsetTop));
      intro = screen * INTRO;
      travel = screen * PER_STEP * (items.length - 1);
      section.style.height = `${screen + intro + travel + screen * HOLD}px`;
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Phone only: the step crossing the middle of the screen is the current one.
    const observer = new IntersectionObserver(
      (entries) => {
        if (pinned.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-42% 0px -50% 0px" },
    );
    items.forEach((item) => observer.observe(item));

    const resize = new ResizeObserver(measure);
    resize.observe(list);
    resize.observe(win);
    phone.addEventListener("change", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      phone.removeEventListener("change", measure);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const current = steps[active];

  return (
    <section
      id={id}
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="process-title"
    >
      <div className={styles.stage}>
        <figure className={styles.media}>
          <div className={styles.frame}>
            {steps.map((step, index) => (
              <Image
                key={step.number}
                className={styles.image}
                data-active={index === active}
                src={step.image.src}
                alt={index === active ? step.image.alt : ""}
                aria-hidden={index !== active}
                fill
                sizes="(max-width: 809px) 100vw, 40vw"
              />
            ))}
          </div>

          <figcaption className={styles.caption} aria-live="polite">
            <span key={`stage-${active}`} className={styles.fade}>
              {current.stage}
            </span>
            <span
              key={`caption-${active}`}
              className={`${styles.fade} ${styles.captionText}`}
            >
              {current.caption}
            </span>
          </figcaption>
        </figure>

        <div className={styles.right}>
          <header className={styles.head}>
            <p className={styles.label}>{label}</p>
            <h2 id="process-title" className={styles.title}>
              {titleLines.map((line) => (
                <span key={line} className={styles.line}>
                  {line}
                </span>
              ))}
            </h2>
          </header>

          <div ref={windowRef} className={styles.window}>
            <ol ref={listRef} className={styles.list}>
              {steps.map((step, index) => (
                <li
                  key={step.number}
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  className={styles.item}
                  data-index={index}
                  data-active={index === active}
                >
                  <div className={styles.row}>
                    <span>{step.number}</span>
                    <span>{step.duration}</span>
                  </div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.text}>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
