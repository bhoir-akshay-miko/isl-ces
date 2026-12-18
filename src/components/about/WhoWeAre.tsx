import Image from "next/image";
import chip from "@/assets/images/chip.jpg";
import vein from "@/assets/images/midnight-vein.webp";
import Corners from "@/components/ui/Corners";
import CountUp from "./CountUp";
import Section, { delay } from "./Section";
import styles from "./WhoWeAre.module.css";

// TODO: check the deployed-robots figure against the current approved number.
const stats = [
  { value: "2015", label: "FOUNDED IN MUMBAI" },
  { value: <CountUp value={500} suffix="K" />, label: "ROBOTS DEPLOYED" },
  { value: <CountUp value={140} suffix="+" />, label: "COUNTRIES" },
  { value: <CountUp value={3} />, label: "OFFICES: INDIA, US, UK" },
];

export default function WhoWeAre() {
  return (
    <Section
      id="who"
      index={1}
      eyebrow="WHO WE ARE"
      title={["The team behind", "*Miko*, building", "for *every machine*"]}
      numbered
      backdrop={{ image: vein, className: styles.backdrop, parallax: 0.12 }}
    >
      <div className={styles.grid}>
        <div className={styles.copy}>
          <p data-in="rise" style={delay(1)}>
            <strong>Inner Sky Labs is a physical AI company</strong> headquartered in Mumbai, with
            offices in the US and UK. We build foundation models that help machines sense the world,
            decide what to do, and check every action before it happens.
          </p>
          <p data-in="rise" style={delay(2)}>
            We are the company behind <strong>Miko</strong>, the AI companion robot for children. For
            a decade, Miko’s safety system has decided what a robot may say to a child. That work
            became the foundation for <strong>Kavach</strong>, our safety layer for machines that
            move.
          </p>
          <p data-in="rise" style={delay(3)}>
            Founded in 2015 by three IIT Bombay alumni, we built the stack in stealth for ten years
            and unveiled it in October 2026. Miko remains our consumer brand. Inner Sky Labs is the
            company behind it, now opening the same technology to anyone building robots, vehicles
            and smart machines.
          </p>
        </div>
        <figure data-in="scale" className={styles.media}>
          <Corners size={29} weight={3} color="var(--accent-light)" />
          <div className={styles.frame}>
            <Image
              src={chip}
              alt="A glowing processor on a circuit board, representing ISL models running on the machine itself"
              fill
              sizes="(max-width: 960px) 100vw, 720px"
              className="bg-cover"
            />
          </div>
          <figcaption>PERCEPTION · ACTION · SAFETY, ON THE MACHINE ITSELF</figcaption>
        </figure>
      </div>

      <div className={styles.stats}>
        {stats.map(({ value, label }, i) => (
          <div key={label} data-in="rise" className={styles.stat} style={delay(i + 1)}>
            <Corners size={12} offset={-1} />
            <div className={`display dust ${styles.value}`}>{value}</div>
            <div className={styles.label}>{label}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}
