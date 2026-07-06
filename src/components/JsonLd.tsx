import { SITE_URL } from "@/lib/seo";

const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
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
