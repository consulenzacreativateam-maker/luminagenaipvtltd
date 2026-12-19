import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { INQUIRY_TEMPLATES } from '@/lib/mailto';
import { buildPageMetadata } from '@/lib/seo';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MailtoButton } from '@/components/ui/MailtoButton';
import { SecurityShieldSvg } from '@/components/ui/SecurityShieldSvg';
import { ModelEcosystemSvg } from '@/components/ui/ModelEcosystemSvg';

export const metadata: Metadata = buildPageMetadata(
  'About & Governance',
  'Learn about LUMINAGEN AI Digital Solutions, our Global / Remote-First engineering model, vendor-neutral LLM strategy, and enterprise security standards.',
  '/about'
);

const PRINCIPLES = [
  {
    title: 'Engineering Over Hype',
    body: 'We do not sell flashy chat demos. Every system we deliver is measured by latency, retrieval precision, deterministic schema compliance, and unit cost per transaction.',
  },
  {
    title: 'Vendor-Neutral Architecture',
    body: 'Foundation models evolve quarterly. We design abstraction gateways and evaluation suites so your organization can switch or blend OpenAI, Anthropic, Gemini, and self-hosted weights without rewriting business logic.',
  },
  {
    title: 'Strict Data Ownership',
    body: 'Your prompts, documents, and embeddings remain inside your cloud boundary. We configure enterprise API endpoints with zero retention and zero upstream training.',
  },
  {
    title: 'B2B Commercial Clarity',
    body: 'Every engagement starts with a written technical specification, milestone-based invoicing, and clear SLA terms—built for smooth legal and procurement sign-off.',
  },
];

export default function AboutPage() {
  const primaryInquiry = INQUIRY_TEMPLATES[0];
  const address = siteConfig.registeredAddress?.trim();

  return (
    <>
      <section className="bg-zinc-950 bg-enterprise-grid py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="ABOUT LUMINAGEN AI"
            title="Dedicated to Production-Grade AI Infrastructure"
            description={`${siteConfig.name} operates as a ${siteConfig.operatingMode} B2B AI engineering practice partnering with technical leaders worldwide.`}
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-xs"
            >
              <h2 className="text-xl font-semibold text-zinc-100">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 space-y-8">
          <ModelEcosystemSvg />
          <SecurityShieldSvg />
        </div>

        <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-xs sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600">
              CORPORATE PROFILE
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-zinc-100">{siteConfig.legalName}</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Operating Model: {siteConfig.operatingMode}
            </p>
            {address ? (
              <p className="mt-1 text-sm text-zinc-400">Registered Office: {address}</p>
            ) : null}
            <p className="mt-1 text-sm text-zinc-400">
              Official Contact:{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-emerald-600 hover:text-emerald-500"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>
          <div className="mt-6 sm:mt-0">
            <MailtoButton
              label="Connect With Leadership"
              subject={primaryInquiry.subject}
              body={primaryInquiry.body}
              variant="secondary"
            />
          </div>
        </div>
      </section>
    </>
  );
}
