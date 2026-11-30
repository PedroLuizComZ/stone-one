import { sendGAEvent } from "@next/third-parties/google";

/**
 * SOS-017 R1 — every contact the site can see, and the one place that sends it.
 *
 * The event names are the ones already in GA (`whatsapp_click`, `contact_form_submit`) plus
 * `phone_click`; renaming either would break the history (R1.1, R1.2).
 */
export type ContactEvent = "whatsapp_click" | "contact_form_submit" | "phone_click";

/** Where on the page the contact happened. */
export type ContactSource =
  | "floating_button"
  | "cta_section"
  | "contact_form"
  | "contact_info";

/**
 * Parameters that are allowed to leave the browser. An allow-list rather than "everything but
 * the form fields", so a field added to the form later cannot leak into GA by accident (R1.5).
 */
export interface ContactExtras {
  project_type?: string;
  heard_from?: string;
}

export function contactEventParams(
  source: ContactSource,
  pagePath: string,
  extras: ContactExtras = {},
): Record<string, string> {
  const params: Record<string, string> = { source, page_path: pagePath };
  if (extras.project_type) params.project_type = extras.project_type;
  if (extras.heard_from) params.heard_from = extras.heard_from;
  return params;
}

/**
 * Sends the event when GA is configured and does nothing otherwise (R1.6). Never throws: an ad
 * blocker or a missing gtag must not stand between the visitor and WhatsApp or the form (E3).
 */
export function trackContact(
  event: ContactEvent,
  source: ContactSource,
  extras?: ContactExtras,
) {
  if (!process.env.NEXT_PUBLIC_GA_ID || typeof window === "undefined") return;
  try {
    sendGAEvent("event", event, contactEventParams(source, window.location.pathname, extras));
  } catch {
    // Tracking is best-effort by design.
  }
}
