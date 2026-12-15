import { SubmitButton } from "@/components/ui/Button";
import field from "@/components/ui/Field.module.css";
import LeadForm from "@/components/ui/LeadForm";
import VaporText from "@/components/ui/VaporText";
import styles from "./Updates.module.css";

export default function Updates() {
  return (
    <section id="updates" className={styles.updates}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <div data-reveal className="eyebrow">STAY IN THE LOOP</div>
          <h2 data-reveal="fade" className="display section-title">
            Sign up <VaporText>for updates</VaporText>
          </h2>
          <p data-reveal className={`lead ${styles.text}`}>
            News from CES, the Kavach white paper launch and new models, straight to your inbox.
            Unsubscribe any time.
          </p>
        </div>
        <LeadForm data-reveal className={styles.form} aria-label="Sign up for updates">
          <label htmlFor="updates-email" className={field.label}>
            WORK EMAIL
          </label>
          <div className={styles.row}>
            <input
              id="updates-email"
              type="email"
              name="email"
              placeholder="you@company.com"
              autoComplete="email"
              className={`${field.control} ${field.inline}`}
            />
            <SubmitButton>Sign up</SubmitButton>
          </div>
        </LeadForm>
      </div>
    </section>
  );
}
