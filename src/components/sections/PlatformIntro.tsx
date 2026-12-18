"use client";

import { useState } from "react";
import styles from "./Platform.module.css";

/**
 * The platform section's intro. On phones only its first sentence shows until
 * "Read more" opens the rest; wider screens always show all of it.
 */
export default function PlatformIntro() {
  const [open, setOpen] = useState(false);

  return (
    <div data-reveal data-open={open || undefined} className={styles.intro}>
      <p>
        A physical AI system turns what a machine senses into how it moves.
        <span id="platform-more" className={styles.extra}>
          {" "}
          Inner Sky Labs builds the models for every step, so the same stack can run an arm on a
          factory line, a humanoid or a vehicle.
        </span>
      </p>
      <p className={`${styles.strong} ${styles.extra}`}>
        Most systems go straight from plan to motor. Ours puts{" "}
        <span className="accent">Kavach</span> in between, so no action reaches the motors without
        being checked.
      </p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="platform-more"
        className={styles.readMore}
        onClick={() => setOpen(!open)}
      >
        {open ? "Read less" : "Read more"}
        <span aria-hidden="true">{open ? "↑" : "↓"}</span>
      </button>
    </div>
  );
}
