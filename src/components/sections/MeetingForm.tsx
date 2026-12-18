"use client";

import { useState } from "react";
import { SubmitButton } from "@/components/ui/Button";
import Confirmation from "@/components/ui/Confirmation";
import { SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import LeadForm from "@/components/ui/LeadForm";
import { site } from "@/lib/site";
import styles from "./Meet.module.css";

const days = [
  "Wednesday, January 6",
  "Thursday, January 7",
  "Friday, January 8",
  "Saturday, January 9",
];

const times = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
];

type Request = { firstName: string; day: string; time: string };

/** The meeting request form, replaced by a confirmation once it is submitted. */
export default function MeetingForm() {
  const [request, setRequest] = useState<Request | null>(null);

  function handleSubmitted(data: FormData) {
    const [firstName] = String(data.get("name")).trim().split(/\s+/);
    setRequest({ firstName, day: String(data.get("day")), time: String(data.get("time")) });
  }

  if (request) {
    const { firstName, day, time } = request;
    return (
      <Confirmation title="Request received.">
        <p className="lead">
          Thanks{firstName && `, ${firstName}`}. We’ve got your request for {day} at {time} (Las
          Vegas time). Our team will confirm your slot by email within one business day.
        </p>
        <p className={styles.confirmationEvent}>
          Booth {site.booth} · {site.hall} · January 6–9, 2027
        </p>
      </Confirmation>
    );
  }

  return (
    <LeadForm
      form="meeting"
      className={styles.form}
      aria-label="Request a meeting"
      onSubmitted={handleSubmitted}
    >
      <div className={styles.row}>
        <TextField label="NAME" name="name" autoComplete="name" required />
        <TextField label="WORK EMAIL" name="email" type="email" autoComplete="email" required />
        <TextField label="COMPANY" name="company" autoComplete="organization" />
        <TextField label="ROLE" name="role" autoComplete="organization-title" />
      </div>
      <div className={styles.row}>
        <SelectField label="PREFERRED DAY" name="day" options={days} />
        <SelectField label="PREFERRED TIME (LAS VEGAS, PT)" name="time" options={times} />
      </div>
      <TextAreaField label="WHAT ARE YOU BUILDING?" name="project" />
      <label className={styles.checkbox}>
        <input type="checkbox" name="whitepaper" value="Yes" defaultChecked />
        Send me the Kavach white paper when it launches
      </label>
      <SubmitButton>Request a meeting</SubmitButton>
    </LeadForm>
  );
}
