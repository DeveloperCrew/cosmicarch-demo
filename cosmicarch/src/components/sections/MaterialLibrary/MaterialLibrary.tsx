"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { materialsContent } from "@/data/site";
import styles from "./MaterialLibrary.module.css";

const { id, label, titleLines, text, items } = materialsContent;

/** Auto-scroll speed in px per second. Lower = slower. */
const SPEED = 28;
/** How long auto-scroll waits after the visitor last scrolled or dragged. */
const IDLE_MS = 1500;

function Group({
  hidden = false,
  groupRef,
}: {
  hidden?: boolean;
  groupRef?: React.Ref<HTMLUListElement>;
}) {
  return (
    <ul
      ref={groupRef}
      className={styles.group}
      aria-hidden={hidden || undefined}
    >
      {items.map((item) => (
        <li key={item.name} className={styles.card}>
          <div className={styles.media}>
            <Image
              className={styles.image}
              src={item.image.src}
              alt={hidden ? "" : item.image.alt}
              fill
              sizes="(max-width: 809px) 236px, 260px"
              draggable={false}
            />
          </div>
          <h3 className={styles.name}>{item.name}</h3>
          <p className={styles.origin}>{item.origin}</p>
          <p className={styles.note}>{item.note}</p>
        </li>
      ))}
    </ul>
  );
}

/**
 * A real horizontally scrollable row (touch swipe, trackpad, wheel, mouse
 * drag, arrow keys) that also drifts slowly on its own. The list is rendered
 * twice and the scroll position wraps by one list width, so it loops forever
 * in both directions. Auto-scroll pauses while hovering, pressing or
 * scrolling, and resumes after a short idle.
 */
export function MaterialLibrary() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = viewportRef.current;
    const group = groupRef.current;
    if (!el || !group) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = group.offsetWidth; // one full list, including its trailing gap
    let pos = 0; // our own fractional scroll position
    let hovering = false;
    let pressed = false;
    let lastUser = -Infinity;
    let lastTime = performance.now();
    let frame = 0;

    // Start on the second copy so the visitor can scroll left straight away.
    el.scrollLeft = width;
    pos = el.scrollLeft;

    const wrap = () => {
      if (pos >= width) {
        pos -= width;
        el.scrollLeft = pos;
      } else if (pos <= 0) {
        pos += width;
        el.scrollLeft = pos;
      }
    };

    const onScroll = () => {
      // Our own writes land within a pixel of `pos`; anything else is the visitor.
      if (Math.abs(el.scrollLeft - pos) > 1.5) {
        pos = el.scrollLeft;
        lastUser = performance.now();
      }
      wrap();
    };

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      const idle = now - lastUser > IDLE_MS;
      if (!reduceMotion.matches && !hovering && !pressed && idle) {
        pos += (SPEED * dt) / 1000;
        wrap();
        el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    };

    /* Mouse drag (touch and trackpad already scroll natively) */
    let startX = 0;
    let startScroll = 0;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      pressed = true;
      startX = event.clientX;
      startScroll = el.scrollLeft;
      el.setPointerCapture(event.pointerId);
      el.dataset.dragging = "true";
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!pressed) return;
      el.scrollLeft = startScroll - (event.clientX - startX);
    };

    const endPress = (event: PointerEvent) => {
      if (!pressed) return;
      pressed = false;
      lastUser = performance.now();
      el.dataset.dragging = "false";
      if (el.hasPointerCapture(event.pointerId)) {
        el.releasePointerCapture(event.pointerId);
      }
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovering = true;
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovering = false;
    };

    const onTouchStart = () => {
      pressed = true;
    };
    const onTouchEnd = () => {
      pressed = false;
      lastUser = performance.now();
    };

    const resize = new ResizeObserver(() => {
      const next = group.offsetWidth;
      if (next && next !== width) {
        pos = (pos / width) * next;
        width = next;
        el.scrollLeft = pos;
      }
    });
    resize.observe(group);

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", endPress);
    el.addEventListener("pointercancel", endPress);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", endPress);
      el.removeEventListener("pointercancel", endPress);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  return (
    <section id={id} className={styles.section} aria-labelledby="materials-title">
      <p className={styles.label}>{label}</p>

      <div className={styles.head}>
        <h2 id="materials-title" className={styles.title}>
          {titleLines.map((line) => (
            <span key={line} className={styles.line}>
              {line}
            </span>
          ))}
        </h2>
        <p className={styles.text}>{text}</p>
      </div>

      <div
        ref={viewportRef}
        className={styles.viewport}
        role="region"
        aria-label="Material library, scroll sideways"
        tabIndex={0}
      >
        <div className={styles.track}>
          <Group groupRef={groupRef} />
          <Group hidden />
        </div>
      </div>
    </section>
  );
}
