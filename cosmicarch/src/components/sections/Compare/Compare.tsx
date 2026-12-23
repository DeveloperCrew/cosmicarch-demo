"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { compareContent } from "@/data/site";
import styles from "./Compare.module.css";

const { id, label, titleLines, text, hint, caption, before, after } =
  compareContent;

const START = 50;
const KEY_STEP = 4;

const clamp = (value: number, min = 0, max = 100) =>
  Math.min(Math.max(value, min), max);

/**
 * Before / after slider. The position lives in a ref and a CSS variable (--pos),
 * so dragging never re-renders React.
 */
export function Compare() {
  const frameRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const pos = useRef(START);
  const dragging = useRef(false);
  const ease = useRef(0);

  const apply = useCallback((value: number) => {
    const frame = frameRef.current;
    const handle = handleRef.current;
    if (!frame || !handle) return;

    pos.current = clamp(value);
    frame.style.setProperty("--pos", `${pos.current.toFixed(2)}%`);
    handle.setAttribute("aria-valuenow", String(Math.round(pos.current)));
    frame.dataset.edge =
      pos.current > 94 ? "right" : pos.current < 6 ? "left" : "";
  }, []);

  const fromPointer = useCallback(
    (clientX: number) => {
      const frame = frameRef.current;
      if (!frame) return;
      const rect = frame.getBoundingClientRect();
      apply(((clientX - rect.left) / rect.width) * 100);
    },
    [apply],
  );

  /** Glide to a position, used when the user clicks on the image instead of dragging. */
  const glideTo = useCallback(
    (target: number) => {
      cancelAnimationFrame(ease.current);
      const step = () => {
        const diff = target - pos.current;
        if (Math.abs(diff) < 0.2 || dragging.current) {
          if (!dragging.current) apply(target);
          return;
        }
        apply(pos.current + diff * 0.2);
        ease.current = requestAnimationFrame(step);
      };
      step();
    },
    [apply],
  );

  useEffect(() => {
    apply(START);
    return () => cancelAnimationFrame(ease.current);
  }, [apply]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    const rect = event.currentTarget.getBoundingClientRect();
    glideTo(clamp(((event.clientX - rect.left) / rect.width) * 100));
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    cancelAnimationFrame(ease.current);
    fromPointer(event.clientX);
  };

  const stopDrag = () => {
    dragging.current = false;
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowLeft: pos.current - KEY_STEP,
      ArrowDown: pos.current - KEY_STEP,
      ArrowRight: pos.current + KEY_STEP,
      ArrowUp: pos.current + KEY_STEP,
      Home: 0,
      End: 100,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    glideTo(clamp(keys[event.key]));
  };

  return (
    <section id={id} className={styles.section} aria-labelledby="compare-title">
      <div className={styles.head}>
        <h2 id="compare-title" className={styles.title}>
          {titleLines.map((line, index) => (
            <span key={line} className={styles.line} data-accent={index === 1}>
              {line}
            </span>
          ))}
        </h2>

        <div className={styles.intro}>
          <p className={styles.label}>{label}</p>
          <p className={styles.text}>{text}</p>
        </div>
      </div>

      <div
        ref={frameRef}
        className={styles.frame}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
      >
        <Image
          className={styles.image}
          src={after.src}
          alt={after.alt}
          fill
          sizes="100vw"
          draggable={false}
        />
        <div className={styles.before}>
          <Image
            className={styles.image}
            src={before.src}
            alt={before.alt}
            fill
            sizes="100vw"
            draggable={false}
          />
        </div>

        <span className={`${styles.tag} ${styles.tagBefore}`}>{before.label}</span>
        <span className={`${styles.tag} ${styles.tagAfter}`}>{after.label}</span>

        <div className={styles.divider} aria-hidden="true" />
        <div
          ref={handleRef}
          className={styles.handle}
          role="slider"
          tabIndex={0}
          aria-label={`Compare ${before.label.toLowerCase()} and ${after.label.toLowerCase()}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={START}
          aria-valuetext={`${before.label} to the left, ${after.label} to the right`}
          onKeyDown={onKeyDown}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path className={styles.arrowLeft} d="M10 7l-5 5 5 5M5 12h8" />
            <path className={styles.arrowRight} d="M14 7l5 5-5 5M11 12h8" />
          </svg>
        </div>
      </div>

      <div className={styles.captions}>
        <span>{hint}</span>
        <span>{caption}</span>
      </div>
    </section>
  );
}
