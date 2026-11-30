import { describe, expect, it } from "vitest";
import en from "./en.json";
import ptBR from "./pt-BR.json";

/**
 * SOS-015 E6 — the brandbook bans four *phrases*, not the words inside them.
 * "orçamento" on its own is a normal Portuguese noun and the pricing FAQ needs it;
 * what is banned is the CTA cliché "solicite um orçamento" and its imperative/infinitive forms.
 */
const FORBIDDEN: Record<string, RegExp[]> = {
  "pt-BR": [
    /solicit(ar|e|ação de)\s+(um\s+)?orçamento/i,
    /somos especialistas/i,
    /especialistas em/i,
    /soluções\s+(\w+\s+)?inovadoras/i,
    /transformação digital/i,
  ],
  en: [
    /request a (custom )?quote/i,
    /we are experts/i,
    /\bspecialists in\b/i,
    /\bwe specialize\b/i,
    /innovative (digital )?solutions/i,
    /digital transformation/i,
  ],
};

type Messages = { [key: string]: string | Messages };

function flatten(messages: Messages, prefix = ""): [string, string][] {
  return Object.entries(messages).flatMap(([key, value]) =>
    typeof value === "string"
      ? [[prefix + key, value] as [string, string]]
      : flatten(value, `${prefix}${key}.`),
  );
}

describe.each([
  ["pt-BR", ptBR as Messages],
  ["en", en as Messages],
])("%s copy", (locale, messages) => {
  const entries = flatten(messages);

  it("should not ship a single phrase the brandbook forbids", () => {
    const offenders = entries
      .filter(([, text]) =>
        FORBIDDEN[locale]!.some((pattern) => pattern.test(text)),
      )
      .map(([key, text]) => `${key}: ${text}`);

    expect(offenders).toEqual([]);
  });
});

describe("the forbidden-phrase patterns themselves", () => {
  it("should leave the bare noun 'orçamento' alone, so the pricing FAQ can be written", () => {
    const allowed = [
      "O orçamento sai depois da primeira conversa.",
      "Quanto custa? Depende do escopo — o orçamento é fechado por projeto.",
      "Monte um orçamento com a gente.",
      // R5.5: offering a person is not claiming the company is a specialist.
      "Fale com um especialista",
    ];

    for (const sentence of allowed) {
      expect(
        FORBIDDEN["pt-BR"]!.some((pattern) => pattern.test(sentence)),
      ).toBe(false);
    }
  });

  it("should catch the CTA cliché in every form it is written", () => {
    const banned = [
      "Solicitar Orçamento",
      "solicite um orçamento",
      "Solicite orçamento sem compromisso",
    ];

    for (const sentence of banned) {
      expect(
        FORBIDDEN["pt-BR"]!.some((pattern) => pattern.test(sentence)),
      ).toBe(true);
    }
  });
});
