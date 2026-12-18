"use client";

import { useState, useTransition, type ComponentProps, type SubmitEvent } from "react";
import { submitLead } from "@/app/actions";
import type { LeadFormName } from "@/lib/leadForms";
import styles from "./LeadForm.module.css";

type Props = Omit<ComponentProps<"form">, "onSubmit"> & {
  /** Which form this is, so the email says so. */
  form: LeadFormName;
  /** Called with the form's values once they have been sent. */
  onSubmitted: (data: FormData) => void;
};

/**
 * Wraps every form on the page: emails what was entered and, if that fails,
 * says so and keeps the values for another try.
 */
export default function LeadForm({ form, onSubmitted, children, ...props }: Props) {
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // Not the `action` prop, which would clear the fields when sending fails.
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    setFailed(false);
    startTransition(async () => {
      const sent = await submitLead(form, data).catch(() => false);
      startTransition(() => (sent ? onSubmitted(data) : setFailed(true)));
    });
  }

  return (
    <form {...props} aria-busy={pending} onSubmit={handleSubmit}>
      {children}
      {failed && (
        <p role="alert" className={styles.error}>
          Something went wrong and your details weren’t sent. Please try again.
        </p>
      )}
    </form>
  );
}
