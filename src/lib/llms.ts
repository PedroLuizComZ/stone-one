import { publicUrl, SITE_ROUTES } from "./seo";
import { WHATSAPP_NUMBER } from "./whatsapp";

/**
 * SOS-017 R4 — `/llms.txt`, a summary written for machines (llmstxt.org).
 *
 * Recorded honestly (R4.4): no major assistant has confirmed it reads this file. It exists because
 * it costs nothing once derived from the route table; if it ever needs hand maintenance, drop it.
 */

type Messages = Record<string, unknown>;

/**
 * Where each page's title and description live in the Portuguese message file. Every route in
 * SITE_ROUTES must have an entry — the test fails otherwise, which is how a page added later
 * reaches this file without anyone remembering it (R4.2).
 */
export const PAGE_META: Record<string, { title: string; description: string }> = {
  "": { title: "Metadata.defaultTitle", description: "Metadata.description" },
  "/about": { title: "Metadata.about.title", description: "Metadata.about.description" },
  "/contact": { title: "Metadata.contact.title", description: "Metadata.contact.description" },
  "/sistemas-sob-medida": {
    title: "SistemasSobMedida.metaTitle",
    description: "SistemasSobMedida.metaDescription",
  },
  "/integracao-de-sistemas": {
    title: "IntegracaoDeSistemas.metaTitle",
    description: "IntegracaoDeSistemas.metaDescription",
  },
  "/desenvolvimento-de-software-campinas": {
    title: "SoftwareCampinas.metaTitle",
    description: "SoftwareCampinas.metaDescription",
  },
  "/desenvolvimento-de-software-sao-paulo": {
    title: "SoftwareSaoPaulo.metaTitle",
    description: "SoftwareSaoPaulo.metaDescription",
  },
};

function lookup(messages: Messages, dotted: string): string {
  const value = dotted
    .split(".")
    .reduce<unknown>((node, key) => (node as Messages | undefined)?.[key], messages);
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`llms.txt: missing message "${dotted}"`);
  }
  return value;
}

/**
 * R4.3 — no claim here that the site does not already make: the summary is the organisation
 * description from the JSON-LD, and every page line is that page's own meta description.
 */
export function buildLlmsTxt(messages: Messages, summary: string): string {
  const pages = SITE_ROUTES.map(({ path }) => {
    const meta = PAGE_META[path];
    if (!meta) throw new Error(`llms.txt: no PAGE_META entry for route "${path}"`);
    const url = publicUrl("pt-BR", path);
    return `- [${lookup(messages, meta.title)}](${url}): ${lookup(messages, meta.description)}`;
  });

  return [
    "# Stone One",
    "",
    `> ${summary}`,
    "",
    "## Páginas",
    "",
    ...pages,
    "",
    "## Contato",
    "",
    `- [WhatsApp](https://wa.me/${WHATSAPP_NUMBER})`,
    `- [Formulário de contato](${publicUrl("pt-BR", "/contact")})`,
    "",
  ].join("\n");
}
