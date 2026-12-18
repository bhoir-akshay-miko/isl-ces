"use client";

import { useState } from "react";
import { SubmitButton } from "@/components/ui/Button";
import Confirmation from "@/components/ui/Confirmation";
import field from "@/components/ui/Field.module.css";
import LeadForm from "@/components/ui/LeadForm";
import styles from "./Updates.module.css";

/** The updates sign-up form, replaced by a confirmation once it is submitted. */
export default function UpdatesForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className={styles.form}>
        <Confirmation boxed title="Thanks for signing up.">
          <p className="lead">
            We’ll send you news on Inner Sky Labs and physical AI. No spam, and you can unsubscribe
            anytime.
          </p>
        </Confirmation>
      </div>
    );
  }

  return (
    <LeadForm
      form="updates"
      data-reveal
      className={styles.form}
      aria-label="Sign up for updates"
      onSubmitted={() => setSubmitted(true)}
    >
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
          required
          className={`${field.control} ${field.inline}`}
        />
        <SubmitButton>Sign up</SubmitButton>
      </div>
    </LeadForm>
  );
}
