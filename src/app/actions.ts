"use server";

import { confirmationEmails } from "@/lib/confirmationEmails";
import { leadForms, type LeadFormName } from "@/lib/leadForms";

const MAX_LENGTH = 5000;

type Email = {
  from: string;
  to: string[];
  reply_to: string | string[];
  subject: string;
  text: string;
  html?: string;
};

/** Sends one email through Resend and returns whether it was accepted. */
async function send(key: string, email: Email, what: string): Promise<boolean> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(email),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`${what} not sent: Resend answered ${response.status}`, await response.text());
    }
    return response.ok;
  } catch (error) {
    console.error(`${what} not sent:`, error);
    return false;
  }
}

/**
 * Emails a submitted form to LEADS_TO_EMAIL through Resend, then sends the
 * person who submitted it the matching confirmation email; see .env.example.
 * Returns whether the team's email was accepted: a confirmation that fails is
 * only logged, since the request itself got through. Anyone can call this, so
 * nothing in the arguments is trusted.
 */
export async function submitLead(form: LeadFormName, data: FormData): Promise<boolean> {
  if (!Object.hasOwn(leadForms, form) || !(data instanceof FormData)) return false;
  const { subject, fields } = leadForms[form];

  const value = (name: string) => {
    const entry = data.get(name);
    return typeof entry === "string" ? entry.trim().slice(0, MAX_LENGTH) : "";
  };
  const email = value("email");
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+$/.test(email)) return false;

  const { RESEND_API_KEY: key, LEADS_TO_EMAIL, LEADS_FROM_EMAIL } = process.env;
  const team = (LEADS_TO_EMAIL ?? "").split(",").map((address) => address.trim()).filter(Boolean);
  if (!key || team.length === 0) {
    console.error("Form not sent: set RESEND_API_KEY and LEADS_TO_EMAIL (see .env.example).");
    return false;
  }
  const from = LEADS_FROM_EMAIL || "Inner Sky Labs <onboarding@resend.dev>";

  const sent = await send(
    key,
    {
      from,
      to: team,
      reply_to: email,
      subject: `${subject}: ${email}`,
      text: Object.entries(fields)
        .map(([name, label]) => `${label}: ${value(name) || "-"}`)
        .join("\n"),
    },
    "Form",
  );
  // Only confirm a request the team has received, so a retry after a failure
  // does not send the visitor a second confirmation.
  if (!sent) return false;

  for (const confirmation of confirmationEmails(form, value, team[0])) {
    await send(
      key,
      { from, to: [email], reply_to: team, ...confirmation },
      `Confirmation "${confirmation.subject}"`,
    );
  }
  return true;
}
