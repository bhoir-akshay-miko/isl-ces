import circuit from "@/assets/images/circuit.webp";
import { site } from "@/lib/site";
import Section from "./Section";
import Timeline from "./Timeline";
import styles from "./Story.module.css";

const events = [
  {
    date: "2015",
    title: "Founded in Mumbai",
    text: "Sneh Vaswani, Prashant Iyengar and Chintan Raikar, alumni of IIT Bombay, start the company on three pillars: robotics, AI and IoT.",
  },
  {
    date: "2017",
    title: "A platform from day one",
    text: "Pitching investors, the founders lay out the plan: launch with Miko, then take the same technology to enterprise and government.",
  },
  {
    date: "2015–25",
    title: "Miko goes global",
    text: "Miko companion robots reach children in more than 140 countries. Its safety system spends ten years deciding what a robot may say to a child, the groundwork for Kavach.",
  },
  {
    date: "Oct 2026",
    title: "Out of stealth",
    text: "Inner Sky Labs unveils its full stack of perception, action and safety models, with Kavach as the layer that has the final word before anything moves.",
  },
  {
    date: "Jan 2027",
    title: "CES 2027, Las Vegas",
    text: `We bring the platform to CES: Booth ${site.booth}, ${site.hall}, January 6–9.`,
  },
];

export default function Story() {
  return (
    <Section
      id="story"
      index={4}
      eyebrow="OUR STORY"
      title={["Ten years", "*in the making*"]}
      numbered
      backdrop={{ image: circuit, className: styles.backdrop, parallax: 0.08 }}
    >
      <Timeline className={styles.timeline}>
        {events.map(({ date, title, text }) => (
          <li key={title} data-in="rise" className={styles.event}>
            <span className={`display dust ${styles.date}`}>{date}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </Timeline>
    </Section>
  );
}
