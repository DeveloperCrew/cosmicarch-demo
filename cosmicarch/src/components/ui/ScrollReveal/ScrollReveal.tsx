"use client";

import { useEffect, useRef } from "react";

type Variant = "up" | "fade" | "lines" | "image";

interface Rule {
  selector: string;
  variant: Variant;
  /** Wait before the animation starts, in ms. */
  delay?: number;
  /** Extra wait per matching element, so groups appear one after another. */
  stagger?: number;
}

/**
 * What animates, and how. Sections that already run their own scroll
 * choreography (the pinned house and plan studies, the Process section)
 * are left out on purpose.
 */
const RULES: Rule[] = [
  // About
  { selector: "#about > div:first-child > p", variant: "up" },
  { selector: "#about h2", variant: "up", delay: 100 },
  { selector: "#about img", variant: "image" },
  { selector: "#about dl > div", variant: "up", delay: 150, stagger: 110 },

  // Projects
  { selector: "#projects > div:first-child", variant: "up" },
  { selector: "#projects article > div:first-child", variant: "up" },
  { selector: "#projects article img", variant: "image" },
  { selector: "#projects article h3", variant: "up", delay: 150 },
  { selector: "#projects article > div:last-child", variant: "up", delay: 250 },
  { selector: "#projects ul > li", variant: "up", stagger: 90 },
  { selector: "#projects > div:last-child", variant: "up" },

  // Compare
  { selector: "#compare h2", variant: "lines" },
  { selector: "#compare > div:first-child > div", variant: "up", delay: 200 },
  { selector: "#compare > div:nth-child(2)", variant: "up", delay: 100 },
  { selector: "#compare > div:last-child", variant: "fade", delay: 200 },

  // Disciplines
  { selector: "#disciplines h2", variant: "lines" },
  { selector: "#disciplines > div:first-child > div", variant: "up", delay: 200 },
  { selector: "#disciplines li img", variant: "image", stagger: 140 },
  { selector: "#disciplines li > div:last-child", variant: "up", delay: 300, stagger: 140 },

  // Material library
  { selector: "#materials > p", variant: "up" },
  { selector: "#materials h2", variant: "lines", delay: 80 },
  { selector: "#materials h2 + p", variant: "up", delay: 220 },
  { selector: "#materials > div:last-child", variant: "up", delay: 300 },

  // Footer
  { selector: "footer > div", variant: "up", stagger: 120 },
];

/**
 * Scroll reveals plus a thin reading-progress line. Render it once on the page.
 * Respects prefers-reduced-motion: the reveals are skipped and content stays put.
 */
export function ScrollReveal() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const bar = barRef.current;
    let frame = 0;

    /* Reading progress */
    const updateBar = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      bar?.style.setProperty("--scroll", Math.min(1, progress).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateBar);
    };
    updateBar();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    /* Reveals */
    const tagged: HTMLElement[] = [];
    let observer: IntersectionObserver | undefined;
    // Image reveals start fully clipped (clip-path: inset(100% ...)). The browser
    // never counts a fully clipped element as "intersecting", so the image itself
    // can't be observed. Watch its unclipped parent and reveal the image instead.
    const revealTarget = new WeakMap<Element, HTMLElement>();

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("js-motion");
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = revealTarget.get(entry.target) ?? (entry.target as HTMLElement);
            el.dataset.revealed = "";
            observer?.unobserve(entry.target);
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );

      const seen = new Set<Element>();
      const instant: HTMLElement[] = [];

      for (const rule of RULES) {
        document.querySelectorAll<HTMLElement>(rule.selector).forEach((el, i) => {
          if (seen.has(el)) return;
          seen.add(el);

          const wait = (rule.delay ?? 0) + Math.min(i, 6) * (rule.stagger ?? 0);
          el.dataset.reveal = rule.variant;
          el.style.setProperty("--reveal-delay", `${wait}ms`);
          tagged.push(el);

          // Already on screen at load: show it straight away, no animation.
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.dataset.revealed = "";
            el.dataset.instant = "";
            instant.push(el);
          } else {
            const watch =
              rule.variant === "image" && el.parentElement ? el.parentElement : el;
            revealTarget.set(watch, el);
            observer?.observe(watch);
          }
        });
      }

      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          instant.forEach((el) => delete el.dataset.instant);
        }),
      );
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      observer?.disconnect();
      root.classList.remove("js-motion");
      tagged.forEach((el) => {
        delete el.dataset.reveal;
        delete el.dataset.revealed;
        delete el.dataset.instant;
        el.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
}
