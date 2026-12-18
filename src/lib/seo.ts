import type { Metadata } from 'next';
import type { SiteConfig } from '@/config/site';
import { siteConfig } from '@/config/site';

export function buildOrganizationJsonLd(config: SiteConfig): Record<string, unknown> {
  const trimmedAddress = config.registeredAddress?.trim();

  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: config.legalName,
    url: config.domain,
    email: config.email,
    description: config.description,
    contactPoint: {
      '@type': 'ContactPoint',
      email: config.email,
      contactType: 'sales',
      areaServed: 'Worldwide',
      availableLanguage: ['English'],
    },
  };

  if (trimmedAddress) {
    org.address = trimmedAddress;
  }

  return org;
}

export function buildPageMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  const normalizedPath = path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
  const url = `${siteConfig.domain}${normalizedPath}`;

  return {
    title,
    description,
    alternates: { canonical: normalizedPath },
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
    },
  };
}
