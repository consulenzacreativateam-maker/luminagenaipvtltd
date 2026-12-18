export const COMPANY = {
  name: "LUMINAGEN AI PRIVATE LIMITED",
  shortName: "LUMINAGEN AI",
  tagline: "Intelligent Systems. Engineered for Scale.",
  description:
    "LUMINAGEN AI PRIVATE LIMITED builds enterprise artificial intelligence, predictive analytics, and custom automation systems for modern organizations.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://luminagenaipvtltd.com",
  email: "contact@luminagenaipvtltd.com",
  address: {
    company: "LUMINAGEN AI PRIVATE LIMITED",
    street: "PHASE 2 URBAN ESTATE, DUGRI ROAD, LUDHIANA, LUDHIANA, PUNJAB, INDIA – 141001.",
    locality: "Ludhiana",
    region: "Punjab",
    postalCode: "141001",
    country: "IN",
  },
} as const;

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  url: COMPANY.url,
  email: COMPANY.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "PHASE 2 URBAN ESTATE, DUGRI ROAD, LUDHIANA",
    addressLocality: "LUDHIANA",
    addressRegion: "PUNJAB",
    postalCode: "141001",
    addressCountry: "IN",
  },
};
