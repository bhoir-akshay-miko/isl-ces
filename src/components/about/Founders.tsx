import Image from "next/image";
import circuit from "@/assets/images/circuit.webp";
import vein from "@/assets/images/midnight-vein.webp";
import waves from "@/assets/images/particle-waves.jpg";
import Corners from "@/components/ui/Corners";
import FounderCard from "./FounderCard";
import Section, { delay } from "./Section";
import styles from "./Founders.module.css";

// TODO: roles and bios come from public profiles; each founder should approve theirs.
// TODO: swap the initials and texture for approved portraits (square, 1200px or larger).
const founders = [
  {
    name: "Sneh Vaswani",
    initials: "SV",
    role: "CO-FOUNDER & CEO",
    texture: vein,
    bio: "Has led the company since its founding in 2015, from Miko’s first robots to the Inner Sky Labs platform. Sets the company’s direction and its bet on safety as the gate for physical AI.",
    tags: ["Leadership", "IIT Bombay"],
  },
  {
    name: "Prashant Iyengar",
    initials: "PI",
    role: "CO-FOUNDER & CTO",
    texture: circuit,
    bio: "Drives the company’s core technology and research, drawing on experience across AI, mathematics and IT. Holds patents in AI and mathematics, and an M.Tech from IIT Bombay.",
    tags: ["Technology", "Research", "IIT Bombay"],
  },
  {
    name: "Chintan Raikar",
    initials: "CR",
    role: "CO-FOUNDER & COO",
    texture: waves,
    bio: "Runs supply chain and operations. Before co-founding the company, rolled out industry-grade simulation software for some of the world’s leading automotive companies.",
    tags: ["Operations", "Supply chain", "IIT Bombay"],
  },
];

export default function Founders() {
  return (
    <Section
      id="founders"
      index={5}
      eyebrow="CO-FOUNDERS"
      title={["Three founders,", "*one question*"]}
      intro="Three IIT Bombay alumni who spent a decade putting robots next to children, and learned what it takes to earn that trust."
    >
      <div className={styles.founders}>
        {founders.map(({ name, initials, role, texture, bio, tags }, i) => (
          <FounderCard key={name} data-in="rise" className={styles.card} style={delay(i + 1)}>
            <div className={styles.portrait}>
              <Image
                src={texture}
                alt=""
                fill
                sizes="(max-width: 960px) 100vw, 700px"
                className={`bg-cover ${styles.texture}`}
              />
              <span aria-hidden="true" className={`display dust ${styles.initials}`}>
                {initials}
              </span>
              <Corners size={20} offset={12} color="var(--accent-light)" />
            </div>
            <div className={styles.body}>
              <span className={styles.role}>{role}</span>
              <h3 className="display">{name}</h3>
              <p>{bio}</p>
              <ul className={styles.tags}>
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </FounderCard>
        ))}
      </div>

      <figure data-in="rise" className={styles.quote}>
        <Corners size={16} offset={-1} />
        <blockquote className="display">
          “Every robot company will eventually have to answer one question: why should anyone trust
          this machine near a <span className="dust">person.</span>”
        </blockquote>
        <figcaption>
          <strong>Sneh Vaswani</strong>
          Co-founder &amp; CEO, Inner Sky Labs
        </figcaption>
      </figure>
    </Section>
  );
}
