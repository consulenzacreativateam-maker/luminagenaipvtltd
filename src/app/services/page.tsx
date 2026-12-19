import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { SERVICES } from '@/data/services';
import { buildPageMetadata } from '@/lib/seo';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MailtoButton } from '@/components/ui/MailtoButton';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { ServiceFlowDiagram } from '@/components/ui/ServiceFlowDiagram';

export const metadata: Metadata = buildPageMetadata(
  'AI & LLM Engineering Services',
  'Enterprise LLM API gateways, private RAG knowledge systems, autonomous back-office agents, and managed AI governance retainers.',
  '/services'
);

export default function ServicesPage() {
  return (
    <>
      <section className="bg-zinc-950 bg-enterprise-grid py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="SERVICES"
              title="Enterprise AI & LLM Engineering Services"
              description="End-to-end architecture, API integration, and managed operations for companies deploying production language models."
              dark
            />
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
              <img
                src="/images/ai-gateway.jpg"
                alt="Enterprise AI infrastructure nodes and optical routing"
                className="h-52 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
        {SERVICES.map((service) => (
          <article
            key={service.slug}
            id={service.slug}
            className="scroll-mt-24 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-xs sm:p-10"
          >
            <div className="flex flex-col justify-between gap-6 border-b border-zinc-800/80 pb-6 lg:flex-row lg:items-start">
              <div className="max-w-3xl">
                <div className="flex items-center gap-4">
                  <ServiceIcon slug={service.slug} />
                  <p className="font-mono text-xs font-semibold tracking-[0.18em] text-emerald-400">
                    {service.eyebrow}
                  </p>
                </div>
                <h2 className="mt-4 text-2xl font-semibold text-zinc-100 sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-200">{service.summary}</p>
              </div>
              <div className="shrink-0">
                <MailtoButton
                  label="Scope This Engagement"
                  subject={service.inquirySubject}
                  body={service.inquiryBody}
                  variant="secondary"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Core Deliverables
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-zinc-300">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/100" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Typical Enterprise Use Cases
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-zinc-300">
                  {service.useCases.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500/150" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                    Commercial Model
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-100">
                    {service.engagementModel}
                  </p>
                </div>
              </div>
            </div>

            <ServiceFlowDiagram slug={service.slug} />
          </article>
        ))}

        <div className="rounded-2xl border border-zinc-800 bg-slate-900 p-8 text-white sm:flex sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Need a combined multi-pillar architecture?</h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Write to {siteConfig.email} with your requirements and we will prepare a unified B2B proposal.
            </p>
          </div>
          <div className="mt-5 sm:mt-0">
            <MailtoButton
              label="Contact Engineering"
              subject="Combined AI & LLM Architecture Inquiry"
              body={'Hello LUMINAGEN AI Team,\n\nWe would like to discuss a multi-pillar AI engagement.\n\nCompany:\nObjectives:'}
              variant="primary"
            />
          </div>
        </div>
      </section>
    </>
  );
}
