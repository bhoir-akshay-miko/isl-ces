import arc from "@/assets/images/arc-glow.webp";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";
import Backdrop from "./Backdrop";
import { delay, Lines } from "./Section";
import shared from "./shared.module.css";
import styles from "./Closing.module.css";

export default function Closing() {
  return (
    <section aria-labelledby="closing-title" className={styles.closing}>
      <Backdrop image={arc} className={styles.backdrop} />
      <div className={shared.wrap}>
        <div data-in="rise" className={`eyebrow ${styles.eyebrow}`}>
          MEET US AT CES 2027 · BOOTH {site.booth}
        </div>
        <h2 id="closing-title" className={`display ${styles.title}`}>
          <Lines lines={["Every robot will need", "a reason to be *trusted*"]} />
        </h2>
        <div data-in="rise" className={`${shared.actions} ${styles.actions}`} style={delay(3)}>
          <ButtonLink href="/#meet">Book a meeting at CES&nbsp;→</ButtonLink>
          <ButtonLink href="/#whitepaper" variant="outline">
            Get the Kavach white paper
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
