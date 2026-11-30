import { ORGANIZATION_DESCRIPTION, SITE_URL } from "@/lib/seo";

// SOS-015 R3.2: the @id exists so a Service on a landing page can reference this organisation
// instead of repeating it.
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/**
 * SOS-017 R3.1 — the profiles that are this company, so a machine can tie the site, the Instagram
 * and the LinkedIn into one entity. Only URLs the owner confirmed (R0.2): a guessed one tells the
 * machine the wrong thing. Empty means the property is left out (R3.2).
 */
export const SAME_AS: string[] = ["https://www.instagram.com/stoneoneti/"];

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
  description: ORGANIZATION_DESCRIPTION,
  ...(SAME_AS.length > 0 && { sameAs: SAME_AS }),
};

const JsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
  />
);

export default JsonLd;
