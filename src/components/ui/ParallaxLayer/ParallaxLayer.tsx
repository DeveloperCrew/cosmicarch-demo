"use client";

import { useEffect, useRef } from "react";

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  /**
   * Fraction of the scroll distance the layer shifts by.
   * Positive lags behind the page (background), negative moves ahead of it (foreground).
   */
  speed?: number;
  /** Optional hard cap for the shift in px. By default the parent's height is the limit. */
  maxShift?: number;
}

/**
 * Moves its content slower than the page while scrolling.
 * It writes two CSS variables, the transform lives in the CSS module:
 *   --shift     px offset
 *   --progress  0 to 1 while the parent scrolls out of view
 */
export function ParallaxLayer({
  children,
  className,
  speed = 0.4,
  maxShift,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const limit = element.parentElement?.offsetHeight ?? window.innerHeight;
      const scrolled = Math.min(Math.max(window.scrollY, 0), limit);
      let shift = reduceMotion.matches ? 0 : scrolled * speed;
      if (maxShift !== undefined) {
        shift = Math.sign(shift) * Math.min(Math.abs(shift), maxShift);
      }
      element.style.setProperty("--shift", `${shift.toFixed(1)}px`);
      element.style.setProperty("--progress", (scrolled / limit).toFixed(3));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed, maxShift]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
