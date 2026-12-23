"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll animations for pages (projects, services). Marks every [data-a] element inside
 * [data-motion-root] with data-in when it scrolls into view; the CSS does the rest.
 * Also draws a thin reading-progress line. Skipped for "reduced motion" users,
 * and without JavaScript everything simply stays visible.
 */
export function Motion() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-motion-root]");
    let raf = 0;

    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    let io: IntersectionObserver | undefined;
    if (root && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.dataset.motion = "on";
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            (e.target as HTMLElement).dataset.in = "";
            io?.unobserve(e.target);
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      root.querySelectorAll("[data-a]").forEach((el) => io?.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
      if (root) {
        delete root.dataset.motion;
        root.querySelectorAll<HTMLElement>("[data-in]").forEach((el) => delete el.dataset.in);
      }
    };
  }, []);

  return (
    <div
      ref={bar}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: "0 0 auto 0",
        zIndex: 60,
        height: 2,
        background: "#e0573f",
        transformOrigin: "left center",
        transform: "scaleX(0)",
        pointerEvents: "none",
      }}
    />
  );
}
