"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { trackScrollProgress } from "@/lib/scrollProgress";
import styles from "./Corners.module.css";

type Props = {
  /** Length of each bracket arm, in px. */
  size: number;
  /** Line thickness, in px. */
  weight?: number;
  /** Distance from the parent's padding edge; -1 sits on a 1px border. */
  offset?: number;
  color?: string;
  /** Draw only the top-left and bottom-right brackets. */
  diagonal?: boolean;
  /** Rest in the corners, for boxes that appear when already on screen. */
  still?: boolean;
};

/** Eased 0–1 position of `value` between two points. */
function ramp(value: number, from: number, to: number) {
  const t = Math.min(Math.max((value - from) / (to - from), 0), 1);
  return t * t * (3 - 2 * t);
}

/**
 * Decorative corner brackets. The parent must be positioned. As the box scrolls
 * into view, a crosshair sweeps to its centre, then the brackets open out from
 * there and lock onto the corners.
 */
export default function Corners({
  size,
  weight = 2,
  offset = 0,
  color = "var(--accent)",
  diagonal = false,
  still = false,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || still) return;
    const arm = size + weight;
    return trackScrollProgress(element, (progress, width, height) => {
      const sweep = ramp(progress, 0, 0.5);
      const closed = 1 - ramp(progress, 0.45, 1);
      const set = (name: string, value: string) => element.style.setProperty(name, value);
      set("--x", `${(sweep * width) / 2}px`);
      set("--y", `${(sweep * height) / 2}px`);
      set("--in-x", `${closed * Math.max(width / 2 - arm, 0)}px`);
      set("--in-y", `${closed * Math.max(height / 2 - arm, 0)}px`);
      set("--lines", `${ramp(progress, 0, 0.12) * (1 - ramp(progress, 0.6, 0.95)) * 0.8}`);
      set("--brackets", `${ramp(progress, 0.42, 0.55)}`);
    });
  }, [size, weight, still]);

  const vars = {
    "--size": `${size + weight}px`,
    "--weight": `${weight}px`,
    "--offset": `${offset}px`,
    "--color": color,
  } as CSSProperties;

  return (
    <span ref={ref} aria-hidden="true" className={styles.corners} style={vars}>
      <span className={styles.vertical} />
      <span className={styles.horizontal} />
      <span className={`${styles.bracket} ${styles.tl}`} />
      {!diagonal && <span className={`${styles.bracket} ${styles.tr}`} />}
      {!diagonal && <span className={`${styles.bracket} ${styles.bl}`} />}
      <span className={`${styles.bracket} ${styles.br}`} />
    </span>
  );
}
