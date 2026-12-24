export interface SiteConfig {
  name: string;
  legalName: string;
  domain: string;
  email: string;
  operatingMode: string;
  registeredAddress?: string;
  tagline: string;
  description: string;
}

export const siteConfig: SiteConfig = {
  name: 'LUMINAGEN AI PRIVATE LIMITED',
  legalName: 'LUMINAGEN AI PRIVATE LIMITED',
  domain: 'https://luminagenaipvtltd.com',
  email: 'info@luminagenaipvtltd.com',
  operatingMode: 'Noida, Uttar Pradesh, India & Global',
  registeredAddress:
    'UNIT NO.13, BHUTANI ALPHATHUM, PROJECT SECTOR-90, EXPRESSWAY NOIDA, NOIDA, GAUTAMBUDDHA NAGAR, UTTAR PRADESH, INDIA – 201305.',
  tagline: 'Enterprise AI & LLM Engineering Partner',
  description:
    'LUMINAGEN AI PRIVATE LIMITED engineers production LLM API gateways, private enterprise RAG platforms, autonomous workflow agents, and managed AI infrastructure for B2B organizations.',
};
