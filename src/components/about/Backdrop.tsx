"use client";

import { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { onScrollFrame } from "@/lib/scrollFrame";
import styles from "./shared.module.css";

export type BackdropProps = {
  image: StaticImageData;
  /** Set on the wrapper, to style its `img` and `[data-shade]`. */
  className: string;
  /** How strongly the image lags behind the scroll. */
  parallax?: number;
};

/** Decorative image behind a section, with a shade that keeps text readable. */
export default function Backdrop({ image, className, parallax = 0 }: BackdropProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = ref.current;
    const img = wrapper?.querySelector("img");
    if (!wrapper || !img || !parallax) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    return onScrollFrame(() => {
      const { top, bottom, height } = wrapper.getBoundingClientRect();
      if (bottom < 0 || top > window.innerHeight) return;
      const offset = (top + height / 2) / window.innerHeight - 0.5;
      const shift = reducedMotion.matches ? 0 : offset * -400 * parallax;
      // Never further than the spare height, so the image's edges stay hidden.
      const limit = height * 0.06;
      img.style.translate = `0 ${Math.min(Math.max(shift, -limit), limit).toFixed(1)}px`;
    });
  }, [parallax]);

  return (
    <div ref={ref} aria-hidden="true" className={`${styles.backdrop} ${className}`}>
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        className={parallax ? `bg-cover ${styles.parallax}` : "bg-cover"}
      />
      <div data-shade className={styles.shade} />
    </div>
  );
}
