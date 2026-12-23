"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { planStudyContent } from "@/data/site";
import { PlanDrawing } from "./PlanDrawing";
import styles from "./PlanStudy.module.css";

const { id, label, titleLines, text, cta, steps, notes } = planStudyContent;
const STEP_COUNT = steps.length;

/** How quickly the drawing catches up with the scroll position (0 to 1 per frame). */
const EASE = 0.12;

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(Math.max(value, min), max);

function readHeaderHeight(): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(
    "--header-height",
  );
  return Number.parseFloat(raw) || 72;
}

/**
 * Pinned scroll section. Scroll position sets a target, and the drawing eases
 * toward it every frame, so lines draw smoothly even on a jumpy wheel or
 * when a tab is clicked.
 */
export function PlanStudy() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const target = useRef(0); // 0 to STEP_COUNT
  const current = useRef(0);
  const frame = useRef(0);
  const [step, setStep] = useState(0);

  const getRunway = useCallback(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return 1;
    return Math.max(section.offsetHeight - sticky.offsetHeight, 1);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const paint = () => {
      section.style.setProperty("--draw", current.current.toFixed(4));
      section.style.setProperty(
        "--progress",
        (current.current / STEP_COUNT).toFixed(4),
      );
    };

    const tick = () => {
      const diff = target.current - current.current;
      if (reduceMotion.matches || Math.abs(diff) < 0.0008) {
        current.current = target.current;
        frame.current = 0;
      } else {
        current.current += diff * EASE;
        frame.current = requestAnimationFrame(tick);
      }
      paint();
    };

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const progress = clamp((readHeaderHeight() - rect.top) / getRunway());
      target.current = progress * STEP_COUNT;

      const next = Math.min(STEP_COUNT - 1, Math.floor(progress * STEP_COUNT));
      setStep((prev) => (prev === next ? prev : next));

      if (!frame.current) frame.current = requestAnimationFrame(tick);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [getRunway]);

  const goToStep = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;

    // Land near the end of the step, so everything in it is drawn.
    const progress = (index + 0.92) / STEP_COUNT;
    const rect = section.getBoundingClientRect();
    const top =
      window.scrollY + rect.top - readHeaderHeight() + progress * getRunway();

    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className={styles.section}
      data-step={step}
      aria-label={label}
    >
      <div ref={stickyRef} className={styles.sticky}>
        <div className={styles.copy}>
          <p className={styles.label}>{label}</p>
          <h2 className={styles.title}>
            {titleLines.map((line) => (
              <span key={line} className={styles.line}>
                {line}
              </span>
            ))}
          </h2>
          <p className={styles.text}>{text}</p>
          <Button href={cta.href} variant="light" className={styles.cta}>
            {cta.label}
          </Button>
        </div>

        <div className={styles.panel}>
          <div className={styles.visual}>
            <PlanDrawing
              label={`Floor plan of Tulasi Courtyard House, step ${step + 1} of ${STEP_COUNT}: ${steps[step].label}`}
            />
          </div>

          <ul className={styles.tabs}>
            {steps.map((item, index) => (
              <li key={item.number}>
                <button
                  type="button"
                  className={styles.tab}
                  aria-current={index === step ? "step" : undefined}
                  onClick={() => goToStep(index)}
                >
                  {item.number} {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className={styles.bar} aria-hidden="true">
            <div className={styles.fill} />
          </div>

          <ol className={styles.notes}>
            {notes.map((note, index) => (
              <li
                key={note}
                className={styles.note}
                style={{ "--a": 4.15 + index * 0.2 } as React.CSSProperties}
              >
                <span className={styles.badge}>{index + 1}</span>
                {note}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
