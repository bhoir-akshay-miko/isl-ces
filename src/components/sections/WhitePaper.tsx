import Image from "next/image";
import cover from "@/assets/images/whitepaper-cover.png";
import Corners from "@/components/ui/Corners";
import VaporText from "@/components/ui/VaporText";
import WhitePaperForm from "./WhitePaperForm";
import styles from "./WhitePaper.module.css";

const topics = [
  "What physical AI is, and where it pays off today",
  "Safety, explained: what can go wrong and how to prevent it",
  "20 questions to ask any physical AI partner",
  "A readiness checklist to take you from pilot to production",
];

export default function WhitePaper() {
  return (
    <section id="whitepaper" className={styles.whitepaper}>
      <div className={styles.inner}>
        <div data-reveal className={styles.cover}>
          <Corners size={28} weight={3} color="var(--accent-light)" />
          <Image
            src={cover}
            alt="Cover of the white paper Deploying Physical AI: A Field Guide for Business Leaders"
            sizes="380px"
            className={styles.image}
          />
        </div>
        <div className={styles.copy}>
          <div data-reveal className="eyebrow">THE KAVACH WHITE PAPER · 12 PAGES</div>
          <h2 data-reveal="fade" className="display section-title">
            Put machines to work  <VaporText>without the guesswork</VaporText>
          </h2>
          <p data-reveal className="lead">
            A practical, 15-page guide to physical AI: how to understand the risks, choose the right partner and move from pilot to production.
          </p>
          <ul className={styles.topics}>
            {topics.map((topic) => (
              <li data-reveal key={topic}>
                <span aria-hidden="true" className="accent">
                  →
                </span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
          <WhitePaperForm />
        </div>
      </div>
    </section>
  );
}
