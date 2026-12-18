import { Fragment } from "react";
import ChromaCurrent from "@/components/ui/ChromaCurrent";
import Corners from "@/components/ui/Corners";
import VaporText from "@/components/ui/VaporText";
import styles from "./Platform.module.css";

type Step = {
  title: string;
  subtitle: string;
  items: { name: string; note?: string }[];
  example: string;
  /** Highlights the step as the safety gate. */
  gate?: boolean;
};

const steps: Step[] = [
  {
    title: "Input",
    subtitle: "The world, as sensed",
    items: [
      { name: "Vision", note: "cameras" },
      { name: "Audio", note: "mics" },
      { name: "Touch", note: "force sensors" },
    ],
    example: "It sees a mug and an open hand, and hears “pass me the coffee.”",
  },
  {
    title: "Perception",
    subtitle: "Makes sense of it",
    items: [
      { name: "Drishti", note: "sight" },
      { name: "Shruti", note: "hearing" },
      { name: "Sparsh", note: "touch" },
    ],
    example: "It finds the mug, the person’s hand, and what they asked for.",
  },
  {
    title: "Action",
    subtitle: "Plans the move",
    items: [
      { name: "Kriya", note: "action" },
      { name: "Karma", note: "world model" },
      { name: "Prana", note: "flagship" },
    ],
    example: "It plans a grip and a path from the table to the hand.",
  },
  {
    title: "Safety",
    subtitle: "Checks it first",
    items: [{ name: "Kavach", note: "armour" }, { name: "Force · speed" }, { name: "Reach · workspace" }],
    example: "Too fast near a person? Grip too hard on a hot cup? The move is slowed or stopped.",
    gate: true,
  },
  {
    title: "Actuator",
    subtitle: "Moves",
    items: [{ name: "Robot arm" }, { name: "Humanoid" }, { name: "Vehicle" }],
    example: "The coffee reaches the hand, at a safe speed.",
  },
];

export default function Platform() {
  return (
    <section id="platform" className={styles.platform}>
      <ChromaCurrent className={styles.background} />
      <div className={styles.overlay} />
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.heading}>
            <div data-reveal className={`eyebrow ${styles.eyebrow}`}>THE PLATFORM</div>
            <h2 data-reveal="fade" className={`display ${styles.title}`}>
              How a machine thinks, <VaporText>in five steps</VaporText>
            </h2>
          </div>
          <div data-reveal className={styles.intro}>
            <p>
              A physical AI system turns what a machine senses into how it moves. Inner Sky Labs
              builds the models for every step, so the same stack can run an arm on a factory line,
              a humanoid or a vehicle.
            </p>
            <p className={styles.strong}>
              Most systems go straight from plan to motor. Ours puts{" "}
              <span className="accent">Kavach</span> in between, so no action reaches the motors
              without being checked.
            </p>
          </div>
        </div>

        <div data-reveal className={`${styles.label} ${styles.task}`}>
          FOLLOW ONE TASK THROUGH THE STACK:{" "}
          <span className={styles.strong}>A ROBOT ARM HANDS A PERSON A HOT COFFEE</span>
        </div>

        <div className={styles.steps}>
          {steps.map(({ title, subtitle, items, example, gate }, i) => (
            <Fragment key={title}>
              {i > 0 && (
                <div data-reveal aria-hidden="true" className={styles.arrow}>
                  →
                </div>
              )}
              <div data-reveal className={gate ? `${styles.step} ${styles.gate}` : styles.step}>
                <Corners size={16} offset={-1} color={gate ? "var(--accent-light)" : undefined} />
                <div className={styles.top}>
                  <div className={styles.stepHead}>
                    <span className={`display dust ${styles.number}`}>0{i + 1}</span>
                    {gate && <span className={`${styles.label} ${styles.badge}`}>THE GATE</span>}
                  </div>
                  <div>
                    <h3 className={`display ${styles.stepTitle}`}>{title}</h3>
                    <div className={styles.subtitle}>{subtitle}</div>
                  </div>
                </div>
                <ul className={styles.items}>
                  {items.map(({ name, note }) => (
                    <li key={name}>
                      <strong>{name}</strong>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
                <div className={styles.example}>
                  <span className={`${styles.label} accent`}>EXAMPLE</span>
                  {example}
                </div>
              </div>
            </Fragment>
          ))}
        </div>

        <div data-reveal className={styles.summary}>
          <div>
            Kavach checks <span className="accent">force, speed, reach and workspace</span> against
            limits the operator sets, at control-loop speed.
          </div>
          <a href="#kavach" className={styles.more}>
            How Kavach works →
          </a>
        </div>
      </div>
    </section>
  );
}
