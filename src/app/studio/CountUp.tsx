"use client";

import { useEffect, useRef, useState } from "react";

/** Counts from 0 to the number in `value` ("160+" keeps its "+") when it scrolls into view. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const end = parseInt(value, 10);
    if (!el || Number.isNaN(end) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const suffix = value.replace(/^\d+/, "");
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.max(0, Math.min(1, (now - start) / 1600));
        setText(`${Math.round(end * (1 - (1 - p) ** 3))}${suffix}`);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);

  return <span ref={ref}>{text}</span>;
}
