"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { lightStudyContent } from "@/data/site";
import { HouseScene } from "./HouseScene";
import styles from "./LightStudy.module.css";

const { id, label, titleLines, text, steps } = lightStudyContent;
const STEP_COUNT = steps.length;

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(Math.max(value, min), max);

function readHeaderHeight(): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(
    "--header-height",
  );
  return Number.parseFloat(raw) || 72;
}

/**
 * Pinned scroll section. The left column stays put while the page scrolls;
 * scroll progress drives the drawing on the right, and reverses on scroll up.
 */
export function LightStudy() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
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

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const progress = clamp((readHeaderHeight() - rect.top) / getRunway());

      section.style.setProperty("--progress", progress.toFixed(4));
      section.style.setProperty("--draw", clamp(progress * STEP_COUNT).toFixed(4));

      const next = Math.min(STEP_COUNT - 1, Math.floor(progress * STEP_COUNT));
      setStep((current) => (current === next ? current : next));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [getRunway]);

  const goToStep = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;

    const target = index === 0 ? 0 : index / STEP_COUNT + 0.02;
    const rect = section.getBoundingClientRect();
    const top =
      window.scrollY + rect.top - readHeaderHeight() + target * getRunway();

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
        <div className={styles.glow} aria-hidden="true" />

        <div className={styles.visual}>
          <HouseScene
            step={step}
            label={`House illustration, step ${step + 1} of ${STEP_COUNT}: ${steps[step].label}`}
          />
        </div>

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
      </div>
    </section>
  );
}
