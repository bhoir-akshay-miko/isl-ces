import Image from "next/image";
import Link from "next/link";
import glow from "@/assets/images/horizon-glow.jpg";
import { ButtonLink } from "@/components/ui/Button";
import GrainMass from "@/components/ui/GrainMass";
import { delay, Lines } from "./Section";
import shared from "./shared.module.css";
import styles from "./AboutHero.module.css";

export default function AboutHero() {
  return (
    <section className={styles.hero}>
      <Image src={glow} alt="" sizes="135vw" className={styles.glow} />
      <GrainMass />
      <div className={styles.shade} />
      <div className={`${shared.wrap} ${styles.inner}`}>
        <div data-in="rise" className="eyebrow" style={delay(2)}>
          ABOUT INNER SKY LABS
        </div>
        <h1 className={`display ${styles.title}`}>
          <Lines from={3} lines={["Machines that live", "safely *among*", "*people*"]} />
        </h1>
        <p data-in="rise" className={`lead ${styles.intro}`} style={delay(7)}>
          We build the perception, action and safety models behind physical AI, with Kavach checking
          every action before a machine moves.
        </p>
        <div data-in="rise" className={shared.actions} style={delay(8)}>
          <ButtonLink href="#founders">Meet the founders&nbsp;→</ButtonLink>
          <ButtonLink href="#mission" variant="outline">
            Our mission
          </ButtonLink>
        </div>
      </div>
      <Link href="#who" aria-label="Scroll to Who we are" className={styles.cue} />
    </section>
  );
}
