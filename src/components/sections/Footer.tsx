import { Fragment } from "react";
import Image from "next/image";
import logo from "@/assets/images/logo.png";
import { site } from "@/lib/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Image src={logo} alt="Inner Sky Labs" sizes="120px" className={styles.logo} />
          <div className={styles.tagline}>A neuro-symbolic modular platform for physical AI.</div>
        </div>
        <div className={styles.columns}>
          <div>
            <div className={styles.label}>CONTACT</div>
            {site.emails.map((email) => (
              <div key={email}>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
            ))}
          </div>
          <div>
            <div className={styles.label}>FOLLOW</div>
            {site.social.map(({ label, href }, i) => (
              <Fragment key={label}>
                {i > 0 && " · "}
                <a href={href}>{label}</a>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.legal}>© 2026 Inner Sky Labs · innerskylabs.ai</div>
    </footer>
  );
}
