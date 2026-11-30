import { SITE_ROUTES, SITE_URL } from "@/lib/seo";
import type { MetadataRoute } from "next";

// SOS-015 D1: derived from SITE_ROUTES, so the sitemap cannot list a URL the alternates deny.
// A pt-only route contributes its Portuguese URL and nothing else — the /en one answers 404.
export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_ROUTES.flatMap(({ path, ptOnly }) => {
    const ptUrl = `${SITE_URL}${path || "/"}`;
    const enUrl = `${SITE_URL}/en${path}`;
    const lastModified = new Date();
    const changeFrequency = "monthly" as const;

    const pt = {
      url: ptUrl,
      lastModified,
      changeFrequency,
      priority: path === "" ? 1 : 0.8,
      ...(ptOnly
        ? {}
        : { alternates: { languages: { "pt-BR": ptUrl, en: enUrl, "x-default": ptUrl } } }),
    };

    if (ptOnly) {
      return [pt];
    }

    return [
      pt,
      {
        url: enUrl,
        lastModified,
        changeFrequency,
        priority: path === "" ? 0.9 : 0.7,
        alternates: { languages: { "pt-BR": ptUrl, en: enUrl, "x-default": ptUrl } },
      },
    ];
  });
}
