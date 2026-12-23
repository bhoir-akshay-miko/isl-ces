import VaporText from "@/components/ui/VaporText";
import UpdatesForm from "./UpdatesForm";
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
            News, white papers and new release announcements, straight in your inbox.
          </p>
        </div>
        <UpdatesForm />
      </div>
    </section>
  );
}
