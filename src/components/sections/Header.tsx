import Image from "next/image";
import logo from "@/assets/images/logo.png";
import { ButtonLink } from "@/components/ui/Button";
import NavMenu from "@/components/ui/NavMenu";
import styles from "./Header.module.css";

const links = [
  { href: "#booth", label: "Meet the Team" },
  { href: "#platform", label: "Platform" },
  // { href: "#kavach", label: "Kavach" },
  { href: "#whitepaper", label: "White Paper" },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <a href="#top" aria-label="Inner Sky Labs home">
            <Image
              src={logo}
              alt="Inner Sky Labs"
              sizes="120px"
              loading="eager"
              className={styles.logo}
            />
          </a>
          <span className={styles.event}>CES 2027</span>
        </div>
        <NavMenu>
          {links.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <ButtonLink href="#meet" className={styles.cta}>
            Book a meeting
          </ButtonLink>
        </NavMenu>
      </div>
    </header>
  );
}
