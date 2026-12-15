import { SubmitButton } from "@/components/ui/Button";
import Corners from "@/components/ui/Corners";
import { SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import LeadForm from "@/components/ui/LeadForm";
import VaporText from "@/components/ui/VaporText";
import Watercolor from "@/components/ui/Watercolor";
import styles from "./Meet.module.css";

const topics = [
  "License a perception, action or safety model",
  "Add Kavach to the machine you already ship",
  "Scope a pilot with our engineers",
];

const days = [
  "Wednesday, January 6",
  "Thursday, January 7",
  "Friday, January 8",
  "Saturday, January 9",
];

const times = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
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
        <LeadForm data-reveal className={styles.form} aria-label="Request a meeting">
          <Corners size={24} />
          <div className={styles.row}>
            <TextField label="NAME" name="name" autoComplete="name" />
            <TextField label="WORK EMAIL" name="email" type="email" autoComplete="email" />
            <TextField label="COMPANY" name="company" autoComplete="organization" />
            <TextField label="ROLE" name="role" autoComplete="organization-title" />
          </div>
          <div className={styles.row}>
            <SelectField label="PREFERRED DAY" name="day" options={days} />
            <SelectField label="PREFERRED TIME (LAS VEGAS, PT)" name="time" options={times} />
          </div>
          <TextAreaField label="WHAT ARE YOU BUILDING?" name="project" />
          <label className={styles.checkbox}>
            <input type="checkbox" name="whitepaper" defaultChecked />
            Send me the Kavach white paper when it launches
          </label>
          <SubmitButton>Request a meeting</SubmitButton>
        </LeadForm>
      </div>
    </section>
  );
}
