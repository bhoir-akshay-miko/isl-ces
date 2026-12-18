"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/logo.png";
import { ButtonLink } from "@/components/ui/Button";
import NavMenu from "@/components/ui/NavMenu";
import { onScrollFrame } from "@/lib/scrollFrame";
import styles from "./AboutHeader.module.css";

export default function AboutHeader() {
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [atFounders, setAtFounders] = useState(false);

  useEffect(
    () =>
      onScrollFrame(() => {
        const { scrollY, innerHeight } = window;
        const distance = document.documentElement.scrollHeight - innerHeight;
        header.current?.toggleAttribute("data-scrolled", scrollY > 40);
        if (progress.current) {
          progress.current.style.transform = `scaleX(${distance > 0 ? scrollY / distance : 0})`;
        }
      }),
    [],
  );

  useEffect(() => {
    const founders = document.getElementById("founders");
    if (!founders) return;
    const observer = new IntersectionObserver(
      ([entry]) => setAtFounders(entry.isIntersecting),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    observer.observe(founders);
    return () => observer.disconnect();
  }, []);

  const active = `${styles.link} ${styles.active}`;

  return (
    <>
      <div ref={progress} aria-hidden="true" className={styles.progress} />
      <header ref={header} className={styles.header}>
        <div className={styles.inner}>
          <div className={styles.brand}>
            <Link href="/" aria-label="Inner Sky Labs home">
              <Image
                src={logo}
                alt="Inner Sky Labs"
                sizes="180px"
                loading="eager"
                className={styles.logo}
              />
            </Link>
            <span className={`eyebrow ${styles.tag}`}>ABOUT</span>
          </div>
          <NavMenu>
            <Link href="/" className={styles.link}>
              Home
            </Link>
            <Link href="#who" aria-current="page" className={active}>
              About
            </Link>
            <Link href="#founders" className={atFounders ? active : styles.link}>
              Founders
            </Link>
            <Link href="/#platform" className={styles.link}>
              Platform
            </Link>
            <Link href="/#kavach" className={styles.link}>
              Kavach
            </Link>
            <ButtonLink href="/#meet" className={styles.cta}>
              Book a meeting
            </ButtonLink>
          </NavMenu>
        </div>
      </header>
    </>
  );
}
