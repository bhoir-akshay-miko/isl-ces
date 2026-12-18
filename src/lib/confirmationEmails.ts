import { meetingRequestHtml } from "@/emails/meetingRequest";
import { updatesWelcomeHtml } from "@/emails/updatesWelcome";
import { whitePaperHtml } from "@/emails/whitePaper";
import type { LeadFormName } from "@/lib/leadForms";
import { site } from "@/lib/site";

/** An email to send to the person who filled in a form. */
export type ConfirmationEmail = { subject: string; html: string; text: string };

type Links = { booking: string; unsubscribe: string; whitePaper: string | null };

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Replaces each {name} in the template with its value, escaped; unknown names are left alone. */
function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.hasOwn(values, name) ? escapeHtml(values[name]) : match,
  );
}

/**
 * The links the emails point to. `team` is where replies and unsubscribe
 * requests go when UNSUBSCRIBE_URL is not set.
 */
function links(team: string): Links {
  const siteUrl = (process.env.SITE_URL || "https://innerskylabs.ai").replace(/\/+$/, "");
  const whitePaper = process.env.WHITE_PAPER_URL?.trim() || null;
  if (site.whitePaperLaunched && !whitePaper) {
    console.error("White paper not emailed: set WHITE_PAPER_URL (see .env.example).");
  }
  return {
    booking: `${siteUrl}/#meet`,
    unsubscribe:
      process.env.UNSUBSCRIBE_URL?.trim() ||
      `mailto:${team}?subject=${encodeURIComponent("Unsubscribe")}`,
    whitePaper: site.whitePaperLaunched ? whitePaper : null,
  };
}

function whitePaperEmail({ whitePaper, booking, unsubscribe }: Links): ConfirmationEmail | null {
  if (!whitePaper) return null;
  return {
    subject: "Your Inner Sky Labs white paper",
    html: fill(whitePaperHtml, { link: whitePaper, booking_link: booking, unsubscribe_link: unsubscribe }),
    text: [
      "Hi,",
      "",
      "Thanks for your interest in Inner Sky Labs.",
      "",
      `Download the white paper: ${whitePaper}`,
      "",
      "What's inside:",
      "01  Why do physical AI projects never get past the pilot?",
      "02  5 steps from the pilot to production.",
      "03  Checklist: is your business ready to deploy physical AI?",
      "04  20 questions to ask before you deploy physical AI in your business.",
      "05  Why safety has to be a model, not a policy.",
      "06  How to choose your physical AI partner.",
      "",
      `At CES 2027? Come see us at Booth ${site.booth}, ${site.hall}, January 6–9, or book 30 minutes with the team: ${booking}`,
      "",
      "The Inner Sky Labs team",
      "innerskylabs.ai",
      "",
      `You're receiving this email because you requested the Inner Sky Labs white paper. Unsubscribe: ${unsubscribe}`,
    ].join("\n"),
  };
}

function updatesEmail({ booking, unsubscribe }: Links): ConfirmationEmail {
  return {
    subject: "You're on the list · Inner Sky Labs",
    html: fill(updatesWelcomeHtml, { booking_link: booking, unsubscribe_link: unsubscribe }),
    text: [
      "Hi,",
      "",
      "Thanks for signing up. You'll hear from us when we have something worth sharing:",
      "- Product news",
      "- Research on physical AI safety",
      "- Where to find us next",
      "",
      "First up: CES 2027, Las Vegas, January 6–9.",
      `Booth: ${site.booth}`,
      "Date: January 6–9, 2027",
      `Location: ${site.hall}, 201 Sands Avenue, Las Vegas, NV 89169`,
      "",
      `Book time with the team: ${booking}`,
      "",
      "The Inner Sky Labs team",
      "innerskylabs.ai",
      "",
      `You're receiving this because you signed up at innerskylabs.ai. Unsubscribe: ${unsubscribe}`,
    ].join("\n"),
  };
}

function meetingEmail(value: (name: string) => string): ConfirmationEmail {
  const firstName = value("name").split(/\s+/)[0] || "there";
  const day = value("day") || "Flexible";
  const time = value("time") || "Flexible";
  return {
    subject: "Your CES 2027 meeting request is in",
    html: fill(meetingRequestHtml, { first_name: firstName, day, time }),
    text: [
      `Hi ${firstName},`,
      "",
      "Thanks for requesting time with the Inner Sky Labs team at CES 2027. Here's what you asked for:",
      "",
      `Day:   ${day}`,
      `Time:  ${time} (Las Vegas time)`,
      `Where: Booth ${site.booth}, ${site.hall}, 201 Sands Avenue, Las Vegas, NV 89169`,
      "",
      "We'll confirm your slot within one business day. Meetings are 30 minutes, and you're welcome to bring:",
      "- Your use case",
      "- Your robot specs",
      "- Your questions",
      "",
      "If you need to change the time, reply to this email.",
      "",
      "See you in Vegas,",
      "The Inner Sky Labs team",
      "innerskylabs.ai",
    ].join("\n"),
  };
}

/**
 * The emails to send whoever submitted `form`, in order. `value` reads a
 * submitted field, already trimmed. The white paper is only sent once
 * site.whitePaperLaunched is true and WHITE_PAPER_URL is set.
 */
export function confirmationEmails(
  form: LeadFormName,
  value: (name: string) => string,
  team: string,
): ConfirmationEmail[] {
  const l = links(team);
  const emails: (ConfirmationEmail | null)[] =
    form === "meeting"
      ? [meetingEmail(value), value("whitepaper") ? whitePaperEmail(l) : null]
      : form === "whitepaper"
        ? [whitePaperEmail(l)]
        : [updatesEmail(l)];
  return emails.filter((email) => email !== null);
}
