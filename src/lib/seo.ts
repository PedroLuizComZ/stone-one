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
  /**
   * The internal pathname: the folder under `src/app/[locale]` and what `Link`/`usePathname` use.
   * "" for the home page, "/about", "/sistemas-sob-medida"… It is also the English URL.
   */
  path: string;
  /**
   * SOS-018 — the public Portuguese URL when it differs from `path` ("/contact" is served at
   * "/contato"). Absent means the Portuguese URL is `path` itself.
   */
  pt?: string;
  /**
   * SOS-019 — the public English URL (after "/en") when it differs from `path`
   * ("/sistemas-sob-medida" is served at "/en/custom-software-development"). Absent means `path`.
   */
  en?: string;
  /** The page exists in Portuguese and has no English counterpart. */
  ptOnly?: boolean;
}

export const SITE_ROUTES: SiteRoute[] = [
  { path: "" },
  { path: "/about", pt: "/sobre" },
  { path: "/contact", pt: "/contato" },
  { path: "/sistemas-sob-medida", en: "/custom-software-development" },
  { path: "/integracao-de-sistemas", en: "/systems-integration" },
  // City pages: local searches in Portuguese, so there is no English version.
  { path: "/desenvolvimento-de-software-campinas", ptOnly: true },
  { path: "/desenvolvimento-de-software-sao-paulo", ptOnly: true },
];

/**
 * SOS-018 — the public URL of an internal path in a locale. Portuguese is unprefixed and uses the
 * route's `pt` slug; English is `/en` + the route's `en` slug (SOS-019) or the internal path. Unknown paths pass through unchanged.
 */
export function publicUrl(locale: string, path: string): string {
  const route = SITE_ROUTES.find((r) => r.path === path);
  if (locale === "en") return `${SITE_URL}/en${route?.en ?? path}`;
  return `${SITE_URL}${(route?.pt ?? path) || "/"}`;
}

/**
 * SOS-018 — the `pathnames` table next-intl needs, derived from SITE_ROUTES so the router and the
 * sitemap cannot disagree about a URL. Keys are internal paths ("/" for the home page).
 */
export function localizedPathnames(): Record<string, string | { "pt-BR": string; en: string }> {
  return Object.fromEntries(
    SITE_ROUTES.map(({ path, pt, en }) => [
      path || "/",
      pt || en ? { "pt-BR": pt ?? path, en: en ?? path } : path || "/",
    ]),
  );
}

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
  const ptUrl = publicUrl("pt-BR", path);
  const enUrl = publicUrl("en", path);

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
