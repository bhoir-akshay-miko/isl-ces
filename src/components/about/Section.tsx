import type { CSSProperties, ReactNode } from "react";
import VaporText from "@/components/ui/VaporText";
import Backdrop, { type BackdropProps } from "./Backdrop";
import styles from "./shared.module.css";

/** Position in a staggered reveal. */
export const delay = (step: number) => ({ "--d": step }) as CSSProperties;

/**
 * Heading lines that rise into place in turn. Text between *asterisks* is set in
 * dust, condensing out of vapor once its line has risen.
 */
export function Lines({ lines, from = 1 }: { lines: string[]; from?: number }) {
  return lines.map((line, i) => (
    <span key={line} data-in="line" className={styles.line} style={delay(from + i)}>
      <span>
        {line.split("*").map((part, j) =>
          j % 2 ? (
            <VaporText key={j}>{part}</VaporText>
          ) : (
            part
          ),
        )}
      </span>{" "}
    </span>
  ));
}

type Props = {
  id: string;
  /** Position on the page, shown beside the eyebrow. */
  index: number;
  eyebrow: string;
  /** Heading lines; see `Lines`. */
  title: string[];
  /** Text beside the heading. */
  intro?: string;
  /** Show the section number, large, beside the heading. */
  numbered?: boolean;
  backdrop?: BackdropProps;
  /** Live background, placed directly in the section so it can follow the pointer there. */
  background?: ReactNode;
  wide?: boolean;
  /** Content below the main column that spans the full window. */
  after?: ReactNode;
  children: ReactNode;
};

export default function Section({
  id,
  index,
  eyebrow,
  title,
  intro,
  numbered,
  backdrop,
  background,
  wide,
  after,
  children,
}: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={styles.section}>
      <span data-in="rule" aria-hidden="true" className={styles.rule} />
      {backdrop && <Backdrop {...backdrop} />}
      {background}
      <div className={wide ? `${styles.wrap} ${styles.wide}` : styles.wrap}>
        <div className={styles.head}>
          <div className={styles.heading}>
            <div data-in="rise" className="eyebrow">
              <span className={styles.index}>0{index}</span>
              {eyebrow}
            </div>
            <h2 id={`${id}-title`} className={`display ${styles.title}`}>
              <Lines lines={title} />
            </h2>
          </div>
          {intro && (
            <p data-in="rise" className={`lead ${styles.intro}`} style={delay(3)}>
              {intro}
            </p>
          )}
          {numbered && (
            <span data-in="rise" aria-hidden="true" className={`display dust ${styles.number}`}>
              {index}.0
            </span>
          )}
        </div>
        {children}
      </div>
      {after}
    </section>
  );
}
