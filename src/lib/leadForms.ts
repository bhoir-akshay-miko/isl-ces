/** The email each form sends: its subject, and a label for each field by name. */
export const leadForms = {
  meeting: {
    subject: "Meeting request",
    fields: {
      name: "Name",
      email: "Work email",
      company: "Company",
      role: "Role",
      day: "Preferred day",
      time: "Preferred time (Las Vegas, PT)",
      whitepaper: "Send the white paper",
      project: "What they are building",
    },
  },
  whitepaper: { subject: "White paper request", fields: { email: "Work email" } },
  updates: { subject: "Updates sign-up", fields: { email: "Work email" } },
};

export type LeadFormName = keyof typeof leadForms;
