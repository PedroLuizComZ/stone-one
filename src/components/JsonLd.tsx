import { SITE_URL } from "@/lib/seo";

// SOS-015 R3.2: the @id exists so a Service on a landing page can reference this organisation
// instead of repeating it. Nothing else about this object changes.
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORGANIZATION_ID,
  name: "Stone One",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo/stoneone-logo.svg`,
  telephone: "+55-11-97318-7541",
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Onze de Junho, 289",
    addressLocality: "Jundiaí",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  areaServed: ["BR", "US"],
  description:
    "Desenvolvimento de sites, sistemas, aplicativos e soluções com Inteligência Artificial.",
};

const JsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
  />
);

export default JsonLd;
