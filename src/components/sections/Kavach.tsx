import Image from "next/image";
import hands from "@/assets/images/robot-human-hands.jpg";
import { ButtonLink } from "@/components/ui/Button";
import Corners from "@/components/ui/Corners";
import VaporText from "@/components/ui/VaporText";
import styles from "./Kavach.module.css";

const checks = ["Force", "Speed", "Reach", "Workspace"];

export default function Kavach() {
  return (
    <section id="kavach" className={styles.kavach}>
      <div className={styles.inner}>
        <div data-reveal className={styles.media}>
          <Corners size={36} weight={3} color="var(--accent-light)" />
          <Image
            src={hands}
            alt="A robot hand and a human hand reaching toward a point of teal light"
            sizes="(max-width: 1000px) 100vw, 640px"
            className={styles.image}
          />
        </div>
        <div className={styles.copy}>
          <div data-reveal className="eyebrow">KAVACH · OUR SAFETY MODEL</div>
          <h2 data-reveal="fade" className="display section-title">
            If an action is unsafe, <VaporText>it never happens</VaporText>
          </h2>
          <p data-reveal className="lead">
            Kavach sits between the model and the motors. It verifies every planned action in real
            time, so a robot never executes something unsafe. Kavach is Sanskrit for armour.
          </p>
          <ul className={styles.checks}>
            {checks.map((check) => (
              <li data-reveal key={check}>
                <Corners size={10} color="var(--accent-light)" diagonal />
                <div className="display dust">{check}</div>
              </li>
            ))}
          </ul>
          <p data-reveal className={styles.detail}>
            Every action is checked against operator-defined limits for force, speed, reach and
            workspace, at control-loop latency.
          </p>
          <ButtonLink data-reveal href="#whitepaper" variant="outline" className={styles.cta}>
            Get the Kavach white paper
          </ButtonLink>
          <p data-reveal className="fine-print">Free download, launching at CES on January 6.</p>
        </div>
      </div>
    </section>
  );
}
