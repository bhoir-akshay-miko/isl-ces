import type { ReactNode } from "react";
import Corners from "./Corners";
import styles from "./Confirmation.module.css";

/** Moves focus to the confirmation, so it is announced and scrolled into view. */
const focusOnMount = (element: HTMLElement | null) => {
  element?.focus();
};

type Props = {
  title: string;
  /** Draws a bracketed panel around it, for forms that are not already in one. */
  boxed?: boolean;
  children: ReactNode;
};

/** Takes the place of a form once it is submitted. */
export default function Confirmation({ title, boxed = false, children }: Props) {
  return (
    <div
      ref={focusOnMount}
      tabIndex={-1}
      className={boxed ? `${styles.confirmation} ${styles.boxed}` : styles.confirmation}
    >
      {boxed && <Corners size={24} still />}
      <h3 className={`display ${styles.title}`}>{title}</h3>
      {children}
    </div>
  );
}
