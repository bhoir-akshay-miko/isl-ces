"use client";

import { useEffect } from "react";

const STAGGER_MS = 70;
const MAX_STAGGER_MS = 630;

/**
 * Makes elements marked `data-reveal` appear as they scroll into view; see
 * "Appear on scroll" in globals.css for the styles. Use `data-reveal="fade"` to
 * fade without moving. Elements already on screen at load are left alone, and
 * nothing is hidden unless this script runs.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const waiting = new Set<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        // Elements that arrive together follow one another.
        let delay = 0;
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          const element = target as HTMLElement;
          observer.unobserve(element);
          waiting.delete(element);
          element.style.setProperty("--reveal-delay", `${delay}ms`);
          element.dataset.revealState = "shown";
          delay = Math.min(delay + STAGGER_MS, MAX_STAGGER_MS);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const element of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.dataset.revealState = "waiting";
      waiting.add(element);
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of waiting) delete element.dataset.revealState;
    };
  }, []);

  return null;
}
