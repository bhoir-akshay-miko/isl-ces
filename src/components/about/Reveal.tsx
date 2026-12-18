"use client";

import { useEffect } from "react";

/**
 * Marks `data-in` elements with `data-seen` as they scroll into view; see
 * "Motion" in shared.module.css for the styles.
 */
export default function Reveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.seen = "";
          observer.unobserve(target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    for (const element of document.querySelectorAll<HTMLElement>("[data-in]:not([data-seen])")) {
      // Anything on screen at load shows at once, even if only its edge is visible.
      if (element.getBoundingClientRect().top < window.innerHeight) element.dataset.seen = "";
      else observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
