import { ButtonLink } from "@/components/ui/Button";
import GrainSilk from "@/components/ui/GrainSilk";
import VaporText from "@/components/ui/VaporText";
import { site } from "@/lib/site";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <GrainSilk className={styles.silk} />
      <div data-appear className={styles.inner}>
        <div className="eyebrow">CES 2027 · LAS VEGAS · JANUARY 6–9</div>
        <h1 className={`display ${styles.title}`}>
          Physical AI
          <br />
          <VaporText>you can trust</VaporText>
        </h1>
        <p className={styles.intro}>
          Perception, action and safety models for machines that work in the real world, with Kavach
          checking every action before a machine moves. Come meet the team.
        </p>
        <div className={styles.actions}>
          <ButtonLink href="#meet">Book a meeting at CES</ButtonLink>
          <ButtonLink href="#whitepaper" variant="outline">
            Get the Kavach white paper
          </ButtonLink>
        </div>
        <div className={styles.location}>
          <div>BOOTH {site.booth}</div>
          <div>HALL {site.hall}</div>
          <div>LAS VEGAS CONVENTION CENTER</div>
        </div>
      </div>
    </section>
  );
}
