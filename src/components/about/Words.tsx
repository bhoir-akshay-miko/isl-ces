"use client";

import { Fragment, useEffect, useRef } from "react";
import { trackScrollProgress } from "@/lib/scrollProgress";

/** A statement whose words light up (`data-lit`) one by one as it scrolls up the window. */
export default function Words({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const words = [...element.children];
    return trackScrollProgress(element, (progress) => {
      const lit = Math.round(progress * words.length);
      words.forEach((word, i) => word.toggleAttribute("data-lit", i < lit));
    });
  }, []);

  return (
    <p ref={ref} className={className}>
      {children.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span>{word}</span>
        </Fragment>
      ))}
    </p>
  );
}
