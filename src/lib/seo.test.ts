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

describe("pageAlternates — Portuguese-only pages (E2)", () => {
  const PT_ONLY = ["/sistemas-sob-medida", "/integracao-de-sistemas"] as const;

  for (const path of PT_ONLY) {
    it(`should emit no language alternates for ${path}`, () => {
      const alternates = pageAlternates("pt-BR", path);

      expect(alternates.canonical).toBe(`https://stoneoneti.com${path}`);
      // Advertising an English alternate that answers 404 is worse than advertising none.
      expect("languages" in alternates).toBe(false);
    });

    it(`should canonicalise ${path} to Portuguese even when asked for en`, () => {
      // The /en URL 404s, so it can never be the canonical of anything.
      expect(pageAlternates("en", path).canonical).toBe(
        `https://stoneoneti.com${path}`,
      );
    });
  }

  it("should treat a path the table does not know as a normal two-language page", () => {
    // A missing entry must not take the site down; it falls back to today's shape.
    const alternates = pageAlternates("pt-BR", "/rota-que-nao-existe");

    expect(alternates.languages?.en).toBe(
      "https://stoneoneti.com/en/rota-que-nao-existe",
    );
  });
});

describe("isPtOnly", () => {
  it("should recognise only the routes flagged in the table", () => {
    expect(isPtOnly("/sistemas-sob-medida")).toBe(true);
    expect(isPtOnly("/about")).toBe(false);
    expect(isPtOnly("")).toBe(false);
    expect(isPtOnly("/nao-existe")).toBe(false);
  });

  it("should keep every existing page bilingual", () => {
    const bilingual = SITE_ROUTES.filter((route) => !route.ptOnly).map(
      (r) => r.path,
    );

    expect(bilingual).toEqual(["", "/about", "/contact"]);
  });
});

describe("isLinkableIn", () => {
  it("should let any locale link a page that exists in both", () => {
    expect(isLinkableIn("en", "/about")).toBe(true);
    expect(isLinkableIn("pt-BR", "/about")).toBe(true);
    expect(isLinkableIn("en", "")).toBe(true);
  });

  it("should stop an English page from linking a Portuguese-only page", () => {
    // /en/sistemas-sob-medida is a 404 by design; a card, a menu item or a footer link
    // pointing at it is a broken link shipped to production.
    expect(isLinkableIn("en", "/sistemas-sob-medida")).toBe(false);
    expect(isLinkableIn("en", "/integracao-de-sistemas")).toBe(false);
  });

  it("should keep the Portuguese-only pages linkable in Portuguese", () => {
    expect(isLinkableIn("pt-BR", "/sistemas-sob-medida")).toBe(true);
    expect(isLinkableIn("pt-BR", "/integracao-de-sistemas")).toBe(true);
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
      "/sistemas-sob-medida": "/sistemas-sob-medida",
      "/integracao-de-sistemas": "/integracao-de-sistemas",
    });
  });

  it("never gives two routes the same Portuguese URL", () => {
    const urls = SITE_ROUTES.map(({ path }) => publicUrl("pt-BR", path));
    expect(new Set(urls).size).toBe(urls.length);
  });
});
