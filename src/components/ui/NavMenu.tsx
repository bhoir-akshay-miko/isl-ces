"use client";

import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from "react";
import styles from "./NavMenu.module.css";

/**
 * The site's main links: a row on wide screens, and a hamburger button that
 * opens a panel on narrow ones. The panel hangs from the nearest positioned
 * ancestor, which should be the header.
 */
export default function NavMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const { signal } = controller;
    const closeOutside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside, { signal });
    document.addEventListener("focusin", closeOutside, { signal });
    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "Escape") return;
        setOpen(false);
        button.current?.focus();
      },
      { signal },
    );
    return () => controller.abort();
  }, [open]);

  const closeOnLink = (event: MouseEvent) => {
    if ((event.target as Element).closest("a")) setOpen(false);
  };

  return (
    <div ref={root} data-open={open || undefined} className={styles.root}>
      <button
        ref={button}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className={styles.toggle}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id={id} aria-label="Main" onClick={closeOnLink} className={styles.nav}>
        {children}
      </nav>
    </div>
  );
}
