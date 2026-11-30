import { describe, expect, it } from "vitest";
import en from "../messages/en.json";
import ptBR from "../messages/pt-BR.json";
import { contactEventParams } from "./analytics";
import { buildLlmsTxt, PAGE_META } from "./llms";
import { ORGANIZATION_DESCRIPTION, publicUrl, SITE_ROUTES } from "./seo";
import { FALLBACK_MESSAGE_KEY, whatsappHref, whatsappMessageKey } from "./whatsapp";

describe("SOS-017 R1 — contact event parameters", () => {
  it("carries source and page path", () => {
    expect(contactEventParams("cta_section", "/sistemas-sob-medida")).toEqual({
      source: "cta_section",
      page_path: "/sistemas-sob-medida",
    });
  });

  it("keeps the form's project type and how-they-heard", () => {
    expect(
      contactEventParams("contact_form", "/contact", {
        project_type: "projectTypeSystem",
        heard_from: "heardFromAI",
      }),
    ).toEqual({
      source: "contact_form",
      page_path: "/contact",
      project_type: "projectTypeSystem",
      heard_from: "heardFromAI",
    });
  });

  it("R1.5 — drops anything outside the allow-list, so form fields cannot leak", () => {
    const leaky = { project_type: "x", email: "a@b.com", name: "Ana", message: "oi" };
    const params = contactEventParams("contact_form", "/contact", leaky as never);
    expect(Object.keys(params).sort()).toEqual(["page_path", "project_type", "source"]);
  });
});

/** The WhatsApp namespace of a message file, typed loosely enough to index by computed key. */
const wa = (messages: unknown) => (messages as { WhatsApp: Record<string, string> }).WhatsApp;

describe("SOS-017 R6 — WhatsApp message per page", () => {
  it.each(SITE_ROUTES.map((r) => [r.path || "/", r] as const))(
    "%s has its own message in every locale it exists in",
    (_label, route) => {
      const key = whatsappMessageKey(route.path);
      expect(key).not.toBe(FALLBACK_MESSAGE_KEY);
      expect(wa(ptBR)[key]).toBeTruthy();
      if (!route.ptOnly) expect(wa(en)[key]).toBeTruthy();
    },
  );

  it("accepts both the route-table home path and the pathname", () => {
    expect(whatsappMessageKey("")).toBe(whatsappMessageKey("/"));
  });

  it("R6.2 — an unknown page falls back to the generic message", () => {
    expect(whatsappMessageKey("/nao-existe")).toBe(FALLBACK_MESSAGE_KEY);
    expect(wa(ptBR)[FALLBACK_MESSAGE_KEY]).toBeTruthy();
    expect(wa(en)[FALLBACK_MESSAGE_KEY]).toBeTruthy();
  });

  it("builds a wa.me link with the text encoded", () => {
    expect(whatsappHref("Olá & tchau")).toBe(
      "https://wa.me/5511973187541?text=Ol%C3%A1%20%26%20tchau",
    );
  });
});

describe("SOS-017 R4 — /llms.txt", () => {
  const text = buildLlmsTxt(ptBR, ORGANIZATION_DESCRIPTION);

  it.each(SITE_ROUTES.map((r) => [r.path || "/", r.path] as const))("lists %s", (_label, path) => {
    expect(text).toContain(`](${publicUrl("pt-BR", path)}):`);
  });

  it("every route has a PAGE_META entry (a new page cannot be forgotten)", () => {
    for (const { path } of SITE_ROUTES) expect(PAGE_META[path]).toBeDefined();
  });

  it("opens with the organisation description, the same one the JSON-LD carries", () => {
    expect(text.startsWith(`# Stone One\n\n> ${ORGANIZATION_DESCRIPTION}\n`)).toBe(true);
  });

  it("fails loudly when a page's copy is missing rather than printing an empty line", () => {
    expect(() => buildLlmsTxt({}, "x")).toThrow(/missing message/);
  });

  it("E4 — is plain machine text, never an /en URL", () => {
    expect(text).not.toContain("/en/");
  });
});
