import { publicUrl } from "@/lib/seo";
import { ORGANIZATION_ID } from "./JsonLd";

interface ServiceJsonLdProps {
  name: string;
  description: string;
  locale: string;
  /** Internal path of the page this service is described on, e.g. "/sistemas-sob-medida". */
  path: string;
  /** The city a Portuguese page sells to. */
  city?: string;
}

/**
 * SOS-015 D6 — the service, referencing the organisation by @id rather than repeating it.
 * Duplicating the company inline is how the two descriptions drift apart after the first
 * address change.
 */
const ServiceJsonLd = ({ name, description, locale, path, city = "Jundiaí" }: ServiceJsonLdProps) => {
  const url = publicUrl(locale, path);
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    serviceType: name,
    provider: { "@id": ORGANIZATION_ID },
    // SOS-019: the Portuguese page sells locally; the English one is for clients abroad, mostly
    // the US, served remotely.
    areaServed:
      locale === "en"
        ? { "@type": "Country", name: "United States" }
        : {
            "@type": "City",
            name: city,
            containedInPlace: { "@type": "State", name: "São Paulo" },
          },
    url,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
    />
  );
};

export default ServiceJsonLd;
