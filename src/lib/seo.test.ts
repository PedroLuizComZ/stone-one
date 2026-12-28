import { describe, expect, it } from "vitest";
import {
  isLinkableIn,
  isPtOnly,
  localizedPathnames,
  ogLocale,
  pageAlternates,
  publicUrl,
  SITE_ROUTES,
} from "./seo";

/**
 * SOS-015 T1 — the regression guard, written before anything touches this module.
 *
 * It snapshots `pageAlternates` and not `generateMetadata`: the latter calls `getTranslations`,
 * which resolves its config through the `next-intl/config` alias that createNextIntlPlugin builds,
 * and that alias does not exist outside Next. Alternates are also what this spec actually
 * changes — titles and descriptions are touched by no task.
 */
const EXISTING_PATHS = ["", "/about", "/contact"] as const;
const LOCALES = ["pt-BR", "en"] as const;

describe("pageAlternates — pages that already exist (E1)", () => {
  for (const path of EXISTING_PATHS) {
    for (const locale of LOCALES) {
      it(`should keep emitting today's alternates for "${path || "/"}" in ${locale}`, () => {
        expect(pageAlternates(locale, path)).toMatchSnapshot();
      });
    }
  }

  // SOS-018 changed the Portuguese URLs on purpose (/about → /sobre, /contact → /contato); the
  // snapshots were re-recorded then. English is untouched.
  it("should canonicalise pt-BR to the unprefixed Portuguese URL and en to /en", () => {
    expect(pageAlternates("pt-BR", "/about").canonical).toBe(
      "https://stoneoneti.com/sobre",
    );
    expect(pageAlternates("en", "/about").canonical).toBe(
      "https://stoneoneti.com/en/about",
    );
  });

  it("should point x-default at the Portuguese URL", () => {
    expect(pageAlternates("en", "/contact").languages?.["x-default"]).toBe(
      "https://stoneoneti.com/contato",
    );
  });

  it("should map the home path to a trailing slash, not an empty URL", () => {
    expect(pageAlternates("pt-BR", "").canonical).toBe(
      "https://stoneoneti.com/",
    );
  });
});

describe("ogLocale", () => {
  it("should translate the routing locale into an OpenGraph one", () => {
    expect(ogLocale("pt-BR")).toBe("pt_BR");
    expect(ogLocale("en")).toBe("en_US");
  });
});

describe("SOS-019 — the service pages in English", () => {
  const SERVICES = [
    ["/sistemas-sob-medida", "/custom-software-development"],
    ["/integracao-de-sistemas", "/systems-integration"],
  ] as const;

  for (const [path, en] of SERVICES) {
    it(`serves ${path} in English at /en${en}`, () => {
      expect(publicUrl("en", path)).toBe(`https://stoneoneti.com/en${en}`);
      expect(publicUrl("pt-BR", path)).toBe(`https://stoneoneti.com${path}`);
    });

    it(`pairs ${path} with its English page in hreflang`, () => {
      const alternates = pageAlternates("en", path);

      expect(alternates.canonical).toBe(`https://stoneoneti.com/en${en}`);
      expect(alternates.languages).toEqual({
        "pt-BR": `https://stoneoneti.com${path}`,
        en: `https://stoneoneti.com/en${en}`,
        "x-default": `https://stoneoneti.com${path}`,
      });
    });

    it(`lets an English page link ${path}`, () => {
      expect(isLinkableIn("en", path)).toBe(true);
    });
  }

  it("keeps only the city pages in Portuguese alone", () => {
    expect(SITE_ROUTES.filter((route) => route.ptOnly).map(({ path }) => path)).toEqual([
      "/desenvolvimento-de-software-campinas",
      "/desenvolvimento-de-software-sao-paulo",
    ]);
    expect(isLinkableIn("en", "/desenvolvimento-de-software-campinas")).toBe(false);
    expect(isPtOnly("/sistemas-sob-medida")).toBe(false);
  });

  it("never gives two routes the same English URL", () => {
    const urls = SITE_ROUTES.map(({ path }) => publicUrl("en", path));
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("should treat a path the table does not know as a normal two-language page", () => {
    // A missing entry must not take the site down; it falls back to today's shape.
    const alternates = pageAlternates("pt-BR", "/rota-que-nao-existe");

    expect(alternates.languages?.en).toBe(
      "https://stoneoneti.com/en/rota-que-nao-existe",
    );
  });
});

describe("SOS-018 — Portuguese URLs in Portuguese", () => {
  it("serves the Portuguese pages at Portuguese slugs and English at the internal path", () => {
    expect(publicUrl("pt-BR", "/contact")).toBe("https://stoneoneti.com/contato");
    expect(publicUrl("pt-BR", "/about")).toBe("https://stoneoneti.com/sobre");
    expect(publicUrl("en", "/contact")).toBe("https://stoneoneti.com/en/contact");
    expect(publicUrl("pt-BR", "/sistemas-sob-medida")).toBe(
      "https://stoneoneti.com/sistemas-sob-medida",
    );
    expect(publicUrl("pt-BR", "")).toBe("https://stoneoneti.com/");
  });

  it("gives next-intl one entry per route, localised only where the slug differs", () => {
    expect(localizedPathnames()).toEqual({
      "/": "/",
      "/about": { "pt-BR": "/sobre", en: "/about" },
      "/contact": { "pt-BR": "/contato", en: "/contact" },
      "/sistemas-sob-medida": {
        "pt-BR": "/sistemas-sob-medida",
        en: "/custom-software-development",
      },
      "/integracao-de-sistemas": {
        "pt-BR": "/integracao-de-sistemas",
        en: "/systems-integration",
      },
      "/desenvolvimento-de-software-campinas": "/desenvolvimento-de-software-campinas",
      "/desenvolvimento-de-software-sao-paulo": "/desenvolvimento-de-software-sao-paulo",
    });
  });

  it("never gives two routes the same Portuguese URL", () => {
    const urls = SITE_ROUTES.map(({ path }) => publicUrl("pt-BR", path));
    expect(new Set(urls).size).toBe(urls.length);
  });
});
