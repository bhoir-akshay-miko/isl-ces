import radar from "@/assets/images/radar.webp";
import Corners from "@/components/ui/Corners";
import Section, { delay } from "./Section";
import styles from "./Where.module.css";

const offices = [
  { place: "Mumbai", label: "HEADQUARTERS · INDIA" },
  { place: "United States", label: "OFFICE" },
  { place: "United Kingdom", label: "OFFICE" },
];

// TODO: check this list against the current approved investors.
const backers = ["Chiratae Ventures", "IvyCap Ventures", "YourNest Venture Capital", "360 ONE"];

export default function Where() {
  return (
    <Section
      id="where"
      index={6}
      eyebrow="WHERE WE ARE"
      title={["Built in Mumbai,", "*working worldwide*"]}
      backdrop={{ image: radar, className: styles.backdrop, parallax: 0.08 }}
    >
      <div className={styles.offices}>
        {offices.map(({ place, label }, i) => (
          <div key={place} data-in="rise" className={styles.office} style={delay(i + 1)}>
            <Corners size={14} offset={-1} />
            <span aria-hidden="true" className={styles.pin} />
            <h3 className="display">{place}</h3>
            <span className={styles.tag}>{label}</span>
          </div>
        ))}
      </div>
      <div data-in="rise" className={styles.backers}>
        <span className="eyebrow">BACKED BY</span>
        <ul>
          {backers.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
