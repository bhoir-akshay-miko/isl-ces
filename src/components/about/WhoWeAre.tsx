import Image from "next/image";
import chip from "@/assets/images/chip.jpg";
import Corners from "@/components/ui/Corners";
import Ravine from "@/components/ui/Ravine";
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
      background={
        <>
          <Ravine className={styles.ravine} />
          <div aria-hidden="true" className={styles.shade} />
        </>
      }
    >
      <div className={styles.grid}>
        <div className={styles.copy}>
          <p data-in="rise" style={delay(1)}>
            <strong>Inner Sky Labs is a physical AI company</strong> headquartered in Mumbai, with offices in the US and UK. 
          </p>
          <p data-in="rise" style={delay(2)}>
            <strong>We build neuro-symbolic foundation models for physical AI</strong> (perception, action and safety models) that let machines live safely among people. Our safety layer, Kavach, verifies every action before a robot moves. 
          </p>
          <p data-in="rise" style={delay(3)}>
            ISL models run on <strong>500,000 robots</strong> across <strong>140+ countries</strong>.
          </p>
          <p data-in="rise" style={delay(4)}>
            Founded in 2015 as the company behind Miko, consumer robotics company, ISL has seen its technology reach 500,000 robots across 140+ countries. We built the full stack in stealth for over a decade and unveiled it in October 2026. 
          </p>
          <p data-in="rise" style={delay(5)}>
            Now we are opening our technology to companies building robots, vehicles and smart machines.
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
