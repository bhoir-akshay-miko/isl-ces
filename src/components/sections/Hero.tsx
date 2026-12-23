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
          A neuro-symbolic modular platform for physical AI. Machines that act, and a layer that decides whether they may.
        </p>
        <div className={styles.actions}>
          <ButtonLink href="#meet">Book a meeting at CES</ButtonLink>
          <ButtonLink href="#whitepaper" variant="outline">
            Get the white paper
          </ButtonLink>
        </div>
        <div className={styles.location}>
          <div>BOOTH {site.booth}</div>
          <div>{site.hall}</div>
          <div>LAS VEGAS CONVENTION CENTER</div>
        </div>
      </div>
    </section>
  );
}
