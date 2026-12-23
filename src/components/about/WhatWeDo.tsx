import Image, { type StaticImageData } from "next/image";
import chip from "@/assets/images/chip.jpg";
import car from "@/assets/images/embodiments/car.webp";
import cctv from "@/assets/images/embodiments/cctv.webp";
import companion from "@/assets/images/embodiments/companion.webp";
import humanoid from "@/assets/images/embodiments/humanoid.webp";
import industrialArm from "@/assets/images/embodiments/industrial-arm.webp";
import mobile from "@/assets/images/embodiments/mobile.webp";
import quadruped from "@/assets/images/embodiments/quadruped.webp";
import underwater from "@/assets/images/embodiments/underwater.webp";
import waves from "@/assets/images/particle-waves.jpg";
import radar from "@/assets/images/radar.webp";
import ChromaCurrent from "@/components/ui/ChromaCurrent";
import Section, { delay } from "./Section";
import styles from "./WhatWeDo.module.css";

type ModelClass = {
  title: string;
  image: StaticImageData;
  text: string;
  models: { name: string; note?: string }[];
  /** Highlights the class as the safety layer. */
  safety?: boolean;
};

const classes: ModelClass[] = [
  {
    title: "Perception",
    image: radar,
    text: "Read a scene, understand spoken instructions, and tell an egg from a wrench by touch.",
    models: [
      { name: "Drishti", note: "vision" },
      { name: "Shruti", note: "audio & speech" },
      { name: "Sparsh", note: "touch" },
    ],
  },
  {
    title: "Action",
    image: waves,
    text: "Plan and carry out reaching, gripping, walking and flying, and predict what happens next before the machine moves.",
    models: [
      { name: "Kriya", note: "action" },
      { name: "Karma", note: "world model" },
      { name: "Prana", note: "flagship" },
    ],
  },
  {
    title: "Safety",
    image: chip,
    text: "Kavach checks every planned action against operator-set limits and can block it before it starts. Kavach is Sanskrit for armour.",
    models: [
      { name: "Kavach", note: "safety layer" },
      { name: "Force · speed" },
      { name: "Reach · workspace" },
    ],
    safety: true,
  },
];

const deployments = ["Cloud API", "On-premise", "On-device", "Fully offline"];

const embodiments = [
  { name: "Humanoid", image: humanoid, alt: "Humanoid robot" },
  { name: "Industrial arm", image: industrialArm, alt: "Industrial robot arm" },
  { name: "Quadruped", image: quadruped, alt: "Quadruped robot" },
  { name: "Mobile", image: mobile, alt: "Mobile robot" },
  { name: "Companion", image: companion, alt: "Companion robot" },
  { name: "Car", image: car, alt: "Car" },
  { name: "Underwater", image: underwater, alt: "Underwater robot" },
  { name: "Smart camera", image: cctv, alt: "Smart camera" },
];

function Embodiments() {
  return (
    <div data-in="rise" className={styles.marquee} style={delay(2)}>
      <ul aria-label="Embodiments supported by ISL models" className={styles.track}>
        {/* Shown twice for a seamless loop. */}
        {[false, true].map((copy) =>
          embodiments.map(({ name, image, alt }) => (
            <li key={`${name}-${copy}`} aria-hidden={copy || undefined} className={styles.embodiment}>
              {/* Eager, since lazy images would pop in as the row slides past. */}
              <Image
                src={image}
                alt={alt}
                fill
                sizes="240px"
                loading="eager"
                fetchPriority="low"
                className="bg-cover"
              />
              <span>{name}</span>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

export default function WhatWeDo() {
  return (
    <Section
      id="what"
      index={2}
      eyebrow="WHAT WE DO"
      title={["One stack,", "*three model classes*"]}
      intro="Perception models understand the world, action models decide what to do, and Kavach decides whether the machine may do it. Each model is versioned and licensed on its own, so partners can adopt one model or the full platform."
      background={
        <>
          <ChromaCurrent className={styles.current} />
          <div aria-hidden="true" className={styles.shade} />
        </>
      }
      wide
      after={<Embodiments />}
    >
      <div className={styles.classes}>
        {classes.map(({ title, image, text, models, safety }, i) => (
          <article
            key={title}
            data-in="rise"
            className={safety ? `${styles.card} ${styles.safety}` : styles.card}
            style={delay(i + 1)}
          >
            <div className={styles.media}>
              <Image
                src={image}
                alt=""
                fill
                sizes="(max-width: 960px) 100vw, 420px"
                className="bg-cover"
              />
              <span aria-hidden="true" className={`display dust ${styles.number}`}>
                0{i + 1}
              </span>
            </div>
            <div className={styles.body}>
              <h3 className="display">{title}</h3>
              <p>{text}</p>
              <ul className={styles.models}>
                {models.map(({ name, note }) => (
                  <li key={name}>
                    <strong>{name}</strong>
                    {note && <span>{note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div data-in="rise" className={styles.deploy}>
        <p>
          <strong>Available to qualified partners.</strong> Run every model where your machine runs:
        </p>
        <ul className={styles.chips}>
          {deployments.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>

      <div className={styles.embodimentsHead}>
        <h3 data-in="rise" className="display">
          One stack, <span className="dust">eight embodiments</span>
        </h3>
        <p data-in="rise" className={styles.hint} style={delay(1)}>
          HOVER TO PAUSE
        </p>
      </div>
    </Section>
  );
}
