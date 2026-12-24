export const COMPANY = {
  name: "LUMINAGEN AI PRIVATE LIMITED",
  shortName: "LUMINAGEN AI",
  tagline: "Intelligent Systems. Engineered for Scale.",
  description:
    "LUMINAGEN AI PRIVATE LIMITED builds enterprise artificial intelligence, predictive analytics, and custom automation systems for modern organizations.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://luminagenaipvtltd.com",
  email: "info@luminagenaipvtltd.com",
  address: {
    company: "LUMINAGEN AI PRIVATE LIMITED",
    street: "UNIT NO.13, BHUTANI ALPHATHUM, PROJECT SECTOR-90, EXPRESSWAY NOIDA, NOIDA, GAUTAMBUDDHA NAGAR, UTTAR PRADESH, INDIA – 201305.",
    locality: "Noida",
    region: "Uttar Pradesh",
    postalCode: "201305",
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
    streetAddress: "UNIT NO.13, BHUTANI ALPHATHUM, PROJECT SECTOR-90, EXPRESSWAY NOIDA",
    addressLocality: "NOIDA",
    addressRegion: "UTTAR PRADESH",
    postalCode: "201305",
    addressCountry: "IN",
  },
};
