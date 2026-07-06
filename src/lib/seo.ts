export const SITE_URL = "https://stoneoneti.com";

// Builds canonical + hreflang alternates for a page path (e.g. "", "/about").
// pt-BR is the default locale and lives at the unprefixed URL.
export function pageAlternates(locale: string, path: string) {
  const ptUrl = `${SITE_URL}${path || "/"}`;
  const enUrl = `${SITE_URL}/en${path}`;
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
