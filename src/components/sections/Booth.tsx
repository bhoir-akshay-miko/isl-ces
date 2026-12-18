import Image, { type StaticImageData } from "next/image";
import rock from "@/assets/images/rock.jpg";
import chip from "@/assets/images/chip.jpg";
import marble from "@/assets/images/teal-marble.jpg";
import machines from "@/assets/images/machines.jpg";
import { ButtonLink } from "@/components/ui/Button";
import Corners from "@/components/ui/Corners";
import VaporText from "@/components/ui/VaporText";
import { site } from "@/lib/site";
import styles from "./Booth.module.css";

const stats = [
  { value: "500K", label: "ROBOTS DEPLOYED" },
  { value: "140+", label: "COUNTRIES" },
  { value: "10 yrs", label: "SHIPPING ROBOTS TO CHILDREN" },
  { value: "8", label: "EMBODIMENTS SUPPORTED" },
];

type Reason = {
  image: StaticImageData;
  alt: string;
  title: string;
  text: string;
  /** CSS object-position for the image. */
  position?: string;
  /** Overlay the Inner Sky Labs emblem on the image. */
  emblem?: boolean;
};

const reasons: Reason[] = [
  {
    image: chip,
    alt: "",
    title: "Kavach, up close",
    text: "See the safety model that checks force, speed, reach and workspace before a machine moves, and why safety has to be a model, not a policy.",
  },
  {
    image: marble,
    alt: "",
    emblem: true,
    title: "Meet the founders",
    text: "Sit down with Sneh Vaswani and the team who spent a decade putting robots next to children, and hear what it taught them.",
  },
  {
    image: machines,
    alt: "A car, a quadruped and a humanoid robot",
    position: "center 60%",
    title: "Bring your machine",
    text: "Building a robot, vehicle or smart camera? Bring your use case and leave with a plan for a pilot.",
  },
];

export default function Booth() {
  return (
    <section id="booth" className={styles.booth}>
      {/* <Image src={rock} alt="" fill sizes="100vw" className={`bg-cover ${styles.background}`} /> */}
      <div className={styles.overlay} />
      <div className={styles.inner}>
        <div className={styles.intro}>
          <div className={styles.copy}>
            <div data-reveal className={`${styles.label} accent`}>FROM THE CREATORS OF MIKO · CES 2027</div>
            <h2 data-reveal="fade" className={`display ${styles.title}`}>
              Machines that live safely <VaporText>among people</VaporText>
            </h2>
            <p data-reveal className={styles.text}>
              Inner Sky Labs builds the perception, action and safety models behind physical AI. Our
              safety layer, Kavach, checks every action before it reaches a motor. These models
              aren’t in a lab: they come from a decade of shipping robots to children and into
              industry.
            </p>
            <div data-reveal className={styles.tagline}>
              <span className={styles.rule} />
              <span className="display">The intelligence to act. The judgment to stop.</span>
            </div>
          </div>
          <div className={styles.stats}>
            {stats.map(({ value, label }) => (
              <div data-reveal key={label} className={styles.stat}>
                <Corners size={14} offset={-1} />
                <div className={`display dust ${styles.statValue}`}>{value}</div>
                <div className={styles.statLabel}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.reasons}>
          <div className={styles.reasonsHead}>
            <h3 data-reveal="fade" className={`display ${styles.reasonsTitle}`}>
              Three reasons <VaporText>to stop by</VaporText>
            </h3>
            <div data-reveal className={styles.label}>
              {/* {site.hall} · BOOTH {site.booth} ·*/} JAN 6–9 
            </div>
          </div>
          <div className={styles.cards}>
            {reasons.map(({ image, alt, emblem, position, title, text }, i) => (
              <article data-reveal key={title} className={styles.card}>
                <div className={styles.cardMedia}>
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 700px) 100vw, 640px"
                    className="bg-cover"
                    style={{ objectPosition: position }}
                  />
                  {emblem && <div aria-hidden="true" className={styles.emblem} />}
                  <div className={styles.cardFade} />
                  <span className={`display dust ${styles.cardNumber}`}>0{i + 1}</span>
                </div>
                <div className={styles.cardBody}>
                  <h3 className={`display ${styles.cardTitle}`}>{title}</h3>
                  <p className={styles.cardText}>{text}</p>
                </div>
              </article>
            ))}
          </div>
          <div data-reveal className={styles.banner}>
            <Corners size={16} offset={-1} color="var(--accent-light)" />
            <div className={styles.bannerText}>
              Slots are 30 minutes and go fast. <span>Reserve yours before you fly to Vegas.</span>
            </div>
            <ButtonLink href="#meet" className={styles.bannerCta}>
              Book a meeting →
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
