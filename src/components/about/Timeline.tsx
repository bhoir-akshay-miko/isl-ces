"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { onScrollFrame } from "@/lib/scrollFrame";

/** Where in the window the line's tip sits, as a share of its height. */
const TIP = 0.6;
/** Distance from an item's top to the middle of its dot, in px. */
const DOT = 18;

type Props = { children: ReactNode; className?: string };

/**
 * A list that fills with scroll: sets `--progress` (0–1) on itself, and
 * `data-reached` on each item the fill has passed. Must be positioned.
 */
export default function Timeline({ children, className }: Props) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    return onScrollFrame(() => {
      const { top, height } = list.getBoundingClientRect();
      const passed = (window.innerHeight * TIP - top) / height;
      const progress = reducedMotion.matches ? 1 : Math.min(Math.max(passed, 0), 1);
      const items = [...list.children] as HTMLElement[];
      const reached = items.map((item) => item.offsetTop + DOT <= progress * height);
      list.style.setProperty("--progress", progress.toFixed(3));
      items.forEach((item, i) => item.toggleAttribute("data-reached", reached[i]));
    });
  }, []);

  return (
    <ol ref={ref} className={className}>
      {children}
    </ol>
  );
}
