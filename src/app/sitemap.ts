import { SITE_URL } from "@/lib/seo";
import type { MetadataRoute } from "next";

const paths = ["", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => {
    const ptUrl = `${SITE_URL}${path || "/"}`;
    const enUrl = `${SITE_URL}/en${path}`;
    const languages = { "pt-BR": ptUrl, en: enUrl, "x-default": ptUrl };

    return [
      {
        url: ptUrl,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: path === "" ? 1 : 0.8,
        alternates: { languages },
      },
      {
        url: enUrl,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: path === "" ? 0.9 : 0.7,
        alternates: { languages },
      },
    ];
  });
}
