"use client";

import type { ComponentProps } from "react";

/**
 * Wraps every form on the page.
 * TODO: no backend is connected yet, so submissions are not sent anywhere.
 * Post `new FormData(event.currentTarget)` to your API or CRM here and show
 * the visitor a confirmation.
 */
export default function LeadForm(props: Omit<ComponentProps<"form">, "onSubmit">) {
  return <form {...props} onSubmit={(event) => event.preventDefault()} />;
}
