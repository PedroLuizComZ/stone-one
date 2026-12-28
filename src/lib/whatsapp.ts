/**
 * SOS-017 R6 — the prefilled WhatsApp text names the page it was opened from, so a conversation
 * says where it started. GA sees the click, never the conversation; the owner sees the
 * conversation, never the click. The text is the one thing both share.
 *
 * Kept free of next-intl and React so the route test can import it (same rule as `seo.ts`).
 */
export const WHATSAPP_NUMBER = "5511973187541";

/** Message key in the `WhatsApp` namespace for each page; anything else gets `message` (R6.2). */
const MESSAGE_BY_PATH: Record<string, string> = {
  "/": "messageHome",
  "/about": "messageAbout",
  "/contact": "messageContact",
  "/sistemas-sob-medida": "messageSistemas",
  "/integracao-de-sistemas": "messageIntegracao",
  "/desenvolvimento-de-software-campinas": "messageCampinas",
  "/desenvolvimento-de-software-sao-paulo": "messageSaoPaulo",
};

export const FALLBACK_MESSAGE_KEY = "message";

/**
 * `path` is next-intl's unprefixed pathname ("/", "/about"…). The home page's route-table path is
 * "" while the pathname is "/", so both are accepted.
 */
export function whatsappMessageKey(path: string): string {
  return MESSAGE_BY_PATH[path === "" ? "/" : path] ?? FALLBACK_MESSAGE_KEY;
}

export function whatsappHref(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
