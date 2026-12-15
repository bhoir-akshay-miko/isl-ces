import Image from "next/image";
import cover from "@/assets/images/whitepaper-cover.png";
import { SubmitButton } from "@/components/ui/Button";
import Corners from "@/components/ui/Corners";
import field from "@/components/ui/Field.module.css";
import LeadForm from "@/components/ui/LeadForm";
import VaporText from "@/components/ui/VaporText";
import styles from "./WhitePaper.module.css";

const topics = [
  "Why safety has to be a model, not a policy",
  "How Kavach checks force, speed, reach and workspace before every action",
  "Benchmark results, and how Kavach grew from language to physical movement",
  "Eight questions to ask any safety layer before you deploy",
];

export default function WhitePaper() {
  return (
    <section id="whitepaper" className={styles.whitepaper}>
      <div className={styles.inner}>
        <div data-reveal className={styles.cover}>
          <Corners size={28} weight={3} color="var(--accent-light)" />
          <Image
            src={cover}
            alt="Cover of the Kavach white paper"
            sizes="380px"
            className={styles.image}
          />
        </div>
        <div className={styles.copy}>
          <div data-reveal className="eyebrow">THE KAVACH WHITE PAPER · 12 PAGES</div>
          <h2 data-reveal="fade" className="display section-title">
            What it takes to trust <VaporText>a machine that moves</VaporText>
          </h2>
          <p data-reveal className="lead">
            How a runtime safety layer makes physical AI safe enough to work next to people, and
            what to ask of any system that claims to.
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
          <LeadForm data-reveal className={styles.form} aria-label="Get the Kavach white paper">
            <input
              type="email"
              name="email"
              aria-label="Work email"
              placeholder="Work email"
              autoComplete="email"
              className={`${field.control} ${field.inline}`}
            />
            <SubmitButton>Send me the white paper</SubmitButton>
          </LeadForm>
          <p data-reveal className="fine-print">Free. Launching at CES on January 6, 2027.</p>
        </div>
      </div>
    </section>
  );
}
