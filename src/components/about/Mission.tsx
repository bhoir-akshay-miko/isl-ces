import Corners from "@/components/ui/Corners";
import Watercolor from "@/components/ui/Watercolor";
import Section, { delay, Lines } from "./Section";
import Words from "./Words";
import styles from "./Mission.module.css";

// TODO: mission, vision and beliefs are drafted from Brand Guidelines v2.0; confirm the wording.
const statements = [
  {
    label: "OUR MISSION",
    statement:
      "Build the perception, action and safety models that let machines work safely among people.",
    text: "We make the models for every step, from sensing to movement, and put Kavach between the plan and the motor, so nothing moves without being checked.",
  },
  {
    label: "OUR VISION",
    statement: "A world where every machine that moves near a person has a reason to be trusted.",
    text: "As robots leave the lab for factories, classrooms and homes, trust becomes the gating factor. We want the people who deploy machines to set the safety rules themselves, in their own terms.",
  },
];

const beliefs = [
  {
    title: "Safety is a model, not a policy",
    text: "Rules in a document can’t keep up with a machine in motion. Safety has to run inside the loop, at control speed.",
  },
  {
    title: "Evidence over adjectives",
    text: "We name the benchmark, the comparison and the result, and let the numbers make the case.",
  },
  {
    title: "People first",
    text: "Every design decision starts with the person standing next to the machine.",
  },
  {
    title: "Built to be shared",
    text: "Each model licenses on its own, so partners build on our stack instead of starting from zero.",
  },
];

export default function Mission() {
  return (
    <Section
      id="mission"
      index={3}
      eyebrow="MISSION & VISION"
      title={["Why we *exist*"]}
      numbered
      background={
        <>
          <Watercolor />
          <div aria-hidden="true" className={styles.shade} />
        </>
      }
    >
      <div className={styles.grid}>
        {statements.map(({ label, statement, text }, i) => (
          <article key={label} data-in="rise" className={styles.statement} style={delay(i + 1)}>
            <Corners size={24} offset={-1} color="var(--accent-light)" />
            <h3 className={`eyebrow ${styles.tag}`}>{label}</h3>
            <Words className={`display ${styles.words}`}>{statement}</Words>
            <p className={styles.text}>{text}</p>
          </article>
        ))}
      </div>

      <div className={styles.brandLine}>
        <div data-in="rise" className="eyebrow">
          OUR BRAND LINE
        </div>
        <p className="display">
          <Lines lines={["The intelligence to act.", "*The judgment to stop.*"]} />
        </p>
      </div>

      <div className={styles.beliefs}>
        {beliefs.map(({ title, text }, i) => (
          <div key={title} data-in="rise" className={styles.belief} style={delay(i + 1)}>
            <span aria-hidden="true" className={`display dust ${styles.number}`}>
              0{i + 1}
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
