import { SITE_URL } from "@/lib/seo";
import { ORGANIZATION_ID } from "./JsonLd";

interface ServiceJsonLdProps {
  name: string;
  description: string;
  /** Path of the page this service is described on, e.g. "/sistemas-sob-medida". */
  path: string;
}

/**
 * SOS-015 D6 — the service, referencing the organisation by @id rather than repeating it.
 * Duplicating the company inline is how the two descriptions drift apart after the first
 * address change.
 */
const ServiceJsonLd = ({ name, description, path }: ServiceJsonLdProps) => {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    description,
    serviceType: name,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: {
      "@type": "City",
      name: "Jundiaí",
      containedInPlace: { "@type": "State", name: "São Paulo" },
    },
    url: `${SITE_URL}${path}`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
    />
  );
};

export default ServiceJsonLd;
