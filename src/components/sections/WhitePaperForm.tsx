"use client";

import { useState } from "react";
import { SubmitButton } from "@/components/ui/Button";
import Confirmation from "@/components/ui/Confirmation";
import field from "@/components/ui/Field.module.css";
import LeadForm from "@/components/ui/LeadForm";
import { site } from "@/lib/site";
import styles from "./WhitePaper.module.css";

/** The white paper request form, replaced by a confirmation once it is submitted. */
export default function WhitePaperForm() {
  const [email, setEmail] = useState<string | null>(null);

  if (email !== null) {
    const address = <span className={styles.email}>{email}</span>;
    return site.whitePaperLaunched ? (
      <Confirmation boxed title="Check your inbox.">
        <p className="lead">The white paper is on its way to {address}.</p>
      </Confirmation>
    ) : (
      <Confirmation boxed title="You’re on the list.">
        <p className="lead">
          We’ll send <cite>Deploying Physical AI: A Field Guide for Business Leaders</cite> to{" "}
          {address} on January 6, the day it launches at CES 2027.
        </p>
      </Confirmation>
    );
  }

  return (
    <>
      <LeadForm
        form="whitepaper"
        data-reveal
        className={styles.form}
        aria-label="Get the Kavach white paper"
        onSubmitted={(data) => setEmail(String(data.get("email")))}
      >
        <input
          type="email"
          name="email"
          aria-label="Work email"
          placeholder="Work email"
          autoComplete="email"
          required
          className={`${field.control} ${field.inline}`}
        />
        <SubmitButton>Send me the white paper</SubmitButton>
      </LeadForm>
      <p data-reveal className="fine-print">Free. Launching at CES on January 6, 2027.</p>
    </>
  );
}
