export const SITE_URL = "https://stoneoneti.com";

/**
 * SOS-017 R3.3 — the sentence an assistant repeats when asked "who does X in Jundiaí": city and
 * the two main services first, in the words the About page already uses. The organisation JSON-LD
 * and /llms.txt both read it, so they cannot drift apart.
 */
export const ORGANIZATION_DESCRIPTION =
  "Software house de Jundiaí (SP) que constrói sistemas sob medida, integração entre sistemas, sites, aplicativos e soluções com Inteligência Artificial.";

/**
 * SOS-015 D1 — the one place that decides which pages exist and which of them are Portuguese
 * only. The sitemap, the alternates and the language switcher all read it.
 *
 * Three consumers each holding their own opinion is how a sitemap ends up listing a URL the
 * alternates deny and the switcher links anyway.
 */
export interface SiteRoute {
  /** "" for the home page, "/about", "/sistemas-sob-medida"… */
  path: string;
  /** The page exists in Portuguese and has no English counterpart. */
  ptOnly?: boolean;
}

export const SITE_ROUTES: SiteRoute[] = [
  { path: "" },
  { path: "/about" },
  { path: "/contact" },
  { path: "/sistemas-sob-medida", ptOnly: true },
  { path: "/integracao-de-sistemas", ptOnly: true },
];

/** Whether a path is one of the Portuguese-only pages. Unknown paths are not. */
export function isPtOnly(path: string): boolean {
  return SITE_ROUTES.some(
    (route) => route.path === path && route.ptOnly === true,
  );
}

// Builds canonical + hreflang alternates for a page path (e.g. "", "/about").
// pt-BR is the default locale and lives at the unprefixed URL.
/**
 * SOS-015 R4.2 — whether a path may be linked from a page rendered in `locale`.
 * A pt-only path linked from /en resolves to /en/<slug>, which is a 404 by design: the
 * Header, the Footer and the Features card all have to drop the link, not translate it.
 */
export function isLinkableIn(locale: string, path: string): boolean {
  // Compared against "en" rather than routing.defaultLocale on purpose: this module stays free of
  // next-intl so the sitemap and seo tests can import it without the next-intl/config alias (D9).
  return !isPtOnly(path) || locale !== "en";
}

export function pageAlternates(locale: string, path: string) {
  const ptUrl = `${SITE_URL}${path || "/"}`;
  const enUrl = `${SITE_URL}/en${path}`;

  // A pt-only page gets a canonical and nothing else: advertising an English alternate that
  // answers 404 is worse than advertising none (R2.3).
  if (isPtOnly(path)) {
    return { canonical: ptUrl };
  }

  return {
    canonical: locale === "en" ? enUrl : ptUrl,
    languages: {
      "pt-BR": ptUrl,
      en: enUrl,
      "x-default": ptUrl,
    },
  };
}

export function ogLocale(locale: string) {
  return locale === "en" ? "en_US" : "pt_BR";
}
