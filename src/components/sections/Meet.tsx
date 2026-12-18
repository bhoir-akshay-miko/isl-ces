import Corners from "@/components/ui/Corners";
import VaporText from "@/components/ui/VaporText";
import Watercolor from "@/components/ui/Watercolor";
import MeetingForm from "./MeetingForm";
import styles from "./Meet.module.css";

const topics = [
  "License a perception, action or safety model",
  "Add Kavach to the machine you already ship",
  "Scope a pilot with our engineers",
];

export default function Meet() {
  return (
    <section id="meet" className={styles.meet}>
      <Watercolor />
      <div className={styles.overlay} />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <div data-reveal className="eyebrow">MEET US IN LAS VEGAS</div>
          <h2 data-reveal="fade" className="display section-title">
            Book time <VaporText>with the team</VaporText>
          </h2>
          <p data-reveal className="lead">
            Building a robot, vehicle or smart camera? Book 30 minutes at our booth to talk about
            your pilot.
          </p>
          <ul className={styles.topics}>
            {topics.map((topic) => (
              <li data-reveal key={topic}>→ {topic}</li>
            ))}
          </ul>
        </div>
        <div data-reveal className={styles.panel}>
          <Corners size={24} />
          <MeetingForm />
        </div>
      </div>
    </section>
  );
}
