import { localizedPathnames } from "@/lib/seo";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt-BR", "en"],
  defaultLocale: "pt-BR",
  localePrefix: "as-needed",
  localeDetection: false,
  // SOS-018: Portuguese URLs in Portuguese (/contato, /sobre), English unchanged. Derived from
  // SITE_ROUTES; a path missing from it is served as-is in both locales.
  pathnames: localizedPathnames(),
});
